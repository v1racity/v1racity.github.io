/*
 * LIQUIDMUSIC · проекты: полное сохранение (песня, обложка, фото, шрифт, настройки) на этом устройстве.
 * Хранилище IndexedDB: в отличие от localStorage, вмещает большие файлы.
 */
const SLIDERS=['sp','shk','intro','outro','mpow','mfl','mcs','mps','psz','bbl','bdm'];
let dbP=null,curProj=null;
const idb=()=>dbP||(dbP=new Promise((ok,no)=>{const r=indexedDB.open('liquidmusic',1);
  r.onupgradeneeded=()=>r.result.createObjectStore('projects',{keyPath:'id'});
  r.onsuccess=()=>ok(r.result);r.onerror=()=>{dbP=null;no(r.error)}}));
const tx=async(mode,fn)=>{const db=await idb();return new Promise((ok,no)=>{const t=db.transaction('projects',mode),q=fn(t.objectStore('projects'));
  t.oncomplete=()=>ok(q.result);t.onerror=t.onabort=()=>no(t.error||q.error)})};
/* старые проекты (без файлов) переносим в новое хранилище один раз */
async function migrate(){
  let old=[];try{old=JSON.parse(localStorage.ng_proj||'[]')}catch{}
  if(!old.length)return;
  for(const [i,x] of old.entries())await tx('readwrite',s=>s.put({id:'old'+i,ts:i,name:x.name||'Без названия',tpl:x.tpl,old:x}));
  localStorage.removeItem('ng_proj')}

/* ───────── сохранение ───────── */
function collect(name){
  const val={};SLIDERS.forEach(k=>val[k]=$('#'+k).value);
  const txt={};$$('[data-k]').forEach(e=>txt[e.dataset.k]=e.textContent);
  const user=gal.filter(g=>g.blob);
  return{name,ts:Date.now(),tpl,fmt,pos,val,txt,loop:loopOn,volume:volLevel,start:$('#st').value,end:$('#en').value,bgc:$('#bgc').value,
    moments:moments.map(m=>({...m})),glass:{...G},fx:fxClone(FX),
    bgSel:galSel,bgn:BUILTIN_BG,bgFiles:user.map(g=>g.blob),
    song:songFile,cover:coverFile,font:FONTS[fi].blob?{name:FONTS[fi].name,blob:FONTS[fi].blob}:null,fontIndex:fi}}
function saveProj(){
  const d=$('#nm'),i=$('#nmi');
  i.value=curProj?curProj.name:($('[data-k=title]').textContent.trim()||'Мой проект');
  $('#nmcopy').hidden=!curProj;$('#nmok').textContent=curProj?'Перезаписать':'Сохранить';$('#nmer').textContent='';
  d.hidden=false;i.focus();i.select()}
async function doSave(copy){
  const name=$('#nmi').value.trim();if(!name)return $('#nmer').textContent='Напишите название.';
  const id=!copy&&curProj?curProj.id:'p'+Date.now()+Math.random().toString(36).slice(2,6);
  $$('#nm button').forEach(b=>b.disabled=true);
  try{
    navigator.storage&&navigator.storage.persist&&navigator.storage.persist().catch(()=>{});
    await tx('readwrite',s=>s.put({id,...collect(name)}));
    curProj={id,name};$('#nm').hidden=true;toast('Проект «'+name+'» сохранён')
  }catch(e){console.error(e);$('#nmer').textContent=e&&e.name=='QuotaExceededError'?'На устройстве не хватает места. Удалите старые проекты.':'Не удалось сохранить. В приватном режиме браузера сохранение не работает.'}
  $$('#nm button').forEach(b=>b.disabled=false)}

/* ───────── список, открытие, удаление ───────── */
async function showProj(){
  const box=$('#prj');let list=[];
  try{await migrate();list=(await tx('readonly',s=>s.getAll())).sort((a,b)=>b.ts-a.ts)}catch(e){console.error(e)}
  if(!list.length){box.innerHTML=`<div class="empty dim">${ic('folder',40)}<b>Проектов пока нет</b><span>Нажмите «Сохранить» в редакторе, и проект появится здесь.</span></div>`;return}
  box.innerHTML=list.map((p,i)=>`<div class="glass sh proj" style="--i:${i}"><span><b>${esc(p.name)}</b><small class="dim">${NAMES[p.tpl]}${p.old?' · без песни и обложки':' · '+new Date(p.ts).toLocaleDateString('ru',{day:'numeric',month:'short'})}</small></span><button class="btn" data-open="${p.id}">Открыть</button><button class="btn danger-b" data-del="${p.id}">Удалить</button></div>`).join('')}
$('#prj').addEventListener('click',async e=>{
  const o=e.target.closest('[data-open]'),d=e.target.closest('[data-del]');
  if(o)openProj(o.dataset.open);
  if(d){                                   // удаление в два нажатия, чтобы не стереть случайно
    if(!d.dataset.sure){d.dataset.sure=1;d.textContent='Точно удалить?';setTimeout(()=>{delete d.dataset.sure;d.textContent='Удалить'},3000);return}
    await tx('readwrite',s=>s.delete(d.dataset.del));if(curProj&&curProj.id==d.dataset.del)curProj=null;showProj();toast('Проект удалён')}});
const loadImg=src=>new Promise(ok=>{const im=new Image();im.onload=()=>ok(im);im.onerror=()=>ok(null);im.src=src});
async function openProj(id){
  const p=await tx('readonly',s=>s.get(id));if(!p)return toast('Проект не найден');
  clearMedia();
  const o=p.old||p;openEd(p.tpl);curProj={id,name:p.name};
  $$('[data-k]').forEach(e=>e.textContent=(o.txt||{})[e.dataset.k]||'');fmt=o.fmt||'1/1';
  if(o.glass)setG(o.glass);
  if(o.fx)for(const k in FX)Object.assign(FX[k],o.fx[k]);else FX.sway.on=false;
  if(p.old){$('#bgc').value=o.bg;moments=normMoments(o.moments);if(o.intro!=null){$('#intro').value=o.intro;$('#outro').value=o.outro}
    if(o.bgs!=null){$('#bbl').value=o.bl;$('#bdm').value=o.dm;pickBg(o.bgs)}}
  else{
    SLIDERS.forEach(k=>{if(p.val[k]!=null)$('#'+k).value=p.val[k]});
    $('#bgc').value=p.bgc;moments=normMoments(p.moments);
    loopOn=p.loop;$('#loopc').checked=loopOn;$('#brep').classList.toggle('on',loopOn);
    volLevel=p.volume;vol&&(vol.gain.value=volLevel);$('#vlr').value=volLevel;
    p.bgFiles.forEach(f=>gal.push({src:URL.createObjectURL(f),blob:f}));pickBg(p.bgSel>=(p.bgn||3)?p.bgSel+BUILTIN_BG-(p.bgn||3):p.bgSel);
    if(p.cover)await setCoverFile(p.cover);
    if(p.font){const i=await addFont(p.font.blob,p.font.name);if(i>=0)await pickF(i)}else await pickF(p.fontIndex<BUILTIN_FONTS?p.fontIndex:0);
    if(p.song)await loadSong(p.song,{start:p.start,end:p.end});
  }
  if(!o.fx||!o.fx.chips)FX.chips.list=[['wave','Lossless'],...['chip1','chip2'].map(k=>(o.txt||{})[k]).filter(Boolean).map(t=>['none',t])];
  pos=o.pos||0;$('#sp').oninput();$('#shk').oninput();$('#psz').oninput();
  $$('#edit input[type=range]').forEach(fillR);upBg();upIO();
  const keep=pos;setFmt();pos=keep;drawMoments();fxUI()}
