#!/usr/bin/env python3
"""Parse a CUET PYQ DOCX (the '{QUESTION BEGINS} … {QUESTION ENDS}' format).

Extracts, per question:
  num, question, options[4], answer_index (0-based), answer (letter),
  explanation, topic, difficulty, type, tables[], images[]

Tables that sit between the question text and the options (List-I / List-II,
data tables) become structured rows — the renderer prints them as a real table
instead of a pipe-soup string.

Inline pictures are written to <out_dir>/<paper_key>/img-<n>.<ext> and the
question carries the relative path, so the importer can copy them into
public/pyq-figs/ later.

Usage:
  python3 scripts/pyq/parse_docx.py <file.docx> <out_dir> [--key PAPER_KEY]
"""
import json
import os
import re
import sys
import zipfile

import docx
from docx.oxml.ns import qn
from docx.table import Table
from docx.text.paragraph import Paragraph

MARKER = re.compile(r'\{([A-Z][A-Z0-9 ]*)\}')
LETTERS = 'ABCD'
FIELDS = {
    'QUESTION NUMBER': 'num', 'SUBJECT': 'subject', 'TOPIC': 'topic', 'TAGS': 'tags',
    'QUESTION TYPE': 'qtype', 'QUESTION TEXT': 'question', 'OPTION 1': 'opt1',
    'OPTION 2': 'opt2', 'OPTION 3': 'opt3', 'OPTION 4': 'opt4',
    'RIGHT ANSWER': 'right', 'EXPLANATION': 'explanation', 'CORRECT MARKS': 'pos',
    'NEGATIVE MARKS': 'neg', 'DIFFICULTY': 'difficulty',
}


def iter_blocks(doc):
    body = doc.element.body
    for child in body.iterchildren():
        if child.tag == qn('w:p'):
            yield Paragraph(child, doc)
        elif child.tag == qn('w:tbl'):
            yield Table(child, doc)


def table_rows(tbl):
    rows = []
    for r in tbl.rows:
        cells = []
        seen = set()
        for c in r.cells:
            # merged cells repeat the same element — keep one copy
            if id(c._tc) in seen:
                continue
            seen.add(id(c._tc))
            cells.append(re.sub(r'\s+', ' ', c.text or '').strip())
        rows.append(cells)
    rows = [r for r in rows if any(r)]
    return rows


def para_text_and_images(par, doc, img_dir, img_state):
    """Return (text, [image_rel_paths]) for one paragraph."""
    texts = []
    imgs = []
    for run in par.runs:
        if run.text:
            texts.append(run.text)
        for blip in run._element.findall('.//' + qn('a:blip')):
            rid = blip.get(qn('r:embed'))
            if not rid:
                continue
            part = doc.part.related_parts.get(rid)
            if part is None:
                continue
            ext = os.path.splitext(str(part.partname))[1] or '.png'
            img_state['n'] += 1
            name = f"img-{img_state['n']:03d}{ext}"
            path = os.path.join(img_dir, name)
            with open(path, 'wb') as fh:
                fh.write(part.blob)
            imgs.append(name)
    # text outside runs (hyperlinks etc.)
    if not texts:
        texts.append(par.text or '')
    return ''.join(texts), imgs


def parse(path, out_dir, key=None):
    doc = docx.Document(path)
    key = key or os.path.splitext(os.path.basename(path))[0]
    key = re.sub(r'[^A-Za-z0-9._-]+', '-', key)[:80]
    img_dir = os.path.join(out_dir, key)
    os.makedirs(img_dir, exist_ok=True)

    img_state = {'n': 0}
    questions = []
    cur = None
    field = None          # current field name we are appending text to

    def new_q():
        return {'num': None, 'question': '', 'options': ['', '', '', ''], 'answer_index': None,
                'answer': None, 'explanation': '', 'topic': '', 'difficulty': '',
                'type': '', 'tables': [], 'images': []}

    for block in iter_blocks(doc):
        if isinstance(block, Table):
            if cur is not None:
                rows = table_rows(block)
                if rows:
                    cur['tables'].append({'rows': rows})
            continue

        text, imgs = para_text_and_images(block, doc, img_dir, img_state)
        if imgs and cur is not None:
            for im in imgs:
                cur['images'].append(im)
        if not text.strip() and not imgs:
            continue

        # split a paragraph on markers — docs mix "{OPTION 1} X {OPTION 2} Y"
        pos = 0
        for m in MARKER.finditer(text):
            before = text[pos:m.start()]
            if before.strip() and cur is not None and field:
                _append(cur, field, before)
            name = m.group(1).strip()
            pos = m.end()
            if name == 'QUESTION BEGINS':
                cur = new_q()
                field = None
            elif name == 'QUESTION ENDS':
                if cur is not None and cur.get('num') is not None:
                    _finalise(cur)
                    questions.append(cur)
                cur = None
                field = None
            elif name in FIELDS and cur is not None:
                field = FIELDS[name]
                # the value follows in the same paragraph — handled as "before"
                # of the next marker or the tail below
        tail = text[pos:]
        if tail.strip() and cur is not None and field:
            _append(cur, field, tail)

    meta = {
        'subject': questions[0].get('_subject') if questions else '',
        'count': len(questions),
    }
    for q in questions:
        q.pop('_subject', None)
    return {'key': key, 'file': os.path.basename(path), 'meta': meta, 'questions': questions,
            'image_dir': img_dir if img_state['n'] else None}


def _append(cur, field, chunk):
    chunk = chunk.strip()
    if not chunk:
        return
    if field.startswith('opt'):
        i = int(field[-1]) - 1
        cur['options'][i] = (cur['options'][i] + ' ' + chunk).strip()
    elif field == 'subject':
        cur['_subject'] = (cur.get('_subject', '') + ' ' + chunk).strip() if cur.get('_subject') else chunk
    elif field in ('question', 'explanation', 'topic', 'difficulty', 'qtype', 'tags'):
        if field in ('topic', 'difficulty', 'qtype', 'tags'):
            cur[field] = (cur.get(field, '') + ' ' + chunk).strip() if cur.get(field) else chunk
        else:
            cur[field] = (cur[field] + '\n' + chunk).strip() if cur[field] else chunk
    elif field == 'num':
        m = re.search(r'\d+', chunk)
        if m:
            cur['num'] = int(m.group(0))
    elif field == 'right':
        m = re.search(r'\d', chunk)
        if m:
            cur['_right'] = int(m.group(0))


def _finalise(q):
    r = q.pop('_right', None)
    if r is None:
        return
    q['answer_index'] = max(0, r - 1)
    q['answer'] = LETTERS[q['answer_index']] if q['answer_index'] < len(LETTERS) else None
    q['num'] = q.get('num') or 0

    # reading-comprehension questions carry the passage inside the stem in the
    # source doc — split it back out so the reader can show it once above the
    # questions instead of pasting it into every stem
    txt = q.get('question') or ''
    if 'Question:' in txt and ('Passage:' in txt or 'passage' in txt.lower()):
        head, _, tail = txt.rpartition('Question:')
        passage = head.strip()
        passage = re.sub(r'^Read the passage given below[^\n]*\n?', '', passage, flags=re.I)
        passage = re.sub(r'^Passage:\s*', '', passage, flags=re.I).strip()
        if len(passage) > 60 and tail.strip():
            q['passage'] = passage
            q['question'] = tail.strip()


def main():
    if len(sys.argv) < 3:
        print(__doc__)
        sys.exit(1)
    path, out_dir = sys.argv[1], sys.argv[2]
    key = None
    if '--key' in sys.argv:
        key = sys.argv[sys.argv.index('--key') + 1]
    os.makedirs(out_dir, exist_ok=True)
    paper = parse(path, out_dir, key)
    out_json = os.path.join(out_dir, paper['key'] + '.json')
    with open(out_json, 'w') as fh:
        json.dump(paper, fh, ensure_ascii=False)
    print(f"{paper['key']}: {len(paper['questions'])} questions, "
          f"{sum(len(q['tables']) for q in paper['questions'])} tables, "
          f"{sum(len(q['images']) for q in paper['questions'])} images -> {out_json}")


if __name__ == '__main__':
    main()
