#!/usr/bin/env bash
set -euo pipefail

COMP="${1:-Ep03MariaElenaMoyano}"
OUT_DIR="out"
OUT_FILE="${OUT_DIR}/${COMP}.mp4"
mkdir -p "${OUT_DIR}"

if [ ! -d "node_modules" ]; then
  echo "== Installing dependencies =="
  npm install --no-audit --no-fund --loglevel=error
fi

CORES="$(nproc 2>/dev/null || echo 4)"
CONC=$(( CORES > 4 ? 4 : CORES ))
echo "== Rendering ${COMP} -> ${OUT_FILE} (concurrency=${CONC}) =="

npx remotion render "${COMP}" "${OUT_FILE}" \
  --codec=h264 \
  --crf=18 \
  --pixel-format=yuv420p \
  --concurrency="${CONC}" \
  --log=info

echo "== Done =="
ls -lh "${OUT_FILE}"
ffprobe -v error -show_entries format=duration,size -show_entries stream=width,height,r_frame_rate -of compact "${OUT_FILE}" || true
