// 번역 합치기 — lang/out/*.json(번호별 번역)을 원문과 맞춰 data/lang-en.js · data/lang-ja.js 로 만든다(개발용)
// 사용: node tools/i18n-extract.cjs && node tools/i18n-chunks.cjs && node tools/i18n-build.cjs
// 검사: 빠진 번호, 남은 한글, 값 자리({} ↔ {0}{1}…) 개수, 앞뒤 빈칸. 문제가 있는 번역은 넣지 않는다(그 문장은 한국어로 남는다).
const fs=require('fs'), crypto=require('crypto');
const id=s=>crypto.createHash('sha1').update(s).digest('hex').slice(0,8);
const list=JSON.parse(fs.readFileSync('lang/src/strings.json','utf8')), KO=/[가-힣]/;
const out={}; if(fs.existsSync('lang/out')) for(const f of fs.readdirSync('lang/out').filter(f=>f.endsWith('.json'))){ try{ Object.assign(out,JSON.parse(fs.readFileSync('lang/out/'+f,'utf8'))); }catch(e){ console.log('✗ '+f+' 를 읽을 수 없음: '+e.message); } }
const fix=fs.existsSync('lang/src/fixes.json')?JSON.parse(fs.readFileSync('lang/src/fixes.json','utf8')):{}; // 손으로 고친 번역: { "원문": {"en":"…","ja":"…"} } — 번호별 번역보다 앞선다
for(const lang of ['en','ja']){ const d={}; let miss=0, bad=0; const badList=[];
  for(const e of list){ const s=e.s; let t=(fix[s]&&fix[s][lang]!=null)?fix[s][lang]:(out[id(s)]||{})[lang];
    if(t==null){ miss++; continue; }
    const why=[]; if(KO.test(t)) why.push('한글이 남음');
    if(e.tpl){ const n=(s.match(/\{\}/g)||[]).length, got=new Set((t.match(/\{(\d+)\}/g)||[]).map(x=>+x.slice(1,-1))); if(got.size!==n||[...got].some(k=>k>=n)) why.push('값 자리 '+n+'개와 안 맞음'); }
    if(why.length){ bad++; badList.push(id(s)+' '+why.join(', ')+' | '+s+' → '+t); continue; }
    if(!e.tpl){ const lead=s.match(/^\s*/)[0], trail=s.match(/\s*$/)[0]; if(!t.startsWith(lead)) t=lead+t.trimStart(); if(trail&&!t.endsWith(trail)&&!/\s$/.test(t)) t=t+trail; } // 앞뒤 빈칸 맞추기
    if(t!==s) d[s]=t; }
  fs.writeFileSync('data/lang-'+lang+'.js','/* 자동 생성 — tools/i18n-build.cjs. 손으로 고치지 말 것(lang/out, lang/src/fixes.json 을 고친다) */\n(window.LANGPACK=window.LANGPACK||{}).'+lang+'='+JSON.stringify(d).replace(/","/g,'",\n"')+';\n');
  console.log(lang+': '+Object.keys(d).length+'개 넣음, 빠짐 '+miss+', 문제 '+bad); badList.slice(0,40).forEach(b=>console.log('  ✗ '+b)); }
