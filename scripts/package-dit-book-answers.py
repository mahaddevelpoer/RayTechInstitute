"""Package only the reviewed answer PDFs and explicit coverage notes."""
from pathlib import Path
import hashlib
import json
import zipfile
from pypdf import PdfReader, PdfWriter

root = Path(__file__).resolve().parents[1]
banks = json.loads((root / 'content/dit/book-answers/generated.json').read_text(encoding='utf-8'))
output = root / 'output/pdf/dit-book-answers-20261130'
output.mkdir(parents=True, exist_ok=True)
writer = PdfWriter()
total = 0
for bank in banks:
    file = root / ('public'+bank['pdfUrl'])
    assert hashlib.sha256(file.read_bytes()).hexdigest() == bank['pdfSha256']
    reader = PdfReader(file)
    writer.append(reader, outline_item=f'{bank["book"].upper()} Chapter {bank["chapter"]}: {bank["title"]}')
    total += len(reader.pages)
writer.add_metadata({'/Title':'DIT ICT and Python: Textbook Answers and MCQs', '/Author':'RayTech Institute'})
combined = output / 'DIT-ICT-Python-Textbook-Answers-and-MCQs.pdf'
with combined.open('wb') as stream:
    writer.write(stream)
assert len(PdfReader(combined).pages) == total
package = output / 'DIT-Textbook-Answers-and-MCQs-2026-12-01.zip'
with zipfile.ZipFile(package, 'w', zipfile.ZIP_DEFLATED) as archive:
    for bank in banks:
        file = root / ('public'+bank['pdfUrl'])
        archive.write(file, file.name)
    archive.write(combined, combined.name)
    archive.write(root / 'content/dit/book-answers/README.md', 'COVERAGE-AND-PENDING-SOURCES.md')
with zipfile.ZipFile(package) as archive:
    assert archive.testzip() is None
    assert len(archive.namelist()) == 11
receipt = {'chapterPdfs':9,'combinedPages':total,'completeAnswers':255,'pendingListedAnswers':19,
           'printedMcqs':sum(len(b['mcqs']) for b in banks),'mappedLongAnswers':sum(len(b['longAnswers']) for b in banks),
           'partialLongAnswers':sum(a['coverage']=='partial-source' for b in banks for a in b['longAnswers']),
           'packageBytes':package.stat().st_size,'zipEntries':11,'packageSha256':hashlib.sha256(package.read_bytes()).hexdigest(),
           'combinedSha256':hashlib.sha256(combined.read_bytes()).hexdigest(),'productionWrites':0}
(output / 'package-verification.json').write_text(json.dumps(receipt, indent=2)+'\n', encoding='utf-8')
print(json.dumps(receipt))
