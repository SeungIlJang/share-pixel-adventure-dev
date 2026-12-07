"use strict";
/* ===== 모두의 픽셀모험 — 제2부 「그림자 군주」 콘텐츠 (7~14장) =====
   엔진(index.html)보다 먼저 로드되고, definePart()로 CONTENT 레지스트리에 합쳐진다.
   이벤트 함수는 실행 시점에 엔진의 전역(showMsg, startBattle, storyFlags …)을 사용한다.
   적 그림은 1부 스프라이트를 look/palx(팔레트 덮어쓰기)/big(확대)로 재사용한다. */
(function(){
/* ---- 화자 색 ---- */
const T='#7cc4ff', K='#c79bff', M='#9fe8c4', C='#f0c27a', LORD='#c0708a', GARN='#d8b070', NPC='#d9cdb5';
const say=(n,t,c)=>({n,t,c});

/* ---- 적 능력치: 장(ch)이 오를수록 일정 비율로 강해진다. m = 개체별 배율 ----
   경험치는 '장당 일반 전투 8회 + 보스 = 1레벨' 기준. 보스의 hp/atk/mag 는 전투 시뮬레이션(자동전투, 적정 레벨에서 8~12턴)으로
   맞춘 값을 개체에 직접 적어 덮어쓴다. */
const pw=(b,k)=>Math.pow(b,k);
function reg(ch,m){ m=m||{}; const k=ch-7; return {
  hp:Math.round(230*pw(1.14,k)*(m.hp||1)), atk:Math.round(60*pw(1.085,k)*(m.atk||1)), mag:Math.round(44*pw(1.085,k)*(m.mag||1)),
  def:Math.round((18+2*k)*(m.def||1)), spd:(m.spd||11)+Math.floor(k/2), exp:Math.round(115*pw(1.15,k)*(m.exp||1)), gold:Math.round(60*pw(1.1,k)*(m.gold||1)) }; }
function bos(ch,m){ m=m||{}; const k=ch-7; return {
  hp:Math.round(2400*pw(1.2,k)*(m.hp||1)/10)*10, atk:Math.round(84*pw(1.085,k)*(m.atk||1)), mag:Math.round(72*pw(1.085,k)*(m.mag||1)),
  def:Math.round(22+2*k), spd:(m.spd||10)+Math.floor(k/2), exp:Math.round(800*pw(1.15,k)), gold:Math.round(600*pw(1.1,k)), boss:true }; }

/* ---- 지역 팔레트 ---- */
const PAL={
  town:  { bg:'#140f0c', floor:'#38302a', wall:'#241b14', grass:'#3a5a34', altar:'#2a3a66', boss:'#5a2a3a', chest:'#3a2e1a', detail:'rgba(220,200,160,.10)' },
  forest:{ bg:'#10131f', floor:'#233a2c', wall:'#1b2a22', grass:'#2a5234', altar:'#2a3a66', boss:'#5a2a3a', chest:'#3a2e1a', detail:'rgba(130,180,130,.12)' },
  harbor:{ bg:'#0c1218', floor:'#34383c', wall:'#1c242a', grass:'#2a4a5a', altar:'#2a3a66', boss:'#5a2a3a', chest:'#3a2e1a', detail:'rgba(160,200,220,.10)', roof:'#3a6a8a', roof2:'#32607e' },
  docks: { bg:'#080d12', floor:'#243038', wall:'#141c22', grass:'#1e3444', altar:'#2a3a66', boss:'#3a2a40', chest:'#3a2e1a', detail:'rgba(140,190,220,.09)', rock:'#2a3a48', rock2:'#22323e' },
  dunes: { bg:'#16110a', floor:'#5a4c30', wall:'#3a3020', grass:'#6a5a34', altar:'#2a3a66', boss:'#4a2a2a', chest:'#3a2e1a', detail:'rgba(240,220,160,.10)', rock:'#6a5636', rock2:'#5a482c', tuft:'#a89454' },
  archive:{ bg:'#0e0c08', floor:'#3a3426', wall:'#221e14', grass:'#4a4028', altar:'#2a3a66', boss:'#3a2a40', chest:'#3a2e1a', detail:'rgba(230,210,150,.09)', rock:'#4a4030', rock2:'#403626' },
  canyon:{ bg:'#140a08', floor:'#4a2c24', wall:'#2e1a14', grass:'#5a3428', altar:'#2a3a66', boss:'#4a2a2a', chest:'#3a2e1a', detail:'rgba(240,160,120,.10)', rock:'#6a3428', rock2:'#5a2c22', tuft:'#b0623e' },
  snow:  { bg:'#141a22', floor:'#55606e', wall:'#3a4450', grass:'#6a7888', altar:'#2a3a66', boss:'#4a2a2a', chest:'#3a2e1a', detail:'rgba(255,255,255,.14)', rock:'#aab6c4', rock2:'#96a2b2', tuft:'#e4ecf4' },
  abbey: { bg:'#10141a', floor:'#4a5260', wall:'#2a303a', grass:'#5a6878', altar:'#2a3a66', boss:'#5a2a3a', chest:'#3a2e1a', detail:'rgba(230,240,255,.10)', roof:'#8a94a8', roof2:'#7a8498' },
  crypt: { bg:'#080c12', floor:'#2a3442', wall:'#161e2a', grass:'#2c3c52', altar:'#2a3a66', boss:'#3a2a40', chest:'#3a2e1a', detail:'rgba(170,210,255,.10)', rock:'#3a4a5e', rock2:'#324052' },
  capital:{ bg:'#120f0a', floor:'#3e3a34', wall:'#26201a', grass:'#3a5a34', altar:'#2a3a66', boss:'#5a2a3a', chest:'#3a2e1a', detail:'rgba(240,220,170,.10)', roof:'#a8843a', roof2:'#96742e' },
  palace:{ bg:'#0c0a12', floor:'#2e2838', wall:'#1a1624', grass:'#3a2e52', altar:'#2a3a66', boss:'#3a2a40', chest:'#3a2e1a', detail:'rgba(200,170,240,.10)', rock:'#4a3a5e', rock2:'#40324f' },
  sealgrove:{ bg:'#0a0e12', floor:'#1c2a26', wall:'#141e1c', grass:'#243e34', altar:'#2a3a66', boss:'#5a2a3a', chest:'#3a2e1a', detail:'rgba(120,160,150,.10)', tree:'#24403a', tree2:'#1e3632', treeTop:'#2c5046', tuft:'#3a6a58' },
  rift:  { bg:'#0c0608', floor:'#241820', wall:'#160b12', grass:'#3a1c22', altar:'#2a3a66', boss:'#4a1a28', chest:'#3a2e1a', detail:'rgba(224,90,80,.10)' },
};

definePart(2, {
/* 2부를 끝낸 기록이라면 서 있어야 하는 진행 플래그(「3부부터 시작」 기록 보정용) */
clearFlags:{2:['abbeyEntered', 'archiveEntered', 'canyonEntered', 'capitalEntered', 'ch10done', 'ch11done', 'ch12done', 'ch13done', 'ch14done', 'ch7done', 'ch8done', 'ch9done', 'cryptEntered', 'docksEntered', 'dunesEntered', 'gateEntered', 'oldroadEntered', 'p2Started', 'palaceEntered', 'salenaEntered', 'sealEntered', 'snowEntered']},
quests:{
  q3:{area:'arg2',x:12,y:3,name:'방앗간 주인',look:'miller',color:'#c8b088',title:'수림의 늙은 뿌리',flag:'elite_grove',goal:'속삭이는 수림의 숨은 강적(強)을 쓰러뜨리자',
    ask:['남쪽 숲 깊은 데서 땅이 운다네. 속삭이는 수림의 늙은 뿌리가 다시 꿈틀거리는 게야.','물레방아 물길이 그 뿌리 밑을 지나거든. 자네들이라면 잠재울 수 있겠나?'],
    doing:'물길이 아직 탁해. 뿌리가 살아 있는 게지.',
    thanks:['물이 맑아졌어! 삼십 년 방아를 돌렸지만 이렇게 잘 도는 건 처음이야. 받아 두게.'],
    after:'방아가 잘 돌아. 밀가루는 넉넉하니 걱정 말게.',reward:{gold:500,items:{powerSeed:1}}},
  q4:{area:'salena',x:8,y:3,name:'늙은 어부',look:'oldFisher',color:'#8ab8c8',title:'그물을 찢는 것',kill:{tideSlime:6},
    ask:['등대 불이 약해진 뒤로 부두에 물컹한 것들이 올라와 그물을 다 찢어 놔.','창고 쪽에 갈 일 있으면, 보이는 대로 좀 치워 주게.'],
    doing:'오늘도 그물 두 장이 못 쓰게 됐어. 아직 남았나 봐.',
    thanks:['그물이 멀쩡해! 이제 배를 낼 수 있겠어. 뱃사람은 빚을 안 져. 받게.'],
    after:'고기가 잘 잡혀. 다음에 오면 한 마리 구워 주지.',reward:{gold:500,items:{hiPotion:3}}},
  q5:{area:'abbey',x:12,y:3,name:'수련 사제',look:'novice',color:'#d8e0f0',title:'고갯길의 망령',kill:{iceWraith:6},
    ask:['설산 고갯길에 얼음 망령이 떠돌아요. 순례자들이 수도원까지 오지 못하고 돌아가요.','원장님은 기도하라고만 하세요. …저는 누가 좀 쫓아 줬으면 해요.'],
    doing:'어젯밤에도 고개에서 푸른 불이 보였어요.',
    thanks:['순례자가 올라왔어요! 석 달 만이에요. 이건 제가 아껴 둔 거예요. 받아 주세요.'],
    after:'미아 선배가 계셨던 방, 제가 쓸고 있어요. 언제든 돌아오세요.',reward:{items:{hiEther:2,wisdomSeed:1}}},
  q6:{area:'capital',x:9,y:3,name:'늙은 근위병',look:'oldGuard',color:'#c8b070',title:'회랑의 옛 왕',flag:'elite_palace',goal:'왕궁 지하 회랑의 숨은 강적(強)을 쓰러뜨리자',
    ask:['지하 회랑 깊은 데서 밤마다 갑주 끄는 소리가 나오. 초대 왕의 망령이라고들 하지.','근위대는 들어갔다가 셋이 돌아오지 못했소. 염치없지만, 부탁하오.'],
    doing:'어젯밤에도 소리가 났소. 아직 계신 게요.',
    thanks:['소리가 멎었소. 이제 편히 쉬시겠지. 근위대의 이름으로 드리는 것이오.'],
    after:'회랑이 조용하오. 돌아오지 못한 셋의 이름은 내가 벽에 새겼소.',reward:{gold:1500,items:{guardSeed:1}}},
},
talks:{
  t7:{ch:7,when:'ch7done',title:'석 달 만의 길',lines:[
    ['코르','석 달 쉬었더니 활시위가 뻑뻑해.'],
    ['미아','쐐기가 빛을 빼 간다면서요. 어디로 가는 걸까요, 그 빛은.'],
    ['카엘','…어딘가 필요한 데로 가겠지.'],
    ['테리','필요하다고 남의 걸 가져가면 도둑이야.'],
    ['카엘','그렇지. 그건 그래.'] ]},
  t8:{ch:8,when:'ch8done',title:'항구의 밤',lines:[
    ['미아','조수의 사도가 그랬죠. 「너희가 가둔 빛을 돌려받는 중」이라고.'],
    ['테리','가둔 적 없어. 되찾은 거지.'],
    ['코르','말이야 그쪽도 똑같이 하겠지. 되찾는 중이라고.'],
    ['테리','코르, 넌 누구 편이야.'],
    ['코르','화살 편. 아직 누가 과녁인지 모르겠다는 얘기야.'] ]},
  t9:{ch:9,when:'ch9done',title:'석판의 말',lines:[
    ['미아','「여명을 이 땅에만 머물게 하는 그릇」… 잠이 안 와요.'],
    ['테리','카엘은 놀라지 않았어. 알고 있었던 거야.'],
    ['카엘','다 끝나면 말한다고 했잖아.'],
    ['테리','그때까지 믿으라는 거지.'],
    ['카엘','…응. 염치없지만.'],
    ['테리','알았어. 믿을게. 대신 꼭 말해.'] ]},
  t10:{ch:10,when:'ch10done',title:'형의 화살',lines:[
    ['코르','5년을 찾았는데, 찾고 보니 저쪽 편에 서 있더라.'],
    ['미아','가른 님 화살은 끝까지 급소를 비켜 갔어요.'],
    ['코르','알아. 그래서 더 화나. 쏠 거면 제대로 쏘든가.'],
    ['테리','「봉인 너머에 뭐가 있는지 직접 보라」고 했지.'],
    ['코르','볼 거야. 보고 나서, 형 멱살을 잡든 뭘 하든 정할 거야.'] ]},
  t11:{ch:11,when:'ch11done',title:'얼음 아래의 사제',lines:[
    ['미아','서리의 사도는 우리 신전 사람이었어요. 진실을 알리려다 쫓겨났대요.'],
    ['미아','원장님은 아무 말씀도 안 하세요. 물어도, 기도만 하세요.'],
    ['카엘','말하지 않는 사람한테도 사정은 있어.'],
    ['미아','카엘도요?'],
    ['카엘','…나도.'],
    ['미아','그럼 저는 기다릴게요. 하지만 저는 — 덮지는 않을 거예요.'] ]},
  t12:{ch:12,when:'ch12done',title:'왕의 셈',lines:[
    ['테리','왕은 쐐기 하나로 왕도가 평안하면 됐다고 했어.'],
    ['코르','틀린 말은 아니지. 자기 백성부터 챙긴 거니까.'],
    ['테리','그럼 왕도 밖 사람들은?'],
    ['코르','그게 왕의 셈법이야. 다 못 구하면 가까운 쪽부터.'],
    ['미아','우리도 봉인을 세울 때, 그런 셈을 한 걸까요. 모르는 채로.'],
    ['카엘','(작게) 모르는 채로 한 사람은, 그나마 낫지.'] ]},
  t13:{ch:13,when:'ch13done',title:'처음 진 날',lines:[
    ['테리','검이 안 닿았어. 한 번도.'],
    ['코르','화살도. 맞긴 맞았는데 통하질 않더라.'],
    ['미아','그 사람, 우리를 죽이지 않았어요. 봉인만 깨고 갔어요.'],
    ['카엘','「미워서가 아니다」라고 했지.'],
    ['테리','그러니까 더 모르겠어. 미워서 그런 거면 그냥 싸우면 되는데.'],
    ['코르','따라오라잖아. 가서 보자고.'] ]},
  t14:{ch:14,when:'part2Clear',title:'문을 넘은 뒤',lines:[
    ['카엘','제대로 말할게. 내 가문은 봉인을 관리해 왔어. 저편에 사람이 있다는 것도, 나는 알고 있었어.'],
    ['테리','…알면서 같이 봉인을 세웠네.'],
    ['카엘','응.'],
    ['테리','(오래 말이 없다) 화는 나. 근데 넌 지금 여기 같이 넘어왔잖아.'],
    ['미아','덮지 않고 말해 줘서 고마워요.'],
    ['코르','다들 하나씩은 숨기고 살아. 이제 다 깠으니 앞만 보자고.'] ]},
},
goals:{2:[
  ['ch7done','아르겐 동쪽 ▣ 옛 대로의 쐐기 파수대장을 쓰러뜨리자'],
  ['ch8done','살레나 항 남쪽 ▣ 부두 창고의 쐐기를 뽑자'],
  ['ch9done','살레나 동쪽 ▣ 모래 바다 → 그 안쪽 ▣ 기록고에서 폭풍의 근원을 멈추자'],
  ['ch10done','모래 바다 끝 ▣ 붉은 협곡을 지나 설산으로 가자'],
  ['ch11done','설산 수도원 남쪽 ▣ 지하 빙고의 쐐기를 뽑자'],
  ['ch12done','왕도 북쪽 ▣ 왕궁 지하 회랑의 일을 매듭짓자'],
  ['ch13done','왕도 동쪽 ▣ 봉인의 숲으로 가자'],
  ['ch14done','봉인의 숲 끝 ▣ 균열의 문에서 문지기를 쓰러뜨리자'],
]},
/* ================= 스킬·아이템·장비 ================= */
skills:{
  crush:    {name:'분쇄격',fx:'crush',  mp:8, kind:'phys', power:2.6,weaken:3,target:'enemy',msg:'의 분쇄격!'},
  whirl:    {name:'회전참',fx:'whirl',  mp:12,kind:'phys', power:1.5,target:'allEnemies',msg:'의 회전참!'},
  firestorm:{name:'화염폭풍',fx:'firestorm',el:'fire',mp:14,kind:'magic',power:2.0,target:'allEnemies',msg:'의 화염폭풍!'},
  judgment: {name:'심판뢰',fx:'judgment',el:'bolt',  mp:13,kind:'magic',power:3.8,target:'enemy',msg:'의 심판뢰!'},
  greatHeal:{name:'대치유',fx:'heal',  mp:9, kind:'heal', power:5.0,target:'ally',msg:'의 대치유!'},
  lightVeil:{name:'빛의장막',fx:'veil',mp:16,kind:'healAll',power:3.4,veil:3,target:'allAllies',msg:'의 빛의 장막!'},
  pierce:   {name:'관통사격',fx:'pierce',el:'arrow',mp:6, kind:'phys', power:2.3,target:'enemy',msg:'의 관통사격!'},
  arrowRain:{name:'화살비',fx:'rain',el:'arrow',  mp:10,kind:'phys', power:1.4,target:'allEnemies',msg:'의 화살비!'},
},
/* 레벨업 스킬 습득 */
learn:{
  '검사':  [{lv:15,id:'crush'},{lv:17,trait:'fury'},{lv:19,id:'whirl'}],
  '주술사':[{lv:15,id:'firestorm'},{lv:17,trait:'chain'},{lv:19,id:'judgment'}],
  '치유사':[{lv:15,id:'greatHeal'},{lv:17,trait:'firstAid'},{lv:19,id:'lightVeil'}],
  '궁수':  [{lv:15,id:'pierce'},{lv:17,trait:'exploit'},{lv:19,id:'arrowRain'}],
},
items:{
  hiPotion:{name:'상급 물약',hp:160,price:60},
  hiEther: {name:'상급 마나약',mp:70,price:90},
  /* 열매 — 능력치를 영구히 올린다. 남는 골드의 쓸 곳(수도원·왕도에서 판매). 전투 중에는 쓸 수 없다 */
  powerSeed: {name:'힘의 열매',  boost:'atk',  amt:2, price:1200},
  wisdomSeed:{name:'지혜의 열매',boost:'mag',  amt:2, price:1200},
  guardSeed: {name:'수호의 열매',boost:'def',  amt:2, price:1200},
  lifeSeed:  {name:'생명의 열매',boost:'maxhp',amt:15,price:1200},
},
equip:{
  /* 보물 지도로 파내는 숨은 장비 */
  saltCompass:{name:'소금 먹은 나침반',slot:'ring', spd:5,def:3,fx:'first',uniq:1,price:0},
  sandBead:   {name:'모래 속 유리구슬',slot:'ring', mag:7,def:3,fx:'mpRegen',uniq:1,price:0},
  /* 5단계(룬·별빛) — 살레나 항 */
  runeSword:{name:'룬검',        slot:'weapon',cls:['검사'],atk:26,price:600},
  starStaff:{name:'별빛 지팡이', slot:'weapon',cls:['주술사','치유사'],mag:26,price:600},
  galeBow:  {name:'질풍궁',      slot:'weapon',cls:['궁수'],atk:26,price:600},
  runeMail: {name:'룬 사슬갑옷', slot:'armor',def:15,price:520},
  runeHelm: {name:'룬 투구',     slot:'head',def:8,price:360},
  runeGauntlet:{name:'룬 건틀릿',slot:'hands',def:5,atk:3,price:360},
  starRobe: {name:'별빛 로브',   slot:'armor',def:12,mag:7,price:650},
  starCirclet:{name:'별빛 서클릿',slot:'head',mag:6,def:3,price:420},
  stormBoots:{name:'폭풍 부츠',  slot:'feet',spd:7,def:2,price:380},
  /* 6단계(여명) — 왕도 아르센 */
  dawnSword:{name:'여명검',      slot:'weapon',cls:['검사'],atk:33,price:1000},
  dawnStaff:{name:'여명의 지팡이',slot:'weapon',cls:['주술사','치유사'],mag:33,price:1000},
  dawnBow:  {name:'여명궁',      slot:'weapon',cls:['궁수'],atk:33,price:1000},
  dawnPlate:{name:'여명 판금갑옷',slot:'armor',def:21,price:900},
  heroRing: {name:'용사의 반지', slot:'ring',atk:6,price:520},
  aegisRing:{name:'방벽의 반지', slot:'ring',def:6,price:520},
  archRing: {name:'대현자의 반지',slot:'ring',mag:6,price:520},
  zephyrRing:{name:'서풍의 반지',slot:'ring',spd:6,price:520},
  /* 고유 효과 장비(2부) — 같은 단계보다 수치는 낮고 효과가 붙는다. el=무기 속성, fx=GEAR_FX */
  thunderBlade:{name:'뇌명검',       slot:'weapon',cls:['검사'],atk:22,el:'bolt',price:560},
  emberBow:    {name:'불씨활',       slot:'weapon',cls:['궁수'],atk:22,el:'fire',price:560},
  focusStaff:  {name:'집중의 지팡이', slot:'weapon',cls:['주술사','치유사'],mag:22,fx:'mpSave',price:560},
  steadyHelm:  {name:'굳센 투구',     slot:'head',def:6,fx:'stunWard',price:380},
  riposteGauntlet:{name:'받아치기 건틀릿',slot:'hands',def:4,atk:2,fx:'guardCounter',price:400},
  mercyRobe:   {name:'자비의 로브',   slot:'armor',def:10,mag:5,fx:'regen',price:620},
  clearCirclet:{name:'맑은 서클릿',   slot:'head',def:3,mag:4,fx:'curseWard',price:440},
  frostEdge:   {name:'빙결검',       slot:'weapon',cls:['검사'],atk:29,el:'ice', price:950},
  stormString: {name:'뇌전궁',       slot:'weapon',cls:['궁수'],atk:29,el:'bolt',price:950},
  seekerStaff: {name:'탐구의 지팡이', slot:'weapon',cls:['주술사','치유사'],mag:29,fx:'weakUp',price:950},
  bulwarkPlate:{name:'방벽 갑옷',     slot:'armor',def:17,fx:'aoeGuard',price:900},
  hunterGloves:{name:'사냥꾼 장갑',   slot:'hands',atk:3,def:3,fx:'critUp',price:480},
  vanguardBoots:{name:'선봉 부츠',    slot:'feet',spd:5,def:2,fx:'first',price:480},
  reaperRing:  {name:'수확의 반지',   slot:'ring',atk:4,fx:'lifeSteal',price:560},
  /* 마물 전리품(희귀, 2부) — 상점에서 팔지 않는다. 팔 수는 있다 */
  scoutBow:    {name:'정찰병의 활',   slot:'weapon',cls:['궁수'],atk:24,el:'ice',rare:1,price:600},
  tideRing:    {name:'물결 반지',     slot:'ring', def:4,fx:'regen',rare:1,price:500},
  sunkenMail:  {name:'가라앉은 갑옷', slot:'armor',def:14,fx:'poisonWard',rare:1,price:600},
  sandBoots:   {name:'모래바람 장화', slot:'feet', spd:6,fx:'first',rare:1,price:500},
  scarabCharm: {name:'풍뎅이 부적',   slot:'ring', def:5,fx:'aoeGuard',rare:1,price:600},
  archGauntlet:{name:'수호기 건틀릿', slot:'hands',def:6,atk:2,fx:'guardCounter',rare:1,price:500},
  canyonSaber: {name:'협곡의 곡도',   slot:'weapon',cls:['검사'],atk:27,el:'fire',rare:1,price:800},
  emberStaff:  {name:'불씨 지팡이',   slot:'weapon',cls:['주술사','치유사'],mag:27,fx:'mpSave',rare:1,price:800},
  frostFang:   {name:'서리 송곳니',   slot:'ring', atk:5,fx:'critUp',rare:1,price:600},
  iceCirclet:  {name:'얼음 서클릿',   slot:'head', def:4,mag:6,fx:'curseWard',rare:1,price:600},
  royalSignet: {name:'왕실 인장 반지', slot:'ring', mag:6,fx:'weakUp',rare:1,price:700},
  guardHelm:   {name:'근위병 투구',   slot:'head', def:10,fx:'stunWard',rare:1,price:600},
  wedgeBlade:  {name:'쐐기 대검',     slot:'weapon',cls:['검사'],atk:31,el:'bolt',rare:1,price:1000},
  nightBow:    {name:'밤사냥 활',     slot:'weapon',cls:['궁수'],atk:31,el:'fire',rare:1,price:1000},
  voiceStaff:  {name:'잃어버린 목소리',slot:'weapon',cls:['주술사','치유사'],mag:31,fx:'regen',rare:1,price:1000},
  riftPlate:   {name:'균열 갑주',     slot:'armor',def:19,fx:'lifeSteal',rare:1,price:1000},
  /* 숨은 강적의 고유 장비(2부) */
  captainCoat: {name:'선장의 외투',   slot:'armor',def:16,spd:3,fx:'mpRegen',uniq:1,price:0},
  primeSeal:   {name:'첫 기록관의 인장',slot:'ring', mag:8,def:2,fx:'weakUp',uniq:1,price:0},
  kingBracer:  {name:'협곡왕의 팔찌', slot:'hands',atk:7,def:4,fx:'critUp',uniq:1,price:0},
  saintVeil:   {name:'성녀의 베일',   slot:'head', def:8,mag:9,fx:'healUp',uniq:1,price:0},
  royalGreaves:{name:'초대 왕의 군화', slot:'feet', spd:8,def:5,fx:'endure',uniq:1,price:0},
  namelessRing:{name:'이름 없는 반지', slot:'ring', atk:7,mag:7,def:4,spd:4,fx:'dawn',uniq:1,price:0},
  /* 보스 고유 장비(2부) — 상점에서 팔지 않고, 팔 수도 없다(uniq) */
  wedgeHelm:   {name:'파수대장의 투구',slot:'head', def:9,fx:'stunWard',uniq:1,price:0},
  tidePearl:   {name:'조수의 진주',   slot:'ring', mag:6,fx:'mpSave',uniq:1,price:0},
  archiveLens: {name:'기록관의 렌즈', slot:'head', def:4,mag:7,fx:'weakUp',uniq:1,price:0},
  garnBracer:  {name:'가른의 활깍지', slot:'hands',atk:5,def:2,fx:'pierce',uniq:1,price:0},
  rowanRosary: {name:'로완의 묵주',   slot:'ring', mag:5,def:3,fx:'healUp',uniq:1,price:0},
  fallenCrown: {name:'떨어진 왕관',   slot:'head', def:10,mag:5,fx:'goldUp',uniq:1,price:0},
  shadowCloak: {name:'그림자 외투',   slot:'armor',def:18,spd:4,fx:'evade',uniq:1,price:0},
},
tmaps:{ tm3:{from:'docks:25,5',area:'oldroad',x:17,y:2,item:'saltCompass'}, tm4:{from:'crypt:25,5',area:'dunes',x:31,y:13,item:'sandBead'} },

drops:{
  wreckCaptain:{item:'captainCoat',part:2,elite:1}, keeperPrime:{item:'primeSeal',part:2,elite:1}, canyonKing:{item:'kingBracer',part:2,elite:1},
  frozenSaint:{item:'saintVeil',part:2,elite:1}, firstKing:{item:'royalGreaves',part:2,elite:1}, nameless:{item:'namelessRing',part:2,elite:1},
  wedgeguard:{item:'wedgeHelm',done:'ch7done',part:2},   tidecaller:{item:'tidePearl',done:'ch8done',part:2},
  archivist:{item:'archiveLens',done:'ch9done',part:2},  garn:{item:'garnBracer',done:'ch10done',part:2},
  frostApostle:{item:'rowanRosary',done:'ch11done',part:2}, crownApostle:{item:'fallenCrown',done:'ch12done',part:2},
  gatekeeper:{item:'shadowCloak',done:'ch14done',part:2},
  /* 마물: rate 확률, pity 마리째까지 못 얻으면 반드시. 장비가 아닌 것은 소모품·열매 */
  p2wolf:{item:'hiPotion',rate:0.1},  p2scout:{item:'scoutBow',rate:0.05,pity:20},  p2bat:{item:'hiEther',rate:0.06},
  tideSlime:{item:'tideRing',rate:0.05,pity:20}, drowned:{item:'sunkenMail',rate:0.05,pity:20}, hullCreeper:{item:'hiPotion',rate:0.1},
  sandGale:{item:'sandBoots',rate:0.05,pity:20}, scarab:{item:'scarabCharm',rate:0.05,pity:20}, dustShade:{item:'powerSeed',rate:0.02},
  archGuard:{item:'archGauntlet',rate:0.05,pity:20},
  canyonRaider:{item:'canyonSaber',rate:0.05,pity:20}, emberBat:{item:'emberStaff',rate:0.05,pity:20}, rockBrute:{item:'guardSeed',rate:0.03},
  frostWolf:{item:'frostFang',rate:0.05,pity:20}, iceWraith:{item:'iceCirclet',rate:0.05,pity:20}, snowSentinel:{item:'lifeSeed',rate:0.03},
  royalShade:{item:'royalSignet',rate:0.05,pity:20}, palaceGuard:{item:'guardHelm',rate:0.05,pity:20}, crownPhantom:{item:'wisdomSeed',rate:0.02},
  wedgeBrute:{item:'wedgeBlade',rate:0.05,pity:20}, nightWolf:{item:'nightBow',rate:0.05,pity:20}, lostVoice:{item:'voiceStaff',rate:0.05,pity:20},
  gateShade:{item:'hiEther',rate:0.1}, riftBrute:{item:'riftPlate',rate:0.05,pity:20}, voidHerald:{item:'powerSeed',rate:0.03},
  garnShade:{item:'hiPotion',rate:0.15},
},

/* ================= 2부 고유 적 그림 ================= */
enemyPx:{
  wedgeguard:{ px:3, pal:{o:'#141019',a:'#6a5a8a',A:'#483e62',m:'#c0b4e0',e:'#ffd54a'},
    rows:["..o.......o..","..oo.ooo.oo..","...oaaaaao...","...oaeaeao...","...oAaaaAo...",".ooaaaaaaaoo.","oamaAaaaAamao","oamaaaaaaamao","oaoaAaaaAaoao",".o.oaaaaao.o.","...oaa.aao...","...oAo.oAo...","..ooo...ooo.."] },
  tidecaller:{ px:3, pal:{o:'#0c0a12',p:'#3a6aa0',P:'#284a74',l:'#9fd0f0',e:'#9fe8ff'},
    rows:["....oooo......","...ollllo..o..","..olppppo.oeo.","..opeppeo..o..","..oppppppo.o..",".oPppppppPoo..",".oPpplpppPo...","oPPppppppPPo..","oPpppppppppo..","oPplpppplpPo..",".oPpppppppo...",".ooPoPoPoPo...","..o.o.o.o.o..."] },
  archivist:{ px:3, pal:{o:'#141019',g:'#b89a4a',G:'#7a6630',l:'#f0e0a0',e:'#7fd0ff'},
    rows:["...oooooo...","..oggggggo..","..ogoeeogo..","..oggggggo..","oooGggggGooo","olgoGllGoglo","oggoGllGoggo","oggoGggGoggo","oGo.oGGo.oGo",".o.oggggo.o.","...ogoogo...","..oGGooGGo.."] },
  garn:{ px:3, pal:{o:'#141019',b:'#6a5878',B:'#463a54',s:'#d8b070',e:'#ffd54a',m:'#e8d8a8'},
    rows:["....ooo......","...obbbo..o..","..obbbbbo.mo.","..obseebo..mo","..obbbbbo..mo",".oBbbbbbBo.mo","obBbbsbbBbomo","obBbbbbbBo.mo",".oBbbbbbBo.mo","..obbobbo.mo.","..obo.obo.o..","..oo..oo....."] },
  frostApostle:{ px:3, pal:{o:'#0c1420',g:'#7ab0d0',G:'#4a80a0',l:'#e0f8ff',e:'#ffffff'},
    rows:[".....oo.....","..o.ollo.o..",".olooglooloo",".oglogglogo.","..ogggggggo.",".oggeggeggo.","oglgggggglgo",".oggGggGggo.","..oGgggggGo.","..ogGgggGgo.","...ogo.ogo..","...oo...oo.."] },
  crownApostle:{ px:3, pal:{o:'#0c0a12',g:'#7a5aa0',G:'#4a3470',m:'#ffd54a',e:'#ffffff'},
    rows:["..o.o..o.o..","..omommomo..","..ommmmmmo..","..oggggggo..","..ogeggego..","..oggggggo..",".oGggggggGo.","oGGgmggmgGGo","oGGggggggGGo","oGGggggggGGo",".oGgGggGgGo.",".o.oo..oo.o."] },
  gatekeeper:{ px:3, pal:{o:'#0c0a12',g:'#6a4a8a',G:'#40285a',e:'#ff4466'},
    rows:["o...o....o...o","oo..oo..oo..oo",".oggoggggoggo.",".oggggggggggo.",".oggeeggeeggo.","oggggggggggggo","ogGggoggoggGgo","ogGggoggoggGgo","oGGggggggggGGo","oGGGggggggGGGo",".oGGg.oo.gGGo.",".o.oo....oo.o."] },
  scarab:{ px:2, pal:{o:'#141019',g:'#b89a3a',G:'#8a7228',l:'#f0e0a0',w:'#fff8e0',e:'#2a1a08'},
    rows:["..o......o..","...o....o...","..oooooooo..",".oglllllllgo","oggwlgglwggo","ogeggggggego","oGggggggggGo","oGGggggggGGo",".oGGGGGGGGo.","o.o.o..o.o.o"] },
  hullCreeper:{ px:2, pal:{o:'#141019',g:'#5a7a8a',G:'#3e5866',t:'#e8edf7',e:'#ffe9a0'},
    rows:["oo........oo","ogo......ogo","ogo.oooo.ogo",".oooggggooo.",".oggeggeggo.","oggggggggggo","ogGttttttGgo",".oGggggggGo.","o.o.o..o.o.o"] },
},

/* ================= 적 ================= */
/* 숨은 강적(2부) — 길에서 벗어난 곳. 싸우지 않아도 이야기는 진행된다. lv = 권장 레벨(이보다 높으면 강해진다) */
elites:{ docks:{x:31,y:5,id:'wreckCaptain',lv:16}, archive:{x:15,y:11,id:'keeperPrime',lv:18}, canyon:{x:15,y:17,id:'canyonKing',lv:19},
         crypt:{x:31,y:5,id:'frozenSaint',lv:20}, palace:{x:31,y:5,id:'firstKing',lv:21}, riftgate:{x:23,y:5,id:'nameless',lv:23} },
enemies:{
  wreckCaptain:{elite:'docks',  name:'난파선의 선장',  hp:5500,atk:123, mag:105,def:27,spd:12,exp:1800,gold:1300,color:'#3a8a6a',boss:true,weak:'bolt',look:'tidecaller',palx:{p:'#3a8a6a',P:'#285a48',l:'#a0f0c8',e:'#ffe27a'},atkFx:'dark',moves:['evenom','eflurry','edrain','efocus']},
  keeperPrime: {elite:'archive',name:'첫 번째 기록관',  hp:4000,atk:142, mag:125,def:29,spd:12,exp:2100,gold:1450,color:'#8a8ab0',boss:true,weak:'bolt',resist:'arrow',look:'archivist',palx:{g:'#8a8ab0',G:'#5a5a80',l:'#e0e0ff',e:'#ff7a5a'},atkFx:'smash',moves:['echarge','eblast','ecurse','esmash']},
  canyonKing:  {elite:'canyon', name:'붉은 협곡의 왕',  hp:6400,atk:149, mag:124,def:31,spd:13,exp:2400,gold:1600,color:'#c0502a',boss:true,weak:'ice',look:'brute',big:2,palx:{b:'#c0502a',B:'#7a2e16',l:'#f09060',e:'#ffe27a'},atkFx:'smash',moves:['esmash','eflurry','echarge','eblast'],enrage:0.4},
  frozenSaint: {elite:'crypt',  name:'얼어붙은 성녀',   hp:6510,atk:185,mag:170,def:33,spd:14,exp:2800,gold:1750,color:'#d0e8ff',boss:true,weak:'fire',resist:'ice',look:'frostApostle',palx:{g:'#d0e8ff',G:'#8ab0d8',l:'#ffffff',e:'#ff9ad5'},atkFx:'dark',moves:['ecurse','echarge','eblast','edrain','efocus']},
  firstKing:   {elite:'palace', name:'초대 왕의 망령',  hp:7280,atk:140,mag:122,def:35,spd:14,exp:3200,gold:1900,color:'#c0a040',boss:true,weak:'bolt',look:'crownApostle',palx:{g:'#c0a040',G:'#806a20',m:'#ffffff',e:'#ff4466'},atkFx:'dark',moves:['eflurry','edrain','ecurse','efocus','eaoe']},
  nameless:    {elite:'riftgate',name:'이름 없는 그림자',hp:10560,atk:196, mag:172,def:40,spd:15,exp:4200,gold:2400,color:'#8a1a2a',boss:true,weak:'bolt',look:'gatekeeper',big:1,palx:{g:'#8a1a2a',G:'#4a0a14',e:'#ffe27a'},atkFx:'dark',moves:['ecurse','eflurry','echarge','eblast','edrain','efocus'],enrage:0.5},
  /* 7장 옛 대로 */
  p2wolf:  {name:'쐐기 늑대',   ...reg(7,{hp:.9,spd:13}),  color:'#7a5a9a',look:'wolf',palx:{f:'#7a5a9a',F:'#54407a',l:'#a88ac8'}},
  p2scout: {name:'그림자 척후', ...reg(7,{atk:1.05}),      color:'#5a5070',look:'raider',palx:{b:'#5a5070',B:'#3e3652',e:'#c79bff'}},
  p2bat:   {name:'재의 박쥐',   ...reg(7,{hp:.75,spd:15}), color:'#8a8a94',look:'bat',palx:{b:'#8a8a94',B:'#5e5e68',l:'#c0c0cc'}},
  wedgeguard:{atkFx:'smash',weak:'ice',moves:['eatk','esmash','eaoe'],name:'쐐기 파수대장',...bos(7,{hp:.8}), hp:2500,atk:63,mag:54,      color:'#6a5a8a'},
  /* 8장 살레나 부두 */
  tideSlime:{weak:'bolt',name:'조수 슬라임',...reg(8,{hp:1.1,spd:8}),  color:'#4a8ac0',look:'slime',palx:{g:'#4a8ac0',G:'#346a9a',l:'#bfe0ff'},aiPoison:0.3},
  drowned: {weak:'bolt',name:'익사한 망령', ...reg(8,{hp:.9,mag:1.1}), color:'#6ab0b0',look:'wraith',palx:{g:'#6ab0b0',G:'#4a8686',l:'#c8f0f0',e:'#ffe9a0'},aiMagic:0.5},
  hullCreeper:{atkFx:'claw',weak:'fire',name:'선창 포식귀',...reg(8,{hp:1.2,atk:1.05,spd:9}),color:'#5a7a8a'},
  tidecaller:{atkFx:'dark',moves:['emagic','evenom','eatk','eaoe'],weak:'bolt',name:'조수의 사도',...bos(8), hp:2990,atk:68,mag:59,                color:'#3a6aa0'},
  /* 9장 모래 바다·기록고 */
  sandGale:{name:'모래 정령',   ...reg(9,{hp:.85,spd:15}), color:'#c8a868',look:'gale',palx:{a:'#c8a868',A:'#96784a',l:'#f0e0b0'}},
  scarab:  {atkFx:'bite',weak:'ice',name:'기록고 갑충', ...reg(9,{hp:1.15,def:1.3,spd:8}),color:'#b89a3a'},
  dustShade:{name:'먼지 그림자',...reg(9,{mag:1.1}),       color:'#8a7a5a',look:'shade',palx:{g:'#8a7a5a',G:'#5e5238',e:'#ffe9a0'},aiMagic:0.4},
  archGuard:{name:'기록고 파수상',...reg(9,{hp:1.3,def:1.3,spd:8}),color:'#a89058',look:'sentinel',palx:{g:'#a89058',G:'#786438',l:'#d8c088',e:'#ffe9a0'}},
  archivist:{atkFx:'smash',weak:'bolt',resist:'arrow',moves:['eatk','echarge','eblast','esmash'],name:'기록고 수호기',...bos(9), hp:2590,atk:84,mag:72,               color:'#b89a4a'},
  /* 10장 붉은 협곡 */
  canyonRaider:{name:'협곡 약탈자',...reg(10,{atk:1.08}),  color:'#9a4a3a',look:'raider',palx:{b:'#9a4a3a',B:'#6e3228',e:'#ffd54a'}},
  emberBat:{weak:'ice',resist:'fire',name:'불씨 박쥐',   ...reg(10,{hp:.75,spd:16}),color:'#c05a3a',look:'bat',palx:{b:'#c05a3a',B:'#8a3e28',l:'#f0a070',e:'#ffe9a0'}},
  rockBrute:{name:'바위 거수',  ...reg(10,{hp:1.5,atk:1.1,spd:8,exp:1.3}),color:'#8a5a4a',look:'brute',palx:{b:'#8a5a4a',B:'#5e3c30',l:'#b08070'}},
  garnShade:{name:'가른의 그림자',...reg(10,{hp:.9,spd:15}),color:'#6a5a3a',look:'phantom',palx:{p:'#6a5a3a',P:'#463c26',e:'#ffd54a'}},
  garn:    {moves:['eflurry','eatk','efocus','eaoe'],weak:'fire',name:'화살의 사도 가른',...bos(10,{spd:16}), hp:4320,atk:80,mag:69,   color:'#a8843a',atkFx:'arrow'},
  /* 11장 설산·빙고 */
  frostWolf:{weak:'fire',resist:'ice',name:'서리 늑대',  ...reg(11,{hp:.9,spd:14}), color:'#a8c0d8',look:'wolf',palx:{f:'#a8c0d8',F:'#7a94ae',l:'#e0f0ff',e:'#7fd0ff'}},
  iceWraith:{weak:'fire',resist:'ice',name:'얼음 망령',  ...reg(11,{mag:1.12}),     color:'#9ad0e8',look:'wraith',palx:{g:'#9ad0e8',G:'#6aa0ba',l:'#e0f8ff',e:'#ffffff'},aiMagic:0.5},
  snowSentinel:{weak:'fire',resist:'ice',name:'빙결 파수병',...reg(11,{hp:1.3,def:1.3,spd:8}),color:'#8aa8c0',look:'sentinel',palx:{g:'#8aa8c0',G:'#5e7a92',l:'#c0dcf0',e:'#ffffff'}},
  frostApostle:{atkFx:'dark',moves:['emagic','ecurse','echarge','eblast'],weak:'fire',resist:'ice',name:'서리의 사도',...bos(11), hp:4210,atk:87,mag:75,             color:'#7ab0d0'},
  /* 12장 왕궁 지하 */
  royalShade:{name:'왕관의 그림자',...reg(12,{mag:1.1}),   color:'#a88a4a',look:'shade',palx:{g:'#a88a4a',G:'#786030',e:'#ffe9a0'},aiMagic:0.4},
  palaceGuard:{name:'타락한 근위병',...reg(12,{hp:1.3,def:1.25,spd:9}),color:'#7a5aa0',look:'sentinel',palx:{g:'#7a5aa0',G:'#543e74',l:'#b09ad0',e:'#ffd54a'}},
  crownPhantom:{name:'왕좌의 환영',...reg(12,{hp:.9,spd:16}),color:'#8a6ab0',look:'phantom',palx:{p:'#8a6ab0',P:'#5e4680',e:'#ffd54a'}},
  crownApostle:{atkFx:'dark',moves:['eatk','edrain','efocus','eaoe'],weak:'bolt',name:'왕관의 사도',...bos(12), hp:3590,atk:95,mag:81,             color:'#b89a4a'},
  /* 13장 봉인의 숲 */
  wedgeBrute:{name:'쐐기 거수', ...reg(13,{hp:1.5,atk:1.1,spd:8,exp:1.3}),color:'#5a4a7a',look:'brute',palx:{b:'#5a4a7a',B:'#3c3056',l:'#8a7ab0',e:'#c79bff'}},
  nightWolf:{name:'밤의 늑대',  ...reg(13,{hp:.9,spd:15}), color:'#3a3a5a',look:'wolf',palx:{f:'#3a3a5a',F:'#26263e',l:'#6a6a9a',e:'#c79bff'}},
  lostVoice:{name:'잃어버린 목소리',...reg(13,{mag:1.15}), color:'#b0a8d0',look:'wraith',palx:{g:'#b0a8d0',G:'#807aa6',l:'#e8e4ff',e:'#ffb0c0'},aiMagic:0.6},
  lord:    {pic:'lord2',weak:null,name:'그림자 군주', hp:999999,atk:420,mag:380,def:60,spd:30,exp:0,gold:0,boss:true,color:'#3a2040',look:'gatekeeper',atkFx:'dark',big:1,palx:{g:'#3a2a4a',G:'#221830',e:'#ff4466'}},
  /* 14장 균열의 문 */
  gateShade:{name:'문의 그림자',...reg(14,{hp:.9,spd:16}), color:'#7a3a5a',look:'phantom',palx:{p:'#7a3a5a',P:'#52263c',e:'#ffb0a0'}},
  riftBrute:{name:'문턱의 거수',...reg(14,{hp:1.5,atk:1.1,spd:8,exp:1.3}),color:'#7a2a3a',look:'brute',palx:{b:'#7a2a3a',B:'#521a26',l:'#b05a6a',e:'#ffd54a'}},
  voidHerald:{name:'전조의 잔재',...reg(14,{mag:1.15}),    color:'#a05a6a',look:'shade',palx:{g:'#a05a6a',G:'#6e3a48',e:'#ff5a6a'},aiMagic:0.5},
  gatekeeper:{atkFx:'dark',weak:'bolt',moves:['eatk','ecurse','eflurry','echarge','eblast'],enrage:0.4,name:'문지기 — 군주의 그림자',...bos(14,{hp:1.1}), hp:5540,atk:82,mag:70,color:'#5a3a7a'},
},

/* ================= 지역 ================= */
areas:{
  arg2:{ name:'아르겐 마을', theme:'town', tiles:'village', bgm:'town', hud:'2부 7장', pal:PAL.town,
    src:[ "1111111111111111","1000000000000001","1011100100111101","1000000000000001",
          "1000000000000001","1011000100011001","1000000000003001","1000000000000001",
          "1000000000000001","1111111001111111","1111111111111111" ],
    enc:null, respawn:{x:3,y:3},
    npcs:[
      {x:10,y:8,color:'#9ab0c4',name:'이정표',look:'signpost',lines:[
        "이정표: 남쪽 ▣ — 옛 봉인의 땅. 숲과 동굴, 고원을 지나 균열까지 이어진다.",
        "이정표: 지나온 곳곳에 아직 강한 기운(強)이 서려 있다고 한다. 준비가 되면 찾아가 보라." ]},
      {x:5,y:3,color:'#b7a98f',name:'촌장',look:'chief',lines:[
        say('촌장','여명이 돌아온 뒤로 밭에 싹이 다시 났다네. 모두 자네들 덕이야.',NPC),
        say('촌장','헌데 동쪽 항구 살레나에서 온 상인이 이상한 말을 하더군. 그쪽 하늘이 다시 어두워진다고.',NPC) ]},
      {x:10,y:4,color:'#d9a0a0',name:'살레나 상인',look:'salenaTrader',lines:[
        say('살레나 상인','항구 한복판에 검은 쐐기가 박혔어요. 그 뒤로 등대 불빛까지 빨려 들어가요.',NPC),
        say('살레나 상인','옛 대로(동쪽 ▣)를 따라가면 살레나예요. 길에 마물이 늘었으니 조심하세요.',NPC) ]},
      {x:3,y:7,color:'#f0c27a',name:'상인',look:'merchant',glyph:'◇',shop:['potion','ether','revive','mithrilSword','sageStaff','stormBow','plateArmor','chainMail','ironHelm','mageHat','gauntlet','windBoots','powerRing','guardRing','sageRing','swiftRing']} ],
    warps:[ {x:14,y:4,to:'oldroad',tx:14,ty:5,label:'대로'}, {x:8,y:9,to:'forest',tx:22,ty:11,label:'옛 숲'} ] },

  oldroad:{ name:'옛 대로', theme:'forest', tiles:'forest', bgm:'field', hud:'2부 7장', pal:PAL.forest,
    src:[ "111111111111111111111111111111111","112000011000000111000000122222221","122000000000000010000000022070001",
          "122700000000000010006000022000001","122222221000000010000000122000001","122222211100000011000000122000001",
          "111001111111111111111111111001111","122000001122222211222222112000001","122000001000022212200000022000001",
          "122000001000022212200000022000001","122222221000022212200000122222221","112222221100022511200001122222221",
          "111001111110011111100111111001111","100002211120000111222221112222211","100002220220700000000222122000001",
          "100002220220000000000222122000001","122222221222222210000222122000001","122222221122222211000222152000051",
          "111111111111111111111111111111111" ], rev:2,
    enc:{ pool:['p2wolf','p2scout','p2bat'], rate:0.2, pow:1.1, hpw:1.3 }, respawn:{x:14,y:5},
    npcs:[], warps:[ {x:15,y:5,to:'arg2',tx:13,ty:4,label:'마을'},
            {x:23,y:5,to:'salena',tx:2,ty:5,label:'살레나',event:'ev_wedge',eventFlag:'ch7done'} ],
    loot:{'15,11':{gold:220,item:'hiPotion'},'25,17':{gold:180,item:'ether'},'31,17':{gold:300,item:'hiPotion'}},
    eventTile:'ev_wedge', eventMob:'wedgeguard', eventDone:'ch7done', onEnter:'ev_oldroad_enter' },

  salena:{ name:'살레나 항', theme:'town', tiles:'harbor', bgm:'town', hud:'2부 8장', pal:PAL.harbor,
    src:[ "1111111111111111","1000000000000001","1011100110011101","1000000000000001",
          "1000000000030001","1000000000000001","1010001100110001","1000000000000001",
          "1000000000000001","1111111101111111","1111111111111111" ],
    enc:null, respawn:{x:3,y:5},
    npcs:[
      {x:6,y:3,color:'#8ab0d0',name:'항만 관리',look:'harborOfficer',lines:[
        say('항만 관리','쐐기는 부두 창고(남쪽 ▣) 깊숙이 박혀 있소. 그 주변엔 물에서 올라온 것들이 득실거려.',NPC),
        say('항만 관리','쐐기를 지키는 자가 스스로를 "조수의 사도"라 부르더이다.',NPC) ]},
      {x:12,y:7,color:'#d9cdb5',name:'늙은 선원',look:'oldSailor',lines:[
        say('늙은 선원','먼바다에 나가면 말이야, 밤에 수평선 너머로 다른 색 빛이 보일 때가 있어.',NPC),
        say('늙은 선원','젊을 땐 다들 헛것이라 했지. 난 아직도 그게 뭔지 궁금하다네.',NPC) ]},
      {x:3,y:7,color:'#f0c27a',name:'무구상',look:'armsDealer',glyph:'◇',shop:['potion','hiPotion','ether','hiEther','revive','runeSword','starStaff','galeBow','runeMail','runeHelm','runeGauntlet','thunderBlade','emberBow','focusStaff','steadyHelm','riposteGauntlet']} ],
    warps:[ {x:1,y:5,to:'oldroad',tx:22,ty:5,label:'대로'},
            {x:8,y:9,to:'docks',tx:14,ty:5,label:'부두'},
            {x:14,y:5,to:'dunes',tx:30,ty:5,label:'사막',need:'ch8done',block:'쐐기가 뿜는 어둠이 동쪽 성문까지 덮고 있다. 먼저 부두 창고의 쐐기를 뽑아야 한다.'} ],
    onEnter:'ev_salena_enter' },

  docks:{ name:'부두 창고', theme:'temple', tiles:'dock', bgm:'dungeon', hud:'2부 8장', pal:PAL.docks,
    src:[ "111111111111111111111111111111111","100002211000000012200000100002211","100002220000000012200000000002221",
          "100002220000000012200000000002221","122222221000000012222222122222221","122222211000000012222222152222201",
          "111001111111111111100111111111111","112000001222222112222221110000011","122700000227000002200000100000001",
          "122000000220000002200000100060001","122222221220000012200000100000001","122222211220000012200001110000011",
          "111001111110011111100111111191111","100002221122222510000221112222221","100002221000022210000222000002221",
          "100002221000022210007222000002221","122222221000022212222222100002221","152222281500022811222221100002211",
          "111111111111111111111111111111111" ], rev:2,
    enc:{ pool:['tideSlime','drowned','hullCreeper'], rate:0.24, pow:1.08, hpw:1.25 }, respawn:{x:14,y:5},
    npcs:[], warps:[ {x:15,y:5,to:'salena',tx:8,ty:8,label:'항구'} ],
    loot:{'25,5':{gold:240,item:'hiPotion'},'15,13':{gold:200,item:'revive'},'9,17':{item:'starCirclet'},'1,17':{gold:500,item:'hiEther'}},
    eventTile:'ev_tide', eventMob:'tidecaller', eventDone:'ch8done', onEnter:'ev_docks_enter' },

  dunes:{ name:'모래 바다', theme:'ash', tiles:'desert', bgm:'field', hud:'2부 9장', pal:PAL.dunes,
    src:[ "111111111111111111111111111111111","100002221122222210000221110000001","100002221220000000000222100000001",
          "100002221220000000000222100000001","122222221220000012222222100000001","112222251120000115222200100000001",
          "111001111110011111111111111001111","122000011120000112200000122000011","122000000220000002200000022000001",
          "122000000220000002200000022000001","122222221222222212222222122222221","122222211122222111222221122222211",
          "111111111110011111111111111111111","122222221120000011222222110000001","122000000220700002270000000000001",
          "122000000220000002200000000000001","122000001222222212200000100000001","122000051222222111200000100000001",
          "111111111111111111111111111111111" ], rev:2,
    enc:{ pool:['sandGale','scarab','dustShade'], rate:0.2, pow:1.08, hpw:1.25 }, respawn:{x:30,y:5},
    npcs:[], warps:[ {x:31,y:5,to:'salena',tx:13,ty:5,label:'살레나'},
            {x:23,y:5,to:'archive',tx:30,ty:5,label:'기록고'},
            {x:31,y:17,to:'canyon',tx:6,ty:17,label:'협곡',need:'ch9done',block:'모래 폭풍이 길을 지운다. 폭풍의 근원은 기록고(▣) 안에 있는 듯하다.'} ],
    loot:{'7,17':{gold:260,item:'hiPotion'},'17,5':{gold:220,item:'hiEther'},'7,5':{item:'stormBoots'}},
    onEnter:'ev_dunes_enter' },

  archive:{ name:'모래의 기록고', theme:'temple', tiles:'sandvault', bgm:'dungeon', hud:'2부 9장', pal:PAL.archive,
    src:[ "111111111111111111111111111111111","112222221122222111200000110000001","100002220000022202200000100000001",
          "100002220007022202277000100000001","100002221000022212222222100000001","110002221100022112222222100000001",
          "111001111111111111100111111001111","122222211120000111222222112222211","122000001220000000000222022000001",
          "122000001220000000000222022700001","122000001222222210000222122000001","122000011522222011000222122000011",
          "111191111111111111100111111111111","100000001120000511200000122000001","100000001220000002200000022000001",
          "100060001220000002200000022000001","100000001222222212222222122222221","100000011522222812222222152222281",
          "111111111111111111111111111111111" ], rev:2,
    enc:{ pool:['scarab','dustShade','archGuard'], rate:0.24, pow:1.08, hpw:1.25 }, respawn:{x:30,y:5},
    npcs:[
      {x:25,y:5,color:'#c8b070',name:'기록판',look:'recordSlab',lines:[
        "기록판: 『하늘 바다에서 떨어진 빛은 하나가 아니었다.』",
        "기록판: 『우리는 그중 하나를 찾았고, 여명이라 불렀다.』" ]} ],
    warps:[ {x:31,y:5,to:'dunes',tx:22,ty:5,label:'사막'} ],
    loot:{'9,11':{gold:280,item:'hiEther'},'15,13':{gold:240,item:'revive'},'9,17':{item:'archRing'},'25,17':{gold:600,item:'hiPotion'}},
    eventTile:'ev_archivist', eventMob:'archivist', eventDone:'ch9done', onEnter:'ev_archive_enter' },

  canyon:{ name:'붉은 협곡', theme:'ash', tiles:'canyon', bgm:'field', hud:'2부 10장', pal:PAL.canyon,
    src:[ "111111111111111111111111111111111","112222211122222111000222112000001","122000000000022200000222122000001",
          "122000000000722200000222122000001","122000001000022212222222122222221","112000011100022215222228152222281",
          "111001111110011111111111111001111","100002211100022111222221110002221","100002221000022202200000000002221",
          "100002221007022202200000000002221","122222221222222212200000122222221","122222221222222212200001122222221",
          "111001111110011111111111111001111","100000011220000111000001112222211","100000001220000010000000122070001",
          "100000001220000010006000922000001","100003001222222210000000122000001","100000001522222010000000112000011",
          "111111111111111111111111111111111" ], rev:2,
    enc:{ pool:['canyonRaider','emberBat','rockBrute'], rate:0.22, pow:1.08, hpw:1.2 }, respawn:{x:4,y:16},
    npcs:[], warps:[ {x:7,y:17,to:'dunes',tx:30,ty:17,label:'사막'},
            {x:23,y:17,to:'snowpass',tx:14,ty:11,label:'설산',event:'ev_garn',eventFlag:'ch10done'} ],
    loot:{'25,5':{gold:300,item:'hiPotion'},'9,17':{gold:260,item:'hiEther'},'17,5':{item:'heroRing'}},
    eventTile:'ev_garn', eventMob:'garn', eventDone:'ch10done', onEnter:'ev_canyon_enter' },

  snowpass:{ name:'설산 고갯길', theme:'ash', tiles:'snow', bgm:'field', hud:'2부 11장', pal:PAL.snow,
    src:[ "111111111111111111111111111111111","100002221122222211000222112000001","100002220000022200070222022000001",
          "100002220000022200000222022000001","122222221000022212222222122222221","122222211100022112222222112222211",
          "111001111111111111100111111001111","122222221100000010000221112222221","122000001000000010000222122000001",
          "122070001000000010000222122000001","122000001000000012222222122000001","112000001100000012222222152000051",
          "111001111110011111100111111111111","110000001122222211200000122222221","100000001220000002200000000002221",
          "100000001220000002207000000002221","100000001220000012222222100002221","110000001120000012222221100002251",
          "111111111111111111111111111111111" ], rev:2,
    enc:{ pool:['frostWolf','iceWraith','snowSentinel'], rate:0.2, pow:1.08, hpw:1.25 }, respawn:{x:14,y:11},
    npcs:[], warps:[ {x:15,y:11,to:'canyon',tx:22,ty:17,label:'협곡'},
            {x:7,y:17,to:'abbey',tx:2,ty:5,label:'수도원'} ],
    loot:{'31,17':{gold:320,item:'hiPotion'},'25,11':{gold:280,item:'revive'},'31,11':{item:'aegisRing'}},
    onEnter:'ev_snow_enter' },

  abbey:{ name:'설산 수도원', theme:'town', tiles:'abbey', bgm:'town', hud:'2부 11장', pal:PAL.abbey,
    src:[ "1111111111111111","1000000000000001","1011100000011101","1000000300000001",
          "1000000000000001","1000000000000001","1010001001001101","1000000000000001",
          "1000000000000001","1111111101111111","1111111111111111" ],
    enc:null, respawn:{x:3,y:5},
    npcs:[
      {x:10,y:3,color:'#e0e4f0',name:'수도원장 엘다',look:'abbess',lines:[
        say('엘다','미아… 네가 올 줄 알았다. 그리고 무엇을 물을지도.',NPC),
        say('엘다','그래. 나는 알고 있었다. 봉인이 빛을 가두는 그릇이라는 것을. 신전은 대대로 그것을 감춰 왔지.',NPC),
        say('엘다','지하 빙고(남쪽 ▣)에 쐐기가 박혔다. 그걸 뽑고 돌아오거라. 그때 전부 말해 주마.',NPC) ]},
      {x:3,y:7,color:'#f0c27a',name:'수도사',look:'monk',glyph:'◇',shop:['hiPotion','hiEther','revive','starRobe','starCirclet','stormBoots','mercyRobe','clearCirclet','lifeSeed','guardSeed']} ],
    warps:[ {x:1,y:5,to:'snowpass',tx:6,ty:17,label:'설산'},
            {x:8,y:9,to:'crypt',tx:6,ty:5,label:'빙고'},
            {x:14,y:5,to:'capital',tx:2,ty:5,label:'왕도',need:'ch11done',block:'눈보라가 왕도로 가는 길을 막고 있다. 지하 빙고의 쐐기를 먼저 뽑아야 한다.'} ],
    onEnter:'ev_abbey_enter' },

  crypt:{ name:'수도원 지하 빙고', theme:'temple', tiles:'crypt', bgm:'dungeon', hud:'2부 11장', pal:PAL.crypt,
    src:[ "111111111111111111111111111111111","110000001000000112200000112222221","100000001000000012277000022000001",
          "100000001000600092200000022000001","100000001000000012222222122000001","110000001100000112222222152000001",
          "111001111111111111100111111111111","110002211220000511200000100002221","100702221220000012270000000002221",
          "100002221220000012200000000002221","122222221222222212222222122222221","122222221522222811222222122222211",
          "111001111110011111100111111001111","100002221122222111000221122222211","100002220000722200000222122000001",
          "100002220000022200000222122000001","122222221000022212222222122000001","122222221100022212222222152000081",
          "111111111111111111111111111111111" ], rev:2,
    enc:{ pool:['frostWolf','iceWraith','snowSentinel'], rate:0.24, pow:1.12, hpw:1.35 }, respawn:{x:6,y:5},
    npcs:[], warps:[ {x:7,y:5,to:'abbey',tx:8,ty:8,label:'수도원'} ],
    loot:{'25,5':{gold:340,item:'hiEther'},'15,7':{gold:300,item:'revive'},'9,11':{item:'starRobe'},'25,17':{gold:800,item:'hiEther'}},
    eventTile:'ev_frost', eventMob:'frostApostle', eventDone:'ch11done', onEnter:'ev_crypt_enter' },

  capital:{ name:'왕도 아르센', theme:'town', tiles:'capital', bgm:'town', hud:'2부 12장', pal:PAL.capital,
    src:[ "1111111111111111","1000000000000001","1011101001011101","1000000000000001",
          "1000000000030001","1000000000000001","1010011001101101","1000000000000001",
          "1000000000000001","1111111111111111","1111111111111111" ],
    enc:null, respawn:{x:3,y:5},
    npcs:[
      {x:6,y:3,color:'#c0a868',name:'근위대장',look:'guardCaptain',lines:[
        say('근위대장','폐하께서는 쐐기를 받아들이셨다. 쐐기가 있는 한 그림자가 왕도를 건드리지 않는다는 약조였지.',NPC),
        say('근위대장','허나 왕궁 지하(북쪽 ▣)로 내려간 병사들이 돌아오지 않는다. …부탁이다. 확인해 다오.',NPC) ]},
      {x:12,y:7,color:'#d9cdb5',name:'시민',look:'citizen',lines:[
        say('시민','밤이 길어졌어요. 그래도 여긴 마물이 안 들어오니까… 다들 모른 척하는 거죠.',NPC) ]},
      {x:3,y:7,color:'#f0c27a',name:'왕실 무구상',look:'royalDealer',glyph:'◇',shop:['hiPotion','hiEther','revive','dawnSword','dawnStaff','dawnBow','dawnPlate','heroRing','aegisRing','archRing','zephyrRing','frostEdge','stormString','seekerStaff','bulwarkPlate','hunterGloves','vanguardBoots','reaperRing','powerSeed','wisdomSeed','guardSeed','lifeSeed']} ],
    warps:[ {x:1,y:5,to:'abbey',tx:13,ty:5,label:'수도원'},
            {x:8,y:1,to:'palace',tx:6,ty:5,label:'왕궁'},
            {x:14,y:5,to:'sealgrove',tx:6,ty:5,label:'숲',need:'ch12done',block:'성문이 굳게 닫혀 있다. 왕궁 지하의 일을 먼저 매듭지어야 한다.'} ],
    onEnter:'ev_capital_enter' },

  palace:{ name:'왕궁 지하 회랑', theme:'temple', tiles:'palace', bgm:'dungeon', hud:'2부 12장', pal:PAL.palace,
    src:[ "111111111111111111111111111111111","100000011122222211000221122000011","100000000000022200000222122000001",
          "100000000000022200000222122000001","100000001000022212222222122222221","110000001000022211222221152222201",
          "111111111111111111100111111001111","122222211122222111222221112222221","122000000000022200007222022000001",
          "122000000000022200000222022000001","122000001000022210000222122000001","152000081000022210000222112000011",
          "111111111110011111111111111111111","122222251222222110000221110000011","122000000227000000000222100000001",
          "122000000220000000000222900060001","122000001220000012222222100000001","152000081120000011222222110000011",
          "111111111111111111111111111111111" ], rev:2,
    enc:{ pool:['royalShade','palaceGuard','crownPhantom'], rate:0.24, pow:1.06, hpw:1.12 }, respawn:{x:6,y:5},
    npcs:[], warps:[ {x:7,y:5,to:'capital',tx:8,ty:2,label:'왕도'} ],
    loot:{'25,5':{gold:360,item:'hiPotion'},'7,13':{gold:320,item:'hiEther'},'1,17':{item:'zephyrRing'},'1,11':{gold:1000,item:'hiPotion'}},
    eventTile:'ev_crown', eventMob:'crownApostle', eventDone:'ch12done', onEnter:'ev_palace_enter' },

  sealgrove:{ name:'봉인의 숲', theme:'forest', tiles:'sealgrove', bgm:'rift', hud:'2부 13장', pal:PAL.sealgrove,
    src:[ "111111111111111111111111111111111","100000011220000011000222112222211","100000000220000010000222100002221",
          "100000000220000010000222100002221","100003001222222212222222100002221","100000001122222112222222110002251",
          "111111111110011111100111111001111","122222221122222212200000110002221","122000000000022202200000000002221",
          "122000000000022202200000000002221","122000001000022212222222122222221","122000001000022212222221112222211",
          "111001111110011111111111111001111","112222211222222110000001112222221","100002221220000010000000022000001",
          "100002221220000010006000022000001","100002221220000010000000122000001","110002251220000510000000122000011",
          "111111111111111111111111111111111" ], rev:2,
    enc:{ pool:['wedgeBrute','nightWolf','lostVoice'], rate:0.22, pow:0.93, hpw:1.12 }, respawn:{x:4,y:4},
    npcs:[], warps:[ {x:7,y:5,to:'capital',tx:13,ty:5,label:'왕도'},
            {x:23,y:17,to:'riftgate',tx:6,ty:23,label:'균열',event:'ev_lord',eventFlag:'ch13done'} ],
    loot:{'15,17':{gold:380,item:'hiPotion'},'31,5':{gold:340,item:'revive'},'7,17':{gold:900,item:'hiEther'}},
    eventTile:'ev_lord', eventMob:'lord', eventDone:'ch13done', onEnter:'ev_seal_enter' },

  riftgate:{ name:'균열의 문', theme:'rift', tiles:'rift', bgm:'rift', hud:'2부 14장', pal:PAL.rift,
    src:[ "111111111111111111111111111111111","110002221100022112200000112222211","100002221000022212200000022000001",
          "100002221000022212200000022000001","122222221222222212222222122000001","152222281122222515222220112000001",
          "111001111110011111111111111001111","110002221120000112222222122000001","100002220227000000000222022700001",
          "100702220220000000000222022000001","122222221222222210000222122222221","112222211122222211000221122222211",
          "111001111111111111111111111001111","100002211122222211222221112000011","100002221000022202200000022000001",
          "100002221007022202270000022000001","122222221000032212200000122222221","112222211100022212200001122222211",
          "111001111111911111100111111001111","100000001100000111222221122222211","100000001000000012200000122000001",
          "100000001000600012200000122000001","100000001000000012200000122000001","100000001100000015200008152000081",
          "111111111111111111111111111111111" ], rev:2,
    enc:{ pool:['gateShade','riftBrute','voidHerald'], rate:0.26, pow:0.83, hpw:1.08 }, respawn:{x:12,y:16},
    npcs:[], warps:[ {x:7,y:23,to:'sealgrove',tx:22,ty:17,label:'숲'},
            {x:15,y:23,to:'ashfield',tx:6,ty:5,label:'균열',when:'part2Clear'} ], /* 문지기를 쓰러뜨린 뒤에는 그 자리가 저편으로 가는 길 */
    loot:{'17,23':{gold:400,item:'hiEther'},'25,23':{gold:380,item:'revive'},'17,5':{gold:360,item:'hiPotion'},'15,5':{gold:1200,item:'revive'},'1,5':{item:'hiPotion'}},
    eventTile:'ev_gateboss', eventMob:'gatekeeper', eventDone:'ch14done', onEnter:'ev_gate_enter' },
},

/* ================= 2부 시작(타이틀 "2부부터 시작") — 1부를 마친 표준 파티 ================= */
starts:{
  2:()=>{ const gear={ '테리':{weapon:'mithrilSword',armor:'plateArmor',head:'ironHelm',hands:'gauntlet',feet:'leatherBoots',ring:'guardRing'},
                       '카엘':{weapon:'sageStaff',armor:'chainMail',head:'mageHat',ring:'sageRing'},
                       '미아':{weapon:'sageStaff',armor:'chainMail',head:'mageHat',ring:'guardRing'},
                       '코르':{weapon:'stormBow',armor:'chainMail',head:'ironHelm',ring:'powerRing'} };
    party=['테리','카엘','미아','코르'].map(n=>{ const p=MK[n](); while(p.lv<13) levelUp(p); Object.assign(p,gear[n]); return p; });
    gold=800; inventory={potion:6,ether:3,revive:2}; sealsFixed=0; bossStage=3; storyFlags={introDone:true,part1Clear:true}; },
},

/* ================= 이벤트 (7~14장) ================= */
events:{
  /* ---- 7장 다시 온 아침 ---- */
  ev_p2_start:()=>{ storyFlags.p2Started=true; loadArea('arg2',3,3,'down');
    showMsg([
      "— 모두의 픽셀모험 · 제2부 「그림자 군주」 —",
      "세 봉인이 다시 선 지 석 달. 아르겐에는 오랜만의 아침이 이어졌다.",
      say('테리','밭에 싹이 났어. 마을이 정말 돌아오고 있구나.',T),
      say('카엘','…응. 그런데 테리, 제단에서 본 그 그림자 — 잊지 않았지?',K),
      say('코르','"다음엔 내가 직접 가지"였던가. 그런 말 하는 놈은 꼭 온다고.',C),
      "그때, 숨을 헐떡이며 마을로 뛰어든 상인이 외친다.",
      say('살레나 상인','살레나에 — 항구에 검은 쐐기가 떨어졌어요! 빛이, 빛이 빨려 들어가요!',NPC),
      say('미아','쐐기… 여명의 빛을 빨아들이는 거라면, 봉인까지 닿을 거예요.',M),
      say('테리','가자. 동쪽 옛 대로 ▣ 로.',T),
      "— 제7장 「다시 온 아침」 —" ], ()=>{ saveGame(); }); },
  ev_oldroad_enter:()=>{ if(storyFlags.oldroadEntered) return; storyFlags.oldroadEntered=true;
    showMsg([
      "옛 대로 — 살레나로 이어지는 큰길. 길가 곳곳에 보랏빛 쐐기 조각이 박혀 있다.",
      say('코르','마물이 달라졌어. 예전 놈들보다 훨씬 사납다. 풀숲은 조심해.',C),
      say('카엘','길 끝에 큰 기척이 있어. 길목을 지키는 놈일 거야.',K) ]); },
  ev_wedge:()=>{ if(storyFlags.ch7done) return;
    showMsg([
      "길 한복판에 박힌 쐐기 조각 앞을, 갑옷 입은 그림자가 막아선다.",
      say('쐐기 파수대장','군주께서 이르셨다. 봉인을 세운 자들을 이 길로 들이지 말라고.',LORD),
      say('테리','그 군주라는 자에게 전해. 우리가 간다고!',T) ],
      ()=>{ startBattle(['wedgeguard','p2scout','p2scout'],true,{onWin:'ev_wedge_after'}); }); },
  ev_wedge_after:()=>{
    showMsg([
      "파수대장이 흩어지며, 길에 박힌 쐐기 조각이 가루가 된다.",
      say('???','…돌려줘… 우리의 아침을…',  '#8a93ad'),
      say('미아','또 그 목소리예요. 봉인을 세울 때도 들렸던.',M),
      say('카엘','……살레나가 코앞이야. 서두르자.',K),
      "— 제7장 완료 — 길 끝 ▣ 로 나가면 살레나 항이다." ], ()=>{ storyFlags.ch7done=true; saveGame(); }); },

  /* ---- 8장 살레나 항 ---- */
  ev_salena_enter:()=>{ if(storyFlags.salenaEntered) return; storyFlags.salenaEntered=true;
    showMsg([
      "— 제8장 「살레나 항」 —",
      "살레나 항 — 한낮인데도 저녁처럼 어둡다. 등대의 불빛이 실처럼 가늘게 부두 쪽으로 끌려간다.",
      say('코르','무구상 ◇ 이 있군. 룬 장비라… 값은 나가도 지금 우리한텐 필요해.',C),
      say('테리','쐐기는 남쪽 부두 창고 ▣ 야. 준비되면 내려가자.',T) ]); },
  ev_docks_enter:()=>{ if(storyFlags.docksEntered) return; storyFlags.docksEntered=true;
    showMsg([
      "부두 창고 — 바닥에 바닷물이 발목까지 차 있고, 안쪽에서 낮은 노랫소리가 들린다.",
      say('카엘','장치(○) 둘. 수문(▦) 너머에 쐐기가 있어.',K) ]); },
  ev_tide:()=>{ if(storyFlags.ch8done) return;
    showMsg([
      "창고 바닥에 사람 키만 한 검은 쐐기가 박혀 있다. 그 곁에서 푸른 형상이 돌아본다.",
      say('조수의 사도','어서 와. 봉인을 세운 영웅들. 너희가 가둔 빛을, 조금 돌려받는 중이야.',LORD),
      say('테리','가둬? 우린 여명을 되찾은 거야!',T),
      say('조수의 사도','…아무것도 모르는구나. 그럼 몸으로 배워.',LORD) ],
      ()=>{ startBattle(['tidecaller','drowned','drowned'],true,{onWin:'ev_tide_after'}); }); },
  ev_tide_after:()=>{
    showMsg([
      "사도가 물거품으로 흩어지고, 쐐기에 금이 간다. 등대의 빛이 제자리로 돌아온다.",
      say('조수의 사도','쐐기는… 넷이야. 다 뽑아 봐. 그래도 군주께선… 멈추지 않으셔…',LORD),
      say('미아','"가둔 빛"이라고 했어요. 봉인이 빛을 가둔다는 건… 무슨 뜻일까요.',M),
      say('카엘','…동쪽 사막에 옛 기록고가 있어. 봉인에 관한 기록이라면 거기 있을 거야.',K),
      say('코르','넌 그런 걸 참 잘 알아, 카엘.',C),
      "— 제8장 완료 — 살레나 동쪽 성문 ▣ 이 열렸다." ], ()=>{ storyFlags.ch8done=true; saveGame(); }); },

  /* ---- 9장 모래의 기록고 ---- */
  ev_dunes_enter:()=>{ if(storyFlags.dunesEntered) return; storyFlags.dunesEntered=true;
    showMsg([
      "— 제9장 「모래의 기록고」 —",
      "모래 바다 — 끝없는 모래 언덕. 멀리 반쯤 묻힌 석조 건물이 보인다.",
      say('카엘','저게 기록고야. 봉인을 세운 현자들이 남긴 곳.',K),
      say('테리','동쪽 협곡으로 가는 길은 모래 폭풍에 막혔어. 기록고부터 가 보자.',T) ]); },
  ev_archive_enter:()=>{ if(storyFlags.archiveEntered) return; storyFlags.archiveEntered=true;
    showMsg([
      "모래의 기록고 — 벽마다 글자가 새겨진 석판이 늘어서 있다.",
      say('미아','기록판이 아직 읽혀요. 안쪽에도 더 있을 거예요.',M),
      say('카엘','장치(○) 둘로 안쪽 문(▦)을 열어야 해. …두 번째 쐐기도 이 안에 있어.',K) ]); },
  ev_archivist:()=>{ if(storyFlags.ch9done) return;
    showMsg([
      "가장 깊은 방. 거대한 석판 앞에 쐐기가 박혀 있고, 금빛 수호기가 눈을 뜬다.",
      "석판: 『세 봉인은 균열을 막는 문이 아니다. 여명을 이 땅에만 머물게 하는 그릇이다.』",
      say('미아','…그릇? 그럼 빛을 받지 못하는 쪽은—',M),
      say('카엘','미아, 뒤로! 수호기가 움직여!',K) ],
      ()=>{ startBattle(['archivist','archGuard','archGuard'],true,{onWin:'ev_archivist_after'}); }); },
  ev_archivist_after:()=>{
    showMsg([
      "수호기가 멈추고 쐐기가 부서진다. 모래 폭풍이 잦아든다.",
      say('테리','카엘. 석판에 적힌 말, 넌 놀라지 않았어.',T),
      say('카엘','……지금은 쐐기가 먼저야. 남은 건 둘. 다 끝나면 — 말할게.',K),
      say('코르','(…저 녀석도 뭔가 쫓고 있군. 나처럼.)',C),
      "— 제9장 완료 — 사막 끝 ▣ 붉은 협곡으로 가는 길이 열렸다." ], ()=>{ storyFlags.ch9done=true; saveGame(); }); },

  /* ---- 10장 형의 화살 ---- */
  ev_canyon_enter:()=>{ if(storyFlags.canyonEntered) return; storyFlags.canyonEntered=true;
    showMsg([
      "— 제10장 「형의 화살」 —",
      "붉은 협곡 — 절벽 사이로 난 외길. 바위에 화살 한 대가 깊이 박혀 있다.",
      say('코르','……이 깃. 이 매듭.',C),
      say('미아','코르?',M),
      say('코르','형의 화살이야. 가른 — 5년 전, 그림자를 쫓다 사라진 내 형.',C),
      say('코르','암벽문(▦)은 장치(○) 둘로 열려. 형은… 저 너머에 있어.',C) ]); },
  ev_garn:()=>{ if(storyFlags.ch10done) return;
    showMsg([
      "협곡의 끝. 검은 외투의 궁수가 활을 든 채 서 있다.",
      say('가른','많이 컸구나, 코르.',GARN),
      say('코르','형…! 살아 있었어. 그런데 그 모습은 뭐야. 왜 쐐기 곁에 서 있어!',C),
      say('가른','나는 그림자를 쫓다가, 그림자가 무엇인지 봤다. 그리고 스스로 사도가 되었다.',GARN),
      say('가른','돌아가라. 너만은 쏘고 싶지 않다.',GARN),
      say('코르','…못 돌아가. 형을 데리러 왔으니까!',C) ],
      ()=>{ startBattle(['garn','garnShade','garnShade'],true,{onWin:'ev_garn_after'}); }); },
  ev_garn_after:()=>{
    showMsg([
      "가른이 한쪽 무릎을 꿇는다. 그러나 화살은 끝까지 코르의 급소를 비켜 갔다.",
      say('가른','…강해졌구나. 쐐기는 가져가라. 하지만 코르, 너희가 세운 봉인 너머에 무엇이 있는지 — 직접 봐라.',GARN),
      "가른의 모습이 그림자 속으로 녹아 사라진다.",
      say('코르','형!! …젠장.',C),
      say('테리','코르. 같이 찾자. 네 형도, 그 "너머"도.',T),
      say('코르','……그래. 고맙다.',C),
      "— 제10장 완료 — 협곡 끝 ▣ 은 설산으로 이어진다." ], ()=>{ storyFlags.ch10done=true; saveGame(); }); },

  /* ---- 11장 설산 수도원 ---- */
  ev_snow_enter:()=>{ if(storyFlags.snowEntered) return; storyFlags.snowEntered=true;
    showMsg([
      "— 제11장 「설산 수도원」 —",
      "설산 고갯길 — 눈보라 너머로 종소리가 들린다.",
      say('미아','제가 자란 수도원이에요. 엘다 원장님이라면 봉인의 진실을 아실 거예요.',M) ]); },
  ev_abbey_enter:()=>{ if(storyFlags.abbeyEntered) return; storyFlags.abbeyEntered=true;
    showMsg([
      "설산 수도원 — 미아가 자란 곳. 마당의 눈이 치워져 있지 않다.",
      say('미아','원장님은 예배당(북쪽)에 계실 거예요. 먼저 인사드릴게요.',M) ]); },
  ev_crypt_enter:()=>{ if(storyFlags.cryptEntered) return; storyFlags.cryptEntered=true;
    showMsg([
      "수도원 지하 빙고 — 얼음벽 속에 옛 사제들의 석상이 줄지어 서 있다.",
      say('미아','세 번째 쐐기가 이 아래에… 장치(○)는 셋이에요. 전부 눌러야 얼음문(▦)이 열려요.',M) ]); },
  ev_frost:()=>{ if(storyFlags.ch11done) return;
    showMsg([
      "얼음 제단에 쐐기가 박혀 있다. 그 앞에 선 사도는 — 사제복을 입고 있다.",
      say('서리의 사도','미아구나. 원장은 여전히 입을 다물고 있더냐.',LORD),
      say('미아','그 목소리… 로완 사제님? 십 년 전에 실종되신—',M),
      say('서리의 사도','나는 진실을 알리려다 쫓겨났다. 저편의 아이들이 빛 없이 스러지는 것을, 신전은 알고도 덮었지.',LORD),
      say('미아','…그래도 쐐기는 뽑아야 해요. 이쪽 사람들까지 어둠에 잠기게 둘 순 없어요!',M) ],
      ()=>{ startBattle(['frostApostle','iceWraith','iceWraith'],true,{onWin:'ev_frost_after'}); }); },
  ev_frost_after:()=>{
    showMsg([
      "사도가 눈처럼 흩어진다. 마지막 순간, 그는 미아에게 고개를 숙인다.",
      say('서리의 사도','너는… 덮지 마라, 미아.',LORD),
      "수도원으로 돌아오자, 엘다 원장이 기다리고 있다.",
      say('엘다','로완의 말이 옳다. 균열 너머에는 또 하나의 땅이 있고, 그곳 사람들은 빛을 잃었다. 신전은 그것을 죄로 여기면서도 감췄지.',NPC),
      say('미아','…그럼 우리가 세운 봉인은—',M),
      say('엘다','이쪽을 살리고, 저쪽을 버린 것이다. 방금 전갈이 왔다. 빛의 본신전이 함락되었다고.',NPC),
      say('테리','남은 쐐기는 하나. 왕도 아르센이야.',T),
      "— 제11장 완료 — 수도원 동쪽 ▣ 은 왕도로 이어진다." ], ()=>{ storyFlags.ch11done=true; saveGame(); }); },

  /* ---- 12장 왕도 아르센 ---- */
  ev_capital_enter:()=>{ if(storyFlags.capitalEntered) return; storyFlags.capitalEntered=true;
    showMsg([
      "— 제12장 「왕도 아르센」 —",
      "왕도 아르센 — 거리는 멀쩡하다. 그러나 왕궁 첨탑 위에, 가장 큰 쐐기가 박혀 있다.",
      say('코르','마물이 한 마리도 없어. 오히려 그게 더 꺼림칙하군.',C),
      say('카엘','왕이 쐐기를 받아들인 거야. 왕도를 지키는 대가로.',K),
      say('테리','왕실 무구상 ◇ 에서 여명 장비를 판대. 갖추고 왕궁(북쪽 ▣)으로 가자.',T) ]); },
  ev_palace_enter:()=>{ if(storyFlags.palaceEntered) return; storyFlags.palaceEntered=true;
    showMsg([
      "왕궁 지하 회랑 — 돌아오지 않은 근위병들이, 그림자가 되어 복도를 지키고 있다.",
      say('카엘','장치(○) 둘. 옥좌 아래의 문(▦)을 열어야 해.',K) ]); },
  ev_crown:()=>{ if(storyFlags.ch12done) return;
    showMsg([
      "옥좌 아래 깊은 방. 왕관을 쓴 형상이 쐐기에 손을 얹고 있다.",
      say('왕관의 사도','짐은 백성을 지켰다. 쐐기 하나로 왕도가 평안하다면, 그것이 왕의 일이 아니냐.',LORD),
      say('테리','왕도 밖의 사람들은? 살레나는, 수도원은!',T),
      say('왕관의 사도','…왕은 모두를 구할 수 없다. 너희도 그러지 않았더냐. 봉인을 세울 때.',LORD) ],
      ()=>{ startBattle(['crownApostle','palaceGuard','palaceGuard'],true,{onWin:'ev_crown_after'}); }); },
  ev_crown_after:()=>{
    showMsg([
      "왕관이 바닥에 떨어져 구른다. 네 번째 쐐기가 부서진다.",
      say('코르','넷 다 뽑았어. 이걸로 끝인가?',C),
      "그 순간 — 땅이 울리고, 서쪽 하늘이 검게 갈라진다.",
      say('카엘','…아니야. 쐐기는 미끼였어. 우리가 쐐기를 쫓는 동안 그자는—',K),
      say('미아','숲이에요! 첫 번째 봉인이 있는 숲 쪽이에요!',M),
      "— 제12장 완료 — 왕도 동쪽 성문 ▣ 이 열렸다. 봉인의 숲으로!" ], ()=>{ storyFlags.ch12done=true; saveGame(); }); },

  /* ---- 13장 무너지는 봉인 ---- */
  ev_seal_enter:()=>{ if(storyFlags.sealEntered) return; storyFlags.sealEntered=true;
    showMsg([
      "— 제13장 「무너지는 봉인」 —",
      "봉인의 숲 — 석 달 전 되세운 첫 봉인의 숲. 나무들이 검게 물들어 있다.",
      say('테리','봉인석은 숲 끝이야. 서둘러!',T),
      say('카엘','제단 ✦ 이 아직 살아 있어. …쉬어 둬. 이번엔 정말 위험해.',K) ]); },
  ev_lord:()=>{ if(storyFlags.ch13done) return;
    showMsg([
      "봉인석 앞에, 한 사람이 등을 보이고 서 있다. 그림자가 아니다 — 사람의 모습이다.",
      say('그림자 군주','왔구나. 봉인을 되세운 아이들.',LORD),
      say('테리','당신이… 그림자 군주!',T),
      say('그림자 군주','이 봉인을 처음 세운 것은 나다. 그러니 부수는 것도 내 몫이지.',LORD),
      say('카엘','…최초의 수호자.',K),
      say('그림자 군주','막고 싶다면 막아 보아라.',LORD) ],
      ()=>{ startBattle(['lord'],true,{onWin:'ev_lord_after',onLose:'ev_lord_after',loseMsg:'군주에게는 무엇도 닿지 않는다… 이길 수 없는 싸움이었다.'}); }); },
  ev_lord_after:()=>{
    showMsg([
      "(이 싸움은 이길 수 없는 싸움이다 — 이야기는 그대로 이어진다.)",
      "…검도, 주문도, 화살도 닿지 않았다. 일행은 쓰러진 채 올려다볼 수밖에 없다.",
      "군주가 봉인석에 손을 얹는다. 석 달 전 되찾은 여명의 빛이 — 깨진다.",
      say('그림자 군주','미워서가 아니다. 저편에는 내 백성이 있다. 빛 없이 사람의 모습을 잃어 가는.',LORD),
      say('그림자 군주','근원을 되찾으러 간다. 따라오려거든 오너라. 그리고 보아라 — 너희가 무엇을 가두었는지.',LORD),
      "군주가 갈라진 하늘 속으로 사라진다. 숲 너머에, 균열이 문처럼 열려 있다.",
      say('테리','……졌어. 처음으로, 완전히.',T),
      say('미아','그래도 살아 있어요. 일으켜 드릴게요.',M),
      "— 제13장 완료 — 숲 끝 ▣ 에 균열의 문이 열렸다." ], ()=>{ storyFlags.ch13done=true; party.forEach(p=>{p.alive=true;p.hp=p.maxhp;p.mp=p.maxmp;}); saveGame(); }); },

  /* ---- 14장 균열로 ---- */
  ev_gate_enter:()=>{ if(storyFlags.gateEntered) return; storyFlags.gateEntered=true;
    showMsg([
      "— 제14장 「균열로」 —",
      "균열의 문 — 하늘이 찢어진 자리. 문 앞에 군주가 남긴 그림자가 버티고 있다.",
      say('카엘','…다들, 들어 줘. 약속했지. 전부 말하겠다고.',K),
      say('카엘','내 가문은 봉인을 관리해 온 집안이야. 봉인이 빛을 가두는 그릇이라는 것도, 저편에 사람이 있다는 것도 — 난 처음부터 알고 있었어.',K),
      say('테리','……왜 말하지 않았어.',T),
      say('카엘','말하면 네가 봉인을 세우지 못할 것 같았어. 네 마을이 눈앞에서 죽어 가는데. …미안해.',K),
      say('코르','(한숨) 다들 뭔가 하나씩은 숨기고 살지. 지금 중요한 건 저 문이야.',C),
      say('테리','…나중에 한 대만 맞아. 지금은 같이 가자, 카엘.',T),
      say('카엘','…응.',K),
      "장치(○) 셋을 눌러 안쪽 문(▦)을 열자. 제단 ✦ 은 문 바로 뒤에 있다." ]); },
  ev_gateboss:()=>{ if(storyFlags.ch14done) return;
    showMsg([
      "균열 바로 앞. 군주와 똑같은 윤곽의 그림자가 길을 막는다.",
      say('문지기','주인께서 이르셨다. 따라올 자격이 있는지, 내가 가늠하라고.',LORD),
      say('테리','자격은 우리가 정해. 전원 — 간다!',T) ],
      ()=>{ startBattle(['gatekeeper','gateShade','gateShade'],true,{onWin:'ev_gate_after'}); }); },
  ev_gate_after:()=>{ playBGM('field');
    showMsg([
      {t:"문지기가 흩어지고, 균열이 일행 앞에 온전히 열린다. 그 너머는 — 빛 한 점 없는 하늘.",pic:'sc_end2'},
      Object.assign(say('미아','저편에도 땅이 있어요. 집도… 길도 보여요.',M),{pic:'sc_end2'}),
      Object.assign(say('코르','형이 말한 "너머"가 저기군.',C),{pic:'sc_end2'}),
      Object.assign(say('카엘','들어가면 돌아올 길은 없을지도 몰라.',K),{pic:'sc_end2'}),
      Object.assign(say('테리','봉인을 세운 건 우리야. 그게 뭘 가뒀는지 — 우리 눈으로 봐야 해.',T),{pic:'sc_end2'}),
      {t:"네 사람은 서로를 돌아보고, 균열 안으로 걸음을 내디딘다.",pic:'sc_end2'},
      "— 모두의 픽셀모험 · 제2부 「그림자 군주」 끝 —",
      '걸린 시간 '+fmtTime(playSec)+' · 그중 전투 '+fmtTime(battleSec)+' · 전투 '+fights+'번',
      "이어서 제3부 「균열 너머」가 시작됩니다." ],
      ()=>{ storyFlags.ch14done=true; storyFlags.part2Clear=true; saveGame(); partEndAd(()=>{ runEvent('ev_p3_start'); saveGame(); }); }); }, // 첫 화면으로 나가지 않고 바로 3부로 이어진다
},
});
})();
