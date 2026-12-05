#!/bin/sh
# Rebuild the two PDFs in downloads/ from data.js (needs Google Chrome or Chromium).
# Usage:  sh build-pdf.sh
CHROME=${CHROME:-google-chrome}
DIR=$(cd "$(dirname "$0")" && pwd)
for L in ml en; do
  if [ "$L" = ml ]; then N=Malayalam; else N=English; fi
  "$CHROME" --headless=new --disable-gpu --allow-file-access-from-files --no-pdf-header-footer \
    --virtual-time-budget=5000 --print-to-pdf="$DIR/downloads/Arogyam-Healthy-Recipes-$N.pdf" \
    "file://$DIR/print.html?lang=$L"
done
