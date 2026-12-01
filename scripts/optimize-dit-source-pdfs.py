"""Fit the three photographed PDFs within static hosting limits, retaining page geometry."""
from pathlib import Path
from io import BytesIO
import hashlib, json, math, shutil
from PIL import Image, ImageChops
from pypdf import PdfReader, PdfWriter
from pypdf.generic import NameObject

root=Path(__file__).resolve().parents[1]
public=root/'public/documents/dit/textbook-pages'
qa=root/'artifacts/dit-photo-review-20261130/hosting-optimization'
qa.mkdir(parents=True,exist_ok=True)
receipt=[]
for filename in ['dit-python-chapter-2-source-pages.pdf','dit-ict-supplied-chapters.pdf','dit-python-supplied-chapters.pdf']:
    file=public/filename
    if file.stat().st_size<=25*1024**2 and not (qa/filename).exists():
        continue
    backup=qa/filename
    if not backup.exists():
        shutil.copyfile(file,backup)
    print('Optimizing '+filename,flush=True)
    quality=55 if filename=='dit-ict-supplied-chapters.pdf' else 65
    original=PdfReader(backup)
    writer=PdfWriter(clone_from=original)
    seen=set(); checks=[]
    for number,page in enumerate(writer.pages,1):
        for ref in page['/Resources']['/XObject'].get_object().values():
            obj=ref.get_object()
            if obj.get('/Subtype')!='/Image' or id(obj) in seen:
                continue
            seen.add(id(obj))
            assert '/DCTDecode' in str(obj.get('/Filter'))
            original_jpeg=obj.get_data()
            with Image.open(BytesIO(original_jpeg)) as source:
                source=source.convert('RGB')
                assert source.size==(obj['/Width'],obj['/Height'])
                buffer=BytesIO();source.save(buffer,format='JPEG',quality=quality,optimize=True)
                jpeg=min([original_jpeg,buffer.getvalue()],key=len)
                with Image.open(BytesIO(jpeg)) as encoded:
                    histogram=ImageChops.difference(source,encoded.convert('RGB')).histogram()
                    mse=sum((i%256)**2*n for i,n in enumerate(histogram))/(source.width*source.height*3)
                    psnr=10*math.log10(255**2/mse) if mse else 100
                    assert psnr>=30, (filename,number,psnr)
                obj._data=jpeg
                obj[NameObject('/Filter')]=NameObject('/DCTDecode')
                if '/DecodeParms' in obj: del obj['/DecodeParms']
                checks.append({'page':number,'width':source.width,'height':source.height,'psnr':round(psnr,2)})
    target=qa/('optimized-'+filename)
    writer.write(target)
    assert target.stat().st_size<25*1024**2, (filename,target.stat().st_size)
    updated=PdfReader(target)
    assert len(original.pages)==len(updated.pages)
    for before,after in zip(original.pages,updated.pages):
        assert before.extract_text()==after.extract_text()
        assert before.get_contents().get_data()==after.get_contents().get_data()
        assert before.mediabox==after.mediabox
    def outline(reader,items):
        return [outline(reader,item) if isinstance(item,list) else (item.title,reader.get_destination_page_number(item)) for item in items]
    assert outline(original,original.outline)==outline(updated,updated.outline)
    shutil.copyfile(target,file)
    shutil.copyfile(target,root/'output/pdf/dit-source-20261130'/filename)
    receipt.append({'file':filename,'jpegQuality':quality,'beforeBytes':backup.stat().st_size,'afterBytes':file.stat().st_size,'sha256':hashlib.sha256(file.read_bytes()).hexdigest(),'pageCount':len(updated.pages),'pageContentStreamsUnchanged':True,'pageGeometryAndTextUnchanged':True,'imageChecks':checks})
    print('Verified '+filename+': '+str(file.stat().st_size)+' bytes',flush=True)
if not receipt:
    print('All source PDFs already fit static hosting.')
    raise SystemExit(0)
manifest_file=root/'content/dit/photo-sources-20261130/manifest.json'
manifest=json.loads(manifest_file.read_text(encoding='utf-8'))
for doc in manifest['documents']:
    match=next((r for r in receipt if r['file']==doc['file']),None)
    if match:doc.update(bytes=match['afterBytes'],sha256=match['sha256'])
manifest['hostingOptimization']={'date':'2026-12-01','jpegQualityByFile':{r['file']:r['jpegQuality'] for r in receipt},'retainOriginalJpegWhenSmaller':True,'dimensionsUnchanged':True,'originalPhotosUnchanged':True,'files':[r['file'] for r in receipt]}
manifest_file.write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
(qa/'checks.json').write_text(json.dumps(receipt,indent=2)+'\n',encoding='utf-8')
print(json.dumps([{k:v for k,v in r.items() if k!='imageChecks'} for r in receipt]))
