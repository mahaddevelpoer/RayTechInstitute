"""Check source quotations, editorial notes and long-question pagination."""
from pathlib import Path
import json
from pypdf import PdfReader

root = Path(__file__).resolve().parents[1]
banks = json.loads((root / 'content/dit/book-answers/generated.json').read_text(encoding='utf-8'))
normalise = lambda text: ' '.join(text.split())
counts = {'longQuestions': 0, 'quotationChecks': 0, 'sourceNoteChecks': 0, 'partialAnswers': 0}
for bank in banks:
    if not bank['longAnswers']:
        continue
    pages = [normalise(page.extract_text()) for page in PdfReader(root / ('public'+bank['pdfUrl'])).pages]
    full = ' '.join(pages)
    for answer in bank['longAnswers']:
        heading = normalise(f'Long Q{answer["number"]}. {answer["question"]}')
        heading_pages = [page for page in pages if heading in page]
        assert len(heading_pages) == 1, f'Missing/duplicate long heading: {bank["key"]}/{answer["number"]}'
        assert normalise(answer['sections'][0]['text']) in heading_pages[0], f'Orphan long heading: {bank["key"]}/{answer["number"]}'
        counts['longQuestions'] += 1
        for section in answer['sections']:
            assert normalise(section['text']) in full
            counts['quotationChecks'] += 1
        for note in answer['notes']:
            assert normalise(note) in full
            counts['sourceNoteChecks'] += 1
        if answer['coverage'] == 'partial-source':
            assert 'PARTIAL SOURCE COVERAGE:' in heading_pages[0]
            counts['partialAnswers'] += 1
assert counts['longQuestions'] == sum(len(bank['longAnswers']) for bank in banks)
assert counts['partialAnswers'] == 1
counts['headingsKeptWithFirstPassage'] = True
output = root / 'artifacts/dit-book-wording-20261130/long-pdf-checks.json'
output.write_text(json.dumps(counts, indent=2)+'\n', encoding='utf-8')
print(json.dumps(counts))
