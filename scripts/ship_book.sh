#!/usr/bin/env bash
# Ships one finished book: validate → wire into index.html / README → layout + reader checks → commit → push.
# Needs the book's art already in assets/art/<book>/ and the site served locally for the checks
# (python -m http.server 8765 --bind 127.0.0.1, or set PORT).
# Usage:  scripts/ship_book.sh <book id> [--no-push]
set -euo pipefail
cd "$(dirname "$0")/.."
b="${1:?usage: scripts/ship_book.sh <book id> [--no-push]}"
port="${PORT:-8765}"
trailer="${TRAILER:-Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>}"

node scripts/validate.js "$b" | tail -1
msg="$(node scripts/add_book.js "$b" | sed -n 's/^commit message: //p')"
[ -n "$msg" ] || { echo "add_book.js printed no commit message"; exit 1; }
retry() { "$@" || { echo "(retrying once)"; sleep 5; "$@"; }; }   # a busy machine can make the headless browser slow to start
retry node scripts/check_overflow.js "$b" --port "$port"
retry node scripts/check_reader.js "$b" --port "$port"
git add README.md index.html data/"$b".* assets/art/"$b"
git commit -q -m "$msg" -m "$trailer"
git log --oneline | head -1
if [ "${2:-}" != "--no-push" ]; then git push origin main 2>&1 | tail -1; fi
