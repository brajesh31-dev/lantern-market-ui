import assert from 'node:assert/strict';
import test from 'node:test';
import {checkItinerary,setStop} from '../market-itinerary/market-itinerary.js';
import {checkBudget} from '../time-budget/time-budget.js';
import {allocateUnits} from '../shopping-allocation/shopping-allocation.js';
test('itinerary preserves endpoints, unique IDs and optional positions',()=>{
 const v=['gate','tea','cloth','steps'];
 assert.deepEqual(setStop(v,'cloth',1),['gate','cloth','tea','steps']);
 assert.deepEqual(setStop(v,'tea',0),['gate','cloth','steps']);
 assert.deepEqual(setStop(v,'court',3),['gate','tea','cloth','court','steps']);
 assert.equal(setStop(v,'steps',0),null);assert.equal(setStop(v,'tea',3),null);
 assert.throws(()=>checkItinerary(['gate','tea','tea','steps']),RangeError);
 assert.throws(()=>checkItinerary(['steps','gate']),RangeError);
});
test('allowance rejects overrun and fractions atomically',()=>{
 assert.equal(checkBudget([90,20,40,10]).remaining,20);
 assert.equal(checkBudget([90,20,60,10]).remaining,0);
 assert.throws(()=>checkBudget([60,20,40,10]),/10 min over/);
 assert.throws(()=>checkBudget([60,20.5,4,10]),RangeError);
});
test('integer largest remainders preserve exact totals, zeros and stable ties',()=>{
 assert.deepEqual(allocateUnits(17,[5,3,2]),[9,5,3]);
 assert.deepEqual(allocateUnits(2,[1,1,1]),[1,1,0]);
 assert.deepEqual(allocateUnits(0,[0,0,0]),[0,0,0]);
 assert.throws(()=>allocateUnits(1,[0,0,0]),RangeError);
 for(let n=0;n<=22;n++)for(let a=0;a<=8;a++)for(let b=0;b<=8;b++)for(let c=0;c<=8;c++){
  const sum=a+b+c;if(!sum)continue;const w=[a,b,c],parts=allocateUnits(n,w);
  assert.equal(parts.reduce((s,x)=>s+x,0),n);
  assert(parts.every((x,i)=>x===Math.floor(n*w[i]/sum)||x===Math.ceil(n*w[i]/sum)));
 }
 assert.equal(allocateUnits(1000000,[1000000,999999,999997]).reduce((s,x)=>s+x),1000000);
});
