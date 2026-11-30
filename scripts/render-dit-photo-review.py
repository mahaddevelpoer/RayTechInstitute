"""Render all chapter PDF pages for final visual QA, excluding duplicate book bundles."""
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
import json
import subprocess
import argparse
from PIL import Image, ImageDraw

root = Path(__file__).resolve().parents[1]
parser = argparse.ArgumentParser()
parser.add_argument('--book', choices=['ict', 'python'])
args = parser.parse_args()
data = json.loads((root / 'content/dit/photo-sources-20261130/manifest.json').read_text(encoding='utf-8'))
qa = root / 'artifacts/dit-photo-review-20261130/pdf-qa'
qa.mkdir(parents=True, exist_ok=True)
def render(doc):
    prefix = qa / f"{doc['book']}-{doc['chapter']}"
    if not args.book or doc['book'] == args.book:
        subprocess.run(['pdftoppm', '-scale-to', '900', '-png',
                        str(root / 'output/pdf/dit-source-20261130' / doc['file']), str(prefix)],
                       check=True, capture_output=True)
    files = sorted(qa.glob(prefix.name + '-*.png'))
    assert len(files) == doc['count']
    print('Rendered', doc['file'], len(files), flush=True)
    return [(doc['book'], doc['chapter'], number, file) for number, file in zip(doc['pages'], files)]
with ThreadPoolExecutor(2) as pool:
    pages = [page for group in pool.map(render, data['documents']) for page in group]
for start in range(0, len(pages), 20):
    sheet = Image.new('RGB', (1500, 1800), '#dbe1e6')
    draw = ImageDraw.Draw(sheet)
    for i, (book, chapter, number, file) in enumerate(pages[start:start + 20]):
        with Image.open(file) as image:
            image.thumbnail((294, 414))
            x, y = i % 5 * 300, i // 5 * 450 + 30
            sheet.paste(image, (x, y))
            draw.text((x + 4, y - 22), f'{book} ch{chapter} book page {number}', fill='black')
    sheet.save(qa / f'contact-{start // 20 + 1:02}.jpg')
(qa / 'checks.json').write_text(json.dumps({'renderedPages': len(pages), 'chapterPdfs': 9,
    'knownSourceBlur': ['Python book page 11', 'Python book page 46'],
    'pdfs': [{'file': d['file'], 'sha256': d['sha256']} for d in data['documents']]}, indent=2) + '\n', encoding='utf-8')
print('Rendered final unique pages:', len(pages))
