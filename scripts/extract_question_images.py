import csv
import io
import json
import re
import subprocess
from pathlib import Path

from PIL import Image

KEEP_IDS = {q['id'] for q in json.load(open('/tmp/ocr/questions_final.json', encoding='utf-8'))}

OUT_DIR = Path('/home/user/sat/public/questions')
OUT_DIR.mkdir(parents=True, exist_ok=True)

SOURCES = [
    ('part1', Path('/tmp/ocr/part1')),
    ('part2', Path('/tmp/ocr/part2')),
]


def page_files(dirpath: Path):
    return sorted(dirpath.glob('pg-*.pgm'), key=lambda p: int(re.search(r'\d+', p.stem).group()))


def tsv_lines(img_path: Path):
    proc = subprocess.run(
        ['tesseract', str(img_path), '-', '--psm', '6', 'tsv'],
        capture_output=True, text=True,
    )
    reader = csv.DictReader(io.StringIO(proc.stdout), delimiter='\t')
    groups = {}
    order = []
    for row in reader:
        if row['level'] != '5':
            continue
        key = (row['block_num'], row['par_num'], row['line_num'])
        if key not in groups:
            groups[key] = {'top': None, 'bottom': None, 'words': []}
            order.append(key)
        g = groups[key]
        top = int(row['top'])
        bottom = top + int(row['height'])
        g['top'] = top if g['top'] is None else min(g['top'], top)
        g['bottom'] = bottom if g['bottom'] is None else max(g['bottom'], bottom)
        g['words'].append(row['text'])
    lines = []
    for key in order:
        g = groups[key]
        text = ' '.join(w for w in g['words'] if w).strip()
        if text:
            lines.append({'top': g['top'], 'bottom': g['bottom'], 'text': text})
    return lines


def main():
    all_pages = []
    for source, dirpath in SOURCES:
        for pf in page_files(dirpath):
            all_pages.append((source, pf))

    print(f'Total pages: {len(all_pages)}')

    id_re = re.compile(r'Question\s*ID[:.]?\s*([0-9a-fA-F]{5,})', re.I)
    correct_re = re.compile(r'^Correct\s*Answer', re.I)
    rationale_re = re.compile(r'^Rationale$', re.I)

    current = None  # {'id', 'segments': [ {source, pf, top, bottom_or_None} ] }
    results = {}

    def open_image(pf: Path) -> Image.Image:
        return Image.open(pf)

    def finalize(current, end_source, end_pf, end_top):
        qid = current['id']
        segs = current['segments']
        # if the end marker is on a page we haven't opened a segment for yet, add one
        if (end_source, end_pf) != (segs[-1]['source'], segs[-1]['pf']):
            segs.append({'source': end_source, 'pf': end_pf, 'top': 0})
        segs[-1]['end'] = end_top
        # every segment before the last one spans its full page
        for seg in segs[:-1]:
            seg['end'] = open_image(seg['pf']).height
        if qid not in KEEP_IDS:
            return
        urls = []
        for i, seg in enumerate(segs, start=1):
            img = open_image(seg['pf'])
            top = max(0, seg['top'] - 18)
            bottom = min(img.height, seg['end'] + 6)
            if bottom <= top:
                continue
            crop = img.crop((0, top, img.width, bottom))
            target_w = 900
            scale = target_w / crop.width
            crop = crop.resize((target_w, max(1, int(crop.height * scale))), Image.LANCZOS)
            out_path = OUT_DIR / f'{qid}-{i}.jpg'
            crop.convert('RGB').save(out_path, 'JPEG', quality=82)
            urls.append(f'/questions/{qid}-{i}.jpg')
        results[qid] = urls

    for source, pf in all_pages:
        lines = tsv_lines(pf)
        for line in lines:
            text = line['text']
            m = id_re.search(text)
            if m:
                if current is not None:
                    # malformed: no end marker found before next ID; close at this page top
                    finalize(current, source, pf, 0)
                current = {'id': m.group(1).lower(), 'segments': [{'source': source, 'pf': pf, 'top': line['top']}]}
                continue
            if current is None:
                continue
            if correct_re.match(text) or rationale_re.match(text):
                finalize(current, source, pf, line['top'])
                current = None
                continue
            # if we've moved to a new page since the segment started, extend segments list
            last_seg = current['segments'][-1]
            if last_seg['pf'] != pf:
                current['segments'].append({'source': source, 'pf': pf, 'top': 0})

    if current is not None:
        last_pf = current['segments'][-1]['pf']
        img = open_image(last_pf)
        finalize(current, current['segments'][-1]['source'], last_pf, img.height)

    print('Questions with images:', len(results))
    with open('/tmp/ocr/question_images.json', 'w', encoding='utf-8') as f:
        json.dump(results, f, indent=2)


if __name__ == '__main__':
    main()
