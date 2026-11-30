import assert from 'node:assert/strict';
import {loadTypescript} from './load-typescript.mjs';
const {withDitBookAnswers}=await loadTypescript('src/data/ditBookAnswers.ts');
const {DIT_ICT_NOTES}=await loadTypescript('src/data/ditSemesterOne.ts');

export function assertIctBookGuide(note,pack){
 const original=DIT_ICT_NOTES.find(n=>n.chapterNumber===note.chapterNumber);
 assert.ok(original);assert.equal(original.content,pack.content);
 const expected=withDitBookAnswers(original);
 assert.equal(note.content,expected.content);
 assert.equal(note.pdfUrl,expected.pdfUrl);
}
