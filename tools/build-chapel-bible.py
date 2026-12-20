"""Package the public-domain U.S. text of the KJV (Project Gutenberg #7999).
Usage: python tools/build-chapel-bible.py 7999.txt
"""
import gzip
import itertools
import json
from pathlib import Path
import re
import sys

source = Path(sys.argv[1]).read_text(encoding="utf-8-sig")
body = source.split("*** START OF THE PROJECT GUTENBERG EBOOK", 1)[1]
body = body.split("*** END OF THE PROJECT GUTENBERG EBOOK", 1)[0]
body = body.replace("\n0$:001:001 ", "\n02:001:001 ")
books = re.split(r"^(?:BOOK|PreviousHomeNext Book) (\d\d) (.+)\s*$", body, flags=re.M)[1:]
assert len(books) == 198, len(books)
out = Path("assets/kjv")
out.mkdir(parents=True, exist_ok=True)
manifest = []
for num, name, content in zip(books[::3], books[1::3], books[2::3]):
    parts = re.split(r"^(\d\d):(\d\d\d):(\d\d\d)\s+", content, flags=re.M)[1:]
    chapters = {}
    for book, chapter, verse, text in zip(parts[::4], parts[1::4], parts[2::4], parts[3::4]):
        ch = chapters.setdefault(int(chapter), [])
        assert int(verse) == len(ch) + 1, (num, chapter, verse)
        line = re.sub(r"\s+", " ", text).strip()
        assert line
        ch.append(line)
    assert list(chapters) == list(range(1, len(chapters)+1))
    payload = json.dumps(list(chapters.values()), ensure_ascii=False, separators=(",", ":")).encode()
    (out / f"{num}.json.gz").write_bytes(gzip.compress(payload, compresslevel=9, mtime=0))
    manifest.append({"number":num, "title":name.strip(), "chapters":len(chapters)})
assert sum(b["chapters"] for b in manifest) == 1189
assert sum(len(c) for b in manifest for c in json.loads(gzip.decompress((out / f"{b['number']}.json.gz").read_bytes()))) == 31102
(out / "books.json").write_text(json.dumps(manifest, ensure_ascii=False, separators=(",", ":"))+"\n", encoding="utf-8")
