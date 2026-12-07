// 숨은 던전 「기억의 우물」 지도 짓기(개발용, 배포되지 않는다)
// 사용: node tools/wellmaps.cjs          (검사하고 data/part3.js 의 WELL-AREAS 사이를 다시 쓴다)
//       node tools/wellmaps.cjs --dry    (검사만)
// 반 크기 지도(18×11)를 두 배로 늘린다. # 벽 · . 바닥 · e 마물 · C 상자 · B 강적 · A 제단 · T 가시 · U 올라가는 길 · D 내려가는 길
const fs=require('fs');
const FLOORS=[
 { id:'well1', name:'기억의 우물 · 첫째 굽이', tiles:'cave', pal:'deep', pool:['mWolf','mCreeper','mVoidling'], mob:'mSeal', lv:32,
   loot:[{item:'wellSword'},{gold:3000,item:'hiEther'},{item:'wellHelm'}],
   map:[ "##################","#UA...ee....ee..C#","################.#","#C..ee....T...ee.#","#.################","#..ee...C....ee..#","################.#","#D.B....ee....T..#","##################","##################","##################" ] },
 { id:'well2', name:'기억의 우물 · 둘째 굽이', tiles:'crypt', pal:'vale', pool:['mDrowned','mIceWraith','mArchGuard'], mob:'mGate', lv:34,
   loot:[{item:'wellStaff'},{gold:3500,item:'revive'},{item:'wellStaff'}],
   map:[ "##################","#UA..ee...#C..ee.#","#########.###.##.#","#C..ee....e......#","#.##############.#","#.ee...T....ee...#","#.################","#....ee..C#D.B.ee#","#########.####.#.#","#...........e....#","##################" ] },
 { id:'well3', name:'기억의 우물 · 셋째 굽이', tiles:'tower', pal:'glow', pool:['mHollow','mFaceless','mMoth'], mob:'mQueen', lv:36,
   loot:[{item:'wellRobe'},{item:'wellBow'},{gold:4000,item:'lifeSeed'}],
   map:[ "##################","#UA.....ee.....C.#","#.##############.#","#.#C...ee.....##e#","#e#.#########..#e#","#e#.#D.B..ee#..#.#","#.#.#######.#.##.#","#.#....T....#....#","#.############.###","#...ee....C......#","##################" ] },
 { id:'well4', name:'기억의 우물 · 넷째 굽이', tiles:'keep', pal:'keep', pool:['mKnight','mStatue','mBit'], mob:'mLord', lv:38,
   loot:[{item:'powerSeed'},{item:'wellPlate'},{item:'guardSeed'},{gold:5000,item:'wisdomSeed'}],
   map:[ "##################","#UA..e.#C..ee...C#","#.####.#.######..#","#.#C...#......#.e#","#.#.####.####.#.e#","#e...ee..#D.B.#..#","#.#.####.####...##","#.#....T.....e...#","#.##############.#","#....ee.....C....#","##################" ] },
 { id:'well5', name:'기억의 우물 · 바닥', tiles:'source', pal:'core', pool:null, mob:'sleepless', lv:40,
   loot:[{gold:8000,item:'lifeSeed'}],
   map:[ "##################","#######....#######","#UA.........B..C.#","#######....#######","##################","##################","##################","##################","##################","##################","##################" ] },
];
const big=(m)=>{ const H=m.length*2, W=m[0].length*2, out=Array.from({length:H},()=>Array(W).fill('1')), pos={C:[],U:null,D:null};
  m.forEach((row,cy)=>{ if(row.length!==m[0].length) throw new Error('줄 길이 '+cy+': '+row.length);
    [...row].forEach((c,cx)=>{ const x=cx*2, y=cy*2, set=(a,b,d,e)=>{ out[y][x]=a; out[y][x+1]=b; out[y+1][x]=d; out[y+1][x+1]=e; };
      if(c==='#') set('1','1','1','1'); else if(c==='e') set('2','2','2','2'); else if(c==='B') set('6','6','6','6');
      else if(c==='C'){ set('5','0','0','0'); pos.C.push([x,y]); } else if(c==='A') set('3','0','0','0'); else if(c==='T') set('7','0','0','7');
      else { set('0','0','0','0'); if(c==='U') pos.U=[x,y]; if(c==='D') pos.D=[x,y]; } }); });
  return { src:out.map(r=>r.join('')), pos }; };
const reach=(src,sx,sy,wall)=>{ const H=src.length, W=src[0].length, seen=new Set([sx+','+sy]), q=[[sx,sy]];
  while(q.length){ const [x,y]=q.shift(); for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){ const nx=x+dx, ny=y+dy, k=nx+','+ny;
    if(nx<0||ny<0||nx>=W||ny>=H||seen.has(k)) continue; const t=src[ny][nx]; if(t==='1'||(wall&&wall.includes(t))) continue; seen.add(k); q.push([nx,ny]); } } return seen; };
let bad=0; const built=FLOORS.map((f,i)=>{ const b=big(f.map), {U,D,C}=b.pos, all=reach(b.src,U[0],U[1]), noBoss=reach(b.src,U[0],U[1],'6');
  const say=t=>{ bad++; console.log('  ✗ '+f.id+': '+t); };
  if(C.length!==f.loot.length) say('상자 '+C.length+'개인데 보상은 '+f.loot.length+'개');
  C.forEach(c=>{ if(!all.has(c[0]+','+c[1])) say('닿을 수 없는 상자 '+c); });
  b.src.forEach((r,y)=>[...r].forEach((t,x)=>{ if(t!=='1'&&!all.has(x+','+y)) say('닿을 수 없는 칸 '+x+','+y); }));
  if(D){ if(!all.has(D[0]+','+D[1])) say('내려가는 길에 닿을 수 없음'); if(noBoss.has(D[0]+','+D[1])) say('강적을 거치지 않고 내려갈 수 있음'); }
  else if(i<FLOORS.length-1) say('내려가는 길이 없음');
  console.log(f.id, b.src[0].length+'×'+b.src.length, '상자 '+C.length, '걸을 수 있는 칸 '+all.size, D?'↓ '+D:'(바닥)');
  return Object.assign({},f,b); });
if(bad){ console.log('문제 '+bad+'개 — 파일은 그대로 둔다'); process.exit(1); }
const q=s=>"'"+s+"'", rows=src=>{ const o=[]; for(let i=0;i<src.length;i+=3) o.push('          '+src.slice(i,i+3).map(r=>'"'+r+'"').join(',')); return o.join(',\n').trimStart(); };
const text=built.map((f,i)=>{ const {U,D,C}=f.pos, up=i===0?null:built[i-1], dn=built[i+1];
  const warps=[ i===0 ? `{x:${U[0]},y:${U[1]},to:'oathcourt',tx:7,ty:7,label:'뜰',alt:{flag:'s2Started',to:'oathcourt2',tx:2,ty:3}}`
                      : `{x:${U[0]},y:${U[1]},to:${q(up.id)},tx:${up.pos.D[0]+1},ty:${up.pos.D[1]},label:'위로'}` ];
  if(D&&dn) warps.push(`{x:${D[0]},y:${D[1]},to:${q(dn.id)},tx:${dn.pos.U[0]+1},ty:${dn.pos.U[1]},label:'아래로'}`);
  const loot=C.map((c,k)=>`'${c[0]},${c[1]}':{${[f.loot[k].gold?'gold:'+f.loot[k].gold:'', f.loot[k].item?'item:'+q(f.loot[k].item):''].filter(Boolean).join(',')}}`).join(',');
  return `  ${f.id}:{ name:${q(f.name)}, theme:'temple', tiles:${q(f.tiles)}, bgm:'dungeon', hud:'우물 ${i+1}층', pal:PAL.${f.pal},
    src:[ ${rows(f.src)} ],
    enc:${f.pool?`{ pool:[${f.pool.map(q).join(',')}], rate:0.2, pow:1.15, hpw:1.3 }`:'null'}, respawn:{x:${U[0]+1},y:${U[1]+1}},
    npcs:[], warps:[ ${warps.join(',\n            ')} ],
    loot:{${loot}},
    eventTile:'ev_${f.id}', eventMob:${q(f.mob)}, eventDone:'${f.id}Done'${i===0?", onEnter:'ev_well_enter'":''} },`; }).join('\n');
console.log('입구 도착 자리: well1 '+(built[0].pos.U[0]+1)+','+built[0].pos.U[1]);
if(process.argv.includes('--dry')) process.exit(0);
const file='data/part3.js', s=fs.readFileSync(file,'utf8'), A='/* WELL-AREAS-BEGIN (자동 생성: node tools/wellmaps.cjs) */', B='/* WELL-AREAS-END */';
const a=s.indexOf(A), b=s.indexOf(B); if(a<0||b<0){ console.log('표식을 찾지 못함'); process.exit(1); }
fs.writeFileSync(file, s.slice(0,a+A.length)+'\n'+text+'\n  '+s.slice(b)); console.log('data/part3.js 를 다시 썼다');
