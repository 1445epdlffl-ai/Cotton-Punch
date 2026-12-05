'use strict';
const assert=require('node:assert/strict'),E=require('./engine');
function blank(){const s=E.initial(()=>.5);s.roads.fill(false);s.entry=null;s.exits=[];return s;}
function seeded(seed){return ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};}
const maps=new Set();for(let seed=1;seed<=1000;seed++){
 const a=E.initial(seeded(seed));assert.equal(a.roads.filter(Boolean).length,10);assert.equal(a.entry%10,0);assert.equal(a.exits.length,1);assert.equal(a.exits[0]%10,9);assert(a.roads[a.entry]&&a.roads[a.exits[0]]);assert.equal(a.roads.filter((v,i)=>v&&i%10===0).length,1);assert.equal(a.roads.filter((v,i)=>v&&i%10===9).length,1);assert.equal(a.towers.length,0);assert.equal(a.setup,'road');assert.equal(E.start(a),null);assert.deepEqual(a,E.initial(seeded(seed)));maps.add(a.roads.map(Number).join(''));
 // All starting tiles can be removed; normal road construction remains possible.
 for(let i=0;i<100;i++)if(a.roads[i])assert(E.editRoad(a,i).ok);assert.equal(a.roads.filter(Boolean).length,0);assert.equal(a.entry,null);assert.deepEqual(a.exits,[]);
 for(let i=40;i<=49;i++)assert(E.editRoad(a,i).ok);assert(E.confirmRoad(a));for(const pos of [22,24,26,52,54,56])assert(E.placeStarter(a,pos,()=>.5));assert(E.start(a));
}assert(maps.size>990);console.log(`PASS: 1000 randomized starting maps (${maps.size} distinct), editable endpoints, valid road and six starter cats.`);
function ready(){const s=blank();s.entry=40;s.exits=[49];for(let i=40;i<=49;i++)s.roads[i]=true;assert(E.confirmRoad(s));for(const pos of [22,24,26,52,54,56])assert(E.placeStarter(s,pos,()=>.5));return s;}
let fresh=blank();assert.equal(fresh.roads.filter(Boolean).length,0);assert.equal(fresh.towers.length,0);assert.equal(fresh.entry,null);assert.equal(E.start(fresh),null);assert(!E.confirmRoad(fresh));assert(!E.placeStarter(fresh,0));fresh.entry=40;fresh.exits=[49];fresh.roads.fill(true);assert(!E.confirmRoad(fresh));fresh.roads.fill(false);for(let i=40;i<=49;i++)fresh.roads[i]=true;assert(E.confirmRoad(fresh));assert(!E.placeStarter(fresh,40));assert(E.placeStarter(fresh,22));assert(!E.placeStarter(fresh,22));assert.equal(E.start(fresh),null);fresh=JSON.parse(JSON.stringify(fresh));for(const pos of [24,26,52,54,56])assert(E.placeStarter(fresh,pos));assert.equal(fresh.setup,null);assert.equal(fresh.gold,0);assert.equal(fresh.mp,0);assert.equal(fresh.deck.length,6);assert(!E.placeStarter(fresh,0));assert(E.start(fresh));console.log('PASS: empty map, path confirmation, free starter placement, setup save roundtrip, battle gate.');
let s=ready();assert.equal(s.towers.length,6);assert.equal(E.validate(s).ok,true);s.roads[44]=false;assert.equal(E.validate(s).ok,false);s.roads[44]=true;
assert.deepEqual(Array.from({length:49},(_,i)=>E.baseMp(i+1)),Array(49).fill(2));assert.equal(E.baseMp(0),0);assert.equal(E.baseMp(50),0);
for(let round=1;round<E.MAX_ROUND;round++){const state=ready();state.round=round;state.mp=17;state.gold=9;E.complete(state,()=>.5);assert.equal(state.round,round+1);assert.equal(state.mp,2);assert.equal(state.gold,9);assert.equal(state.hand.length,5);}
console.log("PASS: fixed 2 cheese for all preparation rounds 2–50, no carryover, gold preserved.");
assert.deepEqual(E.TYPES.filter(t=>t.category==='economy').slice(0,6).map(t=>t.damage),[1.2,1.2,1.2,2.4,3.6,4.8]);assert.deepEqual(E.TYPES.filter(t=>t.category==='economy').slice(0,6).map(t=>t.useMp),[0,0,0,0,0,0]);
s.deck=[6];s.hand=[];E.draw(s,5,()=>.999);assert.equal(s.hand.length,5);assert.equal(s.hand[0].towerId,6);assert.equal(s.cycle,2);let c=s.hand[0];assert(E.useCard(s,c.id));assert.equal(s.gold,1);assert.equal(E.useCard(s,c.id),false);
s.shop=[1,2,3,5,8,10];s.gold=10;s.mp=1;assert.equal(E.buy(s,10,40),false);assert.equal(s.gold,10);assert(E.buy(s,10,0,()=>0));assert.equal(s.gold,0);assert.equal(s.mp,0);assert.equal(s.deck[0],7);assert.equal(s.towers.length,7);
s.hand=[{id:100,towerId:7,type:10}];assert(E.useCard(s,100));assert.equal(s.gold,10);assert.equal(s.mp,0);
s=ready();for(let i=39;i>=35;i--)s.roads[i]=true;s.roads[45]=true;s.exits.push(39);assert.equal(E.validate(s).ok,false);s.exits.pop();s.roads[39]=false;assert(E.validate(s).ok);let b=E.start(s);assert(b);let guard=0;while(!b.done&&guard++<20000)E.tick(s,b,.025);assert(b.done);assert.equal(s.round,2);assert.equal(s.hand.length,5);assert.equal(s.mp,2);assert.equal(s.shop.length,10);assert.equal(b.killed+b.escaped,b.r.count);
const battleResult=()=>{let v=ready(),w=E.start(v);while(!w.done)E.tick(v,w,.025);return [w.killed,w.escaped,v.round]};assert.deepEqual(battleResult(),battleResult());
s=ready();s.round=50;E.complete(s);assert.equal(s.phase,'won');s=ready();s.missed=10;E.complete(s);assert.equal(s.phase,'lost');console.log('PASS: map, MP, stats, deck, purchasing, card use, combat, round transition, win/loss.');
assert.equal(E.TYPES.length,62);assert.equal(new Set(E.TYPES.map(t=>t.id)).size,62);assert(E.TYPES.every(t=>t.price<=10&&t.buyMp===1));assert.deepEqual(['economy','attack','special'].map(k=>E.TYPES.filter(t=>t.category===k).length),[11,17,34]);
function setup(id){const s=ready();s.round=5;s.gold=30;s.mp=10;E.refreshShop(s,()=>.5);s.towers.push({id:7,type:id,pos:0,priority:'first'},{id:8,type:101,pos:1,priority:'first'});s.nextId=9;s.hand=[{id:1,towerId:7,type:id},{id:2,towerId:1,type:1},{id:3,towerId:2,type:1},{id:4,towerId:3,type:1},{id:5,towerId:8,type:101}];s.nextCardId=6;s.deck=[4,5,6,8,7];return s;}
for(const d of E.TYPES.filter(t=>t.category==='special'&&t.id<239)){const s=setup(d.id),plan=E.cardPlan(s,1);assert(plan.ok,d.name);const choices=plan.options.slice(0,plan.count).map(x=>x.value);if(plan.count){const before=JSON.stringify(s);assert(!E.useCard(s,1,[]));assert.equal(JSON.stringify(s),before);}assert(E.useCard(s,1,choices,()=>.5),d.name);assert(!s.hand.some(c=>c.id===1));assert(s.usedSpecial.includes(7));assert(s.deck.every(x=>E.ownedCards(s).some(t=>t.id===x)));assert(s.hand.every(c=>E.ownedCards(s).some(t=>t.id===c.towerId)));assert.equal(new Set(s.deck).size,s.deck.length);if(E.ownedCards(s).some(t=>t.id===7)){s.hand.push({id:99,towerId:7,type:d.id});assert(!E.useCard(s,99),d.name+' repeat');}if(d.id===204){assert.equal(s.boost,1);assert(Math.abs(E.damage(s,{type:101})-3.63)<1e-8);assert.equal(E.damage(s,{type:1}),1.2);assert.equal(E.damage(s,{type:204}),2.4);s.usedSpecial=[];assert(E.useCard(s,99));assert.equal(s.boost,2);assert(Math.abs(E.damage(s,{type:101})-3.96)<1e-8);}if(d.id===205||d.id===217||d.id>=219)assert.equal(new Set(s.shop).size,10);if(d.id===210||d.id===211)assert(!s.towers.some(t=>t.id===choices[0]));if(d.id===206)assert.equal(s.mp,12);if(d.id===213){assert.equal(s.gold,29);assert.equal(s.mp,13);}}
s=setup(203);s.towers.find(t=>t.id===7).boughtRound=s.round;assert(!E.useCard(s,1));assert(!E.useCard(s,5));E.complete(s,()=>.5);assert.equal(s.usedSpecial.length,0);assert.equal(s.boost,0);
for(const id of [104,105,109]){s=ready();s.towers=[{id:1,type:id,pos:44,priority:'first'}];s.roads[44]=false;const path=[40,41,42,43,44,45,46,47,48,49];let b={r:{count:3},paths:[path],enemies:[0,1,2].map((x)=>({id:x+1,path,travel:3.8+x*.1,hp:100,maxHp:100,speed:0})),shots:[],cooldowns:new Map([[1,0]]),spawned:3,killed:0,escaped:0,time:0,nextSpawn:0,done:false};E.tick(s,b,.025);assert.equal(b.enemies.filter(e=>e.hp<100).length,E.type(id).targets);}
console.log('PASS: 62 types, 29 retained hand-activated special effects, target validation, repeat prevention, shop uniqueness, attack-only permanent boost, multi-target combat.');
assert.equal(E.ROUNDS.length,50);assert(E.ROUNDS.slice(0,30).every(r=>r.count===25));assert.deepEqual(E.ROUNDS.filter(r=>r.boss).map(r=>r.n),[5,10,15,20,25,30,35,40,45,50]);
for(const r of E.ROUNDS){const state=ready();state.round=r.n;state.towers=[];const battle=E.start(state);const seen=[];for(let i=0;i<10000&&!battle.done;i++){E.tick(state,battle,.05);seen.push(...battle.enemies);battle.enemies=[];}assert(battle.done);assert.equal(seen.length,r.count);assert.equal(new Set(seen.map(e=>e.id)).size,r.count);assert.equal(seen.filter(e=>e.boss).length,r.boss?1:0);if(r.boss){assert(seen[r.count-1].boss);assert.equal(seen[r.count-1].hp,r.bossHp);assert.equal(seen[r.count-1].speed,r.bossSpeed);}assert.deepEqual(seen.map(e=>[e.kind,e.hp,e.speed,e.boss]),r.wave.map(e=>[e.kind,e.hp,e.speed,e.boss]));}
console.log('PASS: all 50 rounds spawn their configured counts; boss waves end with 1 boss (isolated spawn test).');

// First road/automatic single exit and all attack types' entrance immunity.
let road=blank();assert(!E.editRoad(road,1).ok);assert(!E.editRoad(road,49).ok);assert(E.editRoad(road,40).ok);assert.equal(road.entry,40);for(let i=41;i<=49;i++)assert(E.editRoad(road,i).ok);assert.deepEqual(road.exits,[49]);assert(!E.editRoad(road,39).ok);assert(!road.roads[39]);assert(E.validate(road).ok);assert(E.editRoad(road,49).ok);assert.equal(road.exits.length,0);assert(E.editRoad(road,39).ok);assert(!E.validate(road).ok);assert(E.editRoad(road,38).ok);assert(E.validate(road).ok);assert(E.editRoad(road,40).ok);assert(!E.editRoad(road,11).ok);assert(E.editRoad(road,40).ok);assert(E.validate(road).ok);
for(const id of [1,101,104,105,109]){let state=ready();state.towers=[{id:1,type:id,pos:30,priority:'first'}];const path=[40,41,42,43,44,45,46,47,48,49];let b={r:{count:2},paths:[path],enemies:[{id:1,path,travel:.49,hp:100,maxHp:100,speed:0},{id:2,path,travel:.51,hp:100,maxHp:100,speed:0}],shots:[],cooldowns:new Map([[1,0]]),spawned:2,killed:0,escaped:0,time:0,nextSpawn:0,done:false};E.tick(state,b,.025);assert.equal(b.enemies[0].hp,100);if(id!==101)assert(b.enemies[1].hp<100);}
assert(!E.attackable({hp:10,travel:0}));assert(!E.attackable({hp:10,travel:.499}));assert(E.attackable({hp:10,travel:.5}));console.log('PASS: automatic entry and single exit, road re-edit, entrance immunity including splash and chain.');

// Four retained shop effects, including unsuitable choices and an exhausted category.
for(const id of [219,220,221,222]){
 for(let seed=0;seed<50;seed++){
  let z=seed+1;const rng=()=>((z=(Math.imul(z,1664525)+1013904223)>>>0)/4294967296);
  const a=setup(id);E.refreshShop(a,rng);const old=[...a.shop],p=E.cardPlan(a,1);if(!p.ok){assert.equal(p.reason,'새 진열 후보 부족');continue;}
  const count=1,chosen=p.options.slice(0,count).map(x=>x.value),before=JSON.stringify(a);
  assert(!E.useCard(a,1,[9999],rng));assert.equal(JSON.stringify(a),before);
  assert(E.useCard(a,1,chosen,rng));assert.equal(a.shop.length,10);assert.equal(new Set(a.shop).size,10);
  assert.equal(a.mp,10-E.type(id).useMp+(id===222?2:1));assert.equal(a.gold,30-E.type(id).useGold);
  old.forEach((v,i)=>{if(!chosen.includes(v))assert.equal(a.shop[i],v);else{const t=E.type(a.shop[i]);assert(!old.includes(t.id));if(id===219)assert.equal(t.category,'economy');if(id===220)assert.equal(t.category,'attack');if(id===221)assert.equal(t.category,'special');if(id===222)assert(t.price<=3);}});
  assert.deepEqual(JSON.parse(JSON.stringify(a)).shop,a.shop);
 }
}
console.log('PASS: four retained shop effects, category and price filters, exact partial replacement, uniqueness, resource costs, exhausted pool and invalid choices.');

// v0.2.11: reduce v0.2.10 HP by exactly 30%, keep loss boundary.
assert.equal(E.LOSE,10);

{const state=ready();state.missed=9;E.complete(state);assert.equal(state.phase,'prep');assert.equal(state.round,2);state.missed=10;assert.equal(E.start(state),null);E.complete(state);assert.equal(state.phase,'lost');}
{const state=ready();state.towers=[];state.missed=9;const b=E.start(state);assert(b);b.spawned=1;b.nextSpawn=100;b.enemies=[{id:1,path:b.paths[0],travel:b.paths[0].length-1-.01,hp:10,maxHp:10,speed:1}];E.tick(state,b,.025);assert.equal(state.missed,10);assert.equal(state.phase,'lost');assert(b.done);}
console.log('PASS: HP for original 30 rounds; 9 leaks allowed, 10th leak immediately loses.');

// Boss escape is fatal at any leak count, including the final round.
const art=require('./enemy-art');
assert.equal(new Set(E.ROUNDS.filter(r=>r.boss).map(r=>r.bossKind)).size,7);
for(const r of E.ROUNDS.filter(r=>r.boss)){
 assert(art.names.includes(r.bossKind));assert(art.svg(r.bossKind).startsWith('<svg'));
 for(const missed of [0,8,9]){
  const state=ready();state.round=r.n;state.towers=[];state.missed=missed;
  const b=E.start(state);b.spawned=r.count;b.enemies=[{id:r.count,path:b.paths[0],travel:b.paths[0].length-1-.001,hp:r.bossHp,maxHp:r.bossHp,speed:r.bossSpeed,boss:true,kind:r.bossKind}];
  E.tick(state,b,.025);assert.equal(state.phase,'lost');assert(b.done);assert.equal(b.lossReason,'boss');assert.equal(b.escapedBoss,r.bossKind);assert.equal(state.missed,missed+1);assert.equal(state.round,r.n);assert.equal(state.mp,0);
 }
 const state=ready();state.round=r.n;state.towers=[];const b=E.start(state);b.spawned=r.count;b.enemies=[{id:r.count,path:b.paths[0],travel:8,hp:0,maxHp:r.bossHp,speed:r.bossSpeed,boss:true,kind:r.bossKind}];E.tick(state,b,.025);assert.equal(state.phase,r.n===E.MAX_ROUND?'won':'prep');assert.equal(b.killed,1);
}
assert.equal(new Set(art.names.map(art.svg)).size,22);
console.log('PASS: every boss escape immediately loses at 0, 8, or 9 prior leaks; defeated bosses allow progression; final boss escape cannot win; 22 distinct sprite definitions.');

assert.equal(E.ENEMY_TYPES.length,22);assert.deepEqual(E.ENEMY_TYPES.filter(x=>!x.boss).map(x=>x.firstRound),Array.from({length:15},(_,i)=>i*2+1));
for(const r of E.ROUNDS.slice(0,30)){assert.equal(r.groups.reduce((sum,g)=>sum+g.count,0),25);assert.equal(r.groups.find(g=>g.kind===r.kind).count,r.n<=2?25:15);assert(r.wave.every(g=>E.enemyType(g.kind).firstRound<=r.n));}
const path=[40,41,42,43,44,45,46,47,48,49];const en=(kind,id,age=0,travel=2)=>({id,kind,path,travel,hp:100,maxHp:100,speed:0,age,skills:E.enemyType(kind).skills});
function testBattle(enemies,towerType=101){const state=ready();state.towers=[{id:1,type:towerType,pos:32,priority:'first'}];const b={r:{count:enemies.length},paths:[path],enemies,shots:[],cooldowns:new Map([[1,0]]),spawned:enemies.length,killed:0,escaped:0,time:0,nextSpawn:0,done:false};return [state,b];}
assert(E.attackable(en('카멜레온',1,3.2)));assert(!E.attackable(en('카멜레온',1,4.1)));assert(E.attackable(en('카멜레온',1,5)));assert(!E.attackable(en('도마뱀',1,4.5)));assert(E.attackable(en('생쥐',1,3.5)));
for(const id of [101,104,105,109]){let [state,b]=testBattle([en('카멜레온',1,4.2),en('생쥐',2,0,2)],id);E.tick(state,b,.025);assert.equal(b.enemies[0].hp,100);assert(b.enemies[1].hp<100);}
{const t={pos:32,priority:'boss'},fox=en('그림자 여우',1,0,3),mouse=en('생쥐',2,0,2);fox.boss=true;assert.equal(E.target(t,[fox,mouse]),mouse);assert.equal(E.target(t,[fox]),fox);}
{let [state,b]=testBattle([en('고슴도치',1)]);E.tick(state,b,.025);assert(Math.abs(b.enemies[0].hp-(100-3.3*.8))<1e-8);}
{let [state,b]=testBattle([en('너구리',1)]);state.towers=[];b.enemies[0].hp=50;E.tick(state,b,1);assert.equal(b.enemies[0].hp,51);}
{let e=en('다람쥐',1,2.5);e.speed=2;assert.equal(E.movingSpeed(e),3);e.age=3.1;assert.equal(E.movingSpeed(e),2);}
{let [state,b]=testBattle([en('스컹크',1,1),en('늑대',2,1)]);E.tick(state,b,.025);assert.equal(b.hitCount,undefined);assert(b.stuns.get(1).until>b.time);let until=b.stuns.get(1).until;for(let i=0;i<80;i++)E.tick(state,b,.025);assert.equal(b.stuns.get(1).until,until);assert(b.hitCount>0);}
console.log('PASS: mixed 25-enemy waves, 22 types, stealth against all attack styles, priority, armor, healing, dash, stun and immunity.');
// v0.3.1: verify each new effect, resources, exact selections and deck boundary.
for(const id of [4,6,7,9,11]){const a=setup(id),t=E.type(id);a.mp=2;assert.equal(t.price,t.reward);assert(E.useCard(a,1));assert.equal(a.gold,30+t.reward);assert.equal(a.mp,2);}
for(const id of [224,225])for(let seed=1;seed<=40;seed++){
 let z=seed;const rng=()=>((z=(Math.imul(z,1664525)+1013904223)>>>0)/4294967296);
 const a=setup(id);E.refreshShop(a,rng);const old=[...a.shop],p=E.cardPlan(a,1),t=E.type(id);if(!p.ok){assert.equal(p.reason,'새 진열 후보 부족');continue;}
 const choices=old.slice(0,id===224?1:3);const before=JSON.stringify(a);assert(!E.useCard(a,1,[9999],rng));assert.equal(JSON.stringify(a),before);assert(E.useCard(a,1,choices,rng));assert.equal(a.shop.length,10);assert.equal(new Set(a.shop).size,10);assert.equal(a.mp,10-t.useMp+2);assert.equal(a.gold,30-t.useGold);
 old.forEach((x,i)=>{if(!choices.includes(x))assert.equal(a.shop[i],x);else{const v=E.type(a.shop[i]);assert(!old.includes(v.id));if(id===224)assert(v.price>=7);if(id>=226)assert.equal(v.category,['economy','attack','special'][id-226]);}});
}
for(const [id,discardCount,drawCount] of [[229,1,3],[230,2,4],[232,1,3]]){
 const a=setup(id);a.deck=[4];const old=a.hand.length,t=E.type(id),p=E.cardPlan(a,1),selected=p.options.slice(0,discardCount).map(o=>o.value);if(id===232)assert.equal(selected[0],5);assert(E.useCard(a,1,selected,()=>.5));assert.equal(a.hand.length,old-1-discardCount+drawCount);assert.equal(a.gold,30-t.useGold);assert.equal(a.mp,10-t.useMp+1);assert(a.cycle>1);assert(a.hand.every(c=>!selected.includes(c.id)));assert.equal(new Set(a.hand.map(c=>c.id)).size,a.hand.length);assert.equal(new Set(a.deck).size,a.deck.length);
}
for(const id of [112,113,114,115,116]){const t=E.type(id);const a=ready();a.boost=2;assert(Math.abs(E.damage(a,{type:id})-t.damage*1.2)<1e-8);const [state,b]=testBattle([en('생쥐',1,0,2),en('생쥐',2,0,2.1),en('생쥐',3,0,2.2),en('생쥐',4,0,2.3)],id);E.tick(state,b,.025);assert.equal(b.enemies.filter(e=>e.hp<100).length,t.targets);}
console.log('PASS: 5 economy, 5 attack, retained special additions; selected shop replacements, discard/draw across cycle, new attack targets and boost.');

// v0.3.2: free refresh has no cost, one use, and no carryover.
for(let n=1;n<E.MAX_ROUND;n++){const state=ready();state.round=n;state.gold=19;E.complete(state,()=>.5);assert.equal(state.freeRefresh,n%5===0?1:0);const old=state.shop.slice();assert.equal(E.freeShopRefresh(state,()=>.2),n%5===0);assert.equal(state.gold,19);assert.equal(state.mp,2);assert.equal(state.shop.length,10);assert.equal(new Set(state.shop).size,10);if(n%5===0)assert.notDeepEqual(state.shop,old);else assert.deepEqual(state.shop,old);assert(!E.freeShopRefresh(state));const b=E.start(state);assert(b);assert.equal(state.freeRefresh,0);assert(!E.freeShopRefresh(state));}
{const state=ready();state.round=5;E.complete(state,()=>.5);assert.equal(state.freeRefresh,1);assert(E.start(state));assert.equal(state.freeRefresh,0);}
console.log('PASS: free shop refresh only after clearing every fifth round through R45, no cost, once only, no carryover.');

// v0.3.3: boss speed reduced from the previously rounded actual speed.
for(const r of E.ROUNDS){for(const e of r.wave){const def=E.enemyType(e.kind);const old=Math.round(1.05*def.speed*100)/100;assert(Math.abs(e.speed-old*(e.boss?.7:1))<1e-9);if(e.boss){assert.equal(e.speed,r.bossSpeed);assert(Math.abs(E.movingSpeed({...e,age:2.5})-old*.7*(e.skills.dash?1.5:1))<1e-9);}}}
console.log('PASS: all boss movement speeds reduced by 30%; normal speeds and dash multiplier unchanged.');

// v0.3.5: four support cards are activated per round; ice is an attack tower.
assert.equal(E.type(204).price,5);assert.equal(E.type(204).useMp,0);
for(const id of [234,236,237,238]){const a=setup(id),d=E.type(id);assert(d.passive);assert(E.cardPlan(a,1).ok);assert(E.useCard(a,1));assert.equal(a.mp,10-d.useMp);assert.equal(a.offField.find(t=>t.id===7).armedRound,a.round);assert(!E.useCard(a,1));const restored=JSON.parse(JSON.stringify(a));assert.equal(restored.offField.find(t=>t.id===7).armedRound,restored.round);assert(E.start(restored));E.complete(restored,()=>.5);assert.equal(restored.offField.find(t=>t.id===7).armedRound,undefined);}
{const a=setup(235);assert.equal(E.type(235).category,'attack');assert(!E.cardPlan(a,1).ok);a.boost=5;assert.equal(E.damage(a,{type:235}),1.6500000000000001);}

{
 const a=ready();const attack={id:1,type:101,pos:22},economy={id:2,type:1,pos:12},special={id:3,type:204,pos:32};
 a.towers=[attack,economy,special,{id:4,type:234,pos:8},{id:5,type:234,pos:9},{id:6,type:238,pos:20},{id:7,type:238,pos:2}];
 assert.equal(E.attackRate(a,attack),1);assert.equal(E.attackRange(a,attack),1);for(const t of a.towers.slice(3))t.armedRound=a.round;assert.equal(E.attackRate(a,attack),1.15);assert.equal(E.attackRate(a,economy),1);assert.equal(E.attackRate(a,special),1);
 assert.equal(E.attackRange(a,attack),2);assert.equal(E.attackRange(a,economy),3);assert.equal(E.attackRange(a,{type:101,pos:33}),1);
 const b={time:1,stuns:new Map([[4,{until:2}],[5,{until:2}],[6,{until:2}],[7,{until:2}]])};assert.equal(E.attackRate(a,attack,b),1);assert.equal(E.attackRange(a,attack,b),1);
}
{
 const [a,b]=testBattle([en('생쥐',1,0,8),en('생쥐',2,0,7),en('생쥐',3,0,.1),en('카멜레온',4,4.2,6)],235);a.towers[0].pos=0;a.towers.push({id:2,type:235,pos:1,priority:'first'});b.enemies[0].speed=1;b.enemies[1].speed=1;
 E.tick(a,b,.025);assert(b.enemies[0].slowed&&b.enemies[1].slowed);assert.equal(E.movingSpeed(b.enemies[0]),.8);assert.equal(b.enemies[0].hp,98.9);assert.equal(b.enemies[1].hp,98.9);assert.equal(b.enemies[2].hp,100);assert.equal(b.enemies[3].hp,100);
 for(let i=0;i<20;i++)E.tick(a,b,.025);assert.equal(b.enemies[0].hp,98.9);assert.equal(b.enemies[1].hp,98.9);
}
{
 const [a,b]=testBattle([en('생쥐',1)],236);a.gold=0;a.towers[0].armedRound=a.round;for(let i=0;i<250;i++)E.tick(a,b,.025,()=>0);assert.equal(a.gold,5);assert.equal(b.fortuneGold,5);
 const [c,d]=testBattle([en('생쥐',1)],236);c.gold=0;c.towers[0].armedRound=c.round;for(let i=0;i<250;i++)E.tick(c,d,.025,()=>.99);assert.equal(c.gold,0);
}
{
 const [a,b]=testBattle([en('너구리',1,0,2)],237);a.towers[0].pos=0;a.towers.push({id:2,type:237,pos:1,priority:'first'});b.enemies[0].speed=.2;b.enemies[0].hp=50;for(const t of a.towers)t.armedRound=a.round;
 for(let i=0;i<199;i++)E.tick(a,b,.025);assert(!b.frozen);const e=b.enemies[0],travel=e.travel,age=e.age,hp=e.hp;
 for(let i=0;i<40;i++){E.tick(a,b,.025);assert(b.frozen);assert.equal(e.travel,travel);assert.equal(e.age,age);assert.equal(e.hp,hp);}
 E.tick(a,b,.025);assert(!b.frozen);assert(e.travel>travel);assert(e.age>age);assert(e.hp>hp);
 for(let i=0;i<160;i++)E.tick(a,b,.025);assert(b.frozen);assert.equal(b.freezeUntil,11);
}
{const [a,b]=testBattle([en('생쥐',1)],236);a.gold=0;for(let i=0;i<250;i++)E.tick(a,b,.025,()=>0);assert.equal(a.gold,0);}
{const [a,b]=testBattle([en('너구리',1,0,2)],237);a.towers[0].pos=0;b.enemies[0].speed=.2;for(let i=0;i<240;i++){E.tick(a,b,.025);assert(!b.frozen);}}
console.log('PASS: four hand-activated support cards, cheese costs, JSON save roundtrip, next-battle expiry, unactivated effects disabled, non-stacking buffs, ice attack classification and scaling.');

// v0.3.6: all five buff cards work with zero resources and still obey use restrictions.
for(const id of [204,234,236,237,238]){
 const a=setup(id),d=E.type(id);a.mp=0;a.gold=0;assert.equal(d.useMp,0);assert.equal(d.useGold,0);
 a.towers.find(t=>t.id===7).boughtRound=a.round;assert(!E.cardPlan(a,1).ok);assert(!E.useCard(a,1));
 a.towers.find(t=>t.id===7).boughtRound=a.round-1;assert(E.cardPlan(a,1).ok);assert(E.useCard(a,1));
 assert.equal(a.mp,0);assert.equal(a.gold,0);assert(!a.hand.some(c=>c.id===1));
 if(id===204)assert.equal(a.boost,1);else assert.equal(a.offField.find(t=>t.id===7).armedRound,a.round);
 a.hand.push({id:99,towerId:7,type:id});assert(!E.useCard(a,99));
 E.complete(a,()=>.5);assert.equal(a.boost,id===204?1:0);assert.equal(a.offField.find(t=>t.id===7).armedRound,undefined);
}
assert.equal(E.type(235).category,'attack');assert.equal(E.type(235).useMp,null);
console.log('PASS: five buff cards free at zero gold and cheese; purchase-turn and per-tower restrictions, effect persistence/expiry preserved.');

// v0.3.7: exact attack scaling, cost and reward tuning.
const expectedDamage={101:3.3,102:3.3,103:15.4,104:4.4,105:6.6,106:13.2,107:4.4,108:2.2,109:5.5,110:8.8,111:5.5,112:4.4,113:4.4,114:3.3,115:3.3,116:6.6,235:1.1};
for(const [id,dmg] of Object.entries(expectedDamage)){const t=E.type(+id);assert.equal(t.damage,dmg);const a=ready();a.boost=2;assert(Math.abs(E.damage(a,{type:+id})-dmg*1.2)<1e-9);}
const costs={205:[3,0,0],207:[3,1,0],219:[3,0,0],220:[3,1,0],221:[3,0,0],224:[3,0,0],225:[3,0,0],230:[3,0,0],232:[3,0,0],236:[3,0,0],237:[7,0,0]};
for(const [id,expected] of Object.entries(costs)){const d=E.type(+id);assert.deepEqual([d.price,d.useMp,d.useGold],expected);}
for(const [r,amount] of [[0,3],[.999,12]]){const a=setup(207);assert(E.useCard(a,1,[],()=>r));assert.equal(a.gold,30+amount);}
{const [a,b]=testBattle([en('생쥐',1)],236);a.gold=0;a.towers[0].armedRound=a.round;for(let i=0;i<250;i++)E.tick(a,b,.025,()=>.15);assert.equal(a.gold,5);}
{const [a,b]=testBattle([en('생쥐',1)],236);a.gold=0;a.towers[0].armedRound=a.round;for(let i=0;i<250;i++)E.tick(a,b,.025,()=>.2);assert.equal(a.gold,0);}
console.log('PASS: all 17 attack damage +10%, retained special cost adjustments, increased gold rewards and fortune probability/cap.');

// v0.3.8: retired cards, retained damage, save migration.
const oldE=require('./v044-baseline.json'), combo=require('./combo-rebalance.json'), changes=require('./rebalance-v045.json');
const retired=[212,218,223,226,227,228,231,233];
for(const id of retired)assert.equal(E.type(id),undefined);
for(const d of oldE.TYPES){const expected={...d};if(d.category==='economy')expected.useMp=0;if(changes[d.id]){const [mp,gold,,,effect]=changes[d.id];Object.assign(expected,{useMp:mp,useGold:gold,effect});}assert.deepEqual(E.type(d.id),expected);}
for(const [i,r] of oldE.ROUNDS.entries()){const clone=JSON.parse(JSON.stringify(r)),scale=x=>Math.round(x*70)/100;clone.hp=scale(clone.hp);if(clone.bossHp!==null)clone.bossHp=scale(clone.bossHp);for(const e of [...clone.wave,...clone.groups]){e.hp=scale(e.hp);if(e.kind==='최종 강아지 왕')e.kind='치즈고양이';}if(clone.bossKind==='최종 강아지 왕')clone.bossKind='치즈고양이';assert.deepEqual(E.ROUNDS[i],clone);}
assert.deepEqual(E.ENEMY_TYPES,oldE.ENEMY_TYPES.map(e=>({...e,name:e.name==='최종 강아지 왕'?'치즈고양이':e.name})));
console.log('PASS: all 1670 enemy HP values exactly 70% of v0.4.4; unchanged spawn, speed, skills and all unaffected card fields.');
for(let i=0;i<100;i++){const a=ready();E.refreshShop(a);assert.equal(a.shop.length,10);assert(a.shop.every(id=>!retired.includes(id)));assert.equal(new Set(a.shop).size,10);}
{const a=setup(212);a.shop=[212,218,223,226,227,228,231,233,101,102];a.usedSpecial=[7,8];const before=a.gold;assert.deepEqual(E.migrateRetired(a,()=>.5),{removed:1,refund:4});assert.equal(a.gold,before+4);assert(!a.towers.some(t=>t.id===7));assert(!a.deck.includes(7));assert(!a.hand.some(c=>c.towerId===7));assert.deepEqual(a.usedSpecial,[8]);assert.equal(a.shop.length,10);assert.equal(new Set(a.shop).size,10);assert(a.shop.every(E.type));assert.deepEqual(E.migrateRetired(a),{removed:0,refund:0});assert(E.start(a));}
console.log('PASS: retired 8 types removed, 40 retained economy/special damage +20%, attack stats unchanged and monster HP scaled, old-save cleanup/refund and shop replacement.');

// v0.4.0: compare every unchanged field against the immediate predecessor.
// Expected rewards for all 22 original combo cards, updated for v0.4.5.
for(const [id,values] of Object.entries(changes))if(combo[id])combo[id]=values;
const discardCounts={202:2,209:1,214:2,215:1,229:1,230:2,232:1};
for(const [idStr,rule] of Object.entries(combo)){
 const id=+idStr,a=setup(id),d=E.type(id),[mpCost,goldCost,cheese,extraDraw]=rule;
 a.mp=mpCost;a.gold=goldCost;const p=E.cardPlan(a,1);assert(p.ok,`${id}: ${p.reason}`);
 const choices=p.options.slice(0,p.count).map(o=>o.value),before=JSON.stringify(a);
 if(p.count){assert(!E.useCard(a,1,[99999],()=>.5));assert.equal(JSON.stringify(a),before);}
 assert(E.useCard(a,1,choices,()=>.5),`play ${id}`);
 assert.equal(a.mp,cheese,`cheese ${id}`);
 assert.equal(a.gold,({203:3,207:8,209:4,214:3})[id]||0,`treats ${id}`);
 assert.equal(a.hand.length,4-(discardCounts[id]||0)+extraDraw+([201,216].includes(id)?1:0),`hand count ${id}`);
 assert(a.usedSpecial.includes(7));assert.equal(new Set(a.deck).size,a.deck.length);
 a.hand.push({id:999,towerId:7,type:id});const once=JSON.stringify(a);assert(!E.useCard(a,999));assert.equal(JSON.stringify(a),once);
 if(mpCost){const z=setup(id);z.mp=mpCost-1;const before=JSON.stringify(z);assert(!E.cardPlan(z,1).ok);assert(!E.useCard(z,1,choices));assert.equal(JSON.stringify(z),before);}
}
// Full remaining deck search: beyond first three, never self, never used or bought specials.
{const a=setup(201);a.towers.push({id:9,type:204,pos:2},{id:10,type:206,pos:3,boughtRound:a.round},{id:11,type:208,pos:4});a.usedSpecial=[9];a.deck=[4,5,6,9,10,7,11];const p=E.cardPlan(a,1);assert.deepEqual(p.options.map(o=>o.value),[0,1,2,6]);assert(E.useCard(a,1,[6]));assert.equal(a.hand.at(-1).towerId,11);assert.deepEqual(a.deck,[4,5,6,9,10,7]);}
{const a=setup(201);a.deck=[7];const before=JSON.stringify(a);assert(!E.cardPlan(a,1).ok);assert(!E.useCard(a,1,[0]));assert.equal(JSON.stringify(a),before);}
{const a=setup(216);a.towers.push({id:9,type:204,pos:2},{id:10,type:206,pos:3,boughtRound:a.round});a.usedSpecial=[9];a.deck=[9,10,7];assert(!E.cardPlan(a,1).ok);a.deck.push(8);assert.deepEqual(E.cardPlan(a,1).options.map(o=>o.value),['attack']);assert(E.useCard(a,1,['attack']));assert(a.hand.some(c=>c.towerId===8));}
// Repeated card copies in a single prep cannot bypass the once-per-tower limit.
{const a=setup(206);a.mp=0;a.deck=[7];assert(E.useCard(a,1));assert.equal(a.mp,2);const copy=a.hand.find(c=>c.towerId===7);assert(copy);assert(!E.useCard(a,copy.id));E.complete(a,()=>.5);assert.equal(a.mp,2);assert.equal(a.usedSpecial.length,0);}
// A real multi-card chain from zero cheese, no purchases needed.
{const a=setup(206);a.mp=0;a.gold=0;a.towers.push({id:9,type:201,pos:2},{id:10,type:220,pos:3},{id:11,type:204,pos:4});a.deck=[9,10,11,4,5];assert(E.useCard(a,1));const scout=a.hand.find(c=>c.type===201);assert(scout);const plan=E.cardPlan(a,scout.id);assert(E.useCard(a,scout.id,[plan.options.find(o=>o.label.includes('무기상')).value]));const dealer=a.hand.find(c=>c.type===220);assert(dealer);const shop=E.cardPlan(a,dealer.id);assert(E.useCard(a,dealer.id,[shop.options[0].value],()=>.5));const commander=a.hand.find(c=>c.type===204);assert(commander);assert(E.useCard(a,commander.id));assert.equal(a.mp,3);assert.equal(a.boost,1);assert.equal(a.usedSpecial.length,4);assert.equal(new Set(a.shop).size,10);}
console.log('PASS: all 22 combo effects, exact resource/draw rewards, invalid-target/cost rollback, full-deck search, excluded specials, repeated copies blocked, multi-card chain and updated reward and cost assertions.');

// v0.4.1: buff ownership survives removal from the map, reuse, and save/restore.
for(const id of E.BUFF_IDS){
 const a=setup(id);a.mp=0;a.gold=0;const pos=a.towers.find(t=>t.id===7).pos;
 assert(E.useCard(a,1));assert(!a.towers.some(t=>t.id===7));assert(E.empty(a,pos));assert.equal(a.offField.length,1);assert.equal(a.deck.filter(x=>x===7).length,1);assert.equal(a.deck.at(-1),7);assert.equal(a.offField[0].pos,pos);
 a.deck=[7];E.draw(a,1);assert(!E.cardPlan(a,a.hand.at(-1).id).ok);const restored=JSON.parse(JSON.stringify(a));E.migrateRetired(restored);assert.equal(restored.offField.length,1);assert(E.start(restored));E.complete(restored,()=>.999);restored.deck=[7];E.draw(restored,1);const card=restored.hand.at(-1);assert(E.cardPlan(restored,card.id).ok);assert(E.useCard(restored,card.id));assert.equal(restored.offField.length,1);assert(!restored.towers.some(t=>t.id===7));assert.equal(restored.deck.filter(x=>x===7).length,1);if(id===204)assert.equal(restored.boost,2);
}
// Actual off-field support effects, not a synthetic armed field tower.
{const a=setup(234);assert(E.useCard(a,1));const attack=a.towers.find(t=>t.id===8);assert.equal(E.attackRate(a,attack),1.15);assert.equal(E.attackRate(a,attack,{time:1,stuns:new Map([[7,{until:20}]])}),1.15);E.complete(a);assert.equal(E.attackRate(a,attack),1);}
{const a=setup(238);assert(E.useCard(a,1));assert.equal(E.attackRange(a,a.towers.find(t=>t.id===8)),2);assert.equal(E.attackRange(a,{type:101,pos:13}),1);assert(E.empty(a,0));E.complete(a);assert.equal(E.attackRange(a,a.towers.find(t=>t.id===8)),1);}
{const [a,b]=testBattle([en('생쥐',1)],101);a.gold=0;a.offField=[{id:2,type:236,pos:0,armedRound:a.round}];for(let i=0;i<300;i++)E.tick(a,b,.025,()=>0);assert.equal(a.gold,5);assert.equal(b.fortuneGold,5);assert.equal(a.towers.length,1);}
{const [a,b]=testBattle([en('너구리',1,0,2)],101);a.towers[0].pos=0;a.offField=[{id:2,type:237,pos:1,armedRound:a.round}];for(let i=0;i<200;i++)E.tick(a,b,.025);assert(b.frozen);assert.equal(b.freezeUntil,6);}
{const a=setup(234);delete a.offField;a.towers.find(t=>t.id===7).armedRound=a.round;a.usedSpecial=[7];E.migrateRetired(a);assert.equal(a.offField.length,1);assert(!a.towers.some(t=>t.id===7));assert.equal(E.attackRate(a,a.towers.find(t=>t.id===8)),1.15);}
// New exchanges: consume only the activating card and selected hand copies, retain all owned towers.
for(const [id,chosen,wanted] of [[239,[6],['economy','economy']],[240,[6],['attack','attack']],[241,[2],['attack','attack']],[242,[5],['economy','economy']],[243,[6,2],['economy','attack']]]){
 const a=setup(id);a.towers.push({id:9,type:206,pos:2},{id:10,type:102,pos:3},{id:11,type:103,pos:4});a.nextId=12;a.hand.push({id:6,towerId:9,type:206});a.nextCardId=7;a.deck=[4,10,5,11,6];a.mp=0;a.gold=0;const before=JSON.stringify(a),plan=E.cardPlan(a,1);assert(plan.ok);assert(E.validChoices(a,plan,chosen));assert(!E.useCard(a,1,[999]));assert.equal(JSON.stringify(a),before);if(id===243){assert(!E.useCard(a,1,[2,5]));assert.equal(JSON.stringify(a),before);}
 const returned=a.hand.filter(x=>chosen.includes(x.id)).map(x=>x.towerId);assert(E.useCard(a,1,chosen,()=>.5));assert.equal(a.towers.length,11);const extra=id===241?1:id===243?2:0;const target=a.hand.slice(6-1-chosen.length,6-1-chosen.length+2);assert.equal(a.hand.length,6-1-chosen.length+2+extra);assert.deepEqual(target.map(x=>E.type(x.type).category),wanted);assert(target.every(x=>!returned.includes(x.towerId)));assert(returned.every(x=>a.deck.includes(x)||a.hand.some(c=>c.towerId===x)));assert.equal(a.mp,({239:1,240:2,243:2})[id]||0);assert.equal(a.gold,id===241?5:0);assert.equal(new Set(a.deck).size,a.deck.length);a.hand.push({id:99,towerId:7,type:id});assert(!E.useCard(a,99));
}
{const a=setup(240);a.towers.push({id:9,type:206,pos:2});a.hand.push({id:6,towerId:9,type:206});a.deck=[4,5,6];const before=JSON.stringify(a);assert(!E.cardPlan(a,1).ok);assert(!E.useCard(a,1,[6]));assert.equal(JSON.stringify(a),before);}
console.log('PASS: off-field buff removal, deck ownership and reuse, legacy save migration, actual off-field support effects, all five category exchanges and atomic invalid-choice checks.');

// v0.4.3: 20 new mixed waves; exact legacy equivalence, density and end conditions.
const previousBosses=E.ROUNDS.slice(0,30).filter(r=>r.boss);
for(const r of E.ROUNDS.slice(30)){
 assert.equal(r.count,25+2*(r.n-30));assert.equal(r.interval,(72-2*(r.n-31))/100);assert.equal(r.wave.length,r.count);assert.equal(r.groups.reduce((sum,g)=>sum+g.count,0),r.count);
 assert.equal(new Set(r.wave.filter(e=>!e.boss).map(e=>e.kind)).size,15);
 assert.equal(r.hp,E.ROUNDS[29].hp);
 for(const e of r.wave.filter(e=>!e.boss)){assert(e.hp>0);}
 if(r.boss&&r.n!==50)assert.deepEqual(r.wave.at(-1),previousBosses.find(x=>x.bossKind===r.bossKind).wave.at(-1));
}
assert.equal(E.ROUNDS.reduce((a,r)=>a+r.count,0),1670);
{const a=ready();a.round=30;E.complete(a,()=>.5);assert.equal(a.phase,'prep');assert.equal(a.round,31);assert.equal(a.freeRefresh,1);assert.equal(a.mp,2);assert.equal(a.hand.length,5);const restored=JSON.parse(JSON.stringify(a));assert(E.freeShopRefresh(restored));assert(E.start(restored));}
{const a=ready();a.round=50;E.complete(a);assert.equal(a.phase,'won');}
console.log('PASS: 31–50 mixed wave composition, spawn scaling, original non-final boss stats, R30→31 save and refresh, R50 victory, 1670 total enemies.');

// v0.4.4: all skills on the final boss, with no other balance changes.
{
 const f=E.ROUNDS[49].wave.at(-1),original=E.ROUNDS[29].wave.at(-1);
 const skillKeys=new Set(E.ENEMY_TYPES.slice(0,21).flatMap(x=>Object.keys(x.skills)));
 assert.deepEqual(new Set(Object.keys(f.skills)),skillKeys);
 assert.deepEqual(f.skills,{armor:.3,regen:.01,stun:true,stealth:true,lowPriority:true,dash:true});
 assert.equal(f.hp,original.hp);assert.equal(f.speed,original.speed);assert.equal(f.kind,'치즈고양이');assert.equal(E.enemyType(f.kind).firstRound,50);
 assert.equal(E.ROUNDS[49].bossKind,f.kind);assert.equal(E.ROUNDS[49].groups.at(-1).kind,f.kind);
 const make=(age=0)=>({...en(f.kind,1,age),boss:true,speed:0,nextStun:Infinity});
 for(const id of [101,104,105,109]){const [s,b]=testBattle([make(4.2),en('생쥐',2,0,2)],id);E.tick(s,b,.025);assert.equal(b.enemies[0].hp,100);assert(b.enemies[1].hp<100);}
 {const [s,b]=testBattle([make()]);E.tick(s,b,.025);assert(Math.abs(b.enemies[0].hp-(100-3.3*.7))<1e-8);}
 {const [s,b]=testBattle([make()]);s.towers=[];b.enemies[0].hp=50;E.tick(s,b,1);assert.equal(b.enemies[0].hp,51);}
 {const e=make(2.5);e.speed=f.speed;assert.equal(E.movingSpeed(e),f.speed*1.5);e.slowed=true;assert.equal(E.movingSpeed(e),f.speed*1.5*.8);e.age=3.1;assert.equal(E.movingSpeed(e),f.speed*.8);}
 {const e=make(1);delete e.nextStun;const [s,b]=testBattle([e]);E.tick(s,b,.025);assert(b.stuns.get(1).until>b.time);assert.equal(b.hitCount,undefined);}
 {const e=make();assert.equal(E.target({pos:32,priority:'boss'},[e,en('생쥐',2)]).kind,'생쥐');assert.equal(E.target({pos:32,priority:'boss'},[e]),e);}
}
console.log('PASS: R50 final boss has all six enemy skills, exact inherited HP/speed, stealth, armor, regeneration, dash, slow, stun and low-priority behavior.');

// All economy cards are free even at zero cheese; purchase cost unchanged.
for(const d of E.TYPES.filter(t=>t.category==='economy')){const a=setup(d.id);a.mp=0;a.gold=0;assert(E.cardPlan(a,1).ok);assert(E.useCard(a,1));assert.equal(a.mp,0);assert.equal(a.gold,d.reward);assert.equal(d.buyMp,1);assert(!E.useCard(a,1));}
// Appraiser now accepts any hand category; paid exchange still rejects insufficient treats atomically.
{const a=setup(215);a.mp=0;a.gold=0;assert(E.cardPlan(a,1).options.some(x=>x.value===5));assert(E.useCard(a,1,[5],()=>.5));assert.equal(a.mp,2);assert.equal(a.hand.length,5);}
{const a=setup(213);a.mp=0;a.gold=0;const before=JSON.stringify(a);assert(!E.useCard(a,1));assert.equal(JSON.stringify(a),before);a.gold=1;assert(E.useCard(a,1));assert.equal(a.gold,0);assert.equal(a.mp,3);}
console.log('PASS: 11 economy cards free to play, appraiser unrestricted category, exchange insufficient-resource rollback.');
