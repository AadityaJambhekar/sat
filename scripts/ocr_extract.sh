#!/usr/bin/env bash
set -e
cd /home/user/sat
mkdir -p /tmp/ocr/part1 /tmp/ocr/part2

echo "Rendering part1 pages..."
pdftoppm -gray -r 200 questionbank-export-2026-8-21-part-1.pdf /tmp/ocr/part1/pg
echo "Rendering part2 pages..."
pdftoppm -gray -r 200 questionbank-export-2026-8-21-part-2.pdf /tmp/ocr/part2/pg

echo "OCR part1..."
> /tmp/ocr/part1_full.txt
for f in $(ls /tmp/ocr/part1/*.pgm | sort -V); do
  tesseract "$f" - --psm 6 2>/dev/null >> /tmp/ocr/part1_full.txt
  echo -e "\n\f" >> /tmp/ocr/part1_full.txt
done

echo "OCR part2..."
> /tmp/ocr/part2_full.txt
for f in $(ls /tmp/ocr/part2/*.pgm | sort -V); do
  tesseract "$f" - --psm 6 2>/dev/null >> /tmp/ocr/part2_full.txt
  echo -e "\n\f" >> /tmp/ocr/part2_full.txt
done

echo "DONE"
