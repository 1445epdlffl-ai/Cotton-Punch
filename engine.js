/* 순수 게임 규칙: 브라우저 및 Node.js에서 공통 사용. */
(function(root){'use strict';
const SIZE=10,MAX_ROUND=50,LOSE=10,START_COUNT=6;
const economy=[1,2,3,5,8,10].map((n,i)=>({id:n,name:`${n}츄르 고양이`,category:'economy',price:n,buyMp:1,reward:n,useMp:0,useGold:0,damage:[1,1,1,2,3,4][i],rate:1,range:3,targets:1,style:'single',icon:'🪙',attack:'동전 던지기',effect:`츄르 ${n} 획득`}));
// New economy variants preserve purchase price = reward. The twin trades range for attack speed.
for(const [id,name,n,damage,rate,range,icon] of [[4,'4츄르 고양이',4,1.5,1,3,'🎀'],[6,'6츄르 고양이',6,2.5,1,3,'🧣'],[7,'7츄르 고양이',7,2.5,1,3,'🎩'],[9,'9츄르 고양이',9,3.5,1,3,'💎'],[11,'5츄르 쌍둥이 고양이',5,1,2,2,'🐟']]) economy.push({id,name,category:'economy',price:n,buyMp:1,reward:n,useMp:0,useGold:0,damage,rate,range,targets:1,style:'single',icon,attack:id===11?'빠른 간식 투척':'동전 던지기',effect:`츄르 ${n} 획득`});
const attackRows=[
[101,'할퀴기',2,3,1,1,1,'single','🐾','발톱 할퀴기'],[102,'닌자',3,3,2,2,1,'single','🥷','빠른 표창'],[103,'저격',5,14,.5,6,1,'single','🎯','정밀 원거리 공격'],[104,'번개',7,4,1,3,3,'chain','⚡','최대 3마리 연쇄 (연결 2칸)'],[105,'로봇',9,6,1.25,4,2,'multi','🤖','2마리 동시 공격'],[106,'대장',10,12,1.25,4,1,'single','👑','강력한 단일 공격'],[107,'궁수',4,4,1,4,1,'single','🏹','활 발사'],[108,'복서',3,2,2.5,1,1,'single','🥊','빠른 잽'],[109,'폭탄',6,5,.75,3,3,'splash','💣','폭발 반경 1.25칸 최대 3마리'],[110,'기사',5,8,.75,1.5,1,'single','🛡️','묵직한 검 공격'],[111,'생선 투척',4,5,.8,3,1,'single','🐟','생선 투척'],
[112,'창병',3,4,1,2,1,'single','🔱','긴 창 찌르기'],[113,'투석병',4,4,1,4,1,'single','🪨','새총 돌멩이'],[114,'산탄',5,3,.8,2,3,'multi','💥','최대 3마리 동시 공격'],[115,'부메랑',6,3,1,3,2,'chain','🪃','최대 2마리 연쇄 (연결 2칸)'],[116,'대포',8,6,.5,4,4,'splash','💣','폭발 반경 1.25칸 최대 4마리']];
const attacks=attackRows.map(([id,name,price,damage,rate,range,targets,style,icon,attack])=>({id,name:name+' 고양이',category:'attack',price,buyMp:1,damage,rate,range,targets,style,icon,attack,effect:'카드 사용 효과 없음',useMp:null,useGold:0}));
const specialRows=[
[201,'정찰병',4,0,0,1,1.25,4,'🔭','작은 돌멩이','남은 덱 전체에서 카드 1장 선택 획득 + 치즈 1'],
[202,'카드술사',3,0,0,1,1,3,'🃏','카드 투척','손패 2장 덱에 반환 후 3장 드로우 + 치즈 1'],
[203,'연금술사',5,0,0,1.5,.75,3,'⚗️','약병 투척','치즈 1 및 츄르 3 획득 + 1장 드로우'],
[204,'지휘관',5,0,0,2,1,3,'🎖️','지휘봉 공격','공격 타워만 영구 공격력 +10% (합연산)'],
[205,'상인',3,0,0,1,.75,2.5,'🛒','작은 물건 투척','상점 10종 전체 교체 후 치즈 2 획득 + 2장 드로우'],
[206,'마력',4,0,0,1.5,1,3,'🔮','마력 구슬','치즈 2 획득 + 1장 드로우'],
[207,'도박사',3,1,0,1,1.25,2.5,'🎲','주사위 투척','무작위 츄르 3~12 획득 + 1장 드로우'],
[208,'학자',4,0,0,1,.75,4,'📚','종이 날리기','카드 3장 추가 드로우'],
[209,'전략가',4,0,0,1.5,.75,3,'♟️','전략 말 투척','손패 공격 카드 1장 버리고 츄르 4 및 치즈 1 획득 + 1장 드로우'],
[210,'철거반',2,1,0,2,1,1,'🔨','망치 공격','선택한 타워 1개 철거'],
[211,'재활용',3,2,0,1.5,1,2,'♻️','고철 투척','타워 철거 후 구매 가격만큼 츄르 획득'],
[213,'마력 교환상',5,0,1,1,.8,3,'💎','마력 결정','츄르 1 소모, 치즈 3 획득 + 2장 드로우'],
[214,'수집가',3,0,0,1,.9,3,'🧺','수집품 투척','손패 2장 덱에 반환 후 3장 드로우 + 츄르 3 및 치즈 1'],
[215,'감정사',4,0,0,1,.8,3,'🔍','확대경 빛','손패 종류 무관 1장 덱에 반환 후 치즈 2 획득 + 2장 드로우'],
[216,'탐험가',4,0,0,1.5,1,3.5,'🧭','나침반 투척','남은 덱에서 선택 분류 카드 1장 획득 후 1장 추가 드로우'],
[217,'교환상',2,0,0,1,1,2.5,'🔄','교환 토큰','상점 카드 1종 교체 후 치즈 1 획득'],
[219,'간식상',3,0,0,1,.75,2.5,'🍪','과자 던지기','선택한 상점 1종을 미진열 재화 타워로 교체 + 치즈 1 및 2장 드로우'],
[220,'무기상',3,1,0,1,1,3,'🧰','작은 부품 투척','선택한 상점 1종을 미진열 공격 타워로 교체 + 치즈 1 및 1장 드로우'],
[221,'잡화상',3,0,0,1,.8,3,'🧳','단추 투척','선택한 상점 1종을 미진열 특수 타워로 교체 + 치즈 1 및 2장 드로우'],
[222,'할인상',3,0,0,1,.75,2,'🏷️','가격표 날리기','선택한 상점 1종을 미진열 3츄르 이하 타워로 교체 + 치즈 2 및 2장 드로우'],
[224,'고급상',3,0,0,1,.75,3,'💍','장식품 투척','선택한 상점 1종을 미진열 7츄르 이상 타워로 교체 + 치즈 2 및 1장 드로우'],
[225,'진열보조',3,0,0,1,1,2,'🧹','작은 빗자루','선택한 상점 3종을 미진열 타워로 교체 + 치즈 2 및 2장 드로우'],
[229,'우편배달부',4,0,0,1,1,3,'✉️','편지 투척','손패 1장 버리고 3장 드로우 + 치즈 1'],
[230,'편집자',3,0,0,1,.75,3,'✂️','종이 조각','손패 2장 버리고 4장 드로우 + 치즈 1'],
[232,'청소부',3,0,0,1,1,2,'🧽','스펀지 투척','손패 공격 카드 1장 버리고 3장 드로우 + 치즈 1'],
[239,'간식 교환사',4,0,0,1,1,3,'🍱','간식 투척','손패 특수 카드 1장 덱에 반환 후 남은 덱에서 재화 카드 2장 획득 + 치즈 1'],
[240,'무기 교환사',4,0,0,1,1,3,'🗡️','작은 검 투척','손패 특수 카드 1장 덱에 반환 후 남은 덱에서 공격 카드 2장 획득 + 치즈 2'],
[241,'군수 보급관',4,0,0,1,1,3,'📦','보급품 투척','손패 재화 카드 1장 덱에 반환 후 남은 덱에서 공격 카드 2장 획득 + 츄르 5 + 1장 드로우'],
[242,'간식 보급관',4,0,0,1,1,3,'🐟','간식 투척','손패 공격 카드 1장 덱에 반환 후 남은 덱에서 재화 카드 2장 획득'],
[243,'순환 설계사',5,0,0,1,1,3,'🔁','순환 토큰 투척','손패 특수 카드 1장과 재화 또는 공격 카드 1장 덱에 반환 후 남은 덱에서 재화 및 공격 카드 각 1장 획득 + 치즈 2 + 2장 드로우']];
const specials=specialRows.map(([id,name,price,useMp,useGold,damage,rate,range,icon,attack,effect])=>({id,name:name+' 고양이',category:'special',price,buyMp:1,useMp,useGold,damage,rate,range,icon,attack,effect,targets:1,style:'single'}));
// Four support cards require hand activation for the upcoming battle. Ice is an attack tower.
for(const [id,name,price,damage,rate,range,icon,attack,passive,passiveText] of [
 [234,'응원단장',5,1,1,3,'📣','응원봉 투척','haste','공격 타워 공격 속도 +15% · 전체 맵 · 중복 적용 없음'],
 [235,'얼음술사',7,1,1,15,'❄️','전역 얼음 구슬 · 적마다 한 번만 공격','slow','맵 전체 적을 타격하면 이동 속도 20% 감소 · 해당 전투 동안 유지 · 적당 1회(동일 타워 종류 전체 공유)'],
 [236,'행운상인',3,1,1,3,'🍀','행운 토큰 투척','fortune','아군 타격마다 20% 확률로 츄르 1개 획득 · 사용 카드당 라운드 최대 5개'],
 [237,'시간술사',7,1,.5,3,'⏳','시계 조각 투척','freeze','전투 시작 5초 후부터 5초마다 1초 동안 모든 적의 이동과 능력 시간 정지 · 중복 적용 없음'],
 [238,'망원경',6,1,.75,3,'🔭','작은 렌즈 투척','range','같은 행 또는 열에 위치한 공격 타워의 사거리 +1칸 · 중복 적용 없음']
]) {const ice=id===235; (ice?attacks:specials).push({id,name:name+' 고양이',category:ice?'attack':'special',price,buyMp:1,damage,rate,range,targets:1,style:'single',icon,attack,passive,passiveText,effect:ice?'카드 사용 효과 없음':`다음 전투 한정 · ${passiveText}`,useMp:ice?null:0,useGold:0});}
// v0.3.7: +10% base damage to every attack-category tower, including ice.
for(const t of attacks)t.damage=Math.round(t.damage*110)/100;
// v0.3.8: retained economy and special base damage +20%.
for(const t of [...economy,...specials])t.damage=Math.round(t.damage*120)/100;
const TYPES=[...economy,...attacks,...specials];
const type=id=>TYPES.find(t=>t.id===id);
const BUFF_IDS=[204,234,236,237,238];
const ownedCards=s=>[...s.towers,...(s.offField||[])];
const cardOwner=(s,id)=>s.towers.find(t=>t.id===id)||(s.offField||[]).find(t=>t.id===id);
function returnBuff(s,t){s.offField??=[];if(!s.offField.some(x=>x.id===t.id)){s.towers=s.towers.filter(x=>x.id!==t.id);s.offField.push(t);}s.hand=s.hand.filter(x=>x.towerId!==t.id);s.deck=s.deck.filter(x=>x!==t.id);s.deck.push(t.id);}
for(const id of BUFF_IDS){const t=type(id);t.effect+=' · 사용 후 필드에서 제거, 덱에 반환';}
const key=(x,y)=>y*SIZE+x;
const coords=i=>({x:i%SIZE,y:Math.floor(i/SIZE)});
function neighbors(i){const {x,y}=coords(i);return [[x+1,y],[x,y+1],[x-1,y],[x,y-1]].filter(([a,b])=>a>=0&&a<SIZE&&b>=0&&b<SIZE).map(([a,b])=>key(a,b));}
function shuffle(a,rng=Math.random){a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
const INITIAL_ROAD_COUNT=10;
// One random entrance, one random exit, and eight distinct interior road tiles.
function initial(rng=Math.random){
 const roads=Array(SIZE*SIZE).fill(false),entry=Math.floor(rng()*SIZE)*SIZE,exit=Math.floor(rng()*SIZE)*SIZE+SIZE-1;
 const interior=Array.from({length:SIZE*SIZE},(_,i)=>i).filter(i=>i%SIZE>0&&i%SIZE<SIZE-1);
 roads[entry]=roads[exit]=true;
 for(const i of shuffle(interior,rng).slice(0,INITIAL_ROAD_COUNT-2))roads[i]=true;
 return {version:2,setup:'road',boost:0,usedSpecial:[],round:1,gold:0,mp:0,missed:0,roads,lockedRoads:roads.flatMap((v,i)=>v?[i]:[]),entry,exits:[exit],towers:[],offField:[],nextId:1,nextCardId:1,deck:[],cycle:1,hand:[],shop:[],freeRefresh:0,phase:'prep'};
}
// Missing lock metadata denotes a legacy save; do not guess the original tiles.
function isLockedRoad(s,i){return Array.isArray(s.lockedRoads)&&s.lockedRoads.includes(i);}
function getPath(s,exit){if(!s.roads[s.entry]||!s.roads[exit])return null;const q=[s.entry],prev=new Map([[s.entry,-1]]);for(let j=0;j<q.length;j++){const i=q[j];if(i===exit){let out=[];for(let p=i;p!==-1;p=prev.get(p))out.push(p);return out.reverse();}for(const n of neighbors(i))if(s.roads[n]&&!prev.has(n)&&(!s.exits.includes(n)||n===exit)){prev.set(n,i);q.push(n);}}return null;}
function validate(s){if((s.lockedRoads||[]).some(i=>!s.roads[i]))return {ok:false,reason:'고정 도로는 제거할 수 없어요.'};if(!Number.isInteger(s.entry)||s.entry<0||s.entry>=100||s.entry%10!==0||!s.roads[s.entry])return {ok:false,reason:'1열에 입구 1개가 필요합니다.'};if(s.exits.length!==1)return {ok:false,reason:'10열에 출구 1개가 필요합니다.'};if(s.exits.some(i=>!Number.isInteger(i)||i<0||i>=100||i%10!==9||!s.roads[i])||s.roads.filter((r,i)=>r&&i%10===9).length!==1)return {ok:false,reason:'10열에는 출구 한 칸만 설치할 수 있습니다.'};if(s.towers.some(t=>s.roads[t.pos])||new Set(s.towers.map(t=>t.pos)).size!==s.towers.length)return {ok:false,reason:'타워와 도로가 겹쳐 있습니다.'};const paths=[...s.exits].sort((a,b)=>a-b).map(e=>getPath(s,e));if(paths.some(p=>!p))return {ok:false,reason:'입구에서 모든 출구까지 길을 연결하세요.'};return {ok:true,paths};}
// One road editing action: endpoints are assigned automatically.
function editRoad(s,i){
 const fail=reason=>({ok:false,reason});
 if(s.phase!=='prep'||s.setup==='place'||!Number.isInteger(i)||i<0||i>=100)return fail('현재 도로를 편집할 수 없어요.');
 if(isLockedRoad(s,i))return fail('고정 도로는 제거할 수 없어요.');
 if(s.towers.some(t=>t.pos===i))return fail('고양이가 있는 칸에는 도로를 설치할 수 없어요.');
 const col=i%SIZE;
 if(s.entry===null&&col===0){s.entry=i;s.roads[i]=true;return {ok:true,reason:'입구를 설치했어요. 입구 안의 적은 공격할 수 없어요.'};}
 if(s.roads[i]){s.roads[i]=false;if(i===s.entry)s.entry=null;if(s.exits.includes(i))s.exits=[];return {ok:true,reason:'도로를 제거했어요.'};}
 if(s.entry===null)return fail('첫 도로(입구)는 반드시 1열에 설치하세요.');
 if(col===SIZE-1){if(s.exits.length)return fail('출구는 하나만 설치할 수 있어요. 기존 출구를 먼저 제거하세요.');s.exits=[i];}
 s.roads[i]=true;return {ok:true,reason:col===SIZE-1?'출구를 설치했어요.':'도로를 설치했어요.'};
}
// Enemy starts at the entrance center; half a tile of movement leaves it.
const attackable=e=>e.hp>0&&e.travel>=.5&&!hidden(e);
function empty(s,pos){return Number.isInteger(pos)&&pos>=0&&pos<100&&!s.roads[pos]&&!s.towers.some(t=>t.pos===pos);}
function confirmRoad(s){if(s.phase!=='prep'||s.setup!=='road'||!validate(s).ok||s.roads.filter(Boolean).length>100-START_COUNT)return false;s.setup='place';return true;}
function placeStarter(s,pos,rng=Math.random){if(s.phase!=='prep'||s.setup!=='place'||s.towers.length>=START_COUNT||!empty(s,pos))return false;insertTower(s,{id:s.nextId++,type:1,pos,priority:'first'},rng);if(s.towers.length===START_COUNT)s.setup=null;return true;}
function baseMp(round){return round>=1&&round<MAX_ROUND?2:0;}
function draw(s,count,rng=Math.random){for(let i=0;i<count;i++){if(!ownedCards(s).length)break;if(!s.deck.length){s.deck=shuffle(ownedCards(s).map(t=>t.id),rng);s.cycle++;}const id=s.deck.shift(),tower=cardOwner(s,id);if(!tower){i--;continue;}s.hand.push({id:s.nextCardId++,towerId:tower.id,type:tower.type});}}
function insertTower(s,t,rng=Math.random){s.towers.push(t);s.deck.splice(Math.floor(rng()*(s.deck.length+1)),0,t.id);}
function buy(s,id,pos,rng=Math.random){const t=type(id);if(s.phase!=='prep'||!t||!s.shop.includes(id)||s.gold<t.price||s.mp<t.buyMp||!empty(s,pos))return false;s.gold-=t.price;s.mp-=t.buyMp;insertTower(s,{id:s.nextId++,type:id,pos,priority:'first',boughtRound:s.round},rng);return true;}
function damage(s,t){const d=type(t.type);return d.damage*(d.category==='attack'?1+(s.boost||0)/10:1);}
function supportActive(t,b){return !b||b.time+1e-9>=(b.stuns?.get(t.id)?.until??0);}
function supportArmed(s,t){return t.armedRound===s.round;}
function supportSources(s,b){return [...s.towers.filter(t=>supportActive(t,b)),...(s.offField||[])].filter(t=>type(t.type)?.category==='special'&&type(t.type)?.passive&&supportArmed(s,t));}
function attackRate(s,t,b=null,sources=supportSources(s,b)){const d=type(t.type);return d.rate*(d.category==='attack'&&sources.some(x=>type(x.type).passive==='haste')?1.15:1);}
function attackRange(s,t,b=null,sources=supportSources(s,b)){const d=type(t.type);const p=coords(t.pos);return d.range+(d.category==='attack'&&sources.some(x=>{const q=coords(x.pos);return type(x.type).passive==='range'&&(q.x===p.x||q.y===p.y);})?1:0);}
function refreshShop(s,rng=Math.random){s.shop=shuffle(TYPES.map(t=>t.id),rng).slice(0,10);}
// A free full refresh is earned after clearing a multiple of five; expires at battle start.
function freeShopRefresh(s,rng=Math.random){if(s.phase!=='prep'||s.setup||s.round<6||s.round>MAX_ROUND||(s.round-1)%5!==0||s.freeRefresh!==1||s.shop.length!==10)return false;refreshShop(s,rng);s.freeRefresh=0;return true;}
// Partial replacements never duplicate a listing or reintroduce an outgoing listing during this effect.
function shopCandidates(s,cardId){return TYPES.filter(t=>!s.shop.includes(t.id)&&(
 cardId===219?t.category==='economy':cardId===220?t.category==='attack':cardId===221?t.category==='special':cardId===222?t.price<=3:cardId===224?t.price>=7:true));}
function removeTower(s,id){s.towers=s.towers.filter(t=>t.id!==id);s.deck=s.deck.filter(x=>x!==id);s.hand=s.hand.filter(c=>c.towerId!==id);}
// Upgrade old preparation saves: refund retired towers at their last purchase price, clean their cards, and replace retired shop entries.
function migrateRetired(s,rng=Math.random){s.offField??=[];for(const t of [...s.towers])if(BUFF_IDS.includes(t.type)&&(t.armedRound===s.round||(s.usedSpecial||[]).includes(t.id)))returnBuff(s,t);const retired={212:4,218:5,223:4,226:4,227:5,228:5,231:4,233:4};let removed=0,refund=0;for(const t of [...s.towers])if(Object.hasOwn(retired,t.type)){refund+=retired[t.type];removeTower(s,t.id);s.usedSpecial=(s.usedSpecial||[]).filter(id=>id!==t.id);removed++;}s.gold+=refund;const valid=s.shop.filter(id=>type(id));if(valid.length!==s.shop.length){const pool=shuffle(TYPES.filter(t=>!valid.includes(t.id)).map(t=>t.id),rng);s.shop=s.shop.map(id=>type(id)?id:pool.shift());}return {removed,refund};}
function addFromDeck(s,index){const id=s.deck.splice(index,1)[0],t=cardOwner(s,id);if(t)s.hand.push({id:s.nextCardId++,towerId:id,type:t.type});}
const COMBO_REWARDS={201:[1,0],202:[1,3],203:[1,1],205:[2,2],206:[2,1],207:[0,1],208:[0,3],209:[1,1],213:[3,2],214:[1,3],215:[2,2],216:[0,1],217:[1,0],219:[1,2],220:[1,1],221:[1,2],222:[2,2],224:[2,1],225:[2,2],229:[1,3],230:[1,4],232:[1,3],239:[1,0],240:[2,0],241:[0,1],243:[2,2]};
// Deck search uses remaining cards only. Exclude used/bought specials and the activating tower.
function searchableDeck(s,c){return s.deck.map((id,index)=>({index,t:cardOwner(s,id)})).filter(({t})=>t&&t.id!==c.towerId&&(type(t.type).category!=='special'||(!s.usedSpecial.includes(t.id)&&t.boughtRound!==s.round)));}
const EXCHANGES={239:{from:'special',to:['economy','economy']},240:{from:'special',to:['attack','attack']},241:{from:'economy',to:['attack','attack']},242:{from:'attack',to:['economy','economy']},243:{from:'mixed',to:['economy','attack']}};
function exchangePicks(s,c,choices){const rule=EXCHANGES[c.type],selected=s.hand.filter(x=>choices.includes(x.id));if(!rule)return null;if(selected.length!==(rule.from==='mixed'?2:1)||selected.some(x=>x.id===c.id||x.towerId===c.towerId))return null;const cats=selected.map(x=>type(x.type).category);if(rule.from==='mixed'?!(cats.includes('special')&&cats.some(x=>x!=='special')):cats[0]!==rule.from)return null;const excluded=new Set(selected.map(x=>x.towerId)),pool=searchableDeck(s,c).filter(({t})=>!excluded.has(t.id)),picked=[];for(const k of rule.to){const x=pool.find(({t})=>type(t.type).category===k&&!picked.includes(t.id));if(!x)return null;picked.push(x.t.id);}return picked;}
function validChoices(s,p,choices){return p.ok&&choices.length===p.count&&new Set(choices).size===choices.length&&choices.every(x=>p.options.some(o=>o.value===x))&&(!EXCHANGES[p.d.id]||!!exchangePicks(s,p.c,choices));}
function cardPlan(s,id){const c=s.hand.find(c=>c.id===id),d=c&&type(c.type),tower=c&&cardOwner(s,c.towerId);const fail=reason=>({ok:false,reason});if(s.phase!=='prep'||!d||!tower)return fail('사용 불가');if(d.category==='attack')return fail('효과 없음');if(d.category==='special'&&(s.usedSpecial.includes(tower.id)||tower.boughtRound===s.round))return fail(tower.boughtRound===s.round?'다음 라운드부터':'이번 턴 사용 완료');if(s.mp<d.useMp)return fail('치즈 부족');if(s.gold<d.useGold)return fail('츄르 부족');const other=s.hand.filter(x=>x.id!==id),cards=other.map(x=>({value:x.id,label:`${type(x.type).name} · 카드 #${x.id}`}));let options=[],count=0;
 switch(d.id){case 201:options=searchableDeck(s,c).map(({index,t})=>({value:index,label:`${type(t.type).name} #${t.id}`}));count=1;break;
 case 202:options=cards;count=2;break;
 case 229:options=cards;count=1;break;
 case 230:options=cards;count=2;break;
 case 209:case 232:options=cards.filter(x=>type(other.find(c=>c.id===x.value).type).category==='attack');count=1;break;
 case 210:case 211:options=s.towers.map(t=>({value:t.id,label:`${type(t.type).name} #${t.id}`}));count=1;break;
 case 214:options=cards;count=2;break;
 case 239:case 240:case 241:case 242:case 243:{const rule=EXCHANGES[d.id];count=rule.from==='mixed'?2:1;const eligible=other.filter(x=>x.towerId!==c.towerId&&(rule.from==='mixed'||type(x.type).category===rule.from));const combos=count===1?eligible.map(x=>[x.id]):eligible.flatMap((x,i)=>eligible.slice(i+1).map(y=>[x.id,y.id]));const valid=combos.filter(x=>exchangePicks(s,c,x));if(!valid.length)return fail('교환 대상 또는 덱 카드 부족');const allowed=new Set(valid.flat());options=cards.filter(x=>allowed.has(x.value));break;}
 case 215:options=cards;count=1;break;
 case 216:options=[['economy','재화'],['attack','공격'],['special','특수']].filter(([k])=>searchableDeck(s,c).some(({t})=>type(t.type).category===k)).map(([value,label])=>({value,label}));count=1;break;
 case 217:case 219:case 220:case 221:case 222:case 224:case 225:{
 count=d.id===225?3:1;
 if(shopCandidates(s,d.id).length<count)return fail('새 진열 후보 부족');
 options=s.shop.map(value=>({value,label:`${type(value).name} · 츄르 ${type(value).price}`}));break;}
 }
 if(options.length<count)return fail('대상 부족');return {ok:true,c,d,options,count};}
function useCard(s,id,choices=[],rng=Math.random){const p=cardPlan(s,id);if(!validChoices(s,p,choices))return false;const {c,d}=p;const exchange=EXCHANGES[d.id]?exchangePicks(s,c,choices):null;s.mp-=d.useMp;s.gold-=d.useGold;s.hand=s.hand.filter(x=>x.id!==id);if(d.category==='economy'){s.gold+=d.reward;return true;}s.usedSpecial.push(c.towerId);if(BUFF_IDS.includes(d.id)){const t=cardOwner(s,c.towerId);if(d.id===204)s.boost++;else t.armedRound=s.round;returnBuff(s,t);return true;}
 const discard=()=>{const selected=s.hand.filter(x=>choices.includes(x.id));s.hand=s.hand.filter(x=>!choices.includes(x.id));return selected;};const back=()=>{for(const x of discard()){s.deck=s.deck.filter(y=>y!==x.towerId);s.deck.splice(Math.floor(rng()*(s.deck.length+1)),0,x.towerId);}};
 switch(d.id){case 201:addFromDeck(s,choices[0]);break;
 case 202:back();break;
 case 203:s.gold+=3;break;
 case 204:s.boost++;break;
 case 205:refreshShop(s,rng);break;
 case 206:break;
 case 207:s.gold+=3+Math.floor(rng()*10);break;
 case 208:break;
 case 209:discard();s.gold+=4;break;
 case 210:removeTower(s,choices[0]);break;
 case 211:s.gold+=type(s.towers.find(t=>t.id===choices[0]).type).price;removeTower(s,choices[0]);break;
 case 213:break;
 case 214:back();s.gold+=3;break;
 case 215:back();break;
 case 216:addFromDeck(s,searchableDeck(s,c).find(({t})=>type(t.type).category===choices[0]).index);break;
 case 217:case 219:case 220:case 221:case 222:case 224:case 225:{const pool=shuffle(shopCandidates(s,d.id),rng);choices.forEach((id,i)=>{s.shop[s.shop.indexOf(id)]=pool[i].id;});break;}
 case 229:case 230:case 232:discard();break;
 case 239:case 240:case 241:case 242:case 243:back();for(const id of exchange)addFromDeck(s,s.deck.indexOf(id));if(d.id===241)s.gold+=5;break;
 }
 // Reward only after all selections were validated and the card consumed.
 const [cheese,extraDraw]=COMBO_REWARDS[d.id]||[0,0];s.mp+=cheese;if(extraDraw)draw(s,extraDraw,rng);return true;}
/* 1~30 기존 웨이브, 31~50 혼합 웨이브. 수치는 테스트용. */
// v0.3.1: unchanged through round 5, progressively stronger after that; +50% at round 30.
const enemyRows=[
['생쥐',1,1,{},'기본'],['햄스터',.8,1.5,{},'빠른 이동'],['기니피그',1.8,.7,{},'높은 체력'],['카멜레온',.9,1,{stealth:true},'4초 노출 / 1초 은신'],['토끼',.7,1.8,{},'매우 빠른 이동'],['거북이',2.5,.5,{},'높은 체력'],['고슴도치',1.3,.9,{armor:.2},'피해 20% 감소'],['스컹크',1.2,.9,{stun:true},'주변 타워 1초 정지'],['여우',1,1.3,{lowPriority:true},'공격 후순위'],['너구리',1.5,1,{regen:.01},'초당 최대 체력 1% 회복'],['강아지',2,1.1,{},'높은 체력과 속도'],['다람쥐',.9,1.2,{dash:true},'3초마다 1초간 1.5배 가속'],['도마뱀',1.5,1.1,{stealth:true,lowPriority:true},'은신 및 공격 후순위'],['아르마딜로',3,.6,{armor:.3},'피해 30% 감소'],['늑대',2.2,1.3,{stun:true},'주변 타워 1초 정지']];
const bossRows=[['쥐 대왕',1,.8,{},'높은 체력'],['황금 토끼',1,1.5,{dash:true},'주기적 가속'],['거대 거북이',1,.5,{armor:.3},'피해 30% 감소'],['그림자 여우',1,1,{stealth:true,lowPriority:true},'은신 및 공격 후순위'],['스컹크 대장',1,.8,{stun:true},'주변 타워 1초 정지'],['강아지 왕',1,1,{armor:.2,regen:.01,stun:true},'피해 20% 감소 · 초당 체력 1% 회복 · 타워 정지']];
const ENEMY_TYPES=[...enemyRows,...bossRows].map(([name,hp,speed,skills,description],i)=>({name,hp,speed,skills,description,boss:i>=15,firstRound:i<15?i*2+1:(i-14)*5}));
// R50 has a separate identity; combine every existing enemy skill, using the strongest armor rather than stacking reductions.
const finalBossDef={name:'치즈고양이',hp:1,speed:1,skills:{armor:.3,regen:.01,stun:true,stealth:true,lowPriority:true,dash:true},description:'피해 30% 감소 · 초당 최대 체력 1% 회복 · 타워 정지 · 은신 · 공격 후순위 · 주기적 가속',boss:true,firstRound:50};
ENEMY_TYPES.push(finalBossDef);
const enemyType=name=>ENEMY_TYPES.find(x=>x.name===name);
const round1=x=>Math.round(x*10)/10;
const hpGrowth=n=>1+.5*(Math.max(0,n-5)/25)**2;
const ROUNDS=Array.from({length:30},(_,i)=>{const n=i+1,boss=n%5===0,k=Math.floor(i/2),d=ENEMY_TYPES[k],baseHp=round1(1.4*Math.round(3+n*.8+n*n*.045)*hpGrowth(n)),baseSpeed=1.05;
 const bossDef=boss?ENEMY_TYPES[15+n/5-1]:null,bossHp=boss?round1(1.4*Math.round(30+n*5+n*n*.7)*hpGrowth(n)):null;
 const normalCount=boss?24:25,mainCount=k===0?normalCount:15,oldCount=normalCount-mainCount;
 const old=ENEMY_TYPES.slice(Math.max(0,k-2),k),order=[];let previous=0;
 for(let j=0;j<normalCount;j++){const main=Math.floor((j+1)*mainCount/normalCount)>Math.floor(j*mainCount/normalCount);order.push(main?d:old[previous++%old.length]);}
 const make=(def,hp)=>({kind:def.name,hp:round1(hp),speed:def.boss?Math.round((round1(baseSpeed*def.speed*10)/10)*.7*10000)/10000:round1(baseSpeed*def.speed*10)/10,skills:def.skills,boss:def.boss,description:def.description});
 const wave=order.map(def=>make(def,baseHp*def.hp));if(boss)wave.push(make(bossDef,bossHp));
 const groups=[];for(const x of wave){const g=groups.find(y=>y.kind===x.kind);if(g)g.count++;else groups.push({...x,count:1});}groups.sort((a,b)=>Number(a.boss)-Number(b.boss)||b.count-a.count);
 return {n,kind:d.name,count:25,hp:baseHp,speed:baseSpeed,interval:boss?1:Math.max(.48,1.25-n*.017),boss,bossKind:bossDef?.name??null,bossHp,bossSpeed:boss?wave[24].speed:null,wave,groups};});
// v0.4.3: retain all first 30 wave definitions verbatim. Later waves increase density,
// not per-type HP/speed. All 15 normal types appear, in round-seeded shuffled blocks.
const lateBossKinds={35:'황금 토끼',40:'그림자 여우',45:'스컹크 대장',50:'강아지 왕'};
for(let n=31;n<=MAX_ROUND;n++){
 const count=25+2*(n-30),boss=n%5===0,normalCount=count-Number(boss),baseHp=ROUNDS[29].hp,baseSpeed=ROUNDS[29].speed;
 let seed=(Math.imul(n,2654435761)>>>0),order=[];
 const rng=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 while(order.length<normalCount){const batch=shuffle(ENEMY_TYPES.slice(0,15),rng);if(order.length&&batch[0]===order[order.length-1])[batch[0],batch[1]]=[batch[1],batch[0]];order.push(...batch);}
 order=order.slice(0,normalCount);
 const wave=order.map(def=>({kind:def.name,hp:round1(baseHp*def.hp),speed:round1(baseSpeed*def.speed*10)/10,skills:def.skills,boss:false,description:def.description}));
 // R35–45 repeat existing bosses. R50 inherits R30 HP/speed but gains every enemy skill.
 const baseBoss=boss?ROUNDS.slice(0,30).find(r=>r.bossKind===lateBossKinds[n]).wave.at(-1):null;
 const originalBoss=n===50?{...baseBoss,kind:finalBossDef.name,skills:finalBossDef.skills,description:finalBossDef.description}:baseBoss;
 if(boss)wave.push({...originalBoss});
 const groups=[];for(const x of wave){const g=groups.find(y=>y.kind===x.kind);if(g)g.count++;else groups.push({...x,count:1});}groups.sort((a,b)=>Number(a.boss)-Number(b.boss)||b.count-a.count);
 ROUNDS.push({n,kind:'혼합 몬스터',count,hp:baseHp,speed:baseSpeed,interval:(72-2*(n-31))/100,boss,bossKind:originalBoss?.kind??null,bossHp:originalBoss?.hp??null,bossSpeed:originalBoss?.speed??null,wave,groups});
}
// v0.4.5: reduce every configured HP by exactly 30%, including late waves and bosses.
const reducedHp=hp=>Math.round(hp*70)/100;
for(const r of ROUNDS){r.hp=reducedHp(r.hp);if(r.bossHp!==null)r.bossHp=reducedHp(r.bossHp);for(const e of r.wave)e.hp=reducedHp(e.hp);for(const g of r.groups)g.hp=reducedHp(g.hp);}
const hidden=e=>!!e.skills?.stealth&&((e.age||0)%5>=4);
const movingSpeed=e=>e.speed*(e.skills?.dash&&(e.age||0)%3>=2?1.5:1)*(e.slowed?.8:1);
function enemyEffects(s,b,dt){b.stuns??=new Map();for(const e of b.enemies){if(e.hp<=0)continue;e.age=(e.age||0)+dt;if(e.skills?.regen)e.hp=Math.min(e.maxHp,e.hp+e.maxHp*e.skills.regen*dt);if(!e.skills?.stun||e.travel<.5||e.age<(e.nextStun??1))continue;e.nextStun=e.age+5;const p=position(e);const eligible=s.towers.filter(t=>{const q=coords(t.pos);return Math.hypot(q.x+.5-p.x,q.y+.5-p.y)<=2&&b.time>=(b.stuns.get(t.id)?.immuneUntil??0);}).sort((a,c)=>{const dist=t=>{const q=coords(t.pos);return Math.hypot(q.x+.5-p.x,q.y+.5-p.y);};return dist(a)-dist(c)||a.id-c.id;});if(eligible.length){const t=eligible[0];b.stuns.set(t.id,{until:b.time+1,immuneUntil:b.time+5});}}}
function complete(s,rng=Math.random){for(const t of ownedCards(s))delete t.armedRound;if(s.missed>=LOSE){s.phase='lost';return;}if(s.round>=MAX_ROUND){s.phase='won';return;}s.mp=baseMp(s.round);s.hand=[];s.usedSpecial=[];draw(s,5,rng);if(!s.shop.length)refreshShop(s,rng);s.freeRefresh=s.round%5===0?1:0;s.round++;s.phase='prep';}
function position(e){const i=Math.min(Math.floor(e.travel),e.path.length-1),f=e.travel-i,a=coords(e.path[i]),b=coords(e.path[Math.min(i+1,e.path.length-1)]);return {x:a.x+.5+(b.x-a.x)*f,y:a.y+.5+(b.y-a.y)*f};}
function start(s){const v=validate(s);if(!v.ok||s.phase!=='prep'||s.setup||s.missed>=LOSE)return null;const r=ROUNDS[s.round-1];s.phase='battle';s.freeRefresh=0;s.mp=0;s.hand=[];return {r,paths:v.paths,enemies:[],shots:[],cooldowns:new Map(s.towers.map(t=>[t.id,0])),spawned:0,killed:0,escaped:0,time:0,nextSpawn:0,done:false,hitCount:0,stuns:new Map(),nextFreeze:5,freezeUntil:0,frozen:false,fortuneGold:0,fortuneByTower:new Map()};}
function target(t,targets){const p=coords(t.pos),dist=e=>{const q=position(e);return Math.hypot(q.x-p.x-.5,q.y-p.y-.5);},remain=e=>e.path.length-1-e.travel;
const scores={first:remain,last:e=>-remain(e),near:dist,far:e=>-dist(e),strong:e=>-e.hp,weak:e=>e.hp,boss:e=>e.boss?0:1};const score=scores[t.priority]||remain;return targets.slice().sort((a,b)=>Number(!!a.skills?.lowPriority)-Number(!!b.skills?.lowPriority)||score(a)-score(b)||remain(a)-remain(b)||a.id-b.id)[0];}
function tick(s,b,dt,rng=Math.random){if(b.done)return;b.time+=dt;while(b.spawned<b.r.count&&b.time+1e-9>=b.nextSpawn){const path=b.paths[(b.spawned+(s.round-1))%b.paths.length];const def=b.r.wave[b.spawned];b.enemies.push({id:b.spawned+1,path,travel:0,hp:def.hp,maxHp:def.hp,speed:def.speed,boss:def.boss,kind:def.kind,skills:def.skills,age:0});b.spawned++;b.nextSpawn+=b.r.interval;}
// Freeze pulses use simulation time, not frame rate. Enemy spawning continues.
b.nextFreeze??=5;b.freezeUntil??=0;b.stuns??=new Map();
while(b.time+1e-9>=b.nextFreeze){if(supportSources(s,b).some(t=>type(t.type)?.passive==='freeze'))b.freezeUntil=b.nextFreeze+1;b.nextFreeze+=5;}
b.frozen=b.time+1e-9<b.freezeUntil;
if(!b.frozen)enemyEffects(s,b,dt);
const sources=supportSources(s,b);
for(const t of s.towers){if(b.time<(b.stuns.get(t.id)?.until??0))continue;const d=type(t.type),range=attackRange(s,t,b,sources),rate=attackRate(s,t,b,sources);let cd=Math.max(0,(b.cooldowns.get(t.id)||0)-dt);if(cd<=1e-9){const p=coords(t.pos);const eligible=b.enemies.filter(e=>{const q=position(e);return attackable(e)&&(d.passive==='slow'?!e.slowed:Math.hypot(q.x-p.x-.5,q.y-p.y-.5)<=range+1e-9);});if(eligible.length){const e=target(t,eligible),hit=[e],dist=(a,b)=>{const x=position(a),y=position(b);return Math.hypot(x.x-y.x,x.y-y.y);};while(hit.length<d.targets){let pool=(d.style==='splash'?b.enemies:eligible).filter(x=>attackable(x)&&!hit.includes(x));if(d.style==='chain')pool=pool.filter(x=>dist(x,hit[hit.length-1])<=2);if(d.style==='splash')pool=pool.filter(x=>dist(x,e)<=1.25);if(!pool.length)break;hit.push(target(t,pool));}for(let j=0;j<hit.length;j++){const x=hit[j];x.hp-=damage(s,t)*(1-(x.skills?.armor||0));
if(d.passive==='slow')x.slowed=true;
for(const lucky of sources.filter(x=>type(x.type).passive==='fortune'&&((s.offField||[]).includes(x)||x.id===t.id))){b.fortuneByTower??=new Map();const earned=b.fortuneByTower.get(lucky.id)||0;if(earned<5&&rng()<.2){s.gold++;b.fortuneGold=(b.fortuneGold||0)+1;b.fortuneByTower.set(lucky.id,earned+1);}}
b.hitCount=(b.hitCount||0)+1;b.shots.push({from:d.style==='chain'&&j?position(hit[j-1]):{x:p.x+.5,y:p.y+.5},to:position(x),life:.16,category:d.category,style:d.style});}cd=1/rate;}}b.cooldowns.set(t.id,cd);}
let alive=[];for(let i=0;i<b.enemies.length;i++){const e=b.enemies[i];if(e.hp<=0){b.killed++;continue;}if(!b.frozen)e.travel+=movingSpeed(e)*dt;if(e.travel>=e.path.length-1){s.missed=Math.min(LOSE,s.missed+1);b.escaped++;if(e.boss){b.lossReason='boss';b.escapedBoss=e.kind;b.done=true;s.phase='lost';alive.push(...b.enemies.slice(i+1));break;}if(s.missed>=LOSE){b.lossReason='leaks';b.done=true;s.phase='lost';alive.push(...b.enemies.slice(i+1));break;}}else alive.push(e);}b.enemies=alive;b.shots=b.shots.filter(x=>(x.life-=dt)>0);if(b.done)return;if(s.missed>=LOSE){s.missed=LOSE;b.done=true;b.lossReason='leaks';s.phase='lost';}else if(b.spawned===b.r.count&&!b.enemies.length){b.done=true;complete(s,rng);}}
const api={SIZE,MAX_ROUND,LOSE,START_COUNT,INITIAL_ROAD_COUNT,TYPES,ROUNDS,ENEMY_TYPES,enemyType,hidden,movingSpeed,enemyEffects,type,key,coords,neighbors,shuffle,initial,isLockedRoad,getPath,validate,editRoad,attackable,empty,confirmRoad,placeStarter,baseMp,draw,insertTower,buy,useCard,cardPlan,validChoices,ownedCards,BUFF_IDS,damage,attackRate,attackRange,refreshShop,freeShopRefresh,removeTower,migrateRetired,complete,position,start,target,tick};if(typeof module!=='undefined')module.exports=api;else root.Engine=api;
})(typeof globalThis!=='undefined'?globalThis:this);
