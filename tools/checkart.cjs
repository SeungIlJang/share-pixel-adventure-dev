// 디자인 결과물 검사 — design/*-design.txt, design/prompt1-enemyPx.txt 를 읽어 형식을 확인한다(개발용, 배포되지 않는다)
// 사용: node tools/checkart.cjs   (three-seals 폴더에서)
const fs=require('fs'), vm=require('vm');
function load(f){ const t=fs.readFileSync(f,'utf8').trim().replace(/,\s*$/,''); return vm.runInNewContext('({'+t+'})',Object.create(null),{timeout:2000}); }
const files=['design/prompt1-enemyPx.txt','design/prompt2-design.txt','design/prompt3-design.txt','design/prompt4-design.txt','design/prompt5-design.txt','design/prompt6-design.txt','design/prompt7-design.txt','design/prompt8-design.txt','design/prompt9-design.txt','design/trap-design.txt','design/prompt10-design.txt','design/prompt11-design.txt','design/shade-design.txt','design/prompt12-design.txt','design/prompt13-design.txt','design/prompt14-design.txt','design/prompt15-design.txt','design/prompt16-design.txt','design/prompt17-design.txt'].filter(f=>fs.existsSync(f)); // prompt12 이후(장면 그림 · 시즌 2)는 결과물이 들어온 것만 읽는다
const out={}; let bad=0;
const grid=(name,rows,pal,o)=>{ o=o||{}; const w=Math.max(...rows.map(r=>r.length)), h=rows.length, errs=[];
  if(rows.some(r=>r.length!==w)) errs.push('줄 길이 다름('+[...new Set(rows.map(r=>r.length))].join('/')+')');
  const used=new Set(rows.join('').split('')); used.delete('.'); const miss=[...used].filter(c=>!pal[c]); if(miss.length) errs.push('색표에 없는 글자 '+miss.join(''));
  if(o.noDot&&rows.join('').includes('.')) errs.push("투명('.') 있음");
  if(o.w&&(w<o.w[0]||w>o.w[1])) errs.push('가로 '+w+' (기준 '+o.w.join('~')+')'); if(o.h&&(h<o.h[0]||h>o.h[1])) errs.push('세로 '+h+' (기준 '+o.h.join('~')+')');
  for(const c in pal) if(!/^#[0-9a-fA-F]{6}$/.test(pal[c])) errs.push('색 형식 '+c+'='+pal[c]);
  if(errs.length) bad++; console.log('  '+(errs.length?'✗':'✓')+' '+name.padEnd(22)+(w+'x'+h).padEnd(7)+'색 '+Object.keys(pal).length+(errs.length?'  ← '+errs.join(' · '):'')); return {w,h}; };
for(const f of files){ console.log('== '+f); let d; try{ d=load(f); }catch(e){ console.log('  읽기 실패: '+e.message); bad++; continue; } Object.assign(out,{[f]:d});
  for(const tbl in d){ const T=d[tbl]; console.log(' ['+tbl+'] '+Object.keys(T).length+'개');
    for(const id in T){ const s=T[id];
      if(tbl==='enemyPx'){ const big=['famine','famineCore','blackSun','blackSunCore'].includes(id); grid(id,s.rows,s.pal,{w:big?[36,40]:[22,32],h:big?[30,36]:[24,28]}); }
      else if(tbl==='heroPx'){ grid(id+'.rows',s.rows,s.pal,{w:[12,14],h:[14,15]}); grid(id+'.battle',s.battle,s.pal,{w:[15,17],h:[14,16]}); if(s.act) grid(id+'.act',s.act,s.pal,{w:[15,17],h:[14,16]}); }
      else if(tbl==='npcPx'){ grid(id,s.rows,s.pal,{w:[12,14],h:[11,15]}); }
      else if(tbl==='tilePx'){ for(const k in s) if(k!=='pal') grid(id+'.'+k,s[k],s.pal,{w:[15,15],h:[15,15],noDot:true}); }
      else if(tbl==='objPx'){ grid(id,s.rows,s.pal,{w:[15,15],h:[15,15]}); }
      else if(tbl==='mobPx'){ grid(id,s.rows,s.pal,{w:[10,14],h:[8,13]}); ['f','F','l','e'].forEach(c=>{ if(!s.pal[c]){ bad++; console.log('  ✗ '+id+' 색 글자 '+c+' 가 없음(색 바꿔 쓰기용)'); } }); } // 시즌 2 일반 마물: 작은 그림, 몸 색은 f·F·l
      else if(tbl==='scenePx'){ const sz=new Set(); s.frames.forEach((fr,i)=>{ const r=grid(id+'#'+(i+1),fr,s.pal,{w:[80,80],h:[34,34],noDot:true}); sz.add(r.w+'x'+r.h); }); if(sz.size>1||s.frames.length<2||s.frames.length>3){ bad++; console.log('  ✗ '+id+' 장면은 같은 크기의 그림 두세 장이어야 함'); } }
      else if(tbl==='fxPx'){ const sz=new Set(); s.frames.forEach((fr,i)=>{ const r=grid(id+'#'+(i+1),fr,s.pal,{w:[24,24],h:[24,28]}); sz.add(r.w+'x'+r.h); }); if(sz.size>1){ bad++; console.log('  ✗ '+id+' 프레임 크기가 서로 다름 '+[...sz].join(',')); } if(s.frames.length<6||s.frames.length>8){ bad++; console.log('  ✗ '+id+' 프레임 수 '+s.frames.length); } }
    } } }
console.log(bad?('\n문제 '+bad+'건'):'\n모두 통과');
