// Проверяем настоящие функции из автономного файла без дополнительных зависимостей.
import { readFileSync } from 'node:fs';
import { strict as assert } from 'node:assert';
import { runInNewContext } from 'node:vm';
const html = readFileSync(new URL('./index.html', import.meta.url), 'utf8');
const model = html.slice(html.indexOf('function estimate('),html.indexOf('const stats='));
const {optimise} = runInNewContext(model+';({optimise})');
const sample=[30,32,34,36,38,40,42,48];
const first=optimise(sample,18000,7200,0);
assert.deepEqual([first.q,first.profit,first.rest,first.miss],[38,3654,2.5,2]);
const second=optimise(sample,18000,7200,3600);
assert.deepEqual([second.q,second.profit,second.rest,second.miss],[40,3780,3.75,1.25]);
assert.equal(optimise([0,0,0,0,0,0,0,0],100,30,0).q,0);
assert.equal(optimise([2,2,2,2,5,5,5,5],100,50,0).q,2);
let seed=24;
function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
for(let t=0;t<1000;t++){
 const d=Array.from({length:8},()=>rnd(80));
 const c=1+rnd(20000),p=c+1+rnd(12000),s=rnd(c);
 let max=-Infinity,best=0;
 for(let q=0;q<82;q++){
  const total=d.reduce((acc,x)=>acc+(x>=q?q*p:x*p+(q-x)*s)-c*q,0);
  if(total>max){best=q;max=total}
 }
 const answer=optimise(d,p,c,s);
 assert.equal(answer.q,best);
 assert.equal(answer.total,max);
}
console.log('OK: 4 контрольных случая и 1 000 сравнений с полным перебором.');
