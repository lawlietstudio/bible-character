#!/usr/bin/env python3
"""Fetch the full text of a book in two public-domain translations and write data/<book>.text.js.

  Chinese : 和合本 (CUV, Traditional)  via bible.fhl.net  (信望愛站)
  English : World English Bible (WEB)   via bible-api.com

Usage:  python scripts/fetch_verses.py            # Daniel (default)
Output: window.BIBLE_TEXT["daniel"] = { "1": { "1": {zh, en}, ... }, ... }
"""
from __future__ import annotations

import json
import re
import sys
import time
import urllib.parse
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
BOOKS = {
    # id: (FHL short Chinese name, bible-api slug, chapters)
    "genesis": ("創", "genesis", 50),
    "exodus": ("出", "exodus", 40),
    "leviticus": ("利", "leviticus", 27),
    "numbers": ("民", "numbers", 36),
    "deuteronomy": ("申", "deuteronomy", 34),
    "joshua": ("書", "joshua", 24),
    "judges": ("士", "judges", 21),
    "1samuel": ("撒上", "1+samuel", 31),
    "2samuel": ("撒下", "2+samuel", 24),
    "1kings": ("王上", "1+kings", 22),
    "2kings": ("王下", "2+kings", 25),
    "1chronicles": ("代上", "1+chronicles", 29),
    "2chronicles": ("代下", "2+chronicles", 36),
    "ezra": ("拉", "ezra", 10),
    "nehemiah": ("尼", "nehemiah", 13),
    "esther": ("斯", "esther", 10),
    "job": ("伯", "job", 42),
    "psalms": ("詩", "psalms", 150),
    "proverbs": ("箴", "proverbs", 31),
    "ecclesiastes": ("傳", "ecclesiastes", 12),
    "songofsongs": ("歌", "song+of+solomon", 8),
    "isaiah": ("賽", "isaiah", 66),
    "daniel": ("但", "daniel", 12),
    "ruth": ("得", "ruth", 4),
    "jeremiah": ("耶", "jeremiah", 52),
    "lamentations": ("哀", "lamentations", 5),
    "ezekiel": ("結", "ezekiel", 48),
    "hosea": ("何", "hosea", 14),
    "joel": ("珥", "joel", 3),
    "amos": ("摩", "amos", 9),
    "obadiah": ("俄", "obadiah", 1),
    "jonah": ("拿", "jonah", 4),
    "micah": ("彌", "micah", 7),
    "nahum": ("鴻", "nahum", 3),
    "habakkuk": ("哈", "habakkuk", 3),
    "zephaniah": ("番", "zephaniah", 3),
    "haggai": ("該", "haggai", 2),
    "zechariah": ("亞", "zechariah", 14),
    "malachi": ("瑪", "malachi", 4),
    "matthew": ("太", "matthew", 28),
    "mark": ("可", "mark", 16),
    "luke": ("路", "luke", 24),
    "john": ("約", "john", 21),
    "acts": ("徒", "acts", 28),
    "romans": ("羅", "romans", 16),
    "1corinthians": ("林前", "1+corinthians", 16),
    "2corinthians": ("林後", "2+corinthians", 13),
    "galatians": ("加", "galatians", 6),
    "ephesians": ("弗", "ephesians", 6),
    "philippians": ("腓", "philippians", 4),
    "colossians": ("西", "colossians", 4),
    "1thessalonians": ("帖前", "1+thessalonians", 5),
    "2thessalonians": ("帖後", "2+thessalonians", 3),
    "1timothy": ("提前", "1+timothy", 6),
    "2timothy": ("提後", "2+timothy", 4),
    "titus": ("多", "titus", 3),
    "philemon": ("門", "philemon", 1),
    "hebrews": ("來", "hebrews", 13),
    "james": ("雅", "james", 5),
    "1peter": ("彼前", "1+peter", 5),
    "2peter": ("彼後", "2+peter", 3),
    "1john": ("約一", "1+john", 5),
    "2john": ("約二", "2+john", 1),
    "3john": ("約三", "3+john", 1),
    "jude": ("猶", "jude", 1),
    "revelation": ("啟", "revelation", 22),
}
UA = {"User-Agent": "bible-character-site/0.1 (personal study project)"}


def get_json(url: str) -> dict:
    for attempt in range(4):
        try:
            req = urllib.request.Request(url, headers=UA)
            with urllib.request.urlopen(req, timeout=30) as r:
                return json.loads(r.read().decode("utf-8"))
        except Exception as e:  # noqa: BLE001
            print(f"  retry {attempt + 1} ({e})", file=sys.stderr)
            time.sleep(2 + attempt * 3)
    raise RuntimeError(f"failed: {url}")


def clean_zh(s: str) -> str:
    # FHL pads 神 / 主 etc. with ideographic spaces for typesetting; drop them.
    s = re.sub(r"[　 ]+", "", s).strip()
    # Where 和合本 runs two verses together, FHL leaves a one-letter placeholder ("a") in the second one
    # (Jer 34:9, 34:19, 43:6). Show an explicit, mutable note instead.
    return "（見上節）" if re.fullmatch(r"[a-z]", s) else s


def clean_en(s: str) -> str:
    return re.sub(r"\s+", " ", s).strip()


def fetch_book(book: str) -> dict:
    zh_name, slug, chapters = BOOKS[book]
    out: dict[str, dict] = {}
    for ch in range(1, chapters + 1):
        print(f"{book} {ch} …", flush=True)
        zh = get_json(
            "https://bible.fhl.net/json/qb.php?"
            + urllib.parse.urlencode({"chineses": zh_name, "chap": ch, "version": "unv", "gb": 0})
        )
        # bible-api.com reads "obadiah 1" as *verse* 1 for one-chapter books, so ask for the verse range explicitly
        ref = f"{slug}+{ch}:1-{len(zh['record'])}" if chapters == 1 else f"{slug}+{ch}"
        try:
            en = get_json(f"https://bible-api.com/{ref}?translation=web")
        except RuntimeError:
            # WEB numbers some books one verse shorter than 和合本 (e.g. 3 John has 14 verses, 和合本 15): retry without the last verse
            if chapters != 1:
                raise
            en = get_json(f"https://bible-api.com/{slug}+{ch}:1-{len(zh['record']) - 1}?translation=web")
        verses: dict[str, dict] = {}
        for rec in zh["record"]:
            verses[str(rec["sec"])] = {"zh": clean_zh(rec["bible_text"]), "en": ""}
        for v in en["verses"]:
            verses.setdefault(str(v["verse"]), {"zh": "", "en": ""})["en"] = clean_en(v["text"])
        for k, v in verses.items():
            if v["zh"] and not v["en"] and chapters == 1 and int(k) == len(zh["record"]):
                v["en"] = "(included in the previous verse in the WEB numbering)"
        missing = [k for k, v in verses.items() if not v["zh"] or not v["en"]]
        if missing:
            print(f"  WARNING chapter {ch}: incomplete verses {missing}", file=sys.stderr)
        out[str(ch)] = dict(sorted(verses.items(), key=lambda kv: int(kv[0])))
        time.sleep(2.5)  # bible-api.com is rate limited (15 req / 30 s)
    return out


def main() -> None:
    book = sys.argv[1] if len(sys.argv) > 1 else "daniel"
    data = fetch_book(book)
    total = sum(len(c) for c in data.values())
    target = ROOT / "data" / f"{book}.text.js"
    target.write_text(
        "// Generated by scripts/fetch_verses.py — 和合本 (CUV, public domain) + World English Bible (public domain)\n"
        "window.BIBLE_TEXT = window.BIBLE_TEXT || {};\n"
        f"window.BIBLE_TEXT[{json.dumps(book)}] = {json.dumps(data, ensure_ascii=False, indent=1)};\n",
        encoding="utf-8",
    )
    print(f"wrote {target} — {len(data)} chapters, {total} verses")


if __name__ == "__main__":
    main()
