#!/usr/bin/env bash
# Downloads the full-size Canva kankotri cards into site/cards at build time.
# If a download fails (links expire), the small preview already in the repo is kept.
set -u
ok=0;fail=0
while read -r dest url; do
  [ -z "$dest" ] && continue
  mkdir -p "site/cards/$(dirname "$dest")"
  if curl -fsSL --retry 2 --max-time 60 -o "site/cards/$dest.tmp" "$url" && [ -s "site/cards/$dest.tmp" ]; then
    mv "site/cards/$dest.tmp" "site/cards/$dest"; ok=$((ok+1))
  elif curl -fsSL --retry 2 --max-time 60 -o "site/cards/$dest.tmp" "https://kankotri-studio-nine.vercel.app/cards/$dest" && [ "$(wc -c < "site/cards/$dest.tmp")" -gt 60000 ]; then
    mv "site/cards/$dest.tmp" "site/cards/$dest"; ok=$((ok+1)); echo "copied $dest from the live site"
  else
    rm -f "site/cards/$dest.tmp"; fail=$((fail+1)); echo "kept preview for $dest"
  fi
done < urls.txt
echo "cards downloaded: $ok, previews kept: $fail"
bash tools/frames.sh || true
