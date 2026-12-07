// 지도 검사 — 통로가 바닥 위에 있고, 도착 자리가 걸을 수 있고, 상자·장치·사건 칸에 닿을 수 있는지 본다(개발용, 배포되지 않는다)
// 사용: node tools/checkmaps.cjs   (three-seals 폴더에서)
const fs=require('fs'), vm=require('vm'); const parts={};
for(const p of [1,2,3,4,5,6,7,8,9].filter(n=>fs.existsSync('data/part'+n+'.js'))){ /* 있는 부를 모두 읽는다 */ const ctx={console,CONTENT:{},definePart:(n,c)=>{ parts[n]=c; }}; vm.createContext(ctx); try{ vm.runInContext(fs.readFileSync('data/part'+p+'.js','utf8'),ctx); }catch(e){ if(!parts[p]) throw e; } }
const A={}, elite={}; for(const p in parts){ Object.assign(A,parts[p].areas); Object.assign(elite,parts[p].elites||{}); }
let bad=0; const err=(a,t)=>{ bad++; console.log('  ✗ '+a+': '+t); };
for(const id in A){ const a=A[id], m=a.src, H=m.length, W=m[0].length, t=(x,y)=>(y<0||x<0||y>=H||x>=W)?'1':m[y][x];
  if(m.some(r=>r.length!==W)) err(id,'줄 길이가 다름');
  const npc=new Set((a.npcs||[]).map(n=>n.x+','+n.y));
  const reach=(sx,sy,open)=>{ const d=new Set([sx+','+sy]), q=[[sx,sy]]; while(q.length){ const [x,y]=q.shift(); for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){ const nx=x+dx, ny=y+dy, k=nx+','+ny, tt=t(nx,ny); if(tt==='1'||(tt==='9'&&!open)||npc.has(k)||d.has(k)) continue; d.add(k); q.push([nx,ny]); } } return d; };
  const rp=a.respawn; if(!rp||t(rp.x,rp.y)==='1'||npc.has(rp.x+','+rp.y)){ err(id,'respawn 이 벽이거나 없음'); continue; }
  const shut=reach(rp.x,rp.y,false), open=reach(rp.x,rp.y,true);
  (a.warps||[]).forEach(w=>{ if(t(w.x,w.y)==='1') err(id,'통로 '+w.label+' 가 벽 위'); else if(!open.has(w.x+','+w.y)) err(id,'통로 '+w.label+' 에 닿을 수 없음');
    [w,w.alt].forEach(d=>{ if(!d||!d.to) return; const b=A[d.to]; if(!b){ err(id,'없는 지역 '+d.to); return; } const bt=(b.src[d.ty]||'')[d.tx]; if(!bt||bt==='1'||bt==='9') err(id,'→ '+d.to+' 도착 자리('+d.tx+','+d.ty+')가 벽');
      if((b.warps||[]).some(v=>v.x===d.tx&&v.y===d.ty)) err(id,'→ '+d.to+' 도착 자리가 통로 위(곧바로 되돌아감)'); }); });
  (a.npcs||[]).forEach(n=>{ if(t(n.x,n.y)==='1') err(id,'사람 '+n.name+' 이 벽 속'); if(![[1,0],[-1,0],[0,1],[0,-1]].some(([dx,dy])=>open.has((n.x+dx)+','+(n.y+dy)))) err(id,'사람 '+n.name+' 에게 다가갈 수 없음'); });
  for(let y=0;y<H;y++) for(let x=0;x<W;x++){ const tt=m[y][x], k=x+','+y;
    if('345678'.includes(tt)&&!open.has(k)) err(id,'칸 '+tt+' ('+k+') 에 닿을 수 없음');
    if(tt==='8'&&!shut.has(k)) err(id,'장치 ('+k+') 가 닫힌 문 뒤에 있음'); }
  for(const k in (a.loot||{})){ const [x,y]=k.split(',').map(Number); if(t(x,y)!=='5') err(id,'loot '+k+' 자리에 상자가 없음'); }
  if(elite[id]){ const e=elite[id]; if(!open.has(e.x+','+e.y)) err(id,'정예 자리에 닿을 수 없음'); if((a.warps||[]).some(w=>w.x===e.x&&w.y===e.y)) err(id,'정예 자리가 통로 위'); }
}
console.log(bad?('\n문제 '+bad+'건'):'지도 '+Object.keys(A).length+'곳 모두 통과');
