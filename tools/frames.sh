#!/usr/bin/env bash
# Build step: cuts each scroll film (site/cards/<design>/flight.mp4) into JPEG frames plus flight/count.json,
# which the invitation draws frame by frame as the guest scrolls. Without ffmpeg or a video, nothing changes
# and the design keeps its still-picture journey.
set -u
shopt -s nullglob
vids=(site/cards/*/flight.mp4)
[ ${#vids[@]} -eq 0 ] && { echo "frames: no flight videos"; exit 0; }
FF="$(command -v ffmpeg || true)"
if [ -z "$FF" ]; then
  npm i --prefix /tmp/ffs --silent --no-audit --no-fund ffmpeg-static@5 >/dev/null 2>&1 || true
  FF="$(node -e "try{process.stdout.write(require('/tmp/ffs/node_modules/ffmpeg-static'))}catch(e){}" 2>/dev/null)"
fi
[ -n "$FF" ] && [ -x "$FF" ] || { echo "frames: no ffmpeg, skipped"; exit 0; }
for v in "${vids[@]}"; do
  [ "$(wc -c < "$v")" -gt 100000 ] || continue
  d="$(dirname "$v")/flight"; rm -rf "$d"; mkdir -p "$d"
  if "$FF" -v error -i "$v" -an -vf "fps=10,scale=640:-2" -q:v 6 "$d/%03d.jpg"; then
    n=$(ls "$d" | grep -c '\.jpg$')
    # find the hard cuts so the player can turn each into a zoom-through dissolve
    cuts=$("$FF" -v error -framerate 10 -i "$d/%03d.jpg" -vf "select='gt(scene,0.14)',metadata=print:file=-" -f null - 2>/dev/null | sed -n 's/.*pts_time:\([0-9.]*\).*/\1/p' | awk '{f=int($1*10+0.5); if (f>=4 && (k==0 || f-last>6)) {printf "%s%d", (k++?",":""), f} last=f}')
    echo "{\"n\":$n,\"cuts\":[${cuts}]}" > "$d/count.json"; echo "frames: $v -> $n, cuts at [${cuts}]"
  else rm -rf "$d"; echo "frames: failed on $v"; fi
done
