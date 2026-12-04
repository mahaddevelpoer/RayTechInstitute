import test from 'node:test';
import assert from 'node:assert/strict';
import {loadTypescript} from './load-typescript.mjs';
const {documentLinks}=await loadTypescript('src/utils/documents.ts');

test('Relative hosted PDFs expose an absolute download and a local preview',()=>{
 const path='/documents/related-studies-2027/related-bise2027-statistics-ch1-notes.pdf';
 assert.deepEqual(documentLinks(path),{href:'https://raytechinstitute.com'+path,embed:path,isPdf:true,hosted:true});
 const withQuery=documentLinks(path+'?download=1');assert.equal(withQuery.embed,path+'?download=1');
});

test('Local document support does not accept arbitrary paths, traversal or active URLs',()=>{
 for(const input of ['/admin/index.html','//evil.test/file.pdf','/documents/../admin/file.pdf','/documents/%2e%2e/admin/file.pdf','/documents/file.html','/documents/\\evil.pdf','/documents/\nfile.pdf','javascript:alert(1)','http://example.org/test.pdf']){
  const links=documentLinks(input);assert.equal(links.href,'',input);assert.equal(links.embed,'',input);
 }
});

test('Existing HTTPS board documents and Google Drive previews retain their behavior',()=>{
 const external=documentLinks('https://board.example.org/papers/paper.pdf');assert.equal(external.href,'https://board.example.org/papers/paper.pdf');assert.equal(external.hosted,false);assert.match(external.embed,/docs.google.com\/gview/);
 const drive=documentLinks('https://drive.google.com/file/d/abc_123/view');assert.equal(drive.embed,'https://drive.google.com/file/d/abc_123/preview');
 const hosted=documentLinks('https://raytechinstitute.com/documents/test.pdf');assert.equal(hosted.hosted,true);assert.equal(hosted.embed,'/documents/test.pdf');
});
