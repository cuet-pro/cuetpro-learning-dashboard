#!/usr/bin/env python3
"""Import parsed PYQ papers (output of parse_docx.py) into Supabase.

- Copies each paper's images into public/pyq-figs/<slug>/ and rewrites the
  question's `images` to /pyq-figs/<slug>/img-NNN.png
- For an existing paper (matched by --match id) it merges field by field:
  keeps num / section / tags / date / shift / type / answer_indexes from the
  row, replaces question / options / answer_index / answer / explanation /
  topic / difficulty and adds tables / images / passage.
- Otherwise inserts a new pyq_papers row.

Needs SUPABASE_PROJECT_REF + SUPABASE_ACCESS_TOKEN in the environment.

  python3 scripts/pyq/import_parsed.py <parsed.json> --slug gat-2022-slot7 \
      [--match <paper uuid>] [--name "CUET General Test 2022 · Slot 7"] \
      [--date "Slot 7"] [--shift 1] [--subject "General Aptitude Test"] [--dry]
"""
import json
import os
import shutil
import sys
import urllib.request

REF = os.environ.get('SUPABASE_PROJECT_REF')
PAT = os.environ.get('SUPABASE_ACCESS_TOKEN')
REPO = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
PUBLIC = os.path.join(REPO, 'public', 'pyq-figs')
KEEP = ('num', 'section', 'tags', 'date', 'shift', 'type', 'answer_indexes', 'answer', 'num')


def sql(query):
    req = urllib.request.Request(
        f'https://api.supabase.com/v1/projects/{REF}/database/query',
        data=json.dumps({'query': query}).encode(),
        headers={'Authorization': f'Bearer {PAT}', 'Content-Type': 'application/json'},
        method='POST')
    with urllib.request.urlopen(req, timeout=120) as r:
        return json.loads(r.read() or b'null')


def fetch_paper(pid):
    rows = sql(f"select id, questions, total_questions, subject, date, shift, name "
               f"from pyq_papers where id = '{pid}'")
    return rows[0] if rows else None


def merge(existing_q, new_q, slug):
    out = {}
    for k in KEEP:
        if k in existing_q:
            out[k] = existing_q[k]
    # the parsed file carries the paper's own numbering (1..N) — trust it over the
    # old row's num, which can collide when stems repeat (passage sets)
    out['num'] = new_q.get('num') or existing_q.get('num')
    for k in ('question', 'options', 'answer_index', 'answer', 'explanation', 'topic', 'difficulty'):
        if new_q.get(k) not in (None, '', []):
            out[k] = new_q[k]
    if new_q.get('passage'):
        out['passage'] = new_q['passage']
    if new_q.get('tables'):
        out['tables'] = new_q['tables']
    if new_q.get('images'):
        out['images'] = [f'/pyq-figs/{slug}/{im}' for im in new_q['images']]
    if new_q.get('option_images') and any(new_q['option_images']):
        out['option_images'] = [[f'/pyq-figs/{slug}/{im}' for im in (o or [])]
                                for o in new_q['option_images']]
    return out


def main():
    args = sys.argv[1:]
    if not args:
        print(__doc__)
        sys.exit(1)
    path = args[0]
    def opt(name, default=None):
        return args[args.index(name) + 1] if name in args else default

    slug = opt('--slug')
    match = opt('--match')
    name = opt('--name')
    date = opt('--date')
    shift = int(opt('--shift', 1))
    subject = opt('--subject')
    year = int(opt('--year', 2022))
    dry = '--dry' in args

    data = json.load(open(path))
    qs = data['questions']
    img_src = data.get('image_dir')

    if img_src and os.path.isdir(img_src) and not dry:
        dst = os.path.join(PUBLIC, slug)
        os.makedirs(dst, exist_ok=True)
        for f in os.listdir(img_src):
            if f.startswith('img-'):
                shutil.copy2(os.path.join(img_src, f), os.path.join(dst, f))

    if match:
        row = fetch_paper(match)
        if not row:
            raise SystemExit(f'no paper with id {match}')
        def nrm(s):
            return ''.join(ch for ch in (s or '').lower() if ch.isalnum())[:50]
        old = {q.get('num'): q for q in row['questions']}
        by_stem = {nrm(q.get('question')): q for q in row['questions'] if q.get('question')}
        merged = []
        for q in qs:
            base = by_stem.get(nrm(q.get('question')))
            if base is None:
                base = old.get(q.get('num')) or old.get(int(q.get('num') or 0))
            merged.append(merge(base, q, slug) if base else merge({}, q, slug))
        payload = json.dumps(merged, ensure_ascii=False)
        q = f"update pyq_papers set questions = $json${payload}$json$::jsonb, total_questions = {len(merged)} where id = '{match}'"
        if not dry:
            sql(q)
        print(f"updated {name or row['name']}: {len(merged)} questions")
    else:
        merged = [merge({}, q, slug) for q in qs]
        payload = json.dumps(merged, ensure_ascii=False)
        nm = (name or os.path.splitext(data['file'])[0]).replace("'", "''")
        dt = (date or '').replace("'", "''")
        sb = (subject or '').replace("'", "''")
        q = ("insert into pyq_papers (year, shift, date, subject, name, total_questions, questions) values "
             f"({year}, {shift}, '{dt}', '{sb}', '{nm}', {len(merged)}, $json${payload}$json$::jsonb) returning id")
        if dry:
            print('dry run — would insert', len(merged), 'questions')
            return
        res = sql(q)
        print(f"inserted {nm}: {len(merged)} questions -> {res[0]['id'] if res else '?'}")


if __name__ == '__main__':
    main()
