"""Render every authored PDF page for local visual review; no production writes."""
import json
import argparse
import shutil
import subprocess
from pathlib import Path
from PIL import Image, ImageDraw
from pypdf import PdfReader

parser = argparse.ArgumentParser()
parser.add_argument('--only', default='')
parser.add_argument('--output-dir', default='artifacts/related-studies-authoring-20261129/pdf-qa')
args = parser.parse_args()
selected = set(args.only.split(',')) if args.only else set()
root = Path('public/documents/related-studies-2027')
qa = Path(args.output_dir)
qa.mkdir(parents=True, exist_ok=True)
poppler = shutil.which('pdftoppm')
if not poppler:
    raise RuntimeError('pdftoppm is required for PDF visual review')
manifest = json.loads(Path('content/related-studies-2027/pdf-manifest.json').read_text(encoding='utf-8'))
report = []
all_pages = []
assert selected.issubset(manifest), selected - set(manifest)
for key in manifest:
    if selected and key not in selected:
        continue
    source = root / (key + '.pdf')
    reader = PdfReader(source)
    link_count = 0
    for number, page in enumerate(reader.pages, 1):
        text = page.extract_text() or ''
        assert len(text.strip()) > 60, f'Blank or unreadable page: {key} {number}'
        assert '\ufffd' not in text, f'Replacement glyph: {key} {number}'
        for annotation_ref in page.get('/Annots', []):
            annotation = annotation_ref.get_object()
            uri = annotation.get('/A', {}).get('/URI')
            if uri:
                assert str(uri).startswith('https://'), f'Non-public PDF link: {key}: {uri}'
                link_count += 1
    assert link_count, f'No clickable source links: {key}'
    prefix = qa / key
    for prior in qa.glob(key+'-*.png'):
        if prior.is_file():
            prior.unlink()
    subprocess.run([poppler, '-scale-to', '720', '-png', str(source), str(prefix)], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.PIPE)
    images = sorted(qa.glob(key + '-*.png'))
    assert len(images) == len(reader.pages), key
    all_pages.extend((key, i + 1, file) for i, file in enumerate(images))
    report.append({'document': key, 'pages': len(reader.pages), 'allPagesRendered': True, 'textExtraction': True, 'publicHttpsLinks': link_count})
for first in range(0, len(all_pages), 12):
    entries = all_pages[first:first + 12]
    sheet = Image.new('RGB', (4 * 270, 3 * 410), '#c8d3db')
    draw = ImageDraw.Draw(sheet)
    for cell, (key, number, file) in enumerate(entries):
        image = Image.open(file).convert('RGB')
        image.thumbnail((260, 375))
        x, y = (cell % 4) * 270 + 5, (cell // 4) * 410 + 30
        sheet.paste(image, (x, y))
        label = key.replace('related-', '').replace('mathematics', 'maths')
        draw.text((x, y - 26), label[:37], fill='#14283b')
        draw.text((x, y - 13), f'page {number}', fill='#14283b')
    sheet.save(qa / f'contact-{first // 12 + 1:02d}.png')
Path(qa / 'checks.json').write_text(json.dumps({'documents': report, 'totalPages': len(all_pages)}, indent=2) + '\n', encoding='utf-8')
print(json.dumps({'documents': len(report), 'renderedPages': len(all_pages), 'contactSheets': (len(all_pages) + 11) // 12}))
