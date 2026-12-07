#!/usr/bin/env python3
"""Fetch the English text of the Book of Mormon and write data/bom-<book>.text.js for each of its 15 books.

  Source : Project Gutenberg eBook #17, "The Book of Mormon" (https://www.gutenberg.org/ebooks/17) — a pre-1930 edition with the
           familiar chapter:verse numbering, in the public domain in the United States.
  Chinese: none. The official Chinese translation is © Intellectual Reserve, Inc., so this site does NOT copy it; the reader shows
           English only (BOOK.enOnly) and links each chapter to the Church's own Chinese pages. `zh` is therefore "".

Usage:  python scripts/fetch_bom.py            # downloads (or reuses scripts/.cache/pg17.txt) and writes all 15 books
"""
from __future__ import annotations

import json
import re
import sys
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CACHE = ROOT / "scripts" / ".cache" / "pg17.txt"
URL = "https://www.gutenberg.org/cache/epub/17/pg17.txt"
UA = {"User-Agent": "bible-character-site/0.1 (personal study project)"}

# site book id -> (heading used by the Gutenberg text, chapters, verses in the familiar modern numbering)
BOOKS = {
    "bom-1nephi": ("1 Nephi", 22, 618),
    "bom-2nephi": ("2 Nephi", 33, 779),
    "bom-jacob": ("Jacob", 7, 203),
    "bom-enos": (None, 1, 27),
    "bom-jarom": (None, 1, 15),
    "bom-omni": (None, 1, 30),
    "bom-wordsofmormon": (None, 1, 18),
    "bom-mosiah": ("Mosiah", 29, 785),
    "bom-alma": ("Alma", 63, 1975),
    "bom-helaman": ("Helaman", 16, 497),
    "bom-3nephi": ("3 Nephi", 30, 785),
    "bom-4nephi": (None, 1, 49),
    "bom-mormon": ("Mormon", 9, 227),
    "bom-ether": ("Ether", 15, 433),
    "bom-moroni": ("Moroni", 10, 163),
}
HEAD_TO_ID = {v[0]: k for k, v in BOOKS.items() if v[0]}
UNLABELED = ["bom-enos", "bom-jarom", "bom-omni", "bom-wordsofmormon"]   # follow Jacob, verse lines have no book name
HEADER_RE = re.compile(r"^(1 Nephi|2 Nephi|Jacob|Mosiah|Alma|Helaman|3 Nephi|Mormon|Ether|Moroni) Chapter (\d+)\s*$")
VERSE_RE = re.compile(r"^(?:(4 Nephi) )?(\d+):(\d+) (.*)$")


def load() -> list[str]:
    if not CACHE.exists():
        CACHE.parent.mkdir(parents=True, exist_ok=True)
        req = urllib.request.Request(URL, headers=UA)
        with urllib.request.urlopen(req, timeout=60) as r:
            CACHE.write_bytes(r.read())
    text = CACHE.read_text(encoding="utf-8")
    start = text.index("1 Nephi Chapter 1")
    end = text.index("*** END OF THE PROJECT GUTENBERG EBOOK")
    return text[start:end].splitlines()


BOOK_NAMES = "1 Nephi|2 Nephi|Jacob|Mosiah|Alma|Helaman|3 Nephi|4 Nephi|Mormon|Ether|Moroni"


def split_inline(out: dict, b: str, c: int, n: int) -> int:
    """A few verses start in the middle of a printed line ("... earth. Alma 24:18 And this ...", "... them. 2:13 Neither ...").
    Split the open verse at its own next verse marker; returns the verse number now open."""
    while True:
        cur = out[b][c][n]
        m = re.search(rf"\s(?:(?:{BOOK_NAMES}) )?{c}:{n + 1} (?=\S)", cur)
        if not m:
            return n
        out[b][c][n] = cur[: m.start()]
        n += 1
        out[b][c][n] = cur[m.end():]


def parse(lines: list[str]) -> dict[str, dict[int, dict[int, str]]]:
    out: dict[str, dict[int, dict[int, str]]] = {k: {} for k in BOOKS}
    book, chap, unl = None, 0, -1
    open_v: tuple[str, int, int] | None = None
    prev_blank = True
    for raw in lines:
        line = raw.rstrip()
        if not line.strip():
            open_v, prev_blank = None, True
            continue
        m = HEADER_RE.match(line)
        if m and prev_blank:
            book, chap, open_v = HEAD_TO_ID[m.group(1)], int(m.group(2)), None
            prev_blank = False
            continue
        v = VERSE_RE.match(line) if prev_blank else None
        if v:
            four, c, n, rest = v.group(1), int(v.group(2)), int(v.group(3)), v.group(4)
            if four:
                book, chap = "bom-4nephi", c
            elif book in ("bom-jacob",) + tuple(UNLABELED) and c == 1 and n == 1 and not (book == "bom-jacob" and chap == 1):
                unl += 1                                   # a "1:1" with no heading: the next of Enos, Jarom, Omni, Words of Mormon
                book, chap = UNLABELED[unl], 1
            elif c != chap:
                sys.exit(f"unexpected chapter in verse line: {line[:60]!r} (book {book}, chapter {chap})")
            out[book].setdefault(chap, {})[n] = rest.strip()
            n = split_inline(out, book, chap, n)
            open_v = (book, chap, n)
            prev_blank = False
            continue
        if open_v and not prev_blank:
            b, c, n = open_v
            out[b][c][n] += " " + line.strip()
            open_v = (b, c, split_inline(out, b, c, n))
        prev_blank = False
    return out


def clean(s: str) -> str:
    return re.sub(r"\s+", " ", s).strip()


def main() -> None:
    parsed = parse(load())
    bad = False
    for bid, (_, chapters, verses) in BOOKS.items():
        ch = parsed[bid]
        nv = sum(len(x) for x in ch.values())
        gaps = [(c, n) for c, vs in ch.items() for n in range(1, max(vs) + 1) if n not in vs]
        ok = len(ch) == chapters and sorted(ch) == list(range(1, chapters + 1)) and not gaps
        print(f"{bid:18s} chapters {len(ch):3d}/{chapters:3d}  verses {nv:5d} (modern count {verses})  gaps {len(gaps)}  {'ok' if ok else 'CHECK'}")
        bad |= not ok
        body = {str(c): {str(n): {"zh": "", "en": clean(t)} for n, t in sorted(vs.items())} for c, vs in sorted(ch.items())}
        js = (
            "// Generated by scripts/fetch_bom.py — English only. Source: The Book of Mormon, Project Gutenberg eBook #17\n"
            "// (https://www.gutenberg.org/ebooks/17), public domain in the United States. No Chinese text is included on purpose:\n"
            "// the official Chinese translation is copyrighted (© Intellectual Reserve, Inc.); the site links to it instead.\n"
            'window.BIBLE_TEXT = window.BIBLE_TEXT || {};\n'
            f'window.BIBLE_TEXT["{bid}"] = ' + json.dumps(body, ensure_ascii=False, indent=1) + ";\n"
        )
        (ROOT / "data" / f"{bid}.text.js").write_text(js, encoding="utf-8")
    sys.exit(1 if bad else 0)


if __name__ == "__main__":
    main()
