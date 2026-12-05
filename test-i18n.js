'use strict';
const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path'),E=require('./engine');
const context=vm.createContext({});vm.runInContext(fs.readFileSync(path.join(__dirname,'i18n.js'),'utf8')+'\nthis.L=GameLang;',context);
const english=context.L.english;
for(const t of E.TYPES)for(const k of ['name','attack','effect','passiveText'])if(t[k])assert(!/[가-힣]/.test(english(t[k])),`${t.id} ${k}`);
for(const t of E.ENEMY_TYPES)for(const k of ['name','description'])assert(!/[가-힣]/.test(english(t[k])),`${t.name} ${k}`);
assert.equal(english('⚠ 보스 라운드 · 그림자 여우 · 출구 도달 시 즉시 패배'),'⚠ Boss round · Shadow Fox · Immediate defeat if it escapes');
assert.equal(english('지휘관 고양이 · 카드 #42'),'Commander Cat · Card #42');
assert.equal(english('5.0초 · 등장 5/25 · 시간 정지 · 행운 츄르 +2'),'5.0s · Spawned 5/25 · Time frozen · Lucky treats +2');
assert.equal(english('20라운드 · 놓친 적 1마리 · 그림자 여우 탈출로 즉시 패배'),'Round 20 · 1 escaped · Shadow Fox escaped: immediate defeat');
assert.equal(english('입구 0/1 · 출구 0/1 · 1열에 입구 1개가 필요합니다.'),'Entrance 0/1 · Exit 0/1 · One entrance in column 1 is required.');
console.log('PASS: all 62 tower and 22 enemy data translations; dynamic UI examples.');

assert.equal(english('무작위 도로 10칸이 배치됐어요. 도로를 추가하거나 제거해 입구와 출구를 연결하세요.'),'10 random road tiles are placed. Add or remove roads to connect the entrance and exit.');
assert.equal(english('시작 도로 10칸을 활용해 1열 입구와 10열 출구를 상하좌우로 연결하세요.'),'Use the 10 starting road tiles to connect the entrance in column 1 and exit in column 10 orthogonally.');
assert.equal(english('무작위 시작 도로를 클릭해 추가·제거할 수 있어요. 1열 입구와 10열 출구를 연결하세요. 출구는 1개만 가능해요.'),'Click to add or remove the random starting roads. Connect the entrance in column 1 and the exit in column 10. Only one exit is allowed.');
assert.equal(english('새 게임은 입구·출구를 포함한 무작위 도로 10칸에서 시작합니다. 도로를 편집해 두 지점을 연결하고 고양이 6마리가 들어갈 빈 땅을 남겨 주세요.'),'A new game starts with 10 random road tiles including the entrance and exit. Edit the road to connect both points and leave six empty tiles for your cats.');
assert.equal(english('새 게임: 입구 1칸, 출구 1칸, 내부 도로 8칸이 무작위로 배치됩니다. 모든 도로를 편집할 수 있습니다. 입구와 출구를 연결하고 도로 완성 버튼을 누른 뒤 무료 1츄르 고양이 6마리를 배치합니다.'),'New game: One entrance, one exit and eight interior road tiles are randomly placed. All roads can be edited. Connect the endpoints, click Finish road, then place six free 1-Treat Cats.');
console.log("PASS: new random road messages in English.");

assert.equal(english('50라운드를 클리어했어요!'),'All 50 rounds cleared!');
assert(!/[가-힣]/.test(english('1~30라운드는 기존과 동일하게 총 25마리. 31~50라운드는 일반 몬스터 15종이 매 라운드 섞여 등장하며 총 27~65마리로 증가하고 생성 간격은 0.72~0.34초로 줄어듭니다. 보스는 5라운드마다 마지막에 1마리 등장하며 놓치면 즉시 패배합니다. 모든 몬스터는 최단 경로로 이동합니다. 추가 라운드의 일반 체력은 30라운드 기준입니다. 50라운드 최종 강아지 왕은 기존 몬스터의 모든 특수 능력을 보유하며 나머지 보스의 능력치는 유지됩니다. 난이도는 테스트용입니다.')));
assert.equal(english('2~50라운드마다 2개 지급'),'2 per round (2–50)');
