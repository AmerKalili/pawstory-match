const assert=require('node:assert/strict')
let seed=226
function rng(n){seed=(1664525*seed+1013904223)>>>0;return seed%n}
for(let j=0;j<2000;j++){
 let pool=Array.from({length:7},()=>({goal:1+rng(100),raised:0,eligible:rng(120),days:1+rng(30)}))
 let budget=rng(200),cap=rng(110),plan=allocate(pool,budget,cap)
 assert(plan.reduce((a,b)=>a+b.amount,0)<=budget)
 for(const p of plan)assert(p.amount<=Math.min(pool[p.i].eligible,cap,p.gap))
 let best=0
 for(let mask=1;mask<128;mask++){
 let picked=pool.filter((_,i)=>mask>>i&1)
 if(picked.every(p=>p.goal<=Math.min(cap,p.eligible))&&picked.reduce((a,p)=>a+p.goal,0)<=budget)best=Math.max(best,picked.length)
 }
 assert.equal(plan.filter(p=>p.gap===p.amount).length,best)
}
console.log('2000 pools verified')
