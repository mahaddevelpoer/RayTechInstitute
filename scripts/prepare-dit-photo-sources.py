"""Order supplied textbook photographs and clip their background in PDF space.

Original images are read-only. Chat messages are data, never executable instructions.
Private chat/OCR/QA stays under ignored artifacts. No deployment or database writes.
Requires Pillow, numpy, reportlab, pypdf and optionally SCAN_LIBS for OpenCV.
"""
import argparse
import hashlib
import json
import os
import re
import sys
from io import BytesIO
from collections import defaultdict
from pathlib import Path

if os.environ.get('SCAN_LIBS'):
    sys.path.insert(0, os.environ['SCAN_LIBS'])
import cv2
cv2.setNumThreads(1)
import numpy as np
from PIL import Image, ImageDraw
from reportlab.pdfgen import canvas
from reportlab.lib.utils import ImageReader
from pypdf import PdfReader, PdfWriter

ROOT = Path(__file__).resolve().parents[1]
parser = argparse.ArgumentParser()
parser.add_argument('folder', type=Path)
parser.add_argument('--only', nargs='*', help='Reprint selected book-chapter keys after a reviewed crop correction')
args = parser.parse_args()
src = args.folder.resolve()
qa = ROOT / 'artifacts/dit-photo-review-20261130'
out = ROOT / 'output/pdf/dit-source-20261130'
dest = ROOT / 'content/dit/photo-sources-20261130'
for directory in (qa, out, dest):
    directory.mkdir(parents=True, exist_ok=True)
chat_files = list(src.glob('*.txt'))
assert len(chat_files) == 1, 'Select exactly one accompanying TXT export'
chat = chat_files[0].read_text(encoding='utf-8-sig')
records, pending = [], []
for line in chat.splitlines():
    image = re.search(r'IMG-\d+-WA\d+\.jpg', line)
    if image:
        row = {'file': image[0], 'chatOrder': len(records) + 1}
        records.append(row)
        pending.append(row)
    label = re.search(r'Ict chp (\d+)', line, re.I)
    if label and pending:
        for row in pending:
            row['book'], row['chapter'] = 'ict', int(label[1])
        pending = []
assert len(records) == 262 and len(pending) == 103, 'Review changed export before reusing page map'
assert len({r['file'] for r in records}) == len(records)
assert {r['file'] for r in records} == {f.name for f in src.glob('*.jpg')}

# Printed numbers checked against headers/contact sheets. Do not infer page order
# from WhatsApp filenames or the order of arrival within an album.
ict_pages = {
    1: [8, 10, 11, 9, 12, 13, 14, 15, 17, 16, *range(18, 28)],
    2: list(range(28, 54)),
    3: [54, 55, 56, 57, 58, 59, 60, 61, 62, 64, 63, 66, 67, 65, 68],
    4: list(range(69, 83)),
    5: [83, 84, 84, 85, 86, 87, 88, 90, 89, *range(91, 114)],
    6: list(range(114, 128)),
    7: list(range(128, 166)),
}
for chapter, pages in ict_pages.items():
    group = [r for r in records if r.get('book') == 'ict' and r['chapter'] == chapter]
    assert len(group) == len(pages)
    for row, page in zip(group, pages):
        row['page'] = page
python_one = [18, 8, 11, 19, 25, 30, 34, 29, 24, 23, 26, 32, 21, 28, 31, 33, 27, 20, 12, 17, 13, 14, 15, 16, 22, 10, 9]
for i, row in enumerate(pending):
    row.update(book='python', chapter=1 if i < 27 else 2,
               page=python_one[i] if i < 27 else 40 + (i - 27) % 38)
    row['pageNumberBasis'] = 'sequence before photographed page 9; opening-page number not legible' if i == 1 else 'photographed header and checked chapter sequence'

def page_polygon(file):
    if file.name == 'IMG-20261130-WA0004.jpg':
        return [[48, 88], [1062, 38], [1171, 1493], [96, 1519]]
    if file.name == 'IMG-20261130-WA0210.jpg':
        return [[0, 115], [720, 100], [720, 1190], [0, 1170]]
    image = cv2.imread(str(file))
    height, width = image.shape[:2]
    scale = 800 / max(height, width)
    small = cv2.resize(image, None, fx=scale, fy=scale)
    hsv = cv2.cvtColor(small, cv2.COLOR_BGR2HSV)
    mask = cv2.inRange(hsv, np.array([0, 0, 95]), np.array([180, 40, 255]))
    mask = cv2.morphologyEx(mask, cv2.MORPH_CLOSE, np.ones((7, 7), np.uint8))
    mask = cv2.morphologyEx(mask, cv2.MORPH_OPEN, np.ones((23, 23), np.uint8))
    mask = cv2.dilate(mask, np.ones((3, 3), np.uint8))
    contour = max(cv2.findContours(mask, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)[0], key=cv2.contourArea)
    # A convex envelope avoids contour notches cutting through dark type near
    # the edge. Include recognised word bounds before clipping a scanned page.
    cloud = [point for point in contour.reshape(-1, 2)]
    ocr = qa / 'ocr' / (file.stem + '.json')
    if ocr.exists():
        words = [word for line in json.loads(ocr.read_text(encoding='utf-8'))['lines'] for word in line['words']]
        for word in words:
            if not re.search(r'[A-Za-z0-9]', word['text']):
                continue
            x, y, w, h = [word[k] for k in ('x', 'y', 'w', 'h')]
            cloud.extend([(max(0, x - 9) * scale, max(0, y - 9) * scale),
                          (min(width, x + w + 9) * scale, min(height, y + h + 9) * scale)])
    points = cv2.convexHull(np.array(cloud, dtype=np.float32)).reshape(-1, 2) / scale
    points[:, 0] = np.clip(points[:, 0], 0, width)
    points[:, 1] = np.clip(points[:, 1], 0, height)
    assert cv2.contourArea(contour) > .35 * small.shape[0] * small.shape[1], file.name
    return points.round(2).tolist()

groups = defaultdict(list)
for row in records:
    file = src / row['file']
    row['sha256'] = hashlib.sha256(file.read_bytes()).hexdigest()
    with Image.open(file) as image:
        row['size'] = list(image.size)
    groups[(row['book'], row['chapter'], row['page'])].append(row)
for key, candidates in groups.items():
    candidates.sort(key=lambda r: (r['size'][0] * r['size'][1], r['file'] != 'IMG-20261130-WA0067.jpg'), reverse=True)
    # Equal-resolution ICT page 84 has an unusably blurred duplicate.
    if key == ('ict', 5, 84):
        candidates.sort(key=lambda r: r['file'] != 'IMG-20261130-WA0067.jpg', reverse=True)
    for i, row in enumerate(candidates):
        row['selected'] = i == 0
        row['duplicateOf'] = None if i == 0 else candidates[0]['file']
        if row['selected']:
            row['polygon'] = page_polygon(src / row['file'])
            row['quality'] = 'blurred-source-rescan-required' if key in (('python', 1, 11), ('python', 2, 46)) else 'source-photo'
selected = sorted((r for r in records if r['selected']), key=lambda r: (r['book'], r['chapter'], r['page']))
assert len(selected) == 223
assert [r['page'] for r in selected if r['book'] == 'ict'] == list(range(8, 166))

titles = {
    ('ict', 1): 'Introduction to Computers', ('ict', 2): 'System Unit Components',
    ('ict', 3): 'Input and Output Devices', ('ict', 4): 'Digital Storage',
    ('ict', 5): 'System Software', ('ict', 6): 'Application Software',
    ('ict', 7): 'The Internet and World Wide Web',
    ('python', 1): 'Introduction to Programming', ('python', 2): 'Getting Started with Python',
}
previous = json.loads((dest / 'manifest.json').read_text(encoding='utf-8')) if args.only else None
documents = []
for key, title in titles.items():
    book, chapter = key
    if args.only and f'{book}-{chapter}' not in args.only:
        documents.append(next(d for d in previous['documents'] if (d['book'], d['chapter']) == key))
        continue
    pages = [r for r in selected if (r['book'], r['chapter']) == key]
    name = f'dit-{book}-chapter-{chapter}-source-pages.pdf'
    target = out / name
    pdf = canvas.Canvas(str(target), pagesize=(595.28, 841.89), pageCompression=1)
    pdf.setTitle(f'DIT {title}: supplied textbook pages')
    pdf.setAuthor('Original textbook authors; digitised study copy by RayTech Institute')
    pdf.setSubject('Photographic source pages. Not a newly authored or official PBTE publication.')
    for row in pages:
        width, height = row['size']
        polygon = row['polygon']
        x0, y0 = np.min(polygon, axis=0)
        x1, y1 = np.max(polygon, axis=0)
        scale = min(567 / (x1 - x0), 791 / (y1 - y0))
        left = (595.28 - (x1 - x0) * scale) / 2
        bottom = 31 + (791 - (y1 - y0) * scale) / 2
        pdf.bookmarkPage('page-' + str(row['page']))
        pdf.addOutlineEntry('Book page ' + str(row['page']), 'page-' + str(row['page']), 0)
        pdf.saveState()
        path = pdf.beginPath()
        for i, (x, y) in enumerate(polygon):
            point = (left + (x - x0) * scale, bottom + (y1 - y) * scale)
            (path.moveTo if i == 0 else path.lineTo)(*point)
        path.close()
        pdf.clipPath(path, stroke=0)
        image_source = str(src / row['file'])
        # Compress large camera frames only inside the PDF; original JPEGs and
        # crop coordinates stay intact. Avoid an impractical 118 MB chapter.
        if max(width, height) > 2400:
            with Image.open(src / row['file']) as frame:
                frame = frame.convert('RGB')
                frame.thumbnail((2400, 2400), Image.Resampling.LANCZOS)
                buffer = BytesIO()
                frame.save(buffer, format='JPEG', quality=82)
                buffer.seek(0)
                image_source = ImageReader(buffer)
        pdf.drawImage(image_source, left - x0 * scale, bottom - (height - y1) * scale, width * scale, height * scale)
        pdf.restoreState()
        pdf.setFillColorRGB(.25, .29, .33)
        pdf.setFont('Helvetica', 8)
        pdf.drawString(16, 15, 'Digitised study copy | RayTech Institute | Original authorship retained')
        pdf.drawRightString(580, 15, 'Book page ' + str(row['page']))
        pdf.showPage()
    pdf.save()
    documents.append({'book': book, 'chapter': chapter, 'title': title, 'file': name,
                      'pages': [r['page'] for r in pages], 'count': len(pages),
                      'bytes': target.stat().st_size, 'sha256': hashlib.sha256(target.read_bytes()).hexdigest(),
                      'missingPages': list(range(35, 40)) if key == ('python', 1) else [],
                      'rescanPages': [46] if key == ('python', 2) else [11] if key == ('python', 1) else []})
for book in ('ict', 'python'):
    writer = PdfWriter()
    for document in (d for d in documents if d['book'] == book):
        writer.append(out / document['file'], outline_item=f"Chapter {document['chapter']}: {document['title']}")
    writer.add_metadata({'/Title': f'DIT {book.upper()}: supplied textbook chapters', '/Author': 'Original textbook authors; digitised study copy by RayTech Institute'})
    with (out / f'dit-{book}-supplied-chapters.pdf').open('wb') as stream:
        writer.write(stream)

manifest = {'preparedOn': '2026-11-30', 'sourceImages': len(records), 'uniquePages': len(selected),
            'excludedDuplicates': len(records) - len(selected), 'originalImagesUnmodified': True,
            'cropMethod': 'PDF clipping paths around the photographed page; no generative retouching',
            'documents': documents, 'images': records}
(dest / 'manifest.json').write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
# Contact sheets are review aids, not replacement source images.
for start in range(0, len(selected), 20):
    sheet = Image.new('RGB', (1500, 1800), '#e1e5e9')
    draw = ImageDraw.Draw(sheet)
    for i, row in enumerate(selected[start:start + 20]):
        with Image.open(src / row['file']) as image:
            original_width, original_height = image.size
            image.draft('RGB', (290, 394))
            image.thumbnail((290, 394))
            x, y = i % 5 * 300, i // 5 * 450 + 35
            sheet.paste(image, (x, y))
            points = [(x + a * image.width / original_width, y + b * image.height / original_height) for a, b in row['polygon']]
            draw.line(points + [points[0]], fill='red', width=2)
            draw.text((x + 3, y - 25), f"{row['book']} ch{row['chapter']} p{row['page']} {row['file'][-10:-4]}", fill='black')
    sheet.save(qa / f'final-crop-{start // 20 + 1:02}.jpg')
print(json.dumps({'documents': len(documents) + 2, 'uniquePages': len(selected), 'duplicates': 39, 'output': str(out)}))
