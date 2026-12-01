"""Verify supplied source coverage, input preservation, crop bounds and PDFs."""
import hashlib
import json
from pathlib import Path
from pypdf import PdfReader

root = Path(__file__).resolve().parents[1]
manifest = json.loads((root / 'content/dit/photo-sources-20261130/manifest.json').read_text(encoding='utf-8'))
assert manifest['sourceImages'] == 262 and manifest['uniquePages'] == 223
images = manifest['images']
chosen = [row for row in images if row['selected']]
assert len(chosen) == 223 and sum(bool(row['duplicateOf']) for row in images) == 39
assert len({(row['book'], row['chapter'], row['page']) for row in chosen}) == len(chosen)
assert sorted(row['page'] for row in chosen if row['book'] == 'ict') == list(range(8, 166))
assert sorted(row['page'] for row in chosen if row['book'] == 'python') == [*range(8, 35), *range(40, 78)]
for row in chosen:
    assert len(row['polygon']) >= 3
    for x, y in row['polygon']:
        assert 0 <= x <= row['size'][0] and 0 <= y <= row['size'][1]
folder = root / 'output/pdf/dit-source-20261130'
checked = []
for doc in manifest['documents']:
    file = folder / doc['file']
    assert hashlib.sha256(file.read_bytes()).hexdigest() == doc['sha256']
    reader = PdfReader(file)
    assert len(reader.pages) == doc['count']
    assert file.stat().st_size < 25 * 1024**2, 'Source PDF exceeds static hosting limit'
    for pdf_page, printed in zip(reader.pages, doc['pages']):
        assert f'Book page {printed}' in pdf_page.extract_text()
        content = pdf_page.get_contents().get_data()
        assert b'W*' in content or b' W ' in content, 'PDF needs a background clipping path'
    checked.append({'file': doc['file'], 'pages': len(reader.pages), 'sha256': doc['sha256']})
for book, count in [('ict', 158), ('python', 65)]:
    bundle=folder / f'dit-{book}-supplied-chapters.pdf'
    assert bundle.stat().st_size < 25 * 1024**2, 'Source bundle exceeds static hosting limit'
    assert len(PdfReader(bundle).pages) == count
report = {'checkedOn': '2026-11-30', 'sourceImages': 262, 'uniquePages': 223, 'duplicatesExcluded': 39,
          'pdfs': checked, 'missingPythonPages': list(range(35, 40)), 'blurredPythonPages': [11, 46]}
target = root / 'artifacts/dit-photo-review-20261130/integrity-checks.json'
target.write_text(json.dumps(report, indent=2) + '\n', encoding='utf-8')
print(json.dumps({'verifiedChapterPdfs': len(checked), 'bookPdfs': 2, 'uniquePages': 223}))
