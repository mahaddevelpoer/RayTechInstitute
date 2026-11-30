"""Extract supplied photos locally in English and Urdu; keep raw OCR private."""
import argparse
from concurrent.futures import ThreadPoolExecutor, as_completed
import json
import os
from pathlib import Path
import subprocess
from PIL import Image

parser = argparse.ArgumentParser()
parser.add_argument('folder', type=Path)
parser.add_argument('--tesseract', required=True)
parser.add_argument('--languages', required=True)
args = parser.parse_args()
root = Path(__file__).resolve().parents[1]
out = root / 'artifacts/dit-photo-review-20261130/bilingual-ocr'
out.mkdir(parents=True, exist_ok=True)
env = {**os.environ, 'OMP_THREAD_LIMIT': '1'}
def extract(file):
    target = out / file.stem
    image_input = file
    with Image.open(file) as image:
        if max(image.size) > 2000:
            inputs = out / 'ocr-inputs'
            inputs.mkdir(exist_ok=True)
            image_input = inputs / file.name
            if not image_input.exists():
                image = image.convert('RGB')
                image.thumbnail((2000, 2000), Image.Resampling.LANCZOS)
                image.save(image_input, quality=95)
    if not target.with_suffix('.txt').exists():
        subprocess.run([args.tesseract, str(image_input), str(target), '--tessdata-dir', args.languages,
                        '-l', 'eng+urd', '--psm', '3', 'txt', 'tsv'],
                       check=True, capture_output=True, env=env)
    text = target.with_suffix('.txt').read_text(encoding='utf-8')
    return {'file': file.name, 'characters': len(text),
            'urduCharacters': sum('\u0600' <= c <= '\u06ff' for c in text),
            'status': 'machine-extracted-unproofread'}
results = []
with ThreadPoolExecutor(max_workers=4) as pool:
    for future in as_completed([pool.submit(extract, file) for file in args.folder.glob('*.jpg')]):
        results.append(future.result())
        if len(results) % 20 == 0:
            print('Bilingual extraction:', len(results), flush=True)
(out / 'receipt.json').write_text(json.dumps(sorted(results, key=lambda r: r['file']), indent=2) + '\n', encoding='utf-8')
print('Bilingual OCR finished:', len(results), flush=True)
