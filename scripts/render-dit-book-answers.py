"""Render proofread English quotations, without reconstructing missing words."""
from pathlib import Path
from html import escape
import json
import shutil
from datetime import date
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, KeepTogether, PageBreak, Table, TableStyle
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
styles.add(ParagraphStyle('Choice', fontName='Helvetica', fontSize=10.5, leading=14, spaceAfter=2))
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
    canvas.drawString(48, 27, 'raytechinstitute.com | Supplied textbook transcription | '+document.review_label)
    canvas.drawRightString(A4[0]-48, 27, f'Page {document.page}')
    canvas.restoreState()

receipt = []
for chapter in chapters:
    review_label = date.fromisoformat(chapter['reviewedOn']).strftime('%d %B %Y').lstrip('0')
    excerpt_review = 'MCQs and mapped excerpts checked on 1 December 2026.' if chapter['reviewedOn'] == '2026-12-01' else f'MCQs checked on 1 December 2026. Mapped excerpts checked on {review_label}.'
    name = 'ICT' if chapter['book'] == 'ict' else 'Python'
    story = [para(f'DIT {name} Chapter {chapter["chapter"]}', 'Title'),
             para(chapter['title'], 'Heading1'),
             para('Textbook answers and MCQs: English transcription', 'Heading2'),
             para(f'{chapter["ready"]} complete short answers; {chapter["pending"]} listed short answers pending. Short-answer wording checked against supplied photographs on 30 November 2026.'),
             para('The quotations retain the supplied book wording, spelling and grammar. Only whitespace and line wrapping are normalised. This is not an official PBTE answer key. Urdu text remains in the photographed source PDF. A transcription is not an independent factual endorsement.'),
             link('Read the photographed chapter and Urdu text', chapter['sourceUrl']),
             para(f'{len(chapter["mcqs"])} printed MCQs follow the short answers. The printed key is transcribed, not independently validated. {len(chapter["longAnswers"])} long questions have mapped textbook excerpts, including {sum(a["coverage"] == "partial-source" for a in chapter["longAnswers"])} with partial source coverage. {excerpt_review} Other body passages remain under review. Original RayTech explanations are separate.', 'Source')]
    if chapter['pending']:
        story[3] = para(f"All {len(chapter['rows'])} listed questions have revision material. {chapter['ready']} complete exercise answers and {chapter['pending']} selections of textbook passages or key terms are included.")
    if chapter['missingPages']:
        story.append(para('Incomplete exercise: printed pages 35-39 are missing. Additional questions and the continuation of Q4 are not reconstructed.', 'Source'))
    for row in chapter['rows']:
        elements = [para(f'Book Q{row["number"]}. {row["question"]}', 'Question')]
        if 'revision' in row:
            revision = row['revision']
            elements.append(para(revision['label'], 'Source'))
            elements.extend(para(part['text']) for part in revision['parts'])
            refs = {r['printedPage']:r['url'] for part in revision['parts'] for r in part['references']}
            elements.extend(link(f'Revision page {n}', url) for n,url in refs.items())
        elements.append(para(row['text'] if row['text'] is not None else 'The original exercise answer is only partly visible.'))
        elements.extend(link(f'Source: printed book page {r["printedPage"]}', r['url']) for r in row['references'])
        elements.extend(para('Source/editorial note (outside the quotation): '+n, 'Source') for n in row['notes'])
        story.append(KeepTogether(elements))
    story += [PageBreak(), para('Printed MCQs and textbook key', 'Heading1'),
              para('Original option order and printed answer letters are retained. A printed key is not an independently validated marking scheme. Flagged entries need review and are not used to score the interactive quiz. Blanks are normalised to underscores.'),
              link('Read the photographed textbook key',chapter['mcqs'][0]['keyReference']['url'])]
    if chapter['missingMcqNumbers']:
        story.append(para('Source numbering gap: Q'+', Q'.join(str(n) for n in chapter['missingMcqNumbers'])+' has a printed key entry but no photographed question. No question text has been invented.','Source'))
    for q in chapter['mcqs']:
        elements=[para(f'Book MCQ {q["number"]}. {q["question"]}','Question')]
        cells=[para(f'{chr(65+i)}) {option}','Choice') for i,option in enumerate(q['options'])]
        choices=Table([cells[:2],cells[2:]],colWidths=[(A4[0]-96)/2]*2,hAlign='LEFT')
        choices.setStyle(TableStyle([('VALIGN',(0,0),(-1,-1),'TOP'),('LEFTPADDING',(0,0),(-1,-1),0),('RIGHTPADDING',(0,0),(-1,-1),10),('TOPPADDING',(0,0),(-1,-1),2),('BOTTOMPADDING',(0,0),(-1,-1),2)]))
        elements.append(choices)
        elements += [para('Printed key: '+q['printedKey'].upper()+'.'+(' REVIEW REQUIRED: source wording or answer needs checking.' if q['reviewRequired'] else ''),'Source')]
        elements += [link(f'Source: printed book page {r["printedPage"]}',r['url']) for r in q['references']]
        elements += [para('Source note: '+n,'Source') for n in q['notes']]
        story.append(KeepTogether(elements))
    if chapter['longAnswers']:
        story += [PageBreak(),para('Long answers in textbook wording','Heading1'),
                  para('Answers below are compiled from supplied book paragraphs and printed short answers. Quoted wording is retained. Section labels and excerpt selection are editorial organisation, not an official solved-paper marking scheme.')]
        for answer in chapter['longAnswers']:
            intro = [para(f'Long Q{answer["number"]}. {answer["question"]}','Heading2')]
            if answer['coverage'] == 'partial-source':
                intro.append(para('PARTIAL SOURCE COVERAGE: the supplied passage does not fully answer every part of this question.', 'Source'))
            intro.extend(para('Source/editorial note, outside the quotation: '+note, 'Source') for note in answer['notes'])
            for index, section in enumerate(answer['sections']):
                story.append(KeepTogether((intro if index == 0 else [])+[para(section['heading'],'Question'),para(section['text']),
                    *[link(f'Source: printed book page {r["printedPage"]}',r['url']) for r in section['references']],
                    *[para('Source/editorial note: '+n,'Source') for n in section['notes']]]))
    if chapter['examination']:
        if chapter.get('examinationStartsNewPage', True):
            story.append(PageBreak())
        intro = [para('Printed examination questions', 'Heading1'),
                 para('Related short answers are revision pointers. Mapped excerpts, where available, appear in the preceding long-answer section. Other full passages remain under review. This is not an official marking scheme.')]
        for index, e in enumerate(chapter['examination']):
            elements = [para(f'Examination Q{e["number"]}. {e["question"]}', 'Question'),
                        link(f'Printed question: book page {e["page"]}', e['url'])]
            mapped = next((a for a in chapter['longAnswers'] if a['number'] == e['number']), None)
            if mapped:
                elements.append(para(f'See Long Q{e["number"]} in the preceding section.'+(' Its source coverage is partial.' if mapped['coverage'] == 'partial-source' else ''), 'Source'))
            if e['related']:
                elements.append(para('Related short answers: '+', '.join(f'Q{n}' for n in e['related'])+'.', 'Source'))
            elif not mapped:
                elements.append(para('Full answer passage remains under source review.', 'Source'))
            story.append(KeepTogether((intro if index == 0 else [])+elements))
    file = ROOT / ('public'+chapter['pdfUrl'])
    file.parent.mkdir(parents=True, exist_ok=True)
    document = SimpleDocTemplate(str(file), pagesize=A4, leftMargin=48, rightMargin=48, topMargin=45, bottomMargin=54,
                      title=f'DIT {name} Chapter {chapter["chapter"]}: Textbook Answers', author='RayTech Institute',
                      invariant=1)
    document.review_label = review_label
    document.build(story, onFirstPage=footer, onLaterPages=footer)
    pdf = PdfReader(file)
    for index, page in enumerate(pdf.pages):
        assert len(page.extract_text().split()) > 25, f'Blank or nearly empty PDF page: {chapter["key"]}/{index+1}'
    text = ' '.join(' '.join(p.extract_text().split()) for p in pdf.pages)
    for row in chapter['rows']:
        for part in row.get('revision', {}).get('parts', []):
            assert ' '.join(part['text'].split()) in text, part
        if row['text'] is not None:
            assert ' '.join(row['text'].split()) in text, f'PDF quotation differs: {chapter["key"]}/Q{row["number"]}'
    for q in chapter['mcqs']:
        for fragment in [q['question'],*q['options']]:
            assert ' '.join(fragment.split()) in text, f'MCQ text changed: {chapter["key"]}/{q["number"]}'
    for answer in chapter['longAnswers']:
        for section in answer['sections']:
            assert ' '.join(section['text'].split()) in text, f'Long answer quotation changed: {chapter["key"]}/{answer["number"]}'
    shutil.copyfile(file, output / file.name)
    receipt.append({'key':chapter['key'], 'pages':len(pdf.pages), 'completeAnswers':chapter['ready'], 'pending':chapter['pending'], 'printedMcqs':len(chapter['mcqs']), 'quotationTextChecks':'passed'})
(output / 'verification.json').write_text(json.dumps(receipt, indent=2)+'\n', encoding='utf-8')
print(json.dumps(receipt))
