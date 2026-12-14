#!/usr/bin/env bash
# Usage: shoot.sh [section-id|full] [outdir]
#   full        -> tall full-page shots (phone light/dark + desktop)
#   <section>   -> one-screen shots scrolled to #<section> (home, projects, about,
#                  expertise, experience, writing, contact)
# Needs the dev server on http://localhost:5174 (npm run dev -- --port 5174 --strictPort).
set -e
T="${1:-full}"; OUT="${2:-./.roast}"; BASE="http://localhost:5174/"
mkdir -p "$OUT"
C="/c/Program Files/Google/Chrome/Application/chrome.exe"
[ -x "$C" ] || C="$(command -v google-chrome || command -v chromium || command -v chrome)"
if [ "$T" = "full" ]; then URL="$BASE"; PH=7000; DH=5000; else URL="$BASE#$T"; PH=900; DH=900; fi
shot() { "$C" --headless=new --disable-gpu --hide-scrollbars --window-size="$1" $3 \
  --virtual-time-budget=15000 --screenshot="$OUT/$T-$2.png" "$URL" 2>/dev/null; }
shot "500,$PH"   phone-light   ""
shot "500,$PH"   phone-dark    "--force-dark-mode --blink-settings=preferredColorScheme=0"
shot "1440,$DH"  desktop-light ""
ls "$OUT"/"$T"-*.png
