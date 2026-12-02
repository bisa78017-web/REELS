#!/usr/bin/env bash
# Segmented, resumable render: video-only segments (checkpoints in out/seg_<COMP>/), concat without re-encode, then mux the final mix.
# Usage: bash tools/render_segments.sh <CompositionId> <totalFrames> <audio mp3> [segment frames=1200] [concurrency=4]
set -euo pipefail
COMP=$1; TOTAL=$2; AUDIO=$3; SEG=${4:-1200}; CONC=${5:-4}
BE=${CHROME_EXE:-/opt/pw-browsers/chromium_headless_shell}
D=out/seg_${COMP}; mkdir -p "$D"; : > "$D/list.txt"
for ((a=0; a<TOTAL; a+=SEG)); do
  b=$(( a+SEG-1 < TOTAL-1 ? a+SEG-1 : TOTAL-1 )); f=$(printf "%s/seg_%05d.mp4" "$D" "$a")
  n=$(( b-a+1 ))
  have=$( [ -f "$f" ] && ffprobe -v error -count_frames -select_streams v:0 -show_entries stream=nb_read_frames -of csv=p=0 "$f" 2>/dev/null || echo 0 )
  if [ "$have" != "$n" ]; then
    echo "== segment $a-$b"
    for try in 1 2 3; do
      npx remotion render "$COMP" "$f" --frames="$a-$b" --muted --codec=h264 --crf=18 --pixel-format=yuv420p --concurrency="$CONC" --browser-executable="$BE" --log=error && break
      echo "retry $try"; sleep 5
    done
  else echo "== segment $a-$b (checkpoint ok)"; fi
  echo "file '$(basename "$f")'" >> "$D/list.txt"
done
ffmpeg -v error -y -f concat -safe 0 -i "$D/list.txt" -c copy "$D/video.mp4"
# audio padded with silence and cut to the exact video length (never -shortest: a mix a few ms short would drop the last frame)
DUR=$(awk -v n="$TOTAL" 'BEGIN{printf "%.4f", n/30}')
ffmpeg -v error -y -i "$D/video.mp4" -i "$AUDIO" -map 0:v -map 1:a -c:v copy -af apad -c:a aac -b:a 192k -t "$DUR" -movflags +faststart "out/${COMP}.mp4"
ffprobe -v error -show_entries format=duration,size -show_entries stream=codec_name,width,height,r_frame_rate,nb_frames -of compact "out/${COMP}.mp4"
echo RENDER_DONE
