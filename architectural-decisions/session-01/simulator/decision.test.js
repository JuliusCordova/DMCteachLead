const test = require('node:test');
const assert = require('node:assert/strict');
const {evaluate,defaults} = require('./decision');
test('baseline scores and ranking',()=>{
 const r=evaluate(defaults.weights,defaults.alternatives);
 assert.deepEqual(r.map(x=>x.name),['Monolito modular','Microservicios','Monolito modular + eventos']);
 assert.deepEqual(r.map(x=>Number(x.score.toFixed(2))),[3.85,3.65,3.30]);
});
test('normalizes weights',()=>assert.deepEqual(evaluate(defaults.weights,defaults.alternatives),evaluate(defaults.weights.map(x=>x*2),defaults.alternatives)));
test('performance-only priority',()=>assert.equal(evaluate([100,0,0,0,0],defaults.alternatives)[0].name,'Microservicios'));
test('rejects invalid inputs',()=>{
 for(const w of [[0,0,0,0,0],[-1,1,1,1,1],[1],[NaN,1,1,1,1]]) assert.throws(()=>evaluate(w,defaults.alternatives));
 assert.throws(()=>evaluate(defaults.weights,[{name:'X',ratings:[6,1,1,1,1]}]));
});
