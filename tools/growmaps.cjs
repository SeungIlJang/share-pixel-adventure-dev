// 한 화면짜리 던전을 「방 여러 개 + 갈림길」 큰 지도로 다시 짓는다(개발용, 배포되지 않는다)
// 사용: node tools/growmaps.cjs        (three-seals 폴더에서 · 아래 PLAN 의 지역을 다시 짓고 data/partN.js 를 고쳐 쓴다)
//       node tools/growmaps.cjs --dry  (파일은 그대로 두고 결과만 보여 준다)
//       node tools/growmaps.cjs --force (이미 다시 지은 지역(rev 가 붙은 곳)도 한 번 더 짓는다 — 기본은 건너뛴다)
// 지금 지도에서 통로·제단·봉인·상자·장치·문·사건 칸·사람·정예를 읽어 새 지도에 다시 놓고,
// 그 좌표를 쓰는 곳(통로 x,y · 다른 지역에서 들어오는 tx,ty · loot 열쇠 · respawn · elites)을 함께 바꾼다.
const fs=require('fs'), vm=require('vm');
const DRY=process.argv.includes('--dry'), FORCE=process.argv.includes('--force');
// 지역: [부, 방 가로 수, 방 세로 수, 씨앗, 더 놓을 상자]  — 방 미로로 다시 짓는다
//       [부, 'x2']                                   — 모양이 이야기의 일부인 곳(나선 등대·갈지자 벼랑길…)은 생김새를 그대로 두고 두 배로 키운다
const PLAN={
  forest:   [1,3,3,101,[{gold:30,item:'potion'},{gold:45,item:'potion'}]],
  grove:    [1,3,3,102,[{gold:50,item:'potion'},{gold:35,item:'ether'}]],
  cave:     [1,4,3,103,[{gold:60,item:'potion'},{gold:40,item:'ether'}]],
  cavern:   [1,4,3,104,[{gold:80,item:'ether'},{gold:100,item:'potion'}]],
  highlands:[1,4,3,105,[{gold:90,item:'potion'},{gold:70,item:'ether'}]],
  ridge:    [1,4,3,106,[{gold:120,item:'ether'},{gold:110,item:'revive'}]],
  temple:   [1,4,4,107,[{gold:150,item:'ether'},{gold:130,item:'revive'},{gold:160,item:'potion'}]],
  rift:     [1,4,3,108,[{gold:170,item:'ether'},{gold:150,item:'revive'}]],
  abyss:    [1,4,4,109,[{gold:200,item:'ether'},{gold:220,item:'revive'},{gold:180,item:'potion'}]],
  // 2부
  oldroad:  [2,4,3,201,[{gold:220,item:'hiPotion'},{gold:180,item:'ether'}]],
  docks:    [2,4,3,202,[{gold:240,item:'hiPotion'},{gold:200,item:'revive'}]],
  dunes:    [2,4,3,203,[{gold:260,item:'hiPotion'},{gold:220,item:'hiEther'}]],
  archive:  [2,4,3,204,[{gold:280,item:'hiEther'},{gold:240,item:'revive'}]],
  canyon:   [2,4,3,205,[{gold:300,item:'hiPotion'},{gold:260,item:'hiEther'}]],
  snowpass: [2,4,3,206,[{gold:320,item:'hiPotion'},{gold:280,item:'revive'}]],
  crypt:    [2,4,3,207,[{gold:340,item:'hiEther'},{gold:300,item:'revive'}]],
  palace:   [2,4,3,208,[{gold:360,item:'hiPotion'},{gold:320,item:'hiEther'}]],
  sealgrove:[2,4,3,209,[{gold:380,item:'hiPotion'},{gold:340,item:'revive'}]],
  riftgate: [2,4,4,210,[{gold:400,item:'hiEther'},{gold:380,item:'revive'},{gold:360,item:'hiPotion'}]],
  // 3부
  ashfield:    [3,5,3,301,[{gold:420,item:'hiPotion'},{gold:380,item:'hiEther'}]],
  deadlight:    [3,'x2'],
  valeroad:    [3,5,3,303,[{gold:460,item:'hiPotion'},{gold:420,item:'revive'}]],
  valedeep:     [3,'x2'],
  cinderpath:  [3,5,3,305,[{gold:500,item:'hiPotion'},{gold:460,item:'revive'}]],
  lamptower:    [3,'x2'],
  archivehall: [3,5,3,307,[{gold:540,item:'hiPotion'},{gold:500,item:'hiEther'}]],
  archivevault: [3,'x2'],
  kingsroad:   [3,5,3,309,[{gold:580,item:'hiPotion'},{gold:540,item:'revive'}]],
  lordkeep:     [3,'x2'],
  sourcepath:  [3,5,3,311,[{gold:620,item:'hiPotion'},{gold:580,item:'hiEther'}]],
  sourcecore:   [3,'x2'],
  dawnstair:    [3,'x2'],  // 시즌 2 · 1부(게임 안에서는 4부)
  frozenpier: [4,4,3,401,[{gold:700,item:'megaPotion'},{gold:600,item:'megaEther'}]],
  stilllight: [4,4,3,402,[{gold:800,item:'megaEther'},{gold:700,item:'revive'}]],
  icesea1:    [4,5,3,403,[{gold:900,item:'megaPotion'},{gold:800,item:'megaEther'}]],
  stillfleet: [4,4,3,404,[{gold:1000,item:'megaEther'},{gold:900,item:'revive'}]],
  icesea2:    [4,5,3,405,[{gold:1100,item:'megaPotion'},{gold:1000,item:'megaEther'}]],
  whalegrave: [4,4,3,406,[{item:'lifeSeed'},{gold:1400,item:'megaEther'}]],
  windwall:   [4,4,3,407,[{gold:1200,item:'megaPotion'},{gold:1100,item:'revive'}]],
  seagate:    [4,4,4,408,[{gold:1400,item:'megaEther'},{gold:1300,item:'revive'},{item:'powerSeed'}]],
};
const CW=8, CH=6; // 방 한 칸(벽 포함) 크기: 안쪽은 7×5
const files={}, parts={};
for(const p of [1,2,3,4,5,6,7,8,9].filter(n=>fs.existsSync('data/part'+n+'.js'))){ /* 있는 부를 모두 읽는다 */ const f='data/part'+p+'.js'; files[p]=fs.readFileSync(f,'utf8');
  const ctx={console,CONTENT:{},definePart:(n,c)=>{ parts[n]=c; }}; vm.createContext(ctx); try{ vm.runInContext(files[p],ctx); }catch(e){ if(!parts[p]) throw e; } }
const AREAS={}; for(const p in parts) for(const id in parts[p].areas) AREAS[id]=Object.assign({part:+p},parts[p].areas[id]);
function rng(seed){ let a=seed>>>0; return ()=>{ a=(a+0x6D2B79F5)>>>0; let t=a; t=Math.imul(t^(t>>>15),t|1); t^=t+Math.imul(t^(t>>>7),t|61); return ((t^(t>>>14))>>>0)/4294967296; }; }
const key=(x,y)=>x+','+y;

function features(id){ const A=AREAS[id], old=A.src, f={warps:[],tiles:{3:[],4:[],5:[],6:[],7:[],8:[],9:[]},npcs:(A.npcs||[]).map(n=>({x:n.x,y:n.y,late:!!n.when})),elite:null,incoming:[]};
  (A.warps||[]).forEach((w,i)=>f.warps.push({x:w.x,y:w.y,goal:!!(w.need||w.event||w.when),start:i===0}));
  if(f.warps.length>1&&!f.warps.some(w=>w.goal)) f.warps[f.warps.length-1].goal=true; // 표시가 없으면 마지막 통로가 나가는 길
  old.forEach((r,y)=>r.split('').forEach((t,x)=>{ if(f.tiles[t]) f.tiles[t].push({x,y}); }));
  for(const p in parts){ const e=(parts[p].elites||{})[id]; if(e) f.elite={x:e.x,y:e.y}; }
  for(const a in AREAS) (AREAS[a].warps||[]).forEach(w=>{ [w,w.alt].forEach(d=>{ if(d&&d.to===id) f.incoming.push({x:d.tx,y:d.ty}); }); });
  for(const p in files){ const re=new RegExp("loadArea\\('"+id+"',(\\d+),(\\d+)",'g'); let m; while((m=re.exec(files[p]))) f.incoming.push({x:+m[1],y:+m[2]}); } // 사건이 직접 옮겨 놓는 자리
  f.respawn=A.respawn||null; return f; }

function build(id,cols,rows,seed,extra){ const F=features(id), R=rng(seed), N=cols*rows, W=cols*CW+1, H=rows*CH+1;
  const pick=a=>a[Math.floor(R()*a.length)], shuffle=a=>{ for(let i=a.length-1;i>0;i--){ const j=Math.floor(R()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; };
  // 1) 방들을 나무 모양 미로로 잇는다
  const adj=Array.from({length:N},()=>[]), nb=c=>{ const x=c%cols,y=(c/cols)|0,o=[]; if(x>0)o.push(c-1); if(x<cols-1)o.push(c+1); if(y>0)o.push(c-cols); if(y<rows-1)o.push(c+cols); return o; };
  { const edges=[]; for(let c=0;c<N;c++) for(const n of nb(c)) if(n>c) edges.push([c,n]); const grp=[...Array(N).keys()], find=c=>grp[c]===c?c:(grp[c]=find(grp[c]));
    for(const [c,n] of shuffle(edges)){ const a=find(c), b=find(n); if(a!==b){ grp[a]=b; adj[c].push(n); adj[n].push(c); } } } // 무작위 나무(갈림길이 많이 생긴다)
  const dist=s=>{ const d=new Array(N).fill(-1), par=new Array(N).fill(-1), q=[s]; d[s]=0; while(q.length){ const c=q.shift(); for(const n of adj[c]) if(d[n]<0){ d[n]=d[c]+1; par[n]=c; q.push(n); } } return {d,par}; };
  let best=null; for(let s=0;s<N;s++){ const {d,par}=dist(s); for(let g=0;g<N;g++) if(!best||d[g]>best.len) best={s,g,len:d[g],par}; }
  const S=best.s, G=best.g, main=[]; for(let c=G;c>=0;c=best.par[c]) main.unshift(c);
  const leaves=shuffle([...Array(N).keys()].filter(c=>adj[c].length===1&&c!==S&&c!==G));
  const hasGate=F.tiles[9].length>0, sideW=F.warps.filter(w=>!w.start&&!w.goal), goalW=F.warps.filter(w=>w.goal), startW=F.warps.find(w=>w.start);
  const chests=F.tiles[5].map(o=>({old:o})).concat(extra.map(l=>({loot:l})));
  const need=Math.max(2, F.tiles[8].length, Math.ceil((sideW.length+F.tiles[8].length+(F.elite?1:0)+chests.length)/3));
  if(leaves.length<need) return null;
  // 2) 벽으로 채우고 방과 문을 판다
  const m=Array.from({length:H},()=>new Array(W).fill('1')), ox=c=>(c%cols)*CW+1, oy=c=>((c/cols)|0)*CH+1, at=(c,i,j)=>({x:ox(c)+i,y:oy(c)+j});
  for(let c=0;c<N;c++) for(let j=0;j<5;j++) for(let i=0;i<7;i++) m[oy(c)+j][ox(c)+i]='0';
  for(let c=0;c<N;c++) for(const n of adj[c]) if(n>c){ const gate=hasGate&&(c===G||n===G)&&((best.par[G]===c&&n===G)||(best.par[G]===n&&c===G));
    if(n===c+1){ const x=ox(n)-1; m[oy(c)+2][x]=gate?'9':'0'; if(!gate) m[oy(c)+1][x]='0'; }
    else { const y=oy(n)-1; m[y][ox(c)+3]=gate?'9':'0'; if(!gate) m[y][ox(c)+2]='0'; } }
  // 3) 방 안의 자리: 길(가운데 가로 두 줄·세로 두 줄)을 비워 두고 네 귀퉁이에 물건을 놓는다
  const used={}, res=(p)=>{ used[key(p.x,p.y)]=1; return p; }, SLOT=[[6,4,5,4],[0,4,1,4],[6,0,5,0],[0,0,1,0],[4,3],[1,3],[4,0],[5,3]], taken={};
  const slot=(c,needLanding)=>{ const t=taken[c]||(taken[c]=[]); for(let k=0;k<SLOT.length;k++){ if(t.includes(k)) continue; const s=SLOT[k]; if(needLanding&&s.length<4) continue;
      const p=at(c,s[0],s[1]); if(used[key(p.x,p.y)]) continue; if(s.length===4){ const l=at(c,s[2],s[3]); if(used[key(l.x,l.y)]) continue; }
      t.push(k); res(p); return {p,land:s.length===4?(needLanding?res(at(c,s[2],s[3])):at(c,s[2],s[3])):null}; } return null; };
  const map={pos:{},land:{},chest:{},respawn:null,elite:null,newLoot:{}}, put=(p,t)=>{ m[p.y][p.x]=t; };
  let ok=true; const place=(c,needLanding)=>{ const s=slot(c,needLanding); if(!s) ok=false; return s||{p:{x:0,y:0},land:{x:0,y:0}}; };
  // 시작 방: 들어온 통로 · 제단 · 첫 번째 사람(이정표)
  const warpNew={}; { const s=place(S,true); map.pos[key(startW.x,startW.y)]=s.p; warpNew[key(startW.x,startW.y)]=s.land; }
  let respawn=warpNew[key(startW.x,startW.y)];
  { const ref=F.tiles[4][0]||F.tiles[6][0]||goalW[0], md=(a,b)=>Math.abs(a.x-b.x)+Math.abs(a.y-b.y);
    F.tiles[3].forEach((o,k)=>{ const nearStart=!ref||md(o,startW)<=md(o,ref), c=(nearStart||main.length<3)?S:main[main.length-2]; if(k>0) return; put(res(at(c,4,3)),'3'); respawn=res(at(c,3,3)); }); }
  // 목표 방: 봉인 · 사건 칸 · 다음 지역 통로
  F.tiles[4].forEach(()=>put(res(at(G,5,2)),'4'));
  F.tiles[6].forEach((o,k)=>put(res(at(G,3,2+k)),'6'));
  goalW.forEach(w=>{ const s=place(G,true); map.pos[key(w.x,w.y)]=s.p; warpNew[key(w.x,w.y)]=s.land; });
  // 막다른 방: 옆 지역 통로 · 장치 · 정예 · 상자
  let li=0; const leaf=()=>leaves[(li++)%leaves.length];
  sideW.forEach(w=>{ const s=place(leaf(),true); map.pos[key(w.x,w.y)]=s.p; warpNew[key(w.x,w.y)]=s.land; });
  F.tiles[8].forEach(()=>put(place(leaf(),false).p,'8'));
  if(F.elite) map.elite=place(leaf(),false).p;
  chests.forEach(ch=>{ const p=place(leaf(),false).p; put(p,'5'); if(ch.old) map.chest[key(ch.old.x,ch.old.y)]=p; else map.newLoot[key(p.x,p.y)]=ch.loot; });
  // 사람: 첫 사람은 시작 방, 나머지는 가는 길의 방에 하나씩
  F.npcs.forEach((n,k)=>{ const c=n.late?G:k===0?S:main[Math.min(main.length-2,1+k*2)]; map.pos[key(n.x,n.y)]=place(c,false).p; });
  if(!ok) return null;
  // 4) 풀숲(마물이 나오는 칸): 방을 가로지르면 반드시 두세 칸을 밟게 띠로 놓는다. 시작 방과 목표 방은 비운다
  for(let c=0;c<N;c++){ if(c===S||c===G) continue; const colsG=R()<0.5?[4,5,6]:[0,1], rowsG=R()<0.6?[3,4]:[0];
    for(let j=0;j<5;j++) for(let i=0;i<7;i++){ const p=at(c,i,j); if(m[p.y][p.x]!=='0'||used[key(p.x,p.y)]) continue; if(colsG.includes(i)||rowsG.includes(j)) m[p.y][p.x]='2'; } }
  // 5) 함정: 가는 길의 방 바닥에
  { const cand=[]; main.slice(1,-1).forEach(c=>{ [[2,2],[3,1],[3,2],[2,1]].forEach(([i,j])=>{ const p=at(c,i,j); if(m[p.y][p.x]==='0'&&!used[key(p.x,p.y)]) cand.push(p); }); });
    shuffle(cand).slice(0,F.tiles[7].length?F.tiles[7].length+1:0).forEach(p=>{ put(p,'7'); used[key(p.x,p.y)]=1; }); }
  // 6) 방 모양에 변화: 쓰지 않는 귀퉁이를 벽으로 메운다
  for(let c=0;c<N;c++) [[0,0],[6,0],[0,4],[6,4]].forEach(([i,j])=>{ const p=at(c,i,j); if(!used[key(p.x,p.y)]&&R()<0.55){ const q=at(c,i===0?1:5,j); if(!used[key(q.x,q.y)]) m[p.y][p.x]='1'; } });
  // 좌표 대응표
  F.incoming.forEach(o=>{ let bw=null,bd=1e9; F.warps.forEach(w=>{ const d=Math.abs(w.x-o.x)+Math.abs(w.y-o.y); if(d<bd){ bd=d; bw=w; } }); map.land[key(o.x,o.y)]=warpNew[key(bw.x,bw.y)]; });
  map.respawn=respawn;
  // 7) 검사: 문이 닫힌 채로 목표 방 밖은 모두 닿고, 문이 열리면 전부 닿아야 한다
  const reach=(open,from)=>{ from=from||respawn; const d={}, q=[from]; d[key(from.x,from.y)]=0; while(q.length){ const c=q.shift(); for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){ const x=c.x+dx,y=c.y+dy; if(x<0||y<0||x>=W||y>=H) continue; const t=m[y][x]; if(t==='1'||(t==='9'&&!open)||d[key(x,y)]!=null) continue; d[key(x,y)]=d[key(c.x,c.y)]+1; q.push({x,y}); } } return d; };
  const dOpen=reach(true), dShut=reach(false), inGoal=(x,y)=>x>=ox(G)&&x<ox(G)+7&&y>=oy(G)&&y<oy(G)+5;
  for(let y=0;y<H;y++) for(let x=0;x<W;x++){ const t=m[y][x]; if(t==='1') continue; if(dOpen[key(x,y)]==null) return null; if(hasGate&&t!=='9'&&!inGoal(x,y)&&dShut[key(x,y)]==null) return null; }
  for(const k in map.pos){ const p=map.pos[k]; if(m[p.y][p.x]==='1') return null; }
  // 통계: 시작 → 목표의 가장 짧은 길에서 밟는 풀숲 칸
  const goalP=F.tiles[4].length||F.tiles[6].length?at(G,3,2):(goalW[0]?map.pos[key(goalW[0].x,goalW[0].y)]:at(G,3,2));
  const dWalk=reach(true,warpNew[key(startW.x,startW.y)]); // 통계는 들어온 자리에서 잰다
  let grass=0; { let c=goalP, guard=0; while(dWalk[key(c.x,c.y)]>0&&guard++<5000){ if(m[c.y][c.x]==='2') grass++; for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){ const k=key(c.x+dx,c.y+dy); if(dWalk[k]===dWalk[key(c.x,c.y)]-1){ c={x:c.x+dx,y:c.y+dy}; break; } } } }
  return {src:m.map(r=>r.join('')),map,stat:{size:W+'x'+H,rooms:N,mainRooms:main.length,leaves:leaves.length,steps:dWalk[key(goalP.x,goalP.y)],grass,allGrass:m.flat().filter(t=>t==='2').length}}; }

// 두 배로 키우기: 칸 하나를 2×2로. 벽·바닥·풀숲·문·사건 칸은 네 칸 모두, 제단·봉인·상자·장치는 왼쪽 위 한 칸, 함정은 어느 줄로 걸어도 한 번 밟게 대각선 두 칸
function scale2(id){ const F=features(id), old=AREAS[id].src, m=[], P2=o=>({x:o.x*2,y:o.y*2});
  old.forEach(r=>{ const a=[], b=[]; r.split('').forEach(t=>{ const q='1269'.includes(t)?[t,t,t,t]:t==='7'?['7','0','0','7']:t==='0'?['0','0','0','0']:[t,'0','0','0']; a.push(q[0],q[1]); b.push(q[2],q[3]); }); m.push(a.join(''),b.join('')); });
  const map={pos:{},land:{},chest:{},respawn:F.respawn?P2(F.respawn):null,elite:F.elite?P2(F.elite):null,newLoot:{}};
  F.warps.concat(F.npcs).forEach(o=>{ map.pos[key(o.x,o.y)]=P2(o); }); F.tiles[5].forEach(o=>{ map.chest[key(o.x,o.y)]=P2(o); }); F.incoming.forEach(o=>{ map.land[key(o.x,o.y)]=P2(o); });
  return {src:m,map,stat:{size:m[0].length+'x'+m.length,x2:true,allGrass:m.join('').split('2').length-1}}; }

const out={};
for(const id in PLAN){ if(!AREAS[id]) throw new Error('없는 지역: '+id); if(AREAS[id].rev&&!FORCE) continue; const [part,cols,rows,seed,extra]=PLAN[id]; let r=null, s=seed;
  if(cols==='x2'){ out[id]=scale2(id); console.log('✓ '+id.padEnd(13)+out[id].stat.size.padEnd(7)+'생김새 그대로 두 배 · 풀숲 '+out[id].stat.allGrass+'칸'); continue; } const minLen=cols+rows; // 시작 → 목표가 적어도 이만큼의 방을 지나야 한다
  for(let k=0;k<4000&&!r;k++,s+=1000){ const t=build(id,cols,rows,s,extra); if(t&&t.stat.mainRooms>=minLen) r=t; }
  if(!r){ console.log('✗ '+id+': 지을 수 없음'); process.exit(1); }
  out[id]=r; const rate=AREAS[id].enc?AREAS[id].enc.rate:0;
  console.log('✓ '+id.padEnd(10)+r.stat.size.padEnd(7)+'방 '+r.stat.rooms+' · 가는 길 '+r.stat.mainRooms+'방 '+r.stat.steps+'걸음 · 길 위 풀숲 '+r.stat.grass+'칸 → 전투 약 '+(r.stat.grass*rate).toFixed(1)+'번(한 번 지날 때)'); }
if(DRY){ for(const id in out) console.log('\n'+id+'\n'+out[id].src.join('\n')); process.exit(0); }

// ---- 글 고쳐 쓰기 ----
const P=p=>p.x+','+p.y;
for(const id in out){ const part=PLAN[id][0], r=out[id]; let s=files[part];
  const a=s.indexOf('\n  '+id+':{ name:'); if(a<0) throw new Error('지역 글을 찾지 못함: '+id);
  const rest=s.slice(a+1), m2=rest.slice(3).search(/\n  [A-Za-z0-9_]+:\{ name:|\n\},/), b=a+1+3+m2; let blk=s.slice(a,b);
  blk=blk.replace(/respawn:\{x:\d+,y:\d+\}/,'RESPAWN@');
  blk=blk.replace(/\{x:(\d+),y:(\d+)/g,(t,x,y)=>{ const n=r.map.pos[x+','+y]; if(!n) throw new Error(id+': 대응 없는 좌표 '+x+','+y); return '{x:'+n.x+',y:'+n.y; }).replace('RESPAWN@','respawn:{x:'+r.map.respawn.x+',y:'+r.map.respawn.y+'}');
  blk=blk.replace(/'(\d+),(\d+)':/g,(t,x,y)=>{ const n=r.map.chest[x+','+y]; if(!n) throw new Error(id+': 대응 없는 상자 '+x+','+y); return "'"+P(n)+"':"; });
  const lootTxt=Object.keys(r.map.newLoot).map(k=>"'"+k+"':"+JSON.stringify(r.map.newLoot[k]).replace(/"(\w+)":/g,'$1:').replace(/"/g,"'")).join(',');
  const rev=((blk.match(/ rev:(\d+),/)||[])[1]|0||1)+1; blk=blk.replace(/ rev:\d+,/,'');
  const rows=[]; for(let i=0;i<r.src.length;i+=3) rows.push(r.src.slice(i,i+3).map(x=>'"'+x+'"').join(','));
  if(lootTxt&&/loot:\{/.test(blk)) blk=blk.replace(/loot:\{/,'loot:{'+lootTxt+',');
  blk=blk.replace(/src:\[[\s\S]*?\],/,()=>'src:[ '+rows.join(',\n          ')+' ], rev:'+rev+','+((!lootTxt||/loot:\{/.test(blk))?'':'\n    loot:{'+lootTxt+'},'));
  files[part]=s.slice(0,a)+blk+s.slice(b); }
for(const p in files){ let s=files[p];
  s=s.replace(/to:'(\w+)',tx:(\d+),ty:(\d+)/g,(t,id,x,y)=>{ if(!out[id]) return t; const n=out[id].map.land[x+','+y]; if(!n) throw new Error(id+': 대응 없는 도착 좌표 '+x+','+y); return "to:'"+id+"',tx:"+n.x+',ty:'+n.y; });
  s=s.replace(/loadArea\('(\w+)',(\d+),(\d+)/g,(t,id,x,y)=>{ if(!out[id]) return t; const n=out[id].map.land[x+','+y]; if(!n) throw new Error(id+': 대응 없는 loadArea 좌표 '+x+','+y); return "loadArea('"+id+"',"+n.x+','+n.y; });
  s=s.replace(/(\w+):\{x:(\d+),y:(\d+),id:/g,(t,id,x,y)=>{ if(!out[id]||!out[id].map.elite) return t; const n=out[id].map.elite; return id+':{x:'+n.x+',y:'+n.y+',id:'; });
  if(s!==fs.readFileSync('data/part'+p+'.js','utf8')){ fs.writeFileSync('data/part'+p+'.js',s); console.log('고쳐 씀: data/part'+p+'.js'); } }
