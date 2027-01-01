import test from'node:test';import a from'node:assert';import{readFileSync as r}from'node:fs';import{validate,perUnit,parseCSV,toCSV}from'../js/core.js';
const j=n=>JSON.parse(r(new URL(`../data/${n}.json`,import.meta.url)));
test('data',()=>{a.equal(j('countries').length,249);a.equal(j('categories').length,40);a.deepEqual(j('prices'),[]);const p=j('products');a.equal(new Set(p.map(x=>x.id)).size,p.length)});
test('prices and units',()=>{a.ok(!validate({price:1}));a.equal(perUnit(100,'quintal','kg'),1);a.equal(perUnit(1,'L','kg'),null)});
test('csv',()=>a.equal(parseCSV(toCSV([{market:'A, "B"'}]))[0].market,'A, "B"'));
