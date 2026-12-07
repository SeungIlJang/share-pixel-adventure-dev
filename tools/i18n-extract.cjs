// 번역할 글자 뽑기 — 게임 소스의 문자열 가운데 한글이 든 것을 모아 lang/src/strings.json 에 적는다(개발용, 배포되지 않는다)
// 사용: node tools/i18n-extract.cjs          (three-seals 폴더에서)
//       node tools/i18n-extract.cjs --tag    index.html 의 값 자리가 든 `…${…}…` 문장 앞에 T 를 붙인다(이미 붙은 것은 건너뛴다)
// 낱말: frag = 다른 값과 + 로 이어 붙는 조각, tpl = 값 자리가 든 문장(값 자리는 {} 로 적는다 — 엔진의 T`` 가 같은 열쇠로 찾는다)
const fs=require('fs');
const FILES=['index.html','data/part1.js','data/part2.js','data/part3.js','data/part4.js','data/part5.js','data/part6.js'];
const KO=/[가-힣]/, TAG=process.argv.includes('--tag');
function scan(src,base,off,out,tags){ let i=0, line=base, prev=''; const n=src.length;
  const reOk=()=>prev===''||'(,=:[!&|?{};+-*%<>~^'.includes(prev)||/\b(return|typeof|case|in|of)$/.test(src.slice(Math.max(0,i-8),i).trimEnd());
  while(i<n){ const c=src[i], d=src[i+1];
    if(c==='\n'){ line++; i++; continue; }
    if(c==='/'&&d==='/'){ while(i<n&&src[i]!=='\n') i++; continue; }
    if(c==='/'&&d==='*'){ const e=src.indexOf('*/',i+2); const seg=src.slice(i,e<0?n:e+2); line+=(seg.match(/\n/g)||[]).length; i+=seg.length; continue; }
    if(c==='"'||c==="'"){ let j=i+1; while(j<n&&src[j]!==c){ if(src[j]==='\\') j++; j++; } const lit=src.slice(i,j+1); let v=null; try{ v=(0,eval)(lit); }catch(e){}
      if(v!=null&&KO.test(v)){ let k=j+1; while(k<n&&/\s/.test(src[k])) k++; out.push({s:v,line,frag:prev==='+'||src[k]==='+'}); }
      i=j+1; prev='"'; continue; }
    if(c==='`'){ let j=i+1, key='', lit=''; const exprs=[];
      while(j<n&&src[j]!=='`'){ const ch=src[j];
        if(ch==='\\'){ lit+=src.slice(j,j+2); j+=2; continue; }
        if(ch==='$'&&src[j+1]==='{'){ let k=j+2, depth=1; while(k<n&&depth>0){ const q=src[k]; if(q==="'"||q==='"'){ let m=k+1; while(m<n&&src[m]!==q){ if(src[m]==='\\') m++; m++; } k=m+1; continue; } if(q==='{') depth++; else if(q==='}') depth--; k++; }
          exprs.push([src.slice(j+2,k-1),j+2]); key+=lit+'{}'; lit=''; j=k; continue; }
        lit+=ch; j++; }
      key+=lit; let cooked=key; try{ cooked=(0,eval)('`'+key.replace(/`/g,'\\`')+'`'); }catch(e){}
      if(KO.test(cooked)){ out.push({s:cooked,line,tpl:exprs.length>0}); if(exprs.length&&src[i-1]!=='T') tags.push(off+i); }
      for(const [ex,p] of exprs) scan(ex,line,off+p,out,tags);
      line+=(src.slice(i,j).match(/\n/g)||[]).length; i=j+1; prev='"'; continue; }
    if(c==='/'&&reOk()){ let j=i+1, cls=false; while(j<n&&src[j]!=='\n'){ const ch=src[j]; if(ch==='\\'){ j+=2; continue; } if(ch==='[') cls=true; else if(ch===']') cls=false; else if(ch==='/'&&!cls) break; j++; }
      if(src[j]==='/'){ i=j+1; prev='"'; continue; } }
    if(!/\s/.test(c)) prev=c; i++; }
  return out; }
const all=new Map(); let total=0;
for(const f of FILES){ let whole=fs.readFileSync(f,'utf8'), src=whole, base=1, off=0;
  if(f.endsWith('.html')){ const a=src.indexOf('"use strict";'), b=src.indexOf('</script>',a); base=src.slice(0,a).split('\n').length; off=a; src=src.slice(a,b); }
  const tags=[], got=scan(src,base,off,[],tags); total+=got.length;
  if(TAG&&f==='index.html'&&tags.length){ tags.sort((x,y)=>y-x).forEach(p=>{ whole=whole.slice(0,p)+'T'+whole.slice(p); }); fs.writeFileSync(f,whole); console.log('T 를 붙인 문장 '+tags.length+'개'); }
  for(const t of got){ const e=all.get(t.s)||{s:t.s,at:[],frag:false,tpl:false}; if(e.at.length<3) e.at.push(f+':'+t.line); e.frag=e.frag||!!t.frag; e.tpl=e.tpl||!!t.tpl; all.set(t.s,e); }
  console.log(f,got.length); }
fs.mkdirSync('lang/src',{recursive:true});
const list=[...all.values()];
fs.writeFileSync('lang/src/strings.json',JSON.stringify(list,null,0).replace(/\},\{/g,'},\n{'));
console.log('모두 '+total+'개, 고유 '+list.length+'개 (조각 '+list.filter(e=>e.frag).length+', 값 자리 '+list.filter(e=>e.tpl).length+')');
