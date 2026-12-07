/* 모두의 픽셀모험 — 시즌 2 「떨어진 빛들」 제3부 「끝이 있는 빛」 데이터 (시즌 2의 15~21장, 결말까지)
   게임 안에서는 "6부"로 다룬다(partLabel 이 「시즌 2 · 3부」로 보여 준다). 기존 네 사람의 3차 전직과 그 기술이 여기 들어 있다.
   지도는 tools/s2build.cjs 가 짓는다(아래 S2GEO 사이). 마물 그림은 이미 있는 그림을 빌려 쓴다(pic).
   숫자(체력·공격·가격)는 앞 부의 곡선을 이어 잡은 값이고, 실제 플레이로 맞춘 값이 아니다. */
(function(){
"use strict";
const T='#7cc4ff', K='#c79bff', M='#9fe8c4', C='#f0c27a', LORD='#c0708a', NPC='#d9cdb5', SANA='#7fd6d0', NURI='#d8b04a', KAL='#c9a24a', STAR='#bfe6f2', RAN='#a8d8e0';
const say=(n,t,c)=>({n,t,c});
const pw=(b,k)=>Math.pow(b,k);
function reg(ch,m){ m=m||{}; const c=ch-22; return {
  hp:Math.round(1640*pw(1.10,c)*(m.hp||1)), atk:Math.round(204*pw(1.045,c)*(m.atk||1)), mag:Math.round(150*pw(1.045,c)*(m.mag||1)),
  def:Math.round((48+1.5*c)*(m.def||1)), spd:(m.spd||11)+7+Math.floor(c/2), exp:Math.round(940*pw(1.15,c)*(m.exp||1)), gold:Math.round(250*pw(1.08,c)*(m.gold||1)) }; }
function bos(ch,hp,m){ m=m||{}; const c=ch-22, a=Math.round(204*pw(1.045,c)*0.67*(m.atk||1)); return {
  hp, atk:a, mag:Math.round(a*0.89), def:Math.round(52+1.5*c), spd:(m.spd||10)+7+Math.floor(c/2), exp:Math.round(6500*pw(1.15,c)), gold:Math.round(2500*pw(1.08,c)), boss:true }; }
const PAL={
  town:  { bg:'#0a0c12', floor:'#363c46', wall:'#1e242c', grass:'#3a5466', altar:'#2a3a66', boss:'#5a2a3a', chest:'#3a2e1a', detail:'rgba(255,214,160,.10)', roof:'#586878', roof2:'#4a5a68' },
  tower: { bg:'#05070c', floor:'#283040', wall:'#10151e', grass:'#2e4866', altar:'#2a3a66', boss:'#3a5a8a', chest:'#3a2e1a', detail:'rgba(191,230,242,.11)', rock:'#2c3648', rock2:'#242c3c' },
  brass: { bg:'#060608', floor:'#26282e', wall:'#0f1014', grass:'#2c3c4c', altar:'#2a3a66', boss:'#6a5216', chest:'#3a2e1a', detail:'rgba(201,162,74,.11)', rock:'#2b2f37', rock2:'#23272d' },
  sky:   { bg:'#04060e', floor:'#26304a', wall:'#0c1220', grass:'#2c4a78', altar:'#2a3a66', boss:'#4a4a8a', chest:'#3a2e1a', detail:'rgba(200,220,255,.12)', rock:'#2a3450', rock2:'#222b42', tuft:'#b8d0ff' },
  sun:   { bg:'#030305', floor:'#1e1c24', wall:'#0a090e', grass:'#32283c', altar:'#2a3a66', boss:'#5a2a5a', chest:'#3a2e1a', detail:'rgba(255,200,120,.08)', rock:'#24222c', rock2:'#1c1a22' },
  dawn:  { bg:'#12100c', floor:'#4a4438', wall:'#2a261e', grass:'#5a6a4a', altar:'#2a3a66', boss:'#5a2a3a', chest:'#3a2e1a', detail:'rgba(255,224,170,.14)', roof:'#8a6a4a', roof2:'#7a5c40' },
};
const TOWN=[ "1111111111111111","1000000000000001","1011100100111101","1000000000000001","1000000000030001","1000000000000001",
             "1010001100110001","1000000000000001","1000000000000001","1111111101111111","1111111111111111" ];
/* S2GEO-BEGIN (자동 생성: node tools/s2build.cjs — 손으로 고치지 말 것) */
const GEO={
 tower1:{"at":{"1":[32,2],"2":[32,14]},"arrive":{"1":[33,2],"2":[33,14]},"chests":[[2,2],[32,6],[20,10]],"src":["111111111111111111111111111111111111","111111111111111111111111111111111111","115000002222000000700000222200300011","110000002222000000070000222200000011","110011111111111111111111111111111111","110011111111111111111111111111111111","110000222200007000000000222200005011","110000222200000700000000222200000011","111111111111111111111111111111110011","111111111111111111111111111111110011","110022220000700000005000000022000011","110022220000070000000000000022000011","110011111111111111111111111111111111","110011111111111111111111111111111111","110000007000000000222200000066000011","110000000700000000222200000066000011","111111111111111111111111111111111111","111111111111111111111111111111111111","111111111111111111111111111111111111","111111111111111111111111111111111111","111111111111111111111111111111111111","111111111111111111111111111111111111"],"respawn":{"x":33,"y":3}},
 tower2:{"at":{"1":[2,18],"2":[32,2]},"arrive":{"1":[3,18],"2":[33,2]},"chests":[[2,2],[32,10],[6,14],[20,18]],"src":["111111111111111111111111111111111111","111111111111111111111111111111111111","115000000022220000990000660000000011","110000000022220000990000660000000011","111111110011111100111111111111111111","111111110011111100111111111111111111","110000000022001180000022220000000011","110000000022001100000022220000000011","110011111111001111111111111100110011","110011111111001111111111111100110011","110011000022220000000000000000115011","110011000022220000000000000000110011","110011001111111100111111111100111111","110011001111111100111111111100111111","110011500000220000110000002200000011","110011000000220000110000002200000011","110011111111111100110011111111110011","110011111111111100110011111111110011","110030000022220000115000000080000011","110000000022220000110000000000000011","111111111111111111111111111111111111","111111111111111111111111111111111111"],"respawn":{"x":3,"y":19}},
 tower3:{"at":{"1":[32,2],"2":[14,10]},"arrive":{"1":[33,2],"2":[15,10]},"chests":[[4,2],[28,6],[12,10],[32,18]],"src":["111111111111111111111111111111111111","111111111111111111111111111111111111","110050000022220000000022220000300011","110000000022220000000022220000000011","110011111111111111111111111111110011","110011111111111111111111111111110011","110011002200007000000022000050110011","110011002200000700000022000000110011","110011001111111111111111111100110011","110011001111111111111111111100110011","110000001100500000006600001100110011","110000001100000000006600001100110011","111111001111111111111111001100110011","111111001111111111111111001100110011","110000002200000000002222000000110011","110000002200000000002222000000110011","110011111111111111111111111111110011","110011111111111111111111111111110011","110000000000222200000000220000005011","110000000000222200000000220000000011","111111111111111111111111111111111111","111111111111111111111111111111111111"],"respawn":{"x":33,"y":3}},
 tower4:{"at":{"1":[32,2],"2":[4,18]},"arrive":{"1":[33,2],"2":[5,18]},"chests":[[18,2],[28,6],[2,18],[32,18]],"src":["111111111111111111111111111111111111","111111111111111111111111111111111111","110080110022220000501100220000300011","110000110022220000001100220000000011","111100110011111111001100111111110011","111100110011111111001100111111110011","112200000011000000001100000050110011","112200000011000000001100000000110011","111100111111001100111111111100110011","111100111111001100111111111100110011","110000700000001100000022220000110011","110000070000001100000022220000110011","111100111111111100111111111111110011","111100111111111100111111111111110011","110000000022220000110080002200000011","110000000022220000110000002200000011","111111111111111100111111111100111111","111111111111111100111111111100111111","115000000066000099000000222200005011","110000000066000099000000222200000011","111111111111111111111111111111111111","111111111111111111111111111111111111"],"respawn":{"x":33,"y":3}},
 granary:{"at":{"1":[32,2]},"arrive":{"1":[33,2]},"chests":[[2,2],[28,6],[32,14],[2,18]],"E":[10,6],"src":["111111111111111111111111111111111111","111111111111111111111111111111111111","115000002222000011000000222200300011","110000002222000011000000222200000011","111100111111110011001100111111110011","111100111111110011001100111111110011","110000000000110000001100000050110011","110000000000110000001100000000110011","110011111100111111001111111100110011","110011111100111111001111111100110011","110011000000002200007000002200000011","110011000000002200000700002200000011","110011001111111111001111111100111111","110011001111111111001111111100111111","112200000000006611000000222200005011","112200000000006611000000222200000011","111111111111110011001111111111110011","111111111111110011001111111111110011","115000000022220000000000220000000011","110000000022220000000000220000000011","111111111111111111111111111111111111","111111111111111111111111111111111111"],"respawn":{"x":33,"y":3}},
 starstair:{"at":{"1":[32,2],"2":[2,14]},"arrive":{"1":[33,2],"2":[3,14]},"chests":[[4,2],[28,6],[32,14]],"E":[12,10],"src":["111111111111111111111111111111111111","111111111111111111111111111111111111","110050000000222200000000222200000011","110000000000222200000000222200000011","110011110011111100111111110011110011","110011110011111100111111110011110011","110000110000220000110022220050110011","110000110000220000110022220000110011","111100110011111100110011111100110011","111100110011111100110011111100110011","110022220000001100000000220000000011","110022220000001100000000220000000011","110011111100111111001111111100111111","110011111100111111001111111100111111","110000000022000000000000222200005011","110000000022000000000000222200000011","111111111111111111111111111111111111","111111111111111111111111111111111111","111111111111111111111111111111111111","111111111111111111111111111111111111","111111111111111111111111111111111111","111111111111111111111111111111111111"],"respawn":{"x":33,"y":3}},
 skyshore:{"at":{"1":[32,2],"2":[2,18]},"arrive":{"1":[33,2],"2":[3,18]},"chests":[[16,2],[8,6],[32,10],[16,14]],"src":["111111111111111111111111111111111111","111111111111111111111111111111111111","110070000000220050110000222200300011","110007000000220000110000222200000011","110011111111001100110011001111110011","110011111111001100110011001111110011","110000005011001100000011001100000011","110000000011001100000011001100000011","111111110011001111111111001100111111","111111110011001111111111001100111111","110022000011000022220000001100005011","110022000011000022220000001100000011","110011111111001111110011111111110011","110011111111001111110011111111110011","110000000000000050110000002222000011","110000000000000000110000002222000011","111111001111111100110011111111110011","111111001111111100110011111111110011","110066000022220000700000220000000011","110066000022220000070000220000000011","111111111111111111111111111111111111","111111111111111111111111111111111111"],"respawn":{"x":33,"y":3}},
 skysea:{"at":{"1":[2,18],"2":[32,6]},"arrive":{"1":[3,18],"2":[33,6]},"chests":[[2,10],[24,14],[20,18]],"E":[16,6],"H":[28,10],"src":["111111111111111111111111111111111111","111111111111111111111111111111111111","111111111111111111111111111111111111","111111111111111111111111111111111111","111111111111111111111111111111111111","111111111111111111111111111111111111","110000222200001100000000000000000011","110000222200001100000000000000000011","110011111111001111111111001100111111","110011111111001111111111001100111111","115000220000002222000000001100002211","110000220000002222000000001100002211","111111110011001111111111001111110011","111111110011001111111111001111110011","110000000011001100000011500000000011","110000000011001100000011000000000011","110011111111001100110011111111001111","110011111111001100110011111111001111","110000222200000000115000002222000011","110000222200000000110000002222000011","111111111111111111111111111111111111","111111111111111111111111111111111111"],"respawn":{"x":3,"y":19}},
 blacksun:{"at":{"1":[2,2]},"arrive":{"1":[3,2]},"chests":[[2,6],[6,10],[30,18]],"src":["111111111111111111111111111111111111","111111111111111111111111111111111111","110030000000222200000000222200000011","110000000000222200000000222200000011","111111111111111111111111111111110011","111111111111111111111111111111110011","115000002222000000000000700011000011","110000002222000000000000070011000011","110011111111111111111111110011002211","110011111111111111111111110011002211","110011500000660000222200110011002211","110011000000660000222200110011002211","110011111111111111111100110011000011","110011111111111111111100110011000011","110022000000700000000000110011001111","110022000000070000000000110011001111","110011111111111111111111110011000011","110011111111111111111111110011000011","110000000022220000000022000000500011","110000000022220000000022000000000011","111111111111111111111111111111111111","111111111111111111111111111111111111"],"respawn":{"x":3,"y":3}}
};
/* S2GEO-END */
function into(id,m){ const q=GEO[id].arrive[m]; return {to:id,tx:q[0],ty:q[1]}; }
function area(id,o){ const G=GEO[id], warps=Object.keys(o.warps||{}).map(k=>{ const w=o.warps[k], p=G.at[k], tm=String(w.to).split(':'), r=tm[1]?into(tm[0],tm[1]):{to:w.to,tx:w.tx,ty:w.ty};
    r.x=p[0]; r.y=p[1]; r.label=w.label; for(const f of ['need','block','when','event','eventFlag']) if(w[f]) r[f]=w[f]; return r; });
  const loot={}; G.chests.forEach((c,i)=>{ loot[c[0]+','+c[1]]=(o.loot||[])[i]||{gold:2000,item:'elixir'}; });
  const a=Object.assign({theme:'temple',bgm:'s2dungeon',cold:1,npcs:[],respawn:G.respawn,src:G.src,rev:1},o,{warps,loot}); if(G.ice) a.ice=G.ice; return a; }
const shopBase=['megaPotion','megaEther','revive','elixir'], seeds=['powerSeed','wisdomSeed','guardSeed','lifeSeed'];
/* 탑의 층마다 한 사람이 제 몫의 그림자와 마주하고, 이긴 뒤 3차 전직한다 */
function ascend(name){ const p=memberOf(name), got=p?advance3(p):null; return got?(name+' — 「'+jobName(p)+'」(으)로 나아갔다!  '+got.join(' · ')):(name+'의 눈빛이 달라졌다.'); }

definePart(6,{

talks:{
  s2t15:{ch:37,when:'p6Started',title:'탑 아래의 밤',lines:[
    ['코르','저 탑, 층마다 이름이 붙어 있다며.'],
    ['여울','끝나지 못한 작별, 낫지 않은 상처, 지키지 못한 약속, 부르지 못한 이름. 칼릭이 삼백 해 동안 모은 것들이야.'],
    ['미아','…멈춘 사람들이 끝내지 못한 것들이네요.'],
    ['사나','우리 것도 있을까.'],
    ['카엘','있을 거야. 끝내지 못한 게 없는 사람은 없으니까.'],
    ['테리','그럼 올라가면서 하나씩 끝내면 되겠네.'] ]},
  s2t17:{ch:39,when:'s2c16done',title:'이름',lines:[
    ['테리','탑 꼭대기에서 수집관이 내 이름을 불렀어. 그런데 대답이 안 나오더라.'],
    ['미아','왜요?'],
    ['테리','고향이 불탄 날, 아무도 이름을 못 불렀거든. 부를 틈이 없었지. 그게 아직 거기 있었나 봐.'],
    ['코르','지금은?'],
    ['테리','지금은 부를 사람이 다섯이나 있잖아. 그래서 벨 수 있었어.'],
    ['사나','…여섯이야. 란도 넣어.'] ]},
  s2t20:{ch:42,when:'s2c19done',title:'하늘 바다에서',lines:[
    ['카엘','저기 봐. 멀리 떠 있는 것. 금빛 하나, 붉은빛 하나.'],
    ['여울','한낮이랑 노을이네. 조각이 더 있었구나.'],
    ['카엘','칼릭이 그랬지. 「나는 모으는 손 가운데 하나였을 뿐」이라고.'],
    ['코르','그 말은 손이 더 있다는 거잖아.'],
    ['미아','…오늘은 저것까지 걱정하지 말아요. 오늘은 아침을 찾으러 온 거니까.'],
    ['테리','그래. 한 번에 하나씩.'] ]},
},

goals:{6:[
  ['s2c15done','탑 아래 야영지에서 채비하고, ▣ 서리탑 1층과 2층을 오르자'],
  ['s2c16done','▣ 서리탑 3층과 4층을 올라 셋째 수집관을 쓰러뜨리자'],
  ['s2c17done','탑 중턱 쉼터의 서쪽 ▣ 곳간에서 칼릭이 거둔 것을 확인하자'],
  ['s2c18done','쉼터 북쪽 ▣ 별의 계단을 올라 하늘 바다의 기슭으로 가자'],
  ['s2c19done','하늘 바다의 기슭에서 칼릭과 맞서자'],
  ['part6Clear','하늘 바다를 건너 ▣ 검은 해의 속으로 들어가자'],
], 7:[
  ['s2After','멈춘 땅에 첫 아침이 왔다 — 숨은 강적과 아직 멈춘 것들을 찾아보자'],
]},

elites:{ granary:{x:GEO.granary.E[0],y:GEO.granary.E[1],id:'threeHundred',lv:54}, skysea:{x:GEO.skysea.E[0],y:GEO.skysea.E[1],id:'lostStar',lv:58} },

enemies:{
  threeHundred:{elite:'granary',name:'삼백 해 묵은 것',...bos(39,90000,{atk:1.45}),color:'#6a5a2a',weak:'fire',look:'golem',big:2,palx:{g:'#6a5a2a',G:'#3a3214',l:'#c9a24a',e:'#8ff0ff'},atkFx:'smash',moves:['esmash','eslow','eaoe','echarge','eblast','edrain'],enrage:0.4},
  lostStar:    {elite:'skysea',name:'길 잃은 별',...bos(41,100000,{atk:1.45,spd:16}),color:'#bfe6f2',weak:'holy',look:'gale',big:2,palx:{a:'#bfe6f2',A:'#6a9ac0',l:'#ffffff',e:'#ffd54a'},atkFx:'dark',moves:['emagic','efreeze','eflurry','echarge','eblast','ecurse']},
  /* 15장 — 서리탑 1층 「끝나지 못한 작별」 · 2층 「낫지 않은 상처」 */
  waveShade:   {name:'손 흔드는 그림자',...reg(37,{mag:1.1}),aiMagic:0.5,color:'#8aa0b8',pic:'stillSpray',palx:{f:'#8aa0b8',F:'#5a708a',l:'#c8d8e8'}},
  openDoor:    {weak:'bolt',name:'닫히지 않는 문',...reg(37,{hp:1.3,def:1.3,spd:8}),color:'#7a6048',pic:'collectorHand',palx:{f:'#7a6048',F:'#4a3a2a',l:'#b89a78'}},
  footEcho:    {aiSlow:0.3,name:'남은 발소리',...reg(37,{hp:.85,spd:19}),color:'#a8b0bc',pic:'blizzardWisp',palx:{f:'#a8b0bc',F:'#6a7280',l:'#e0e6ee'}},
  farewellEcho:{atkFx:'dark',weak:'holy',moves:['emagic','ecurse','efreeze','echarge','eblast','edrain'],enrage:0.4,name:'작별의 잔상',...bos(37,70000),color:'#8aa0b8',look:'phantom',big:2,palx:{p:'#8aa0b8',P:'#4a607a',e:'#ffffff'}},
  redFrost:    {weak:'fire',name:'붉은 서리',...reg(37,{mag:1.15}),aiPoison:0.4,color:'#b85a5a',pic:'stillSpray',palx:{f:'#b85a5a',F:'#7a3030',l:'#f0a8a8'}},
  arrowSwarm:  {weak:'arrow',name:'부러진 화살 떼',...reg(37,{hp:.8,spd:20,atk:1.1}),color:'#8a6a48',pic:'frostGull',palx:{f:'#8a6a48',F:'#5a4228',l:'#c8a880'}},
  bandageShade:{undying:1,name:'붕대 그림자',...reg(37,{hp:1.1}),color:'#d8ceb8',pic:'frostHusk',palx:{f:'#d8ceb8',F:'#9a907a',l:'#ffffff'}},
  unhealedWound:{atkFx:'claw',weak:'holy',moves:['eflurry','evenom','eatk','echarge','eblast','esmash'],enrage:0.4,name:'낫지 않는 상처',...bos(37,74000,{spd:12}),color:'#8a3030',look:'brute',big:2,palx:{b:'#8a3030',B:'#4a1616',l:'#f0a8a8',e:'#ffe9a0'}},
  /* 16장 — 서리탑 3층 「지키지 못한 약속」 · 4층 「부르지 못한 이름」 */
  tornOath:    {name:'찢긴 서약서',...reg(38,{mag:1.15}),aiMagic:0.6,color:'#d8ceb0',pic:'dustShade'},
  stillHourglass:{aiSlow:0.35,name:'멈춘 모래시계',...reg(38,{hp:1.1}),color:'#c8a868',pic:'sandGale'},
  emptyChair:  {undying:1,name:'빈 의자',...reg(38,{hp:1.25,spd:8}),color:'#6a4a6a',pic:'crownPhantom'},
  thirtyMore:  {atkFx:'dark',weak:'bolt',moves:['emagic','ecurse','echarge','eblast','eslow','eaoe'],enrage:0.4,name:'「서른 해만 더」',...bos(38,78000),color:'#5a4a9a',pic:'oathEcho',look:'phantom',big:1},
  namelessEcho:{aiFreeze:0.3,name:'이름 없는 메아리',...reg(38,{mag:1.2}),aiMagic:0.6,color:'#6a6a9a',pic:'lostVoice'},
  erasedFace:  {undying:1,name:'지워진 얼굴',...reg(38,{hp:1.1}),color:'#a8a8b0',pic:'formless'},
  collectorShadow:{weak:'bolt',name:'수집관의 그림자',...reg(38,{hp:1.2,def:1.25,atk:1.1}),color:'#1a1a22',pic:'collectorHand',palx:{f:'#1a1a22',F:'#0c0c12',l:'#c9a24a'}},
  nameCollector:{atkFx:'dark',weak:'bolt',moves:['eatk','ecurse','efreeze','echarge','eblast','edrain','eflurry'],enrage:0.4,name:'이름의 수집관',...bos(38,84000,{spd:12}),color:'#1e1e28'},
  /* 17장 — 곳간 */
  timeMoth:    {weak:'fire',name:'시간 좀벌레',...reg(39,{hp:.8,spd:20}),color:'#c8a868',pic:'lampMoth'},
  oldYearLump: {name:'묵은 해 덩어리',...reg(39,{hp:1.4,spd:8}),color:'#6a5a6a',pic:'valeBrute'},
  granaryScale:{weak:'bolt',name:'곳간 저울',...reg(39,{mag:1.2}),aiMagic:0.6,color:'#c9a24a',pic:'reapLantern',palx:{f:'#8a6a22',F:'#5a4412',l:'#f0d078'}},
  /* 18장 — 별의 계단 */
  starDust:    {aiFreeze:0.3,weak:'fire',name:'별 부스러기',...reg(40,{hp:.85,mag:1.2}),aiMagic:0.6,color:'#bfe6f2',pic:'ashWisp'},
  constelGuard:{weak:'bolt',name:'별자리 수호상',...reg(40,{hp:1.35,def:1.2,spd:8}),color:'#6a8ac8',pic:'boneWarden',palx:{f:'#6a8ac8',F:'#40588a',l:'#c8dcff'}},
  kalikGuard:  {weak:'bolt',name:'칼릭의 근위',...reg(40,{hp:1.25,def:1.3,atk:1.1}),color:'#c9a24a',pic:'collectorHand',palx:{f:'#c9a24a',F:'#7a6020',l:'#fff0b8'}},
  /* 19장 — 하늘 바다의 기슭 · 하늘 바다 */
  lightHand:   {undying:1,name:'빛 먹는 손',...reg(41,{mag:1.2}),aiMagic:0.5,color:'#3a2a5a',pic:'voidling'},
  shardWarden: {weak:'bolt',name:'조각 파수',...reg(41,{hp:1.2,def:1.2}),color:'#f0d890',pic:'fadedGuard'},
  kalik:       {atkFx:'dark',weak:'bolt',moves:['eatk','efreeze','ecurse','echarge','eblast','edrain','eflurry','eslow'],enrage:0.45,name:'모든 빛의 주인 칼릭',...bos(41,110000,{spd:13}),color:'#c9a24a'},
  waterShade:  {aiFreeze:0.25,name:'물 위의 그림자',...reg(42,{spd:17}),color:'#3a4a8a',pic:'underIce',palx:{f:'#3a4a8a',F:'#222e5a',l:'#a8b8f0'}},
  driftShard:  {weak:'holy',name:'떠도는 빛 조각',...reg(42,{hp:.9,mag:1.25}),aiMagic:0.6,color:'#e8f0ff',pic:'mirrorWisp'},
  sunCrumb:    {weak:'ice',name:'해 부스러기',...reg(42,{hp:.9,atk:1.15,spd:19}),color:'#ffd54a',pic:'emberWisp'},
  /* 20장 — 검은 해의 속 */
  swallowedLight:{weak:'holy',name:'삼킨 빛',...reg(42,{hp:1.1,mag:1.2}),aiMagic:0.5,color:'#3a2a4a',pic:'famineBit'},
  backTime:    {aiSlow:0.35,weak:'holy',name:'거꾸로 흐르는 시간',...reg(42,{spd:20}),aiMagic:0.5,color:'#6a4a8a',pic:'famineEye'},
  blackFlame:  {undying:1,weak:'ice',name:'검은 불꽃',...reg(42,{atk:1.15}),color:'#2a1a2a',pic:'oathWisp'},
  blackSun:    {atkFx:'dark',weak:'holy',moves:['eaoe','ecurse','efreeze','echarge','eblast','edrain','eflurry'],enrage:0.4,name:'검은 해',...bos(42,96000),color:'#1a1420'},
  blackSunCore:{atkFx:'dark',weak:'holy',moves:['emagic','echarge','eblast','ecurse','eflurry','eslow','esmash','efreeze'],enrage:0.45,name:'검은 해의 알맹이',...bos(42,120000,{spd:14}),color:'#3a2a5a'},
},

/* 3차 전직 — 처음 직업마다 하나. 2차 직업의 기술은 그대로 두고 그 위에 얹는다 */
jobs3:{
  dawnKnight:{base:'검사',  name:'새벽의 기사',    col:'#ffe9a8', bonus:{hp:70,atk:14,def:10}},
  starBinder:{base:'주술사',name:'별을 잇는 자',  col:'#d8c8ff', bonus:{mag:20,mp:35}},
  mornPriest:{base:'치유사',name:'아침의 사제',    col:'#c8ffe4', bonus:{mag:14,mp:30,hp:40}},
  farEye:    {base:'궁수',  name:'먼 눈',          col:'#ffe0a8', bonus:{atk:18,spd:8}},
},
skills:{
  dawnCleave: {name:'새벽 가르기',fx:'heavy',mp:24,kind:'phys',power:3.6,target:'enemy',msg:'의 새벽 가르기!',desc:'단일 ×3.6'},
  starThread: {name:'별 잇기',    fx:'firestorm',el:'tri',mp:30,kind:'magic',power:3.0,target:'allEnemies',msg:'의 별 잇기!',desc:'전체 ×3 약점 자동'},
  morningBell:{name:'아침 종',    fx:'heal',mp:28,kind:'healAll',pct:0.6,cleanse:1,target:'allAllies',msg:'의 아침 종!',desc:'전원 HP 60% 회복 +해제'},
  farShot:    {name:'먼 눈의 화살',fx:'double',mp:22,kind:'phys',power:2.2,hits:2,sure:1,target:'enemy',msg:'의 먼 눈의 화살!',desc:'단일 ×2.2 2회 확정 치명'},
},
learn:{ dawnKnight:[{lv:0,id:'dawnCleave'}], starBinder:[{lv:0,id:'starThread'}], mornPriest:[{lv:0,id:'morningBell'}], farEye:[{lv:0,id:'farShot'}] },

equip:{
  /* 14단계(새벽녘) — 탑 아래 야영지 */
  gloamSword:{name:'새벽녘검',       slot:'weapon',cls:['검사'],atk:92,price:9400},
  gloamStaff:{name:'새벽녘 지팡이',  slot:'weapon',cls:['주술사','치유사'],mag:92,price:9400},
  gloamBow:  {name:'새벽녘궁',       slot:'weapon',cls:['궁수'],atk:92,price:9400},
  gloamSpear:{name:'새벽녘 작살',    slot:'weapon',cls:['창술사'],atk:93,price:9400},
  gloamFlask:{name:'새벽녘 약병',    slot:'weapon',cls:['연금술사'],mag:93,price:9400},
  gloamPlate:{name:'새벽녘 갑주',    slot:'armor',def:59,price:8400},
  gloamRobe: {name:'새벽녘 로브',    slot:'armor',def:37,mag:23,price:8200},
  gloamHelm: {name:'새벽녘 투구',    slot:'head',def:32,price:4800},
  /* 15단계(첫빛) — 탑 중턱 쉼터 */
  firstSword:{name:'첫빛검',         slot:'weapon',cls:['검사'],atk:100,price:10800},
  firstStaff:{name:'첫빛 지팡이',    slot:'weapon',cls:['주술사','치유사'],mag:100,price:10800},
  firstBow:  {name:'첫빛궁',         slot:'weapon',cls:['궁수'],atk:100,price:10800},
  firstSpear:{name:'첫빛 작살',      slot:'weapon',cls:['창술사'],atk:101,price:10800},
  firstFlask:{name:'첫빛 약병',      slot:'weapon',cls:['연금술사'],mag:101,price:10800},
  firstPlate:{name:'첫빛 갑주',      slot:'armor',def:64,price:9600},
  firstRobe: {name:'첫빛 로브',      slot:'armor',def:40,mag:25,price:9400},
  firstHelm: {name:'첫빛 투구',      slot:'head',def:35,price:5400},
  /* 보스·숨은 강적·녹인 것의 고유 장비 */
  wavingGlove:{name:'손 흔들던 장갑',  slot:'hands',def:15,mag:8,fx:'healUp',uniq:1,price:0},
  scarBand:   {name:'흉터 가린 붕대',  slot:'ring',atk:12,spd:6,fx:'lifeSteal',uniq:1,price:0},
  oathPage:   {name:'마저 쓴 서약서',  slot:'ring',mag:14,def:4,fx:'mpSave',uniq:1,price:0},
  nameTag:    {name:'되찾은 이름표',   slot:'ring',atk:10,mag:10,def:6,spd:6,fx:'endure',uniq:1,price:0},
  kalikSeal:  {name:'재상의 인장',     slot:'ring',atk:12,mag:12,def:8,fx:'goldUp',uniq:1,price:0},
  mixedLight: {name:'섞인 두 빛',      slot:'ring',atk:14,mag:14,def:10,spd:10,fx:'dawn',uniq:1,price:0},
  oldYear:    {name:'삼백 해의 추',    slot:'weapon',cls:['검사'],atk:106,fx:'critUp',uniq:1,price:0},
  starShard:  {name:'길 잃은 별 조각', slot:'weapon',cls:['주술사','치유사'],mag:106,fx:'weakUp',uniq:1,price:0},
  childKite:  {name:'아이의 연',       slot:'feet',spd:11,def:5,fx:'first',uniq:1,price:0},
  clockSpring:{name:'시계공의 태엽',   slot:'ring',spd:8,mag:8,fx:'dawnUp',uniq:1,price:0},
  fallenStar: {name:'녹인 별',         slot:'head',def:33,mag:10,fx:'thawWard',uniq:1,price:0},
},

thaws:{
  kite:{ area:'towercamp', x:10, y:7, name:'멈춘 아이',
    look:['연을 날리다 멈춘 아이. 연줄은 팽팽하고, 연은 삼백 해째 같은 높이에 떠 있다.'],
    after:['연이 바람을 탄다. 아이가 웃으며 줄을 푼다. 연이 탑보다 높이 올라간다.','「아저씨들 저 탑 올라가요? 그럼 이거 가져가요. 높은 데서 잘 날아요.」'],
    reward:{items:{childKite:1}}, note:'연이 탑보다 높이 올라갔다.' },
  clock:{ area:'midrest', x:5, y:3, name:'멈춘 시계공',
    look:['시계의 태엽을 감다 멈춘 시계공. 손은 열쇠를 반쯤 돌린 채이고, 시계는 삼백 해째 같은 시각이다.'],
    after:['열쇠가 마저 돌아간다. 째깍. 시계가 간다.','시계공은 한참 그 소리를 듣다가 말한다. 「…이렇게 시끄러운 물건이었군.」 남는 태엽 하나를 건넨다.'],
    reward:{gold:8000,items:{clockSpring:1}}, note:'시계가 다시 갔다. 생각보다 시끄러웠다.' },
  star:{ area:'skysea', x:GEO.skysea.H[0], y:GEO.skysea.H[1], name:'멈춘 별똥',
    look:['떨어지다 멈춘 별똥 하나. 물 위 한 뼘 높이에서, 꼬리를 끌던 모양 그대로 굳어 있다.'],
    after:['별똥이 마저 떨어진다. 물이 한 번 환해지고, 잔물결이 멀리까지 퍼진다.','가라앉은 자리에서, 식은 조각 하나가 떠오른다.'],
    reward:{items:{fallenStar:1,wisdomSeed:1}}, note:'마저 떨어졌다. 물이 한 번 환해졌다.' },
},

drops:{
  farewellEcho:{item:'wavingGlove',done:'s2c15a',part:6}, unhealedWound:{item:'scarBand',done:'s2c15done',part:6}, thirtyMore:{item:'oathPage',done:'s2c16a',part:6},
  nameCollector:{item:'nameTag',done:'s2c16done',part:6}, kalik:{item:'kalikSeal',done:'s2c19done',part:6}, blackSunCore:{item:'mixedLight',done:'part6Clear',part:6},
  threeHundred:{item:'oldYear',part:6,elite:1}, lostStar:{item:'starShard',part:6,elite:1},
  timeMoth:{item:'frostHerb',rate:0.3}, arrowSwarm:{item:'frostHerb',rate:0.3}, sunCrumb:{item:'frostHerb',rate:0.3},
  waveShade:{item:'stillDew',rate:0.3}, starDust:{item:'stillDew',rate:0.3}, waterShade:{item:'stillDew',rate:0.3}, driftShard:{item:'stillDew',rate:0.3},
  openDoor:{item:'brassDust',rate:0.3}, collectorShadow:{item:'brassDust',rate:0.3}, kalikGuard:{item:'brassDust',rate:0.3}, granaryScale:{item:'brassDust',rate:0.35},
},

areas:{
  /* ---- 15장 ---- */
  towercamp:{ name:'탑 아래 야영지', theme:'town', tiles:'abbey', bgm:'s2town', cold:1, hud:'시즌2 15장', pal:PAL.town,
    src:TOWN.slice(), enc:null, respawn:{x:3,y:5},
    npcs:[
      {x:8,y:3,color:LORD,name:'조수의 사도',look:'tideApostle',lines:[
        say('조수의 사도','군주께서 보내셨어. 「내 백성이 얼굴을 되찾은 값을 남이 치르게 두지 않는다」고.',LORD),
        say('조수의 사도','군주는 별의 계단에서 기다리신대. 거기까지는 너희 몫이야.',LORD) ]},
      {x:12,y:3,color:RAN,name:'란',look:'sanaBrother',lines:[
        say('란','누나, 나 여기까지 걸어왔어. 도시 사람들이랑. 다리가 아파. 아픈 거 처음이야.',RAN),
        say('란','이상해. 아픈데 싫지가 않아.',RAN) ]},
      {x:5,y:7,color:NPC,name:'한밤에서 온 사람',look:'nightCitizen',lines:[
        say('한밤에서 온 사람','도시가 무너지는 걸 보고 나왔소. 삼백 해 만에 처음으로 「내일」이 걱정되더이다.',NPC),
        say('한밤에서 온 사람','걱정된다는 게, 살아 있다는 거겠지요.',NPC) ]},
      {x:3,y:7,color:'#f0c27a',name:'야영지 상인',look:'armsDealer',glyph:'◇',shop:shopBase.concat(['gloamSword','gloamStaff','gloamBow','gloamSpear','gloamFlask','gloamPlate','gloamRobe','gloamHelm','emberCharm','dawnBell']).concat(seeds)} ],
    warps:[ {x:1,y:5,to:'towerfoot',tx:13,ty:5,label:'고개'},
            {x:14,y:5,to:'firstmorning',tx:2,ty:5,label:'첫 아침',when:'part6Clear'},
            Object.assign({x:8,y:1,label:'서리탑'},into('tower1','1')) ],
    onEnter:'ev_p6_start' },
  tower1: area('tower1',{ indoor:1, name:'서리탑 1층 「끝나지 못한 작별」', tiles:'tower', hud:'시즌2 15장', pal:PAL.tower, trapMsg:'발밑의 얼음이 꺼졌다! (전원 HP 피해)',
    enc:{ pool:['waveShade','openDoor','footEcho'], rate:0.2, pow:1.0, hpw:1.0 },
    warps:{ 1:{to:'towercamp',tx:8,ty:2,label:'야영지'}, 2:{to:'tower2:1',label:'2층'} },
    loot:[{gold:5600,item:'elixir'},{item:'gloamRobe'},{item:'lifeSeed'}],
    eventTile:'ev_s2_t1', eventMob:'farewellEcho', eventDone:'s2c15a', onEnter:'ev_s2_t1_enter' }),
  tower2: area('tower2',{ indoor:1, name:'서리탑 2층 「낫지 않은 상처」', tiles:'beacon', hud:'시즌2 15장', pal:PAL.tower,
    enc:{ pool:['redFrost','arrowSwarm','bandageShade'], rate:0.2, pow:1.0, hpw:1.0 },
    warps:{ 1:{to:'tower1:2',label:'1층'}, 2:{to:'tower3:1',label:'3층'} },
    loot:[{item:'powerSeed'},{gold:5800,item:'megaEther'},{item:'gloamHelm'},{gold:6000,item:'revive'}],
    eventTile:'ev_s2_t2', eventMob:'unhealedWound', eventDone:'s2c15done', onEnter:'ev_s2_t2_enter' }),
  /* ---- 16장 ---- */
  tower3: area('tower3',{ indoor:1, name:'서리탑 3층 「지키지 못한 약속」', tiles:'archive', hud:'시즌2 16장', pal:PAL.tower, trapMsg:'발밑의 얼음이 꺼졌다! (전원 HP 피해)',
    enc:{ pool:['tornOath','stillHourglass','emptyChair'], rate:0.2, pow:1.0, hpw:1.0 },
    warps:{ 1:{to:'tower2:2',label:'2층'}, 2:{to:'tower4:1',label:'4층'} },
    loot:[{gold:6000,item:'elixir'},{item:'wisdomSeed'},{item:'gloamPlate'},{gold:6200,item:'megaPotion'}],
    eventTile:'ev_s2_t3', eventMob:'thirtyMore', eventDone:'s2c16a', onEnter:'ev_s2_t3_enter' }),
  tower4: area('tower4',{ indoor:1, name:'서리탑 4층 「부르지 못한 이름」', tiles:'keep', hud:'시즌2 16장', pal:PAL.brass,
    enc:{ pool:['namelessEcho','erasedFace','collectorShadow'], rate:0.2, pow:1.0, hpw:1.0 },
    warps:{ 1:{to:'tower3:2',label:'3층'}, 2:{to:'midrest',tx:8,ty:8,label:'쉼터'} },
    loot:[{item:'guardSeed'},{gold:6400,item:'elixir'},{item:'gloamSword'},{gold:6600,item:'revive'}],
    eventTile:'ev_s2_t4', eventMob:'nameCollector', eventDone:'s2c16done', onEnter:'ev_s2_t4_enter' }),
  /* ---- 17장 ---- */
  midrest:{ name:'탑 중턱 쉼터', theme:'town', tiles:'abbey', bgm:'s2town', cold:1, hud:'시즌2 17장', pal:PAL.town,
    src:TOWN.slice(), enc:null, respawn:{x:8,y:7},
    npcs:[
      {x:8,y:3,color:STAR,name:'별지기',look:'starKeeper',lines:()=> storyFlags.s2c17done ? [
          say('별지기','곳간을 보았구나. 그것이 내가 삼백 해 동안 「지킨다」고 믿은 것의 값이다.',STAR),
          say('별지기','올라가라. 나는 여기서 풀림을 붙든다. 한 시간이든, 하루든.',STAR) ] : [
          say('별지기','도시는 사도들에게 맡기고 올라왔다. 내가 붙들 수 있는 것은 이제 이 탑의 시간뿐이다.',STAR),
          say('별지기','멈추면 잃지 않는다고 배웠다. 그런데 멈춘 것은 — 가진 것도 아니더구나.',STAR) ]},
      {x:12,y:7,color:NPC,name:'탑을 오르던 사람',look:'stillFolk',lines:[
        '계단을 오르다 멈춘 사람. 한 발은 다음 단에 올라가 있다. 손에는 누군가에게 줄 꽃이 들려 있다.' ]},
      {x:3,y:7,color:'#f0c27a',name:'쉼터 상인',look:'armsDealer',glyph:'◇',shop:shopBase.concat(['firstSword','firstStaff','firstBow','firstSpear','firstFlask','firstPlate','firstRobe','firstHelm','emberCharm','dawnBell']).concat(seeds)} ],
    warps:[ Object.assign({x:8,y:9,label:'4층'},into('tower4','2')),
            Object.assign({x:1,y:5,label:'곳간'},into('granary','1')),
            Object.assign({x:8,y:1,label:'별의 계단',need:'s2c17done',block:'별의 계단은 닫혀 있다. 별지기가 말한 서쪽 곳간을 먼저 보자.'},into('starstair','1')) ],
    onEnter:'ev_s2_rest_enter' },
  granary: area('granary',{ indoor:1, name:'곳간', tiles:'keep', hud:'시즌2 17장', pal:PAL.brass, trapMsg:'쌓인 등롱이 무너졌다! (전원 HP 피해)',
    enc:{ pool:['timeMoth','oldYearLump','granaryScale'], rate:0.2, pow:1.0, hpw:1.0 },
    warps:{ 1:{to:'midrest',tx:2,ty:5,label:'쉼터'} },
    loot:[{gold:6800,item:'elixir'},{item:'firstHelm'},{item:'lifeSeed'},{gold:7000,item:'megaEther'}],
    eventTile:'ev_s2_granary', eventDone:'s2c17done', onEnter:'ev_s2_granary_enter' }),
  /* ---- 18장 ---- */
  starstair: area('starstair',{ name:'별의 계단', theme:'ash', tiles:'stair', bgm:'s2field', hud:'시즌2 18장', pal:PAL.sky,
    enc:{ pool:['starDust','constelGuard','kalikGuard'], rate:0.2, pow:1.0, hpw:1.0 },
    warps:{ 1:{to:'midrest',tx:8,ty:2,label:'쉼터'}, 2:{to:'skyshore:1',label:'기슭'} },
    loot:[{gold:7200,item:'elixir'},{item:'powerSeed'},{gold:7400,item:'revive'}], onEnter:'ev_s2_stair_enter' }),
  /* ---- 19장 ---- */
  skyshore: area('skyshore',{ name:'하늘 바다의 기슭', tiles:'source', hud:'시즌2 19장', pal:PAL.sky, trapMsg:'발밑의 빛이 꺼졌다! (전원 HP 피해)',
    enc:{ pool:['kalikGuard','lightHand','shardWarden'], rate:0.2, pow:1.0, hpw:1.0 },
    warps:{ 1:{to:'starstair:2',label:'계단'}, 2:{to:'skysea:1',label:'하늘 바다'} },
    loot:[{gold:7600,item:'elixir'},{item:'wisdomSeed'},{item:'firstRobe'},{gold:7800,item:'megaPotion'}],
    eventTile:'ev_s2_kalik2', eventMob:'kalik', eventDone:'s2c19done', onEnter:'ev_s2_shore2_enter' }),
  skysea: area('skysea',{ name:'하늘 바다', theme:'ash', tiles:'source', bgm:'s2field', hud:'시즌2 20장', pal:PAL.sky,
    enc:{ pool:['waterShade','driftShard','sunCrumb'], rate:0.2, pow:1.0, hpw:1.0 },
    warps:{ 1:{to:'skyshore:2',label:'기슭'}, 2:{to:'blacksun:1',label:'검은 해'} },
    loot:[{gold:8000,item:'elixir'},{item:'guardSeed'},{gold:8200,item:'revive'}], onEnter:'ev_s2_sea_enter' }),
  /* ---- 20장 ---- */
  blacksun: area('blacksun',{ indoor:1, name:'검은 해의 속', tiles:'rift', bgm:'s2dungeon', hud:'시즌2 20장', pal:PAL.sun, trapMsg:'삼켜진 빛이 터졌다! (전원 HP 피해)',
    enc:{ pool:['swallowedLight','backTime','blackFlame'], rate:0.2, pow:1.0, hpw:1.0 },
    warps:{ 1:{to:'skysea:2',label:'하늘 바다'} },
    loot:[{gold:9000,item:'elixir'},{item:'lifeSeed'},{item:'firstPlate'}],
    eventTile:'ev_s2_sun', eventMob:'blackSun', eventDone:'part6Clear', onEnter:'ev_s2_sun_enter' }),
  /* ---- 21장 ---- */
  firstmorning:{ name:'첫 아침의 마을', theme:'town', tiles:'village', bgm:'town', hud:'시즌2 21장', pal:PAL.dawn,
    src:TOWN.slice(), enc:null, respawn:{x:8,y:7},
    npcs:[
      {x:10,y:3,color:RAN,name:'란',look:'sanaBrother',lines:[
        say('란','누나! 나 키 쟀어. 손가락 한 마디만큼 컸대. 삼백 해 만에!',RAN),
        say('란','내년엔 누나 어깨까지 올 거야. 내년이라는 말, 처음 써 봐.',RAN) ]},
      {x:8,y:3,color:STAR,name:'별지기',look:'starKeeper',lines:[
        say('별지기','거둬졌던 시간은 한 해에 한 해씩 돌아간다. 삼백 해가 걸리겠지. 그래도 — 가고 있다.',STAR),
        say('별지기','이제 나는 지키는 자가 아니라, 세는 자가 되려 한다. 지나가는 날을.',STAR) ]},
      {x:5,y:7,color:LORD,name:'그림자 군주',look:'lordNpc',lines:[
        say('그림자 군주','빚은 갚았다. 내 백성의 얼굴 값을, 남의 땅이 치르게 두지 않았다.',LORD),
        say('그림자 군주','…하늘 바다에 조각이 더 떠 있더구나. 그것은 다음 사람의 일이다. 너희일지도 모르고.',LORD) ]},
      {x:12,y:7,color:NPC,name:'첫 아침을 본 사람',look:'nightCitizen',lines:[
        say('첫 아침을 본 사람','해가 뜨는 걸 처음 봤소. 눈이 부셔서 울었는지, 그냥 울었는지 모르겠소.',NPC) ]} ],
    warps:[ {x:1,y:5,to:'towercamp',tx:13,ty:5,label:'탑 아래'} ], onEnter:'ev_s2_morning_enter' },
},

/* 시즌 2 · 3부부터 시작(개발자 모드): 2부를 끝낸 일행 — 레벨 50, 여섯(여울은 대기) */
starts:{
  6:()=>{ CONTENT.starts[5](); const F=storyFlags; for(const k of ['p5Started','s2c8done','s2c9done','s2c10done','nuriJoined','s2c11done','s2c12done','s2c13done','s2c14done','part5Clear']) F[k]=true;
    joinMember('여울'); const n=memberOf('여울'), s=memberOf('사나'); if(n) changeJob(n,'brewer'); if(s&&!s.job2) advanceJob(s,inheritFor(s.job)[0]);
    allMembers().forEach(p=>{ while(p.lv<50) levelUp(p); p.hp=p.maxhp; p.mp=p.maxmp; });
    Object.assign(inventory,{megaPotion:10,megaEther:8,revive:6,elixir:3, vigilSword:1,vigilStaff:2,vigilBow:1,vigilSpear:1,vigilFlask:1,vigilPlate:3,vigilRobe:3,vigilHelm:6}); gold=20000; allMembers().forEach(p=>equipBest(p)); },
},

events:{
  /* ================= 제15장 「탑 아래」 ================= */
  ev_p6_start:()=>{ const F=storyFlags; if(F.p6Started) return; F.p6Started=true; F.embers=embersLeft()+2; loadArea('towercamp',2,5,'right');
    const n=memberOf('여울'); let got=null; if(n&&n.job&&!n.job2) got=advanceJob(n,inheritFor(n.job)[0]);
    showMsg([
      "— 시즌 2 「떨어진 빛들」 · 제3부 「끝이 있는 빛」 —",
      "서리탑 아래. 풀려 가는 땅에서 걸어 나온 사람들이 천막을 치고 있다. 그 사이에, 낯익은 얼굴들 — 군주의 사도들이 섞여 있다.",
      say('조수의 사도','늦었지? 물길이 얼어서 돌아왔어. 군주도 오셨어. 위에서 기다리신대.',LORD),
      say('여울','탑에 들어가기 전에 이거 하나만. 감옥에서 본 장부로 드디어 풀었어 — 두 빛을 섞는 법.',NURI),
      got?('여울 — 「'+jobName(n)+'」(으)로 나아갔다!  '+got.join(' · ')):'여울이 새 약병을 흔들어 보인다.',
      "(불씨를 둘 더 얻었다 — 멈춘 것을 녹일 수 있다.)",
      "— 제15장 「탑 아래」 —",
      "야영지에서 채비하고, 북쪽 ▣ 서리탑으로 들어가자. 탑의 층마다, 누군가 끝내지 못한 것이 기다린다." ], ()=>{ saveGame(); }); },
  ev_s2_t1_enter:()=>{ if(storyFlags.s2T1In) return; storyFlags.s2T1In=true;
    showMsg([ "서리탑 1층 「끝나지 못한 작별」 — 벽마다 손이 얼어 있다. 흔들다 만 손. 붙잡다 만 손.",
      say('미아','…신전을 나올 때, 원장님께 인사를 못 했어요. 금방 돌아올 줄 알았거든요.',M) ]); },
  ev_s2_t1:()=>{ const F=storyFlags; if(F.s2c15a) return; if(F.t1Down){ runEvent('ev_s2_t1_after'); return; }
    showMsg([ "층의 끝. 손을 흔드는 그림자가 서 있다. 누구의 얼굴도 아닌데, 모두의 뒷모습을 닮았다.",
      say('미아','작별을 못 한 게 아니에요. 아직 안 한 거예요. 돌아가서 할 거니까.',M) ], ()=>{ startBattle(['farewellEcho','waveShade'],true,{onWin:'ev_s2_t1_after'}); }); },
  ev_s2_t1_after:()=>{ const F=storyFlags; F.t1Down=true; F.s2c15a=true; const up=ascend('미아'); saveGame();
    showMsg([ "잔상이 손을 내린다. 벽의 손들이 하나씩 풀려, 마저 흔들고, 사라진다.", up, "위로 가는 계단이 드러났다." ], ()=>{ saveGame(); }); },
  ev_s2_t2_enter:()=>{ if(storyFlags.s2T2In) return; storyFlags.s2T2In=true;
    showMsg([ "서리탑 2층 「낫지 않은 상처」 — 바닥에 붉은 서리가 피어 있다. 삼백 해째 아물지 못한 것들.",
      say('코르','형 팔. 내가 쏜 화살은 아니지만 — 내가 따라갔으면 안 다쳤을 거야. 그건 아직 여기 있어.',C) ]); },
  ev_s2_t2:()=>{ const F=storyFlags; if(F.s2c15done) return; if(F.t2Down){ runEvent('ev_s2_t2_after'); return; }
    showMsg([ "층의 끝. 벌어진 채 굳은 상처가, 스스로 일어선다.",
      say('코르','낫지 않는 게 아니야. 멈춰 있어서 못 나은 거지. 움직이면 아물어.',C) ], ()=>{ startBattle(['unhealedWound','redFrost'],true,{onWin:'ev_s2_t2_after'}); }); },
  ev_s2_t2_after:()=>{ const F=storyFlags; F.t2Down=true; F.s2c15done=true; const up=ascend('코르'); saveGame();
    showMsg([ "상처가 닫힌다. 흉터는 남는다. 흉터는 — 나았다는 뜻이다.", up, "— 제16장 「약속과 이름」 —", "위로 가는 계단이 드러났다." ], ()=>{ saveGame(); }); },
  /* ================= 제16장 「약속과 이름」 ================= */
  ev_s2_t3_enter:()=>{ if(storyFlags.s2T3In) return; storyFlags.s2T3In=true;
    showMsg([ "서리탑 3층 「지키지 못한 약속」 — 찢긴 종이가 허공에 박혀 있다. 쓰다 만 서약들.",
      say('카엘','「서른 해만 더.」 우리 선조가 문을 닫으며 한 말이야. 그 서른 해가 삼백 해가 됐지.',K) ]); },
  ev_s2_t3:()=>{ const F=storyFlags; if(F.s2c16a) return; if(F.t3Down){ runEvent('ev_s2_t3_after'); return; }
    showMsg([ "층의 끝. 서고에서 본 그 모습 — 첫 관리인이, 서약서를 든 채 서 있다.",
      say('「서른 해만 더」','서른 해만 더. 그 뒤에는 반드시 열겠다. 서른 해만.',K),
      say('카엘','나는 열었어, 선조님. 삼백 해 늦었지만. 그러니 그 말은 이제 내려놔도 돼.',K) ], ()=>{ startBattle(['thirtyMore','tornOath'],true,{onWin:'ev_s2_t3_after'}); }); },
  ev_s2_t3_after:()=>{ const F=storyFlags; F.t3Down=true; F.s2c16a=true; const up=ascend('카엘'); saveGame();
    showMsg([ "서약서가 마저 쓰인다. 마지막 줄은 한 낱말이다. 「열었다.」", up, "위로 가는 계단이 드러났다." ], ()=>{ saveGame(); }); },
  ev_s2_t4_enter:()=>{ if(storyFlags.s2T4In) return; storyFlags.s2T4In=true;
    showMsg([ "서리탑 4층 「부르지 못한 이름」 — 놋쇠 선반에 이름표가 가득하다. 이름만 있고, 불러 줄 사람이 없다.",
      say('테리','…아르겐 마을 사람들 이름도 있을까.',T) ]); },
  ev_s2_t4:()=>{ const F=storyFlags; if(F.s2c16done) return; if(F.t4Down){ runEvent('ev_s2_t4_after'); return; }
    showMsg([ "층의 끝. 셋째 수집관이 이름표 한 장을 들어 보인다.",
      say('이름의 수집관','테리. 아르겐의 테리. 네 이름도 값이 나간다. 불타는 마을에서 아무도 부르지 못한 이름이니.',KAL),
      say('테리','지금은 부르는 사람이 있어. 그러니까 그건 네 것이 아니야.',T) ], ()=>{ startBattle(['nameCollector','collectorShadow','collectorShadow'],true,{onWin:'ev_s2_t4_after'}); }); },
  ev_s2_t4_after:()=>{ const F=storyFlags; F.t4Down=true; F.s2c16done=true; const up=ascend('테리'); saveGame();
    showMsg([ "가면이 깨진다. 선반의 이름표들이 바람에 날려 — 탑 아래, 사람들 쪽으로 흩어진다.", up,
      "— 제17장 「곳간」 —", "계단 위로 불빛이 보인다. 쉼터다." ], ()=>{ saveGame(); }); },
  /* ================= 제17장 「곳간」 ================= */
  ev_s2_rest_enter:()=>{ if(storyFlags.s2RestIn) return; storyFlags.s2RestIn=true;
    showMsg([ "탑 중턱 쉼터. 뜻밖의 얼굴이 기다리고 있다 — 별지기다.",
      say('별지기','다른 길로 올라왔다. 삼백 해를 산 궁의 뒷계단이지.',STAR),
      say('별지기','서쪽 곳간을 보고 가라. 그가 무엇을 쌓았는지 알아야, 무엇을 돌려줄지 안다.',STAR) ]); },
  ev_s2_granary_enter:()=>{ if(storyFlags.s2GranIn) return; storyFlags.s2GranIn=true;
    showMsg([ "곳간 — 천장까지 쌓인 등롱. 도시의 창고는 여기에 대면 서랍 한 칸이었다.",
      say('여울','…삼백 해 치야. 이 땅 사람 전부의.',NURI) ]); },
  ev_s2_granary:()=>{ const F=storyFlags; if(F.s2c17done) return; if(F.granDown){ runEvent('ev_s2_granary_after'); return; }
    showMsg([ "곳간 한가운데의 큰 저울. 한쪽 접시에는 등롱이, 다른 쪽에는 — 아무것도 없다. 그런데도 기울지 않는다.",
      say('카엘','먹고 있어. 달아 놓은 만큼 칼릭이 먹는 거야. 그래서 한쪽이 비어 있어.',K),
      "근위들이 저울을 막아선다." ], ()=>{ startBattle(['kalikGuard','granaryScale','kalikGuard'],true,{onWin:'ev_s2_granary_after'}); }); },
  ev_s2_granary_after:()=>{ const F=storyFlags; F.granDown=true; F.s2c17done=true; saveGame();
    showMsg([ "저울이 멈춘다. 등롱들이 희미하게 떨린다. 제 주인을 기억하는 것처럼.",
      say('여울','돌려줄 수 있어. 한꺼번에는 안 돼 — 그럼 또 풀려. 한 해에 한 해씩. 그게 맞는 속도야.',NURI),
      say('사나','삼백 해가 걸린다는 거네.',SANA),
      say('여울','응. 근데 가는 거잖아. 멈춘 거랑은 달라.',NURI),
      "— 제18장 「별의 계단」 —", "쉼터 북쪽 ▣ 별의 계단이 열렸다." ], ()=>{ saveGame(); }); },
  /* ================= 제18장 「별의 계단」 ================= */
  ev_s2_stair_enter:()=>{ const F=storyFlags; if(F.s2StairIn) return; F.s2StairIn=true; F.lordWith=true;
    showMsg([ "별의 계단 — 탑 꼭대기에서 하늘로 이어진 빛의 층계. 그 첫 단에, 검은 망토가 서 있다.",
      say('그림자 군주','늦었구나. 삼백 해를 기다린 몸이라 조금 더는 괜찮았다만.',LORD),
      say('그림자 군주','재상이라는 자가 내 빛까지 부르고 있다. 내 백성의 얼굴이 걸린 빛이다. 같이 간다.',LORD),
      say('테리','든든하네.',T),
      say('그림자 군주','착각 마라. 빚을 갚으러 온 것이다. …든든하긴 할 것이다.',LORD) ]); },
  /* ================= 제19장 「모든 빛의 주인」 ================= */
  ev_s2_shore2_enter:()=>{ const F=storyFlags; if(F.s2Shore2In) return; F.s2Shore2In=true; F.s2c18done=true;
    showMsg([ "하늘 바다의 기슭 — 발밑이 물인지 하늘인지 알 수 없다. 멀리, 빛들이 한 점으로 끌려가고 있다.",
      "— 제19장 「모든 빛의 주인」 —" ], ()=>{ saveGame(); }); },
  ev_s2_kalik2:()=>{ const F=storyFlags; if(F.s2c19done) return; if(F.kalikDown){ runEvent('ev_s2_kalik2_after'); return; }
    showMsg([ "기슭의 끝. 칼릭이 두 빛을 양손에 들고 서 있다. 여명의 열쇠와, 별빛.",
      say('칼릭','흩어진 빛은 약하다. 여명은 모습을 주고, 별빛은 멈추고 — 저마다 반쪽이다. 한 손에 모여야 온전해진다.',KAL),
      say('카엘','그 손이 왜 네 손이어야 하는데.',K),
      say('칼릭','삼백 해를 굶지 않고 버틴 손이 내 손뿐이니까.',KAL),
      say('여울','남의 시간을 먹고 버틴 거잖아. 그건 버틴 게 아니라 뺏은 거야.',NURI) ], ()=>{ startBattle(['kalik','kalikGuard','kalikGuard'],true,{onWin:'ev_s2_kalik2_after'}); }); },
  ev_s2_kalik2_after:()=>{ const F=storyFlags; F.kalikDown=true; F.s2c19done=true; saveGame();
    showMsg([ "칼릭이 무릎을 꿇는다. 그런데 — 웃는다. 두 빛을 제 가슴에 밀어 넣는다.",
      say('칼릭','나는 모으는 손 가운데 하나였을 뿐이다. 손은 꺾여도, 모인 것은 남는다.',KAL),
      "칼릭의 몸이 안쪽으로 무너진다. 두 빛이 서로를 삼키며, 하늘 바다 한가운데에 — 검은 해가 뜬다.",
      say('그림자 군주','삼켰구나. 저 안에서 빛을 꺼내야 한다. 밖에서는 벨 수 없다.',LORD),
      "— 제20장 「검은 해」 —", "하늘 바다를 건너 ▣ 검은 해의 속으로 들어가자." ], ()=>{ saveGame(); }); },
  ev_s2_sea_enter:()=>{ if(storyFlags.s2SeaIn) return; storyFlags.s2SeaIn=true;
    showMsg([ "하늘 바다 — 물 위를 걷는다. 발밑에 구름이 흐른다.",
      "아주 멀리, 수평선 너머에 빛 두 점이 떠 있다. 금빛 하나. 붉은빛 하나. 닿을 수 없는 거리다.",
      say('카엘','…조각이 더 있어. 한낮이랑, 노을.',K),
      say('미아','오늘은 저기까지 못 가요. 오늘은 검은 해예요.',M) ]); },
  /* ================= 제20장 「검은 해」 ================= */
  ev_s2_sun_enter:()=>{ if(storyFlags.s2SunIn) return; storyFlags.s2SunIn=true;
    showMsg([ "검은 해의 속 — 삼켜진 빛들이 벽처럼 서 있다. 시간이 거꾸로 흐르는 소리가 난다.",
      say('여울','두 빛이 서로 못 섞여서 엉긴 거야. 섞어 주면 풀려. 가운데까지만 데려다줘.',NURI) ]); },
  ev_s2_sun:()=>{ const F=storyFlags; if(F.part6Clear) return; if(F.sunDown){ runEvent('ev_s2_sun2'); return; }
    showMsg([ "한가운데. 빛을 삼킨 것이 눈을 뜬다. 칼릭의 얼굴은 이미 없다. 굶주림만 남았다.",
      say('테리','끝이 있는 걸 두려워해서 여기까지 온 거지. 그럼 끝을 보여 주자.',T) ], ()=>{ startBattle(['blackSun'],true,{onWin:'ev_s2_sun2'}); }); },
  ev_s2_sun2:()=>{ const F=storyFlags; F.sunDown=true; saveGame();
    showMsg([ "검은 껍질이 갈라진다. 안에서 — 두 빛이 서로를 물고 엉긴 알맹이가 드러난다.",
      say('여울','지금이야! 섞을게 — 버텨 줘!',NURI) ], ()=>{ startBattle(['blackSunCore'],true,{onWin:'ev_s2_ending'}); }); },
  /* ================= 제21장 「첫 아침」 ================= */
  ev_s2_ending:()=>{ const F=storyFlags; saveGame(); playBGM('field');
    showMsg([
      "여울의 약병이 알맹이 한가운데서 깨진다. 여명과 별빛이 — 처음으로, 서로 섞인다.",
      "따뜻하지도 차갑지도 않은 빛. 모습을 주되 가두지 않고, 붙들되 멈추지 않는 빛.",
      say('여울','됐다. 섞였어. 이제 저건 누구 손에도 안 모여.',NURI),
      "검은 해가 안쪽에서부터 풀린다. 삼켜졌던 시간이 쏟아져 나와, 탑을 타고, 땅으로 내려간다.",
      say('그림자 군주','가거라. 내 몫의 빛은 내가 들고 돌아간다. 빚은 여기까지다.',LORD),
      "— 내려가는 길 —",
      "곳간의 등롱들이 하나씩 꺼진다. 꺼진 것이 아니라 — 돌아간 것이다. 한 해에 한 해씩.",
      "탑 중턱. 계단을 오르다 멈췄던 사람이, 마저 한 단을 오른다. 손의 꽃은 시들었다. 그래도 들고 간다.",
      say('별지기','삼백 해가 걸리겠지. 그동안 나는 날을 세겠다. 하루도 빼지 않고.',STAR),
      "— 그리고, 멈춘 땅에 —",
      "동쪽 하늘이 밝아 온다. 이 땅에서 삼백 해 만에 처음 있는 일이다.",
      say('란','누나, 저게 뭐야? 하늘이 왜 저래?',RAN),
      say('사나','아침이야. …나도 처음 봐.',SANA),
      say('코르','눈 부시네. 뭐, 금방 익어.',C),
      say('미아','저쪽에서도 지금, 이 빛을 보고 있겠죠.',M),
      say('카엘','하늘 바다에 조각이 더 있었어. 한낮이랑 노을. 그리고 「모으는 손」이 하나가 아니래.',K),
      say('테리','그건 내일 걱정하자. 오늘은 — 아침 먹자. 이 땅 첫 아침.',T),
      "— 시즌 2 「떨어진 빛들」 · 제3부 「끝이 있는 빛」 끝 —",
      '걸린 시간 '+fmtTime(playSec)+' · 그중 전투 '+fmtTime(battleSec)+' · 전투 '+fights+'번',
      "떨어진 빛들의 이야기는 여기까지입니다. 끝까지 함께해 주셔서 고맙습니다.",
      "떨어진 빛은 넷이었다. 둘은 이제, 흐른다." ].concat([
      /* 시즌 3 예고 — pic: 장면 그림(ART.scenePx.s3teaser), 없으면 어두운 바탕만 · frames: 그 줄에서 번갈아 보일 장. 한낮·노을 조각과 「다른 모으는 손」은 여기서 보여 주기만 한다 */
        "— 그날 저녁 —",
        "멈춘 땅의 첫 저녁. 해가 지는 것을 처음 보는 사람들이, 서쪽을 향해 나란히 앉아 있다.",
        say('란','누나, 해가 없어지는데 왜 다들 가만있어?',RAN),
        say('사나','내일 또 뜬대. …그렇다고 들었어.',SANA),
        "노을 너머, 하늘 바다 끝에 빛 두 점이 떠 있다. 금빛 하나, 붉은빛 하나. 숨 쉬듯, 같은 박자로 깜빡인다.",
        say('카엘','한낮이랑 노을. 세고 있었어. 어제까지는 둘이 박자가 같았는데 —',K),
        "붉은빛은 그대로 깜빡인다. 금빛은 — 깜빡이다가, 무언가에 가려진다. 손 모양의 그림자다.",
        say('카엘','…누가, 쥐었어.',K),
        "— 시즌 3에서 계속 —" ].map((l,i)=>Object.assign(typeof l==='string'?{t:l}:l,{pic:'s3teaser'},{frames:i<6?[0,1]:[2]}))), // 손이 나오기 전까지는 두 빛이 숨 쉬고(첫째·둘째 장), 그 뒤로는 금빛이 가려진 장만
      ()=>{ F.s2c20done=true; F.part6Clear=true; loadArea('firstmorning',8,7); saveGame(); partEndAd(()=>{}); }); },
  ev_s2_morning_enter:()=>{ if(storyFlags.s2MornIn) return; storyFlags.s2MornIn=true;
    showMsg([ "첫 아침의 마을. 굴뚝의 연기가 — 올라간다. 삼백 해 만에, 위로.",
      "사람들이 서로의 얼굴을 본다. 어제와 조금 다른 얼굴을." ]); },
},
});
})();
