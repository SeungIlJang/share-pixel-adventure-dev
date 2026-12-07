// 번역 일감 나누기 — lang/src/strings.json 을 이름 묶음(names)과 파일별 문장 묶음으로 나눠 lang/src/chunk-*.json 에 적는다(개발용)
// 사용: node tools/i18n-extract.cjs && node tools/i18n-chunks.cjs
// 묶음 꼴: { "번호": {"s":"원문","at":"파일:줄", "frag":true, "tpl":true}, … } — 번호는 원문 목록에서의 차례가 아니라 원문 자체의 해시라 소스가 바뀌어도 유지된다
const fs=require('fs'), vm=require('vm'), crypto=require('crypto');
const list=JSON.parse(fs.readFileSync('lang/src/strings.json','utf8'));
const id=s=>crypto.createHash('sha1').update(s).digest('hex').slice(0,8);
// 이름: 부 파일을 실제로 읽어 name·label·hud·cls 자리에 든 값 + 화자 이름
const names=new Set(), parts={};
for(const p of [1,2,3,4,5,6,7,8,9].filter(n=>fs.existsSync('data/part'+n+'.js'))){ const ctx={console,CONTENT:{},fmtTime:()=>'',playSec:0,battleSec:0,fights:0,definePart:(n,c)=>{ parts[n]=c; }}; vm.createContext(ctx); try{ vm.runInContext(fs.readFileSync('data/part'+p+'.js','utf8'),ctx); }catch(e){ if(!parts[p]) throw e; } }
const walk=(o,d)=>{ if(!o||d>6) return; if(Array.isArray(o)){ o.forEach(x=>walk(x,d+1)); return; } if(typeof o!=='object') return;
  for(const k in o){ const v=o[k]; if(typeof v==='string'){ if(['name','label','hud','cls','n','job','title'].includes(k)) names.add(v); } else if(typeof v!=='function') walk(v,d+1); } };
for(const p in parts) walk(parts[p],0);
const short=e=>e.s.length<=10&&!/[.!?…。]/.test(e.s)&&!e.frag&&!e.tpl;
const chunks={names:{}}; const where=e=>e.at[0].split(':')[0].replace('data/','').replace('.js','').replace('.html','');
for(const e of list){ const f=where(e), rec={s:e.s,at:e.at[0]}; if(e.frag) rec.frag=true; if(e.tpl) rec.tpl=true;
  if(names.has(e.s)||(f!=='index'&&short(e))) chunks.names[id(e.s)]=rec; else (chunks[f]=chunks[f]||{})[id(e.s)]=rec; }
// 큰 묶음은 둘로
for(const k of Object.keys(chunks)){ const ids=Object.keys(chunks[k]); if(k!=='names'&&ids.length>520){ const a={}, b={}; ids.forEach((i,n)=>((n<ids.length/2?a:b)[i]=chunks[k][i])); delete chunks[k]; chunks[k+'a']=a; chunks[k+'b']=b; } }
for(const k in chunks){ fs.writeFileSync('lang/src/chunk-'+k+'.json',JSON.stringify(chunks[k],null,0).replace(/\},"/g,'},\n"')); console.log(k, Object.keys(chunks[k]).length, '개', Object.values(chunks[k]).reduce((s,e)=>s+e.s.length,0), '자'); }
