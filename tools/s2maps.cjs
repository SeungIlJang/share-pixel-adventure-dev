// 시즌 2 지도 보기·얼음 칸 검사(개발용): node tools/s2maps.cjs [지역…]
const fs=require('fs'); let C={areas:{}};
const sandbox={definePart:(n,c)=>{ if(n===4) C=c; }, window:{}, storyFlags:{}};
const src=fs.readFileSync('data/part4.js','utf8');
new Function('definePart','window','storyFlags','say','showMsg','runEvent', 'try{'+src+'}catch(e){console.log("ERR",e.message)}')(sandbox.definePart,{}, {}, ()=>'' ,()=>{},()=>{});
const A=C.areas, ids=process.argv.slice(2);
function build(a){ const M=a.src.map(r=>r.split('')); if(a.ice) for(const [ch,key] of [['i','thin'],['s','slide']]) for(const [x0,y0,x1,y1] of (a.ice[key]||[])) for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++) if(M[y]&&M[y][x]==='0') M[y][x]=ch; return M; }
const DV=[[0,-1],[0,1],[-1,0],[1,0]];
for(const id of (ids.length?ids:Object.keys(A))){ const a=A[id]; if(!a) continue; const M=build(a), H=M.length, W=M[0].length, ok=(x,y)=>x>=0&&y>=0&&x<W&&y<H&&M[y][x]!=='1'; // 문('9')은 열린 것으로 본다
  if(ids.length){ console.log('== '+id+' '+W+'x'+H+' warps '+JSON.stringify((a.warps||[]).map(w=>[w.x,w.y,w.to]))+' respawn '+JSON.stringify(a.respawn));
    console.log('    '+[...Array(W).keys()].map(i=>i%10).join('')); M.forEach((r,y)=>console.log(String(y).padStart(3)+' '+r.join('').replace(/0/g,'.').replace(/1/g,'#'))); }
  if(!a.ice) continue;
  // 쉬는 자리(미끄러짐이 끝난 칸)들 사이의 이동 그래프. 얇은 얼음은 그냥 지나갈 수 있는 칸으로 본다(깨지면 처음 자리로 돌아갈 뿐 갇히지 않는다)
  const step=(x,y,d)=>{ let nx=x+DV[d][0], ny=y+DV[d][1]; if(!ok(nx,ny)) return null; while(M[ny][nx]==='s'){ const tx=nx+DV[d][0], ty=ny+DV[d][1]; if(!ok(tx,ty)) break; nx=tx; ny=ty; } return [nx,ny]; };
  const reach=(sx,sy)=>{ const seen=new Set([sx+','+sy]), q=[[sx,sy]]; while(q.length){ const [x,y]=q.pop(); for(let d=0;d<4;d++){ const r=step(x,y,d); if(r&&!seen.has(r.join(','))){ seen.add(r.join(',')); q.push(r); } } } return seen; };
  const starts=(a.warps||[]).map(w=>[w.x,w.y]); const base=reach(...starts[0]); let bad=[];
  for(let y=0;y<H;y++)for(let x=0;x<W;x++) if(ok(x,y)&&M[y][x]!=='s'&&!base.has(x+','+y)) bad.push(x+','+y); // 닿을 수 없게 된 칸
  let trap=[]; for(const k of base){ const [x,y]=k.split(',').map(Number); const r=reach(x,y); if(!starts.every(s=>r.has(s.join(',')))) trap.push(k); } // 거기 서면 나가는 길에 닿지 못하는 자리
  console.log(id+': 얼음 칸 '+M.flat().filter(c=>c==='i').length+' 얇음 / '+M.flat().filter(c=>c==='s').length+' 미끄럼 · 못 닿는 칸 '+bad.length+(bad.length?' ['+bad.slice(0,8)+']':'')+' · 갇히는 자리 '+trap.length+(trap.length?' ['+trap.slice(0,8)+']':'')); }
