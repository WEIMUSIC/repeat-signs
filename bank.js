/* =====================================================================
   學樂大富翁 × 音樂搶地盤 共用題庫（bank.js）
   兩個遊戲都讀這一份，新增或修改題目只要改這裡。
   需要遊戲本身提供：rnd、pick、shuffle、INK、LV_NAME、S、modal
   ===================================================================== */
/* ---------- music symbols drawing ---------- */
function segnoMark(cx,cy,s=1){
  return `<g transform="translate(${cx},${cy}) scale(${s})"><text x="0" y="9" text-anchor="middle" font-family="Georgia,'Times New Roman',serif" font-style="italic" font-weight="700" font-size="27" fill="${INK}">S</text><line x1="-9" y1="10" x2="9" y2="-12" stroke="${INK}" stroke-width="2"/><circle cx="-8.5" cy="1" r="2.1" fill="${INK}"/><circle cx="8.5" cy="-3" r="2.1" fill="${INK}"/></g>`;
}
function codaMark(cx,cy,s=1){
  return `<g transform="translate(${cx},${cy}) scale(${s})" stroke="${INK}" fill="none" stroke-width="2.2"><ellipse cx="0" cy="0" rx="7" ry="9"/><line x1="-12" y1="0" x2="12" y2="0"/><line x1="0" y1="-13" x2="0" y2="13"/></g>`;
}
const inlSegno=(c='inl')=>`<svg class="${c}" viewBox="-13 -15 26 28">${segnoMark(0,0,1)}</svg>`;
const inlCoda=(c='inl')=>`<svg class="${c}" viewBox="-14 -15 28 30">${codaMark(0,0,1)}</svg>`;
function icoRep(st){
  let s='';for(let k=0;k<5;k++)s+=`<line x1="2" x2="46" y1="${8+k*6}" y2="${8+k*6}" stroke="${INK}" stroke-width="1"/>`;
  if(st)s+=`<line x1="14" x2="14" y1="8" y2="32" stroke="${INK}" stroke-width="4.5"/><line x1="20" x2="20" y1="8" y2="32" stroke="${INK}" stroke-width="1.5"/><circle cx="26" cy="17" r="2.3"/><circle cx="26" cy="23" r="2.3"/>`;
  else s+=`<circle cx="22" cy="17" r="2.3"/><circle cx="22" cy="23" r="2.3"/><line x1="28" x2="28" y1="8" y2="32" stroke="${INK}" stroke-width="1.5"/><line x1="34" x2="34" y1="8" y2="32" stroke="${INK}" stroke-width="4.5"/>`;
  return `<svg class="ico" viewBox="0 0 48 40" fill="${INK}">${s}</svg>`;
}
function scoreSvg(m,opt={}){
  const W=opt.mw||78,nums=opt.nums!==false,T=44,LS=8,top=T,bot=T+4*LS;
  const xs=[];let x=14;
  m.forEach((ms,i)=>{if(ms.coda&&i>0)x+=46;xs.push(x);x+=W;});
  const total=x+14,H=116;
  const ln=(x1,y1,x2,y2,w=1.4)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${INK}" stroke-width="${w}"/>`;
  const dot=(cx,cy)=>`<circle cx="${cx}" cy="${cy}" r="2.6" fill="${INK}"/>`;
  const hasFine=m.some(q=>q.fine),hasCoda=m.some(q=>q.coda);
  let s='';
  m.forEach((ms,i)=>{
    const a=xs[i],b=a+W;
    for(let k=0;k<5;k++)s+=ln(a,T+k*LS,b,T+k*LS,1);
    const sectionStart=i===0||ms.coda;
    if(ms.startRepeat)s+=ln(a+2.5,top,a+2.5,bot,5)+ln(a+8,top,a+8,bot,1.4)+dot(a+13,top+12)+dot(a+13,top+20);
    else if(sectionStart)s+=ln(a,top,a,bot,1.4);
    if(ms.endRepeat)s+=dot(b-13,top+12)+dot(b-13,top+20)+ln(b-8,top,b-8,bot,1.4)+ln(b-2.5,top,b-2.5,bot,5);
    else if(i===m.length-1)s+=opt.end===false?ln(b,top,b,bot,1.4):ln(b-8,top,b-8,bot,1.4)+ln(b-2.5,top,b-2.5,bot,5);
    else if((m[i+1]&&m[i+1].coda)||ms.fine)s+=ln(b-5,top,b-5,bot,1.4)+ln(b,top,b,bot,1.4);
    else s+=ln(b,top,b,bot,1.4);
    if(nums&&ms.n!=null)s+=`<rect x="${a+W/2-16}" y="${top+1}" width="32" height="30" rx="7" fill="#fff3d6" stroke="#e0b65a"/><text x="${a+W/2}" y="${top+24}" text-anchor="middle" font-size="23" font-weight="900" fill="${INK}" font-family="Noto Sans TC,sans-serif">${ms.n}</text>`;
    if(ms.volta){const first=!(m[i-1]&&m[i-1].volta===ms.volta),last=!(m[i+1]&&m[i+1].volta===ms.volta);const x1=first?a+4:a,x2=last?b-6:b;s+=`<path d="${first?`M${x1},${top-4} L${x1},${top-16}`:`M${x1},${top-16}`} L${x2},${top-16}${ms.volta===1&&last?` L${x2},${top-4}`:''}" fill="none" stroke="${INK}" stroke-width="1.5"/>${first?`<text x="${a+9}" y="${top-5}" font-size="12" font-weight="700" fill="${INK}">${ms.volta}.</text>`:''}`;}
    if(ms.segno)s+=segnoMark(a+13,top-15,0.8);
    if(ms.coda)s+=codaMark(a+13,top-16,0.85);
    if(ms.toCoda)s+=`<text x="${b-25}" y="${top-11}" text-anchor="end" font-size="13" font-style="italic" font-weight="700" fill="${INK}" font-family="Georgia,serif">To</text>`+codaMark(b-13,top-16,0.75);
    const below=[];
    if(ms.fine)below.push('Fine');
    if(ms.dc)below.push(hasFine?'D.C. al Fine':hasCoda?'D.C. al Coda':'D.C.');
    if(ms.ds)below.push(hasFine?'D.S. al Fine':hasCoda?'D.S. al Coda':'D.S.');
    if(below.length)s+=`<text x="${b-2}" y="${bot+22}" text-anchor="end" font-size="14.5" font-style="italic" font-weight="700" fill="${INK}" font-family="Georgia,serif">${below.join(' ')}</text>`;
  });
  const hasTop=m.some(q=>q.volta||q.segno||q.coda||q.toCoda),hasBot=m.some(q=>q.fine||q.dc||q.ds);
  const y0=hasTop?8:34,y1=hasBot?H-6:bot+10;
  return `<svg viewBox="0 ${y0} ${total} ${y1-y0}" class="score${opt.nums===false?' scmini':''}" style="max-width:${Math.round(total*1.7)}px">${s}</svg>`;
}

/* ---------- score generator & playing-order simulator ---------- */
const mk=n=>Array.from({length:n},(_,i)=>({n:i+1}));
const GEN={
  rep_all(){const n=rnd(3,5),m=mk(n);m[n-1].endRepeat=true;return m;},
  rep_mid(){const n=rnd(5,6),m=mk(n);const s=rnd(1,n-3),e=rnd(s+1,n-1);m[s].startRepeat=true;m[e].endRepeat=true;return m;},
  rep_two(){const n=rnd(5,6),m=mk(n);if(Math.random()<.5)m[0].startRepeat=true;m[1].endRepeat=true;m[2].startRepeat=true;m[n===6?rnd(3,4):3].endRepeat=true;return m;},
  volta(){const n=rnd(5,7),m=mk(n);const s=rnd(0,1),v=rnd(s+1,Math.min(s+2,n-2));if(s>0||Math.random()<.5)m[s].startRepeat=true;m[v].volta=1;m[v].endRepeat=true;m[v+1].volta=2;return m;},
  volta2m(){const s=rnd(0,1),v=s+rnd(1,2),n=v+3+rnd(0,1),m=mk(n);if(s>0||Math.random()<.5)m[s].startRepeat=true;m[v].volta=1;m[v+1].volta=1;m[v+1].endRepeat=true;m[v+2].volta=2;return m;},
  dc_fine(){const n=rnd(5,7),m=mk(n);m[rnd(2,n-3)].fine=true;m[n-1].dc=true;return m;},
  dc_fine_rep(){const n=rnd(6,7),m=mk(n);const f=rnd(2,3),s=rnd(0,f-1),e=rnd(s+1,f);if(s>0)m[s].startRepeat=true;m[e].endRepeat=true;m[f].fine=true;m[n-1].dc=true;return m;},
  ds_fine(){const n=rnd(6,7),m=mk(n);const sg=rnd(1,2),f=rnd(sg+1,n-3);m[sg].segno=true;m[f].fine=true;m[n-1].ds=true;return m;},
  ds_coda(){const main=rnd(5,6),m=mk(main+2);const sg=rnd(1,2),t=rnd(sg+1,main-2);m[sg].segno=true;m[t].toCoda=true;m[main-1].ds=true;m[main].coda=true;return m;},
  dc_coda(){const main=rnd(5,6),m=mk(main+2);const t=rnd(2,main-2);m[t].toCoda=true;m[main-1].dc=true;m[main].coda=true;return m;},
  volta_dc(){const s=rnd(0,1),v=s+rnd(1,2),n=v+2+rnd(2,3),m=mk(n);if(s>0)m[s].startRepeat=true;m[v].volta=1;m[v].endRepeat=true;m[v+1].volta=2;m[v+1].fine=true;m[n-1].dc=true;return m;}
};
const LEVEL_TPL={
  1:['rep_all','rep_mid','rep_mid','rep_two'],
  2:['rep_mid','volta','volta','volta2m','dc_fine','dc_fine_rep','dc_fine'],
  3:['volta','volta2m','dc_fine_rep','ds_fine','ds_fine','ds_coda','ds_coda','dc_coda','volta_dc']
};
// o = optional "common mistake" flags, used to build wrong answers
function sim(m,o={}){
  const order=[];let i=0,jumped=false,repStart=0,g=0;const done=new Set();
  const segno=m.findIndex(x=>x.segno),coda=m.findIndex(x=>x.coda);
  while(i<m.length&&g++<300){
    const x=m[i];
    if(x.startRepeat&&!o.repeatFromStart)repStart=i;
    if(x.volta===1&&!o.voltaBoth){let j=i;while(j<m.length-1&&!m[j].endRepeat)j++;if(done.has(j)||(jumped&&!o.repeatAfterJump)){i=j+1;continue;}}
    order.push(x.n);
    if(jumped&&x.fine&&!o.ignoreFine)break;
    if(jumped&&x.toCoda&&!o.ignoreCoda&&coda>=0){i=coda;continue;}
    if(x.endRepeat&&!o.noRepeat&&!done.has(i)&&(!jumped||o.repeatAfterJump)){done.add(i);i=repStart;continue;}
    if((x.dc||x.ds)&&!jumped&&!o.noJump){jumped=true;if(o.repeatAfterJump)done.clear();repStart=0;i=(x.dc||o.dsAsDc||segno<0)?0:segno;continue;}
    i++;
  }
  return order;
}
const VARIANTS=[{noRepeat:1},{repeatFromStart:1},{voltaBoth:1},{ignoreFine:1},{repeatAfterJump:1},{dsAsDc:1},{ignoreCoda:1},{noJump:1}];
function mutate(ord){
  const a=ord.slice(),r=Math.random();
  if(r<.4&&a.length>3)a.splice(rnd(1,a.length-1),1);
  else if(r<.75){const i=rnd(0,a.length-1);a.splice(i+1,0,a[i]);}
  else{const i=rnd(0,a.length-2);[a[i],a[i+1]]=[a[i+1],a[i]];}
  return a;
}
function hints(m){
  const h=[];
  if(m.some(x=>x.endRepeat))h.push('‖: 和 :‖ 中間的小節要演奏兩次；前面沒有 ‖: 就回到最開頭。');
  if(m.some(x=>x.volta))h.push('第一反復（1.）只在第一次演奏；反復回來時跳過「1.」，直接演奏「2.」第二反復。');
  if(m.some(x=>x.dc))h.push('看到 D.C. 要回到樂曲最開頭。');
  if(m.some(x=>x.ds))h.push(`看到 D.S. 要回到 ${inlSegno()} 記號的小節。`);
  if(m.some(x=>x.fine))h.push('回頭之後，演奏到 Fine 就結束。');
  if(m.some(x=>x.toCoda))h.push(`回頭之後，演奏到 To ${inlCoda()} 就跳到 Coda 結尾段。`);
  if(m.some(x=>x.dc||x.ds)&&m.some(x=>x.endRepeat))h.push('D.C. / D.S. 回頭之後，反復記號不再反復。');
  return `<ul>${h.map(x=>`<li>${x}</li>`).join('')}</ul>`;
}
const arrow=a=>a.join(' → ');
function scoreQ(level){const m=GEN[pick(LEVEL_TPL[level])]();return{m,ord:sim(m)};}
function orderQ(level){
  const {m,ord}=scoreQ(level),key=ord.join(',');
  const set=new Set([key]),ds=[];
  for(const v of shuffle(VARIANTS)){const o=sim(m,v).join(',');if(!set.has(o)){set.add(o);ds.push(o);}if(ds.length>=3)break;}
  let g=0;while(ds.length<3&&g++<200){const o=mutate(ord).join(',');if(!set.has(o)){set.add(o);ds.push(o);}}
  const options=shuffle([{v:key,ok:true},...ds.map(v=>({v,ok:false}))]).map(o=>({html:o.v.split(',').join(' <i class="arr">→</i> '),ok:o.ok}));
  return{title:'🎼 演奏順序題',prompt:'照著反復記號演奏，正確的小節順序是哪一個？',svg:scoreSvg(m),m,options,one:true,explain:`正確順序：<b>${arrow(ord)}</b>${hints(m)}`};
}
function countQ(level){
  const {m,ord}=scoreQ(level),c=ord.length,cands=new Set();
  VARIANTS.forEach(v=>cands.add(sim(m,v).length));[c-1,c+1,c+2,c-2,m.length].forEach(x=>cands.add(x));cands.delete(c);
  const wrong=shuffle([...cands].filter(x=>x>0)).slice(0,3);
  const options=shuffle([{html:`${c} 個小節`,ok:true},...wrong.map(w=>({html:`${w} 個小節`,ok:false}))]);
  return{title:'🔢 小節計算題',prompt:'照反復記號演奏，一共要演奏幾個小節？（重複的也要算進去）',svg:scoreSvg(m),m,options,explain:`演奏順序：${arrow(ord)}，一共 <b>${c}</b> 個小節。${hints(m)}`};
}
const SYMS=[
  {k:'repStart',lv:1,name:'反復開始記號 ‖:',mean:'從這裡開始的段落，等一下要再演奏一次',svg:()=>scoreSvg([{},{startRepeat:true},{}],{nums:false,end:false,mw:60})},
  {k:'repEnd',lv:1,name:'反復結束記號 :‖',mean:'回到 ‖:（沒有 ‖: 就回到開頭）再演奏一次',svg:()=>scoreSvg([{},{endRepeat:true}],{nums:false,end:false,mw:60})},
  {k:'final',lv:1,name:'終止線',mean:'樂曲在這裡結束',svg:()=>scoreSvg([{},{}],{nums:false,mw:60})},
  {k:'volta',lv:2,name:'第一反復、第二反復（1. 2.）',mean:'第一次演奏「1.」第一反復；反復回來時跳過「1.」，改演奏「2.」第二反復',svg:()=>scoreSvg([{startRepeat:true},{volta:1,endRepeat:true},{volta:2}],{nums:false,end:false,mw:60})},
  {k:'dc',lv:2,name:'D.C.（Da Capo）',mean:'回到樂曲最開頭，再演奏一次',svg:()=>scoreSvg([{},{dc:true}],{nums:false,end:false,mw:60})},
  {k:'fine',lv:2,name:'Fine',mean:'反復回來之後，演奏到這裡就結束',svg:()=>scoreSvg([{},{fine:true},{}],{nums:false,end:false,mw:60})},
  {k:'segno',lv:3,name:`記號 Segno ${inlSegno()}`,mean:'D.S. 要回去的地方',svg:()=>scoreSvg([{segno:true},{}],{nums:false,end:false,mw:60})},
  {k:'ds',lv:3,name:'D.S.（Dal Segno）',mean:`回到 ${inlSegno()} 記號的地方，再演奏一次`,svg:()=>scoreSvg([{},{ds:true}],{nums:false,end:false,mw:60})},
  {k:'toCoda',lv:3,name:'To Coda',mean:'反復回來之後，演奏到這裡要跳到 Coda 結尾段',svg:()=>scoreSvg([{},{toCoda:true}],{nums:false,end:false,mw:60})},
  {k:'coda',lv:3,name:`Coda 結尾段 ${inlCoda()}`,mean:'樂曲的結尾段落，從 To Coda 跳過來這裡',svg:()=>scoreSvg([{},{coda:true},{}],{nums:false,mw:60})}
];
const FAKE=['把聲音變得越來越大聲','休息一拍不演奏','演奏得越來越快','換另一種樂器演奏'];
function symbolQ(level){
  const pool=SYMS.filter(s=>s.lv<=level),t=pick(pool);
  if(Math.random()<.5){
    const others=shuffle(pool.filter(s=>s!==t)).slice(0,2).map(s=>s.mean);
    const fk=shuffle(FAKE);while(others.length<3)others.push(fk.pop());
    const options=shuffle([{html:t.mean,ok:true},...others.map(h=>({html:h,ok:false}))]);
    return{title:'🔍 認識記號題',prompt:'譜上出現的這個記號，是什麼意思？',svg:t.svg(),symk:t.k,options,explain:`這是「<b>${t.name}</b>」：${t.mean}。`};
  }
  let cand=SYMS.filter(s=>s!==t&&s.lv<=Math.max(level,2));
  if(t.k==='repStart'||t.k==='repEnd')cand=cand.filter(s=>s.k!=='volta');
  let others=shuffle(cand.filter(s=>s.lv<=level)).slice(0,3);
  if(others.length<3)others=others.concat(shuffle(cand.filter(s=>!others.includes(s))).slice(0,3-others.length));
  const options=shuffle([{html:t.svg(),ok:true,sym:t.k},...others.map(s=>({html:s.svg(),ok:false,sym:s.k}))]);
  return{title:'🔍 找找記號題',prompt:`下面哪一個是「${t.name}」？`,options,explain:`「<b>${t.name}</b>」：${t.mean}。`};
}
/* ---------- 主題：歌劇（魔笛） ---------- */
const OP_LV_TXT={1:'歌劇是什麼、演唱方式、序曲；《魔笛》的作曲家、角色、誰唱哪首歌',2:'＋詠嘆調與朗誦調、間奏、演唱聲部、故事經過',3:'＋演出經過順序、音樂手法、二重唱、速度、故事順序與結局'};
const OP_WORKS=[{k:'general',ic:'🎼',n:'歌劇',sub:'歌劇小知識'},{k:'magic',ic:'🪄',n:'魔笛',sub:'莫札特'},{k:'turandot',ic:'🐉',n:'杜蘭朵',sub:'浦契尼'}];
const OP_WLV={general:{1:'歌劇是什麼、四要素、演唱方式、管弦樂團伴奏、序曲',2:'＋四種音樂形式、詠嘆調與朗誦調、女高音的分類',3:'＋演出經過、各種女高音的代表角色、二重唱'},magic:{1:'《魔笛》的作曲家、角色、誰唱哪首歌、寶物',2:'＋演唱聲部、詠嘆調、角色個性、故事經過',3:'＋音樂手法、二重唱聲部、速度、故事順序與結局'},turandot:{1:'《杜蘭朵》的作曲家、角色名字、故事地點、〈茉莉花〉',2:'＋三道謎題的答案、三位大臣、王子出的謎題',3:'＋「Amore」的意思、角色的行動、故事順序與結局'}};
const opWorkName1=w=>w==='general'?'歌劇小知識':w==='turandot'?'歌劇《杜蘭朵》':'歌劇《魔笛》';
const opWorkName=w=>String(w||'general').includes(',')?`歌劇（${String(w).split(',').map(k=>k==='general'?'小知識':k==='turandot'?'杜蘭朵':'魔笛').join('＋')}）`:opWorkName1(w);
const opLv=(w,v)=>String(w||'general').split(',').map(k=>OP_WLV[k]?OP_WLV[k][v]:'').join(' ／ ');
const opToggle=(cur,k)=>{let a=String(cur||'general').split(',');if(a.includes(k)){if(a.length>1)a=a.filter(x=>x!==k);}else a.push(k);return OP_WORKS.map(w=>w.k).filter(x=>a.includes(x)).join(',');};
const TD_CHARS=[{n:'杜蘭朵',who:'美麗又冷漠的公主，要求婚的人猜三道謎題'},{n:'卡拉富',who:'流亡中國的韃靼（蒙古）王子，答對了三道謎題'},{n:'帖木兒',who:'卡拉富王子的父親'},{n:'柳兒',who:'侍女，堅守王子名字的秘密'},{n:'平、龐、彭',who:'三位大臣，曾勸王子不要應婚',c:'曾經勸王子不要應婚的大臣'}];
const TD_EVENTS=['卡拉富王子和父親帖木兒、侍女柳兒在北京城重逢','卡拉富被杜蘭朵公主的美貌吸引，決定應婚','卡拉富答對了公主的三道謎題','杜蘭朵不願認輸，卡拉富出謎題：天亮前猜出他的名字','公主派人找帖木兒和柳兒，柳兒堅守王子名字的秘密','天亮時，公主宣布王子的名字叫「愛」'];
const TD_Q=[
{lv:1,p:'歌劇《杜蘭朵》是哪一位作曲家的作品？',a:'浦契尼',d:['莫札特','貝多芬','巴赫'],e:'《杜蘭朵》是義大利作曲家<b>浦契尼</b>的歌劇；《魔笛》才是莫札特的作品。'},
{lv:1,p:'《杜蘭朵》劇中的公主叫什麼名字？',a:'杜蘭朵',d:['帕米娜','柳兒','夜后'],e:'公主叫<b>杜蘭朵</b>（Turandot），歌劇就是用她的名字命名。'},
{lv:1,p:'《杜蘭朵》裡，答對謎題的王子叫什麼名字？',a:'卡拉富',d:['塔米諾','帖木兒','帕帕基諾'],e:'王子叫<b>卡拉富</b>（Calaf）。塔米諾、帕帕基諾是《魔笛》的角色。'},
{lv:1,p:'《杜蘭朵》裡的侍女叫什麼名字？',a:'柳兒',d:['杜蘭朵','帕帕基娜','夜后'],e:'侍女叫<b>柳兒</b>（Liù）。'},
{lv:1,p:'《杜蘭朵》的故事發生在哪一座城市？',a:'北京',d:['羅馬','維也納','巴黎'],e:'故事發生在中國的<b>北京城</b>。'},
{lv:1,p:'想娶杜蘭朵公主的人，要猜對公主的幾個謎語？',a:'3 個',d:['1 個','5 個','10 個'],e:'要猜對公主的<b>三個謎語</b>。'},
{lv:1,p:'《杜蘭朵》裡出現了哪一首中國民謠的旋律？',a:'〈茉莉花〉',d:['〈小星星〉','〈望春風〉','〈生日快樂〉'],e:'浦契尼把中國民謠<b>〈茉莉花〉</b>的旋律放進歌劇裡。'},
{lv:2,p:'杜蘭朵公主三道謎題的答案是？',a:'希望、鮮血、杜蘭朵',d:['希望、勇氣、杜蘭朵','月亮、鮮血、杜蘭朵','希望、鮮血、北京'],e:'三道謎題的答案是<b>希望、鮮血、杜蘭朵</b>。'},
{lv:2,p:'《杜蘭朵》裡的三位大臣是誰？',a:'平、龐、彭',d:['柳兒、帖木兒、卡拉富','三名侍女','三位小天使'],e:'三位大臣是<b>平（Ping）、龐（Pang）、彭（Pong）</b>。'},
{lv:2,p:'帖木兒是卡拉富王子的什麼人？',a:'父親',d:['哥哥','老師','大臣'],e:'<b>帖木兒</b>（Timur）是卡拉富王子的<b>父親</b>。'},
{lv:2,p:'公主不願認輸，卡拉富王子出了什麼謎題給公主？',a:'天亮前猜出他的名字',d:['猜出他從哪裡來','猜出他幾歲','猜出他最喜歡的歌'],e:'王子說：只要公主在<b>天亮前</b>知道他的<b>名字</b>，他就不娶公主。'},
{lv:2,p:'在上課看的影片中，〈茉莉花〉的旋律出現了幾次？',a:'4 次',d:['1 次','2 次','6 次'],e:'影片中〈茉莉花〉旋律出現 <b>4 次</b>。'},
{lv:2,p:'卡拉富王子原本是哪裡的王子？',a:'韃靼（蒙古）',d:['波斯','義大利','埃及'],e:'卡拉富是流亡中國的<b>韃靼（蒙古）王子</b>。'},
{lv:3,p:'公主最後告訴大家，王子的名字叫「Amore」，意思是？',a:'愛',d:['希望','勇氣','太陽'],e:'「Amore」在<b>義大利文</b>裡是「<b>愛</b>」的意思。'},
{lv:3,p:'「Amore」是哪一種語言？',a:'義大利文',d:['英文','中文','德文'],e:'「Amore」是<b>義大利文</b>，意思是「愛」。浦契尼是義大利作曲家。'},
{lv:3,p:'柳兒堅守的秘密是什麼？',a:'王子的名字',d:['謎題的答案','公主的年紀','寶藏的位置'],e:'柳兒為了保護王子，<b>堅守王子名字的秘密</b>。'},
{lv:3,p:'卡拉富王子決定應婚時，哪些人反對？',a:'父親、柳兒和三位大臣',d:['只有杜蘭朵公主','北京城的百姓','沒有人反對'],e:'王子不顧<b>父親帖木兒、柳兒和三位大臣</b>的反對，決定應婚。'},
{lv:3,p:'天亮時公主還不知道王子的名字，後來是誰告訴公主的？',a:'王子自己',d:['柳兒','帖木兒','三位大臣'],e:'公主冰冷的心被融化，<b>王子自己</b>把真名告訴了公主。'},
{lv:3,p:'《杜蘭朵》的結局是？',a:'公主宣布下嫁王子',d:['王子回到家鄉','公主離開北京','王子當上大臣'],e:'公主沒有公布王子的真名，反而<b>宣布下嫁王子</b>，說王子的名字叫「愛」。'}];
function tdQ(level){
  const pick=a=>a[Math.floor(Math.random()*a.length)];
  const pool=TD_Q.filter(q=>q.lv<=level).concat(level>=2?[{sp:'char'},{sp:'char'}]:[{sp:'char'}],level>=3?[{sp:'order'},{sp:'order'}]:[]);
  const q=bagDraw('td'+level,pool,q=>q.sp||q.p);
  if(q.sp==='order'){
    const idx=shuffle([0,1,2,3,4,5]).slice(0,3).sort((a,b)=>a-b),mk=['①','②','③'];
    const shown=shuffle(idx.slice());
    const correct=idx.map(i=>mk[shown.indexOf(i)]).join(' → ');
    const perms=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]].map(p=>p.map(k=>mk[k]).join(' → '));
    const opts=shuffle([correct,...shuffle(perms.filter(x=>x!==correct)).slice(0,3)]);
    return{title:'🐉 故事順序題',prompt:`《杜蘭朵》的故事裡，下面三件事發生的先後順序是？<div class='opev'>${shown.map((i,k)=>`<div>${mk[k]} ${TD_EVENTS[i]}</div>`).join('')}</div>`,options:opts.map(h=>({html:h,ok:h===correct})),explain:`正確順序：${idx.map(i=>TD_EVENTS[i]).join(' → ')}。`};
  }
  if(q.sp==='char'){
    const c=pick(TD_CHARS.filter(x=>x.n!=='杜蘭朵')),others=shuffle(TD_CHARS.filter(x=>x!==c)).slice(0,3);
    return{title:'🐉 角色配對題',prompt:`《杜蘭朵》裡，哪一個角色是：<b>${c.c||c.who}</b>？`,options:shuffle([{html:c.n,ok:true},...others.map(o=>({html:o.n,ok:false}))]),explain:`<b>${c.n}</b>：${c.who}。`};
  }
  return{title:'🐉 歌劇《杜蘭朵》',prompt:q.p,one:q.a.length>6||q.d.some(x=>x.length>8),options:shuffle([{html:q.a,ok:true},...q.d.map(h=>({html:h,ok:false}))]),explain:q.e};
}
function showTdHelp(){
  modal({manual:true,title:'📖 歌劇小百科：《杜蘭朵》',html:`<div class='ophelp'><p>《杜蘭朵》（Turandot）是義大利作曲家<b>浦契尼</b>的歌劇，故事發生在中國的<b>北京城</b>。劇中用了中國民謠<b>〈茉莉花〉</b>的旋律（影片中出現 4 次）。</p>
    <h3>🎭 角色</h3><table class='rank'>${TD_CHARS.map(c=>`<tr><td><b>${c.n}</b></td><td>${c.who}</td></tr>`).join('')}</table>
    <h3>🧩 三道謎題的答案</h3><p><b>希望、鮮血、杜蘭朵</b></p>
    <h3>📜 故事經過</h3><ol>${TD_EVENTS.map(e=>`<li>${e}</li>`).join('')}</ol><p>「Amore」是義大利文的「愛」。</p></div>`,buttons:[{label:'關閉',v:1,cls:'primary'}]});
}

const opWorkSeg=(cur,id)=>`<div class='stip' style='margin:0 0 4px'>可以複選，選兩個以上就會混合出題</div><div class='opworks' id='${id}'>${OP_WORKS.map(w=>`<button class='opw${String(cur||'').split(',').includes(w.k)?' on':''}${w.lock?' locked':''}' data-w='${w.k}' ${w.lock?'disabled':''}><span>${w.ic}</span><b>${w.n}</b><small>${w.sub}</small></button>`).join('')}</div>`;
const OP_CHARS=[
  {n:'塔米諾',who:'王子，被巨蟒追趕而昏倒，後來愛上帕米娜',c:'王子，被巨蟒追趕而昏倒，後來發誓要救出公主'},
  {n:'帕米娜',who:'夜后的女兒，塔米諾要解救的公主'},
  {n:'夜后',who:'帕米娜的媽媽，唱〈復仇的火焰〉'},
  {n:'帕帕基諾',who:'詼諧逗趣的捕鳥人，塔米諾的同伴，唱〈快樂的捕鳥人〉'},
  {n:'帕帕基娜',who:'帕帕基諾的女性朋友，和他一起唱〈捕鳥人二重唱〉',c:'捕鳥人的女性朋友，和他一起唱二重唱'},
  {n:'薩拉斯妥',who:'要求塔米諾接受一連串試煉的人'},
  {n:'三名侍女',who:'夜后的侍女，救了昏倒的塔米諾',c:'夜后派來的人，救了昏倒的王子'}];
const OP_SONGS=[
  {n:'復仇的火焰',who:'夜后',v:'女高音',k:'詠嘆調',sp:'甚快板',f:'快速同音反覆且斷奏的高音群，表現夜后的角色特質和緊張的劇情氣氛'},
  {n:'快樂的捕鳥人',who:'帕帕基諾',v:'男中音',k:'詠嘆調',sp:'行板',f:'用八分音符、十六分音符搭配附點音符，讓樂曲輕快活潑'},
  {n:'捕鳥人二重唱',who:'帕帕基諾和帕帕基娜',v:'男中音和女高音',k:'二重唱',sp:'快板',f:'兩人很高興認識對方，不斷呼喚對方的名字'}];
const OP_Q=[
  {g:1,lv:1,p:'歌劇是以什麼為主體的綜合表演藝術？',a:'聲樂和器樂',d:['說話和朗讀','繪畫和雕刻','體操和舞蹈'],e:'歌劇是以<b>聲樂和器樂</b>為主體，結合戲劇、音樂、文學、舞蹈、舞臺布景、燈光、服裝、道具等的綜合表演藝術。'},
  {g:1,lv:1,p:'歌劇裡的演唱方式，可以分為哪三種？',a:'獨唱、重唱、合唱',d:['獨奏、協奏、交響','說話、朗讀、背誦','口哨、拍手、踏腳'],e:'歌劇的演唱方式可以分為<b>獨唱、重唱和合唱</b>。'},
  {g:1,lv:1,p:'歌劇演出時，通常由什麼現場伴奏？',a:'管弦樂團',d:['國樂團','播放錄音','只有一把吉他'],e:'歌劇由<b>管弦樂團</b>現場伴奏。'},
  {g:1,lv:1,p:'一齣歌劇演出時，通常最先出現的是什麼？',a:'序曲',d:['間奏','第一幕','詠嘆調'],e:'歌劇演出通常是：<b>序曲</b> → 第一幕 → 間奏 → 第二幕 → 間奏 → 第三幕。'},
  {g:1,lv:2,p:'歌劇的獨唱曲，可以分為哪兩種？',a:'詠嘆調和朗誦調',d:['二重唱和合唱','序曲和間奏','獨奏和協奏'],e:'歌劇的獨唱曲可以分為<b>詠嘆調</b>和<b>朗誦調</b>。'},
  {g:1,lv:2,p:'主要用來表達主角內心感情的獨唱曲是？',a:'詠嘆調',d:['朗誦調','序曲','間奏'],e:'<b>詠嘆調</b>主要用來表達主角內心的感情，有時比較抒情，有時比較激動、有戲劇性。'},
  {g:1,lv:2,p:'節奏和說話很接近、曲調起伏比較小的獨唱曲是？',a:'朗誦調',d:['詠嘆調','合唱','序曲'],e:'<b>朗誦調</b>的節奏和說話的方式很接近，曲調的起伏比較小。'},
  {g:1,lv:2,p:'歌劇裡，幕和幕之間演奏的音樂叫做什麼？',a:'間奏',d:['序曲','朗誦調','詠嘆調'],e:'演出經過：序曲 → 第一幕 → <b>間奏</b> → 第二幕 → <b>間奏</b> → 第三幕。'},
  {g:1,lv:2,p:'歌劇的每一幕，通常是由什麼組成的？',a:'聲樂加上管弦樂伴奏',d:['只有樂器演奏','只有演員說話','只有舞蹈表演'],e:'每一幕通常是<b>聲樂＋管弦樂伴奏</b>。'},
  {g:1,lv:3,p:'下面哪一個是歌劇演出的正確經過？',a:'序曲 → 第一幕 → 間奏 → 第二幕',d:['第一幕 → 序曲 → 第二幕 → 間奏','序曲 → 間奏 → 第一幕 → 第二幕','間奏 → 第一幕 → 序曲 → 第二幕'],e:'歌劇演出通常是：<b>序曲 → 第一幕 → 間奏 → 第二幕 → 間奏 → 第三幕</b>。'},
  {g:1,lv:3,p:'朗誦調在歌劇中主要用來做什麼？',a:'對話或說明劇情',d:['表達主角激動的內心感情','在歌劇開始前暖場','在換幕時讓觀眾休息'],e:'<b>朗誦調</b>是歌劇中用來<b>對話或說明劇情</b>的。'},
  {g:1,lv:3,p:'關於「詠嘆調」，哪一個說法正確？',a:'有時抒情，有時激動、比較有戲劇性',d:['節奏很像說話，起伏很小','一定要很多人一起唱','只有樂器演奏，沒有人唱'],e:'詠嘆調表達主角內心的感情，<b>有時比較抒情，有時比較激動、比較戲劇性</b>。'},
  {lv:1,p:'歌劇《魔笛》是哪一位音樂家創作的？',a:'莫札特',d:['貝多芬','巴赫','海頓'],e:'《魔笛》是<b>莫札特</b>創作的歌劇。'},
  {g:1,lv:1,p:'「歌劇」是什麼樣的表演？',a:'用歌唱表達人物的對話和情感，結合戲劇、舞蹈、服裝、舞臺',d:['只有樂器演奏，沒有人唱歌','只有說話，沒有音樂的戲劇','只有跳舞，沒有唱歌'],e:'歌劇是<b>用歌唱傳達劇中人物的對話與情感</b>，並結合戲劇、舞蹈、服裝、舞臺的表演形式。'},
  {lv:1,p:'〈復仇的火焰〉是《魔笛》裡哪一個角色唱的？',a:'夜后',d:['帕米娜','帕帕基諾','塔米諾'],e:'〈復仇的火焰〉是<b>夜后</b>唱的，把夜后的角色特質和緊張的劇情表現得淋漓盡致。'},
  {lv:1,p:'〈快樂的捕鳥人〉唱的是《魔笛》裡哪一個角色？',a:'帕帕基諾',d:['塔米諾','薩拉斯妥','夜后'],e:'〈快樂的捕鳥人〉唱的是捕鳥人<b>帕帕基諾</b>。'},
  {lv:1,p:'〈捕鳥人二重唱〉是哪兩個角色一起唱的？',a:'帕帕基諾和帕帕基娜',d:['塔米諾和帕米娜','夜后和帕米娜','塔米諾和帕帕基諾'],e:'〈捕鳥人二重唱〉是<b>帕帕基諾</b>和他的女性朋友<b>帕帕基娜</b>一起唱的。'},
  {lv:1,p:'《魔笛》裡的「帕帕基諾」是做什麼的？',a:'捕鳥人',d:['王子','夜后的侍女','神殿的祭司'],e:'帕帕基諾是<b>捕鳥人</b>，也是塔米諾的同伴。'},
  {lv:1,p:'《魔笛》裡的「塔米諾」是什麼身分？',a:'王子',d:['捕鳥人','國王','侍女'],e:'塔米諾是<b>王子</b>。'},
  {lv:1,p:'《魔笛》裡的「帕米娜」是誰的女兒？',a:'夜后',d:['薩拉斯妥','帕帕基諾','三名侍女'],e:'帕米娜是<b>夜后</b>的女兒。'},
  {lv:1,p:'侍女們送給<b>塔米諾</b>什麼寶物？',a:'一支魔笛',d:['一支銀鈴','一把寶劍','一頂王冠'],e:'塔米諾拿到<b>魔笛</b>，帕帕基諾拿到銀鈴，讓兩人遇到危險時可以保護自己。'},
  {lv:1,p:'侍女們送給<b>帕帕基諾</b>什麼寶物？',a:'一支銀鈴',d:['一支魔笛','一個鳥籠','一面鏡子'],e:'帕帕基諾拿到<b>銀鈴</b>，塔米諾拿到魔笛。'},
  {lv:2,p:'〈復仇的火焰〉是由哪一種聲部演唱的？',a:'女高音',d:['男中音','男高音','女低音'],e:'〈復仇的火焰〉由<b>女高音</b>演唱。'},
  {lv:2,p:'〈快樂的捕鳥人〉是由哪一種聲部演唱的？',a:'男中音',d:['女高音','男高音','女中音'],e:'〈快樂的捕鳥人〉由<b>男中音</b>演唱。'},
  {lv:2,p:'〈復仇的火焰〉和〈快樂的捕鳥人〉都是著名的哪一種歌曲？',a:'詠嘆調',d:['二重唱','序曲','合唱曲'],e:'這兩首都是著名的<b>詠嘆調</b>。'},
  {g:1,lv:2,p:'「詠嘆調」是什麼樣的歌曲？',a:'歌劇中抒發情感的歌曲，讓戲劇更有張力',d:['歌劇開始前，樂團演奏的曲子','全部演員一起合唱的歌','沒有歌詞、只有樂器的曲子'],e:'詠嘆調是<b>歌劇中抒發情感的歌曲</b>，讓戲劇更有張力。'},
  {lv:2,p:'捕鳥人帕帕基諾是什麼樣個性的角色？',a:'詼諧逗趣',d:['兇狠可怕','悲傷憂鬱','嚴肅冷酷'],e:'帕帕基諾是個<b>詼諧逗趣</b>的角色。'},
  {lv:2,p:'〈捕鳥人二重唱〉的歌詞大意是什麼？',a:'兩人很高興認識對方，不斷呼喚對方的名字',d:['夜后要女兒去報仇','塔米諾看了肖像愛上公主','捕鳥人抱怨抓不到鳥'],e:'歌詞描述帕帕基諾和帕帕基娜<b>很高興認識對方，不斷呼喚對方的名字</b>。'},
  {lv:2,p:'故事一開始，塔米諾王子被什麼追趕而昏倒？',a:'巨蟒',d:['獅子','老鷹','強盜'],e:'塔米諾王子被<b>巨蟒</b>追趕，體力不支昏倒了。'},
  {lv:2,p:'昏倒的塔米諾是被誰救起來的？',a:'夜后的三名侍女',d:['帕帕基諾','帕米娜','薩拉斯妥'],e:'是<b>夜后的三名侍女</b>解救了塔米諾。'},
  {lv:2,p:'三名侍女給塔米諾看了誰的肖像（畫像）？',a:'帕米娜',d:['夜后','帕帕基諾','薩拉斯妥'],e:'侍女們給塔米諾看夜后女兒<b>帕米娜</b>的肖像，塔米諾立刻愛上了她。'},
  {lv:2,p:'塔米諾發誓要從誰那裡把帕米娜救出來？',a:'薩拉斯妥',d:['夜后','帕帕基諾','三名侍女'],e:'塔米諾發誓要從<b>薩拉斯妥</b>那裡把帕米娜救出來。'},
  {lv:3,p:'〈復仇的火焰〉用什麼音樂手法，表現夜后的特質和緊張的氣氛？',a:'快速同音反覆且斷奏的高音群',d:['緩慢又溫柔的長音','低沉連貫的旋律','輕輕搖晃的搖籃曲節奏'],e:'〈復仇的火焰〉用<b>快速同音反覆且斷奏的高音群</b>，表現夜后的角色特質和緊張的劇情氣氛。'},
  {lv:3,p:'〈快樂的捕鳥人〉用了哪些音符，讓樂曲更輕快活潑？',a:'八分音符、十六分音符，搭配附點音符',d:['全音符和二分音符','只用四分音符','很多延長記號'],e:'〈快樂的捕鳥人〉用<b>八分音符和十六分音符，並搭配附點音符</b>，讓樂曲更輕快活潑。'},
  {g:1,lv:3,p:'歌劇常用「二重唱」，主要是為了什麼？',a:'凸顯兩個角色音色的對比，讓音樂更有戲劇性',d:['讓歌曲變得比較短','讓其中一個人可以休息','讓樂團不用演奏'],e:'二重唱可以<b>凸顯兩個角色音色的對比</b>，表現出更有戲劇性的音樂效果。'},
  {lv:3,p:'〈捕鳥人二重唱〉裡，帕帕基諾和帕帕基娜分別由什麼聲部演唱？',a:'帕帕基諾：男中音；帕帕基娜：女高音',d:['帕帕基諾：女高音；帕帕基娜：男中音','帕帕基諾：男高音；帕帕基娜：女低音','帕帕基諾：男低音；帕帕基娜：女中音'],e:'帕帕基諾由<b>男中音</b>、帕帕基娜由<b>女高音</b>演唱，兩種音色形成對比。'},
  {lv:3,p:'〈快樂的捕鳥人〉的速度是？',a:'行板',d:['甚快板','快板','慢板'],e:'〈快樂的捕鳥人〉是<b>行板</b>；〈復仇的火焰〉是甚快板；〈捕鳥人二重唱〉是快板。'},
  {lv:3,p:'〈復仇的火焰〉的速度是？',a:'甚快板',d:['行板','慢板','中板'],e:'〈復仇的火焰〉是<b>甚快板</b>，速度非常快。'},
  {lv:3,p:'薩拉斯妥要塔米諾接受一連串的試煉，是為了證明什麼？',a:'他的勇氣與毅力',d:['他很會吹笛子','他很有錢','他跑得很快'],e:'試煉是要證明塔米諾的<b>勇氣與毅力</b>，並且成為神殿的一員，才能贏得帕米娜的心。'},
  {lv:3,p:'塔米諾靠著什麼力量，和帕米娜一起通過考驗？',a:'魔笛的力量',d:['銀鈴的力量','肖像的力量','巨蟒的力量'],e:'塔米諾靠著<b>魔笛的力量</b>，和帕米娜一起通過了考驗。'},
  {lv:3,p:'故事最後，帕帕基諾為什麼也得到了理想的伴侶？',a:'因為他幫助了朋友',d:['因為他抓到最多鳥','因為他打敗了巨蟒','因為他是王子'],e:'帕帕基諾因為<b>對朋友的幫助</b>，也獲得了理想的伴侶。'},
  {lv:3,p:'《魔笛》的故事裡，塔米諾和帕帕基諾靠著什麼通過考驗、救出帕米娜公主？',a:'勇氣和智慧',d:['很多錢','打架的力氣','別人的幫忙作弊'],e:'塔米諾王子和捕鳥人帶著魔笛和銀鈴，以<b>勇氣、智慧</b>通過考驗，成功解救帕米娜公主。'}];
const OP_EVENTS=['塔米諾被巨蟒追趕而昏倒','三名侍女救了塔米諾，給他看帕米娜的肖像','塔米諾愛上帕米娜，發誓要救她','侍女送塔米諾魔笛、送帕帕基諾銀鈴','塔米諾接受薩拉斯妥的試煉','塔米諾和帕米娜一起通過考驗'];
OP_Q.push(
{g:1,lv:1,p:'歌劇的四要素是音樂、戲劇、文學和什麼？',a:'舞蹈',d:['美術','體育','數學'],e:'歌劇四要素：<b>音樂、戲劇、文學、舞蹈</b>。'},
{g:1,lv:1,p:'下面哪一個「不是」歌劇的四要素？',a:'體育',d:['音樂','文學','舞蹈'],e:'歌劇四要素是音樂、戲劇、文學、舞蹈。'},
{g:1,lv:2,p:'歌劇的四種音樂形式是序曲、宣敘調、重唱曲和什麼？',a:'詠唱調',d:['進行曲','交響曲','搖籃曲'],e:'歌劇的四種音樂形式：<b>序曲、宣敘調、重唱曲、詠唱調</b>。（宣敘調也叫朗誦調，詠唱調也叫詠嘆調）'},
{g:1,lv:2,p:'下面哪一個「不是」歌劇的四種音樂形式？',a:'進行曲',d:['序曲','宣敘調','重唱曲'],e:'歌劇的四種音樂形式：序曲、宣敘調、重唱曲、詠唱調。'},
{g:1,lv:2,p:'「宣敘調」又叫做什麼？',a:'朗誦調',d:['詠嘆調','序曲','間奏'],e:'<b>宣敘調</b>就是<b>朗誦調</b>，節奏接近說話，用來對話或說明劇情。'},
{g:1,lv:2,p:'女高音分成四種，下面哪一種「不是」？',a:'童聲女高音',d:['抒情女高音','花腔女高音','戲劇女高音'],e:'女高音的四種分類：<b>抒情、重抒情（莊嚴）、花腔、戲劇</b>女高音。'},
{g:1,lv:2,p:'「為情傷風、為愛感冒」，形容的是哪一種女高音？',a:'抒情女高音',d:['花腔女高音','戲劇女高音','重抒情女高音'],e:'<b>抒情女高音</b>：為情傷風、為愛感冒，代表人物有柳兒、咪咪、蝴蝶夫人。'},
{g:1,lv:2,p:'「技巧大於感情」，形容的是哪一種女高音？',a:'花腔女高音',d:['抒情女高音','戲劇女高音','重抒情女高音'],e:'<b>花腔女高音</b>：技巧大於感情，代表人物有夜后、茶花女。'},
{g:1,lv:3,p:'「音質厚重、歷經滄桑」，形容的是哪一種女高音？',a:'重抒情女高音（莊嚴女高音）',d:['抒情女高音','花腔女高音','戲劇女高音'],e:'<b>重抒情女高音</b>（莊嚴女高音）：音質厚重、歷經滄桑，代表人物是托絲卡。'},
{g:1,lv:3,p:'「音量、力度一夫當關、萬夫莫敵」，形容的是哪一種女高音？',a:'戲劇女高音',d:['抒情女高音','花腔女高音','重抒情女高音'],e:'<b>戲劇女高音</b>：音量、力度一夫當關、萬夫莫敵，代表人物是杜蘭朵公主。'},
{g:1,lv:3,p:'《魔笛》的「夜后」屬於哪一種女高音？',a:'花腔女高音',d:['抒情女高音','戲劇女高音','重抒情女高音'],e:'夜后是<b>花腔女高音</b>的代表人物（另一位是茶花女）。'},
{g:1,lv:3,p:'《杜蘭朵》的「杜蘭朵公主」屬於哪一種女高音？',a:'戲劇女高音',d:['抒情女高音','花腔女高音','重抒情女高音'],e:'杜蘭朵公主是<b>戲劇女高音</b>的代表人物。'},
{g:1,lv:3,p:'《杜蘭朵》的「柳兒」屬於哪一種女高音？',a:'抒情女高音',d:['花腔女高音','戲劇女高音','重抒情女高音'],e:'柳兒是<b>抒情女高音</b>（還有咪咪、蝴蝶夫人）。'},
{g:1,lv:3,p:'「托絲卡」屬於哪一種女高音？',a:'重抒情女高音（莊嚴女高音）',d:['抒情女高音','花腔女高音','戲劇女高音'],e:'托絲卡是<b>重抒情女高音</b>（莊嚴女高音）的代表人物。'});

const MW_WHO=[{k:'puccini',ic:'🎭',n:'浦契尼',sub:'義大利・歌劇作曲家'},{k:'rimsky',ic:'🌊',n:'李姆斯基-柯薩科夫',sub:'俄國・俄國五人組'},{k:'mozart',ic:'🎹',n:'莫札特',sub:'🔒 準備中',lock:true}];
const MW_LV={rimsky:{1:'國籍、生卒年、軍人世家、〈天方夜譚〉',2:'＋海軍生涯、俄國五人組、國民音樂',3:'＋國民音樂運動、音樂院院長、五人組成員'},puccini:{1:'國籍、生卒年、外號、代表歌劇',2:'＋看《阿依達》立志、成名作、童年學音樂',3:'＋創作原則、歌劇女高音角色、《杜蘭朵》怎麼完成'}};
const mwName=w=>(MW_WHO.find(x=>x.k===w)||MW_WHO[0]).n;
const mwSeg=(cur,id)=>`<div class='opworks' id='${id}'>${MW_WHO.map(w=>`<button class='opw${cur===w.k?' on':''}${w.lock?' locked':''}' data-w='${w.k}' ${w.lock?'disabled':''}><span>${w.ic}</span><b>${w.n}</b><small>${w.sub}</small></button>`).join('')}</div>`;
const MW_Q={rimsky:[
{lv:1,p:'李姆斯基-柯薩科夫是哪一個國家的音樂家？',a:'俄國',d:['義大利','德國','奧地利'],e:'李姆斯基-柯薩科夫 1844 年出生於<b>俄國</b>。'},
{lv:1,p:'李姆斯基-柯薩科夫是哪一年出生的？',a:'1844 年',d:['1858 年','1756 年','1685 年'],e:'李姆斯基-柯薩科夫生於 <b>1844 年</b>，卒於 1908 年。'},
{lv:1,p:'下面哪一首是李姆斯基-柯薩科夫的作品？',a:'〈天方夜譚〉',d:['《杜蘭朵》','《魔笛》','〈驚愕交響曲〉'],e:'<b>〈天方夜譚〉</b>是李姆斯基-柯薩科夫的經典作品。'},
{lv:1,p:'李姆斯基-柯薩科夫出生在什麼樣的家庭？',a:'軍人世家',d:['音樂世家','商人家庭','畫家世家'],e:'他出生於俄國的<b>軍人世家</b>，家族成員幾乎都是海軍的將領。'},
{lv:1,p:'李姆斯基-柯薩科夫 12 歲時進入了什麼學校？',a:'海軍學校',d:['音樂學校','美術學校','醫學院'],e:'他 12 歲進入<b>海軍學校</b>就讀。'},
{lv:1,p:'李姆斯基-柯薩科夫（1844～1908）活了幾歲？',a:'64 歲',d:['35 歲','50 歲','80 歲'],e:'1908 − 1844 ＝ <b>64</b>，享年 64 歲。'},
{lv:2,p:'李姆斯基-柯薩科夫在軍校時，發現自己喜歡的是什麼？',a:'海洋和音樂',d:['畫畫和寫字','打仗和騎馬','數學和科學'],e:'他體會到自己喜歡的是<b>海洋和音樂</b>。'},
{lv:2,p:'在六年的軍校生活中，李姆斯基-柯薩科夫閒暇時最愛做什麼？',a:'練琴和聽歌劇',d:['踢足球','畫畫','釣魚'],e:'<b>練琴和聽歌劇</b>是他閒暇時的最愛。'},
{lv:2,p:'〈天方夜譚〉的創作靈感，主要來自什麼？',a:'多變的海洋與異國風光',d:['北京城的宮廷','教堂的管風琴','森林裡的鳥叫聲'],e:'海軍生涯中<b>多變的海洋與異國風光</b>，是他豐富的靈感來源。'},
{lv:2,p:'李姆斯基-柯薩科夫和其他音樂家組成的團體叫什麼？',a:'俄國五人組',d:['維也納三傑','印象樂派','巴洛克樂團'],e:'他和鮑羅定、巴拉基雷夫、庫宜、穆梭斯基成立了<b>「俄國五人組」</b>。'},
{lv:2,p:'「俄國五人組」一共有幾位音樂家？',a:'5 位',d:['3 位','4 位','6 位'],e:'俄國五人組有 <b>5</b> 位：李姆斯基-柯薩科夫、鮑羅定、巴拉基雷夫、庫宜、穆梭斯基。'},
{lv:2,p:'在軍校期間，李姆斯基-柯薩科夫熱愛的是什麼音樂？',a:'本土歌劇和民謠',d:['義大利歌劇','爵士樂','流行歌曲'],e:'他熱愛<b>本土歌劇和民謠</b>，決定為發揚國民音樂而努力。'},
{lv:2,p:'李姆斯基-柯薩科夫的愛國心從戰場轉移到哪裡？',a:'音樂',d:['繪畫','政治','運動'],e:'他的愛國心從戰場轉移到<b>音樂</b>，決定為發揚<b>國民音樂</b>而努力。'},
{lv:3,p:'19 世紀的俄國音樂，主要受到什麼的影響？',a:'義大利歌劇及歐洲音樂',d:['中國民謠','美國爵士樂','日本雅樂'],e:'19 世紀俄國受<b>義大利歌劇及歐洲音樂</b>影響，所以有音樂家發起國民音樂運動。'},
{lv:3,p:'「國民音樂運動」想要做什麼？',a:'保留俄國民族音樂的風格',d:['學習義大利歌劇','只演奏鋼琴曲','禁止唱民謠'],e:'部分俄國音樂家認為應該<b>保留俄國民族音樂的風格</b>，發起了國民音樂運動。'},
{lv:3,p:'下面哪一位「不是」俄國五人組的成員？',a:'浦契尼',d:['鮑羅定','庫宜','穆梭斯基'],e:'俄國五人組：李姆斯基-柯薩科夫、鮑羅定、巴拉基雷夫、庫宜、穆梭斯基。<b>浦契尼</b>是義大利歌劇作曲家。'},
{lv:3,p:'李姆斯基-柯薩科夫在 1874 年擔任了什麼職位？',a:'聖彼得堡音樂院院長',d:['海軍將領','歌劇院演員','教堂管風琴師'],e:'1874 年他出任<b>聖彼得堡音樂院院長</b>。'},
{lv:3,p:'李姆斯基-柯薩科夫沒有接受正統的音樂教育，他是怎麼學好音樂的？',a:'靠自己努力研讀音樂理論',d:['請國王當老師','在海上聽鯨魚唱歌','完全不用學'],e:'他靠著自身的努力，<b>不斷研讀音樂理論</b>。'},
{lv:1,p:'〈天方夜譚〉是根據哪一個故事寫成的？',a:'《一千零一夜》',d:['《杜蘭朵》','《魔笛》','《西遊記》'],e:'李姆斯基-柯薩科夫根據波斯傳說<b>《一千零一夜》</b>，寫下交響組曲〈天方夜譚〉。'},
{lv:2,p:'〈天方夜譚〉是哪一種樂曲？',a:'交響組曲',d:['歌劇','鋼琴獨奏曲','進行曲'],e:'〈天方夜譚〉是一首<b>交響組曲</b>。'},
{lv:2,p:'李姆斯基-柯薩科夫曾經在哪裡服役三年？',a:'遠洋（海上）',d:['沙漠','高山','皇宮'],e:'他是海軍出身，曾<b>赴遠洋服役三年</b>，壯麗的大海和異國風情豐富了他的創作靈感。'},
{lv:3,p:'《一千零一夜》是哪裡的傳說？',a:'波斯',d:['中國','義大利','俄國'],e:'〈天方夜譚〉根據<b>波斯</b>傳說《一千零一夜》寫成。'},
{lv:3,p:'李姆斯基-柯薩科夫寫〈天方夜譚〉之前，去過阿拉伯世界嗎？',a:'沒有去過',d:['去過很多次','住在那裡','在那裡出生'],e:'他<b>未曾到過阿拉伯世界</b>，但樂曲中充滿古老東方的神祕色彩，以及他對海洋的熱愛。'},
{lv:3,p:'〈天方夜譚〉的音樂充滿了什麼？',a:'古老東方的神祕色彩和對海洋的熱愛',d:['俄國戰爭的聲音','義大利歌劇的詠嘆調','中國〈茉莉花〉的旋律'],e:'樂曲中充滿<b>古老東方的神祕色彩</b>，以及他<b>對海洋的熱愛</b>。'},
{lv:2,p:'李姆斯基-柯薩科夫一共寫了幾部歌劇？',a:'15 部',d:['1 部','5 部','50 部'],e:'他寫了 <b>15 部歌劇</b>，還有多部管弦樂、合唱曲、室內樂和鋼琴作品。'},
{lv:2,p:'李姆斯基-柯薩科夫是哪一個樂派中非常重要的音樂家？',a:'國民樂派',d:['印象樂派','巴洛克樂派','寫實主義'],e:'他是<b>國民樂派</b>中非常重要的音樂家。'},
{lv:3,p:'除了 15 部歌劇，下面哪一種作品李姆斯基-柯薩科夫「沒有」寫？',a:'爵士樂',d:['管弦樂','合唱曲','室內樂'],e:'他寫了歌劇、<b>多部管弦樂、合唱曲、室內樂、鋼琴作品</b>。'},
{lv:2,p:'下面哪一首是李姆斯基-柯薩科夫廣受好評的作品？',a:'〈安塔爾〉',d:['〈茉莉花〉','《波西米亞人》','《阿依達》'],e:'他的<b>〈第一號交響曲〉、〈薩德科〉、〈安塔爾〉</b>等作品都廣受好評。'},
{lv:3,p:'〈第一號交響曲〉、〈薩德科〉、〈安塔爾〉是哪一位音樂家的作品？',a:'李姆斯基-柯薩科夫',d:['浦契尼','莫札特','威爾第'],e:'這些都是<b>李姆斯基-柯薩科夫</b>廣受好評的作品。'},
{lv:3,p:'1871 年，李姆斯基-柯薩科夫和哪一位音樂家成為室友？',a:'穆梭斯基',d:['浦契尼','威爾第','莫札特'],e:'1871 年他和<b>穆梭斯基</b>（也是俄國五人組成員）成為室友。'},
{lv:3,p:'李姆斯基-柯薩科夫晚年致力於什麼，為俄國音樂發展做出很大貢獻？',a:'教學，培育學生',d:['航海探險','寫小說','畫畫'],e:'他致力於<b>教學</b>，培育了不少有名的學生。'}
],puccini:[
{lv:1,p:'浦契尼是哪一個國家的音樂家？',a:'義大利',d:['奧地利','德國','法國'],e:'浦契尼出生於<b>義大利</b>獨立小國盧卡的音樂世家。'},
{lv:1,p:'浦契尼最有名的是創作哪一種作品？',a:'歌劇',d:['交響曲','鋼琴曲','進行曲'],e:'浦契尼是<b>歌劇</b>作曲家，是義大利寫實主義歌劇的代表。'},
{lv:1,p:'下面哪一部是浦契尼的歌劇？',a:'《杜蘭朵》',d:['《魔笛》','《阿依達》','《驚愕交響曲》'],e:'《杜蘭朵》是浦契尼的歌劇；《魔笛》是莫札特、《阿依達》是威爾第的作品。'},
{lv:1,p:'浦契尼（1858～1924）活了幾歲？',a:'66 歲',d:['35 歲','50 歲','80 歲'],e:'1924 − 1858 ＝ <b>66</b>，浦契尼享年 66 歲。'},
{lv:1,p:'浦契尼是哪一年出生的？',a:'1858 年',d:['1756 年','1685 年','1900 年'],e:'浦契尼生於 <b>1858 年</b>，卒於 1924 年。'},
{lv:1,p:'浦契尼的外號是什麼？',a:'眼淚擠壓機',d:['交響曲之父','音樂之父','鋼琴詩人'],e:'浦契尼的歌劇常讓觀眾感動落淚，外號<b>「眼淚擠壓機」</b>。'},
{lv:1,p:'浦契尼的《杜蘭朵》以哪裡為故事背景？',a:'中國宮廷（北京城）',d:['埃及金字塔','日本長崎','法國巴黎'],e:'《杜蘭朵》以<b>中國宮廷</b>為背景，故事發生在北京城。'},
{lv:2,p:'浦契尼徒步走了 30 公里，去看了哪一部歌劇後，決定成為歌劇作曲家？',a:'《阿依達》',d:['《魔笛》','《杜蘭朵》','《卡門》'],e:'浦契尼看了<b>威爾第</b>的歌劇<b>《阿依達》</b>，受到極大震撼，決定成為歌劇作曲家。'},
{lv:2,p:'讓浦契尼決定成為歌劇作曲家的《阿依達》，是哪一位作曲家的作品？',a:'威爾第',d:['莫札特','浦契尼','巴赫'],e:'《阿依達》是<b>威爾第</b>的歌劇。'},
{lv:2,p:'為了看歌劇《阿依達》，浦契尼走了多遠的路？',a:'30 公里',d:['3 公里','100 公里','300 公里'],e:'浦契尼徒步走了 <b>30 公里</b>去看《阿依達》。'},
{lv:2,p:'哪一部歌劇讓浦契尼奠定了「歌劇大師」的地位？',a:'《波西米亞人》',d:['《杜蘭朵》','《魔笛》','《阿依達》'],e:'浦契尼的第四部歌劇<b>《波西米亞人》</b>奠定他歌劇大師的地位。'},
{lv:2,p:'《波西米亞人》是浦契尼的第幾部歌劇作品？',a:'第四部',d:['第一部','第二部','第十部'],e:'《波西米亞人》是浦契尼的<b>第四部</b>歌劇作品。'},
{lv:2,p:'浦契尼出生在什麼樣的家庭？',a:'音樂世家',d:['商人家庭','畫家世家','農夫家庭'],e:'浦契尼出生於義大利盧卡的<b>音樂世家</b>。'},
{lv:2,p:'浦契尼 10 歲時加入了什麼？',a:'教會唱詩班',d:['管樂團','歌劇團','馬戲團'],e:'浦契尼 10 歲加入<b>教會唱詩班</b>，音樂潛能逐漸發揮。'},
{lv:2,p:'浦契尼 16 歲時擔任什麼工作？',a:'教堂管風琴師',d:['樂團指揮','歌劇演員','音樂老師'],e:'浦契尼 16 歲擔任<b>教堂管風琴師</b>，還在外兼差彈鋼琴。'},
{lv:2,p:'下面哪一部「不是」浦契尼的歌劇？',a:'《魔笛》',d:['《波西米亞人》','《托絲卡》','《蝴蝶夫人》'],e:'《魔笛》是莫札特的歌劇。浦契尼知名的歌劇有《波西米亞人》《托絲卡》《蝴蝶夫人》《杜蘭朵》。'},
{lv:3,p:'浦契尼創作歌劇的兩大原則是？',a:'劇本要好、題材充滿人情味',d:['速度要快、音量要大','角色要多、舞臺要大','曲子要短、旋律要簡單'],e:'浦契尼創作的兩大原則：<b>劇本要好</b>、<b>題材充滿人情味</b>。'},
{lv:3,p:'下面哪一位「不是」浦契尼歌劇中的女高音角色？',a:'夜后',d:['咪咪','柳兒','托絲卡'],e:'咪咪、柳兒、托絲卡、杜蘭朵公主、蝴蝶夫人都是浦契尼歌劇中的女高音；<b>夜后</b>是莫札特《魔笛》的角色。'},
{lv:3,p:'浦契尼生前來不及完成的歌劇是？',a:'《杜蘭朵》',d:['《波西米亞人》','《托絲卡》','《蝴蝶夫人》'],e:'浦契尼晚年病重，來不及完成<b>《杜蘭朵》</b>。'},
{lv:3,p:'浦契尼過世後，誰根據他留下的草稿完成了《杜蘭朵》？',a:'阿爾法諾',d:['威爾第','莫札特','戈齊'],e:'由作曲家<b>阿爾法諾</b>（Franco Alfano）根據草稿完成全劇。'},
{lv:3,p:'《杜蘭朵》的劇本，是改編自哪一位劇作家的作品？',a:'卡洛・戈齊',d:['阿爾法諾','威爾第','莫札特'],e:'劇本改編自義大利劇作家<b>卡洛・戈齊</b>（Carlo Gozzi）的作品。'},
{lv:3,p:'浦契尼以寫實的手法創作，是義大利哪一種歌劇的代表？',a:'寫實主義歌劇',d:['巴洛克歌劇','印象樂派','古典樂派'],e:'浦契尼是義大利<b>寫實主義</b>歌劇的代表。'},
{lv:3,p:'為了紀念浦契尼，他的出生地每年 7 到 8 月會舉行什麼活動？',a:'浦契尼音樂節',d:['茉莉花音樂會','歌劇選秀','鋼琴比賽'],e:'每年 7～8 月在他的出生地舉行<b>浦契尼音樂節</b>。'},
{lv:3,p:'浦契尼出生在義大利的哪一個獨立小國？',a:'盧卡',d:['羅馬','威尼斯','維也納'],e:'浦契尼出生於義大利獨立小國<b>盧卡</b>。'}
]};
function mwQ(level){
  const pick=a=>a[Math.floor(Math.random()*a.length)];
  const w=(S&&S.musWho)||'puccini',bank=MW_Q[w]||MW_Q.puccini;
  const pool=bank.filter(q=>q.lv<=level),cur=pool.filter(q=>q.lv===level);
  const q=Math.random()<.6&&cur.length?pick(cur):pick(pool);
  return{title:`🎼 音樂家・${mwName(w)}`,prompt:q.p,one:q.a.length>6||q.d.some(x=>x.length>8),options:shuffle([{html:q.a,ok:true},...q.d.map(h=>({html:h,ok:false}))]),explain:q.e};
}
function showMwHelp(){if(S&&S.musWho==='rimsky')return modal({manual:true,title:'📖 音樂家小百科：李姆斯基-柯薩科夫',html:`<div class='ophelp'><p><b>李姆斯基-柯薩科夫</b>（1844～1908），<b>俄國</b>音樂家，享年 64 歲，「<b>俄國五人組</b>」的成員，代表作〈<b>天方夜譚</b>〉。</p>
  <h3>📜 生平</h3><ol><li>出生於俄國的<b>軍人世家</b>，家族成員幾乎都是海軍將領。</li><li>12 歲進入<b>海軍學校</b>，發現自己喜歡的是海洋和音樂；練琴和聽歌劇是閒暇時的最愛。</li><li>熱愛本土歌劇和民謠，愛國心從戰場轉移到音樂，決定發揚<b>國民音樂</b>。</li><li>海軍生涯中多變的海洋與異國風光，讓他根據波斯傳說《一千零一夜》，寫下交響組曲〈<b>天方夜譚</b>〉（他其實沒去過阿拉伯世界）。</li><li>和鮑羅定、巴拉基雷夫、庫宜、穆梭斯基成立「<b>俄國五人組</b>」，保留俄國傳統音樂。</li><li>沒有受過正統音樂教育，靠自己研讀音樂理論，1874 年擔任<b>聖彼得堡音樂院院長</b>。</li><li>致力於教學，培育了不少有名的學生。</li></ol><p>作品：<b>15 部歌劇</b>，還有多部管弦樂、合唱曲、室內樂、鋼琴作品，是<b>國民樂派</b>中非常重要的音樂家。〈第一號交響曲〉、〈薩德科〉、〈安塔爾〉等作品都廣受好評。1871 年他和穆梭斯基成為室友。</p></div>`,buttons:[{label:'關閉',v:1,cls:'primary'}]});
  modal({manual:true,title:'📖 音樂家小百科：浦契尼',html:`<div class='ophelp'><p><b>浦契尼</b>（Puccini，1858～1924），<b>義大利</b>歌劇作曲家，享年 66 歲，外號「<b>眼淚擠壓機</b>」，是義大利寫實主義歌劇的代表。</p>
  <h3>📜 重要事件</h3><ol><li>出生於義大利獨立小國<b>盧卡</b>的音樂世家。</li><li>10 歲加入教會唱詩班；16 歲擔任教堂管風琴師。</li><li>徒步走 30 公里，觀賞<b>威爾第</b>的歌劇《阿依達》後，決定成為歌劇作曲家。</li><li>第四部歌劇《<b>波西米亞人</b>》奠定歌劇大師的地位。</li><li>晚年創作《杜蘭朵》，來不及完成就過世，由<b>阿爾法諾</b>根據草稿完成。</li></ol>
  <h3>✍️ 創作的兩大原則</h3><p>1. 劇本要好　2. 題材充滿人情味</p>
  <h3>🎭 知名歌劇</h3><p>《波西米亞人》《托絲卡》《蝴蝶夫人》《杜蘭朵》</p>
  <h3>🎤 歌劇中的女高音</h3><p>咪咪、柳兒、托絲卡、杜蘭朵公主、蝴蝶夫人</p></div>`,buttons:[{label:'關閉',v:1,cls:'primary'}]});
}


/* ---------- 不重複抽題：一輪抽完才會再出現 ---------- */
const QBAG={},QRECENT=[];
function bagDraw(key,items,keyOf){
  let b=QBAG[key];
  if(!b||b.n!==items.length||!b.q.length){const old=b&&b.last;b={n:items.length,q:shuffle(items.map((_,i)=>i)),last:old};
    if(b.q.length>1&&b.q[b.q.length-1]===old)b.q.unshift(b.q.pop());QBAG[key]=b;}
  for(let t=0;t<b.q.length;t++){const i=b.q[b.q.length-1-t],k=keyOf?keyOf(items[i]):i;
    if(t===b.q.length-1||!QRECENT.includes(k)){b.q.splice(b.q.length-1-t,1);b.last=i;if(keyOf){QRECENT.push(k);if(QRECENT.length>12)QRECENT.shift();}return items[i];}}
}
const stdQ=(title,q)=>({title,prompt:q.p,one:q.a.length>6||q.d.some(x=>x.length>8),options:shuffle([{html:q.a,ok:true},...q.d.map(h=>({html:h,ok:false}))]),explain:q.e});
/* 《魔笛》由角色、歌曲資料自動變化的題目 */
function mfGenQ(level){
  const out=[],S3=OP_SONGS,C=OP_CHARS,o3=(a,all)=>shuffle(all.filter(x=>x!==a)).slice(0,3);
  const solo=S3.filter(x=>x.k==='詠嘆調');
  S3.forEach(x=>{
    out.push({lv:1,p:`〈${x.n}〉是《魔笛》裡誰唱的？`,a:x.who,d:o3(x.who,['夜后','帕帕基諾','帕帕基諾和帕帕基娜','塔米諾','帕米娜','塔米諾和帕米娜']).slice(0,3),e:`〈${x.n}〉是<b>${x.who}</b>唱的。`});
    if(!x.n.includes(x.k))out.push({lv:2,p:`〈${x.n}〉是什麼形式的歌曲？`,a:x.k,d:o3(x.k,['詠嘆調','二重唱','朗誦調','序曲','合唱曲']),e:`〈${x.n}〉是<b>${x.k}</b>。`});
    out.push({lv:2,p:`〈${x.n}〉是由哪一種聲部演唱的？`,a:x.v,d:o3(x.v,['女高音','男中音','男中音和女高音','男高音','女低音','男高音和女中音']),e:`〈${x.n}〉由<b>${x.v}</b>演唱。`});
    out.push({lv:3,p:`〈${x.n}〉的速度是？`,a:x.sp,d:o3(x.sp,['甚快板','行板','快板','慢板','中板']),e:`〈${x.n}〉是<b>${x.sp}</b>。（〈復仇的火焰〉甚快板、〈快樂的捕鳥人〉行板、〈捕鳥人二重唱〉快板）`});
    out.push({lv:3,p:`下面哪一首歌曲的特色是：「${x.f}」？`,a:`〈${x.n}〉`,d:S3.filter(y=>y!==x).map(y=>`〈${y.n}〉`).concat(['〈茉莉花〉']),e:`<b>〈${x.n}〉</b>：${x.f}。`});
  });
  solo.forEach(x=>out.push({lv:1,p:`<b>${x.who}</b>在《魔笛》裡唱的是哪一首歌？`,a:`〈${x.n}〉`,d:S3.filter(y=>y!==x).map(y=>`〈${y.n}〉`).concat(['〈茉莉花〉']),e:`${x.who}唱的是<b>〈${x.n}〉</b>。`}));
  out.push({lv:2,p:'下面哪一首是由<b>男中音</b>獨唱的詠嘆調？',a:'〈快樂的捕鳥人〉',d:['〈復仇的火焰〉','〈捕鳥人二重唱〉','〈茉莉花〉'],e:'<b>〈快樂的捕鳥人〉</b>由男中音演唱。'});
  out.push({lv:2,p:'下面哪一首是由<b>女高音</b>獨唱的詠嘆調？',a:'〈復仇的火焰〉',d:['〈快樂的捕鳥人〉','〈捕鳥人二重唱〉','〈茉莉花〉'],e:'<b>〈復仇的火焰〉</b>由女高音演唱。'});
  out.push({lv:3,p:'《魔笛》的三首歌中，哪一首速度最快？',a:'〈復仇的火焰〉',d:['〈快樂的捕鳥人〉','〈捕鳥人二重唱〉','三首一樣快'],e:'〈復仇的火焰〉是<b>甚快板</b>，最快；〈捕鳥人二重唱〉快板；〈快樂的捕鳥人〉行板。'});
  out.push({lv:3,p:'《魔笛》的三首歌中，哪一首速度最慢？',a:'〈快樂的捕鳥人〉',d:['〈復仇的火焰〉','〈捕鳥人二重唱〉','三首一樣快'],e:'〈快樂的捕鳥人〉是<b>行板</b>，最慢。'});
  C.forEach(c=>out.push({lv:2,p:`《魔笛》裡的「${c.n}」是什麼樣的角色？`,a:c.c||c.who,d:o3(c,C).map(x=>x.c||x.who),e:`<b>${c.n}</b>：${c.who}。`}));
  out.push(
    {lv:1,p:'《魔笛》裡，誰是夜后的女兒？',a:'帕米娜',d:['帕帕基娜','三名侍女','杜蘭朵'],e:'夜后的女兒是<b>帕米娜</b>。'},
    {lv:1,p:'《魔笛》裡，誰是捕鳥人？',a:'帕帕基諾',d:['塔米諾','薩拉斯妥','帕帕基娜'],e:'捕鳥人是<b>帕帕基諾</b>。'},
    {lv:1,p:'《魔笛》裡，誰是王子？',a:'塔米諾',d:['帕帕基諾','薩拉斯妥','帕米娜'],e:'王子是<b>塔米諾</b>。'},
    {lv:1,p:'「魔笛」這個寶物送給了誰？',a:'塔米諾',d:['帕帕基諾','帕米娜','夜后'],e:'侍女們把<b>魔笛</b>送給<b>塔米諾</b>，銀鈴送給帕帕基諾。'},
    {lv:1,p:'「銀鈴」這個寶物送給了誰？',a:'帕帕基諾',d:['塔米諾','帕米娜','薩拉斯妥'],e:'侍女們把<b>銀鈴</b>送給<b>帕帕基諾</b>，魔笛送給塔米諾。'},
    {lv:1,p:'侍女們為什麼送魔笛和銀鈴給塔米諾和帕帕基諾？',a:'讓他們遇到危險時可以保護自己',d:['當作生日禮物','拿去賣錢','用來抓鳥'],e:'魔笛和銀鈴讓兩人<b>遇到危險時可以保護自己</b>。'},
    {lv:2,p:'塔米諾看了帕米娜的肖像之後，發生了什麼事？',a:'愛上了她，發誓要救她',d:['害怕得逃走','把肖像丟掉','去找夜后報仇'],e:'塔米諾看了肖像就<b>愛上帕米娜，發誓要從薩拉斯妥那裡救出她</b>。'},
    {lv:2,p:'是誰要塔米諾接受一連串的試煉？',a:'薩拉斯妥',d:['夜后','帕帕基諾','三名侍女'],e:'<b>薩拉斯妥</b>要塔米諾接受試煉。'});
  OP_EVENTS.forEach((ev,i)=>{if(i<OP_EVENTS.length-1)out.push({lv:3,p:`《魔笛》的故事裡，「${ev}」之後，接著發生什麼事？`,a:OP_EVENTS[i+1],d:shuffle(OP_EVENTS.filter((_,j)=>j!==i&&j!==i+1)).slice(0,3),e:`接著是：<b>${OP_EVENTS[i+1]}</b>。`});});
  return out.filter(q=>q.lv<=level&&q.d.length>=3).map(q=>({...q,d:q.d.slice(0,3)}));
}
function opQ(level){
  const pick=a=>a[Math.floor(Math.random()*a.length)];
  if(S&&S.opWork&&String(S.opWork).includes(',')){const ks=String(S.opWork).split(','),o=S.opWork;S.opWork=ks[Math.floor(Math.random()*ks.length)];try{return opQ(level);}finally{S.opWork=o;}}
  const W=(S&&S.opWork)||'magic';
  if(W==='turandot')return tdQ(level);
  if(W==='general'){const pool=OP_Q.filter(q=>q.g&&q.lv<=level);return stdQ('🎭 歌劇小知識',bagDraw('opg'+level,pool,q=>q.p));}
  const pool=OP_Q.filter(q=>!q.g&&q.lv<=level).concat(mfGenQ(level),[{sp:'char'},{sp:'char'}],level>=3?[{sp:'order'},{sp:'order'},{sp:'order'}]:[]);
  const q=bagDraw('opm'+level,pool,q=>q.sp||q.p);
  if(q.sp==='order'){
    const idx=shuffle([0,1,2,3,4,5]).slice(0,3).sort((a,b)=>a-b),mk=['①','②','③'];
    const shown=shuffle(idx.slice());
    const correct=idx.map(i=>mk[shown.indexOf(i)]).join(' → ');
    const perms=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]].map(p=>p.map(k=>mk[k]).join(' → '));
    const opts=shuffle([correct,...shuffle(perms.filter(x=>x!==correct)).slice(0,3)]);
    return{title:'🎭 故事順序題',prompt:`《魔笛》的故事裡，下面三件事發生的先後順序是？<div class='opev'>${shown.map((i,k)=>`<div>${mk[k]} ${OP_EVENTS[i]}</div>`).join('')}</div>`,options:opts.map(h=>({html:h,ok:h===correct})),explain:`正確順序：${idx.map(i=>OP_EVENTS[i]).join(' → ')}。`};
  }
  if(q.sp==='char'){
    const c=pick(OP_CHARS),others=shuffle(OP_CHARS.filter(x=>x!==c)).slice(0,3);
    return{title:'🎭 角色配對題',prompt:`《魔笛》裡，哪一個角色是：<b>${c.c||c.who}</b>？`,options:shuffle([{html:c.n,ok:true},...others.map(o=>({html:o.n,ok:false}))]),explain:`<b>${c.n}</b>：${c.who}。`};
  }
  return{...stdQ('🎭 歌劇《魔笛》',q),options:shuffle([{html:q.a,ok:true},...q.d.map(h=>({html:h,ok:false}))])};
}
function showOperaHelp(){if(S&&S.opWork&&String(S.opWork).includes(',')){const ks=String(S.opWork).split(',');return modal({manual:true,title:'📖 要看哪一個內容的說明？',html:'',buttons:ks.map(k=>({label:opWorkName1(k),v:k,cls:'primary'})).concat([{label:'關閉',v:0}])}).then(v=>{if(!v)return;const o=S.opWork;S.opWork=v;try{showOperaHelp();}finally{S.opWork=o;}});}
  if(S&&S.opWork==='turandot')return showTdHelp();
  modal({manual:true,title:'📖 歌劇小百科：《魔笛》',html:`<div class='ophelp'><p><b>歌劇</b>：用歌唱傳達劇中人物的對話與情感，並結合戲劇、舞蹈、服裝、舞臺的表演形式。《魔笛》是<b>莫札特</b>創作的歌劇。</p><p><b>詠嘆調</b>：歌劇中抒發情感的歌曲，讓戲劇更有張力。<b>二重唱</b>：兩個角色一起唱，凸顯音色的對比，更有戲劇性。</p>
    <h3>🎼 歌劇小知識</h3><ul><li>歌劇四要素：<b>音樂、戲劇、文學、舞蹈</b>。</li><li>四種音樂形式：<b>序曲、宣敘調（朗誦調）、重唱曲、詠唱調（詠嘆調）</b>。</li><li>女高音四種分類：<b>抒情</b>（為情傷風、為愛感冒：柳兒、咪咪、蝴蝶夫人）、<b>重抒情／莊嚴</b>（音質厚重、歷經滄桑：托絲卡）、<b>花腔</b>（技巧大於感情：夜后、茶花女）、<b>戲劇</b>（音量力度一夫當關：杜蘭朵公主）。</li><li>演唱方式：<b>獨唱、重唱、合唱</b>，由<b>管弦樂團</b>現場伴奏。</li><li>獨唱曲分兩種：<b>詠嘆調</b>表達主角內心的感情（有時抒情，有時激動、有戲劇性）；<b>朗誦調</b>節奏接近說話、曲調起伏小，用來對話或說明劇情。</li><li>演出經過：<b>序曲 → 第一幕 → 間奏 → 第二幕 → 間奏 → 第三幕</b>（每一幕是聲樂＋管弦樂伴奏）。</li></ul><h3>🎵 曲目</h3><table class='rank'><tr><th>曲名</th><th>角色</th><th>聲部</th><th>速度</th><th>特色</th></tr>${OP_SONGS.map(s=>`<tr><td><b>〈${s.n}〉</b><br><small>${s.k}</small></td><td>${s.who}</td><td>${s.v}</td><td>${s.sp}</td><td>${s.f}</td></tr>`).join('')}</table>
    <h3>🎭 角色</h3><table class='rank'>${OP_CHARS.map(c=>`<tr><td><b>${c.n}</b></td><td>${c.who}</td></tr>`).join('')}</table>
    <h3>📜 故事經過</h3><ol>${OP_EVENTS.map(e=>`<li>${e}</li>`).join('')}<li>塔米諾王子和捕鳥人以勇氣、智慧通過考驗，成功解救帕米娜公主；帕帕基諾也因為幫助朋友，得到理想的伴侶</li></ol></div>`,buttons:[{label:'關閉',v:1,cls:'primary'}]});
}

/* ---------- 主題：6/8 拍 ---------- */
const TS68="<span class='ts68'><i>6</i><i>8</i></span>";
const ts68=h=>typeof h==='string'?h.replace(/6\/8/g,TS68):h;
const unTs68=h=>String(h||'').replace(/<span class='ts68'><i>6<\/i><i>8<\/i><\/span>/g,'68').replace(/6\/8/g,'68');
const R68_V={s:.5,ss:1,e:1,ee:2,eee:3,q:2,qd:3,h:4,hd:6};
const R68_NAME={eee:'三個八分音符',ee:'兩個八分音符',e:'八分音符',q:'四分音符',qd:'附點四分音符',h:'二分音符',hd:'附點二分音符',s:'十六分音符',ss:'兩個十六分音符'};
const R68_LV_TXT={1:'拍號的意思、複拍子、哪些音符是一大拍、6/8 拍小知識',2:'＋算幾大拍、找出完整的小節、還差幾小拍',3:'＋補上缺少的音符、和 3/4 拍比較'};
const r68Sum=u=>u.reduce((a,x)=>a+R68_V[x],0);
const r68Beat=v=>v===.5?'半拍':`${v} 拍`;
function r68Svg(units,o={}){
  const ts=o.ts!==false,bar=o.bar!==false,W={e:30,s:22,q:34,qd:42,h:48,hd:64},Y=46,TOP=14;
  let x=ts?40:12,body='';
  const head=(cx,open)=>`<ellipse cx='${cx}' cy='${Y}' rx='7.5' ry='5.5' transform='rotate(-20 ${cx} ${Y})' fill='${open?'none':'#222'}' stroke='#222' stroke-width='2.2'/>`;
  const stem=cx=>`<line x1='${cx+6.5}' y1='${Y-2}' x2='${cx+6.5}' y2='${TOP}' stroke='#222' stroke-width='2.2'/>`;
  const dot=cx=>`<circle cx='${cx+15}' cy='${Y-1}' r='2.8' fill='#222'/>`;
  const flag=(cx,n)=>`<path d='${BRV[n>1?'f16':'f8']}' transform='translate(${cx+5.4},${TOP}) scale(.04,-.04)' fill='#222'/>`;
  const group=(n,dbl)=>{const xs=[];for(let i=0;i<n;i++){xs.push(x+10);x+=dbl?22:26;}x+=10;
    let g=xs.map(cx=>head(cx,false)+stem(cx)).join('');
    g+=`<rect x='${xs[0]+5.4}' y='${TOP}' width='${xs[n-1]-xs[0]+2.2}' height='5' fill='#222'/>`;
    if(dbl)g+=`<rect x='${xs[0]+5.4}' y='${TOP+8}' width='${xs[n-1]-xs[0]+2.2}' height='5' fill='#222'/>`;return g;};
  units.forEach(u=>{
    if(u==='ee')body+=group(2);else if(u==='eee')body+=group(3);else if(u==='ss')body+=group(2,true);
    else{const cx=x+10,open=u==='h'||u==='hd';body+=head(cx,open);if(u!=='w')body+=stem(cx);if(u==='e')body+=flag(cx,1);if(u==='s')body+=flag(cx,2);if(u==='qd'||u==='hd')body+=dot(cx);x+=W[u]||34;}
  });
  const w=x+(bar?14:6);
  const tsv=ts?`<text x='16' y='32' font-size='24' font-weight='900' font-family='serif' text-anchor='middle'>6</text><text x='16' y='56' font-size='24' font-weight='900' font-family='serif' text-anchor='middle'>8</text>`:'';
  const lines=`<line x1='4' y1='${Y}' x2='${w-4}' y2='${Y}' stroke='#888' stroke-width='1.5'/>`+(bar?`<line x1='${w-6}' y1='14' x2='${w-6}' y2='60' stroke='#222' stroke-width='2.5'/>`:'');
  return `<svg class='score r68${o.mini?' scmini':''}' viewBox='0 0 ${w} 66' width='${w*(o.mini?1.3:2)}' xmlns='http://www.w3.org/2000/svg'>${lines}${tsv}${body}</svg>`;
}
const R68_HALF=[['qd'],['q','e'],['e','q'],['eee'],['ss','ee'],['ee','e']];
function r68Measure(total){
  // 先做出 6 拍，再增減成想要的總拍數
  let u=Math.random()<.15?['hd']:Math.random()<.15?['h','ee']:[...R68_HALF[Math.floor(Math.random()*R68_HALF.length)],...R68_HALF[Math.floor(Math.random()*R68_HALF.length)]];
  let guard=0;
  while(r68Sum(u)!==total&&guard++<30){
    const d=total-r68Sum(u);
    if(d<0){const i=u.findIndex(x=>R68_V[x]<=-d);if(i>=0)u.splice(i,1);else{const j=u.findIndex(x=>R68_V[x]>1);if(j<0)break;u[j]=R68_V[u[j]]===2?'e':R68_V[u[j]]===3?'q':'qd';}}
    else u.push(d>=3?'qd':d>=2?'q':'e');
  }
  return u;
}
function r68Q(level){const q=r68Q0(level);q.title=ts68(q.title);q.prompt=ts68(q.prompt);q.explain=ts68(q.explain);q.options.forEach(o=>o.html=ts68(o.html));return q;}
function r68Q0(level){
  // 6/8 拍：每小節 2 大拍，附點四分音符為一大拍；八分音符是一小拍（一大拍＝三小拍）。內部長度以「八分音符」為單位。
  const pick=a=>a[Math.floor(Math.random()*a.length)];
  const types=level===1?[['mean',.25],['comp',.2],['val',.3],['fact',.25]]:level===2?[['comp',.12],['val',.18],['count',.25],['full',.22],['need',.23]]:[['comp',.1],['count',.15],['full',.18],['fill',.27],['cmp',.12],['need',.18]];
  let r=Math.random(),acc=0,ty=types[0][0];for(const [t,p] of types){acc+=p;if(r<acc){ty=t;break;}}
  const txtOpts=a=>shuffle(a.map(([h,ok])=>({html:h,ok:!!ok})));
  const KEY='<b>6/8 拍</b>：每小節有 <b>2 大拍</b>，<b>附點四分音符</b>是一大拍，<b>八分音符</b>是一小拍（一大拍＝3 小拍）。';
  const grp=n=>{const u=[];for(let k=0;k<n;k++)u.push(...R68_HALF[Math.floor(Math.random()*R68_HALF.length)]);return u;};
  const beatTxt=u=>{const g=[];let cur=[],t=0;u.forEach(x=>{cur.push(R68_NAME[x]);t+=R68_V[x];if(t%3===0){g.push(cur.join('＋'));cur=[];}});if(cur.length)g.push(cur.join('＋'));return g.map(x=>`（${x}）`).join(' ');};
  if(ty==='mean'){
    const f=pick([
      {p:'6/8 拍每小節有幾大拍？',o:[['2 大拍',1],['6 大拍',0],['8 大拍',0],['3 大拍',0]]},
      {p:'6/8 拍以哪一種音符為一大拍？',o:[['附點四分音符',1],['八分音符',0],['四分音符',0],['附點二分音符',0]]},
      {p:'在 6/8 拍中，<b>八分音符</b>是什麼？',o:[['一小拍',1],['一大拍',0],['兩大拍',0],['半拍',0]]},
      {p:'6/8 拍上面的數字「<b>6</b>」代表什麼？',o:[['每小節有 6 小拍',1],['每小節有 6 大拍',0],['以六分音符為一拍',0],['每小節有 8 拍',0]]},
      {p:'6/8 拍下面的數字「<b>8</b>」代表什麼？',o:[['以八分音符為一小拍',1],['每小節有 8 拍',0],['以四分音符為一拍',0],['每小節有 8 個小節',0]]}]);
    return{title:'🎼 拍號的意思',prompt:f.p,one:true,options:txtOpts(f.o),explain:KEY+'6/8 表示每小節有 6 小拍（八分音符），每 3 小拍合成一大拍（附點四分音符），所以一小節是 2 大拍。'};
  }
  if(ty==='comp'){
    const f=pick([
      {p:'什麼是「<b>複拍子</b>」？',o:[['一大拍再平均細分成 3 小拍',1],['一大拍再平均細分成 2 小拍',0],['每小節有兩個拍號',0],['每一拍都重複唱兩次',0]]},
      {p:'在<b>複拍子</b>中，一大拍會平均細分成幾小拍？',o:[['3 小拍',1],['2 小拍',0],['4 小拍',0],['6 小拍',0]]},
      {p:'6/8 拍是哪一種拍子？',o:[['複拍子（一大拍細分成 3 小拍）',1],['單拍子（一拍細分成 2 小拍）',0],['每小節 6 大拍的拍子',0],['每小節 8 大拍的拍子',0]]},
      {p:'6/8 拍是<b>複拍子</b>，它的一大拍（附點四分音符）可以平均分成什麼？',o:[['3 個八分音符',1],['2 個八分音符',0],['2 個四分音符',0],['4 個十六分音符',0]]}]);
    return{title:'🎼 複拍子',prompt:f.p,one:true,options:txtOpts(f.o),explain:'<b>複拍子</b>：一大拍再<b>平均細分成 3 小拍</b>。6/8 拍就是複拍子：一大拍是附點四分音符，平均分成 3 個八分音符（3 小拍），每小節 2 大拍。'};
  }
  if(ty==='fact'){
    const f=pick([
      {p:'在 6/8 拍中，一大拍等於幾小拍？',o:[['3 小拍',1],['1 小拍',0],['2 小拍',0],['6 小拍',0]]},
      {p:'6/8 拍的一小節，最多可以放幾個八分音符？',o:[['6 個',1],['8 個',0],['3 個',0],['2 個',0]]},
      {p:'6/8 拍的一小節有幾小拍？',o:[['6 小拍',1],['8 小拍',0],['3 小拍',0],['2 小拍',0]]},
      {p:'6/8 拍每小節 2 大拍，大拍的強弱是哪一種？',o:[['強、弱',1],['強、弱、弱',0],['強、弱、次強、弱',0],['弱、強',0]]},
      {p:'哪一個音符，一個就能填滿 6/8 拍的一小節（2 大拍）？',o:[['附點二分音符',1],['二分音符',0],['附點四分音符',0],['全音符',0]]},
      {p:'在 6/8 拍中，<b>附點二分音符</b>是幾大拍？',o:[['2 大拍',1],['6 大拍',0],['3 大拍',0],['1 大拍',0]]}]);
    return{title:'🎼 6/8 拍小知識',prompt:f.p,one:true,options:txtOpts(f.o),explain:KEY+'每小節 2 大拍，強弱是「強、弱」；每一大拍裡的三小拍是「強、弱、弱」。附點二分音符＝2 大拍，剛好一小節。'};
  }
  if(ty==='val'){
    // 哪一個是一大拍
    const ones=[['qd'],['eee'],['q','e'],['e','q'],['ss','ee']];
    const notOne=[['q'],['ee'],['hd'],['h'],['e'],['q','q'],['eee','e']];
    if(level===1||Math.random()<.5){
      const ok=pick(ones),bad=shuffle(notOne).slice(0,3);
      const options=shuffle([{html:r68Svg(ok,{ts:false,bar:false,mini:true}),r68:ok,ok:true},...bad.map(b=>({html:r68Svg(b,{ts:false,bar:false,mini:true}),r68:b,ok:false}))]);
      return{title:'🎵 哪一個是一大拍',prompt:'在 <b>6/8 拍</b>中，哪一個<b>剛好是一大拍</b>？',options,explain:KEY+`正確答案是 ${ok.map(x=>R68_NAME[x]).join('＋')}，長度等於 3 小拍。`};
    }
    const it=pick([[['hd'],'2 大拍'],[['qd'],'1 大拍'],[['eee'],'1 大拍'],[['qd','qd'],'2 大拍'],[['eee','qd'],'2 大拍']]);
    return{title:'🎵 音符拍數題',prompt:`在 <b>6/8 拍</b>中，${it[0].length>1||it[0][0]==='eee'?'這些音符<b>合起來</b>':'這個音符'}是幾大拍？`,svg:r68Svg(it[0],{ts:false,bar:false}),r68:it[0],one:true,options:txtOpts([[it[1],1],...['1 大拍','2 大拍','3 大拍','6 大拍'].filter(x=>x!==it[1]).slice(0,3).map(x=>[x,0])]),explain:KEY+'附點四分音符＝1 大拍，三個八分音符（3 小拍）＝1 大拍，附點二分音符＝2 大拍。'};
  }
  if(ty==='count'){
    const n=pick([1,2,2,3]),m=grp(n);
    return{title:'🔢 算算拍子',prompt:'在 6/8 拍中，這些音符加起來一共是幾大拍？',svg:r68Svg(m,{bar:n===2}),r68:m,one:true,options:txtOpts([[`${n} 大拍`,1],...['1 大拍','2 大拍','3 大拍','4 大拍','6 大拍'].filter(x=>x!==`${n} 大拍`).slice(0,3).map(x=>[x,0])]),explain:`每 3 小拍合成一大拍：${beatTxt(m)}，一共 <b>${n} 大拍</b>。`};
  }
  if(ty==='full'){
    const good=grp(2),bads=[];let guard=0;
    while(bads.length<3&&guard++<40){const t=pick([3,4,5,7,8,9]);const b=r68Measure(t);if(r68Sum(b)!==6&&!bads.some(x=>x.join()===b.join()))bads.push(b);}
    const options=shuffle([{html:r68Svg(good,{ts:false,mini:true}),r68:good,ok:true},...bads.map(b=>({html:r68Svg(b,{ts:false,mini:true}),r68:b,ok:false}))]);
    return{title:'✅ 找出完整的小節',prompt:'哪一個小節剛好是 <b>6/8 拍</b>的一小節（2 大拍）？',options,explain:`正確的小節：${beatTxt(good)} ＝ 2 大拍（6 小拍）。其他小節不是太多就是不夠。`};
  }
  if(ty==='need'){
    const tot=pick([2,3,4,5]),m=r68Measure(tot),s=r68Sum(m),need=6-s;
    return{title:'🧩 還差幾小拍',prompt:'這一小節是 6/8 拍，還差<b>幾小拍</b>才完整？',svg:r68Svg(m),r68:m,one:true,options:txtOpts([[`${need} 小拍`,1],...['1 小拍','2 小拍','3 小拍','4 小拍','5 小拍'].filter(x=>x!==`${need} 小拍`).slice(0,3).map(x=>[x,0])]),explain:`一小節 2 大拍＝6 小拍。現在有 ${s} 小拍，6 － ${s} ＝ <b>${need} 小拍</b>。`};
  }
  if(ty==='fill'){
    const add=pick(['e','q','qd']),tot=6-R68_V[add],m=r68Measure(tot);
    const others=shuffle(['e','q','qd','h','hd'].filter(x=>x!==add)).slice(0,3);
    const options=shuffle([{html:r68Svg([add],{ts:false,bar:false,mini:true})+` ${R68_NAME[add]}`,r68:[add],ok:true},...others.map(x=>({html:r68Svg([x],{ts:false,bar:false,mini:true})+` ${R68_NAME[x]}`,r68:[x],ok:false}))]);
    return{title:'✏️ 補上音符',prompt:'這一小節是 6/8 拍，最後還要補上哪一個音符，才剛好 2 大拍？',svg:r68Svg(m),r68:m,one:true,options,explain:`一小節 2 大拍＝6 小拍。小節裡已經有 ${r68Sum(m)} 小拍，還差 ${R68_V[add]} 小拍，所以補上<b>${R68_NAME[add]}</b>（${R68_V[add]} 小拍）。`};
  }
  // cmp
  return{title:'⚖️ 拍號比較',prompt:'關於 <b>3/4 拍</b>和 <b>6/8 拍</b>，哪一個說法正確？',one:true,options:txtOpts([['3/4 拍每小節 3 拍；6/8 拍每小節 2 大拍',1],['兩種拍號每小節都是 3 拍',0],['6/8 拍每小節有 6 大拍',0],['兩種拍號都以四分音符為一拍',0]]),explain:'3/4 拍：以四分音符為一拍，每小節 3 拍。6/8 拍：以附點四分音符為一大拍，每小節 2 大拍（6 小拍）。兩種拍號的一小節「總長度」一樣（都是 6 個八分音符），但拍子的分法不同。'};
}
function showR68Help(){
  const rows=[[['e'],'1 小拍'],[['q'],'2 小拍'],[['eee'],'3 小拍＝1 大拍'],[['q','e'],'合起來 1 大拍'],[['qd'],'1 大拍'],[['hd'],'2 大拍（剛好一小節）']].map(([u,t])=>`<tr><td>${r68Svg(u,{ts:false,bar:false,mini:true})}</td><td><b>${u.map(x=>R68_NAME[x]).join('＋')}</b></td><td class='n'>${t}</td></tr>`).join('');
  modal({manual:true,title:ts68('📖 6/8 拍小百科'),html:ts68(`<p><b>複拍子</b>：一大拍再<b>平均細分成 3 小拍</b>。<b>6/8 拍</b>就是複拍子。</p><p><b>6/8 拍</b>：每小節有 <b>2 大拍</b>，<b>附點四分音符</b>是一大拍。</p><p><b>八分音符</b>是一小拍，一大拍＝<b>3 小拍</b>，所以一小節是 6 小拍（拍號的 6 和 8 就是這樣來的）。</p><p>強弱：每小節兩大拍「<b>強、弱</b>」；每一大拍裡的三小拍是「強、弱、弱」。</p><table class='rank r68tab'><tr><th>音符</th><th>名稱</th><th>在 6/8 拍的長度</th></tr>${rows}</table><p style='margin-top:8px'>範例小節（2 大拍）：</p><div class='svgwrap'>${r68Svg(['eee','q','e'])}</div>`),buttons:[{label:'關閉',v:1,cls:'primary'}]});
}

/* ---------- 主題：國樂器 ---------- */
const GUO_FAM={wind:{n:'吹管樂器',i:'🎋',how:'吹氣發聲，大多用竹子做'},pluck:{n:'彈撥樂器',i:'🪕',how:'用手指、撥片撥弦，或用琴竹敲弦'},bow:{n:'拉弦樂器',i:'🎻',how:'用弓摩擦琴弦發聲'},perc:{n:'打擊樂器',i:'🥁',how:'敲打、搖動、摩擦或刮來發聲，穩定樂團節奏'}};
const GUO=[
 // 吹管
 {n:'梆笛',f:'wind',lv:1,how:'橫著拿來吹，管身比較短',d:'橫著吹的竹管樂器，管身比較短，聲音明亮、清脆。'},
 {n:'簫',f:'wind',lv:1,how:'直著拿來吹',d:'直著拿來吹的竹管樂器，聲音柔和、悠遠。'},
 {n:'嗩吶',f:'wind',lv:1,how:'含著哨子吹氣',d:'木頭做的管身，正面有 7 個、背面有 1 個音孔，前端接著銅做的喇叭口，含著哨子吹；聲音非常響亮，常在廟會和婚喪喜慶中聽到。'},
 {n:'曲笛',f:'wind',lv:2,how:'橫著拿來吹，管身比較長',d:'也是橫著吹的竹管樂器，但管身比梆笛長，聲音圓潤、柔美。'},
 {n:'笙',f:'wind',lv:2,how:'吹氣或吸氣讓簧片振動',d:'很多根管子插在底座上，吹氣或吸氣都能讓金屬簧片振動發聲；可以同時吹出兩個以上的音，產生和聲。'},
 {n:'台笙',f:'wind',lv:3,how:'嘴吹笙嘴、雙手按按鍵',d:'又叫「排笙」，一排高高的管子立在箱子上；演奏時嘴含著長長的笙嘴吹氣，雙手按按鍵，氣流經過風箱讓簧片振動發聲。'},
 // 彈撥
 {n:'琵琶',f:'pluck',lv:1,how:'抱在懷裡，用手指或假指甲彈',d:'琴身是半個梨子的形狀，有 4 條弦，用手指或假指甲彈奏，聲音明亮、變化多。'},
 {n:'古箏',f:'pluck',lv:1,how:'平放著，用指甲或假指甲撥弦',d:'長長的琴身平放著，通常有 21 條弦，用指甲或假指甲撥弦，聲音清脆、悠揚。'},
 {n:'揚琴',f:'pluck',lv:1,how:'雙手拿琴竹敲打琴弦',d:'又叫「洋琴」或「打琴」，外形是梯形，琴身上排著很多條金屬弦；雙手拿著琴竹輪流敲弦，聲音清脆明亮，很適合輕快、活潑的曲子。'},
 {n:'柳琴',f:'pluck',lv:2,how:'抱在懷裡，用撥片彈',d:'又叫「柳葉琴」，外形像琵琶但小一號，有 4 條弦，用撥片彈奏，聲音清脆明亮。'},
 {n:'中阮',f:'pluck',lv:2,how:'抱在懷裡，用撥片彈',d:'又叫「阮咸」，琴身是圓形的，有 4 條弦，用撥片彈奏，聲音溫暖、柔和。'},
 {n:'大阮',f:'pluck',lv:3,how:'抱在懷裡，用撥片彈',d:'外形和中阮很像，但琴身更大、弦更粗，有 4 條弦，用撥片彈奏，聲音溫厚、沉穩。'},
 // 拉弦
 {n:'南胡（二胡）',f:'bow',lv:1,how:'弓夾在 2 條弦中間拉',d:'琴身用木頭做，有 2 條弦，弓夾在兩條弦的中間來回拉，是國樂團最主要的拉弦樂器。'},
 {n:'高胡',f:'bow',lv:2,how:'弓夾在 2 條弦中間拉',d:'外形和南胡相似，但比較小，音域更高，聲音明亮。'},
 {n:'中胡',f:'bow',lv:2,how:'弓夾在 2 條弦中間拉',d:'外形比南胡稍微大一點，聲音比較渾厚。'},
 {n:'革胡',f:'bow',lv:3,how:'弓在 4 條弦外面拉',d:'外形比南胡大很多，有 4 條弦，弓在琴弦的外面拉，聲音低沉、厚重。'},
 {n:'倍革胡',f:'bow',lv:3,how:'弓在 4 條弦外面拉',d:'拉弦樂器中音域最低的，外形像革胡但更大，有 4 條弦，聲音深沉渾厚、低而有力；臺灣的國樂團常用低音提琴代替它。'},
 // 打擊
 {n:'小鈸',f:'perc',lv:1,how:'兩片互相敲擊',d:'由兩片圓形金屬片組成，雙手各拿一片互相敲擊，聲音清脆響亮。'},
 {n:'大鑼',f:'perc',lv:1,how:'用槌敲擊',d:'用金屬做的大圓盤，用槌敲擊，聲音渾厚深沉，餘音很長。'},
 {n:'堂鼓',f:'perc',lv:1,how:'用鼓槌敲鼓面',d:'用鼓槌敲打鼓面，聲音沉厚有力，節奏感很強。'},
 {n:'梆子',f:'perc',lv:2,how:'用木槌敲擊硬木',d:'用硬木做成，演奏時用木槌敲擊，聲音清脆響亮。'},
 {n:'鐘琴',f:'perc',lv:2,how:'用小槌敲擊鋼片',d:'有固定音高的打擊樂器，用小槌敲擊一片片的鋼片，可以敲出旋律，聲音明亮清脆。'},
 {n:'排鼓',f:'perc',lv:3,how:'用鼓槌敲一排大小不同的鼓',d:'由好幾個大小不同的鼓組合在一起，用鼓槌敲打鼓面，聲音強勁有力。'},
];
const GUO_LV_TXT={1:'認識四大類＋梆笛、簫、嗩吶、琵琶、古箏、揚琴、南胡、小鈸、大鑼、堂鼓',2:'＋曲笛、笙、柳琴、中阮、高胡、中胡、梆子、鐘琴',3:'＋台笙、大阮、革胡、倍革胡、排鼓，題目更難'};
const guoPool=lv=>GUO.filter(x=>x.lv<=lv);
const guoFam=x=>GUO_FAM[x.f];
const guoExp=x=>`<b>${x.n}</b>（${guoFam(x).i} ${guoFam(x).n}）：${x.d}`;
function guoPick(arr,k,excl){const out=[];for(const x of shuffle(arr.slice())){if(excl&&excl(x))continue;if(!out.includes(x))out.push(x);if(out.length>=k)break;}return out;}
/* 個別樂器的課本小知識（之後其他樂器也加在這裡） */
const GUO_DEEP=[
{n:'嗩吶',lv:1,p:'嗩吶在民間俗稱什麼？',a:'「吹」或「大吹」',d:['「彈」或「大彈」','「拉」或「大拉」','「敲」或「大敲」'],e:'嗩吶民間俗稱<b>「吹」或「大吹」</b>。'},
{n:'嗩吶',lv:1,p:'嗩吶前端的喇叭口是用什麼做的？',a:'銅',d:['木頭','竹子','塑膠'],e:'嗩吶的<b>喇叭口是銅製</b>的，管身是木製的。'},
{n:'嗩吶',lv:1,p:'嗩吶由哪三個部分組成？',a:'哨子、管身、喇叭口',d:['琴弓、琴弦、琴筒','鼓面、鼓身、鼓棒','琴頭、琴頸、共鳴箱'],e:'嗩吶由<b>哨子、管身（木製）、喇叭口（銅製）</b>組成。'},
{n:'嗩吶',lv:2,p:'嗩吶的管身是用什麼做的？',a:'木頭',d:['銅','竹子','石頭'],e:'嗩吶的<b>管身是木製</b>的，喇叭口才是銅製的。'},
{n:'嗩吶',lv:2,p:'嗩吶原本是哪一帶的樂器？',a:'阿拉伯、波斯一帶',d:['日本、韓國一帶','歐洲、英國一帶','美洲、墨西哥一帶'],e:'嗩吶原為<b>阿拉伯、波斯一帶</b>的樂器，後來傳入中國。'},
{n:'嗩吶',lv:2,p:'吹嗩吶時，嘴巴含著吹氣的地方叫做什麼？',a:'哨子',d:['喇叭口','音孔','琴弦'],e:'吹嗩吶要含著管身最上方的<b>哨子</b>吹氣。'},
{n:'嗩吶',lv:3,p:'嗩吶的管身上有幾個音孔？',a:'正面 7 個、背面 1 個',d:['正面 6 個、背面 2 個','正面 8 個、背面沒有','正面 5 個、背面 1 個'],e:'嗩吶的木製管身<b>正面有 7 個音孔，背面有 1 個音孔</b>。'},
{n:'嗩吶',lv:3,p:'嗩吶演奏者要學會哪一種技巧，才能數分鐘不間斷地吹奏？',a:'循環呼吸',d:['憋氣','輪指','揉弦'],e:'吹奏嗩吶要學會<b>循環呼吸</b>，可以數分鐘不間斷地演奏，是一種特殊的演奏技巧。'},
{n:'嗩吶',lv:3,p:'嗩吶要模仿多樣變化的聲音，可以怎麼做？',a:'把吹嘴、管身、喇叭口拆開吹奏',d:['把嗩吶泡在水裡吹','只敲打管身','換上琴弦來拉'],e:'嗩吶的演奏技巧豐富，可以<b>把吹嘴、管身、喇叭口拆開吹奏</b>，模仿多樣變化的聲音。'}
];
function guoQ(level){
  const pool=guoPool(level),r=Math.random();
  {const dp=GUO_DEEP.filter(q=>q.lv<=level&&pool.some(x=>x.n===q.n));
   if(dp.length&&Math.random()<Math.min(.35,new Set(dp.map(q=>q.n)).size*.08)){const q=dp[Math.floor(Math.random()*dp.length)];
     return{title:`🔎 ${q.n}小知識`,prompt:q.p,one:q.a.length>6||q.d.some(x=>x.length>8),options:shuffle([{html:q.a,ok:true},...q.d.map(h=>({html:h,ok:false}))]),explain:q.e};}}
  const types=level===1?[['fam',.35],['desc',.35],['pickfam',.3]]:level===2?[['fam',.2],['desc',.3],['pickfam',.2],['odd',.15],['how',.15]]:[['fam',.1],['desc',.35],['pickfam',.15],['odd',.2],['how',.2]];
  let acc=0,ty=types[0][0];for(const [t,p] of types){acc+=p;if(r<acc){ty=t;break;}}
  const x=pool[Math.floor(Math.random()*pool.length)],fx=guoFam(x);
  if(ty==='fam'){
    const options=shuffle(Object.entries(GUO_FAM).map(([k,f])=>({html:`${f.i} ${f.n}`,ok:k===x.f})));
    return{title:'🏮 樂器分類題',prompt:`「<b>${x.n}</b>」屬於哪一類國樂器？`,options,explain:guoExp(x)};
  }
  if(ty==='desc'){
    // 高級：干擾選項盡量同一類；其他：任意
    let others=level>=3?guoPick(pool,3,o=>o===x||o.f!==x.f):[];
    if(others.length<3)others=others.concat(guoPick(pool,3-others.length,o=>o===x||others.includes(o)));
    const options=shuffle([{html:x.n,ok:true},...others.map(o=>({html:o.n,ok:false}))]);
    return{title:'🔍 猜猜我是誰',prompt:`${x.d}<br>這是哪一種國樂器？`,options,explain:guoExp(x)};
  }
  if(ty==='pickfam'){
    const fk=x.f,others=[];
    for(const k of shuffle(Object.keys(GUO_FAM).filter(k=>k!==fk))){const c=guoPick(pool,1,o=>o.f!==k);if(c[0])others.push(c[0]);}
    const options=shuffle([{html:x.n,ok:true},...others.slice(0,3).map(o=>({html:`${o.n}`,ok:false}))]);
    return{title:'🏮 樂器分類題',prompt:`下面哪一個是「<b>${fx.i} ${fx.n}</b>」？`,options,explain:`${guoExp(x)}<br>其他：${others.slice(0,3).map(o=>`${o.n}是${guoFam(o).n}`).join('、')}。`};
  }
  if(ty==='odd'){
    const same=guoPick(pool,3,o=>o.f!==x.f);
    if(same.length<3)return guoQ(level);
    const odd=guoPick(pool,1,o=>o.f===x.f)[0];
    const options=shuffle([...same.map(o=>({html:o.n,ok:false})),{html:odd.n,ok:true}]);
    return{title:'🧩 找不同類',prompt:'下面哪一個樂器，和其他三個<b>不是同一類</b>？',options,explain:`${same.map(o=>o.n).join('、')}都是${fx.n}；<b>${odd.n}</b>是${guoFam(odd).n}。`};
  }
  // how：怎麼演奏
  const wrong=[];for(const o of shuffle(GUO.slice())){if(o.how!==x.how&&!wrong.includes(o.how)&&(level>=3||o.f!==x.f))wrong.push(o.how);if(wrong.length>=3)break;}
  const options=shuffle([{html:x.how,ok:true},...wrong.map(h=>({html:h,ok:false}))]);
  return{title:'🎶 演奏方式題',prompt:`「<b>${x.n}</b>」要怎麼演奏？`,one:true,options,explain:guoExp(x)};
}
function showGuoHelp(){
  const lv=S&&curTheme()==='guo'?S.level:3;
  const html=Object.entries(GUO_FAM).map(([k,f])=>`<div class="guoh"><h3>${f.i} ${f.n}<small>（${f.how}）</small></h3>${GUO.filter(x=>x.f===k).map(x=>`<div class="guoi${x.lv>lv?' dim':''}"><b>${x.n}</b><span class="lvtag">${LV_NAME[x.lv]}</span><div>${x.d}</div></div>`).join('')}</div>`).join('');
  modal({manual:true,title:'📖 國樂器小百科',html:`<div class="guohelp">${html}</div>`,buttons:[{label:'關閉',v:1,cls:'primary'}]});
}

/* ---------- 基本樂理：五線譜、音符、休止符、直笛指法 ---------- */
const TH_NAMES=['Do','Re','Mi','Fa','Sol','La','Si','高音Do','高音Re','高音Mi','高音Fa','高音Sol','高音La'];
const TH_SEMI=[0,2,4,5,7,9,11,12,14,16,17,19,21];
// 高音譜記號：取自 Bravura 樂譜字型（SIL Open Font License）的標準字形
const TH_CLEF="M376 415C374 427 376 428 382 434C490 535 572 662 572 815C572 902 548 988 507 1048C492 1070 466 1098 455 1098C441 1098 410 1072 390 1050C316 968 292 843 292 739C292 681 299 616 306 575C308 563 309 561 297 551C153 432 0 289 0 87C0 -87 119 -252 364 -252C387 -252 413 -250 433 -246C444 -244 446 -243 448 -255C460 -322 475 -409 475 -456C475 -604 375 -622 316 -622C262 -622 236 -606 236 -593C236 -586 245 -583 268 -576C299 -567 335 -540 335 -482C335 -427 300 -380 239 -380C172 -380 132 -433 132 -495C132 -560 171 -658 322 -658C389 -658 519 -628 519 -458C519 -401 501 -306 490 -244C488 -232 489 -233 503 -227C604 -187 671 -102 671 11C671 139 577 252 430 252C404 252 404 252 401 270ZM470 943C503 943 530 916 530 861C530 750 435 660 356 591C349 585 345 586 343 599C339 625 337 659 337 691C337 847 409 943 470 943ZM361 262C364 243 364 244 346 238C258 208 201 129 201 44C201 -46 248 -110 316 -133C324 -136 336 -139 343 -139C351 -139 355 -134 355 -128C355 -121 347 -118 340 -115C298 -97 268 -54 268 -8C268 49 307 92 368 109C384 113 386 112 388 101L438 -197C440 -208 439 -208 424 -211C408 -214 388 -216 368 -216C193 -216 80 -119 80 20C80 79 90 158 173 252C233 319 279 356 326 394C336 402 338 401 340 390ZM430 103C428 115 429 118 441 117C522 110 589 42 589 -46C589 -109 551 -160 495 -188C483 -194 481 -194 479 -182Z";
// 五線譜：s = 由下加一線 Do 起算的音階位置（0=Do … 12=高音La）
function thStaff(list,o={}){
  // list: [{s, dur:'q'|'w', label?}]
  const G=12,Y0=70,yOf=s=>Y0-(s-2)*G/2,left=o.clef===false?8:46,step=o.step||46;
  const W=left+list.length*step+12;
  let b='';
  for(let i=0;i<5;i++)b+=`<line x1='4' x2='${W-4}' y1='${Y0-i*G}' y2='${Y0-i*G}' stroke='#555' stroke-width='1.3'/>`;
  if(o.clef!==false)b+=`<g transform='translate(8,${Y0-G}) scale(${G/250},${-G/250})'><path d='${TH_CLEF}' fill='#222'/></g>`;
  list.forEach((n,i)=>{
    const cx=left+i*step+step/2,y=yOf(n.s);
    for(let s=0;s>=n.s;s-=2)b+=`<line x1='${cx-13}' x2='${cx+13}' y1='${yOf(s)}' y2='${yOf(s)}' stroke='#222' stroke-width='1.6'/>`;
    for(let s=12;s<=n.s;s+=2)b+=`<line x1='${cx-13}' x2='${cx+13}' y1='${yOf(s)}' y2='${yOf(s)}' stroke='#222' stroke-width='1.6'/>`;
    const open=n.dur==='w'||n.dur==='h';
    b+=`<ellipse cx='${cx}' cy='${y}' rx='${n.dur==='w'?8.4:7.2}' ry='5.4' transform='rotate(${n.dur==='w'?-10:-22} ${cx} ${y})' fill='${open?'none':'#222'}' stroke='#222' stroke-width='${open?2.6:1.5}'/>`;
    if(n.dur!=='w'){const up=n.s<6;b+=up?`<line x1='${cx+6.3}' x2='${cx+6.3}' y1='${y-1}' y2='${y-34}' stroke='#222' stroke-width='1.8'/>`:`<line x1='${cx-6.3}' x2='${cx-6.3}' y1='${y+1}' y2='${y+34}' stroke='#222' stroke-width='1.8'/>`;}
    if(n.label)b+=`<text x='${cx}' y='${Y0+38}' text-anchor='middle' font-size='12' font-weight='700' fill='#334'>${n.label}</text>`;
  });
  const H=o.labels?118:104;
  return `<svg class='thsvg${o.cls?' '+o.cls:''}' viewBox='0 -2 ${W} ${H}' width='${W*(o.k||1.7)}' height='${H*(o.k||1.7)}' xmlns='http://www.w3.org/2000/svg'>${b}</svg>`;
}
// 音符、休止符
const TH_NR=[
 {k:'w',n:'全音符',b:4,t:'n'},{k:'h',n:'二分音符',b:2,t:'n'},{k:'q',n:'四分音符',b:1,t:'n'},{k:'e',n:'八分音符',b:.5,t:'n'},{k:'s',n:'十六分音符',b:.25,t:'n'},
 {k:'hd',n:'附點二分音符',b:3,t:'n'},{k:'qd',n:'附點四分音符',b:1.5,t:'n'},
 {k:'rw',n:'全休止符',b:4,t:'r'},{k:'rh',n:'二分休止符',b:2,t:'r'},{k:'rq',n:'四分休止符',b:1,t:'r'},{k:'re',n:'八分休止符',b:.5,t:'r'},{k:'rs',n:'十六分休止符',b:.25,t:'r'}];
const thBeat=b=>b===.5?'半':b===.25?'四分之一':b===1.5?'一拍半':b===3?'3':b===4?'4':b===2?'2':b===1?'1':String(b);
const thBeatTxt=b=>b===.5?'半拍':b===.25?'四分之一拍':b===1.5?'一拍半':b+' 拍';
// 標準樂譜字形（Bravura，SIL Open Font License）：符尾、休止符、符頭
const BRV={"f8":"M238 -790C238 -790 264 -695 264 -617C264 -492 212 -374 149 -274C98 -195 56 -109 40 -13C37 3 29 9 19 9C8 9 0 6 0 -6V-245C66 -257 161 -393 197 -478C212 -512 221 -569 221 -628C221 -673 214 -720 197 -765C195 -771 194 -776 194 -780C194 -796 204 -805 210 -809C216 -813 233 -807 238 -790Z","f16":"M272 -796C276 -791 279 -734 279 -686V-664C279 -622 268 -581 250 -544C250 -541 249 -539 249 -535C249 -533 249 -531 250 -528C253 -522 275 -462 275 -401C275 -388 274 -377 272 -365C262 -297 236 -269 164 -191C110 -133 54 -117 37 -11C35 0 23 2 17 2C11 2 0 -1 0 -8V-396H5C67 -398 138 -400 207 -540C230 -588 239 -637 239 -689C239 -718 236 -748 231 -778C230 -782 230 -784 230 -787C230 -800 238 -813 252 -813C259 -813 266 -809 272 -796ZM209 -459C193 -434 176 -414 155 -390C108 -336 62 -312 41 -230C40 -229 40 -228 40 -227C40 -223 46 -217 54 -217H62C123 -217 177 -273 210 -322C228 -348 237 -379 237 -411C237 -418 237 -424 236 -431C234 -439 234 -449 229 -457C228 -460 221 -463 216 -463C213 -463 211 -462 209 -459Z","rq":"M78 -38C94 -58 108 -77 121 -98C123 -102 127 -110 127 -112C127 -113 127 -115 126 -116C124 -120 120 -121 115 -121C111 -121 103 -119 99 -118C98 -118 96 -118 95 -118L87 -115C35 -115 1 -162 1 -211C1 -261 44 -310 117 -366C125 -372 135 -375 143 -375C150 -375 157 -373 158 -369C159 -366 160 -364 160 -362C160 -353 152 -345 144 -338C131 -338 120 -311 118 -302C115 -294 114 -285 114 -276C114 -235 135 -203 177 -203C206 -203 239 -214 256 -220L257 -221C261 -222 263 -222 265 -222C268 -222 270 -221 270 -218C270 -206 244 -173 233 -161C195 -115 164 -78 164 -22C164 -21 164 -20 164 -19L165 -12C165 -11 165 -10 165 -9C169 49 205 97 231 138C234 143 235 148 235 153C235 163 231 172 231 172C231 172 83 348 66 365C61 370 54 373 48 373C38 373 28 366 28 352C28 347 29 342 32 336C36 325 93 274 93 202C93 165 78 122 33 75C23 65 19 54 19 46C19 32 29 22 29 22Z","r8":"M134 107C134 144 104 174 67 174C30 174 0 144 0 107C0 86 12 68 27 56C43 45 62 39 81 39C95 39 109 42 120 46C134 50 143 54 156 61C158 62 160 62 161 62C165 62 166 58 166 53C166 50 166 46 165 42C162 27 90 -172 72 -238C72 -250 95 -251 101 -251C112 -251 126 -249 136 -241C139 -239 237 112 237 112C241 130 246 146 247 151C247 161 237 166 235 167C233 167 230 167 224 163C217 157 167 97 134 97Z","r16":"M208 111C208 149 178 179 140 179C103 179 72 149 72 111C72 70 114 43 152 43C179 43 207 52 230 65C233 66 235 67 237 67C240 67 242 65 242 60C242 44 191 -105 184 -120C176 -139 149 -151 135 -151C136 -147 136 -144 136 -141C136 -103 105 -73 68 -73C30 -73 0 -103 0 -141C0 -182 42 -209 80 -209C106 -209 132 -200 155 -188C157 -188 159 -190 159 -194L158 -195C158 -196 158 -196 158 -196L63 -479C63 -479 63 -480 63 -480L62 -481C62 -490 71 -500 93 -500C122 -500 127 -488 131 -477L247 -96C273 -11 292 56 292 56C292 56 317 144 319 157C319 159 320 160 320 161C320 167 312 171 310 172C305 172 302 170 299 168C292 162 242 102 208 101Z","nhb":"M97 -125C186 -125 295 -43 295 42C295 93 255 125 198 125C88 125 0 44 0 -42C0 -94 43 -125 97 -125Z","nhh":"M97 -125C262 -125 295 9 295 42C295 93 254 125 196 125C47 125 0 10 0 -42C0 -95 42 -125 97 -125ZM75 -87C54 -87 42 -76 35 -64C32 -58 29 -51 29 -44C29 5 174 84 221 84C240 84 251 75 258 63C261 57 264 51 264 44C264 1 123 -87 75 -87Z","nhw":"M216 125C83 125 0 70 0 2C0 -65 57 -125 206 -125C370 -125 422 -68 422 2C422 73 309 125 216 125ZM111 63C122 98 159 103 190 103C259 103 314 29 314 -31C314 -62 301 -90 268 -98C258 -101 247 -102 237 -102C201 -102 164 -78 143 -50C123 -27 108 7 108 39C108 47 109 55 111 63Z"};
const brvG=(k,x,y,sc,fill='#222')=>`<path d='${BRV[k]}' transform='translate(${x},${y}) scale(${sc},${-sc})' fill='${fill}'/>`;
function thNR(k,o={}){
  const G=10,Y0=60,cx=40,W=o.w||80,sc=G/250;
  let b='';for(let i=0;i<5;i++)b+=`<line x1='4' x2='${W-4}' y1='${Y0-i*G}' y2='${Y0-i*G}' stroke='#888' stroke-width='1.2'/>`;
  const y=Y0-2*G+5; // 音符放在第二間（A）
  const hx=cx-6;// 符頭左緣
  const head=(open,w)=>brvG(w?'nhw':open?'nhh':'nhb',w?cx-8.4:hx,y,sc);
  const sx=hx+295*sc-.6;// 符桿（在符頭右邊）
  const stem=`<line x1='${sx}' x2='${sx}' y1='${y-1}' y2='${y-34}' stroke='#222' stroke-width='1.3'/>`;
  const flag=n=>brvG(n?'f16':'f8',sx-.65,y-34,sc);
  const dot=`<circle cx='${cx+13}' cy='${y-1}' r='2.4' fill='#222'/>`;
  switch(k){
    case 'w':b+=head(true,true);break;
    case 'h':b+=head(true)+stem;break;
    case 'q':b+=head(false)+stem;break;
    case 'e':b+=head(false)+stem+flag(0);break;
    case 's':b+=head(false)+stem+flag(1);break;
    case 'hd':b+=head(true)+stem+dot;break;
    case 'qd':b+=head(false)+stem+dot;break;
    case 'rw':b+=`<rect x='${cx-9}' y='${Y0-3*G}' width='18' height='6' fill='#222'/>`;break;
    case 'rh':b+=`<rect x='${cx-9}' y='${Y0-2*G-6}' width='18' height='6' fill='#222'/>`;break;
    case 'rq':b+=brvG('rq',cx-5.4,Y0-2*G,sc);break;
    case 're':b+=brvG('r8',cx-5,Y0-2*G,sc);break;
    case 'rs':b+=brvG('r16',cx-6.4,Y0-2*G,sc);break;
  }
  return `<svg class='thsvg thnr' viewBox='0 6 ${W} 66' width='${W*(o.k||1.6)}' height='${66*(o.k||1.6)}' xmlns='http://www.w3.org/2000/svg'>${b}</svg>`;
}
// 直笛指法（高音直笛，與直笛冒險王國同一套）
const TH_FGB={72:"11111111",74:"11111110",76:"11111100",77:"11111011",79:"11110000",81:"11100000",83:"11000000",84:"10100000",86:"00100000",88:"h1111100",89:"h1111010",91:"h1110000",93:"h1100000"};
const TH_FGG=Object.assign({},TH_FGB,{77:"11111000"});
function thFsvg(s,sys,o={}){
  const c=(sys==='g'?TH_FGG:TH_FGB)[72+TH_SEMI[s]];if(!c)return '';
  const sh=[];[...c].forEach((v,i)=>{const col=i===8?'#7a5a30':i<4?'#16a34a':'#dc2626';
    if(i===0)sh.push({x:22,y:30,r:9,v,col,i});
    else if(i<6)sh.push({x:51,y:i<4?48+(i-1)*20:58+(i-1)*20,r:9,v,col,i});
    else if(i<8){const y=58+(i-1)*20;sh.push({x:47,y,r:8,v:v==='0'?'0':'1',col,i});sh.push({x:61,y,r:5,v:v==='1'?'1':'0',col,i,sm:1});}});
  let b=`<rect x='38' y='6' width='26' height='186' rx='12' fill='#ecd3a3' stroke='#8a6532' stroke-width='2'/>`;
  sh.forEach(h=>{b+=`<circle cx='${h.x}' cy='${h.y}' r='${h.r}' fill='${(h.v==='0'||h.v==='h')?'#fff':h.col}' stroke='${h.col}' stroke-width='${h.r>6?3:2}'/>`;if(h.v==='h')b+=`<path d='M${h.x} ${h.y-9}A9 9 0 0 0 ${h.x} ${h.y+9}Z' fill='${h.col}'/>`;
    if(!h.sm){const th=h.i===0;b+=`<text x='${th?22:h.i<4?24:79}' y='${th?15:h.y+6}' text-anchor='middle' font-size='15' font-weight='900' fill='${h.col}' stroke='#fff' stroke-width='3' paint-order='stroke'>${h.i}</text>`;}});
  b+=`<path d='M8 40V96' stroke='#16a34a' stroke-width='4' stroke-linecap='round'/><text x='-6' y='64' text-anchor='middle' font-size='15' font-weight='900' fill='#16a34a'><tspan x='-6'>左</tspan><tspan x='-6' dy='18'>手</tspan></text>`;
  b+=`<path d='M98 108V188' stroke='#dc2626' stroke-width='4' stroke-linecap='round'/><text x='112' y='144' text-anchor='middle' font-size='15' font-weight='900' fill='#dc2626'><tspan x='112'>右</tspan><tspan x='112' dy='18'>手</tspan></text>`;
  const k=o.k||.62;
  return `<svg class='thsvg thfg' viewBox='-22 0 146 200' width='${146*k}' height='${200*k}' xmlns='http://www.w3.org/2000/svg'>${b}</svg>`;
}
// ---- 範圍設定（大富翁、搶地盤、學習單共用；存在這台電腦） ----
const TH_WORKS=[{k:'sol',ic:'🎵',n:'認識唱名',sub:'看五線譜說唱名'},{k:'nr',ic:'♩',n:'音符休止符',sub:'名稱與拍數'},{k:'rec',ic:'🪈',n:'直笛指法',sub:'看指法、選指法'},{k:'ts',ic:'🎼',n:'認識拍號',sub:'2/4、3/4、4/4 拍'}];
const TH_LV={sol:{1:'看五線譜選唱名',2:'＋看唱名選五線譜',3:'＋連續三個音的唱名'},nr:{1:'看符號選名稱、看名稱選符號',2:'＋幾拍（四分音符為一拍）',3:'＋哪一個一樣長'},rec:{1:'看指法選唱名',2:'＋看唱名選指法',3:'＋看五線譜選指法'},ts:{1:'拍號的意思（每小節幾拍、幾分音符為一拍）',2:'＋找出正確的小節、強弱拍',3:'＋還差幾拍、補上音符'}};
const TH_KEY='th_range_v1';
const thDefR=()=>({sol:[0,1,2,3,4,5,6,7],nr:['w','h','q','e','hd','qd','rw','rh','rq','re'],rec:[4,5,6,7,8],ts:['24','34','44'],fs:'b'});
function thLoadR(){let r=null;try{r=JSON.parse(localStorage.getItem(TH_KEY)||'null');}catch(e){}const d=thDefR();if(!r||typeof r!=='object')return d;
  return{sol:Array.isArray(r.sol)&&r.sol.length?r.sol:d.sol,nr:Array.isArray(r.nr)&&r.nr.length?r.nr:d.nr,rec:Array.isArray(r.rec)&&r.rec.length?r.rec:d.rec,ts:Array.isArray(r.ts)&&r.ts.length?r.ts:d.ts,fs:r.fs==='g'?'g':'b'};}
function thSaveR(r){try{localStorage.setItem(TH_KEY,JSON.stringify(r));}catch(e){}}
const thWorkName=w=>{const a=String(w||'sol').split(',');return a.length>1?`基本樂理（${a.map(k=>(TH_WORKS.find(x=>x.k===k)||TH_WORKS[0]).n.replace('認識','')).join('＋')}）`:`基本樂理・${(TH_WORKS.find(x=>x.k===a[0])||TH_WORKS[0]).n}`;};
const thToggle=(cur,k)=>{let a=String(cur||'sol').split(',');if(a.includes(k)){if(a.length>1)a=a.filter(x=>x!==k);}else a.push(k);return TH_WORKS.map(w=>w.k).filter(x=>a.includes(x)).join(',');};
const thWorkSeg=(cur,id)=>`<div class='stip' style='margin:0 0 4px'>可以複選，選兩個以上就會混合出題</div><div class='opworks' id='${id}'>${TH_WORKS.map(w=>`<button class='opw${String(cur||'').split(',').includes(w.k)?' on':''}' data-w='${w.k}'><span>${w.ic}</span><b>${w.n}</b><small>${w.sub}</small></button>`).join('')}</div>`;
const thLv=(w,v)=>String(w||'sol').split(',').map(k=>TH_LV[k]?TH_LV[k][v]:'').join(' ／ ');
function thRangeHtml(work,R){
  const ws=String(work||'sol').split(','),row=(k,label,items,presets,extra='')=>`<div class='thrng'><b>${label}</b><div class='thchips'>${items.map(([v,t])=>`<button class='thchip${R[k].includes(v)?' on':''}' data-k='${k}' data-v='${v}'>${t}</button>`).join('')}</div><div class='thpre'>快速選：${presets.map(([t,vs],i)=>`<button class='mini' data-pk='${k}' data-pi='${i}'>${t}</button>`).join('')}${extra}</div></div>`;
  let h='';
  if(ws.includes('sol'))h+=row('sol','🎵 唱名範圍',TH_NAMES.map((n,i)=>[i,n]),TH_PRE.sol);
  if(ws.includes('nr'))h+=row('nr','♩ 音符休止符',TH_NR.map(x=>[x.k,x.n]),TH_PRE.nr);
  if(ws.includes('rec'))h+=row('rec','🪈 直笛指法範圍',TH_NAMES.map((n,i)=>[i,n]),TH_PRE.rec,` <span class='thfs'>指法：<button class='mini${R.fs!=='g'?' on':''}' data-fs='b'>英式（巴洛克）</button><button class='mini${R.fs==='g'?' on':''}' data-fs='g'>德式</button></span>`);
  if(ws.includes('ts'))h+=row('ts','🎼 拍號範圍',TH_TS.map(x=>[x.k,thTsH(x.k)+' 拍']),TH_PRE.ts);
  return `<div class='thrngs'>${h}</div>`;
}
const TH_PRE={sol:[['Do～Sol',[0,1,2,3,4]],['Do～高音Do',[0,1,2,3,4,5,6,7]],['全部（到高音La）',[0,1,2,3,4,5,6,7,8,9,10,11,12]]],
  nr:[['只考音符',['w','h','q','e','s','hd','qd']],['只考休止符',['rw','rh','rq','re','rs']],['基本（不含十六分）',['w','h','q','e','hd','qd','rw','rh','rq','re']],['全部',TH_NR.map(x=>x.k)]],
  ts:[['2/4、3/4、4/4',['24','34','44']],['再加 68',['24','34','44','68']]],
  rec:[['Sol La Si',[4,5,6]],['Sol～高音Re',[4,5,6,7,8]],['Do～高音Do',[0,1,2,3,4,5,6,7]],['全部（到高音La）',[0,1,2,3,4,5,6,7,8,9,10,11,12]]]};
function thRangeBind(root,R,redraw){
  root.querySelectorAll('.thchip').forEach(b=>b.onclick=()=>{const k=b.dataset.k,v=(k==='nr'||k==='ts')?b.dataset.v:+b.dataset.v,a=R[k],i=a.indexOf(v);
    if(i>=0){if(a.length<=1)return;a.splice(i,1);}else a.push(v);
    if(k==='ts')R.ts=TH_TS.map(x=>x.k).filter(x=>a.includes(x));else if(k!=='nr')a.sort((x,y)=>x-y);else R.nr=TH_NR.map(x=>x.k).filter(x=>a.includes(x));thSaveR(R);redraw();});
  root.querySelectorAll('[data-pk]').forEach(b=>b.onclick=()=>{const k=b.dataset.pk;R[k]=TH_PRE[k][+b.dataset.pi][1].slice();thSaveR(R);redraw();});
  root.querySelectorAll('[data-fs]').forEach(b=>b.onclick=()=>{R.fs=b.dataset.fs;thSaveR(R);redraw();});
}
// ---- 出題 ----
const thR=()=>(S&&S.thR)||thLoadR();
function thFill(pool,all,ans,n,eq=(a,b)=>a===b){
  // 從範圍內挑干擾選項，不夠就從鄰近的補
  let c=shuffle(pool.filter(x=>!eq(x,ans)));
  if(c.length<n){const extra=all.filter(x=>!eq(x,ans)&&!c.some(y=>eq(y,x)));extra.sort((a,b)=>Math.abs(all.indexOf(a)-all.indexOf(ans))-Math.abs(all.indexOf(b)-all.indexOf(ans)));c=c.concat(extra);}
  return c.slice(0,n);
}
const TH_ALL13=[0,1,2,3,4,5,6,7,8,9,10,11,12];
function thSolQ(level,R){
  const pool=R.sol,s=pick(pool),r=Math.random();
  if(level>=3&&r<.3&&pool.length>=2){
    const seq=[pick(pool),pick(pool),pick(pool)],ans=seq.map(x=>TH_NAMES[x]).join(' ');
    const opts=new Set([ans]);let g=0;while(opts.size<4&&g++<60){const t=seq.map(x=>Math.random()<.5?x:pick(TH_ALL13.filter(y=>Math.abs(y-x)<=2)));opts.add(t.map(x=>TH_NAMES[x]).join(' '));}
    return{title:'🎵 唱名題',prompt:`這三個音的唱名，依序是？<div class='thq'>${thStaff(seq.map(x=>({s:x,dur:'q'})))}</div>`,one:true,options:shuffle([...opts].map(h=>({html:h,ok:h===ans}))),explain:`依序是 <b>${ans}</b>。${thStaff(seq.map(x=>({s:x,dur:'q',label:TH_NAMES[x]})),{labels:true,k:1.2})}`};
  }
  const ds=thFill(pool,TH_ALL13,s,3);
  if(level>=2&&r<.5){
    return{title:'🎵 唱名題',prompt:`哪一個是「<b>${TH_NAMES[s]}</b>」？`,options:shuffle([s,...ds].map(x=>({html:thStaff([{s:x,dur:'q'}],{k:1.15}),ok:x===s}))),explain:`${thStaff([{s,dur:'q',label:TH_NAMES[s]}],{labels:true,k:1.2})}<br>這個音是 <b>${TH_NAMES[s]}</b>。`};
  }
  return{title:'🎵 唱名題',prompt:`這個音的唱名是？<div class='thq'>${thStaff([{s,dur:'q'}])}</div>`,options:shuffle([s,...ds].map(x=>({html:TH_NAMES[x],ok:x===s}))),explain:`這個音是 <b>${TH_NAMES[s]}</b>。`};
}
function thNrQ(level,R){
  const keys=R.nr,k=pick(keys),x=TH_NR.find(o=>o.k===k),r=Math.random(),ALL=TH_NR.map(o=>o.k);
  const ex=`${thNR(k,{k:1.1})}<br><b>${x.n}</b>：以四分音符為一拍，是 <b>${thBeatTxt(x.b)}</b>。`;
  if(level>=3&&r<.25){
    const same=TH_NR.filter(o=>o.b===x.b&&o.k!==k);
    if(same.length){const a=pick(same),ds=thFill(keys.filter(v=>TH_NR.find(o=>o.k===v).b!==x.b),ALL.filter(v=>TH_NR.find(o=>o.k===v).b!==x.b),a.k,3);
      return{title:'♩ 音符休止符',prompt:`哪一個和這個符號<b>一樣長</b>？<div class='thq'>${thNR(k)}</div>`,options:shuffle([a.k,...ds].map(v=>({html:thNR(v,{k:1.1}),ok:v===a.k}))),explain:`${x.n}和${a.n}都是 <b>${thBeatTxt(x.b)}</b>。`};}
  }
  if(level>=2&&r<.55){
    const bs=[...new Set(TH_NR.map(o=>o.b))].filter(b=>b!==x.b);const ds=shuffle(bs).slice(0,3);
    return{title:'♩ 音符休止符',prompt:`以四分音符為一拍，這個符號是幾拍？<div class='thq'>${thNR(k)}</div>`,options:shuffle([x.b,...ds].map(b=>({html:thBeatTxt(b),ok:b===x.b}))),explain:ex};
  }
  const ds=thFill(keys,ALL,k,3);
  if(r<.5)return{title:'♩ 音符休止符',prompt:`這個符號叫做什麼？<div class='thq'>${thNR(k)}</div>`,options:shuffle([k,...ds].map(v=>({html:TH_NR.find(o=>o.k===v).n,ok:v===k}))),explain:ex};
  return{title:'♩ 音符休止符',prompt:`哪一個是「<b>${x.n}</b>」？`,options:shuffle([k,...ds].map(v=>({html:thNR(v,{k:1.1}),ok:v===k}))),explain:ex};
}
function thRecQ(level,R){
  const pool=R.rec,s=pick(pool),r=Math.random(),ds=thFill(pool,TH_ALL13,s,3),fs=R.fs;
  const ex=`${thFsvg(s,fs,{k:.75})}<br><b>${TH_NAMES[s]}</b> 的指法（${fs==='g'?'德式':'英式'}）。實心的孔要按住，空心的孔放開${[9,10,11,12].includes(s)?'，◐ 是拇指孔留一細縫':''}。`;
  if(level>=3&&r<.3)return{title:'🪈 直笛指法',prompt:`吹這個音，指法是哪一個？<div class='thq'>${thStaff([{s,dur:'q'}])}</div>`,options:shuffle([s,...ds].map(x=>({html:thFsvg(x,fs),ok:x===s}))),explain:ex};
  if(level>=2&&r<.6)return{title:'🪈 直笛指法',prompt:`「<b>${TH_NAMES[s]}</b>」的指法是哪一個？`,options:shuffle([s,...ds].map(x=>({html:thFsvg(x,fs),ok:x===s}))),explain:ex};
  return{title:'🪈 直笛指法',prompt:`這是哪一個音的指法？<div class='thq'>${thFsvg(s,fs,{k:.8})}</div>`,options:shuffle([s,...ds].map(x=>({html:TH_NAMES[x],ok:x===s}))),explain:ex};
}
// ---- 認識拍號 ----
const TH_TS=[
  {k:'24',t:2,b:4,d:'每小節有兩拍，以四分音符為一拍',sw:'強、弱'},
  {k:'34',t:3,b:4,d:'每小節有三拍，以四分音符為一拍',sw:'強、弱、弱'},
  {k:'44',t:4,b:4,d:'每小節有四拍，以四分音符為一拍',sw:'強、弱、次強、弱'},
  {k:'68',t:2,b:8,d:'每小節有兩大拍，以附點四分音符為一大拍',sw:'強、弱（每大拍裡：強、弱、弱）'}];
const thTsOf=k=>TH_TS.find(x=>x.k===k)||TH_TS[0];
const thTsH=k=>`<span class='ts68'><i>${k[0]}</i><i>${k[1]}</i></span>`;
const TH_MU={w:4,hd:3,h:2,q:1,ee:2,rq:1,rh:2};// ee＝兩個八分音符，各半拍（合起來 1 拍；表內記半拍數）
const thMuBeat=u=>u==='ee'?1:TH_MU[u];
const TH_MU_N={w:'全音符',hd:'附點二分音符',h:'二分音符',q:'四分音符',ee:'兩個八分音符',rq:'四分休止符',rh:'二分休止符'};
function thMeasure(units,o={}){
  // 一小節：高音譜記號＋（拍號）＋音符＋小節線
  const G=12,Y0=70,ts=o.ts,left=ts?72:46,y=Y0-G,ST={w:42,hd:48,h:42,q:34,ee:52,rq:34,rh:42};
  let W=left+units.reduce((a,u)=>a+(ST[u]||36),0)+18,b='';
  for(let i=0;i<5;i++)b+=`<line x1='4' x2='${W-4}' y1='${Y0-i*G}' y2='${Y0-i*G}' stroke='#555' stroke-width='1.3'/>`;
  b+=`<g transform='translate(8,${Y0-G}) scale(${G/250},${-G/250})'><path d='${TH_CLEF}' fill='#222'/></g>`;
  if(ts)b+=`<text x='54' y='${Y0-2*G-1}' font-size='27' font-weight='900' font-family="'Times New Roman',serif" text-anchor='middle' fill='#222'>${ts[0]}</text><text x='54' y='${Y0-1}' font-size='27' font-weight='900' font-family="'Times New Roman',serif" text-anchor='middle' fill='#222'>${ts[1]}</text>`;
  let x=left;
  const head=(cx,open,w)=>`<ellipse cx='${cx}' cy='${y}' rx='${w?8.4:7.2}' ry='5.4' transform='rotate(${w?-10:-22} ${cx} ${y})' fill='${open?'none':'#222'}' stroke='#222' stroke-width='${open?2.6:1.5}'/>`;
  const stem=cx=>`<line x1='${cx+6.3}' x2='${cx+6.3}' y1='${y-1}' y2='${y-36}' stroke='#222' stroke-width='1.8'/>`;
  units.forEach(u=>{
    const cx=x+16;
    if(u==='w')b+=head(cx,1,1);
    else if(u==='h'||u==='hd'){b+=head(cx,1)+stem(cx);if(u==='hd')b+=`<circle cx='${cx+15}' cy='${y-6}' r='2.6' fill='#222'/>`;}
    else if(u==='q')b+=head(cx,0)+stem(cx);
    else if(u==='ee'){const c2=cx+24;b+=head(cx,0)+stem(cx)+head(c2,0)+stem(c2)+`<rect x='${cx+5.4}' y='${y-37}' width='${c2-cx+1.8}' height='5' fill='#222'/>`;}
    else if(u==='rq'){const t=Y0-3*G-6;b+=`<path d='M${cx-3} ${t}l7 9c-4 4-5 7-1 12l3 4c-5-2-9-1-8 3 0 3 2 5 3 6c-5-2-8-6-6-10 1-3 5-3 7-2l-6-7c3-3 5-6 1-11z' fill='#222' stroke='#222' stroke-width='1.2' stroke-linejoin='round'/>`;}
    else if(u==='rh')b+=`<rect x='${cx-9}' y='${Y0-2*G-6}' width='18' height='6' fill='#222'/>`;
    x+=ST[u]||36;
  });
  b+=`<line x1='${W-6}' x2='${W-6}' y1='${Y0-4*G}' y2='${Y0}' stroke='#222' stroke-width='2.4'/>`;
  return `<svg class='thsvg${o.cls?' '+o.cls:''}' viewBox='0 4 ${W} 96' width='${W*(o.k||1.6)}' height='${96*(o.k||1.6)}' xmlns='http://www.w3.org/2000/svg'>${b}</svg>`;
}
function thMakeBeats(n){
  // 隨機排出剛好 n 拍的音符
  for(let g=0;g<50;g++){const u=[];let t=0;
    while(t<n){const c=['q','q','h','ee','rq','hd','w','rh'].filter(x=>thMuBeat(x)<=n-t);const p=pick(c);u.push(p);t+=thMuBeat(p);}
    if(n>=2&&u.length===1&&Math.random()<.6)continue;return u;}
  return Array(n).fill('q');
}
const thBeatsTxt=u=>u.map(x=>`${TH_MU_N[x]} ${thMuBeat(x)} 拍`).join(' ＋ ');
function thTsQ(level,R){
  const keys=R.ts.length?R.ts:['24','34','44'],k=pick(keys),x=thTsOf(k),is68=k==='68',r=Math.random();
  const q4=keys.filter(v=>v!=='68'),allK=TH_TS.map(v=>v.k);
  const ex=`${thTsH(k)} 拍：<b>${x.d}</b>。強弱：${x.sw}。`;
  const T='🎼 認識拍號',txt=(a)=>shuffle(a.map(([h,ok])=>({html:h,ok:!!ok})));
  // 第三級：還差幾拍、補上音符（x/4 拍）
  if(level>=3&&q4.length&&r<.4){
    const k2=pick(q4),x2=thTsOf(k2),miss=pick([1,2,3].filter(v=>v<x2.t)),have=thMakeBeats(x2.t-miss);
    if(Math.random()<.5){
      const ops=[1,2,3,4].filter(v=>v!==miss).slice(0,3);
      return{title:T,prompt:`這一小節是 ${thTsH(k2)} 拍，還差幾拍才完整？<div class='thq'>${thMeasure(have,{ts:k2})}</div>`,options:txt([[`${miss} 拍`,1],...ops.map(v=>[`${v} 拍`,0])]),explain:`${thTsH(k2)} 拍每小節 ${x2.t} 拍。現在有 ${thBeatsTxt(have)} ＝ ${x2.t-miss} 拍，還差 <b>${miss} 拍</b>。`};
    }
    const ans={1:'q',2:'h',3:'hd'}[miss],others=['q','h','hd','w'].filter(v=>v!==ans);
    return{title:T,prompt:`這一小節是 ${thTsH(k2)} 拍，最後要補上哪一個音符才剛好？<div class='thq'>${thMeasure(have,{ts:k2})}</div>`,options:shuffle([ans,...others].map(v=>({html:thNR(v,{k:1.1})+`<br>${TH_MU_N[v]}`,ok:v===ans}))),explain:`${thTsH(k2)} 拍每小節 ${x2.t} 拍，已經有 ${x2.t-miss} 拍，還差 ${miss} 拍，補上<b>${TH_MU_N[ans]}</b>（${miss} 拍）。`};
  }
  // 第二級：找出正確的小節、強弱拍
  if(level>=2&&r<(level>=3?.7:.6)){
    if(q4.length&&Math.random()<.6){
      const k2=pick(q4),x2=thTsOf(k2),good=thMakeBeats(x2.t),bads=[];let g=0;
      while(bads.length<3&&g++<40){const n=pick([1,2,3,4,5].filter(v=>v!==x2.t));const m=thMakeBeats(n);if(!bads.some(z=>z.join()===m.join()))bads.push(m);}
      return{title:T,prompt:`哪一個小節的拍子是正確的 ${thTsH(k2)} 拍？`,options:shuffle([{html:thMeasure(good,{ts:k2,k:1}),ok:true},...bads.map(m=>({html:thMeasure(m,{ts:k2,k:1}),ok:false}))]),explain:`${thTsH(k2)} 拍每小節 ${x2.t} 拍。正確的小節：${thBeatsTxt(good)} ＝ ${x2.t} 拍。`};
    }
    const sws=['強、弱','強、弱、弱','強、弱、次強、弱','弱、強'];
    const a=is68?'強、弱':x.sw;
    return{title:T,prompt:`${thTsH(k)} 拍的強弱拍是哪一種？`,one:true,options:txt([[a,1],...sws.filter(v=>v!==a).slice(0,3).map(v=>[v,0])]),explain:ex};
  }
  // 第一級：拍號的意思
  const ty=pick(is68?['n','u','rev']:['n','u','top','bot','rev']);
  const stf=`<div class='thq'>${thMeasure([],{ts:k,k:1.4})}</div>`;
  if(ty==='n'){const a=is68?'2 大拍':`${x.t} 拍`,ds=is68?['6 拍','3 拍','8 拍']:['2 拍','3 拍','4 拍','6 拍'].filter(v=>v!==a).slice(0,3);
    return{title:T,prompt:`${thTsH(k)} 拍，每小節有幾${is68?'大':''}拍？${stf}`,one:true,options:txt([[a,1],...ds.map(v=>[v,0])]),explain:ex};}
  if(ty==='u'){const a=is68?'附點四分音符':'四分音符';
    return{title:T,prompt:`${thTsH(k)} 拍，以哪一種音符為一${is68?'大':''}拍？${stf}`,one:true,options:txt([[a,1],...['四分音符','八分音符','二分音符','附點四分音符','全音符'].filter(v=>v!==a).slice(0,3).map(v=>[v,0])]),explain:ex};}
  if(ty==='top')return{title:T,prompt:`${thTsH(k)} 拍上面的數字「<b>${x.t}</b>」代表什麼？`,one:true,options:txt([[`每小節有 ${x.t} 拍`,1],[`以 ${x.t} 分音符為一拍`,0],[`每小節有 4 個小節`,0],[`每拍有 ${x.t} 個音`,0]]),explain:ex+'上面的數字表示每小節有幾拍，下面的數字表示以幾分音符為一拍。'};
  if(ty==='bot')return{title:T,prompt:`${thTsH(k)} 拍下面的數字「<b>4</b>」代表什麼？`,one:true,options:txt([['以四分音符為一拍',1],['每小節有 4 拍',0],['以八分音符為一拍',0],['每小節有 4 個小節',0]]),explain:ex+'上面的數字表示每小節有幾拍，下面的數字表示以幾分音符為一拍。'};
  const ds=thFill(keys.filter(v=>v!==k),allK,k,3);
  return{title:T,prompt:`「<b>${x.d}</b>」是哪一個拍號？`,options:shuffle([k,...ds].map(v=>({html:`<span style='font-size:2em'>${thTsH(v)}</span> 拍`,ok:v===k}))),explain:ex};
}
function thQ(level){
  const ws=String((S&&S.thWork)||'sol').split(','),w=ws[Math.floor(Math.random()*ws.length)],R=thR();
  return w==='ts'?thTsQ(level,R):w==='nr'?thNrQ(level,R):w==='rec'?thRecQ(level,R):thSolQ(level,R);
}
function showThHelp(){
  const R=thR(),ws=String((S&&S.thWork)||'sol').split(',');
  let h='';
  if(ws.includes('sol')||ws.includes('rec'))h+=`<h3>🎵 五線譜上的唱名</h3><div style='overflow-x:auto'>${thStaff(TH_NAMES.map((n,i)=>({s:i,dur:'q',label:n.replace('高音','高')})),{labels:true,k:1.05,step:40})}</div>`;
  if(ws.includes('nr'))h+=`<h3>♩ 音符與休止符（四分音符為一拍）</h3><div class='thhelpnr'>${TH_NR.map(o=>`<div>${thNR(o.k,{k:.9})}<b>${o.n}</b><small>${thBeatTxt(o.b)}</small></div>`).join('')}</div>`;
  if(ws.includes('rec'))h+=`<h3>🪈 直笛指法（${R.fs==='g'?'德式':'英式（巴洛克）'}）</h3><div class='thhelpfg'>${R.rec.map(s=>`<div>${thFsvg(s,R.fs,{k:.55})}<b>${TH_NAMES[s]}</b></div>`).join('')}</div>`;
  if(ws.includes('ts'))h+=`<h3>🎼 拍號</h3><p>上面的數字：<b>每小節有幾拍</b>；下面的數字：<b>以幾分音符為一拍</b>。</p><table class='rank'><tr><th>拍號</th><th>意思</th><th>強弱</th></tr>${TH_TS.map(x=>`<tr><td style='font-size:1.5em'>${thTsH(x.k)}</td><td>${x.d}</td><td>${x.sw}</td></tr>`).join('')}</table>`;
  modal({manual:true,title:'📖 基本樂理小百科',html:`<div class='ophelp'>${h}</div>`,buttons:[{label:'關閉',v:1,cls:'primary'}]});
}

/* ---------- 反復記號：三種題型隨機 ---------- */
function repQ(level){
  const r=Math.random(),p=level===1?[.4,.45]:[.25,.55];
  if(r<p[0])return symbolQ(level);
  if(r<p[0]+p[1])return orderQ(level);
  return countQ(level);
}
