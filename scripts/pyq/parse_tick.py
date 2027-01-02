#!/usr/bin/env python3
"""Parse the 'Q1. [Section > Topic · Easy] … ✔ (1) …' DOCX variant.

The content team ships a second layout (GAT 2026, AfterBoards export):

    Q1. [Arithmetic > Time, Speed & Distance · Easy]
    A train travels 72.5 km/hr. How many meters will it travel in 18 minutes?
    ✔ (1) 21750 meters
       (2) 22844 meters
       (3) 23950 meters
       (4) 20650 meters

The correct option carries a green tick — that is the answer key, nothing else
in the file is trusted for it. Visual options carry their own picture.

Same output shape as parse_docx.parse(), plus `option_images` (4 entries, each a
list of file names or []).
"""
import json
import os
import re
import sys
import urllib.request

import docx
from docx.table import Table

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from parse_docx import iter_blocks, para_text_and_images, table_rows  # noqa: E402

LETTERS = 'ABCD'
MD = re.compile(r'!\[Figure\]\((https?://[^)]+)\)')
HEAD = re.compile(r'^\s*Q\s*(\d+)\s*[.)]\s*(?:\[(.*?)\])?\s*')
OPT = re.compile(r'^\s*(✔|✓|☑)?\s*\((\d)\)\s*(.*)$')
META = re.compile(r'^\s*(.+?)\s*>\s*(.+?)\s*[·•]\s*(\w+)\s*$')


def parse(path, out_dir, key=None):
    doc = docx.Document(path)
    key = key or os.path.splitext(os.path.basename(path))[0]
    key = re.sub(r'[^A-Za-z0-9._-]+', '-', key)[:80]
    img_dir = os.path.join(out_dir, key)
    os.makedirs(img_dir, exist_ok=True)
    img_state = {'n': 0}

    questions = []
    cur = None

    def new_q(num, tag):
        q = {'num': num, 'question': '', 'options': ['', '', '', ''], 'answer_index': None,
             'answer': None, 'explanation': '', 'topic': '', 'difficulty': '', 'type': '',
             'tables': [], 'images': [], 'option_images': [[], [], [], []]}
        if tag:
            m = META.match(tag)
            if m:
                q['section'] = m.group(1).strip()
                q['topic'] = m.group(2).strip()
                q['difficulty'] = m.group(3).strip().lower()
            else:
                q['section'] = tag.strip()
        return q

    def grab_md(text):
        """download ![](url) figures from the source page into img_dir"""
        got = []
        for url in MD.findall(text or ''):
            img_state['n'] += 1
            name = f"img-web-{img_state['n']:03d}.png"
            try:
                req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
                with urllib.request.urlopen(req, timeout=60) as r:
                    open(os.path.join(img_dir, name), 'wb').write(r.read())
                got.append(name)
            except Exception:  # noqa: BLE001
                img_state['n'] -= 1
        return got

    for block in iter_blocks(doc):
        if isinstance(block, Table):
            if cur is not None:
                rows = table_rows(block)
                if rows:
                    cur['tables'].append({'rows': rows})
            continue

        text, imgs = para_text_and_images(block, doc, img_dir, img_state)
        raw = (block.text or '')
        md_imgs = grab_md(raw)
        if md_imgs:
            imgs = list(imgs) + md_imgs
            text = MD.sub('', text)
            raw = MD.sub('', raw)
        hm = HEAD.match(raw)
        if hm and not imgs:
            cur = new_q(int(hm.group(1)), hm.group(2))
            questions.append(cur)
            tail = raw[hm.end():].strip()
            if tail:
                cur['question'] = tail
            continue
        if cur is None:
            continue

        om = OPT.match(raw)
        if om:
            i = int(om.group(2)) - 1
            if 0 <= i < 4:
                if om.group(1):
                    cur['answer_index'] = i
                    cur['answer'] = LETTERS[i]
                body = om.group(3).strip()
                if body:
                    cur['options'][i] = (cur['options'][i] + ' ' + body).strip()
                if imgs:
                    cur['option_images'][i].extend(imgs)
            continue

        if imgs:
            cur['images'].extend(imgs)
        if text.strip():
            t = text.strip()
            if re.match(r'^(Source:|The correct option|CUET .*\d{4}$|\d+(st|nd|rd|th)?\s+\w+\s+Shift)', t, re.I):
                continue
            if re.match(r'^\d+\s+questions with Answer Key', t, re.I):
                continue
            cur['question'] = (cur['question'] + '\n' + t).strip() if cur['question'] else t

    for q in questions:
        if not q['answer']:
            q['answer_index'] = None

    return {'key': key, 'file': os.path.basename(path),
            'meta': {'count': len(questions)}, 'questions': questions,
            'image_dir': img_dir if img_state['n'] else None}


def main():
    path, out_dir = sys.argv[1], sys.argv[2]
    os.makedirs(out_dir, exist_ok=True)
    paper = parse(path, out_dir)
    out = os.path.join(out_dir, paper['key'] + '.json')
    json.dump(paper, open(out, 'w'), ensure_ascii=False)
    qs = paper['questions']
    print(f"{paper['key']}: {len(qs)} q, "
          f"{sum(1 for q in qs if q['answer_index'] is not None)} keyed, "
          f"{sum(len(q['images']) for q in qs)} imgs, "
          f"{sum(sum(len(o) for o in q['option_images']) for q in qs)} opt-imgs -> {out}")


if __name__ == '__main__':
    main()
