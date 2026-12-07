// 시즌 2 · 2부(part5)와 3부(part6)의 들판·던전 지도 짓기(개발용, 배포되지 않는다)
// 사용: node tools/s2build.cjs          (검사하고 data/part5.js · data/part6.js 의 S2GEO 사이를 다시 쓴다)
//       node tools/s2build.cjs --dry    (검사만)
// 반 크기 지도(18×11)를 두 배로 늘린다. # 벽 · . 바닥 · e 마물 · C 상자 · B 강적/사건 · A 제단 · T 가시 · S 장치 · G 잠긴 문
//   i 얇은 얼음 · s 미끄러운 얼음 · H 멈춘 것(녹일까 말까) · E 숨은 강적 · 1~3 길(1 = 들어오는 길)
//   flip:'h' 좌우로, 'v' 위아래로 뒤집어 다른 지도로 쓴다.  gate:1 = 강적을 거쳐야만 길 2 로 갈 수 있어야 한다
const fs=require('fs');
const M={
 stillfield:["##################","#1..ee....ee...C.#","#.##.####.###.##.#","#.#C.ee.#..e..#H.#","#.#.###.#.###.#.##","#....e....#E..ee.#","###.####.###.###.#","#C..ee......e...2#","##################","##################","##################"],
 frostwood: ["##################","#1.ee...#C..ee..3#","#.###.#.#.####.###","#..e..#...#C.....#","###.#####.#.####.#","#C..ee....#..ee#.#","#.####.####.##.#.#","#..ee..H....#....#","#.########.##.##.#","#....ee.....e...2#","##################"],
 workshop:  ["##################","#1A..ee..#C...S..#","#.######.#.#####.#","#.#C..e..#...e...#","#.#.####.#####.###","#.#..ee........#C#","#.####.#######.#.#","#....e.#S..ee....#","####.###.#########","#C...ee..G..B....#","##################"],
 depot:     ["##################","#1A.ee...#..ee..C#","#.####.#.#.####.##","#.#C...#...#E....#","#.#.####.###.###.#","#...e..T..e....#.#","###.####.#####.#.#","#C..ee...#B.....e#","#.######.#.#######","#....e.....ee...C#","##################"],
 canal:     ["##################","#1..ee..ssss..e.C#","#.###.########.###","#..e..#C..ss...e.#","#.#####.######.#.#","#.ee....#H..e..#.#","#.#####.#.####.#.#","#...ss..#....e...#","###.####.###.###.#","#C..e....ssss...2#","##################"],
 prison:    ["##################","#1A..e.#C..ee.#S.#","#.####.#.####.#.##","#.#C...#....#...e#","#.#.#####.#.###.##","#.#..ee...#...T..#","#.#######.#####.##","#...e.S.#..ee....#","###.#####.########","#C..ee...G..B...C#","##################"],
 plaguetown:["##################","#1A.ee..#C.e...T.#","#.###.#.#.#.####.#","#...#.#...#.#C...#","###.#.#####.#.####","#C..#...ee..#..e.#","#.#####.###.####.#","#..ee...#C.......#","#.#####.#.####.###","#....e..T..ee..B.#","##################"],
 palace:    ["##################","#1A..ee....ee..C.#","#.##############.#","#.#C..e...T..e.#.#","#.#.##########.#.#","#.#.#..B...C.#...#","#.#.#.########.###","#.#...ee.....e...#","#.##############.#","#C...e....ee.....#","##################"],
 unravel:   ["##################","#1A.ee..T...ee..C#","################.#","#C..ee....T..ee..#","#.################","#..e...C...T..ee.#","################.#","#2.B...ee....T...#","##################","##################","##################"],
 hiddenpass:["##################","#1.ee....#C..ee..#","#.####.#.#.####.##","#....#.#...#C....#","####.#.#####.###.#","#C.e...ee....#H.e#","#.####.#####.#.###","#..ee..#E.......2#","##################","##################","##################"],
 blacksun:  ["##################","#1A...ee....ee...#","################.#","#C..ee......T.#..#","#.###########.#.e#","#.#C..B..ee.#.#.e#","#.#########.#.#..#","#.e...T.....#.#.##","#.###########.#..#","#....ee....e...C.#","##################"],
};
// 3부의 지도는 2부의 꼴을 뒤집고 칸을 바꿔 쓴다(길 번호는 그대로 둔다)
const sub=(m,pairs)=>m.map(r=>{ let o=r; for(const [a,b] of pairs) o=o.split(a).join(b); return o; });
const PART5={ stillfield:{m:M.stillfield}, frostwood:{m:M.frostwood}, workshop:{m:M.workshop}, depot:{m:M.depot}, canal:{m:M.canal}, prison:{m:M.prison},
  plaguetown:{m:M.plaguetown}, starpalace:{m:M.palace}, unravel:{m:M.unravel,gate:1}, hiddenpass:{m:M.hiddenpass} };
const PART6={ tower1:{m:M.unravel,flip:'h',gate:1}, tower2:{m:sub(M.workshop,[['B....#','B...2#']]),flip:'v',gate:1}, tower3:{m:sub(M.palace,[['B...C.','B..2C.']]),flip:'h',gate:1},
  tower4:{m:sub(M.prison,[['B...C#','B..2C#']]),flip:'h',gate:1}, granary:{m:M.depot,flip:'h'}, starstair:{m:sub(M.stillfield,[['H','.']]),flip:'h'},
  skyshore:{m:sub(M.plaguetown,[['B.#','B2#']]),flip:'h',gate:1}, skysea:{m:M.hiddenpass,flip:'v'}, blacksun:{m:M.blacksun} };

function flip(m,how){ if(how==='h') return m.map(r=>[...r].reverse().join('')); if(how==='v') return m.slice().reverse(); return m; }
function build(id,spec){ const m=flip(spec.m,spec.flip), W=m[0].length*2, H=m.length*2, out=Array.from({length:H},()=>Array(W).fill('1'));
  const g={at:{},arrive:{},chests:[],ice:{thin:[],slide:[]}}; m.forEach((row,cy)=>{ if(row.length!==m[0].length) throw new Error(id+' 줄 '+cy+' 길이 '+row.length);
    [...row].forEach((c,cx)=>{ const x=cx*2, y=cy*2, set=(a,b,d,e)=>{ out[y][x]=a; out[y][x+1]=b; out[y+1][x]=d; out[y+1][x+1]=e; };
      if(c==='#') set('1','1','1','1'); else if(c==='e') set('2','2','2','2'); else if(c==='B') set('6','6','6','6'); else if(c==='G') set('9','9','9','9');
      else if(c==='C'){ set('5','0','0','0'); g.chests.push([x,y]); } else if(c==='A') set('3','0','0','0'); else if(c==='T') set('7','0','0','7'); else if(c==='S') set('8','0','0','0');
      else { set('0','0','0','0'); if(c==='i') g.ice.thin.push([x,y,x+1,y+1]); else if(c==='s') g.ice.slide.push([x,y,x+1,y+1]);
        else if(c==='H') g.H=[x,y]; else if(c==='E') g.E=[x,y]; else if(/[1-9]/.test(c)){ g.at[c]=[x,y]; g.arrive[c]=[x+1,y]; } else if(c!=='.') throw new Error(id+' 모르는 칸 '+c); } }); });
  g.src=out.map(r=>r.join('')); if(!g.ice.thin.length&&!g.ice.slide.length) delete g.ice; if(!g.at['1']) throw new Error(id+' 들어오는 길(1)이 없음');
  g.respawn={x:g.at['1'][0]+1,y:g.at['1'][1]+1}; return g; }
function reach(src,sx,sy,block){ const H=src.length, W=src[0].length, seen=new Set([sx+','+sy]), q=[[sx,sy]];
  while(q.length){ const [x,y]=q.shift(); for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){ const nx=x+dx, ny=y+dy, k=nx+','+ny; if(nx<0||ny<0||nx>=W||ny>=H||seen.has(k)) continue;
    const t=src[ny][nx]; if(t==='1'||(block&&block.includes(t))) continue; seen.add(k); q.push([nx,ny]); } } return seen; }
let bad=0; function make(name,specs){ const geo={}; for(const id in specs){ const g=build(id,specs[id]), s=g.arrive['1'], all=reach(g.src,s[0],s[1]), say=t=>{ bad++; console.log('  ✗ '+id+': '+t); };
    g.src.forEach((r,y)=>[...r].forEach((t,x)=>{ if(t!=='1'&&!all.has(x+','+y)) say('닿을 수 없는 칸 '+x+','+y); }));
    if(specs[id].gate){ const p=g.at['2']; if(!p) say('길 2 가 없음'); else if(reach(g.src,s[0],s[1],'6').has(p[0]+','+p[1])) say('강적을 거치지 않고 길 2 로 갈 수 있음'); }
    console.log(name,id,g.src[0].length+'×'+g.src.length,'상자 '+g.chests.length,'길 '+Object.keys(g.at).join(','),(g.H?'멈춘것 ':'')+(g.E?'강적 ':'')+(g.ice?'얼음':'')); geo[id]=g; } return geo; }
const G5=make('2부',PART5), G6=make('3부',PART6);
if(bad){ console.log('문제 '+bad+'개 — 파일은 그대로 둔다'); process.exit(1); }
if(process.argv.includes('--dry')) process.exit(0);
function inject(file,geo){ const A='/* S2GEO-BEGIN (자동 생성: node tools/s2build.cjs — 손으로 고치지 말 것) */', B='/* S2GEO-END */', s=fs.readFileSync(file,'utf8'), a=s.indexOf(A), b=s.indexOf(B);
  if(a<0||b<0){ console.log(file+': 표식을 찾지 못함'); process.exit(1); }
  const body='const GEO={\n'+Object.keys(geo).map(id=>' '+id+':'+JSON.stringify(geo[id])).join(',\n')+'\n};';
  fs.writeFileSync(file,s.slice(0,a+A.length)+'\n'+body+'\n'+s.slice(b)); console.log(file+' 를 다시 썼다'); }
if(fs.existsSync('data/part5.js')) inject('data/part5.js',G5); if(fs.existsSync('data/part6.js')) inject('data/part6.js',G6);
