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
import {calculate as overlap} from '../opening-overlap/opening-overlap.js';
import {calculate as change} from '../change-tray/change-tray.js';
import {calculate as settlement} from '../group-settlement/group-settlement.js';
import {calculate as queue} from '../queue-waves/queue-waves.js';
import {calculate as priority} from '../priority-board/priority-board.js';
import {calculate as coupon} from '../coupon-threshold/coupon-threshold.js';
import {calculate as fit} from '../bag-fit/bag-fit.js';
test('opening overlap handles wrapped windows, adjacency and equal endpoints',()=>{
 assert.equal(overlap(['17:30','00:30','23:00','01:00']).minutes,90);
 assert.equal(overlap(['18:00','19:00','19:00','20:00']).minutes,0);
 assert.equal(overlap(['18:00','18:00','17:00','20:00']).minutes,0);
 assert.throws(()=>overlap(['24:00','18:00','17:00','20:00']),RangeError);
});
test('bounded exact change agrees with brute force including non-greedy and ties',()=>{
 const d=[9,6,4];
 for(let a=0;a<5;a++)for(let b=0;b<5;b++)for(let c=0;c<5;c++)for(let due=0;due<43;due++){
  const all=[];
  for(let i=0;i<=a;i++)for(let j=0;j<=b;j++)for(let k=0;k<=c;k++)if(i*d[0]+j*d[1]+k*d[2]===due)all.push([i,j,k]);
  all.sort((x,y)=>x.reduce((m,n)=>m+n,0)-y.reduce((m,n)=>m+n,0)||y[0]-x[0]||y[1]-x[1]||y[2]-x[2]);
  assert.deepEqual(change([due,d[0],a,d[1],b,d[2],c]).counts,all[0]??null);
 }
 assert.deepEqual(change([12,10,5,6,2,5,1]).counts,[0,2,0]);
 assert.throws(()=>change([12,0,5,6,2,5,1]),RangeError);
});
test('settlement centers integer shares and conserves net cents',()=>{
 const v=settlement([2100,900,502]);assert.deepEqual(v.shares,[1168,1167,1167]);
 assert.deepEqual(v.net,[932,-267,-665]);assert.equal(v.net.reduce((a,b)=>a+b),0);
});
test('queue differentiates last seat and first seat in next wave',()=>{
 assert.equal(queue([5,6,12,5]).wait,5);
 assert.deepEqual([queue([6,6,12,5]).wave,queue([6,6,12,5]).wait],[2,17]);
 assert.throws(()=>queue([5,0,12,5]),RangeError);
});
test('priority pins outrank score and original order resolves ties',()=>{
 assert.deepEqual(priority([3,3,10,false,false,false]).cards.map(c=>c.name),['Cloth','Tea','Prints']);
 assert.deepEqual(priority([3,3,10,true,true,false]).cards.map(c=>c.name),['Tea','Prints','Cloth']);
});
test('coupon requires threshold and caps an exact floored cents discount',()=>{
 assert.equal(coupon([2499,2500,15,500]).discount,0);
 assert.equal(coupon([2501,2500,15,500]).discount,375);
 assert.equal(coupon([2501,2500,15,200]).discount,200);
});
test('bag fit checks both orientations at their exact bounds',()=>{
 assert.equal(fit([31,22,18,27]).rotated,true);
 assert.equal(fit([18,27,18,27]).straight,true);
 assert.equal(fit([17,27,18,27]).rotated,false);
});
