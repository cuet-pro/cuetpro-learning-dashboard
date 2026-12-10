"""Propose one canonical topic list per subject — read-only.

Reads pyq_papers, mock_tests and quiz_questions through the anon key and clusters
the topic strings that already exist in the data (no new labels are invented).
Writes analysis/topics-proposal.json + analysis/topics-proposal.md for review.

Nothing is written to the database.
"""
import json, re, unicodedata, urllib.request, urllib.error
from collections import defaultdict, Counter
from pathlib import Path

ROOT = Path('/root/cuetpro-learning-dashboard')
src = (ROOT / 'src/lib/supabase.js').read_text()
_url = re.search(r"https://([a-z0-9]+)\.supabase\.co", src)
_key = re.search(r"'(sb_publishable_[^']+)'", src)
if not _url or not _key:
    raise SystemExit('could not read the project URL / publishable key from src/lib/supabase.js')
URL, KEY = _url.group(0), _key.group(1)


def get(path):
    req = urllib.request.Request(URL + '/rest/v1/' + path, headers={
        'apikey': KEY, 'Authorization': 'Bearer ' + KEY, 'Accept': 'application/json'})
    try:
        with urllib.request.urlopen(req, timeout=180) as r:
            return json.loads(r.read())
    except urllib.error.HTTPError as e:
        print('HTTP', e.code, path[:70], e.read()[:150])
        return []


def paged(table, select, order='id', page=8):
    out, start = [], 0
    while True:
        rows = get(f'{table}?select={select}&order={order}&offset={start}&limit={page}')
        out += rows
        if len(rows) < page:
            return out
        start += page


def clean(t):
    if t is None:
        return ''
    t = unicodedata.normalize('NFKC', str(t)).replace('\u00a0', ' ')
    return re.sub(r'\s+', ' ', t).strip()


def norm_key(t):
    """Grouping key: case/punctuation/spacing insensitive."""
    k = clean(t).lower().replace('&', ' and ')
    k = re.sub(r'[^a-z0-9]+', ' ', k)
    return re.sub(r'\s+', ' ', k).strip()


def main():
    subs = get('subjects?select=id,key,name')
    name_by_id = {s['id']: (s.get('name') or s.get('key')) for s in subs}

    # subject -> normalised key -> exact variant -> {q, tables}
    data = defaultdict(lambda: defaultdict(lambda: defaultdict(lambda: {'q': 0, 'tables': Counter()})))

    def add(subject, topic, table):
        subject = clean(subject) or '(none)'
        topic = clean(topic)
        if not topic:
            return
        rec = data[subject][norm_key(topic)][topic]
        rec['q'] += 1
        rec['tables'][table] += 1

    for row in paged('pyq_papers', 'id,subject,questions'):
        for q in (row.get('questions') or []):
            add(row.get('subject'), q.get('topic'), 'pyq_papers')
    for row in paged('mock_tests', 'id,subject,questions'):
        for q in (row.get('questions') or []):
            add(row.get('subject'), q.get('topic'), 'mock_tests')
    for row in paged('quiz_questions', 'id,subject_id,topic', page=500):
        add(name_by_id.get(row.get('subject_id')), row.get('topic'), 'quiz_questions')

    DAY_KEY = re.compile(r'^day-\d+$', re.I)

    proposal = {}
    for subject, groups in data.items():
        canon, review = [], []
        for key, variants in groups.items():
            total = sum(v['q'] for v in variants.values())
            # canonical spelling = most used variant, ties → shortest
            best = sorted(variants.items(), key=lambda kv: (-kv[1]['q'], len(kv[0])))[0][0]
            merged = Counter()
            for v in variants.values():
                merged.update(v['tables'])
            rec = {
                'topic': best,
                'questions': total,
                'variants': sorted(
                    [{'text': v, 'questions': d['q'], 'tables': dict(d['tables'])}
                     for v, d in variants.items()],
                    key=lambda x: -x['questions']),
                'tables': dict(merged),
            }
            reasons = []
            if DAY_KEY.match(best):
                reasons.append('quiz day bucket, not a topic')
            if clean(best).lower() == clean(subject).lower():
                reasons.append('same as the subject name')
            if total <= 2:
                reasons.append('≤2 questions')
            if reasons:
                rec['reasons'] = reasons
                review.append(rec)
            else:
                canon.append(rec)
        canon.sort(key=lambda x: (-x['questions'], x['topic'].lower()))
        review.sort(key=lambda x: (-x['questions'], x['topic'].lower()))
        proposal[subject] = {
            'topics': [c['topic'] for c in canon],
            'detail': canon,
            'needs_review': review,
        }

    (ROOT / 'analysis').mkdir(exist_ok=True)
    (ROOT / 'analysis/topics-proposal.json').write_text(
        json.dumps(proposal, ensure_ascii=False, indent=1))

    lines = [
        '# Proposed canonical topic list (for review — nothing applied)',
        '',
        'Generated from the topic strings already stored in `pyq_papers`, `mock_tests`',
        'and `quiz_questions`. Variants that differ only by case/punctuation are merged',
        'under the most-used spelling. Nothing has been tagged or updated.',
        '',
        'Each subject has two lists: **proposed topics** (usable as-is) and',
        '**needs review** (structural keys, placeholders, or ≤2 questions).',
        '',
    ]
    for subject in sorted(proposal):
        p = proposal[subject]
        lines.append(f'## {subject} — {len(p["topics"])} proposed topics')
        lines.append('')
        for c in p['detail']:
            suffix = ''
            if len(c['variants']) > 1:
                suffix = '  — merged: ' + ' / '.join(v['text'] for v in c['variants'])
            lines.append(f'- {c["topic"]} ({c["questions"]}){suffix}')
        lines.append('')
        if p['needs_review']:
            lines.append(f'### {subject} — needs review ({len(p["needs_review"])})')
            lines.append('')
            for c in p['needs_review']:
                why = '; '.join(c.get('reasons', []))
                lines.append(f'- {c["topic"]} ({c["questions"]}) — {why}')
            lines.append('')
    (ROOT / 'analysis/topics-proposal.md').write_text('\n'.join(lines))

    print('subjects:', {s: len(p['topics']) for s, p in proposal.items()})
    print('wrote analysis/topics-proposal.{json,md}')


if __name__ == '__main__':
    main()
