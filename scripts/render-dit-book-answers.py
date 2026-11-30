"""Render proofread English quotations, without reconstructing missing words."""
from pathlib import Path
from html import escape
import json
import shutil
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, KeepTogether
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from pypdf import PdfReader

ROOT = Path(__file__).resolve().parents[1]
chapters = json.loads((ROOT / 'content/dit/book-answers/compiled.json').read_text(encoding='utf-8'))
output = ROOT / 'output/pdf/dit-book-answers-20261130'
output.mkdir(parents=True, exist_ok=True)
styles = getSampleStyleSheet()
styles.add(ParagraphStyle('Answer', fontName='Helvetica', fontSize=11, leading=16, spaceAfter=9))
styles.add(ParagraphStyle('Source', fontName='Helvetica', fontSize=9, leading=13, textColor=colors.HexColor('#334155'), spaceAfter=8))
styles.add(ParagraphStyle('Question', fontName='Helvetica-Bold', fontSize=11, leading=16, spaceBefore=12, spaceAfter=6))
styles['Title'].textColor = colors.HexColor('#0f172a')

def para(text, style='Answer'):
    return Paragraph(escape(text), styles[style])

def link(label, url):
    return Paragraph(f'<link href="{escape(url, quote=True)}" color="#075985">{escape(label)}</link>', styles['Source'])

def footer(canvas, document):
    canvas.saveState()
    canvas.setStrokeColor(colors.HexColor('#cbd5e1'))
    canvas.line(48, 40, A4[0]-48, 40)
    canvas.setFont('Helvetica', 8)
    canvas.setFillColor(colors.HexColor('#475569'))
    canvas.drawString(48, 27, 'raytechinstitute.com | Supplied textbook transcription | 30 November 2026')
    canvas.drawRightString(A4[0]-48, 27, f'Page {document.page}')
    canvas.restoreState()

receipt = []
for chapter in chapters:
    name = 'ICT' if chapter['book'] == 'ict' else 'Python'
    story = [para(f'DIT {name} Chapter {chapter["chapter"]}', 'Title'),
             para(chapter['title'], 'Heading1'),
             para('Textbook short answers: English transcription', 'Heading2'),
             para(f'{chapter["ready"]} complete answers; {chapter["pending"]} listed answers pending. Checked against supplied photographs on 30 November 2026.'),
             para('The quotations retain the supplied book wording, spelling and grammar. Only whitespace and line wrapping are normalised. This is not an official PBTE answer key. Urdu text remains in the photographed source PDF. A transcription is not an independent factual endorsement.'),
             link('Read the photographed chapter and Urdu text', chapter['sourceUrl']),
             para('Typed textbook MCQs and full long-answer passages remain under source review. Original RayTech explanations are separate from these quotations.', 'Source')]
    if chapter['missingPages']:
        story.append(para('Incomplete exercise: printed pages 35-39 are missing. Additional questions and the continuation of Q4 are not reconstructed.', 'Source'))
    for row in chapter['rows']:
        elements = [para(f'Book Q{row["number"]}. {row["question"]}', 'Question')]
        elements.append(para(row['text'] if row['text'] is not None else 'Exact answer pending: a complete readable source is required.'))
        elements.extend(link(f'Source: printed book page {r["printedPage"]}', r['url']) for r in row['references'])
        elements.extend(para('Source/editorial note (outside the quotation): '+n, 'Source') for n in row['notes'])
        story.extend([KeepTogether(elements), Spacer(1, 4)])
    if chapter['examination']:
        intro = [para('Printed examination questions', 'Heading1'),
                 para('Related short answers are revision pointers. They are not complete long solutions or a marking scheme. Full textbook passages still need transcription.')]
        for index, e in enumerate(chapter['examination']):
            elements = [para(f'Examination Q{e["number"]}. {e["question"]}', 'Question'),
                        link(f'Printed question: book page {e["page"]}', e['url'])]
            elements.append(para('Related short answers: '+', '.join(f'Q{n}' for n in e['related'])+'.' if e['related'] else 'Full answer passage remains under source review.', 'Source'))
            story.append(KeepTogether((intro if index == 0 else [])+elements))
    file = ROOT / ('public'+chapter['pdfUrl'])
    file.parent.mkdir(parents=True, exist_ok=True)
    SimpleDocTemplate(str(file), pagesize=A4, leftMargin=48, rightMargin=48, topMargin=45, bottomMargin=54,
                      title=f'DIT {name} Chapter {chapter["chapter"]}: Textbook Answers', author='RayTech Institute',
                      invariant=1).build(story, onFirstPage=footer, onLaterPages=footer)
    pdf = PdfReader(file)
    text = ' '.join(' '.join(p.extract_text().split()) for p in pdf.pages)
    for row in chapter['rows']:
        if row['text'] is not None:
            assert ' '.join(row['text'].split()) in text, f'PDF quotation differs: {chapter["key"]}/Q{row["number"]}'
    shutil.copyfile(file, output / file.name)
    receipt.append({'key':chapter['key'], 'pages':len(pdf.pages), 'completeAnswers':chapter['ready'], 'pending':chapter['pending'], 'quotationTextChecks':'passed'})
(output / 'verification.json').write_text(json.dumps(receipt, indent=2)+'\n', encoding='utf-8')
print(json.dumps(receipt))
