"""Package final chapter PDFs and clearly labelled raw OCR for local review."""
from pathlib import Path
import hashlib
import json
import zipfile

root = Path(__file__).resolve().parents[1]
out = root / 'output/pdf/dit-source-20261130'
manifest = json.loads((root / 'content/dit/photo-sources-20261130/manifest.json').read_text(encoding='utf-8'))
for doc in manifest['documents']:
    assert hashlib.sha256((out / doc['file']).read_bytes()).hexdigest() == doc['sha256']
assert len(list((out / 'raw-ocr-unproofread').glob('*.txt'))) == 9
archive = out / 'DIT-Chapter-PDFs-and-Raw-OCR-2026-11-30.zip'
with zipfile.ZipFile(archive, 'w', compression=zipfile.ZIP_DEFLATED, compresslevel=3) as target:
    for doc in manifest['documents']:
        target.write(out / doc['file'], 'chapter-pdfs/' + doc['file'])
    for file in sorted((out / 'raw-ocr-unproofread').glob('*.txt')):
        target.write(file, 'raw-ocr-unproofread/' + file.name)
    target.write(out / 'READ-ME.txt', 'READ-ME.txt')
with zipfile.ZipFile(archive) as target:
    assert target.testzip() is None
    assert len(target.namelist()) == 19
report = {'file': archive.name, 'bytes': archive.stat().st_size,
          'sha256': hashlib.sha256(archive.read_bytes()).hexdigest(), 'chapterPdfs': 9,
          'unproofreadTranscripts': 9, 'archiveCrcCheck': True}
(root / 'artifacts/dit-photo-review-20261130/package-checks.json').write_text(json.dumps(report, indent=2) + '\n', encoding='utf-8')
print('Verified chapter archive:', archive.name)
