/* UI-only Korean / English localization. Engine identifiers and save data stay unchanged. */
const GameLang=(()=>{
'use strict';
const KEY='nyang-defense-language';let lang='ko';try{if(localStorage.getItem(KEY)==='en')lang='en';}catch{}
const exact=new Map(), patterns=[];
// {{1}}, {{2}}, ... represent dynamic values. English may reorder them.
function add(ko,en){if(!ko.includes('{{')){exact.set(ko,en);return;}const parts=ko.split(/(\{\{\d+\}\})/),ids=[];const re=parts.map(p=>{const m=p.match(/^\{\{(\d+)\}\}$/);if(m){ids.push(Number(m[1]));return '(.+?)';}return p.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');}).join('');patterns.push({re:new RegExp('^'+re+'$'),ids,en});}
function pairs(data){for(const line of data.trim().split('\n')){const i=line.indexOf('|');if(i>0)add(line.slice(0,i),line.slice(i+1));}}
pairs(`
개인정보 설정|Privacy settings
선택적 게임 분석|Optional game analytics
게임 개선을 위해 Google Analytics로 라운드 결과, 카드 사용, 플레이 시간 등 선택적 통계를 수집할 수 있습니다. 허용하지 않아도 모든 게임 기능을 이용할 수 있습니다. 선택은 이 브라우저에 180일 저장되며 개인정보 설정에서 언제든 변경할 수 있습니다.|We use optional Google Analytics to improve the game by measuring round outcomes, card usage and play time. You can play every feature without accepting. Your choice is saved in this browser for 180 days and can be changed anytime in Privacy settings.
개인정보처리방침|Privacy Policy
분석 통계 허용|Analytics allowed
분석 통계 거부|Analytics declined
아직 선택하지 않음|No choice yet
로컬 미리보기에서는 선택과 관계없이 분석 데이터를 전송하지 않습니다.|Local previews never send analytics, regardless of your choice.
거부|Decline
허용|Allow
나중에 / 닫기|Later / Close
순환형 특수 카드 27종은 치즈 회복, 추가 드로우, 덱 탐색 및 상점 교체를 연계합니다. 덱 탐색은 남은 덱에서만 가능하며 사용한 특수 카드와 이번에 구매한 특수 카드는 탐색 대상에서 제외됩니다. 치즈 획득은 표시된 사용 비용을 먼저 지불한 후 적용됩니다. 신규 교환 카드 5종은 손패 카드를 반환하고 남은 덱에서 재화 또는 공격 카드를 획득합니다. 반환한 카드는 즉시 다시 획득하지 않으며 필요한 카드가 부족하면 사용할 수 없습니다.|27 combo specials link cheese recovery, extra draws, deck searches and shop changes. Searches only use the remaining deck and exclude specials already played or bought this preparation phase. Cheese rewards are granted after paying the displayed play cost. Five new exchange cards return hand cards and draw economy or attack cards from the remaining deck. Returned cards are excluded from immediate rewards; insufficient targets prevent play.
남은 덱 전체에서 카드 1장 선택 획득 + 치즈 1|Choose and draw 1 card from the entire remaining deck + gain 1 cheese.
손패 2장 덱에 반환 후 3장 드로우 + 치즈 1|Return 2 hand cards to the deck, draw 3 + gain 1 cheese.
치즈 1 및 츄르 3 획득 + 1장 드로우|Gain 1 cheese and 3 treats + draw 1 card.
상점 10종 전체 교체 후 치즈 2 획득 + 1장 드로우|Refresh all 10 shop listings, gain 2 cheese + draw 1 card.
치즈 2 획득 + 1장 드로우|Gain 2 cheese + draw 1 card.
무작위 츄르 3~12 획득 + 1장 드로우|Gain 3–12 random treats + draw 1 card.
카드 3장 추가 드로우|Draw 3 extra cards.
손패 공격 카드 1장 버리고 츄르 4 및 치즈 1 획득|Discard 1 attack card to gain 4 treats and 1 cheese.
츄르 3 소모, 치즈 2 획득 + 1장 드로우|Spend 3 treats to gain 2 cheese + draw 1 card.
손패 2장 덱에 반환 후 3장 드로우 + 츄르 3 및 치즈 1|Return 2 hand cards to the deck, draw 3 + gain 3 treats and 1 cheese.
손패 재화 카드 1장 버리고 치즈 2 획득 + 1장 드로우|Discard 1 economy card, gain 2 cheese + draw 1 card.
남은 덱에서 선택 분류 카드 1장 획득 후 1장 추가 드로우|Draw 1 card of a chosen category from the remaining deck, then draw 1 extra card.
상점 카드 1종 교체 후 치즈 1 획득|Replace 1 shop listing, then gain 1 cheese.
선택한 상점 1종을 미진열 재화 타워로 교체 + 치즈 1 및 1장 드로우|Replace 1 selected shop listing with an unlisted economy tower + gain 1 cheese and draw 1.
선택한 상점 1종을 미진열 공격 타워로 교체 + 치즈 1 및 1장 드로우|Replace 1 selected shop listing with an unlisted attack tower + gain 1 cheese and draw 1.
선택한 상점 1종을 미진열 특수 타워로 교체 + 치즈 1 및 1장 드로우|Replace 1 selected shop listing with an unlisted special tower + gain 1 cheese and draw 1.
선택한 상점 1종을 미진열 3츄르 이하 타워로 교체 + 치즈 1 및 1장 드로우|Replace 1 selected shop listing with an unlisted tower costing at most 3 treats + gain 1 cheese and draw 1.
선택한 상점 1종을 미진열 7츄르 이상 타워로 교체 + 치즈 2|Replace 1 selected shop listing with an unlisted tower costing at least 7 treats + gain 2 cheese.
선택한 상점 2종을 미진열 타워로 교체 + 치즈 2 및 1장 드로우|Replace 2 selected shop listings with unlisted towers + gain 2 cheese and draw 1.
손패 1장 버리고 2장 드로우 + 치즈 1|Discard 1 hand card, draw 2 + gain 1 cheese.
손패 2장 버리고 4장 드로우 + 치즈 1|Discard 2 hand cards, draw 4 + gain 1 cheese.
손패 공격 카드 1장 버리고 3장 드로우 + 치즈 1|Discard 1 attack card, draw 3 + gain 1 cheese.
언어 선택|Language
냥냥 디펜스|Nyang Nyang Defense
냥냥 디펜스 · v1.0.0|Nyang Nyang Defense · v1.0.0
♫ 배경음 켜짐|♫ Music on
♫ 배경음 꺼짐|♫ Music off
♪ 효과음 켜짐|♪ Sound on
♪ 효과음 꺼짐|♪ Sound off
배경음 미지원|Music unavailable
효과음 미지원|Sound unavailable
게임 방법|How to play
타워 도감|Tower guide
라운드 정보|Round info
새 게임|New game
저장된 게임이 있어요!|Saved game found!
저장된 준비 단계에서 이어서 진행할 수 있습니다.|Resume from your saved preparation phase.
이어하기|Continue
새로 시작|Start fresh
라운드|Round
누적 놓친 적|Total escaped
무작위 고정 도로 10칸이 배치됐어요. 추가 도로로 입구와 출구를 연결하세요.|10 fixed random road tiles are placed. Connect the entrance and exit with additional roads.
고양이 마을|Cat village
선택 / 이동|Select / move
도로 편집|Edit roads
취소|Cancel
빈 땅|Empty
도로|Road
고정 도로|Fixed road
고정 도로는 제거할 수 없어요.|Fixed roads cannot be removed.
이전 버전 저장은 도로 편집 규칙을 유지합니다. 새 게임부터 도로 10칸이 고정됩니다.|Legacy saves retain their road editing rules. Ten road tiles are fixed in new games.
입구|Entrance
출구|Exit
⏸ 일시정지|⏸ Pause
▶ 재개|▶ Resume
도로 완성 →|Finish road →
도로 다시 편집|Edit road again
이번 턴의 카드|Cards in hand
첫 라운드를 완료하면 카드 5장을 뽑습니다.|Clear round 1 to draw 5 cards.
선택한 타워|Selected tower
맵의 고양이를 선택하면 정보를 확인할 수 있어요.|Select a cat on the map to see its details.
게임 저장|Save game
보유 츄르|Treats
다음 라운드로 이월|Carries over
보유 치즈|Cheese
2~50라운드마다 2개 지급|2 per round (2–50)
고양이 상점|Cat shop
목록 고정|Fixed selection
무료 전체 교체 (1회)|Free full refresh (1)
첫 라운드 종료 후 개장합니다.|Opens after round 1.
새 게임 시작|Start a new game
닫기 ✕|Close ✕
Cotton Punch Studio · 재화 11종 · 공격 17종 · 특수 34종|Cotton Punch Studio · 11 economy · 17 attack · 34 special towers
초보자 라운드 안내|Beginner round guide
맵 편집 모드|Map editing mode
10×10 게임 지도. 각 타일을 클릭하여 편집합니다.|10×10 game map. Click a tile to edit it.
보유 자원|Resources
선두 우선|First
후미 우선|Last
근거리 우선|Nearest
원거리 우선|Farthest
체력 높은 적|Highest HP
체력 낮은 적|Lowest HP
보스 우선|Boss first
저장 완료|Saved
현재 준비 단계를 저장했어요.|Preparation phase saved.
저장 불가|Unable to save
브라우저에서 저장을 허용하지 않아요.|Your browser does not allow saving.
재화|Economy
공격|Attack
특수|Special
재화 타워|Economy tower
공격 타워|Attack tower
특수 타워|Special tower
츄르|Treats
치즈|Cheese
전투 옵션|Combat stats
공격력|Damage
공격 범위|Range
공격 속도|Attack rate
공격 대상|Targets
전체 맵|Whole map
칸| tiles
회/초|/s
마리| enemies
타격 효과 · 상시 적용|On-hit effect · always active
이번 전투 발동 예약 완료|Armed for this battle
미발동 · 손패에서 사용 필요|Inactive · play its card to arm
카드 사용 효과|Card effect
없음 · 전투 전용|None · combat only
사용 비용|Play cost
사용 불가|Cannot play
무료|Free
구매 비용|Buy cost
무료 교체 사용 완료|Free refresh used
배치 위치 선택|Choose a tile
츄르 부족|Not enough treats
치즈 부족|Not enough cheese
공간 부족|No space
구매|Buy
특수 카드 준비 단계 1회 · 버프 5종은 무료 사용 후 필드에서 제거하고 덱에 반환 · 공격 카드 사용 불가|Special cards: once per preparation. Five buff cards are free and return to the deck off-field. Attack cards cannot be played.
사용 가능한 카드가 없어요. 다음 라운드로 넘어갈 수 있습니다.|No cards in hand. You may start the next round.
사용|Play
공격 우선순위|Target priority
빈 타일을 클릭하면 무료로 이동합니다.|Click an empty tile to move for free.
카드 효과를 적용했어요!|Card effect applied!
카드를 사용할 수 없어요. 자원과 대상을 확인하세요.|Cannot play this card. Check resources and targets.
효과 적용|Apply effect
시간 정지|Time frozen
첫 전투 준비|Prepare your first battle
직접 만든 도로와 무료 고양이 6마리로 첫 전투를 시작해 보세요.|Build a road and place six free cats to begin your first battle.
카드 사용과 첫 구매|Play cards and buy your first tower
이번 턴의 카드에서 츄르를 획득한 뒤 아래 상점에서 고양이를 구매해 보세요. 구매에는 츄르와 치즈 1개가 필요해요.|Play cards to earn treats, then buy cats from the shop. Each purchase costs treats and 1 cheese.
덱 순환과 타워 역할|Deck cycles and tower roles
배치한 타워와 덱 전용 버프가 덱을 구성해요. 공격 타워는 전투에 강하고, 재화·특수 타워는 카드 효과를 제공해요.|Placed towers and off-field buffs form your deck. Attack towers fight, while economy and special towers provide card effects.
특수 카드와 장기 전략|Special cards and long-term strategy
특수 카드는 자원, 추가 드로우, 상점 교체 등에 활용할 수 있어요. 지휘관은 공격 타워만 영구 강화해요.|Special cards grant resources, extra draws, shop refreshes, and more. Commander permanently boosts attack towers only.
1단계 · 도로 만들기|Step 1 · Build a road
2단계 · 무료 고양이 배치|Step 2 · Place free cats
시작 도로 10칸을 활용해 1열 입구와 10열 출구를 상하좌우로 연결하세요.|Use the 10 starting road tiles to connect the entrance in column 1 and exit in column 10 orthogonally.
빈 땅을 클릭해 무료 1츄르 고양이 6마리를 배치하세요.|Click empty tiles to place six free 1-Treat Cats.
자물쇠가 표시된 도로는 고정됩니다. 추가 도로를 설치·제거하여 입구와 출구를 연결하세요.|Roads marked with a lock are fixed. Add or remove extra roads to connect the entrance and exit.
빈 땅을 클릭하면 고양이 한 마리가 배치됩니다. 도로에는 놓을 수 없어요.|Click an empty tile to place a cat. Cats cannot be placed on roads.
도로 편집 버튼으로 길을 설치·철거하고, 입구(왼쪽)와 출구(오른쪽)를 모두 연결하세요. 고양이는 선택 후 빈 땅을 클릭해 무료로 이동할 수 있어요.|Use Edit roads to add or remove tiles and connect the entrance (left) to the exit (right). Select a cat and click empty ground to move it for free.
첫 전투가 끝나면 배치된 타워의 카드 5장을 뽑아요.|After the first battle, draw 5 cards from your placed towers.
1츄르 카드는 치즈 없이 츄르 1개를 얻어요. 다른 재화 카드는 치즈 1개가 필요하며, 사용해도 타워는 사라지지 않아요.|A 1-Treat card grants 1 treat for free. Other economy cards cost 1 cheese. Playing a card does not remove its tower.
덱을 다 뽑으면 보유한 타워와 덱 전용 버프를 섞어 다시 뽑아요. 공격 카드는 패에 나와도 사용할 수 없어요.|When the deck runs out, shuffle all owned towers and off-field buffs into a new deck. Attack cards in hand cannot be played.
특수 카드는 개별 타워당 이번 준비 단계에 한 번만 사용 가능해요. 새로 산 특수 타워는 다음 라운드부터 사용할 수 있어요.|Each special tower's card can be played once per preparation phase. Newly bought specials can be played from the next round.
맵의 고양이를 선택하면 공격 범위와 능력치를 확인하고 공격 우선순위를 변경할 수 있어요.|Select a cat to inspect its stats and range or change its targeting priority.
구매 버튼을 누른 뒤 맵의 빈 타일을 선택하세요. 배치할 때 츄르와 치즈 1개가 차감돼요. 상점은 특수 카드 또는 5라운드 클리어 후 무료 교체로 변경할 수 있어요. 재화·공격·특수 분류나 가격대별 교체도 가능해요.|Click Buy, then choose an empty tile. Placing a tower costs treats and 1 cheese. Refresh the shop with special cards or a free refresh after every fifth round. Some cards refresh by category or price.
츄르는 다음 라운드로 이월되지만 남은 치즈는 사라져요. 2~50라운드 준비 시 치즈 2개를 새로 받아요. 준비 중 저장하거나 다음 라운드를 시작하세요.|Treats carry over, but unused cheese expires. Receive 2 cheese at the start of preparation for rounds 2–50. Save or start the next round when ready.
1. 도로를 직접 설치하세요|1. Build your road
2. 무료 고양이를 배치하세요|2. Place your free cats
새 게임은 입구·출구를 포함한 무작위 고정 도로 10칸에서 시작합니다. 추가 도로로 연결하고 고양이 6마리가 들어갈 빈 땅을 남겨 주세요.|A new game starts with 10 fixed random road tiles including the entrance and exit. Connect them with extra roads and leave six empty tiles for your cats.
무료 1츄르 고양이 6마리 중 남은 고양이를 빈 타일에 배치하세요. 츄르와 치즈는 소모되지 않습니다.|Place the remaining free 1-Treat Cats on empty tiles. No treats or cheese are spent.
빈 땅 6칸 이상 필요|At least 6 empty tiles required
연결 완료!|Connected!
전투 중!|Battle in progress!
도로 완성 필요|Finish the road first
고양이 6마리 배치 필요|Place all 6 cats first
경로 연결 완료|Path connected
경로 연결 필요|Connect the path
🎉 고양이 마을을 지켰어요!|🎉 Cat village defended!
다음에는 꼭 지켜요!|The village has fallen!
공|A
특|S
재|E
은신|Hidden
방어|Armor
회복|Regen
후순위|Low priority
❄ 시간 정지|❄ Time frozen
고양이는 빈 땅에만 놓을 수 있어요.|Cats can only be placed on empty tiles.
무료 고양이 6마리 배치 완료! 1라운드를 시작하세요.|All 6 free cats placed! Start round 1.
빈 타일을 선택하세요. 자원도 확인해 주세요.|Choose an empty tile and check your resources.
도로 위에는 타워를 놓을 수 없어요.|Towers cannot be placed on roads.
고양이를 이동했어요.|Cat moved.
타워를 선택한 뒤 빈 타일을 클릭해 이동하세요.|Select a tower, then click an empty tile to move it.
자물쇠 표시가 없는 도로만 설치·철거할 수 있어요.|Only unlocked road tiles can be added or removed.
상점 전체를 무료로 교체했어요!|Shop refreshed for free!
선택을 취소했어요.|Selection canceled.
공격 우선순위를 변경했어요.|Target priority changed.
도로 연결 완료! 빈 땅에 무료 고양이 6마리를 배치하세요.|Road connected! Place 6 free cats on empty tiles.
배치한 무료 고양이를 회수하고 도로를 다시 편집할까요?|Remove the free cats and edit the road again?
도로를 다시 편집하세요.|Edit the road again.
50라운드를 클리어했어요!|All 50 rounds cleared!
보유량 제한 없음 · 1×1|Unlimited copies · 1×1
라운드 정보 · 몬스터 22종|Round info · 22 enemy types
보스|Boss
첫 등장|First appearance
몬스터 도감|Enemy guide
라운드별 구성|Round composition
몬스터|Enemy
수량|Count
체력|HP
속도(칸/초)|Speed (tiles/s)
간격(초)|Interval (s)
현재 게임과 저장을 삭제하고 새로 시작할까요?|Delete your current game and save, and start over?
저장된 준비 단계에서 이어서 진행합니다.|Resuming from saved preparation phase.
기존 저장을 삭제하고 새 게임을 시작할까요?|Delete the existing save and start a new game?
1열에 입구 1개가 필요합니다.|One entrance in column 1 is required.
10열에 출구 1개가 필요합니다.|One exit in column 10 is required.
10열에는 출구 한 칸만 설치할 수 있습니다.|Column 10 can contain only one exit tile.
타워와 도로가 겹쳐 있습니다.|Towers and roads overlap.
입구에서 모든 출구까지 길을 연결하세요.|Connect the entrance to the exit.
현재 도로를 편집할 수 없어요.|Road editing is unavailable now.
고양이가 있는 칸에는 도로를 설치할 수 없어요.|You cannot build a road on a cat's tile.
입구를 설치했어요. 입구 안의 적은 공격할 수 없어요.|Entrance placed. Enemies on the entrance tile cannot be attacked.
도로를 제거했어요.|Road removed.
첫 도로(입구)는 반드시 1열에 설치하세요.|The first road (entrance) must be in column 1.
출구는 하나만 설치할 수 있어요. 기존 출구를 먼저 제거하세요.|Only one exit is allowed. Remove the existing exit first.
출구를 설치했어요.|Exit placed.
도로를 설치했어요.|Road placed.
효과 없음|No card effect
다음 라운드부터|Available next round
이번 턴 사용 완료|Already used this turn
새 진열 후보 부족|Not enough replacement options
대상 부족|Not enough targets
고양이 6마리로 마을을 지켜요! 도로를 직접 만들고 고양이를 배치해 자동 전투를 시작하세요.|Defend the village with six cats! Build your own road, place cats and start automatic battles.
새 게임: 입구 1칸, 출구 1칸, 내부 도로 8칸이 무작위로 배치되며 게임 종료까지 고정됩니다. 추가 도로로 입구와 출구를 연결하고 도로 완성 버튼을 누른 뒤 무료 1츄르 고양이 6마리를 배치합니다.|New game: One entrance, one exit and eight interior road tiles are randomly placed and locked until the game ends. Connect the endpoints with extra roads, click Finish road, then place six free 1-Treat Cats.
도로 편집: 자물쇠 표시가 없는 도로만 설치·철거할 수 있습니다. 새 게임의 입구와 출구는 고정됩니다. 입구 타일 안의 적은 공격할 수 없습니다. 이전 버전 저장은 기존 편집 규칙을 유지합니다.|Edit roads: Only unlocked road tiles can be added or removed. The entrance and exit are fixed in new games. Enemies on the entrance tile cannot be attacked. Legacy saves retain their original editing rules.
선택/이동: 고양이를 클릭하고 빈 타일을 클릭합니다. 공격 우선순위도 설정할 수 있어요.|Select/move: Click a cat, then an empty tile. You may also set its targeting priority.
라운드 종료: 카드 5장을 뽑고, 2~50라운드 준비 시 치즈 2개를 지급받습니다. 1츄르 카드는 무료로, 다른 재화 카드는 치즈 1개로 사용할 수 있어요.|End of round: Draw 5 cards and receive 2 cheese when preparing for rounds 2–50. 1-Treat cards are free; other economy cards cost 1 cheese.
상점: 츄르과 치즈 1개를 지불하고 빈 타일에 즉시 설치합니다. 츄르은 이월되지만 치즈는 사라집니다. 5라운드마다(5~45라운드) 클리어 직후 준비 단계에서 상점을 1회 무료 전체 교체할 수 있으며 다음 전투 시작 시 미사용 기회는 사라집니다.|Shop: Pay treats and 1 cheese to place a tower immediately. Treats carry over, but cheese expires. After clearing every fifth round (5–45), you may refresh the whole shop once for free before the next battle. Unused refreshes expire.
재화 11종, 공격 17종, 특수 34종이 있습니다. 사용형 특수 카드는 타워당 준비 단계 1회 사용 가능하며 구매한 준비 단계에서는 사용할 수 없습니다. 응원단장·행운상인·시간술사·망원경은 손패에서 사용한 직후 다음 전투에만 효과가 발동합니다. 얼음술사는 공격 타워로 항상 감속 공격을 하며 손패 사용 효과는 없습니다. 지휘관의 강화는 공격 타워에만 영구 합연산 적용됩니다. 지휘관과 응원단장·행운상인·시간술사·망원경은 츄르 및 치즈 사용 비용이 없습니다. 버프 5종은 사용하면 필드에서 사라지고 덱으로 돌아갑니다. 다시 뽑아 다음 준비 단계에 사용할 수 있습니다. 망원경은 최초 사용 위치를 기준으로 발동하고 행운상인은 아군 타격으로 발동합니다. 구매 비용과 개별 카드 사용 제한은 유지됩니다. 라운드 수치는 아직 테스트용입니다.|There are 11 economy, 17 attack and 34 special tower types. Each active special can be played once per preparation phase, starting the round after purchase. Cheerleader, Lucky Merchant, Chronomancer and Telescope only activate for the next battle after their cards are played. Ice Mage always slows enemies on hit and has no hand effect. Commander grants a permanent additive damage bonus to attack towers only. Commander and those four support cards have no treat or cheese play cost. The five buffs leave the field and return to the deck when played. Draw them again to reuse them in a later preparation phase. Telescope uses its original activation position; Lucky Merchant triggers on ally hits. Purchase costs and per-card play limits still apply. Round balance is provisional.
저장은 현재 브라우저에만 보관됩니다. 전투 중 새로고침하면 전투 시작 직전 준비 단계부터 다시 시작합니다.|Saves are stored in this browser only. Reloading during battle resumes from the preparation phase immediately before that battle.
1~30라운드는 기존과 동일하게 총 25마리. 31~50라운드는 일반 몬스터 15종이 매 라운드 섞여 등장하며 총 27~65마리로 증가하고 생성 간격은 0.72~0.34초로 줄어듭니다. 보스는 5라운드마다 마지막에 1마리 등장하며 놓치면 즉시 패배합니다. 모든 몬스터는 최단 경로로 이동합니다. 추가 라운드의 일반 체력은 30라운드 기준입니다. 50라운드 최종 강아지 왕은 기존 몬스터의 모든 특수 능력을 보유하며 나머지 보스의 능력치는 유지됩니다. 난이도는 테스트용입니다.|Rounds 1–30 retain 25 enemies per round. Rounds 31–50 mix all 15 normal types, increasing to 27–65 enemies and reducing spawn intervals from 0.72 to 0.34 seconds. Every fifth round ends with one boss; letting it escape causes immediate defeat. All enemies take the shortest path. Later normal HP uses round 30 values. The final Puppy King in round 50 has every existing enemy skill; other bosses retain their individual stats. Difficulty is provisional.
은신은 4초 노출 후 1초 숨김을 반복하며, 은신 중에는 연쇄·폭발 공격도 받지 않습니다. 공격 후순위는 일반 대상이 없을 때 공격받습니다. 타워 정지는 반경 2칸 내 1개 타워를 1초간 정지시키며 같은 타워에는 최소 5초 간격을 둡니다.|Stealth alternates 4 seconds visible and 1 second hidden. Hidden enemies are immune even to chain and splash attacks. Low-priority enemies are targeted only when no normal target is available. Stuns disable one tower within 2 tiles for 1 second, with at least 5 seconds between stuns on the same tower.
기본|Normal
빠른 이동|Fast movement
높은 체력|High HP
4초 노출 / 1초 은신|4s visible / 1s hidden
매우 빠른 이동|Very fast movement
피해 20% 감소|20% damage reduction
주변 타워 1초 정지|Stuns a nearby tower for 1s
공격 후순위|Low targeting priority
초당 최대 체력 1% 회복|Regenerates 1% max HP per second
높은 체력과 속도|High HP and speed
3초마다 1초간 1.5배 가속|1.5× speed for 1s every 3s
은신 및 공격 후순위|Stealth and low targeting priority
피해 30% 감소|30% damage reduction
주기적 가속|Periodic speed boost
피해 20% 감소 · 초당 체력 1% 회복 · 타워 정지|20% damage reduction · regenerates 1% max HP/s · stuns towers
피해 30% 감소 · 초당 최대 체력 1% 회복 · 타워 정지 · 은신 · 공격 후순위 · 주기적 가속|30% damage reduction · regenerates 1% max HP/s · stuns towers · stealth · low targeting priority · periodic speed boost
생쥐|Mouse
햄스터|Hamster
기니피그|Guinea Pig
카멜레온|Chameleon
토끼|Rabbit
거북이|Turtle
고슴도치|Hedgehog
스컹크|Skunk
여우|Fox
너구리|Raccoon Dog
강아지|Puppy
다람쥐|Squirrel
도마뱀|Lizard
아르마딜로|Armadillo
늑대|Wolf
쥐 대왕|Mouse King
황금 토끼|Golden Rabbit
거대 거북이|Giant Turtle
그림자 여우|Shadow Fox
스컹크 대장|Skunk Chief
강아지 왕|Puppy King
최종 강아지 왕|Final Puppy King
`);
pairs(`
{{1}}츄르 고양이|{{1}}-Treat Cat
5츄르 쌍둥이 고양이|5-Treat Twins
할퀴기 고양이|Scratch Cat
닌자 고양이|Ninja Cat
저격 고양이|Sniper Cat
번개 고양이|Lightning Cat
로봇 고양이|Robot Cat
대장 고양이|Captain Cat
궁수 고양이|Archer Cat
복서 고양이|Boxer Cat
폭탄 고양이|Bomber Cat
기사 고양이|Knight Cat
생선 투척 고양이|Fish Thrower Cat
창병 고양이|Spearman Cat
투석병 고양이|Slinger Cat
산탄 고양이|Scattershot Cat
부메랑 고양이|Boomerang Cat
대포 고양이|Cannon Cat
얼음술사 고양이|Ice Mage Cat
정찰병 고양이|Scout Cat
카드술사 고양이|Card Mage Cat
연금술사 고양이|Alchemist Cat
지휘관 고양이|Commander Cat
상인 고양이|Merchant Cat
마력 고양이|Mana Cat
도박사 고양이|Gambler Cat
학자 고양이|Scholar Cat
전략가 고양이|Tactician Cat
철거반 고양이|Demolition Cat
재활용 고양이|Recycler Cat
마력 교환상 고양이|Mana Trader Cat
수집가 고양이|Collector Cat
감정사 고양이|Appraiser Cat
탐험가 고양이|Explorer Cat
교환상 고양이|Exchange Cat
간식상 고양이|Treat Merchant Cat
무기상 고양이|Arms Dealer Cat
잡화상 고양이|Goods Merchant Cat
할인상 고양이|Discount Merchant Cat
고급상 고양이|Luxury Merchant Cat
진열보조 고양이|Shop Assistant Cat
우편배달부 고양이|Mail Carrier Cat
편집자 고양이|Editor Cat
청소부 고양이|Janitor Cat
응원단장 고양이|Cheerleader Cat
행운상인 고양이|Lucky Merchant Cat
시간술사 고양이|Chronomancer Cat
망원경 고양이|Telescope Cat
동전 던지기|Coin toss
빠른 간식 투척|Rapid treat toss
츄르 {{1}} 획득|Gain {{1}} treats
발톱 할퀴기|Claw swipe
빠른 표창|Rapid shuriken
정밀 원거리 공격|Precision long-range shot
최대 3마리 연쇄 (연결 2칸)|Chains to up to 3 enemies (2-tile link)
2마리 동시 공격|Hits 2 enemies at once
강력한 단일 공격|Powerful single-target attack
활 발사|Arrow shot
빠른 잽|Quick jabs
폭발 반경 1.25칸 최대 3마리|1.25-tile blast radius, up to 3 enemies
묵직한 검 공격|Heavy sword strike
생선 투척|Fish toss
긴 창 찌르기|Long spear thrust
새총 돌멩이|Slingshot stones
최대 3마리 동시 공격|Hits up to 3 enemies at once
최대 2마리 연쇄 (연결 2칸)|Chains to up to 2 enemies (2-tile link)
폭발 반경 1.25칸 최대 4마리|1.25-tile blast radius, up to 4 enemies
전역 얼음 구슬 · 적마다 한 번만 공격|Map-wide ice orb · hits each enemy only once
카드 사용 효과 없음|No card effect
작은 돌멩이|Small pebbles
덱의 다음 최대 3장 중 1장 선택 드로우|Choose and draw 1 of the next up to 3 cards in the deck.
카드 투척|Card toss
패 3장 반환 후 3장 드로우|Return 3 hand cards to the deck, then draw 3.
약병 투척|Potion toss
치즈 1 및 츄르 3 획득|Gain 1 cheese and 3 treats.
지휘봉 공격|Baton strike
공격 타워만 영구 공격력 +10% (합연산)|Attack towers gain permanent +10% base damage (additive).
작은 물건 투척|Small item toss
상점 10종 전체 교체|Refresh all 10 shop listings.
마력 구슬|Mana orb
치즈 2 획득|Gain 2 cheese.
주사위 투척|Dice toss
무작위 츄르 3~12 획득|Gain 3–12 random treats.
종이 날리기|Paper toss
카드 3장 추가 드로우|Draw 3 extra cards.
전략 말 투척|Game piece toss
패의 공격 카드 1장 버리고 츄르 4 획득|Discard 1 attack card to gain 4 treats.
망치 공격|Hammer strike
선택한 타워 1개 철거|Remove one selected tower.
고철 투척|Scrap toss
타워 철거 후 구매 가격만큼 츄르 획득|Remove a tower and gain treats equal to its purchase price.
마력 결정|Mana crystal
츄르 3 소모, 치즈 2 획득|Spend 3 treats to gain 2 cheese.
수집품 투척|Collectible toss
패 2장 반환 후 츄르 5 획득|Return 2 hand cards to the deck to gain 5 treats.
확대경 빛|Magnifying beam
패의 재화 카드 1장 버리고 치즈 1 획득|Discard 1 economy card to gain 1 cheese.
나침반 투척|Compass toss
남은 덱에서 선택 분류 카드 1장 드로우|Draw 1 card of a chosen category from the remaining deck.
교환 토큰|Trade token
상점 카드 1종 교체 (츄르 1 소모)|Replace 1 shop listing (costs 1 treat).
과자 던지기|Snack toss
상점에서 선택한 1종을 미진열 재화 타워로 무작위 교체|Replace a chosen shop listing with a random unlisted economy tower.
작은 부품 투척|Parts toss
상점에서 선택한 1종을 미진열 공격 타워로 무작위 교체|Replace a chosen shop listing with a random unlisted attack tower.
단추 투척|Button toss
상점에서 선택한 1종을 미진열 특수 타워로 무작위 교체|Replace a chosen shop listing with a random unlisted special tower.
가격표 날리기|Price tag toss
상점에서 선택한 1종을 미진열 가격 3츄르 이하 타워로 무작위 교체|Replace a chosen shop listing with a random unlisted tower costing 3 treats or less.
장식품 투척|Ornament toss
상점에서 선택한 1종을 미진열 7츄르 이상 타워로 교체|Replace a chosen shop listing with an unlisted tower costing at least 7 treats.
작은 빗자루|Small broom
상점에서 선택한 2종을 미진열 무작위 타워로 교체|Replace 2 chosen shop listings with random unlisted towers.
편지 투척|Letter toss
패 1장을 버리고 카드 2장 드로우|Discard 1 hand card, then draw 2.
종이 조각|Paper scraps
패 2장을 버리고 카드 4장 드로우|Discard 2 hand cards, then draw 4.
스펀지 투척|Sponge toss
패의 공격 카드 1장을 버리고 카드 3장 드로우|Discard 1 attack card, then draw 3.
응원봉 투척|Cheering stick toss
공격 타워 공격 속도 +15% · 전체 맵 · 중복 적용 없음|Attack towers gain +15% attack rate across the map. Does not stack.
행운 토큰 투척|Lucky token toss
아군 타격마다 20% 확률로 츄르 1개 획득 · 사용 카드당 라운드 최대 5개|Each allied hit has a 20% chance to grant 1 treat, up to 5 treats per played card per round.
시계 조각 투척|Clock shard toss
전투 시작 5초 후부터 5초마다 1초 동안 모든 적의 이동과 능력 시간 정지 · 중복 적용 없음|Starting 5s into battle, freeze all enemy movement and ability timers for 1s every 5s. Does not stack.
작은 렌즈 투척|Lens toss
같은 행 또는 열에 위치한 공격 타워의 사거리 +1칸 · 중복 적용 없음|Attack towers in the same row or column gain +1 tile range. Does not stack.
맵 전체 적을 타격하면 이동 속도 20% 감소 · 해당 전투 동안 유지 · 적당 1회(동일 타워 종류 전체 공유)|Hit enemies anywhere on the map to reduce movement speed by 20% for the battle. Once per enemy across all Ice Mages.
다음 전투 한정 · {{1}}|Next battle only · {{1}}
`);
// Longer, more specific patterns precede general dynamic labels.
pairs(`
{{1}}종 중 무작위 10종 · 특수 카드 또는 5라운드마다 무료 교체 가능|10 random types from {{1}} · refresh with special cards or for free every 5 rounds
{{1}}라운드 시작! 고양이들이 자동으로 공격합니다.|Round {{1}} started! Your cats attack automatically.
{{1}}라운드 완료! 카드 5장을 뽑고 기본 치즈를 지급했어요.|Round {{1}} cleared! Drew 5 cards and received base cheese.
{{1}}라운드 시작 →|Start round {{1}} →
{{1}}라운드 등장 몬스터|Round {{1}} enemies
총 {{1}}마리 · {{2}}초 간격|{{1}} enemies · {{2}}s spawn interval
체력 {{1}} · 속도 {{2}}칸/초|HP {{1}} · Speed {{2}} tiles/s
{{1}}라운드 보스|Round {{1}} boss
{{1}}라운드 첫 등장|First appears in round {{1}}
⚠ 보스 라운드 · {{1}} · 출구 도달 시 즉시 패배|⚠ Boss round · {{1}} · Immediate defeat if it escapes
{{1}}라운드 · 놓친 적 {{2}}마리 · {{3}} 탈출로 즉시 패배|Round {{1}} · {{2}} escaped · {{3}} escaped: immediate defeat
{{1}}라운드 · 놓친 적 {{2}}마리|Round {{1}} · {{2}} escaped
{{1}}이(가) 출구에 도달하여 즉시 패배했어요.|{{1}} reached the exit. Immediate defeat.
누적 {{1}}마리를 놓쳐 패배했어요.|Defeat: {{1}} enemies escaped in total.
이전 저장의 누적 유출이 {{1}}마리 이상이므로 새 패배 기준에 따라 종료되었어요.|Your old save already has at least {{1}} escapes, so the current defeat rule ends the game.
{{1}} 구매 및 배치 완료!|{{1}} purchased and placed!
{{1}} 선택 · 빈 타일을 클릭하면 이동합니다.|{{1}} selected · click an empty tile to move.
{{1}}을 설치할 빈 타일을 클릭하세요. 실제 배치 시 츄르과 치즈가 차감됩니다.|Click an empty tile to place {{1}}. Treats and cheese are spent when placed.
{{1}} · {{2}}라운드 전투 발동 예약 완료!|{{1}} armed for round {{2}}!
{{1}} · 대상 {{2}}개를 선택하세요.|{{1}} · Select {{2}} target(s).
{{1}}순환 · 남은 덱 {{2}}장|Cycle {{1}} · {{2}} cards left
기본 공격력 {{1}}|Base damage {{1}}
보유 {{1}}개|Owned: {{1}}
타워 #{{1}}|Tower #{{1}}
초보 안내 {{1}}/4|Beginner guide {{1}}/4
1라운드가 끝나면 {{1}}종 중 무작위 10종이 등장해요.|After round 1, 10 random tower types out of {{1}} appear in the shop.
고양이들은 자동으로 공격해요. 입구 안의 적은 공격할 수 없어요. 배속과 일시정지를 사용할 수 있어요. 누적 {{1}}마리 또는 보스 1마리를 놓치면 즉시 패배합니다.|Cats attack automatically. Enemies on the entrance tile are immune. Use speed controls and pause as needed. Letting {{1}} enemies or a single boss escape causes immediate defeat.
입구 {{1}}/1 · 출구 {{2}}/1 · {{3}}|Entrance {{1}}/1 · Exit {{2}}/1 · {{3}}
배치 {{1}}/6 · 남은 고양이 {{2}}마리|Placed {{1}}/6 · {{2}} cats remaining
무료 고양이 배치 {{1}}/6|Free cats placed {{1}}/6
도로 {{1}} · 타워 {{2}} · 빈 땅 {{3}}|Roads {{1}} · Towers {{2}} · Empty {{3}}
타워 도감 · {{1}}종|Tower guide · {{1}} types
50라운드를 완료하면 승리, 누적 {{1}}마리 또는 보스 1마리를 놓치면 즉시 패배합니다.|Clear all 50 rounds to win. Letting {{1}} enemies or one boss escape causes immediate defeat.
{{1}}초 · 등장 {{2}}/{{3}} · 시간 정지 · 행운 츄르 +{{4}}|{{1}}s · Spawned {{2}}/{{3}} · Time frozen · Lucky treats +{{4}}
{{1}}초 · 등장 {{2}}/{{3}} · 시간 정지|{{1}}s · Spawned {{2}}/{{3}} · Time frozen
{{1}}초 · 등장 {{2}}/{{3}} · 행운 츄르 +{{4}}|{{1}}s · Spawned {{2}}/{{3}} · Lucky treats +{{4}}
{{1}}초 · 등장 {{2}}/{{3}}|{{1}}s · Spawned {{2}}/{{3}}
{{1}} · 카드 #{{2}}|{{1}} · Card #{{2}}
{{1}} · 츄르 {{2}}|{{1}} · {{2}} treats
{{1}} #{{2}}|{{1}} #{{2}}
{{1}} ×{{2}}|{{1}} ×{{2}}
{{1}} · 보스|{{1}} · Boss
`);
// Translate composite hand notes without changing the engine's card IDs or labels.
pairs(`
첫 라운드를 완료하면 카드 5장을 뽑습니다.|Clear round 1 to draw 5 cards.
첫 전투가 끝나면 배치된 타워의 카드 5장을 뽑아요.|After the first battle, draw 5 cards from your placed towers.
모든 재화 카드는 치즈 없이 츄르를 얻어요. 사용해도 타워는 사라지지 않아요.|All economy cards grant treats without spending cheese. Playing a card does not remove its tower.
라운드 종료: 카드 5장을 뽑고, 2~50라운드 준비 시 치즈 2개를 지급받습니다. 모든 재화 카드는 무료로 사용할 수 있어요.|End of round: Draw 5 cards and receive 2 cheese when preparing for rounds 2–50. All economy cards are free to play.
{{1}}라운드 완료! 카드 5장을 뽑고 기본 치즈를 지급했어요.|Round {{1}} cleared! Drew 5 cards and received base cheese.
1~30라운드는 총 25마리. 31~50라운드는 일반 몬스터 15종이 섞여 등장하며 총 27~65마리로 증가하고 생성 간격은 0.72~0.34초로 줄어듭니다. 보스는 5라운드마다 마지막에 등장하며 놓치면 즉시 패배합니다. 모든 몬스터는 최단 경로로 이동하며 기존 체력의 70%를 보유합니다. 50라운드 흑막 치즈고양이는 모든 특수 능력을 보유합니다.|Rounds 1–30 have 25 enemies each. Rounds 31–50 mix all 15 normal types, increasing to 27–65 enemies with 0.72–0.34s spawn intervals. Every fifth round ends with a boss; letting it escape causes immediate defeat. All enemies take the shortest path and have 70% of their previous HP. The mastermind Cheese Cat in round 50 has all enemy skills.
치즈고양이|Cheese Cat
손패 공격 카드 1장 버리고 츄르 4 및 치즈 1 획득 + 1장 드로우|Discard 1 attack card, gain 4 treats and 1 cheese + draw 1 card.
선택한 상점 1종을 미진열 7츄르 이상 타워로 교체 + 치즈 2 및 1장 드로우|Replace 1 selected shop listing with an unlisted tower costing at least 7 treats + gain 2 cheese and draw 1.
손패 1장 버리고 3장 드로우 + 치즈 1|Discard 1 hand card, draw 3 + gain 1 cheese.
상점 10종 전체 교체 후 치즈 2 획득 + 2장 드로우|Refresh all 10 shop listings, gain 2 cheese + draw 2 cards.
손패 특수 카드 1장 덱에 반환 후 남은 덱에서 재화 카드 2장 획득 + 치즈 1|Return 1 special hand card to the deck, draw 2 economy cards from the remaining deck + gain 1 cheese.
선택한 상점 1종을 미진열 재화 타워로 교체 + 치즈 1 및 2장 드로우|Replace 1 selected shop listing with an unlisted economy tower + gain 1 cheese and draw 2.
선택한 상점 1종을 미진열 특수 타워로 교체 + 치즈 1 및 2장 드로우|Replace 1 selected shop listing with an unlisted special tower + gain 1 cheese and draw 2.
선택한 상점 1종을 미진열 3츄르 이하 타워로 교체 + 치즈 2 및 2장 드로우|Replace 1 selected shop listing with an unlisted tower costing at most 3 treats + gain 2 cheese and draw 2.
츄르 1 소모, 치즈 3 획득 + 2장 드로우|Spend 1 treat, gain 3 cheese + draw 2 cards.
손패 종류 무관 1장 덱에 반환 후 치즈 2 획득 + 2장 드로우|Return 1 hand card of any category to the deck, gain 2 cheese + draw 2 cards.
선택한 상점 3종을 미진열 타워로 교체 + 치즈 2 및 2장 드로우|Replace 3 selected shop listings with unlisted towers + gain 2 cheese and draw 2.
손패 특수 카드 1장 덱에 반환 후 남은 덱에서 공격 카드 2장 획득 + 치즈 2|Return 1 special hand card to the deck, draw 2 attack cards from the remaining deck + gain 2 cheese.
손패 재화 카드 1장 덱에 반환 후 남은 덱에서 공격 카드 2장 획득 + 츄르 5 + 1장 드로우|Return 1 economy hand card to the deck, draw 2 attack cards from the remaining deck + gain 5 treats and draw 1 extra card.
손패 특수 카드 1장과 재화 또는 공격 카드 1장 덱에 반환 후 남은 덱에서 재화 및 공격 카드 각 1장 획득 + 치즈 2 + 2장 드로우|Return 1 special and 1 economy or attack hand card; draw 1 economy and 1 attack card from the remaining deck + gain 2 cheese and draw 2 extra cards.
순환형 특수 카드 27종은 치즈 회복, 추가 드로우, 덱 탐색 및 상점 교체를 연계합니다. 덱 탐색은 남은 덱에서만 가능하며 사용한 특수 카드와 이번에 구매한 특수 카드는 탐색 대상에서 제외됩니다. 치즈 획득은 표시된 사용 비용을 먼저 지불한 후 적용됩니다. 교환 카드 5종은 손패 카드를 반환하고 남은 덱에서 재화 또는 공격 카드를 획득합니다. 지정 분류 획득 대상에서는 반환한 카드를 제외하며, 필요한 카드가 부족하면 사용할 수 없습니다. 무작위 추가 드로우에서는 반환한 카드가 다시 나올 수 있습니다.|27 combo specials link cheese recovery, extra draws, deck searches and shop changes. Searches only use the remaining deck and exclude specials already played or bought this preparation phase. Cheese rewards are granted after paying the displayed play cost. Five exchange cards return hand cards and draw economy or attack cards from the remaining deck. Targeted rewards exclude the returned cards; insufficient targets prevent play. Extra random draws may draw a returned card again.
`);
function english(value,depth=0){if(depth>8||!/[가-힣]/.test(value))return value;if(exact.has(value))return exact.get(value);const suffix=' · 사용 후 필드에서 제거, 덱에 반환';if(value.endsWith(suffix))return english(value.slice(0,-suffix.length),depth+1)+' · Leaves field and returns to deck after use';const sep=' · 발동 예약: ';if(value.includes(sep)){const [head,tail]=value.split(sep);return english(head,depth+1)+' · Armed: '+tail.split(', ').map(x=>english(x,depth+1)).join(', ');}
for(const {re,ids,en} of patterns){const m=re.exec(value);if(m){const vars={};ids.forEach((id,i)=>vars[id]=english(m[i+1],depth+1));return en.replace(/\{\{(\d+)\}\}/g,(_,id)=>vars[id]);}}
return value;}
function tr(value){if(lang!=='en'||typeof value!=='string')return value;const trimmed=value.trim();if(!trimmed)return value;return value.slice(0,value.indexOf(trimmed))+english(trimmed)+value.slice(value.indexOf(trimmed)+trimmed.length);}
pairs(`
간식 교환사 고양이|Treat Trader Cat
무기 교환사 고양이|Weapon Trader Cat
군수 보급관 고양이|Arms Quartermaster Cat
간식 보급관 고양이|Treat Quartermaster Cat
순환 설계사 고양이|Cycle Architect Cat
간식 투척|Treat toss
작은 검 투척|Small sword toss
보급품 투척|Supply toss
순환 토큰 투척|Cycle token toss
손패 특수 카드 1장 덱에 반환 후 남은 덱에서 재화 카드 2장 획득|Return 1 special hand card to the deck, then draw 2 economy cards from the remaining deck.
손패 특수 카드 1장 덱에 반환 후 남은 덱에서 공격 카드 2장 획득|Return 1 special hand card to the deck, then draw 2 attack cards from the remaining deck.
손패 재화 카드 1장 덱에 반환 후 남은 덱에서 공격 카드 2장 획득|Return 1 economy hand card to the deck, then draw 2 attack cards from the remaining deck.
손패 공격 카드 1장 덱에 반환 후 남은 덱에서 재화 카드 2장 획득|Return 1 attack hand card to the deck, then draw 2 economy cards from the remaining deck.
손패 특수 카드 1장과 재화 또는 공격 카드 1장 덱에 반환 후 남은 덱에서 재화 및 공격 카드 각 1장 획득 + 치즈 1|Return 1 special and 1 economy or attack hand card; draw 1 economy and 1 attack card from the remaining deck + gain 1 cheese.
교환 대상 또는 덱 카드 부족|Not enough exchange targets or deck cards
덱 전용 버프 {{1}}장|Off-field buff cards: {{1}}
덱 전용 카드 #{{1}}|Off-field card #{{1}}
덱 전용 · 필드 공격 없음|Deck only · no field attack
다음 전투 한정 · 아군 타격마다 20% 확률로 츄르 1개 획득 · 사용 카드당 라운드 최대 5개|Next battle only · each allied hit has a 20% chance to grant 1 treat, up to 5 per played card per round.
`);
pairs(`
50라운드까지 고양이 마을을 지키세요. 누적 10마리 또는 보스 1마리를 놓치면 패배합니다.|Defend the cat village through 50 rounds. Lose if 10 enemies or any boss escape.
1. 도로 배치 및 첫 타워|1. Roads and starting towers
고정 도로 10칸을 활용해 입구와 출구를 상하좌우로 연결하세요. 도로 완성 후 무료 고양이 6마리를 빈 땅에 배치하면 자동 전투를 시작할 수 있습니다. 적은 최단 경로로 이동합니다.|Connect the entrance and exit horizontally or vertically using the 10 fixed roads and extra road tiles. Finish the road, place six free cats on empty tiles, then start auto combat. Enemies take the shortest path.
2. 츄르와 치즈|2. Treats and Cheese
츄르: 재화 카드와 일부 특수 카드로 획득하며 다음 라운드로 이월됩니다.|Treats: Earn them from economy cards and certain special cards. Unused treats carry over.
치즈: 2~50라운드 준비 시 2개 지급되며 일부 특수 카드로 추가 획득합니다. 남은 치즈는 전투 시작 시 사라집니다.|Cheese: Receive 2 during preparation for rounds 2–50 and earn more from certain special cards. Unused cheese disappears when battle begins.
타워 구매: 표시된 츄르 가격과 치즈 1개가 필요합니다.|Tower purchases cost the listed treats plus 1 cheese.
3. 카드의 종류|3. Card types
1~49라운드 종료 후 다음 준비 단계에서 카드 5장을 뽑습니다.|Draw 5 cards in the next preparation phase after completing rounds 1–49.
재화 11종|11 economy cards
치즈 없이 사용하여 츄르 획득.|Play without cheese to earn treats.
공격 17종|17 attack cards
필드에서 자동 공격. 손패 사용 효과 없음.|Attack automatically on the field. No hand-play effect.
특수 34종|34 special cards
치즈·츄르 획득, 카드 뽑기, 강화 등. 표시된 사용 비용과 조건을 확인하세요.|Gain cheese or treats, draw cards, apply buffs and more. Check each card’s costs and conditions.
자세한 공략은 공식 홈페이지에서 확인하세요.|Read the full guide on our official website.
게임으로 돌아가기|Return to game
`);
const texts=new WeakMap(), attrs=new WeakMap();
function localize(root=document.documentElement){const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;while((n=walker.nextNode())){if(n.parentElement?.closest('script,style,svg,option[data-language]'))continue;const old=texts.get(n),original=old&&old.last===n.nodeValue?old.original:n.nodeValue,last=tr(original);if(n.nodeValue!==last)n.nodeValue=last;texts.set(n,{original,last});}
const elements=[...(root.nodeType===1?[root]:[]),...root.querySelectorAll('[title],[aria-label]')];for(const el of elements){for(const a of ['title','aria-label']){if(!el.hasAttribute(a))continue;const current=el.getAttribute(a),cache=attrs.get(el)||{},old=cache[a],original=old&&old.last===current?old.original:current,last=tr(original);if(current!==last)el.setAttribute(a,last);cache[a]={original,last};attrs.set(el,cache);}}}
function set(value){lang=value==='en'?'en':'ko';try{localStorage.setItem(KEY,lang);}catch{}document.documentElement.lang=lang;const select=document.getElementById('languageSelect');if(select)select.value=lang;localize();}
function init(onChange){const select=document.getElementById('languageSelect');select.addEventListener('change',()=>{set(select.value);onChange?.();});document.documentElement.lang=lang;select.value=lang;localize();}
return {tr,localize,set,init,get language(){return lang;},english};
})();
