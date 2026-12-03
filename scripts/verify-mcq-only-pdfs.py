"""Verify every print question/key and render every new MCQ PDF for visual review."""
import json, re, subprocess, unicodedata, sys, os
from collections import Counter
from pathlib import Path
from pypdf import PdfReader
from PIL import Image, ImageDraw
ROOT=Path(__file__).resolve().parents[1]
try:
 import pymupdf as fitz
except ModuleNotFoundError:
 sys.path.insert(0,os.environ.get('RAYTECH_PDF_QA_LIBS',str(ROOT.parent/'temp/pdf-qa-libs')))
 import pymupdf as fitz
QA=ROOT/'artifacts/mcq-only-20261203'
POP=Path(sys.executable).parents[1]/'native/poppler/Library/bin'
banks=json.loads((QA/'source.json').read_text(encoding='utf-8'))['banks']
manifest=json.loads((ROOT/'content/mcq-only/pdf-manifest.json').read_text(encoding='utf-8'))
def norm(s):
 s=re.sub(r'(?<=\w)-[ \t]*[\r\n]+\s*(?=\w)','-',s)
 return re.sub(r'\s+',' ',re.sub(r'[\u202a-\u202e\u2066-\u2069]','',unicodedata.normalize('NFKC',s))).strip()
jobs=[]
for b in banks:
 record=next(r for r in manifest if r['id']==b['id'])
 record['exerciseQuestions']=sum(m['exerciseQuestions'] for m in b['modules'])
 record['practiceQuestions']=sum(m['practiceQuestions'] for m in b['modules'])
 ordered=lambda m:[next(q for q in m['questions'] if q['id']==i) for i in m['printOrder']]
 jobs.append((record,[q for m in b['modules'] for q in ordered(m)]))
 for m,r in zip(b['modules'],record['chapterPdfs'],strict=True):jobs.append((r,ordered(m)))
legacy=json.loads((ROOT/'content/class11-computer-2027/generated.json').read_text(encoding='utf-8'))
legacy_manifest=json.loads((ROOT/'content/class11-computer-2027/pdf-manifest.json').read_text(encoding='utf-8'))
jobs.append((dict(url='/documents/class11/computer-2027/400-mcq-bank.pdf',questions=400),legacy['mcqs']))
def check(job):
 record,questions=job
 pdf=ROOT/('public'+record['url']); key=pdf.stem
 reader=PdfReader(pdf)
 with fitz.open(pdf) as document: raw='\f'.join(page.get_text() for page in document)
 text=norm(raw)
 assert '\ufffd' not in raw,key
 keys=re.findall(r'Correct answer:\s*([ABCD])',raw)
 assert keys==['ABCD'[q['correctIndex']] for q in questions],f'Answer order/count mismatch: {key}'
 for q in questions:
  for value in [q['question'],*q['options'],q.get('codeSnippet','')]:
   for line in value.splitlines():
    if not re.search(r'[\u0600-\u06ff]',line) and line.strip():
     assert norm(line) in text,f'Missing text {key}: {q["id"]}: {line}'
 expected=Counter(c for q in questions for value in [q['question'],*q['options']] for c in norm(value) if '\u0620'<=c<='\u06ff' and unicodedata.category(c).startswith('L'))
 actual=Counter(text)
 assert all(actual[c]>=n for c,n in expected.items()),f'Urdu glyph coverage: {key}'
 for old in ['Attempt the questions first. Each chapter has a separate answer key','Course alignment: PBTE','Exam scope for 2027','Solved retained short questions','These original revision notes follow']:
  assert old not in text,f'Unnecessary print introduction: {key}'
 pages=len(reader.pages);record['pages']=pages
 assert all('raytechinstitute.com' in p for p in raw.split('\f') if p.strip()),key
 if os.environ.get('MCQ_PDF_TEXT_ONLY')=='1':return dict(url=record['url'],pages=pages,questions=len(questions),answersVerified=True)
 folder=QA/'rendered'/key;folder.mkdir(parents=True,exist_ok=True)
 subprocess.run([str(POP/'pdftoppm.exe'),'-scale-to','420','-png',str(pdf),str(folder/'p')],check=True,capture_output=True)
 images=sorted(folder.glob('p-*.png'));assert len(images)==pages,key
 for offset in range(0,len(images),24):
  sheet=Image.new('RGB',(6*310,4*450),'#cbd5e1');d=ImageDraw.Draw(sheet)
  for i,file in enumerate(images[offset:offset+24]):
   with Image.open(file) as image:
    image.thumbnail((300,420));x=i%6*310;y=i//6*450;sheet.paste(image,(x,y+22));d.text((x+3,y+3),f'{key} p{offset+i+1}',fill='black')
  sheet.save(QA/f'contact-{key}-{offset+1:03}.jpg',quality=85)
 return dict(url=record['url'],pages=pages,questions=len(questions),answersVerified=True,allPagesRendered=True,urduGlyphCoverage=True)
results=[];errors=[]
for job in jobs:
 try:results.append(check(job))
 except Exception as error:errors.append(dict(url=job[0]['url'],error=str(error)))
if errors:print(json.dumps(errors,ensure_ascii=False),flush=True);raise SystemExit(1)
if os.environ.get('MCQ_PDF_TEXT_ONLY')=='1':print(json.dumps(dict(pdfs=len(results),allTextVerified=True)),flush=True);raise SystemExit(0)
legacy_manifest['400-mcq-bank']['pages']=results[-1]['pages']
(ROOT/'content/class11-computer-2027/pdf-manifest.json').write_text(json.dumps(legacy_manifest,indent=2)+'\n',encoding='utf-8')
(ROOT/'content/mcq-only/pdf-manifest.json').write_text(json.dumps(manifest,indent=2,ensure_ascii=False)+'\n',encoding='utf-8')
dit=[{k:v for k,v in b.items() if k not in ('classSlug','subjectSlug','bookId')} for b in manifest if b['classSlug']=='dit-intermediate']
(ROOT/'content/dit/study-banks.generated.json').write_text(json.dumps(dit,indent=2,ensure_ascii=False)+'\n',encoding='utf-8')
(QA/'pdf-checks.json').write_text(json.dumps(results,indent=2)+'\n',encoding='utf-8')
print(json.dumps(dict(pdfs=len(results),pages=sum(r['pages'] for r in results),allQuestionsAndKeysVerified=True,allPagesRendered=True)),flush=True)
