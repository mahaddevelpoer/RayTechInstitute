import assert from 'node:assert/strict';
const normalise=text=>text.replace(/[\u2013\u2014]/g,'-').replace(/\s+/g,' ').trim();
export async function completeTopicAttempt(page,questions){
 const count=Math.min(10,questions.length);const seen=new Set();
 await page.getByRole('button',{name:`Start ${count}-question test`,exact:true}).click();
 for(let index=0;index<count;index++){
  const field=page.locator('.topic-test-options');await field.waitFor();
  const id=await field.getAttribute('data-question-id');const source=questions.find(q=>q.id===id);
  assert.ok(source,'Attempt contains only the requested topic');assert.ok(!seen.has(id));seen.add(id);
  assert.equal(await field.locator('input[type="radio"]').count(),4);
  const labels=field.locator('label');let correct=-1;
  for(let option=0;option<4;option++)if(normalise(await labels.nth(option).locator('.bilingual-text').innerText())===normalise(source.options[source.correctIndex]))correct=option;
  assert.ok(correct>=0,'Correct answer survives option shuffling');
  assert.equal(await page.locator('.topic-test-panel details').count(),0);
  const next=page.getByRole('button',{name:index+1===count?'View result':'Next question',exact:true});
  assert.equal(await next.isDisabled(),true);
  if(index===0)await labels.nth((correct+1)%4).getByRole('radio').check();
  await labels.nth(correct).getByRole('radio').check();
  assert.equal(await field.locator('[data-answer-state]').count(),0,'Selection must not reveal the answer before OK');
  assert.equal(await next.isDisabled(),true);
  await page.getByRole('button',{name:'OK',exact:true}).click();
  assert.equal(await field.locator('[data-answer-state="correct"]').count(),1);
  assert.equal(await field.locator('[data-answer-state="incorrect"]').count(),0);
  assert.equal(await field.locator('input:disabled').count(),4);
  await next.click();
 }
 await page.getByRole('heading',{name:`Your result: ${count} / ${count}`,exact:true}).waitFor();
 assert.equal(await page.locator('.topic-question-bank>li').count(),count);
 return {count,uniqueQuestions:seen.size,score:count};
}
