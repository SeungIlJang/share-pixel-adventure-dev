/* 개발용 난이도 측정기 — 배포되지 않는다(tools/sync.py 는 index.html·service-worker.js·data/*.js 만 복사).
   실제 전투 함수(startBattle/enemyPlan/stepResolve)를 화면 없이 돌려 1~14장을 통과시킨다.
   사용: 로컬 서버에서 게임을 연 뒤 콘솔에서  SIM.run('smart',20)  또는  SIM.run('auto',20)
   opt.fx=N 을 주면 효과 장비를 그만큼 더 쳐서 사게 한다(효과 장비를 쓸 때의 난이도 확인용).
   가정: 지역마다 일반 전투 N회(기본 10) 후 보스, 상점에서는 살 수 있는 가장 좋은 장비를 산다(spend 비율만큼). */
window.SIM=(function(){
  const R=n=>Math.floor(Math.random()*n), errs=[];
  function shops(){ const o={}; for(const id in AREAS) (AREAS[id].npcs||[]).forEach(n=>{ if(n.shop) o[id]=Array.isArray(n.shop)?n.shop:SHOP_STOCK; }); return o; }
  function sim(policy,N,spend,FXB,LATE,JOB,LLV){ const S=shops(), log=[]; party=[MK['테리'](),MK['카엘']()]; gold=30; inventory={potion:3}; storyFlags={};
    function shop(stock){ if(!stock) return; let budget=Math.floor(gold*spend), ch=true;
      while(ch){ ch=false; let best=null;
        for(const p of party) for(const id of stock){ const e=EQUIP[id]; if(!e||!canEquip(p,id)) continue; const c=p[e.slot]&&EQUIP[p[e.slot]], main=(p.cls==='검사'||p.cls==='궁수')?'atk':'mag';
          const val=x=>x?((x[main]||0)*2+(x.def||0)+(x.spd||0)*0.5+(FXB&&(x.fx||x.el)?FXB:0)):0, gain=val(e)-val(c), cost=e.price-(c?Math.floor(c.price/2):0);
          if(gain>0&&cost<=budget&&(!best||gain/Math.max(1,cost)>best.r)) best={p,e,id,cost,r:gain/Math.max(1,cost)}; }
        if(best){ gold-=best.cost; budget-=best.cost; best.p[best.e.slot]=best.id; ch=true; } }
      const hp=stock.includes('hiPotion')?'hiPotion':'potion'; while(gold>=ITEMS[hp].price&&(inventory[hp]||0)<6){ gold-=ITEMS[hp].price; inventory[hp]=(inventory[hp]||0)+1; } }
    /* opt.fx 일 때: 얻은 보스 고유 장비를 어울리는 동료에게 채운다 */
    function wear(){ if(!FXB) return; for(const id in inventory){ const e=EQUIP[id]; if(!e||!e.uniq||!(inventory[id]>0)) continue;
      const phys=p=>p.cls==='검사'||p.cls==='궁수', sc=p=>e.mag?(phys(p)?0:1):e.atk?(phys(p)?1:0):(p.cls==='검사'?1:0.5);
      const c=party.filter(p=>!(p[e.slot]&&EQUIP[p[e.slot]].uniq)).sort((a,b)=>sc(b)-sc(a))[0]; if(c){ c[e.slot]=id; inventory[id]=0; } } }
    const rest=()=>party.forEach(p=>{p.hp=p.maxhp;p.mp=p.maxmp;p.alive=true;});
    /* 행동 고르기('smart'): 기술 이름을 적어 두지 않고, 전투에 들고 간 기술의 종류와 수치를 보고 고른다 — 새 직업·기술이 생겨도 그대로 쓴다 */
    function choose(i,boss){ const p=party[i], b=battle, es=b.enemies.map((e,k)=>({e,k})).filter(o=>o.e.alive), low=es.reduce((m,o)=>o.e.hp<m.e.hp?o:m,es[0]);
      if(policy==='auto') return autoAction(i);
      const bs=battleSkills(p).map(id=>({id,s:SKILLS[id]})).filter(o=>o.s&&p.mp>=mpCost(p,o.s)&&ultReady(p,o.s)), use=(id,target)=>({actor:i,type:'skill',skill:id,target});
      const top=kind=>bs.filter(o=>o.s.kind===kind).sort((x,y)=>y.s.power-x.s.power)[0];
      const lp=livingParty(), hurt=lp.filter(q=>q.hp/q.maxhp<0.55), dead=party.findIndex(q=>!q.alive), charged=b.enemies.some(e=>e.alive&&e.charged);
      if(p.cls==='치유사'){ const rv=top('revive'); if(dead>=0&&rv) return use(rv.id,dead);
        const all=hurt.length>=2?top('healAll'):null; if(all) return use(all.id,-1);
        const one=hurt.length?top('heal'):null; if(one) return use(one.id,party.indexOf(hurt.reduce((m,q)=>q.hp/q.maxhp<m.hp/m.maxhp?q:m,hurt[0]))); }
      else { const crit=lp.find(q=>q.hp/q.maxhp<0.3), pot=inventory.hiPotion>0?'hiPotion':inventory.potion>0?'potion':null; if(crit&&pot&&!party.some(q=>q.cls==='치유사'&&q.alive&&q.mp>=5)) return {actor:i,type:'item',item:pot,target:party.indexOf(crit)}; }
      { const u=bs.find(o=>o.s.ult); if(u&&(boss||es.length>=2)){ const s=u.s; if(s.kind==='healAll'){ if(dead>=0||hurt.length>=2) return use(u.id,-1); } else return use(u.id,s.target==='enemy'?(es.find(o=>o.e.boss)||low).k:-1); } }
      if(charged) return {actor:i,type:'guard'};
      if(boss){ const big=es.find(o=>o.e.boss); // 보스전: 걸려 있지 않은 강화·약화 기술을 먼저 건다
        const lastBuff=bs.filter(o=>o.s.kind==='buff').pop(); // 강화는 한 사람이 하나만 유지한다(가장 나중에 배운 것) — 셋을 돌려 거느라 공격을 못 하는 일이 없게
        for(const o of bs){ const s=o.s;
          if(s.kind==='buff'){ if(o!==lastBuff) continue; const on=s.target==='self'?(p[s.buff]>1||(s.buff==='focus'&&p.focus)):lp.every(q=>q[s.buff]>1); if(!on&&!(s.buff==='taunt'&&p.hp<p.maxhp*0.5)) return use(o.id,s.target==='self'?i:-1); }
          else if(s.kind==='debuff'){ if(!es.every(x=>x.e[[].concat(s.debuff)[0]]>1)) return use(o.id,-1); }
          else if(s.mark&&big&&!(big.e.mark>1)) return use(o.id,big.k); } }
      if(p.cls==='주술사'&&bs.some(o=>o.id==='manaDrain')&&p.mp<p.maxmp*0.25) return use('manaDrain',low.k);
      /* 공격 기술: 예상 피해가 가장 큰 것. 넘치는 피해는 덜 쳐 주고, 평타보다 뚜렷이 나을 때만 MP를 쓴다 */
      const spend=boss||p.cls==='주술사'||(p.cls==='치유사'?p.mp>p.maxmp*0.5:p.mp>p.maxmp*0.4); let bestA={actor:i,type:'attack',target:low.k}, bestS=atkOf(p)*1.2;
      if(spend) for(const o of bs){ const s=o.s; if((s.kind!=='phys'&&s.kind!=='magic')||s.mpGain||s.mark) continue; const all=s.target==='allEnemies', base=(s.kind==='magic'?magOf(p):atkOf(p))*s.power*(s.hits||1); let sc=0;
        for(const x of (all?es:[low])){ const em=elemOf(x.e), known=storyFlags['wk_'+x.e.id], el=s.el==='tri'?(TRI.includes(em.weak)?em.weak:null):(s.kind==='phys'?atkEl(p,s.el):s.el); let m=1;
          if(known&&el&&em.weak===el) m*=1.4; if(known&&el&&em.resist===el) m*=0.6; if(s.sure) m*=1.4; if(s.pen) m*=1.15; if(s.exec&&x.e.hp<=x.e.maxhp*s.exec) m*=2; if(s.kind==='magic'&&p.focus) m*=3;
          sc+=Math.min(base*m,x.e.hp*1.3); }
        if(sc>bestS){ bestS=sc; bestA=use(o.id,all?-1:low.k); } }
      return bestA; }
    function fight(ids,boss,scale,cap){ const hpT=party.reduce((s,p)=>s+p.maxhp,0); let rounds=0, dmg=0, ko=0;
      const hpNow=()=>party.map(p=>p.hp), tally=(a)=>{ party.forEach((p,i)=>{ if(p.hp<a[i]){ dmg+=a[i]-p.hp; if(p.hp<=0) ko++; } }); };
      try{ startBattle(ids,boss,{scale}); battle.timer=0; battle.phase='input'; battle.inputIdx=0;
        while(battle.phase!=='done'&&rounds<(cap||80)){ rounds++; battle.actions=[]; for(let i=0;i<party.length;i++) if(canAct(party[i])) battle.actions.push(choose(i,boss));
          let a=hpNow(); enemyPlan(); tally(a); let g2=0; while(battle.phase==='resolve'&&g2++<400){ a=hpNow(); stepResolve(); tally(a); } }
      }catch(e){ errs.push(ids.join(',')+': '+e.message); }
      const win=!!(battle&&battle.result==='win'), edmg=battle?battle.enemies.reduce((t,e)=>t+(e.maxhp-Math.max(0,e.hp)),0):0; party.forEach(p=>{p.poison=0;p.stun=0;p.stunUsed=false;p.weakT=0;p.veil=0;p.taunt=0;p.atkUp=0;}); battle=null; fx.length=0; pops.length=0; state='title';
      return {win,rounds,dmg:dmg/hpT,ko,edmg}; }
    function area(id,n,bossIds,tag){ const a=AREAS[id]; let wipes=0,rs=0,dp=0; rest();
      for(let i=0;i<n;i++){ const c=1+R(3), ids=[]; for(let k=0;k<c;k++) ids.push(a.enc.pool[R(a.enc.pool.length)]);
        if(party.reduce((s,p)=>s+p.hp,0)/party.reduce((s,p)=>s+p.maxhp,0)<0.45) rest(); const r=fight(ids,false,a.enc); rs+=r.rounds; dp+=r.dmg; if(!r.win){ wipes++; gold-=Math.floor(gold*0.1); rest(); } }
      let br=null, tries=0; if(bossIds){ do{ tries++; rest(); br=fight(bossIds,true); if(!br.win&&tries<4){ gold-=Math.floor(gold*0.1); for(let i=0;i<4;i++){ rest(); fight([a.enc?a.enc.pool[R(a.enc.pool.length)]:bossIds[1]],false); } } }while(!br.win&&tries<4); }
      let el=null; if(a.elite&&n){ const snap=JSON.stringify({party,inventory,gold,storyFlags}); rest(); el=fight([a.elite.id],true,eliteScale(a.elite)); const o=JSON.parse(snap); party=o.party; inventory=o.inventory; gold=o.gold; storyFlags=o.storyFlags; }
      wear(); log.push({elW:el&&el.win?1:0,elR:el?el.rounds:0,elHas:el?1:0,tag:tag||id,lv:Math.max(...party.map(p=>p.lv)),encR:n?rs/n:0,encDmg:n?dp/n*100:0,wipes,bossR:br?br.rounds:0,bossDmg:br?br.dmg*100:0,bossKO:br?br.ko:0,tries,fail:br&&!br.win?1:0,gold}); }
    shop(S.village);
    area('forest',N,['seal1']); joinMember('미아'); shop(S.village);
    area('grove',N,['rootguard','thornling']); area('cave',N,['seal2']); area('cavern',N,['crystalmaw','geode','geode']);
    area('highlands',N,['warden','raider','raider']); joinMember('코르'); shop(S.merchant);
    area('ridge',N,['galelord','harrier','harrier']); shop(S.merchant); area('temple',N,['golem','sentinel','sentinel']); shop(S.merchant);
    area('rift',N,['herald','phantom','phantom']); shop(S.merchant); area('abyss',N,['voidmaw','voidling','voidling']); shop(S.merchant);
    area('rift',0,['seal3'],'seal3'); shop(S.arg2);
    area('oldroad',N,['wedgeguard','p2scout','p2scout']); shop(S.salena); area('docks',N,['tidecaller','drowned','drowned']); shop(S.salena);
    area('dunes',N,null); area('archive',N,['archivist','archGuard','archGuard']); shop(S.salena); area('canyon',N,['garn','garnShade','garnShade']);
    area('snowpass',N,null); shop(S.abbey); area('crypt',N,['frostApostle','iceWraith','iceWraith']); shop(S.capital);
    area('palace',N,['crownApostle','palaceGuard','palaceGuard']); shop(S.capital); area('sealgrove',N,null); area('riftgate',N,['gatekeeper','gateShade','gateShade']); shop(S.capital);
    /* 3부: 이야기 순서대로 전직한다(opt.jobs 에 적힌 직업으로, 없으면 전직하지 않는다) */
    const pick=n=>{ const id=JOB&&JOB[n], q=party.find(x=>x.name===n); if(id&&q&&!q.job) changeJob(q,id); };
    area('ashfield',N,null); shop(S.lamptown); area('deadlight',N,['returner','ashWisp','ashWisp']); pick('테리'); shop(S.lamptown);
    area('valeroad',N,null); joinMember('가른'); shop(S.hollowrest); area('valedeep',N,['throng','faceless','faceless']); leaveMember('가른'); pick('코르'); shop(S.hollowrest);
    area('cinderpath',N,null); shop(S.lampcity); area('lamptower',N,['mothQueen','mothKin','mothKin']); pick('미아'); shop(S.lampcity);
    area('archivehall',N,null); shop(S.lampcity); area('archivevault',N,['oathEcho','quillShade','quillShade']); pick('카엘'); shop(S.lampcity);
    area('kingsroad',N,null); shop(S.oathcourt); { rest(); const r=fight(['tidecaller','garn','frostApostle','crownApostle'],true,window.TRIAL||{pow:0.9,hpw:0.9}); log.push({tag:'네 사도',lv:Math.max(...party.map(p=>p.lv)),encR:0,encDmg:0,wipes:0,bossR:r.rounds,bossDmg:r.dmg*100,bossKO:r.ko,tries:1,fail:r.win?0:1,gold,elW:0,elR:0,elHas:0}); }
    if(JOB) party.forEach(q=>{ if(q.job&&!q.job2){ const c=inheritChoices(q); advanceJob(q,c[c.length-1]); } }); // 2차 전직: 가지 않은 길의 마지막 기술을 이어받는다
    area('lordkeep',N,['lord2']); shop(S.oathcourt);
    area('sourcepath',N,null); area('sourcecore',N,['gnawer','lightEater','lightEater']); area('dawnstair',N,['famine','famineShade','famineShade']);
    { party.forEach(q=>{ if(q.alive){ q.hp=Math.min(q.maxhp,q.hp+Math.round(q.maxhp*0.5)); q.mp=Math.min(q.maxmp,q.mp+Math.round(q.maxmp*0.5)); } }); const r=fight(['famineCore'],true); log.push({tag:'알맹이',lv:Math.max(...party.map(p=>p.lv)),encR:0,encDmg:0,wipes:0,bossR:r.rounds,bossDmg:r.dmg*100,bossKO:r.ko,tries:1,fail:r.win?0:1,gold,elW:0,elR:0,elHas:0}); }
    if(LATE&&JOB) party.forEach(p=>{ if(JOB[p.name]) changeJob(p,JOB[p.name]); }); // opt.jobs={이름:직업 id}: 완주 뒤 전직시키고
    if(LATE&&LLV) party.forEach(p=>{ while(p.lv<LLV) levelUp(p); });                   // opt.lateLv 까지 올린 다음 강적과 붙여 본다
    if(LATE){ rest(); const r=fight(['gateShade'],true,{pow:0.0001,hpw:5000},8); // 허수아비: 때리지 않는 적에게 한 턴에 주는 피해(화력 비교용)
      log.push({tag:'허수아비',lv:Math.max(...party.map(p=>p.lv)),encR:0,encDmg:0,wipes:0,bossR:0,bossDmg:0,bossKO:0,tries:0,fail:0,gold,elW:Math.round(r.edmg/r.rounds),elR:r.rounds,elHas:1}); }
    if(LATE) for(const ar in CONTENT.elites){ const e=CONTENT.elites[ar]; let w=0,rs=0; for(let i=0;i<LATE;i++){ const snap=JSON.stringify({party,inventory,gold,storyFlags}); rest(); const r=fight([e.id],true,eliteScale(e)); if(r.win) w++; rs+=r.rounds; const o=JSON.parse(snap); party=o.party; inventory=o.inventory; gold=o.gold; storyFlags=o.storyFlags; }
      log.push({tag:'끝난 뒤 '+ar,lv:Math.max(...party.map(p=>p.lv)),encR:0,encDmg:0,wipes:0,bossR:0,bossDmg:0,bossKO:0,tries:0,fail:0,gold,elW:w/LATE,elR:rs/LATE,elHas:1}); }
    return log; }
  function run(policy,runs,opt){ opt=opt||{}; const acc={}, keys=['lv','encR','encDmg','wipes','bossR','bossDmg','bossKO','tries','fail','gold','elW','elR','elHas']; runs=runs||20;
    for(let i=0;i<runs;i++) sim(policy,opt.n||10,opt.spend==null?1:opt.spend,opt.fx||0,opt.late||0,opt.jobs||null,opt.lateLv||0).forEach(r=>{ const a=acc[r.tag]=acc[r.tag]||{}; keys.forEach(k=>a[k]=(a[k]||0)+r[k]); });
    return Object.entries(acc).map(([k,a])=>k.padEnd(10)+' Lv'+(a.lv/runs).toFixed(1)+' | 잡몹 '+(a.encR/runs).toFixed(1)+'턴 피해'+Math.round(a.encDmg/runs)+'% 전멸'+(a.wipes/runs).toFixed(1)
      +(a.bossR?' | 보스 '+(a.bossR/runs).toFixed(1)+'턴 피해'+Math.round(a.bossDmg/runs)+'% 기절'+(a.bossKO/runs).toFixed(1)+' 도전'+(a.tries/runs).toFixed(1)+' 실패'+a.fail+'/'+runs:'')+(a.elHas?' | 강적 승 '+a.elW+'/'+runs+' '+(a.elR/runs).toFixed(1)+'턴':'')+' | ◆'+Math.round(a.gold/runs)).join('\n')+(errs.length?'\n오류 '+errs.length+': '+errs[0]:''); }
  return {run,sim,errs};
})();
