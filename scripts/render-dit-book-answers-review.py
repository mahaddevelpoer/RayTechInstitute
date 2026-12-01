"""Render every typed answer PDF page and make labelled QA sheets."""
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
import json
import subprocess
from PIL import Image, ImageDraw
from pypdf import PdfReader

root = Path(__file__).resolve().parents[1]
banks = json.loads((root / 'content/dit/book-answers/generated.json').read_text(encoding='utf-8'))
qa = root / 'artifacts/dit-book-wording-20261130/pdf-qa-20261201'
qa.mkdir(parents=True, exist_ok=True)

def render(bank):
    file = root / ('public'+bank['pdfUrl'])
    # Remove only this renderer's individual page images in the explicit QA folder.
    for previous in qa.glob(bank['key']+'-*.png'):
        if previous.is_file():
            previous.unlink()
    subprocess.run(['pdftoppm', '-scale-to', '1000', '-png', str(file), str(qa / bank['key'])], check=True, capture_output=True)
    pages = sorted(qa.glob(bank['key']+'-*.png'))
    assert len(pages) == len(PdfReader(file).pages)
    return [(bank['key'], i+1, p) for i,p in enumerate(pages)]

with ThreadPoolExecutor(2) as pool:
    pages = [p for group in pool.map(render,banks) for p in group]
for start in range(0,len(pages),12):
    sheet = Image.new('RGB',(1600,1740),'#dbe1e6')
    draw = ImageDraw.Draw(sheet)
    for i,(key,number,file) in enumerate(pages[start:start+12]):
        with Image.open(file) as img:
            img.thumbnail((390,540))
            x,y = i%4*400,i//4*580+30
            sheet.paste(img,(x,y))
            draw.text((x+5,y-22),f'{key}, PDF page {number}',fill='black')
    sheet.save(qa / f'contact-{start//12+1:02}.jpg')
(qa / 'checks.json').write_text(json.dumps({'pdfs':len(banks),'renderedPages':len(pages)},indent=2)+'\n',encoding='utf-8')
print(json.dumps({'pdfs':len(banks),'renderedPages':len(pages)}))
