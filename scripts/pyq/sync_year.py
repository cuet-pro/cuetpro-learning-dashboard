#!/usr/bin/env python3
"""Sync one year's PYQ folder into Supabase.

Walks a downloaded Drive folder, keeps only the live subjects, parses each
DOCX with parse_docx, then:

  * matches it to an existing pyq_papers row of the same year + subject by
    question-stem overlap (>= 0.5) and merges the parsed fields into it
    (adds figures / tables / passage, keeps num/section/tags/date/shift)
  * otherwise inserts it as a new paper (name built from subject + date + shift)

Images land in public/pyq-figs/<slug>/.

  python3 scripts/pyq/sync_year.py <root_dir> --year 2025 [--dry] [--only "English,GAT"]
"""
import json
import os
import re
import shutil
import sys
import zipfile

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from parse_docx import parse  # noqa: E402
from parse_tick import parse as parse_tick  # noqa: E402
from import_parsed import sql, fetch_paper, merge  # noqa: E402

LIVE = {
    'English': ('eng', ['english']),
    'General Aptitude Test': ('gat', ['general_test', 'general test', 'gat']),
    'Accountancy': ('acc', ['accountancy', 'acc ']),
    'Business Studies': ('bs', ['business_studies', 'business studies', 'bst']),
    'Economics': ('eco', ['economics', 'econom']),
    'Geography': ('geo', ['geography']),
    'History': ('his', ['history']),
    'Political Science': ('pol', ['political science', 'political']),
    'Psychology': ('psy', ['psychology']),
}
MON = {'january': 'jan', 'february': 'feb', 'march': 'mar', 'april': 'apr', 'may': 'may', 'june': 'jun',
       'july': 'jul', 'august': 'aug', 'september': 'sep', 'october': 'oct', 'november': 'nov',
       'december': 'dec', 'jan': 'jan', 'feb': 'feb', 'mar': 'mar', 'apr': 'apr', 'jun': 'jun',
       'jul': 'jul', 'aug': 'aug', 'sep': 'sep', 'oct': 'oct', 'nov': 'nov', 'dec': 'dec'}


FULL = {'jan': 'January', 'feb': 'February', 'mar': 'March', 'apr': 'April', 'may': 'May', 'jun': 'June',
        'jul': 'July', 'aug': 'August', 'sep': 'September', 'oct': 'October', 'nov': 'November', 'dec': 'December'}
DISPLAY = {'General Aptitude Test': 'General Test'}


def subject_of(rel):
    low = rel.lower()
    for subj, (_, keys) in LIVE.items():
        if any(k in low for k in keys):
            return subj
    return None


def nrm(s):
    return ''.join(ch for ch in (s or '').lower() if ch.isalnum())[:60]


def meta_from_name(base, subject, year):
    """date label (no shift), shift number — from the file name."""
    low = base.lower()
    names = '|'.join(sorted(MON, key=len, reverse=True))
    d = re.search(r'(\d{1,2})(?:st|nd|rd|th)?[_ ](' + names + r')(?=[_ .-]|$)', low)
    s = re.search(r'(shift|slot)[_ ]?(\d{1,2})', low)
    setm = re.search(r'set[_ ]?([a-d])\b', low)
    shift = int(s.group(2)) if s else 1
    if d:
        date = f"{int(d.group(1))} {FULL[MON[d.group(2)].lower()]}"
    elif s and s.group(1) == 'slot':
        date = f"Slot {shift}"
    elif setm:
        date = f"Set {setm.group(1).upper()}"
    else:
        date = str(year)
    return date, shift


def slug_of(prefix, year, date):
    slug = date.lower().replace(' ', '')
    return f'{prefix}-{year}-{slug}'


def main():
    args = sys.argv[1:]
    root = args[0]
    year = int(args[args.index('--year') + 1]) if '--year' in args else 2022
    dry = '--dry' in args
    only = args[args.index('--only') + 1].split(',') if '--only' in args else None
    out_root = f'/tmp/pyq_sync/{year}'
    os.makedirs(out_root, exist_ok=True)

    rows = sql(f"select id, subject, date, shift, name, questions from pyq_papers where year = {year}")
    by_subj = {}
    for r in rows:
        by_subj.setdefault(r['subject'], []).append({
            'id': r['id'], 'name': r['name'], 'date': r['date'], 'shift': r['shift'],
            'stems': {nrm(q.get('question')) for q in r['questions'] if q.get('question')},
        })

    files = []
    for dirpath, _, names in os.walk(root):
        for n in names:
            p = os.path.join(dirpath, n)
            if n.startswith('.') or not os.path.isfile(p):
                continue
            if not (n.lower().endswith('.docx') or zipfile.is_zipfile(p)):
                continue
            files.append(p)
    files.sort()

    stats = {'updated': 0, 'inserted': 0, 'skipped': 0, 'failed': 0}
    report = []
    for path in files:
        rel = os.path.relpath(path, root)
        subj = subject_of(rel)
        if not subj or (only and subj not in only):
            continue
        base = os.path.basename(path)
        key = re.sub(r'[^A-Za-z0-9]+', '_', os.path.splitext(base)[0])[:70]
        try:
            paper = parse(path, out_root, key)
        except Exception as e:  # noqa: BLE001
            stats['failed'] += 1
            report.append(('FAIL', subj, base, str(e)[:80]))
            continue
        if not paper['questions']:
            # second source layout: "Q1. [Section > Topic · Easy] … ✔ (1) …"
            paper = parse_tick(path, out_root, key)
        qs = paper['questions']
        if len(qs) < 10:
            stats['skipped'] += 1
            report.append(('SKIP', subj, base, f'{len(qs)} questions'))
            continue

        date, shift = meta_from_name(base, subj, year)
        slug = slug_of(LIVE[subj][0], year, date)
        mine = {nrm(q['question']) for q in qs if q['question'].strip()}

        best = (0, None)
        for p in by_subj.get(subj, []):
            if not p['stems']:
                continue
            inter = len(mine & p['stems'])
            ratio = inter / max(1, min(len(mine), len(p['stems'])))
            if ratio > best[0]:
                best = (ratio, p)

        if best[1] and best[0] >= 0.5:
            row = fetch_paper(best[1]['id'])
            old = {q.get('num'): q for q in row['questions']}
            by_stem = {nrm(q.get('question')): q for q in row['questions'] if q.get('question')}
            merged = []
            for q in qs:
                baseq = by_stem.get(nrm(q.get('question'))) or old.get(q.get('num')) or old.get(int(q.get('num') or 0))
                merged.append(merge(baseq, q, slug) if baseq else merge({}, q, slug))
            payload = json.dumps(merged, ensure_ascii=False)
            label = DISPLAY.get(subj, subj)
            label_date = date + (f" Shift {shift}" if shift and not re.search(r'(Shift|Slot)', date) else '')
            nm = f"CUET {label} {year} · {label_date}" if date != str(year) else best[1]['name']
            nm = nm.replace("'", "''")
            if not dry:
                sql(f"update pyq_papers set questions = $json${payload}$json$::jsonb, "
                    f"total_questions = {len(merged)}, name = '{nm}', date = '{date}', shift = {shift} "
                    f"where id = '{best[1]['id']}'")
            stats['updated'] += 1
            report.append(('UPD', subj, base, f"{best[0]:.2f} -> {best[1]['name']}"))
        else:
            merged = [merge({}, q, slug) for q in qs]
            label = DISPLAY.get(subj, subj)
            label_date = date + (f" Shift {shift}" if shift and not re.search(r'(Shift|Slot)', date) else '')
            name = f"CUET {label} {year} · {label_date}" if date != str(year) else f"CUET {label} {year}"
            if not dry:
                payload = json.dumps(merged, ensure_ascii=False)
                sql("insert into pyq_papers (year, shift, date, subject, name, total_questions, questions) values "
                    f"({year}, {shift}, '{date}', '{subj}', '{name}', {len(merged)}, $json${payload}$json$::jsonb)")
            stats['inserted'] += 1
            report.append(('NEW', subj, base, name))

        # copy images
        if paper.get('image_dir') and not dry:
            dst = os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))),
                               'public', 'pyq-figs', slug)
            os.makedirs(dst, exist_ok=True)
            for f in os.listdir(paper['image_dir']):
                if f.startswith('img-'):
                    shutil.copy2(os.path.join(paper['image_dir'], f), os.path.join(dst, f))

    for tag, subj, base, note in report:
        print(f'{tag:4s} {subj:20s} {base[:58]:58s} {note}')
    print(f"\n{year}: updated={stats['updated']} inserted={stats['inserted']} "
          f"skipped={stats['skipped']} failed={stats['failed']}")


if __name__ == '__main__':
    main()