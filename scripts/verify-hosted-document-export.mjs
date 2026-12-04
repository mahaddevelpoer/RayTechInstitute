// Read-only validation of the exact export. No deployment or production writes.
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
const data=JSON.parse(await fs.readFile('content/related-studies-2027/generated.json','utf8'));
const manifest=JSON.parse(await fs.readFile('content/related-studies-2027/pdf-manifest.json','utf8'));
const checks=[];
for(const [kind,records] of [['notes',data.notes],['past-papers',data.papers]])for(const record of records){
 const route=`/classes/${record.classSlug}/${record.subjectSlug}/${kind}/${record.id}/`;
 const html=await fs.readFile(path.join('out',route,'index.html'),'utf8');
 const pdfUrl='https://raytechinstitute.com'+record.pdfUrl;
 assert.ok(html.includes(`href="${pdfUrl}"`),'Missing visible hosted PDF link: '+route);
 assert.equal((html.match(/<h1(?:\s|>)/g)||[]).length,1,route);
 assert.ok(html.includes(`rel="canonical" href="https://raytechinstitute.com${route}"`),'Canonical mismatch: '+route);
 assert.ok(!/<meta name="robots" content="[^"]*noindex/i.test(html),'Unexpected noindex: '+route);
 const bytes=await fs.readFile(path.join('out',record.pdfUrl));
 assert.equal(bytes.subarray(0,5).toString(),'%PDF-');
 assert.equal(createHash('sha256').update(bytes).digest('hex'),manifest[record.id].sha256,'PDF bytes differ from reviewed file: '+route);
 checks.push({route,pdfUrl,visibleDownloadLink:true,singleH1:true,selfCanonical:true,indexable:true,reviewedPdfHash:true});
}
const folder='artifacts/related-studies-authoring-20261129/browser';await fs.mkdir(folder,{recursive:true});
await fs.writeFile(folder+'/export-document-links.json',JSON.stringify({checks},null,2)+'\n');
console.log(JSON.stringify({exportedDocumentsChecked:checks.length,visibleDownloads:true,reviewedPdfBytes:true}));
