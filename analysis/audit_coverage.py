"""Read-only coverage audit for CUET Pro content tables.

Uses the publishable (anon) key already shipped in src/lib/supabase.js — no
service key, no writes. Fetches in pages to dodge the PostgREST 1000-row cap and
computes, per paper / per subject, how many questions are missing topic,
difficulty or explanation.

Output: analysis/coverage-audit.json (machine) + printed summary.
"""
import json, re, sys, urllib.request, urllib.error
from pathlib import Path

ROOT = Path('/root/cuetpro-learning-dashboard')
src = (ROOT / 'src/lib/supabase.js').read_text()
_url = re.search(r"https://([a-z0-9]+)\.supabase\.co", src)
_key = re.search(r"'(sb_publishable_[^']+)'", src)
if not _url or not _key:
    raise SystemExit('could not read the project URL / publishable key from src/lib/supabase.js')
URL, KEY = _url.group(0), _key.group(1)

PAGE = 15


def get(path):
    req = urllib.request.Request(URL + '/rest/v1/' + path, headers={
        'apikey': KEY, 'Authorization': 'Bearer ' + KEY, 'Accept': 'application/json'})
    try:
        with urllib.request.urlopen(req, timeout=120) as r:
            return json.loads(r.read()), r.headers.get('Content-Range')
    except urllib.error.HTTPError as e:
        print('HTTP', e.code, path[:80], e.read()[:200])
        return [], None


def paged(table, select, order='id'):
    out, start = [], 0
    while True:
        rows, cr = get(f'{table}?select={select}&order={order}&offset={start}&limit={PAGE}')
        out += rows
        if len(rows) < PAGE:
            return out
        start += PAGE


def has(v):
    return v is not None and str(v).strip() != ''


def audit_paper_rows(table, rows, name_key='name', subject_key='subject'):
    per_paper, per_subject = [], {}
    for row in rows:
        qs = row.get('questions') or []
        if isinstance(qs, str):
            try:
                qs = json.loads(qs)
            except Exception:
                qs = []
        rec = {
            'table': table, 'id': row.get('id'), 'name': row.get(name_key),
            'subject': row.get(subject_key), 'questions': len(qs),
            'missing_topic': 0, 'missing_difficulty': 0, 'missing_explanation': 0,
        }
        for q in qs:
            if not has(q.get('topic')):
                rec['missing_topic'] += 1
            if not has(q.get('difficulty')):
                rec['missing_difficulty'] += 1
            if not has(q.get('explanation')):
                rec['missing_explanation'] += 1
        per_paper.append(rec)
        s = per_subject.setdefault(rec['subject'] or '(none)', {
            'papers': 0, 'questions': 0, 'missing_topic': 0,
            'missing_difficulty': 0, 'missing_explanation': 0})
        s['papers'] += 1
        for k in ('questions', 'missing_topic', 'missing_difficulty', 'missing_explanation'):
            s[k] += rec[k]
    return per_paper, per_subject


def main():
    result = {'generated_for': 'analysis/01-data', 'tables': {}}

    # ── pyq_papers ────────────────────────────────────────────────
    pyq = paged('pyq_papers', 'id,subject,name,year,shift,date,total_questions,questions')
    p_papers, p_subj = audit_paper_rows('pyq_papers', pyq)
    result['tables']['pyq_papers'] = {'papers': p_papers, 'by_subject': p_subj}

    # ── mock_tests ────────────────────────────────────────────────
    mocks = paged('mock_tests', 'id,num,subject,name,total_questions,questions')
    m_papers, m_subj = audit_paper_rows('mock_tests', mocks)
    result['tables']['mock_tests'] = {'papers': m_papers, 'by_subject': m_subj}

    # ── quiz_questions (one row per question) ─────────────────────
    subs, _ = get('subjects?select=id,key,name')
    key_by_id = {s['id']: (s.get('name') or s.get('key')) for s in subs}
    quizzes = paged('quiz_questions', 'id,subject_id,topic,question,difficulty,explanation')
    q_subj = {}
    q_rows = []
    for r in quizzes:
        subj = key_by_id.get(r.get('subject_id'), '(unknown)')
        rec = {
            'id': r['id'], 'subject': subj, 'topic': r.get('topic'),
            'missing_topic': 0 if has(r.get('topic')) else 1,
            'missing_difficulty': 0 if has(r.get('difficulty')) else 1,
            'missing_explanation': 0 if has(r.get('explanation')) else 1,
        }
        q_rows.append(rec)
        s = q_subj.setdefault(subj, {'questions': 0, 'missing_topic': 0,
                                     'missing_difficulty': 0, 'missing_explanation': 0})
        s['questions'] += 1
        for k in ('missing_topic', 'missing_difficulty', 'missing_explanation'):
            s[k] += rec[k]
    result['tables']['quiz_questions'] = {'rows': q_rows, 'by_subject': q_subj}

    out = ROOT / 'analysis' / 'coverage-audit.json'
    out.parent.mkdir(exist_ok=True)
    out.write_text(json.dumps(result, ensure_ascii=False, indent=1))

    print('wrote', out)
    for t, d in result['tables'].items():
        print(f'\n== {t} ==')
        for s, v in sorted(d['by_subject'].items(), key=lambda x: str(x[0])):
            print(f'  {str(s)[:34]:34s} {v}')


if __name__ == '__main__':
    main()
