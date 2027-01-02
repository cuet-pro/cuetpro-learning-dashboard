#!/usr/bin/env python3
"""Clean source artefacts out of imported papers.

  * `![Figure](https://…)` markdown images → download into public/pyq-figs/<slug>/
    and move into the question's `images`
  * questions the source itself flags as broken (`Marked "Drop" on AfterBoards…`,
    `the question figure is missing in the source…`, `AfterBoards lists more than
    one correct option…`) → removed from the paper, count fixed
  * stray `UGCNET` watermark tokens stripped from stems

Usage: python3 scripts/pyq/clean_artifacts.py [--dry]
"""
import json
import os
import re
import sys
import urllib.request

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from import_parsed import sql, fetch_paper  # noqa: E402

REPO = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
PUBLIC = os.path.join(REPO, 'public')

MD = re.compile(r'!\[Figure\]\((https?://[^)]+)\)')
BROKEN = re.compile(r'(Marked "Drop" on AfterBoards|question figure is missing in the source|'
                    r'AfterBoards lists more than one correct option)', re.I)


def slug_of(paper):
    for q in paper['questions']:
        for im in (q.get('images') or []):
            m = re.match(r'/pyq-figs/([^/]+)/', im)
            if m:
                return m.group(1)
    for q in paper['questions']:
        for o in (q.get('option_images') or []):
            for im in (o or []):
                m = re.match(r'/pyq-figs/([^/]+)/', im)
                if m:
                    return m.group(1)
    return None


def main():
    dry = '--dry' in sys.argv
    rows = sql("select id, name, subject, year from pyq_papers where year >= 2024 order by year, name")
    dropped = fixed = fetched = 0
    for row in rows:
        paper = fetch_paper(row['id'])
        slug = slug_of(paper)
        changed = False
        out = []
        n_img = 0
        for q in paper['questions']:
            txt = q.get('question') or ''
            if MD.search(txt):
                for url in MD.findall(txt):
                    if slug:
                        dst = os.path.join(PUBLIC, 'pyq-figs', slug)
                        os.makedirs(dst, exist_ok=True)
                        name = f"img-web-{len(os.listdir(dst)) + 1:03d}.png"
                        if not dry:
                            try:
                                req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
                                with urllib.request.urlopen(req, timeout=60) as r:
                                    open(os.path.join(dst, name), 'wb').write(r.read())
                            except Exception as e:  # noqa: BLE001
                                print('  ! fetch failed', url, e)
                                continue
                        q.setdefault('images', []).append(f'/pyq-figs/{slug}/{name}')
                        n_img += 1
                        fetched += 1
                txt = MD.sub('', txt)
                q['question'] = re.sub(r'\n{3,}', '\n\n', txt).strip()
                changed = True
            if BROKEN.search(txt):
                dropped += 1
                changed = True
                continue
            if 'UGCNET' in txt:
                q['question'] = txt.replace('UGCNET', '').strip()
                changed = True
            out.append(q)
        if changed:
            fixed += 1
            print(f"{row['name']}: kept {len(out)}/{len(paper['questions'])}"
                  f"{' (+' + str(n_img) + ' figures)' if n_img else ''}")
            if not dry:
                payload = json.dumps(out, ensure_ascii=False)
                sql(f"update pyq_papers set questions = $json${payload}$json$::jsonb, "
                    f"total_questions = {len(out)} where id = '{row['id']}'")
    print(f"papers changed={fixed} dropped={dropped} figures={fetched}")


if __name__ == '__main__':
    main()
