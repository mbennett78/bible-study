# Applies tools/xref-fixes.json to data/xref, and removes any link that only points back at its own
# verse. Safe to run again. Run from the repository root, also after tools/build-xref.py.
import json, os, pathlib

MOST = 6  # links shown for one verse
folder = pathlib.Path("data/xref")
fixes = json.load(open("tools/xref-fixes.json"))["chapters"]


def points_at_itself(link, chapter, verse):
    book, ch, rest = link.split(".")
    if f"{book}.{ch}" != chapter or ":" in rest:
        return False
    start, _, end = rest.partition("-")
    return int(start) <= verse <= int(end or start)


changed = 0
for file in sorted(folder.glob("*.json")):
    chapter = file.stem
    old = json.load(open(file))
    new = {}
    todo = fixes.get(chapter, {})
    for verse in sorted({*old, *todo}, key=int):
        fix = todo.get(verse, {})
        links = [x for x in old.get(verse, []) if x not in fix.get("drop", [])]
        links = [*fix.get("add", []), *(x for x in links if x not in fix.get("add", []))]
        links = [x for x in links if not points_at_itself(x, chapter, int(verse))][:MOST]
        if links:
            new[verse] = links
    if new != old:
        file.write_text(json.dumps(new, separators=(",", ":")))
        changed += 1
print(f"{changed} chapters changed")
