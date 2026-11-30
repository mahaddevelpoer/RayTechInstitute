"""Remove residual upper-frame glare using reviewed headers, only in PDF space."""
from pathlib import Path
from io import BytesIO
import hashlib
import json
import re
import argparse
from pypdf import PdfReader, PdfWriter
from pypdf.generic import DecodedStreamObject, NameObject

root = Path(__file__).resolve().parents[1]
parser = argparse.ArgumentParser()
parser.add_argument('--book', choices=['ict', 'python'])
args = parser.parse_args()
source = root / 'content/dit/photo-sources-20261130/manifest.json'
manifest = json.loads(source.read_text(encoding='utf-8'))
qa = root / 'artifacts/dit-photo-review-20261130'
folder = root / 'output/pdf/dit-source-20261130'
reviewed = {258, 100, 114, 134, 156, 162, 172, 184, 226, 236, 93, 256,
            104, 130, 79, 136, 142, 148, 158, 160, 170, 85, 182, 186, 87, 192, 196}
trimmed = []
for doc in manifest['documents']:
    if args.book and doc['book'] != args.book:
        continue
    file = folder / doc['file']
    reader = PdfReader(file)
    writer = PdfWriter()
    writer.clone_document_from_reader(reader)
    for index, number in enumerate(doc['pages']):
        row = next(r for r in manifest['images'] if r['selected'] and (r['book'], r['chapter'], r['page']) == (doc['book'], doc['chapter'], number))
        if doc['book'] == 'ict' and int(re.search(r'WA(\d+)', row['file'])[1]) not in reviewed:
            continue
        data = json.loads((qa / 'ocr' / (Path(row['file']).stem + '.json')).read_text(encoding='utf-8'))
        width, height = row['size']
        headers = [word for line in data['lines'] for word in line['words']
                   if word['y'] < .2 * height and
                   ((word['text'] == str(number) and .28 * width < word['x'] < .75 * width)
                    or re.search(r'ICT|Introduction|Programming|Part-I|First', word['text'], re.I))]
        if not headers:
            continue
        guard = max(0, min(word['y'] for word in headers) - 18)
        if guard < .015 * height:
            continue
        x0 = min(x for x, y in row['polygon'])
        x1 = max(x for x, y in row['polygon'])
        y0 = min(y for x, y in row['polygon'])
        y1 = max(y for x, y in row['polygon'])
        scale = min(567 / (x1 - x0), 791 / (y1 - y0))
        bottom = 31 + (791 - (y1 - y0) * scale) / 2
        upper = bottom + (y1 - guard) * scale
        page = writer.pages[index]
        content = page.get_contents().get_data()
        stream = DecodedStreamObject()
        stream.set_data(f'q 0 0 595.28 {upper:.3f} re W n\n'.encode() + content + b'\nQ\n')
        page[NameObject('/Contents')] = writer._add_object(stream)
        row['pdfHeaderTrimPixels'] = round(guard, 2)
        trimmed.append({'book': doc['book'], 'page': number, 'headerTrimPixels': round(guard, 2)})
    buffer = BytesIO()
    writer.write(buffer)
    file.write_bytes(buffer.getvalue())
    doc['bytes'] = file.stat().st_size
    doc['sha256'] = hashlib.sha256(file.read_bytes()).hexdigest()
for book in ([args.book] if args.book else ['ict', 'python']):
    writer = PdfWriter()
    for doc in (d for d in manifest['documents'] if d['book'] == book):
        writer.append(folder / doc['file'], outline_item=f"Chapter {doc['chapter']}: {doc['title']}")
    writer.add_metadata({'/Title': f'DIT {book.upper()}: supplied textbook chapters', '/Author': 'Original textbook authors; digitised study copy by RayTech Institute'})
    with (folder / f'dit-{book}-supplied-chapters.pdf').open('wb') as stream:
        writer.write(stream)
source.write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
receipt = qa / 'header-crop-checks.json'
previous = json.loads(receipt.read_text()) if args.book and receipt.exists() else []
receipt.write_text(json.dumps([r for r in previous if r['book'] != args.book] + trimmed, indent=2) + '\n', encoding='utf-8')
print('Reviewed header background trims:', len(trimmed))
