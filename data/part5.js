/* 모두의 픽셀모험 — 시즌 2 「떨어진 빛들」 제2부 「멈춘 땅」 데이터 (시즌 2의 8~14장)
   게임 안에서는 "5부"로 다룬다(partLabel 이 「시즌 2 · 2부」로 보여 준다). 새 동료 여울(연금술사), 사나·여울의 전직, 연금 조합의 재료와 조합법이 여기 들어 있다.
   들판·던전의 지도는 tools/s2build.cjs 가 짓는다(아래 S2GEO 사이). 마물 그림은 시즌 2 · 1부의 그림을 몸 색만 바꿔 쓴다(pic + palx).
   숫자(체력·공격·가격)는 1부의 곡선을 이어 잡은 값이고, 실제 플레이로 맞춘 값이 아니다. */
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
  town:  { bg:'#0a0c12', floor:'#363c46', wall:'#1e242c', grass:'#3a5466', altar:'#2a3a66', boss:'#5a2a3a', chest:'#3a2e1a', detail:'rgba(255,214,160,.09)', roof:'#586878', roof2:'#4a5a68' },
  field: { bg:'#070c12', floor:'#30404e', wall:'#162028', grass:'#3a627a', altar:'#2a3a66', boss:'#3a5a7a', chest:'#3a2e1a', detail:'rgba(200,238,255,.10)', rock:'#34485a', rock2:'#2a3c4c', tuft:'#a8e0f0' },
  work:  { bg:'#08090c', floor:'#2e3038', wall:'#15161c', grass:'#3a4a44', altar:'#2a3a66', boss:'#5a4a1a', chest:'#3a2e1a', detail:'rgba(216,176,74,.10)', rock:'#30333c', rock2:'#272a32' },
  brass: { bg:'#060608', floor:'#26282e', wall:'#0f1014', grass:'#2c3c4c', altar:'#2a3a66', boss:'#6a5216', chest:'#3a2e1a', detail:'rgba(201,162,74,.11)', rock:'#2b2f37', rock2:'#23272d' },
  sick:  { bg:'#07090a', floor:'#2c322e', wall:'#141814', grass:'#3a4c3a', altar:'#2a3a66', boss:'#4a5a2a', chest:'#3a2e1a', detail:'rgba(190,220,150,.08)', rock:'#303630', rock2:'#272c27' },
  court: { bg:'#06080e', floor:'#2a3040', wall:'#12161f', grass:'#2e4666', altar:'#2a3a66', boss:'#3a5a8a', chest:'#3a2e1a', detail:'rgba(191,230,242,.11)', rock:'#2e3648', rock2:'#252c3c' },
};
const TOWN=[ "1111111111111111","1000000000000001","1011100100111101","1000000000000001","1000000000030001","1000000000000001",
             "1010001100110001","1000000000000001","1000000000000001","1111111101111111","1111111111111111" ];
const ROAD=[ "1111111111111111","1000000000000001","1000000000000001","1000000000000001","1000000000000001","1000000000000001",
             "1000000000000001","1000000000000001","1000000000000001","1000000000000001","1111111111111111" ];
/* S2GEO-BEGIN (자동 생성: node tools/s2build.cjs — 손으로 고치지 말 것) */
const GEO={
 stillfield:{"at":{"1":[2,2],"2":[32,14]},"arrive":{"1":[3,2],"2":[33,14]},"chests":[[30,2],[6,6],[2,14]],"H":[30,6],"E":[22,10],"src":["111111111111111111111111111111111111","111111111111111111111111111111111111","110000002222000000002222000000500011","110000002222000000002222000000000011","110011110011111111001111110011110011","110011110011111111001111110011110011","110011500022220011000022000011000011","110011000022220011000022000011000011","110011001111110011001111110011001111","110011001111110011001111110011001111","110000000022000000001100000022220011","110000000022000000001100000022220011","111111001111111100111111001111110011","111111001111111100111111001111110011","115000002222000000000000220000000011","110000002222000000000000220000000011","111111111111111111111111111111111111","111111111111111111111111111111111111","111111111111111111111111111111111111","111111111111111111111111111111111111","111111111111111111111111111111111111","111111111111111111111111111111111111"],"respawn":{"x":3,"y":3}},
 frostwood:{"at":{"1":[2,2],"2":[32,18],"3":[32,2]},"arrive":{"1":[3,2],"2":[33,18],"3":[33,2]},"chests":[[18,2],[22,6],[2,10]],"H":[14,14],"src":["111111111111111111111111111111111111","111111111111111111111111111111111111","110000222200000011500000222200000011","110000222200000011000000222200000011","110011111100110011001111111100111111","110011111100110011001111111100111111","110000220000110000001150000000000011","110000220000110000001100000000000011","111111001111111111001100111111110011","111111001111111111001100111111110011","115000002222000000001100002222110011","110000002222000000001100002222110011","110011111111001111111100111100110011","110011111111001111111100111100110011","110000222200000000000000110000000011","110000222200000000000000110000000011","110011111111111111110011110011110011","110011111111111111110011110011110011","110000000022220000000000220000000011","110000000022220000000000220000000011","111111111111111111111111111111111111","111111111111111111111111111111111111"],"respawn":{"x":3,"y":3}},
 workshop:{"at":{"1":[2,2]},"arrive":{"1":[3,2]},"chests":[[20,2],[6,6],[32,10],[2,18]],"src":["111111111111111111111111111111111111","111111111111111111111111111111111111","110030000022220000115000000080000011","110000000022220000110000000000000011","110011111111111100110011111111110011","110011111111111100110011111111110011","110011500000220000110000002200000011","110011000000220000110000002200000011","110011001111111100111111111100111111","110011001111111100111111111100111111","110011000022220000000000000000115011","110011000022220000000000000000110011","110011111111001111111111111100110011","110011111111001111111111111100110011","110000000022001180000022220000000011","110000000022001100000022220000000011","111111110011111100111111111111111111","111111110011111100111111111111111111","115000000022220000990000660000000011","110000000022220000990000660000000011","111111111111111111111111111111111111","111111111111111111111111111111111111"],"respawn":{"x":3,"y":3}},
 depot:{"at":{"1":[2,2]},"arrive":{"1":[3,2]},"chests":[[32,2],[6,6],[2,14],[32,18]],"E":[24,6],"src":["111111111111111111111111111111111111","111111111111111111111111111111111111","110030002222000000110000222200005011","110000002222000000110000222200000011","110011111111001100110011111111001111","110011111111001100110011111111001111","110011500000001100000011000000000011","110011000000001100000011000000000011","110011001111111100111111001111110011","110011001111111100111111001111110011","110000002200007000002200000000110011","110000002200000700002200000000110011","111111001111111100111111111100110011","111111001111111100111111111100110011","115000002222000000116600000000002211","110000002222000000116600000000002211","110011111111111100110011111111111111","110011111111111100110011111111111111","110000000022000000000022220000005011","110000000022000000000022220000000011","111111111111111111111111111111111111","111111111111111111111111111111111111"],"respawn":{"x":3,"y":3}},
 canal:{"at":{"1":[2,2],"2":[32,18]},"arrive":{"1":[3,2],"2":[33,18]},"chests":[[32,2],[14,6],[2,18]],"ice":{"thin":[],"slide":[[16,2,17,3],[18,2,19,3],[20,2,21,3],[22,2,23,3],[20,6,21,7],[22,6,23,7],[8,14,9,15],[10,14,11,15],[18,18,19,19],[20,18,21,19],[22,18,23,19],[24,18,25,19]]},"H":[18,10],"src":["111111111111111111111111111111111111","111111111111111111111111111111111111","110000002222000000000000000022005011","110000002222000000000000000022000011","110011111100111111111111111100111111","110011111100111111111111111100111111","110000220000115000000000000000220011","110000220000110000000000000000220011","110011111111110011111111111100110011","110011111111110011111111111100110011","110022220000000011000000220000110011","110022220000000011000000220000110011","110011111111110011001111111100110011","110011111111110011001111111100110011","110000000000000011000000002200000011","110000000000000011000000002200000011","111111001111111100111111001111110011","111111001111111100111111001111110011","115000002200000000000000000000000011","110000002200000000000000000000000011","111111111111111111111111111111111111","111111111111111111111111111111111111"],"respawn":{"x":3,"y":3}},
 prison:{"at":{"1":[2,2]},"arrive":{"1":[3,2]},"chests":[[16,2],[6,6],[2,18],[32,18]],"src":["111111111111111111111111111111111111","111111111111111111111111111111111111","110030000022001150000022220011800011","110000000022001100000022220011000011","110011111111001100111111110011001111","110011111111001100111111110011001111","110011500000001100000000110000002211","110011000000001100000000110000002211","110011001111111111001100111111001111","110011001111111111001100111111001111","110011000022220000001100000070000011","110011000022220000001100000007000011","110011111111111111001111111111001111","110011111111111111001111111111001111","110000002200800011000022220000000011","110000002200000011000022220000000011","111111001111111111001111111111111111","111111001111111111001111111111111111","115000002222000000990000660000005011","110000002222000000990000660000000011","111111111111111111111111111111111111","111111111111111111111111111111111111"],"respawn":{"x":3,"y":3}},
 plaguetown:{"at":{"1":[2,2]},"arrive":{"1":[3,2]},"chests":[[18,2],[26,6],[2,10],[18,14]],"src":["111111111111111111111111111111111111","111111111111111111111111111111111111","110030002222000011500022000000700011","110000002222000011000022000000070011","110011111100110011001100111111110011","110011111100110011001100111111110011","110000001100110000001100115000000011","110000001100110000001100110000000011","111111001100111111111100110011111111","111111001100111111111100110011111111","115000001100000022220000110000220011","110000001100000022220000110000220011","110011111111110011111100111111110011","110011111111110011111100111111110011","110000222200000011500000000000000011","110000222200000011000000000000000011","110011111111110011001111111100111111","110011111111110011001111111100111111","110000000022000070000022220000660011","110000000022000007000022220000660011","111111111111111111111111111111111111","111111111111111111111111111111111111"],"respawn":{"x":3,"y":3}},
 starpalace:{"at":{"1":[2,2]},"arrive":{"1":[3,2]},"chests":[[30,2],[6,6],[22,10],[2,18]],"src":["111111111111111111111111111111111111","111111111111111111111111111111111111","110030000022220000000022220000500011","110000000022220000000022220000000011","110011111111111111111111111111110011","110011111111111111111111111111110011","110011500000220000007000002200110011","110011000000220000000700002200110011","110011001111111111111111111100110011","110011001111111111111111111100110011","110011001100006600000050001100000011","110011001100006600000000001100000011","110011001100111111111111111100111111","110011001100111111111111111100111111","110011000000222200000000002200000011","110011000000222200000000002200000011","110011111111111111111111111111110011","110011111111111111111111111111110011","115000000022000000002222000000000011","110000000022000000002222000000000011","111111111111111111111111111111111111","111111111111111111111111111111111111"],"respawn":{"x":3,"y":3}},
 unravel:{"at":{"1":[2,2],"2":[2,14]},"arrive":{"1":[3,2],"2":[3,14]},"chests":[[32,2],[2,6],[14,10]],"src":["111111111111111111111111111111111111","111111111111111111111111111111111111","110030002222000070000000222200005011","110000002222000007000000222200000011","111111111111111111111111111111110011","111111111111111111111111111111110011","115000002222000000007000002222000011","110000002222000000000700002222000011","110011111111111111111111111111111111","110011111111111111111111111111111111","110000220000005000000070000022220011","110000220000000000000007000022220011","111111111111111111111111111111110011","111111111111111111111111111111110011","110000660000002222000000007000000011","110000660000002222000000000700000011","111111111111111111111111111111111111","111111111111111111111111111111111111","111111111111111111111111111111111111","111111111111111111111111111111111111","111111111111111111111111111111111111","111111111111111111111111111111111111"],"respawn":{"x":3,"y":3}},
 hiddenpass:{"at":{"1":[2,2],"2":[32,14]},"arrive":{"1":[3,2],"2":[33,14]},"chests":[[20,2],[24,6],[2,10]],"H":[28,10],"E":[16,14],"src":["111111111111111111111111111111111111","111111111111111111111111111111111111","110000222200000000115000002222000011","110000222200000000110000002222000011","110011111111001100110011111111001111","110011111111001100110011111111001111","110000000011001100000011500000000011","110000000011001100000011000000000011","111111110011001111111111001111110011","111111110011001111111111001111110011","115000220000002222000000001100002211","110000220000002222000000001100002211","110011111111001111111111001100111111","110011111111001111111111001100111111","110000222200001100000000000000000011","110000222200001100000000000000000011","111111111111111111111111111111111111","111111111111111111111111111111111111","111111111111111111111111111111111111","111111111111111111111111111111111111","111111111111111111111111111111111111","111111111111111111111111111111111111"],"respawn":{"x":3,"y":3}}
};
/* S2GEO-END */
/* 지도(GEO)에 이름·마물·길을 붙여 지역 하나를 만든다. warps:{길 번호:{to:'지역:길 번호' 또는 to:'마을',tx,ty, label, need…}}, loot:[상자 차례대로] */
function into(id,m){ const q=GEO[id].arrive[m]; return {to:id,tx:q[0],ty:q[1]}; }
function area(id,o){ const G=GEO[id], warps=Object.keys(o.warps||{}).map(k=>{ const w=o.warps[k], p=G.at[k], tm=String(w.to).split(':'), r=tm[1]?into(tm[0],tm[1]):{to:w.to,tx:w.tx,ty:w.ty};
    r.x=p[0]; r.y=p[1]; r.label=w.label; for(const f of ['need','block','when','event','eventFlag']) if(w[f]) r[f]=w[f]; return r; });
  const loot={}; G.chests.forEach((c,i)=>{ loot[c[0]+','+c[1]]=(o.loot||[])[i]||{gold:1200,item:'megaPotion'}; });
  const a=Object.assign({theme:'temple',bgm:'s2dungeon',cold:1,npcs:[],respawn:G.respawn,src:G.src,rev:1},o,{warps,loot}); if(G.ice) a.ice=G.ice; return a; }
const shopBase=['megaPotion','megaEther','revive'], seeds=['powerSeed','wisdomSeed','guardSeed','lifeSeed'];

definePart(5,{

talks:{
  s2t8:{ch:30,when:'p5Started',title:'변하지 않는 마을',lines:[
    ['미아','란은 열 살이래요. 삼백 해째 열 살.'],
    ['사나','나도 그랬어. 스무 살을 삼백 번쯤 했지. 바다로 나간 뒤로는 세지 않았지만.'],
    ['코르','지겹진 않았어?'],
    ['사나','지겨운 게 뭔지 몰랐어. 어제와 오늘이 다르다는 걸 너희 쪽 빛을 보고 처음 알았거든.'],
    ['테리','그래서 끄러 왔던 거구나.'],
    ['사나','응. 달라지는 게 무서웠어. …지금은 란이 달라지지 못하는 게 더 무서워.'] ]},
  s2t11:{ch:33,when:'nuriJoined',title:'변하게 하는 기술',lines:[
    ['여울','연금술이 왜 금지였는지 알아? 뭘 섞으면 다른 게 되거든. 이 땅에서 그건 욕이야.'],
    ['카엘','우리 쪽에서는 그걸 공부라고 불러.'],
    ['여울','좋은 데 사네! 나는 솥 하나 끓이려고 숲 밑에 굴을 팠는데.'],
    ['미아','그 솥이 저희를 덮쳤잖아요.'],
    ['여울','그건 미안. 삼백 해 묵은 실패작이라 성질이 좀 있어.'],
    ['코르','삼백 해. 또 그 숫자네.'] ]},
  s2t13:{ch:35,when:'s2c13done',title:'빼앗긴 것',lines:[
    ['카엘','열쇠를 뺏겼어. 선조가 문을 닫을 때 쓴 것, 내가 문을 열 때 쓴 것.'],
    ['테리','되찾으면 돼.'],
    ['카엘','그걸로 뭘 할지 알겠어. 조각을 다 모으면, 닫을 수도 열 수도 없는 걸 만들 수 있어. 가두는 거야. 전부.'],
    ['사나','별지기님은 속으신 거야. 삼백 해 동안.'],
    ['여울','속은 게 그분만이야? 이 땅 사람 전부지. 나도 「돌봐 주신다」고 배웠어.'],
    ['미아','그러니까 가요. 속은 채로 멈춰 있는 건, 이제 끝내야죠.'] ]},
},

goals:{5:[
  ['s2c8done','첫서리 마을에서 사나의 동생을 만나고, 동쪽 ▣ 멈춘 들을 건너자'],
  ['s2c9done','서리 숲 한쪽 ▣ 숨은 공방에서 이단자 여울을 찾자'],
  ['s2c10done','별내림 도시 「한밤」의 ▣ 거둠 창고에 무엇이 쌓였는지 확인하자'],
  ['nuriJoined','끌려간 여울을 구하러 ▣ 얼음 수로 너머 집행관의 감옥으로 가자'],
  ['s2c12done','여울이 찾아낸 기록을 따라 ▣ 역병의 옛 마을로 가자'],
  ['s2c13done','별지기의 궁으로 가서 별지기에게 모든 것을 알리자'],
  ['s2c14done','도시가 풀리고 있다 — ▣ 풀리는 거리를 뚫고 나가자'],
  ['part5Clear','숨은 고갯길을 넘어 ▣ 서리탑 아래로 가자'],
]},

elites:{ stillfield:{x:GEO.stillfield.E[0],y:GEO.stillfield.E[1],id:'bigCrow',lv:42}, depot:{x:GEO.depot.E[0],y:GEO.depot.E[1],id:'depotKeeper',lv:46} },

enemies:{
  bigCrow:    {elite:'stillfield',name:'멈춘 들의 큰 까마귀',...bos(31,52000,{atk:1.5,spd:16}),color:'#2a3040',weak:'arrow',look:'bat',big:2,palx:{b:'#2a3040',B:'#161a26',l:'#6a7890'},atkFx:'claw',moves:['eflurry','eatk','efreeze','echarge','eblast'],enrage:0.4},
  depotKeeper:{elite:'depot',name:'창고지기',...bos(33,60000,{atk:1.45}),color:'#3a3222',weak:'bolt',look:'brute',big:2,palx:{b:'#4a3e22',B:'#2a2412',l:'#c9a24a',e:'#8ff0ff'},atkFx:'smash',moves:['esmash','eatk','ecurse','echarge','eblast','edrain']},
  /* 8장 — 멈춘 들 */
  stillCrow:  {weak:'arrow',name:'멈춘 까마귀',...reg(30,{hp:.8,spd:19}),color:'#3a4250',pic:'frostGull',palx:{f:'#3a4250',F:'#22283a',l:'#6a7488'}},
  frostFox:   {aiSlow:0.25,weak:'fire',name:'서리 여우',...reg(30,{spd:17}),color:'#e8f0f8',pic:'collectorHound',palx:{f:'#e8f0f8',F:'#a8b8c8',l:'#ffffff'}},
  flakeWisp:  {aiFreeze:0.3,weak:'fire',name:'눈송이 정령',...reg(30,{hp:.85,mag:1.15}),aiMagic:0.5,color:'#cfeaf6',pic:'blizzardWisp',palx:{f:'#cfeaf6',F:'#8ab8d0',l:'#ffffff'}},
  /* 9장 — 서리 숲 · 숨은 공방. 풀리는 것들에는 약점이 없다 */
  thawTree:   {name:'풀리는 나무',...reg(31,{hp:1.35,spd:8}),color:'#6a5a48',pic:'boneWarden',palx:{f:'#6a5a48',F:'#4a3e30',l:'#8a7a60'}},
  meltHusk:   {undying:1,name:'녹는 허물',...reg(31,{mag:1.1}),aiMagic:0.4,color:'#8ab0c0',pic:'frostHusk',palx:{f:'#8ab0c0',F:'#5a8090',l:'#c8e4ee'}},
  vialWisp:   {weak:'bolt',name:'깨진 약병 정령',...reg(31,{hp:.8,mag:1.2}),aiMagic:0.6,color:'#8fdc6e',pic:'reapLantern',palx:{f:'#5a8a4a',F:'#3a5a30',l:'#b8f09a'}},
  failure:    {name:'실패작',...reg(31,{hp:1.1}),aiPoison:0.4,color:'#8a6ab8',pic:'stillSpray',palx:{f:'#8a6ab8',F:'#5a4488',l:'#c8a8f0'}},
  wardDoll:   {weak:'bolt',name:'지킴이 인형',...reg(31,{hp:1.2,def:1.3,spd:9}),color:'#b89a6a',pic:'collectorHand',palx:{f:'#b89a6a',F:'#7a6442',l:'#e8d0a0'}},
  boilPot:    {atkFx:'smash',weak:'ice',moves:['eatk','evenom','eaoe','echarge','eblast','esmash'],enrage:0.4,name:'끓는 솥',...bos(31,44000),color:'#6a5a2a',look:'golem',big:2,palx:{g:'#5a5038',G:'#38301e',l:'#8fdc6e',e:'#ffd54a'}},
  /* 10장 — 거둠 창고 */
  boxMimic:   {weak:'bolt',name:'상자 괴물',...reg(32,{hp:1.25,atk:1.1,spd:9}),color:'#7a5a32',pic:'iceCrab',palx:{f:'#7a5a32',F:'#4a3618',l:'#c9a24a'}},
  /* 11장 — 얼음 수로 · 집행관의 감옥 */
  canalEel:   {aiFreeze:0.25,weak:'bolt',name:'수로 장어',...reg(33,{spd:16}),color:'#3a6a8a',pic:'underIce',palx:{f:'#3a6a8a',F:'#224660',l:'#8fd0f0'}},
  scumWisp:   {weak:'fire',name:'물때 정령',...reg(33,{hp:.9,mag:1.1}),aiMagic:0.5,color:'#5a8a6a',pic:'stillSpray',palx:{f:'#5a8a6a',F:'#3a5e46',l:'#a8e0b8'}},
  prisonGuard:{weak:'bolt',name:'감옥 집행병',...reg(33,{hp:1.2,def:1.25}),color:'#2a2a36',pic:'collectorHand',palx:{f:'#2a2a36',F:'#16161e',l:'#c9a24a'}},
  chainShade: {undying:1,weak:'bolt',name:'사슬 그림자',...reg(33,{mag:1.15}),aiMagic:0.5,color:'#1e1e2a',pic:'frostHusk',palx:{f:'#2a2a3a',F:'#14141e',l:'#c9a24a'}},
  chainCollector:{atkFx:'dark',weak:'bolt',moves:['eatk','eslow','ecurse','echarge','eblast','eflurry','efreeze'],enrage:0.4,name:'사슬의 수집관',...bos(33,52000,{spd:12}),color:'#1e1e28'},
  /* 12장 — 역병의 옛 마을 */
  plagueRat:  {weak:'fire',name:'역병 쥐',...reg(34,{hp:.8,spd:19}),aiPoison:0.5,color:'#6a7458',pic:'snowHare',palx:{f:'#6a7458',F:'#444c38',l:'#a0aa88'}},
  sickMist:   {weak:'fire',name:'병든 안개',...reg(34,{hp:.9,mag:1.2}),aiMagic:0.5,aiPoison:0.3,color:'#a8b86a',pic:'blizzardWisp',palx:{f:'#a8b86a',F:'#6a7a3a',l:'#e0ec9a'}},
  stillRinger:{undying:1,name:'멈춘 종지기의 종',...reg(34,{hp:1.3,spd:8}),color:'#8a6a3a',pic:'reapLantern',palx:{f:'#8a6a3a',F:'#5a4420',l:'#d8b04a'}},
  firstPlague:{atkFx:'dark',weak:'fire',moves:['evenom','eatk','eaoe','ecurse','echarge','eblast'],enrage:0.4,name:'첫 역병',...bos(34,56000),color:'#6a7a3a',look:'gale',big:2,palx:{a:'#6a7a3a',A:'#3a4a1e',l:'#d0e08a',e:'#ffffff'}},
  /* 13장 — 별지기의 궁 */
  courtGuard: {weak:'bolt',name:'궁 근위',...reg(35,{hp:1.25,def:1.3}),color:'#8aa4c8',pic:'collectorHand',palx:{f:'#8aa4c8',F:'#566e94',l:'#e8f2ff'}},
  starMaid:   {aiFreeze:0.3,weak:'fire',name:'별빛 시녀',...reg(35,{hp:.9,mag:1.2}),aiMagic:0.6,color:'#cfe4f4',pic:'frostHusk',palx:{f:'#cfe4f4',F:'#94b0c8',l:'#ffffff'}},
  collScout:  {aiSlow:0.3,weak:'bolt',name:'수집 척후',...reg(35,{spd:18}),color:'#a8862a',pic:'collectorHound',palx:{f:'#3a3222',F:'#1e1a10',l:'#c9a24a'}},
  frostCaptain:{atkFx:'heavy',weak:'fire',moves:['eatk','eflurry','efreeze','echarge','eblast','esmash'],enrage:0.4,name:'서리 기사단장',...bos(35,60000,{spd:12}),color:'#8aa4c8',look:'raider',big:2,palx:{b:'#8aa4c8',B:'#566e94',e:'#8ff0ff'}},
  kalikFake:  {weak:null,name:'재상 칼릭',hp:999999,atk:520,mag:480,def:80,spd:40,exp:0,gold:0,boss:true,color:'#c9a24a',pic:'kalik',look:'gatekeeper',atkFx:'dark',big:1},
  /* 14장 — 풀리는 거리 · 숨은 고갯길 */
  unravelShade:{name:'풀리는 그림자',...reg(36,{mag:1.15}),aiMagic:0.5,color:'#8a94a4',pic:'stillSpray',palx:{f:'#8a94a4',F:'#5a6474',l:'#c8d0dc'}},
  crumbleStatue:{name:'무너지는 석상',...reg(36,{hp:1.4,def:1.2,spd:8}),color:'#8a8a8a',pic:'frostGiant',palx:{f:'#8a8a8a',F:'#5a5a5a',l:'#bcbcbc'}},
  frostEagle: {weak:'arrow',name:'서리 독수리',...reg(36,{hp:.9,spd:21,atk:1.1}),color:'#f0f6ff',pic:'frostGull',palx:{f:'#f0f6ff',F:'#b0c0d8',l:'#ffffff'}},
  passWolf:   {weak:'fire',name:'고갯길 늑대',...reg(36,{spd:17}),color:'#9ab0c0',look:'wolf',palx:{f:'#9ab0c0',F:'#62788a',l:'#d8e8f2'}},
  fallingBell:{atkFx:'smash',moves:['esmash','eaoe','eatk','echarge','eblast','eslow'],enrage:0.4,name:'무너지는 종탑',...bos(36,66000,{spd:8}),color:'#8a6a3a',look:'sentinel',big:3,palx:{s:'#8a6a3a',S:'#5a4420',l:'#d8b04a',e:'#ffffff'}},
},

members:{
  /* 연금술사 — 약을 더 잘 쓰고, 적을 무르게 만든다. 주술사보다 약하지만 빠르고, 아이템을 아낀다 */
  '여울':{cls:'연금술사', art:'nuri', stats:[26,26,5,5,12,9], skills:[], color:NURI, set:{weapon:'oldFlask',armor:'hoarRobe',head:'hoarHelm'}},
},

jobs:{
  lancer: {base:'창술사',  name:'돌격창병', col:'#9fe8e0', role:'가장 먼저 뛰어들어 꿰뚫는다',   bonus:{atk:12,spd:6},      grow:{hp:7,mp:2,atk:3,def:1,mag:1,spd:2}},
  phalanx:{base:'창술사',  name:'방진창병', col:'#b8d8d0', role:'창을 세워 곁의 동료를 가린다',   bonus:{hp:45,def:9},       grow:{hp:10,mp:2,atk:2,def:3,mag:1,spd:1}},
  brewer: {base:'연금술사',name:'조제사',   col:'#f0d890', role:'약으로 모두를 일으키고 북돋운다', bonus:{mp:25,mag:6,def:3}, grow:{hp:6,mp:5,atk:1,def:2,mag:3,spd:2}},
  bomber: {base:'연금술사',name:'폭약사',   col:'#ffb060', role:'불과 서리의 병을 던진다',         bonus:{mag:11,spd:4},      grow:{hp:6,mp:3,atk:1,def:1,mag:4,spd:2}},
},
jobs2:{
  galeLance:{from:'lancer', name:'질풍창',   col:'#c8fff8', role:'바람보다 먼저 닿는 창',           bonus:{atk:16,spd:8},        grow:{hp:8,mp:3,atk:4,def:1,mag:1,spd:3}},
  ironWall: {from:'phalanx',name:'철벽창',   col:'#d8e8e4', role:'물러서지 않는 한 줄',             bonus:{hp:60,def:12,atk:5},  grow:{hp:12,mp:2,atk:2,def:3,mag:1,spd:1}},
  grandAlch:{from:'brewer', name:'대연금사', col:'#fff0b8', role:'만능약으로 싸움을 뒤집는다',       bonus:{mp:35,mag:10,def:5},  grow:{hp:7,mp:6,atk:1,def:2,mag:4,spd:2}},
  pyro:     {from:'bomber', name:'불꽃 장인',col:'#ffc880', role:'세 가지 불꽃을 한꺼번에 터뜨린다', bonus:{mag:17,spd:6},        grow:{hp:6,mp:4,atk:1,def:1,mag:5,spd:2}},
},

traits:{
  brew:     {name:'조제',     desc:'전투 중에 쓰는 물약·마나약의 효과가 1.5배'},
  thrift:   {name:'아껴 쓰기',desc:'전투 중에 아이템을 쓰면 30% 확률로 줄지 않는다'},
  quickHand:{name:'빠른 손',  desc:'아이템을 쓰는 행동은 가장 먼저 한다'},
},

skills:{
  /* 연금술사 */
  splashPotion:{name:'뿌리기',  fx:'heal',mp:8,kind:'healAll',power:1.6,target:'allAllies',msg:'의 뿌리기!',desc:'아군 전체 회복'},
  corrode:     {name:'부식액',  fx:'venom',mp:6,kind:'magic',power:1.4,weaken:4,target:'enemy',msg:'의 부식액!',desc:'단일 ×1.4 +약화 3턴'},
  smoke:       {name:'연막',    mp:8,kind:'buff',buff:'evadeT',turns:3,target:'allAllies',msg:'의 연막!',note:'전원이 적의 평타를 피하기 쉬워진다',desc:'아군 전체 회피↑ 2턴'},
  acidRain:    {name:'산성비',  fx:'rain',mp:14,kind:'magic',power:1.3,weaken:3,target:'allEnemies',msg:'의 산성비!',desc:'적 전체 ×1.3 +약화'},
  firstAidKit: {name:'응급 약', fx:'heal',mp:10,kind:'heal',power:2.6,cleanse:1,target:'ally',msg:'의 응급 약!',desc:'크게 회복 +상태이상 해제'},
  tonic:       {name:'강화약',  mp:9,kind:'buff',buff:'atkUp',turns:4,target:'allAllies',msg:'의 강화약!',note:'전원의 공격이 세진다',desc:'아군 전체 공격↑ 3턴'},
  lifeScent:   {name:'생기의 향',mp:14,kind:'buff',buff:'regenT',turns:4,target:'allAllies',msg:'의 생기의 향!',note:'전원이 매 턴 회복한다',desc:'아군 전체 턴마다 회복'},
  reviveDraught:{name:'되살리는 약',fx:'revive',mp:18,kind:'revive',power:0.6,target:'allyDead',msg:'의 되살리는 약!',desc:'쓰러진 아군 HP 60% 소생'},
  fireFlask:   {name:'화염병',  fx:'fire',el:'fire',mp:8,kind:'magic',power:2.0,target:'enemy',msg:'의 화염병!',desc:'단일 불 ×2'},
  frostFlask:  {name:'서리병',  fx:'ice',el:'ice',mp:8,kind:'magic',power:2.0,slow:3,target:'enemy',msg:'의 서리병!',desc:'단일 얼음 ×2 +둔화'},
  chainBlast:  {name:'연쇄 폭발',fx:'firestorm',el:'fire',mp:18,kind:'magic',power:1.7,target:'allEnemies',msg:'의 연쇄 폭발!',desc:'적 전체 불 ×1.7'},
  ultPanacea:  {name:'만능약',  fx:'veil',ult:1,mp:0,kind:'healAll',pct:0.8,veil:4,target:'allAllies',msg:'의 만능약!',desc:'전원 HP 80% 회복 +장막'},
  goldDraught: {name:'황금 약', fx:'heal',mp:24,kind:'heal',power:4.2,cleanse:1,target:'ally',msg:'의 황금 약!',desc:'한 사람을 거의 다 회복 +해제'},
  ultFireworks:{name:'큰 불꽃놀이',fx:'firestorm',el:'tri',ult:1,mp:0,kind:'magic',power:5.0,target:'allEnemies',msg:'의 큰 불꽃놀이!',desc:'전체 ×5 약점 자동'},
  fuse:        {name:'도화선',  fx:'fire',el:'fire',mp:20,kind:'magic',power:4.0,target:'enemy',msg:'의 도화선!',desc:'단일 불 ×4'},
  /* 창술사의 전직 기술 */
  charge:      {name:'돌진',    fx:'heavy',mp:8,kind:'phys',power:1.8,pri:1,target:'enemy',msg:'의 돌진!',desc:'단일 ×1.8 선제'},
  tripleThrust:{name:'연속 찌르기',fx:'double',mp:12,kind:'phys',power:0.9,hits:3,target:'enemy',msg:'의 연속 찌르기!',desc:'단일 ×0.9 3회'},
  pierceRush:  {name:'관통 돌격',fx:'wide',mp:18,kind:'phys',power:1.5,target:'allEnemies',msg:'의 관통 돌격!',desc:'적 전체 ×1.5'},
  pushBack:    {name:'밀어내기',fx:'heavy',mp:10,kind:'phys',power:1.4,slow:4,target:'enemy',msg:'의 밀어내기!',desc:'단일 ×1.4 +3턴 둔화'},
  spearWall:   {name:'창벽',    mp:16,kind:'buff',buff:'veil',turns:4,target:'allAllies',msg:'의 창벽!',note:'전원이 받는 피해가 줄어든다',desc:'아군 전체 피해↓ 3턴'},
  bindThrust:  {name:'꿰어 묶기',fx:'heavy',mp:20,kind:'phys',power:2.0,stun:0.4,target:'enemy',msg:'의 꿰어 묶기!',desc:'단일 ×2 +기절 40%'},
  ultWindCut:  {name:'바람 가르기',fx:'wide',ult:1,mp:0,kind:'phys',power:2.6,pri:1,target:'allEnemies',msg:'의 바람 가르기!',desc:'전체 ×2.6 선제'},
  comet:       {name:'꼬리별',  fx:'heavy',mp:22,kind:'phys',power:3.2,target:'enemy',msg:'의 꼬리별!',desc:'단일 ×3.2'},
  ultNoRetreat:{name:'물러서지 않는 줄',fx:'veil',ult:1,mp:0,kind:'healAll',pct:0.5,veil:4,target:'allAllies',msg:'의 물러서지 않는 줄!',desc:'전원 HP 50% 회복 +장막'},
  skewer:      {name:'한 줄 꿰기',fx:'heavy',mp:20,kind:'phys',power:2.2,slow:4,stun:0.3,target:'enemy',msg:'의 한 줄 꿰기!',desc:'단일 ×2.2 +둔화 +기절'},
},

learn:{
  '연금술사':[{lv:1,trait:'brew'},{lv:3,id:'splashPotion'},{lv:5,trait:'thrift'},{lv:7,id:'corrode'},{lv:10,id:'smoke'},{lv:15,id:'acidRain'},{lv:17,trait:'quickHand'},{lv:19,id:'firstAidKit'}],
  lancer:   [{lv:0,trait:'ambush'},{lv:0,id:'charge'},{lv:40,id:'tripleThrust'},{lv:43,id:'pierceRush'}],
  phalanx:  [{lv:0,trait:'cover'}, {lv:0,id:'pushBack'},{lv:40,id:'spearWall'},{lv:43,id:'bindThrust'}],
  brewer:   [{lv:0,id:'tonic'},{lv:0,id:'lifeScent'},{lv:50,id:'reviveDraught'}],
  bomber:   [{lv:0,id:'fireFlask'},{lv:0,id:'frostFlask'},{lv:50,id:'chainBlast'}],
  galeLance:[{lv:0,id:'ultWindCut'},{lv:52,id:'comet'}],
  ironWall: [{lv:0,id:'ultNoRetreat'},{lv:52,id:'skewer'}],
  grandAlch:[{lv:0,id:'ultPanacea'},{lv:56,id:'goldDraught'}],
  pyro:     [{lv:0,id:'ultFireworks'},{lv:56,id:'fuse'}],
},

/* 연금 조합의 재료(마물의 전리품)와 만능약 */
items:{
  frostHerb:{name:'서리풀',    mat:1,price:120},
  stillDew: {name:'멈춘 이슬', mat:1,price:140},
  brassDust:{name:'놋쇠 가루', mat:1,price:160},
  elixir:   {name:'만능약',hp:900,mp:300,price:1200},
},
recipes:{
  r1:{out:'megaPotion',n:2,need:{frostHerb:2}},
  r2:{out:'megaEther', n:2,need:{stillDew:2}},
  r3:{out:'revive',    n:1,need:{frostHerb:1,brassDust:1}},
  r4:{out:'elixir',    n:1,need:{frostHerb:2,stillDew:2,brassDust:1}},
},

equip:{
  oldFlask:  {name:'금 간 약병',     slot:'weapon',cls:['연금술사'],mag:78,price:5200},
  /* 12단계(첫서리) — 기슭 마을 「첫서리」 */
  hoarSword: {name:'첫서리검',       slot:'weapon',cls:['검사'],atk:76,price:6800},
  hoarStaff: {name:'첫서리 지팡이',  slot:'weapon',cls:['주술사','치유사'],mag:76,price:6800},
  hoarBow:   {name:'첫서리궁',       slot:'weapon',cls:['궁수'],atk:76,price:6800},
  hoarSpear: {name:'첫서리 작살',    slot:'weapon',cls:['창술사'],atk:77,price:6800},
  hoarPlate: {name:'첫서리 갑주',    slot:'armor',def:49,price:6100},
  hoarRobe:  {name:'첫서리 로브',    slot:'armor',def:31,mag:19,price:5900},
  hoarHelm:  {name:'첫서리 투구',    slot:'head',def:26,price:3600},
  /* 13단계(한밤) — 별내림 도시 「한밤」 */
  vigilSword:{name:'한밤검',         slot:'weapon',cls:['검사'],atk:84,price:8000},
  vigilStaff:{name:'한밤 지팡이',    slot:'weapon',cls:['주술사','치유사'],mag:84,price:8000},
  vigilBow:  {name:'한밤궁',         slot:'weapon',cls:['궁수'],atk:84,price:8000},
  vigilSpear:{name:'한밤 작살',      slot:'weapon',cls:['창술사'],atk:85,price:8000},
  vigilFlask:{name:'한밤 약병',      slot:'weapon',cls:['연금술사'],mag:85,price:8000},
  vigilPlate:{name:'한밤 갑주',      slot:'armor',def:54,price:7200},
  vigilRobe: {name:'한밤 로브',      slot:'armor',def:34,mag:21,price:7000},
  vigilHelm: {name:'한밤 투구',      slot:'head',def:29,price:4200},
  /* 마물 전리품(희귀) */
  crowFeather:{name:'멈춘 깃털',     slot:'feet',spd:9,def:4,fx:'evade',rare:1,price:3200},
  dollEye:    {name:'인형의 눈',     slot:'ring',mag:11,fx:'weakUp',rare:1,price:3400},
  /* 보스·숨은 강적·녹인 것의 고유 장비 */
  potLid:     {name:'솥뚜껑 방패',   slot:'hands',def:16,atk:4,fx:'aoeGuard',uniq:1,price:0},
  chainLink:  {name:'끊어진 사슬 고리',slot:'ring',atk:10,def:6,fx:'stunWard',uniq:1,price:0},
  plagueMask: {name:'역병 의사의 가면',slot:'head',def:27,mag:6,fx:'poisonWard',uniq:1,price:0},
  captainCrest:{name:'기사단장의 문장',slot:'ring',atk:12,def:5,fx:'guardCounter',uniq:1,price:0},
  bellClapper:{name:'종탑의 추',     slot:'ring',atk:9,mag:9,spd:5,fx:'first',uniq:1,price:0},
  crowKing:   {name:'큰 까마귀의 발톱',slot:'weapon',cls:['궁수'],atk:88,fx:'critUp',uniq:1,price:0},
  keeperKey:  {name:'창고지기의 열쇠 꾸러미',slot:'ring',def:9,mag:9,fx:'goldUp',uniq:1,price:0},
  scarecrowHat:{name:'허수아비의 밀짚모자',slot:'head',def:25,spd:5,fx:'evade',uniq:1,price:0},
  ferryLamp:  {name:'나룻배의 등',   slot:'ring',mag:10,def:6,fx:'mpRegen',uniq:1,price:0},
  shepherdCloak:{name:'양치기의 겉옷',slot:'armor',def:46,spd:6,fx:'thawWard',uniq:1,price:0},
},

/* 녹일까 말까 — 2부에도 셋. 부를 시작할 때 불씨 둘을 더 받는다 */
thaws:{
  scarecrow:{ area:'stillfield', x:GEO.stillfield.H[0], y:GEO.stillfield.H[1], name:'멈춘 허수아비',
    look:['밭 한가운데 얼어붙은 허수아비. 어깨에 앉으려던 참새 한 마리가, 내려앉기 직전에 멈춰 있다.'],
    after:['참새가 마저 내려앉는다. 한 번 울고, 놀란 듯 날아간다.','허수아비의 밀짚모자가 바람에 벗겨져 발밑에 떨어졌다. 삼백 해 만에 부는 바람이다.'],
    reward:{items:{scarecrowHat:1}}, note:'참새가 마저 내려앉았다가 날아갔다.' },
  ferry:{ area:'canal', x:GEO.canal.H[0], y:GEO.canal.H[1], name:'멈춘 나룻배',
    look:['수로 한가운데 멈춘 나룻배. 사공은 노를 물에 넣다 말았고, 뱃머리의 등은 켜진 채 얼어 있다.'],
    after:['노가 물을 가른다. 사공은 건너편에 닿자, 아무 일 없었다는 듯 배를 묶는다.','「삯은 됐소. 삼백 해나 기다리게 했으니.」 사공이 뱃머리의 등을 떼어 건넨다.'],
    reward:{gold:5000,items:{ferryLamp:1}}, note:'건너편에 닿았다. 삯은 받지 않았다.' },
  shepherd:{ area:'hiddenpass', x:GEO.hiddenpass.H[0], y:GEO.hiddenpass.H[1], name:'멈춘 양치기',
    look:['고갯마루에서 양을 부르다 멈춘 양치기. 입은 벌린 채이고, 양들은 이미 보이지 않는다.'],
    after:['부르던 소리가 마저 골짜기로 퍼진다. 대답은 없다. 양들은 삼백 해 전에 흩어졌다.','양치기는 한참 서 있다가, 겉옷을 벗어 내민다. 「추운 데로 가는구려. 나는 이제 내려가겠소.」'],
    reward:{items:{shepherdCloak:1,lifeSeed:1}}, note:'양들은 없었다. 그래도 고개를 내려갔다.' },
},

drops:{
  boilPot:{item:'potLid',done:'s2c9done',part:5}, chainCollector:{item:'chainLink',done:'nuriJoined',part:5}, firstPlague:{item:'plagueMask',done:'s2c12done',part:5},
  frostCaptain:{item:'captainCrest',done:'s2c13done',part:5}, fallingBell:{item:'bellClapper',done:'s2c14done',part:5},
  bigCrow:{item:'crowKing',part:5,elite:1}, depotKeeper:{item:'keeperKey',part:5,elite:1},
  stillCrow:{item:'crowFeather',rate:0.05,pity:20}, wardDoll:{item:'dollEye',rate:0.05,pity:20},
  frostFox:{item:'frostHerb',rate:0.3}, thawTree:{item:'frostHerb',rate:0.35}, plagueRat:{item:'frostHerb',rate:0.3}, passWolf:{item:'frostHerb',rate:0.3},
  flakeWisp:{item:'stillDew',rate:0.3}, meltHusk:{item:'stillDew',rate:0.3}, scumWisp:{item:'stillDew',rate:0.3}, starMaid:{item:'stillDew',rate:0.3}, unravelShade:{item:'stillDew',rate:0.3},
  vialWisp:{item:'brassDust',rate:0.3}, boxMimic:{item:'brassDust',rate:0.35}, prisonGuard:{item:'brassDust',rate:0.3}, courtGuard:{item:'brassDust',rate:0.3}, collScout:{item:'brassDust',rate:0.3},
},

areas:{
  /* ---- 8장 ---- */
  firstfrost:{ name:'기슭 마을 「첫서리」', theme:'town', tiles:'abbey', bgm:'s2town', cold:1, hud:'시즌2 8장', pal:PAL.town,
    src:TOWN.slice(), enc:null, respawn:{x:3,y:5},
    npcs:[
      {x:10,y:3,color:RAN,name:'란',look:'sanaBrother',lines:()=> storyFlags.s2c12done ? [
          say('란','누나, 나 어제보다 손톱이 길었어. 이거 좋은 거 맞지?',RAN) ] : [
          say('란','누나다. 누나, 나 손이 좀 이상해. 가만있어도 손끝이 흐려져.',RAN),
          say('란','아프진 않아. 근데 흐려진 데는 만져도 안 느껴져.',RAN) ]},
      {x:5,y:7,color:NPC,name:'첫서리 촌장',look:'iceFisher',lines:[
        say('첫서리 촌장','재상님 포고가 내려왔소. 남쪽의 불이 우리를 풀고 있다고. 그러니 수집관께 협조하라고.',NPC),
        say('첫서리 촌장','협조했지. 그런데 풀리는 사람은 줄지 않고 늘기만 하오.',NPC) ]},
      {x:12,y:7,color:'#9fb4c8',name:'멈춘 사람',look:'stillFolk',lines:[
        '물동이를 이고 가다 멈춘 사람. 물은 한 방울도 넘치지 않았다.' ]},
      {x:3,y:7,color:'#f0c27a',name:'첫서리 상인',look:'armsDealer',glyph:'◇',shop:shopBase.concat(['hoarSword','hoarStaff','hoarBow','hoarSpear','hoarPlate','hoarRobe','hoarHelm','emberCharm']).concat(seeds)} ],
    warps:[ {x:1,y:5,to:'stillshore',tx:13,ty:5,label:'기슭'},
            Object.assign({x:14,y:5,label:'멈춘 들'},into('stillfield','1')) ],
    onEnter:'ev_p5_start' },
  stillfield: area('stillfield',{ name:'멈춘 들', theme:'ash', tiles:'snow', bgm:'s2field', hud:'시즌2 8장', pal:PAL.field,
    enc:{ pool:['stillCrow','frostFox','flakeWisp'], rate:0.2, pow:1.0, hpw:1.0 },
    warps:{ 1:{to:'firstfrost',tx:13,ty:5,label:'첫서리'}, 2:{to:'frostwood:1',label:'서리 숲'} },
    loot:[{gold:2400,item:'megaPotion'},{item:'powerSeed'},{gold:2600,item:'megaEther'}], onEnter:'ev_s2_field_enter' }),
  /* ---- 9장 ---- */
  frostwood: area('frostwood',{ name:'서리 숲', theme:'ash', tiles:'icesea', bgm:'s2field', hud:'시즌2 9장', pal:PAL.field,
    enc:{ pool:['thawTree','frostFox','meltHusk'], rate:0.2, pow:1.0, hpw:1.05 },
    warps:{ 1:{to:'stillfield:2',label:'멈춘 들'}, 3:{to:'workshop:1',label:'공방'}, 2:{to:'midnight',tx:2,ty:5,label:'한밤',need:'s2c9done',block:'숲이 깊어 길을 알 수 없다. 이 숲 어딘가에 산다는 이단자를 먼저 찾자.'} },
    loot:[{gold:2800,item:'megaEther'},{item:'wisdomSeed'},{gold:3000,item:'revive'}], onEnter:'ev_s2_wood_enter' }),
  workshop: area('workshop',{ indoor:1, name:'숨은 공방', tiles:'crypt', hud:'시즌2 9장', pal:PAL.work,
    enc:{ pool:['vialWisp','failure','wardDoll'], rate:0.2, pow:1.0, hpw:1.05 },
    warps:{ 1:{to:'frostwood:3',label:'숲'} },
    loot:[{item:'hoarRobe'},{gold:3200,item:'megaPotion'},{item:'guardSeed'},{gold:3400,item:'megaEther'}],
    eventTile:'ev_s2_pot', eventMob:'boilPot', eventDone:'s2c9done', onEnter:'ev_s2_work_enter' }),
  /* ---- 10장 ---- */
  midnight:{ name:'별내림 도시 「한밤」', theme:'town', tiles:'capital', bgm:'s2town', cold:1, hud:'시즌2 10장', pal:PAL.town,
    src:TOWN.slice(), enc:null, respawn:{x:3,y:5},
    npcs:[
      {x:8,y:3,color:KAL,name:'재상 칼릭',look:'kalikNpc',when:()=>!storyFlags.s2c13done,lines:()=> storyFlags.s2c10done ? [
          say('재상 칼릭','창고를 보셨다고요. 놀라셨겠습니다. 그것은 풀리는 이들에게서 덜어 낸 「넘치는 시간」입니다. 그대로 두면 그들을 터뜨리지요.',KAL),
          say('재상 칼릭','돌보는 일은 늘 보기에 좋지만은 않습니다. 별지기님께는 제가 잘 말씀드리겠습니다.',KAL) ] : [
          say('재상 칼릭','남쪽에서 오신 손님들이군요. 먼 길이었지요. 이 땅의 재상 칼릭입니다.',KAL),
          say('재상 칼릭','여러분이 켠 불이 우리 백성을 풀고 있습니다. 탓하려는 것이 아닙니다 — 모르고 하신 일이니까요.',KAL),
          say('재상 칼릭','천천히 둘러보십시오. 삼백 해 동안 아무도 잃지 않은 도시입니다.',KAL) ]},
      {x:5,y:3,color:NPC,name:'한밤의 시민',look:'nightCitizen',lines:[
        say('한밤의 시민','재상님은 삼백 해 동안 하루도 쉬지 않으셨어요. 저희는 그분 덕에 아무도 잃지 않았지요.',NPC),
        say('한밤의 시민','…다만 요즘 옆집 아이가 안 보여요. 수집관께서 「돌보러」 데려가셨다는데.',NPC) ]},
      {x:12,y:7,color:NPC,name:'늙지 않는 노인',look:'nightCitizen',lines:[
        say('늙지 않는 노인','나는 삼백 해째 일흔이오. 일흔 살의 무릎으로 삼백 해를 살았지.',NPC),
        say('늙지 않는 노인','젊은이, 끝이 없다는 건 말이오 — 낫지도 않는다는 뜻이오.',NPC) ]},
      {x:3,y:7,color:'#f0c27a',name:'한밤의 상인',look:'armsDealer',glyph:'◇',shop:shopBase.concat(['elixir','vigilSword','vigilStaff','vigilBow','vigilSpear','vigilFlask','vigilPlate','vigilRobe','vigilHelm','emberCharm','dawnBell']).concat(seeds)} ],
    warps:[ Object.assign({x:1,y:5,label:'서리 숲'},into('frostwood','2')),
            Object.assign({x:1,y:1,label:'창고'},into('depot','1')),
            Object.assign({x:8,y:9,label:'수로',need:'s2c10done',block:'수로로 내려가는 문은 잠겨 있다. 먼저 거둠 창고를 살펴보자.'},into('canal','1')),
            Object.assign({x:14,y:1,label:'옛 마을',need:'nuriJoined',block:'성벽 밖 옛 마을로 가는 길은 지도에 없다. 길을 아는 사람이 필요하다.'},into('plaguetown','1')),
            Object.assign({x:8,y:1,label:'궁',need:'s2c12done',block:'별지기의 궁. 빈손으로 가서 할 말이 없다 — 증거를 찾은 뒤에 오자.'},into('starpalace','1')),
            Object.assign({x:14,y:5,label:'거리',when:'s2c13done'},into('unravel','1')) ],
    onEnter:'ev_s2_city_enter' },
  depot: area('depot',{ indoor:1, name:'거둠 창고', tiles:'keep', hud:'시즌2 10장', pal:PAL.brass,
    enc:{ pool:['collectorHand','reapLantern','boxMimic'], rate:0.2, pow:1.12, hpw:1.3 },
    warps:{ 1:{to:'midnight',tx:2,ty:1,label:'한밤'} },
    loot:[{gold:3600,item:'megaEther'},{item:'vigilHelm'},{item:'lifeSeed'},{gold:4000,item:'revive'}],
    eventTile:'ev_s2_depot', eventDone:'s2c10done', onEnter:'ev_s2_depot_enter' }),
  /* ---- 11장 ---- */
  canal: area('canal',{ name:'얼음 수로', theme:'ash', tiles:'fleet', bgm:'s2field', hud:'시즌2 11장', pal:PAL.field,
    enc:{ pool:['canalEel','scumWisp','iceCrab'], rate:0.2, pow:1.0, hpw:1.0 },
    warps:{ 1:{to:'midnight',tx:8,ty:8,label:'한밤'}, 2:{to:'prison:1',label:'감옥'} },
    loot:[{gold:3800,item:'megaPotion'},{item:'powerSeed'},{gold:4000,item:'megaEther'}], onEnter:'ev_s2_canal_enter' }),
  prison: area('prison',{ indoor:1, name:'집행관의 감옥', tiles:'keep', hud:'시즌2 11장', pal:PAL.brass,
    enc:{ pool:['prisonGuard','chainShade','collectorHound'], rate:0.2, pow:1.0, hpw:1.05 },
    warps:{ 1:{to:'canal:2',label:'수로'} },
    loot:[{item:'vigilRobe'},{gold:4200,item:'megaPotion'},{item:'wisdomSeed'},{gold:4400,item:'elixir'}],
    eventTile:'ev_s2_chain', eventMob:'chainCollector', eventDone:'nuriJoined', onEnter:'ev_s2_prison_enter' }),
  /* ---- 12장 ---- */
  plaguetown: area('plaguetown',{ name:'역병의 옛 마을', tiles:'crypt', hud:'시즌2 12장', pal:PAL.sick, trapMsg:'썩은 마루가 꺼졌다! (전원 HP 피해)',
    enc:{ pool:['plagueRat','sickMist','stillRinger'], rate:0.2, pow:1.0, hpw:1.05 },
    warps:{ 1:{to:'midnight',tx:13,ty:1,label:'한밤'} },
    loot:[{gold:4400,item:'megaEther'},{item:'guardSeed'},{item:'vigilPlate'},{gold:4600,item:'revive'}],
    eventTile:'ev_s2_plague', eventMob:'firstPlague', eventDone:'s2c12done', onEnter:'ev_s2_plague_enter' }),
  /* ---- 13장 ---- */
  starpalace: area('starpalace',{ indoor:1, name:'별지기의 궁', tiles:'palace', hud:'시즌2 13장', pal:PAL.court,
    enc:{ pool:['courtGuard','starMaid','collScout'], rate:0.2, pow:1.0, hpw:1.05 },
    warps:{ 1:{to:'midnight',tx:8,ty:2,label:'한밤'} },
    loot:[{gold:4800,item:'megaPotion'},{item:'lifeSeed'},{item:'vigilSword'},{gold:5000,item:'elixir'}],
    eventTile:'ev_s2_captain', eventMob:'frostCaptain', eventDone:'s2c13done', onEnter:'ev_s2_palace_enter' }),
  /* ---- 14장 ---- */
  unravel: area('unravel',{ name:'풀리는 거리', tiles:'capital', hud:'시즌2 14장', pal:PAL.court, trapMsg:'발밑의 돌이 풀려 꺼졌다! (전원 HP 피해)',
    enc:{ pool:['unravelShade','crumbleStatue','meltHusk'], rate:0.2, pow:1.12, hpw:1.25 },
    warps:{ 1:{to:'midnight',tx:13,ty:5,label:'한밤'}, 2:{to:'hiddenpass:1',label:'고갯길'} },
    loot:[{gold:5000,item:'megaEther'},{item:'powerSeed'},{gold:5200,item:'elixir'}],
    eventTile:'ev_s2_bell', eventMob:'fallingBell', eventDone:'s2c14done', onEnter:'ev_s2_unravel_enter' }),
  hiddenpass: area('hiddenpass',{ name:'숨은 고갯길', theme:'ash', tiles:'snow', bgm:'s2field', hud:'시즌2 14장', pal:PAL.field,
    enc:{ pool:['frostEagle','passWolf','collScout'], rate:0.2, pow:1.0, hpw:1.05 },
    warps:{ 1:{to:'unravel:2',label:'거리'}, 2:{to:'towerfoot',tx:2,ty:5,label:'탑 아래'} },
    loot:[{gold:5400,item:'megaPotion'},{item:'wisdomSeed'},{gold:5600,item:'revive'}] }),
  towerfoot:{ name:'서리탑 아래', theme:'ash', tiles:'snow', bgm:'s2field', cold:1, hud:'시즌2 14장', pal:PAL.field,
    src:ROAD.slice(), enc:null, respawn:{x:2,y:5}, npcs:[],
    warps:[ Object.assign({x:1,y:5,label:'고갯길'},into('hiddenpass','2')),
            {x:14,y:5,to:'towercamp',tx:2,ty:5,label:'야영지',when:'part5Clear'} ],
    onEnter:'ev_s2p5_end' },
},

/* 시즌 2 · 2부부터 시작(개발자 모드): 1부를 끝낸 일행 — 레벨 40, 사나는 돌격창병 */
starts:{
  5:()=>{ CONTENT.starts[4](); const F=storyFlags; F.s2Fresh=false; for(const k of ['p4Started','s2c1done','s2c2done','sanaJoined','lordTold','s2c5done','s2c6done','s2c7done','part4Clear']) F[k]=true;
    joinMember('사나'); const s=memberOf('사나'); if(s) changeJob(s,'lancer'); F.sanaJob1=true;
    allMembers().forEach(p=>{ while(p.lv<40) levelUp(p); p.hp=p.maxhp; p.mp=p.maxmp; });
    Object.assign(inventory,{megaPotion:8,megaEther:6,revive:5, rimeSword:1,rimeStaff:2,rimeBow:1,rimeSpear:1,rimePlate:3,rimeRobe:2,rimeHelm:5}); gold=12000; allMembers().forEach(p=>equipBest(p)); },
},

events:{
  /* ================= 제8장 「변하지 않는 마을」 ================= */
  ev_p5_start:()=>{ const F=storyFlags; if(F.p5Started) return; F.p5Started=true; F.embers=embersLeft()+2; loadArea('firstfrost',2,5,'right');
    const next=()=>{ if(F.sanaJob1){ saveGame(); return; } F.sanaJob1=true; openJobPick('사나',(id,got)=>{ showMsg([ id?('사나 — 「'+jobName(memberOf('사나'))+'」의 길로 나아갔다!  '+(got||[]).join(' · ')):'…' ],()=>{ saveGame(); }); }); };
    showMsg([
      "— 시즌 2 「떨어진 빛들」 · 제2부 「멈춘 땅」 —",
      "기슭 마을 「첫서리」. 굴뚝마다 연기가 멈춘 채 서 있다. 사람들은 그 아래를 아무렇지 않게 오간다.",
      say('사나','란! 누나 왔어.',SANA),
      say('란','누나. 그 사람들이 불 켠 사람들이야? 생각보다 안 무섭게 생겼네.',RAN),
      "란의 왼손 손끝이 물에 풀린 먹처럼 흐려져 있다. 「풀림」이다.",
      say('미아','…아프지 않대요. 그게 더 무서워요.',M),
      say('사나','재상님 포고로는, 너희 등대만 끄면 멎는댔어. 난 그걸 믿고 바다를 건넜지.',SANA),
      say('카엘','끄지 않고 멎게 할 길을 찾으러 온 거야. 이 땅을 아는 사람이 필요해.',K),
      say('사나','숲에 이단자가 하나 살아. 「변하게 하는 기술」을 한다는 애. 다들 피하지만 — 풀림을 아는 건 걔뿐이야.',SANA),
      "(불씨를 둘 더 얻었다 — 멈춘 것을 녹일 수 있다.)",
      "— 제8장 「변하지 않는 마을」 —",
      "사나가 창을 고쳐 쥔다. 이 땅에서는, 더 멀리 찌를 수 있어야 한다." ], next); },
  ev_s2_field_enter:()=>{ const F=storyFlags; if(F.s2FieldIn) return; F.s2FieldIn=true; F.s2c8done=true;
    showMsg([
      "멈춘 들 — 보리 이삭이 바람에 눕다 만 채 서 있다. 그 사이를, 풀린 것들이 돌아다닌다.",
      say('코르','까마귀가 허공에 박혀 있어. 근데 저기 저건 움직이네.',C),
      say('사나','멈췄다가 풀린 것들이야. 풀리면 제 모습을 잃고 저렇게 돼.',SANA) ], ()=>{ saveGame(); }); },
  /* ================= 제9장 「이단자의 솥」 ================= */
  ev_s2_wood_enter:()=>{ if(storyFlags.s2WoodIn) return; storyFlags.s2WoodIn=true;
    showMsg([ "서리 숲 — 나무마다 잎이 떨어지다 멈췄다. 어떤 나무는 줄기부터 흐려지고 있다.",
      say('사나','공방은 숲 한쪽 굴이야. 표시는 없어. 들키면 끌려가니까.',SANA) ]); },
  ev_s2_work_enter:()=>{ if(storyFlags.s2WorkIn) return; storyFlags.s2WorkIn=true;
    showMsg([ "숨은 공방 — 벽마다 병이 가득하다. 이 땅에서 처음 맡는, 무언가 끓는 냄새.",
      say('카엘','불을 쓰고 있어. 뭔가가… 변하고 있어. 이 땅에서.',K),
      "(곳곳의 장치를 눌러야 깊은 방의 얼음 문이 녹는다.)" ]); },
  ev_s2_pot:()=>{ const F=storyFlags; if(F.s2c9done) return; if(F.potDown){ runEvent('ev_s2_pot_after'); return; }
    showMsg([ "깊은 방 한가운데, 사람 키만 한 솥이 혼자 끓고 있다. 뚜껑이 들썩인다.",
      say('???','앗, 거기 서! 그거 건드리면 — 아, 늦었다.',NURI),
      "솥이 다리를 뻗고 일어선다." ], ()=>{ startBattle(['boilPot','vialWisp','vialWisp'],true,{onWin:'ev_s2_pot_after'}); }); },
  ev_s2_pot_after:()=>{ const F=storyFlags; F.potDown=true; F.s2c9done=true; saveGame();
    showMsg([ "솥이 주저앉는다. 선반 뒤에서, 보안경을 이마에 올린 아이가 기어 나온다.",
      say('여울','삼백 해짜리 실패작을 잡았네. 고마워, 걔 요즘 말을 안 들었거든. 나는 여울.',NURI),
      say('사나','풀림을 안다며. 내 동생이 풀리고 있어.',SANA),
      say('여울','알지. 그리고 그거, 남쪽 불 때문 아니야.',NURI),
      say('카엘','…뭐라고?',K),
      say('여울','풀리는 사람한테서 뭐가 빠져나가는지 재 봤어. 「시간」이야. 누가 빼 가고 있어. 불은 핑계고.',NURI),
      say('여울','증거는 도시 창고에 있을걸. 나는 못 가. 얼굴이 팔렸거든. 숲 끝의 샛길을 알려 줄게.',NURI),
      "(서리 숲 동쪽 길로 별내림 도시 「한밤」에 갈 수 있다.)" ], ()=>{ saveGame(); }); },
  /* ================= 제10장 「친절한 얼굴」 ================= */
  ev_s2_city_enter:()=>{ const F=storyFlags; if(F.s2CityIn) return; F.s2CityIn=true;
    showMsg([ "별내림 도시 「한밤」. 하늘의 푸른 별 바로 아래. 삼백 해 동안 한 번도 날이 밝지 않은 도시.",
      "거리는 깨끗하고, 사람들은 친절하다. 아무도 늙지 않았고, 아무도 자라지 않았다.",
      say('미아','…아이들이 놀지를 않아요. 다들 가만히 앉아 있어요.',M),
      "— 제10장 「친절한 얼굴」 —",
      "재상 칼릭을 만나 보고, 북서쪽 ▣ 거둠 창고를 살펴보자." ]); },
  ev_s2_depot_enter:()=>{ if(storyFlags.s2DepotIn) return; storyFlags.s2DepotIn=true;
    showMsg([ "거둠 창고 — 선반마다 놋쇠 등롱이 줄지어 있다. 등롱마다 푸른 빛 한 덩이가 갇혀 있다.",
      say('코르','선단에서 본 그 등롱이야. 여긴 몇천 개는 되겠는데.',C) ]); },
  ev_s2_depot:()=>{ const F=storyFlags; if(F.s2c10done) return; if(F.depotDown){ runEvent('ev_s2_depot_after'); return; }
    showMsg([ "창고 깊은 곳. 등롱마다 이름표가 붙어 있다. 사람 이름이다.",
      say('미아','「첫서리의 란 — 넉 달 치」… 이건…',M),
      say('사나','…란의 손끝이야. 이 안에 있는 게.',SANA),
      "등롱을 채우던 일꾼들이 돌아본다." ], ()=>{ startBattle(['collectorHand','reapLantern','collectorHand'],true,{onWin:'ev_s2_depot_after'}); }); },
  ev_s2_depot_after:()=>{ const F=storyFlags; F.depotDown=true; F.s2c10done=true; saveGame();
    showMsg([ "일꾼들이 흩어진다. 사나가 「란」의 등롱을 품에 넣는다.",
      say('카엘','풀림은 병이 아니야. 누가 사람들의 시간을 거둬 가는 거야. 여울 말이 맞았어.',K),
      say('테리','재상은 「돌보는 일」이라고 했지.',T),
      "그때, 밖에서 종이 울린다. 포고꾼의 목소리.",
      "「이단자 여울을 숲에서 붙잡았다. 재상님의 명으로 집행관의 감옥에 가둔다.」",
      say('사나','…우리가 다녀간 걸 알았어. 수로로 가자. 감옥은 그 끝이야.',SANA),
      "— 제11장 「여섯째」 —" ], ()=>{ saveGame(); }); },
  /* ================= 제11장 「여섯째」 ================= */
  ev_s2_canal_enter:()=>{ if(storyFlags.s2CanalIn) return; storyFlags.s2CanalIn=true;
    showMsg([ "얼음 수로 — 도시 밑을 흐르다 멈춘 물길. 군데군데 미끄러운 얼음이 깔려 있다." ]); },
  ev_s2_prison_enter:()=>{ if(storyFlags.s2PrisonIn) return; storyFlags.s2PrisonIn=true;
    showMsg([ "집행관의 감옥 — 창살마다 사슬이 감겨 있다. 갇힌 사람은 없다. 멈춘 사람을 가둘 필요는 없으니까.",
      say('코르','그럼 이 감옥은 누굴 가두려고 지은 거야.',C),
      say('사나','…변하려는 사람.',SANA) ]); },
  ev_s2_chain:()=>{ const F=storyFlags; if(F.nuriJoined) return; if(F.chainDown){ runEvent('ev_s2_chain_after'); return; }
    showMsg([ "가장 깊은 방. 여울이 사슬에 묶여 있고, 그 앞에 놋쇠 가면을 쓴 수집관이 서 있다.",
      say('사슬의 수집관','남쪽의 손님들. 재상께서 말씀하셨다 — 정중히 돌려보내라고.',KAL),
      say('사슬의 수집관','이단자는 두고 가라. 이 아이의 시간은 유난히 빨리 흐른다. 거둘 것이 많다.',KAL),
      say('여울','들었지? 나 비싼 몸이야. 그러니까 빨리 좀 풀어 줘!',NURI) ], ()=>{ startBattle(['chainCollector','prisonGuard','prisonGuard'],true,{onWin:'ev_s2_chain_after'}); }); },
  ev_s2_chain_after:()=>{ const F=storyFlags; F.chainDown=true; saveGame();
    const done=()=>{ F.nuriJoined=true; F.s2c11done=true; showMsg([
        "— 여울이 일행에 들어왔다. 이제 여섯이다 —",
        "싸움에 나서는 것은 다섯까지. 남은 한 사람은 「동행」이 되어 싸움마다 돕는다.",
        "(메뉴 → 「편성 바꾸기」에서 나설 사람을 고른다. 「연금 조합」에서는 마물의 재료로 약을 만든다.)",
        "— 제12장 「역병의 진실」 —",
        "한밤의 북동쪽, 성벽 밖 ▣ 역병의 옛 마을로 가자." ], ()=>{ saveGame(); }); };
    showMsg([ "수집관의 가면이 깨진다. 안은 비어 있다. 사슬만 바닥에 쏟아진다.",
      say('여울','휴. 고마워. 근데 나, 갇혀 있는 동안 저놈 장부를 봤어.',NURI),
      say('여울','삼백 해 전 역병. 그거 저절로 돈 게 아니야. 「옛 마을 — 첫 뿌림」이라고 적혀 있었어.',NURI),
      say('카엘','누가 퍼뜨렸다는 거야?',K),
      say('여울','가 보면 알겠지. 길은 내가 알아. …같이 가도 돼? 숲으로는 못 돌아가.',NURI),
      say('테리','물어볼 것도 없지.',T) ], ()=>{ joinMember('여울'); openJobPick('여울',(id,got)=>{ showMsg([ id?('여울 — 「'+jobName(memberOf('여울'))+'」의 길로 나아갔다!  '+(got||[]).join(' · ')):'…' ], done); }); }); },
  /* ================= 제12장 「역병의 진실」 ================= */
  ev_s2_plague_enter:()=>{ if(storyFlags.s2PlagueIn) return; storyFlags.s2PlagueIn=true;
    showMsg([ "역병의 옛 마을 — 삼백 해 전, 역병이 처음 돈 곳. 이 땅에서 유일하게 「죽은 사람」이 있었던 마을.",
      say('미아','무덤이 있어요. 이 땅에 와서 처음 봐요.',M),
      say('여울','멈추기 전에 죽은 사람들이야. 그래서 다들 멈추는 걸 고마워했지.',NURI) ]); },
  ev_s2_plague:()=>{ const F=storyFlags; if(F.s2c12done) return; if(F.plagueDown){ runEvent('ev_s2_plague_after'); return; }
    showMsg([ "마을 우물. 바닥에 놋쇠 항아리 하나가 박혀 있다. 삼백 해 전의 것이다. 재상의 인장이 찍혀 있다.",
      say('여울','이거야. 「첫 뿌림」. 역병은 이 항아리에서 나왔어.',NURI),
      "항아리가 깨진다. 안에 갇혀 있던 것이 — 삼백 해 만에 기어 나온다." ], ()=>{ startBattle(['firstPlague'],true,{onWin:'ev_s2_plague_after'}); }); },
  ev_s2_plague_after:()=>{ const F=storyFlags; F.plagueDown=true; F.s2c12done=true; saveGame();
    const s=memberOf('사나'); let got=null; if(s&&s.job&&!s.job2) got=advanceJob(s,inheritFor(s.job)[0]);
    showMsg([ "역병이 흩어진다. 깨진 항아리 조각에, 재상 칼릭의 인장이 또렷하다.",
      say('카엘','역병을 퍼뜨리고, 「멈추면 잃지 않는다」고 가르치고, 멈춘 사람들의 시간을 거둬 먹었어. 삼백 해 동안.',K),
      say('사나','…나는 그 사람 포고를 믿고 너희를 죽이러 갔어.',SANA),
      say('테리','지금은 여기 있잖아.',T),
      say('사나','그래. 그러니까 이번엔 맞는 쪽을 찌를 거야.',SANA),
      got?('사나 — 「'+jobName(s)+'」(으)로 나아갔다!  '+got.join(' · ')):'사나가 창을 고쳐 쥔다.',
      "— 제13장 「본색」 —",
      "항아리 조각을 들고, 별지기의 궁으로 가자." ], ()=>{ saveGame(); }); },
  /* ================= 제13장 「본색」 ================= */
  ev_s2_palace_enter:()=>{ if(storyFlags.s2PalaceIn) return; storyFlags.s2PalaceIn=true;
    showMsg([ "별지기의 궁 — 푸른 별빛이 천장에서 곧게 내려온다. 근위들이 길을 막는다.",
      say('궁 근위','별지기님은 아무도 만나지 않으신다. 재상님의 명이다.',STAR) ]); },
  ev_s2_captain:()=>{ const F=storyFlags; if(F.s2c13done) return; if(F.captainDown){ runEvent('ev_s2_kalik'); return; }
    showMsg([ "옥좌의 방 앞. 서리 기사단장이 검을 뽑는다.",
      say('서리 기사단장','삼백 해 동안 이 문을 지켰다. 그 삼백 해 동안, 이 문으로 나쁜 소식이 든 적은 없다.',STAR),
      say('미아','나쁜 소식을 막는 게 지키는 건 아니에요.',M) ], ()=>{ startBattle(['frostCaptain','courtGuard','courtGuard'],true,{onWin:'ev_s2_kalik'}); }); },
  ev_s2_kalik:()=>{ const F=storyFlags; F.captainDown=true; saveGame();
    showMsg([ "문이 열린다. 옥좌에 앉은 별지기 — 그리고 그 곁에 선 재상 칼릭.",
      say('별지기','…역병이, 뿌려진 것이었다고.',STAR),
      say('재상 칼릭','삼백 해를 섬겼습니다, 별지기님. 그 삼백 해의 값을 이제 받겠습니다.',KAL),
      "칼릭의 얼굴에서 친절이 벗겨진다. 손을 뻗자, 천장의 별빛이 그의 손으로 빨려 든다.",
      say('칼릭','나는 모든 빛의 주인이다. 여명도, 별빛도. 흩어진 것은 한 손에 모여야 한다.',KAL) ],
      ()=>{ startBattle(['kalikFake'],true,{onWin:'ev_s2_kalik_after',onLose:'ev_s2_kalik_after',loseMsg:'칼릭에게는 무엇도 닿지 않는다… 이길 수 없는 싸움이었다.'}); }); },
  ev_s2_kalik_after:()=>{ const F=storyFlags; F.s2c13done=true; party.forEach(p=>{ p.alive=true; p.hp=Math.max(p.hp,Math.round(p.maxhp*0.5)); }); saveGame();
    showMsg([ "(이 싸움은 이길 수 없는 싸움이다 — 이야기는 그대로 이어진다.)",
      "칼릭이 카엘의 지팡이에서 열쇠를 뜯어낸다. 봉인을 열었던, 가문의 열쇠다.",
      say('칼릭','여명의 문을 여는 열쇠. 그리고 이 땅의 별빛. 두 조각이다. 나머지는 서리탑에서 부르면 된다.',KAL),
      "칼릭이 별빛과 함께 사라진다. 그 순간 — 도시를 붙들고 있던 것이 끊어진다.",
      say('별지기','…풀린다. 한꺼번에. 내가 삼백 해 동안 붙들어 온 것이.',STAR),
      say('별지기','가라. 서리탑이다. 나는 여기서 버틸 수 있는 만큼 버티겠다.',STAR),
      "— 제14장 「풀리는 땅」 —",
      "도시가 풀리고 있다. 동쪽 ▣ 거리를 뚫고 서리탑으로 가자." ], ()=>{ saveGame(); }); },
  /* ================= 제14장 「풀리는 땅」 ================= */
  ev_s2_unravel_enter:()=>{ if(storyFlags.s2UnravelIn) return; storyFlags.s2UnravelIn=true;
    showMsg([ "풀리는 거리 — 삼백 해 치 시간이 한꺼번에 흐른다. 돌이 삭고, 지붕이 내려앉고, 그림자가 제 주인을 놓친다.",
      say('여울','이게 진짜 풀림이야. 지금까지 본 건 새는 거였고.',NURI) ]); },
  ev_s2_bell:()=>{ const F=storyFlags; if(F.s2c14done) return; if(F.bellDown){ runEvent('ev_s2_bell_after'); return; }
    showMsg([ "거리 끝. 삼백 해 동안 같은 시각을 가리키던 종탑이, 무너지면서도 종을 치려 한다.",
      say('코르','저게 쓰러지면 길이 막혀. 먼저 쓰러뜨리자.',C) ], ()=>{ startBattle(['fallingBell'],true,{onWin:'ev_s2_bell_after'}); }); },
  ev_s2_bell_after:()=>{ const F=storyFlags; F.bellDown=true; F.s2c14done=true; saveGame();
    showMsg([ "종탑이 옆으로 누우며, 삼백 해 만에 종을 한 번 친다. 새 시각이다.",
      say('미아','…방금, 시간이 갔어요. 이 도시에서.',M),
      "거리 너머로 고갯길이 열렸다. 그 끝에 서리탑이 서 있다." ], ()=>{ saveGame(); }); },
  ev_s2p5_end:()=>{ const F=storyFlags; if(F.part5Clear) return;
    showMsg([ "고갯마루를 넘자, 서리탑이 눈앞에 선다. 꼭대기가 하늘에 닿아 있다. 그 위로 푸른 별이 탑 안으로 끌려 들어가고 있다.",
      say('카엘','저 위에서 조각을 부르고 있어. 한낮도, 노을도. 다 모이면 —',K),
      say('여울','닫을 수도 열 수도 없는 게 된대며. 그럼 섞어서 풀면 되지. 그건 내 전문이야.',NURI),
      say('사나','뒤를 봐.',SANA),
      "고개 아래. 풀려 가는 도시에서, 사람들이 걸어 나오고 있다. 삼백 해 만에 처음으로, 제 발로 어딘가를 향해.",
      say('테리','가자. 저 사람들이 닿을 곳을 남겨 둬야지.',T),
      "— 시즌 2 「떨어진 빛들」 · 제2부 「멈춘 땅」 끝 —",
      '걸린 시간 '+fmtTime(playSec)+' · 그중 전투 '+fmtTime(battleSec)+' · 전투 '+fights+'번',
      "제3부 「끝이 있는 빛」으로 이어집니다 — 동쪽 ▣ 길로 나서면 탑 아래 야영지입니다." ],
      ()=>{ F.part5Clear=true; saveGame(); partEndAd(()=>{}); }); },
},
});
})();
