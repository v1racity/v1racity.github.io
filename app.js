"use strict";
const API="https://neiro.yapusijusi.workers.dev";
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),sm=x=>x*x*(3-2*x);

/* ───────── иконки (SVG, без эмодзи) ───────── */
const P={heart:'M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.500 3c-1.800 0-3 .5-4.500 2-1.500-1.500-2.700-2-4.500-2A5.500 5.500 0 0 0 2 8.500c0 2.300 1.500 4 3 5.500l7 7z',plus:'M12 5v14M5 12h14',minus:'M5 12h14',x:'M18 6 6 18M6 6l12 12',chevd:'m6 9 6 6 6-6',chevl:'m15 18-6-6 6-6',more:'M5 12h.01M12 12h.01M19 12h.01',shuffle:'M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5',prev:'M19 20 9 12l10-8zM5 19V5',next:'m5 4 10 8-10 8zM19 5v14',play:'M7 4v16l13-8z',pause:'M7 4h3.500v16H7zM13.500 4H17v16h-3.500z',repeat:'m17 2 4 4-4 4M3 11v-1a4 4 0 0 1 4-4h14M7 22l-4-4 4-4M21 13v1a4 4 0 0 1-4 4H3',vol0:'M11 5 6 9H2v6h4l5 4z',vol1:'M11 5 6 9H2v6h4l5 4zM15.500 8.500a5 5 0 0 1 0 7',airplay:'M5 17H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-1M12 15l5 6H7z',lyrics:'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z',queue:'M21 15V6M18.500 18a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5zM12 12H3M16 6H3M12 18H3',check:'M20 6 9 17l-5-5',wave:'M2 10v3M6 6v11M10 3v18M14 8v8M18 5v14M22 10v3',waveform:'M2 10v3M6 6v11M10 3v18M14 8v8M18 5v14M22 10v3',sun:'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v2M12 20v2M4.900 4.900l1.400 1.400M17.700 17.700l1.400 1.400M2 12h2M20 12h2M6.300 17.700l-1.400 1.400M19.100 4.900l-1.400 1.400',music:'M9 18V5l12-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM21 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0z',image:'M3 3h18v18H3zM9 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM21 15l-5-5L5 21',download:'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3',folder:'M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.900a2 2 0 0 1-1.700-.9l-.8-1.200A2 2 0 0 0 7.900 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2z',send:'m22 2-7 20-4-9-9-4zM22 2 11 13',link:'M10 13a5 5 0 0 0 7.500.5l3-3a5 5 0 0 0-7-7l-1.700 1.700M14 11a5 5 0 0 0-7.500-.5l-3 3a5 5 0 0 0 7 7l1.700-1.700',at:'M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0zM16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8'};
P.type='M4 7V4h16v3M9 20h6M12 4v16';P.grid='M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z';P.wifi='M5 12.500a10 10 0 0 1 14 0M8.500 16a5 5 0 0 1 7 0M12 20h.01';P.layout='M3 3h18v18H3zM3 9h18M9 21V9';P.drop='M12 2.700 5.600 9.100a9 9 0 1 0 12.800 0z';
P.bolt='M13 2 3 14h9l-1 8 10-12h-9z';P.user='M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z';P.logout='M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9';
const FILL=['play','pause','prev','next','vol0','vol1'];
const ic=(n,s)=>`<svg ${s?`style="width:${s}px;height:${s}px"`:''} width="20" height="20" viewBox="0 0 24 24" fill="${FILL.includes(n)?'currentColor':'none'}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${P[n]}"/></svg>`;
const fillIcons=r=>(r||document).querySelectorAll('[data-i]').forEach(e=>{e.innerHTML=ic(e.dataset.i)});
fillIcons();
document.documentElement.dataset.t=localStorage.ng_t||'d';document.documentElement.dataset.theme=document.documentElement.dataset.t=='l'?'light':'dark';

function toast(m){const t=document.createElement('div');t.className='toast';t.textContent=m;document.body.appendChild(t);setTimeout(()=>t.classList.add('out'),1900);setTimeout(()=>t.remove(),2500)}
const fm2=t=>{t=Math.max(0,t);return Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0')};
const fm3=fm2;
/* «1:05», «1.05», «1 05» или «105» → секунды; короткое число без разделителя («45») — это секунды */
const parseT=v=>{v=String(v).trim();let p=v.split(/[^0-9]+/).filter(Boolean);
 if(!p.length)return NaN;if(p.length<2&&p[0].length>2&&v===p[0])p=[p[0].slice(0,-2),p[0].slice(-2)];
 return p.length<2?+p[0]:+p[0]*60+ +p[1]};
const fillR=r=>r.style.setProperty('--p',((r.value-(r.min||0))/((r.max||100)-(r.min||0))*100)+'%');
document.addEventListener('input',e=>{if(e.target.type=='range')fillR(e.target)},true);

/* ───────── жидкое стекло интерфейса (Glisse) ───────── */
const UID={bend:2.2,edge:22,dispersion:.35,zoom:1,blur:0,fill:0,rim:0};
const UIS=[['bend','Сила преломления',0,4,.05],['edge','Ширина края, px',0,60,1],['dispersion','Цветная кайма',0,2,.05],['zoom','Увеличение',.8,1.5,.01],['blur','Размытие, px',0,20,.5],['fill','Заливка (прозрачность)',0,.3,.01],['rim','Блик на ободе',0,1,.05]];
let UI={...UID};try{UI={...UID,...JSON.parse(localStorage.lm_ui2||'{}')}}catch{}
/* телефоны и планшеты: лёгкий редактор без шейдера стекла (в MP4 стекло остаётся полным) */
const LITE=matchMedia('(max-width:860px),(pointer:coarse)').matches;
if(LITE)document.documentElement.classList.add('lite');
const mountLG=e=>{if(LITE)return;if(!e._lg&&window.LG)e._lg=LG.mount(e,{...UI})};
let TB,DM,EM;
function syncRoot(){const r=document.documentElement.style;r.setProperty('--lg-glass-bend',UI.bend);r.setProperty('--lg-glass-dispersion',UI.dispersion);r.setProperty('--lg-rim-shine',UI.rim)}
function applyUI(){syncRoot();$$('[data-lg]').forEach(e=>e._lg&&e._lg.update({...UI}));[TB,DM,EM].forEach(x=>x&&x.redraw())}
$('#uis').innerHTML=UIS.map(([k,n,a,b,st])=>`<label>${n}<b id="uv_${k}"></b></label><input type="range" id="ui_${k}" min="${a}" max="${b}" step="${st}">`).join('');
function syncUI(){UIS.forEach(([k])=>{const r=$('#ui_'+k);r.value=UI[k];fillR(r);$('#uv_'+k).textContent=(+UI[k]).toFixed(2)})}
UIS.forEach(([k])=>$('#ui_'+k).oninput=e=>{UI[k]=+e.target.value;$('#uv_'+k).textContent=(+e.target.value).toFixed(2);try{localStorage.lm_ui2=JSON.stringify(UI)}catch{}applyUI()});
function openUI(){closeInbox();$('#uiset').hidden=false;mountLG($('#uiset'));syncUI();palUI()}
function closeUI(){$('#uiset').hidden=true}
function resetUI(){UI={...UID};try{localStorage.removeItem('lm_ui2')}catch{}syncUI();applyUI()}
syncRoot();
/* лёгкий док для телефонов: обычные кнопки вместо шейдерных */
function liteDock(){
  const t=$('#tabbar'),m=$('#dmenu');
  t.innerHTML=[['grid','Шаблоны'],['folder','Проекты']].map(([i,n],k)=>`<button class="${k?'':'on'}">${ic(i)}<span>${n}</span></button>`).join('');
  const b=[...t.children];b.forEach((x,k)=>x.onclick=()=>setTab(k));
  m.innerHTML=`<button aria-label="Сменить тему">${ic('sun')}</button><button aria-label="Telegram">${ic('send')}</button>`;
  m.children[0].onclick=theme;m.children[1].onclick=()=>window.open('https://t.me/neirosamka','_blank','noopener');
  TB={set:v=>b.forEach((x,k)=>x.classList.toggle('on',String(k)==v)),redraw(){}}}
function mountDock(){
  if(TB)return;if(LITE)return liteDock();if(!window.LG)return;
  TB=LG.mountTabBar($('#tabbar'),{label:'Разделы',value:'0',items:[{value:'0',label:'Шаблоны',d:P.grid},{value:'1',label:'Проекты',d:P.folder}],onChange:v=>setTab(+v)});
  DM=LG.mountMenu($('#dmenu'),{label:'Меню',align:'end',items:[
    {label:'Сменить тему',d:P.sun,onSelect:()=>theme({clientX:innerWidth/2,clientY:innerHeight-60})},
    {label:'Оформление сайта',d:P.drop,onSelect:openUI},
    {label:'Профиль и сообщения',d:P.user,onSelect:openInbox},
    {label:'Telegram',d:P.send,onSelect:()=>window.open('https://t.me/neirosamka','_blank','noopener')}]})}
function mountEdMenu(){
  if(EM||LITE||!window.LG)return;
  EM=LG.mountMenu($('#edmenu'),{label:'Ещё',align:'end',items:[
    {label:'Сохранить проект',d:P.folder,onSelect:saveProj},
    {label:'Сохранить в MP4',d:P.download,onSelect:exp},
    {label:'Сбросить стекло плеера',d:P.drop,onSelect:resetG}]})}

/* ───────── навигация ───────── */
function go(v){
  if(v!='edit'&&!au.paused){au.pause();setPlayUI(false)}
  $$('.view').forEach(e=>e.hidden=e.id!=v);$('#dock').hidden=v!='home';
  usePalette();
  const el=$('#'+v),an=v=='home'?'intro':'in';el.classList.remove(an);void el.offsetWidth;el.classList.add(an);
  if(an=='intro'){clearTimeout(go.t);go.t=setTimeout(()=>el.classList.remove('intro'),2200)}
  $('#dock').classList.toggle('late',v=='home');
  closeUI();closeInbox();$$('#'+v+' [data-lg]').forEach(mountLG);if(v=='home'){mountDock();setTimeout(homePoll,800)}if(v=='edit')mountEdMenu();
}
function seg(el,cb){const b=[...el.querySelectorAll('button')];el.style.setProperty('--n',b.length);const sel=i=>{el.style.setProperty('--i',i);b.forEach((x,j)=>x.classList.toggle('on',i==j))};b.forEach((x,i)=>x.onclick=()=>{sel(i);cb&&cb(i)});sel(0);return sel}

/* ───────── вход, регистрация, сообщения, админка ───────── */
const ls=localStorage;
['ng_ok','ng_key','ng_code','ng_last','ng_lkey','lm_acc','lm_seen'].forEach(k=>{if(!ls.lm_v2)ls.removeItem(k)});ls.lm_v2=1;
const DEV=ls.lm_dev||(document.cookie.match(/lm_dev=(\w+)/)||[])[1]||crypto.randomUUID().replace(/-/g,'');
ls.lm_dev=DEV;document.cookie='lm_dev='+DEV+';max-age=63072000;path=/;SameSite=Lax';
function fpr(){const c=document.createElement('canvas'),x=c.getContext('2d'),g=document.createElement('canvas').getContext('webgl'),e=g&&g.getExtension('WEBGL_debug_renderer_info');
  x.font='16px serif';x.fillText('liquid ♫ 😀',2,20);
  const s=[c.toDataURL(),e&&g.getParameter(e.UNMASKED_RENDERER_WEBGL),screen.width,screen.height,devicePixelRatio,navigator.hardwareConcurrency,navigator.platform,Intl.DateTimeFormat().resolvedOptions().timeZone].join();
  let h=2166136261;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);return(h>>>0).toString(16)}
const FP=fpr();
function blocked(){document.body.innerHTML='<div style="position:fixed;inset:0;display:grid;place-items:center;background:#000;color:#fff;font:600 22px sans-serif">Доступ закрыт навсегда.</div>';for(let i=setTimeout(()=>{});i;i--)clearTimeout(i)}
async function api(p,b){const r=await fetch(API+p,{method:b?'POST':'GET',headers:{'content-type':'application/json','x-dev':DEV,'x-fp':FP,authorization:'Bearer '+(ls.lm_token||'')},body:b&&JSON.stringify(b)}),d=await r.json();
  if(d.error=='banned')blocked();return d}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const acc=()=>{try{return JSON.parse(ls.lm_acc||'{}')}catch{return{}}};
const ERR={format:'Ник: 3–20 латинских букв, цифр, _ или точка. Пароль от 6 символов.',taken:'Этот ник уже занят.',wrong:'Неверный ник или пароль.',code:'Неверный код.',expired:'Код устарел, начните заново.','too fast':'Слишком много попыток, подождите 10 минут.'};
let pendId='',pendTimer=0;
ERR.nosub='Вход отменён: вы не подписаны на канал @neirosamka.';ERR.subfail='Не удалось проверить подписку. Попробуйте позже.';
ERR.badtg='Вход отменён: некорректный юзернейм Telegram.';ERR.user='Вход отменён: юзернейм не совпадает с вашим Telegram. Нажмите «Назад» и исправьте.';
async function auth(path,body){$('#er').textContent='';
  try{const d=await api(path,body);
    if(d.token){ls.lm_token=d.token;newApp();await enter();return}
    if(d.id){pendId=d.id;$('#f').hidden=true;$('#w').hidden=false;$('#bot').href=d.link;clearInterval(pendTimer);
      pendTimer=setInterval(async()=>{try{const s=await api('/pend',{id:pendId});$('#er').textContent=ERR[s.error]||''}catch{}},3000);return}
    $('#er').textContent=ERR[d.error]||'Не получилось. Попробуйте ещё раз.'}catch{$('#er').textContent='Нет связи с сервером.'}}
let authMode='start';
const MODES={start:['Доступ к студии','Уже есть аккаунт? Войдите. Если нет, создайте его: это займёт минуту.'],
  login:['Вход','Введите ник и пароль, которые указали при регистрации.','Войти','Нет аккаунта? Регистрация'],
  reg:['Регистрация','Подпишитесь на @neirosamka, заполните поля и получите код в боте.','Получить код','Уже есть аккаунт? Войти']};
function showMode(m){authMode=m;const[t,h,go_,sw]=MODES[m];$('#aut').textContent=t;$('#auh').textContent=h;$('#aub').textContent=go_||'';$('#aus').textContent=sw||'';
  $('#f').dataset.mode=m;$('#pass').autocomplete=m=='reg'?'new-password':'current-password';$('#er').textContent='';$('#pass').value=$('#pass2').value=''}
function doAuth(){if(authMode=='reg'&&$('#pass').value!==$('#pass2').value)return $('#er').textContent='Пароли не совпадают.';
  submitAuth(authMode=='reg'?'/register':'/login')}
const submitAuth=p=>auth(p,{nick:$('#nick').value,pass:$('#pass').value,user:$('#tguser').value});
const sendCode=()=>auth('/verify',{id:pendId,code:$('#code').value.trim()});
function newApp(){clearInterval(pendTimer);$('#f').hidden=false;$('#w').hidden=true;$('#er').textContent='';$('#pass').value=$('#code').value=''}
async function enter(){const d=await api('/check');
  if(!d.me){delete ls.lm_token;delete ls.lm_acc;go('apply');$('#er').textContent=ERR[d.error]||'';return}
  ls.lm_acc=JSON.stringify(d.me);$('#admbtn').hidden=!d.me.owner;go('home')}
function logout(){api('/logout',{}).catch(()=>{});['lm_token','lm_acc','lm_seen'].forEach(k=>ls.removeItem(k));$('#adm').hidden=true;newApp();showMode('start');AD=null;go('apply');toast('Вы вышли из аккаунта')}
function setBadge(n){const u=Math.max(0,n-(+ls.lm_seen||0)),b=$('#badge');b.hidden=!u;b.textContent=u>9?'9+':u}
async function homePoll(){if(!ls.lm_token||$('#home').hidden)return;
  try{const d=await api('/check');if(d.ok&&!d.me){logout();$('#er').textContent=ERR[d.error]||'';return}if(d.me){if(!$('#inbox').hidden)loadThread();else setBadge(d.n)}}catch{}}
setInterval(homePoll,12000);
function openInbox(){closeUI();const e=$('#inbox'),a=acc();e.hidden=false;mountLG(e);$('#acc').innerHTML=`Учётная запись <b>${esc(a.id)}</b><br>Ник: ${esc(a.nick)}`;loadThread()}
function closeInbox(){const e=$('#inbox');if(e){e.hidden=true;delAsk(false)}}
function delAsk(on){$('#delbox').hidden=!on;$('#delask').hidden=on;$('#delgo').disabled=false}
async function deleteAcc(){try{const d=await api('/delete',{});if(d.error)return toast(d.error=='owner'?'Аккаунт владельца удалить нельзя':'Не удалось удалить');closeInbox();logout();toast('Аккаунт удалён')}catch{toast('Нет связи с сервером.')}}
addEventListener('keydown',e=>{if(e.key=='Escape'){closeUI();closeInbox()}});
addEventListener('pointerdown',e=>{if(!e.target.closest('.uiset,.sb,.dock,.ov,.clrbtn')){closeUI();closeInbox()}});
async function loadThread(){try{const m=(await api('/thread')).msgs||[],t=$('#thr');
  t.innerHTML=m.length?m.map(x=>`<div class="m ${x.owner?'':'me'}">${esc(x.text)}<small>${x.owner?'Студия':'Вы'} · ${new Date(x.ts).toLocaleString('ru')}</small></div>`).join(''):'<div class="empty2 dim">Сообщений пока нет.</div>';
  ls.lm_seen=m.length;setBadge(m.length);t.scrollTop=t.scrollHeight}catch{}}
async function sendFb(){const i=$('#fbt'),t=i.value.trim();if(!t)return;try{if((await api('/feedback',{text:t})).ok){i.value='';loadThread()}}catch{toast('Не удалось отправить')}}
let AD=null,adTab=0,adQ='',adOpen=0;
async function openAdmin(){$('#adm').hidden=false;if(!AD)$('#admb').innerHTML='<p class="dim">Загрузка…</p>';
  try{const d=await api('/admin');if(!d.users)throw 0;AD=d;adDraw()}catch{$('#admb').innerHTML='<p class="dim">Не удалось загрузить.</p>'}}
function adDraw(){
  $('#admstat').innerHTML=[['Всего',AD.users.length],['Сегодня',AD.users.filter(u=>new Date(u.at).toDateString()==new Date().toDateString()).length],['Забанено',AD.users.filter(u=>u.banned).length]].map(([n,v])=>`<div><b>${v}</b>${n}</div>`).join('');
  $$('#admtabs button').forEach((x,i)=>x.classList.toggle('on',i==adTab));$('#admq').hidden=adTab!=0;adList()}
function adList(){
  const b=(t,on,c='')=>`<button class="btn sm ${c}" onclick="${on}">${t}</button>`;
  const reply=id=>adOpen==id?`<textarea id="adr" rows="2" maxlength="500" placeholder="Ответ…"></textarea>${b('Отправить',`adAct('reply',${id},this)`,'main')}`:'';
  let h='';
  if(adTab==0)h=AD.users.filter(u=>u.nick.includes(adQ)).map(u=>`<div class="adc"><b>${esc(u.nick)}</b>${u.banned?' <em>бан</em>':''}<small>${esc(u.ip)} · ${new Date(u.at).toLocaleDateString('ru')}</small>${u.nick=='v1racity'?'<small>Владелец</small>':`<div>${b('Написать',`adReply(${u.id})`)}${b(u.banned?'Разбанить':'Забанить',`adAct('${u.banned?'unblock':'block'}',${u.id},this)`)}${b('Удалить',`adAct('delete',${u.id},this)`,'danger-b')}</div>${reply(u.id)}`}</div>`).join('');
  if(adTab==1){const seen={};h=AD.msgs.map(m=>{const first=!seen[m.uid];seen[m.uid]=1;return`<div class="adc"><b>${m.owner?'Вы → ':''}${esc(m.nick)}</b><p>${esc(m.text)}</p>${first?b('Ответить',`adReply(${m.uid})`)+reply(m.uid):''}</div>`}).join('')}
  if(adTab==2)h=AD.bans.map(x=>`<div class="adc"><b>${esc(x.why)}</b><small>${esc(x.v)}</small><button class="btn sm" data-v="${esc(x.v)}" onclick="adAct('unban',0,this)">Снять</button></div>`).join('');
  $('#admb').innerHTML=h||'<p class="dim">Пусто.</p>'}
function adReply(id){adOpen=adOpen==id?0:id;adList();$('#adr')?.focus()}
async function adAct(act,uid,el){
  if((act=='block'||act=='delete')&&!el.dataset.sure){el.dataset.sure=1;el.textContent='Точно?';return}
  const text=$('#adr')?.value.trim();if(act=='reply'&&!text)return;el.disabled=true;
  try{await api('/admin/act',{act,uid,v:el.dataset.v,text});if(act=='reply')adOpen=0;toast('Готово');await openAdmin()}catch{el.disabled=false;toast('Нет связи')}}

/* ───────── лента шаблонов, стекло при прокрутке ───────── */
let scT=0;
addEventListener('scroll',()=>{document.documentElement.classList.add('scrolling');clearTimeout(scT);scT=setTimeout(()=>document.documentElement.classList.remove('scrolling'),180)},{capture:true,passive:true});
const ribbon=d=>$('#grid').scrollBy({left:d*$('#grid').clientWidth*.8,behavior:'smooth'});
$('#grid').addEventListener('wheel',e=>{const g=e.currentTarget,max=g.scrollWidth-g.clientWidth;
  if(Math.abs(e.deltaY)>Math.abs(e.deltaX)&&(e.deltaY<0?g.scrollLeft>0:g.scrollLeft<max-1)){e.preventDefault();g.scrollLeft+=e.deltaY}},{passive:false});

/* волна от нажатия */
addEventListener('pointerdown',e=>{const t=e.target.closest('.btn,#grid .ico');if(!t)return;
  const r=t.getBoundingClientRect(),d=Math.max(r.width,r.height)*2.2,w=document.createElement('span');w.className='wave';
  w.style.cssText=`width:${d}px;height:${d}px;left:${e.clientX-d/2}px;top:${e.clientY-d/2}px`;
  document.body.append(w);const q=Math.min(r.height/2,parseFloat(getComputedStyle(t).borderRadius)||0);
  w.style.clipPath=`inset(${r.top-e.clientY+d/2}px ${e.clientX+d/2-r.right}px ${e.clientY+d/2-r.bottom}px ${r.left-e.clientX+d/2}px round ${q}px)`;
  w.animate([{opacity:.35,transform:'scale(.15)'},{opacity:0,transform:'scale(1)'}],{duration:550,easing:'ease-out'}).onfinish=()=>w.remove()},{passive:true});

/* ───────── тема ───────── */
function theme(e){
  const t=document.documentElement.dataset.t=='l'?'d':'l',set=()=>{document.documentElement.dataset.t=t;document.documentElement.dataset.theme=t=='l'?'light':'dark';localStorage.ng_t=t;bgL=null};
  if(!document.startViewTransition)return set();
  const x=e.clientX,y=e.clientY,r=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));
  document.startViewTransition(set).ready.then(()=>document.documentElement.animate({clipPath:[`circle(0 at ${x}px ${y}px)`,`circle(${r}px at ${x}px ${y}px)`]},{duration:900,easing:'cubic-bezier(.7,0,.2,1)',pseudoElement:'::view-transition-new(root)'}));
}

/* ───────── главная ───────── */
const NAMES=['Split layout','Centered artwork','Reversed split','Mini artwork'],SUBS=['обложка слева','обложка по центру','обложка справа','компактный'];
const pv=n=>{const c='<rect rx="7" fill="currentColor" fill-opacity=".55"',L=(x,y,w,o=.5)=>`<rect x="${x}" y="${y}" width="${w}" height="5" rx="2.500" fill="currentColor" opacity="${o}"/>`;
 return `<svg class="pv" viewBox="0 0 100 100"><rect x="6" y="6" width="88" height="88" rx="18" fill="currentColor" opacity=".1" stroke="currentColor" stroke-opacity=".4"/>`+[
 `${c} x="14" y="20" width="34" height="34"/>${L(54,24,32)}${L(54,34,22)}${L(14,64,72)}${L(30,78,40,.8)}`,
 `${c} x="34" y="14" width="32" height="32"/>${L(14,54,50)}${L(14,64,32)}${L(14,78,72)}${L(30,86,40,.8)}`,
 `${c} x="52" y="20" width="34" height="34"/>${L(14,24,32)}${L(14,34,22)}${L(14,64,72)}${L(30,78,40,.8)}`,
 `${c} x="14" y="16" width="20" height="20"/>${L(40,20,44)}${L(40,30,28)}${L(14,52,72)}${L(14,66,72)}${L(30,80,40,.8)}`][n]+'</svg>'};
$('#grid').innerHTML=NAMES.map((n,i)=>`<div class="ap" style="--i:${i}"><div class="ico glass sh" onclick="openEd(${i})">${pv(i)}</div><span>${n}<small>${SUBS[i]}</small></span></div>`).join('');
function setTab(i){$('#tpl').hidden=i!=0;$('#prj').hidden=i!=1;TB&&TB.set(String(i));const e=$(i?'#prj':'#tpl');e.classList.remove('in');void e.offsetWidth;e.classList.add('in');if(i==1)showProj();$$('#tpl [data-lg]').forEach(mountLG)}
function tick(){const d=new Date(),t=d.toLocaleTimeString('ru',{hour:'2-digit',minute:'2-digit'});$('#sbt').textContent=t;$('#clk').textContent=t;$('#dt').textContent=d.toLocaleDateString('ru',{weekday:'long',day:'numeric',month:'long'})}tick();setInterval(tick,20000);
/* ───────── состояние редактора ───────── */
let tpl=0,fmt='1/1',pos=0,dragging=0,cvImg=null,bc=null;
const au=new Audio();au.preservesPitch=false;au.preload='auto';
let ac,an,buf,tbuf,fade,vol,volLevel=.7;
let abuf=null,peaks=null,peakTimer=0,live=0,vis=1,prevT=0,flash=0,loopOn=false,needG=false,plLG=null,moments=[];
const NB=96,PH=Array.from({length:NB},(_,i)=>.22+.78*Math.abs(Math.sin(i*1.7)*Math.cos(i*.53)));
const sc=$('#sc'),sx=sc.getContext('2d',{alpha:false}),pcv=$('#pcv'),px=pcv.getContext('2d'),pw=$('#pw'),stage=$('#stage');
const IN=()=>+$('#intro').value,OUT=()=>+$('#outro').value,A0=()=>parseT($('#st').value)||0,B0=()=>parseT($('#en').value)||0;
let pl,wvc,wvx,knob,eTc,eTd,SW=[],wvwEl;

/* настройки стекла плеера (всё это уходит в Glass как CSS-переменные) */
const GDEF={variant:'clear',bend:2.2,edge:34,zoom:1,dispersion:.8,blur:0,saturate:1.1,fill:.03,rim:.85,tint:''};
const GPRE=[
 ['iOS 26',{}],
 ['Хрусталь',{bend:3,edge:42,zoom:1.05,dispersion:1,fill:.02,rim:1}],
 ['Линза',{bend:1.7,edge:60,zoom:1.29,dispersion:1.4,saturate:1,fill:.03,rim:.9}],
 ['Матовое',{variant:'regular',bend:1.1,edge:22,zoom:1,dispersion:.1,blur:14,saturate:1.3,fill:.1,rim:.6}],
 ['Лёд',{bend:.9,edge:18,zoom:1,dispersion:0,blur:6,saturate:1.4,fill:.14,rim:.7,tint:'#9ec9ff'}]];
const GSL1=[['bend','Сила преломления',0,4,.05],['edge','Ширина края, px',0,90,1],['zoom','Увеличение',.8,1.8,.01],['dispersion','Цветная кайма',0,2,.05]];
const GSL2=[['blur','Размытие, px',0,24,.5],['saturate','Насыщенность',.5,2,.05],['fill','Заливка (прозрачность)',0,.4,.01],['rim','Блик на ободе',0,1,.05]];
let G={...GDEF};
const gvSeg=seg($('#gvar'),i=>{G.variant=['clear','regular'][i];needG=true});
const mkSl=(box,list)=>$(box).innerHTML=list.map(([k,n,a,b,s])=>`<label>${n}<b id="gv_${k}"></b></label><input type="range" id="g_${k}" min="${a}" max="${b}" step="${s}">`).join('');
mkSl('#gsl1',GSL1);mkSl('#gsl2',GSL2);
[...GSL1,...GSL2].forEach(([k])=>$('#g_'+k).oninput=e=>{G[k]=+e.target.value;$('#gv_'+k).textContent=(+e.target.value).toFixed(2);needG=true});
$('#gtint').oninput=e=>{G.tint=e.target.value;needG=true};
$('#gpre').innerHTML=GPRE.map((p,i)=>`<button onclick="setG(GPRE[${i}][1])">${p[0]}</button>`).join('');
function setG(o){G={...GDEF,...o};
  [...GSL1,...GSL2].forEach(([k])=>{const r=$('#g_'+k);r.value=G[k];fillR(r);$('#gv_'+k).textContent=(+G[k]).toFixed(2)});
  gvSeg(G.variant=='regular'?1:0);if(G.tint)$('#gtint').value=G.tint;needG=true}
function applyGlass(){needG=false;if(!pl)return;plLG&&plLG.update(G)}
function resetG(){setG(GPRE[0][1])}

/* ───────── плеер ───────── */
function addShines(){[['#cov','shc'],['#pl','shp']].forEach(([q,id])=>{const e=$(q);if(!e||$('#'+id))return;const s=document.createElement('i');s.id=id;s.className='shn';s.innerHTML='<i></i>';e.appendChild(s)})}
function build(){
  plLG&&plLG.destroy();plLG=null;
  pw.innerHTML=`<div class="pl t${tpl}" id="pl">
  <div class="hd"><b class="cb">${ic('chevd')}</b><div class="al"><small>воспроизводится из альбома</small><span contenteditable data-k="album"></span></div><b class="cb">${ic('more')}</b></div>
  <div class="top"><div class="wv l">${'<i></i>'.repeat(28)}</div><div class="cov" id="cov" onclick="cvIn.click()">${ic('image')}</div><div class="wv r">${'<i></i>'.repeat(28)}</div>
   <div class="inf"><div class="t" contenteditable data-k="title"></div><div class="a"><span contenteditable data-k="artist"></span><u>${ic('check')}</u></div>
   <div class="ch"></div></div>
   <div class="ab"><b>${ic('plus')}</b><b>${ic('heart')}</b></div></div>
  <div class="wvw" id="wvw" data-nodrag role="slider" tabindex="0" aria-label="Перемотка"><canvas id="wvc"></canvas><i class="knob" id="knob"></i></div>
  <div class="tm"><span id="tc">0:00</span><span id="td">-0:00</span></div>
  <div class="ct" data-nodrag><b data-a="shuf">${ic('shuffle')}</b><b data-a="prev">${ic('prev')}</b><b class="pp" data-a="play" id="pb">${ic('play')}</b><b data-a="next">${ic('next')}</b><b data-a="rep" id="brep" class="${loopOn?'on':''}">${ic('repeat')}</b></div>
  <div class="vl" data-nodrag><b>${ic('airplay')}</b>${ic('vol0')}<input type="range" min="0" max="1" step=".01" value="${volLevel}" id="vlr">${ic('vol1')}<b>${ic('lyrics')}</b><b>${ic('queue')}</b></div></div>`;
  pl=$('#pl');wvwEl=$('#wvw');wvc=$('#wvc');wvx=wvc.getContext('2d');knob=$('#knob');eTc=$('#tc');eTd=$('#td');SW=$$('.wv i');
  $('#vlr').oninput=e=>{volLevel=+e.target.value;vol&&(vol.gain.value=volLevel)};fillR($('#vlr'));
  pl.onclick=e=>{const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a,c=au.currentTime;
    if(a=='play')toggle();else if(a=='prev')seekTo(c-A0()>3?A0():c-5);else if(a=='next')seekTo(c+5);else if(a=='rep'){loopOn=!loopOn;$('#loopc').checked=loopOn;b.classList.toggle('on',loopOn)}};
  scrubber(wvwEl);new ResizeObserver(fitWave).observe(wvwEl);fitWave();
  if(cvImg)setCover();else addShines();applyF();applyOutline();setPlayUI(!au.paused);needG=true;
  plLG=window.LG&&!LITE?LG.mount(pl,G):null;pl.classList.toggle('lite',LITE);
}
/* сворачивание превью: сцена уезжает за экран, но сохраняет размер, чтобы MP4 собирался как обычно */
let pvMin=false;try{pvMin=localStorage.lm_pvmin=='1'}catch{}
function setPvMin(v){pvMin=v;try{localStorage.lm_pvmin=v?'1':''}catch{}
  $('.mid').classList.toggle('min',v);$('#pvbtn').textContent=v?'Показать превью':'Свернуть';$('#pvbtn').setAttribute('aria-expanded',!v)}
setPvMin(pvMin);
function fitWave(){if(!wvc)return;const d=Math.min(2,devicePixelRatio||1);wvc.width=Math.max(2,Math.round(wvwEl.clientWidth*d));wvc.height=Math.max(2,Math.round(wvwEl.clientHeight*d))}
function setPlayUI(p){const b=$('#pb');if(b)b.innerHTML=ic(p?'pause':'play');$('#tlp').innerHTML=ic(p?'pause':'play',18);$('#tlp').setAttribute('aria-label',p?'Пауза':'Воспроизвести')}

function openEd(t){
  tpl=t;curProj=null;moments=[];setG({});pos=0;FX=fxClone(FXDEF);shines=[];swayT=0;
  au.pause();gal.length=BUILTIN_BG;
  build();go('edit');edSeg(0);$$('#ptabs button')[0].click();
  $('#bbl').value=0;$('#bdm').value=12;pickBg(0);
  if(au.src){$('#pl').classList.add('has');seekTo(A0())}
  $$('#edit input[type=range]').forEach(fillR);upBg();upIO();setFmt();drawMoments();fxUI();
}
function leaveEd(){go('home')}
const edSeg=seg($('#ptabs'),i=>{$$('.pane').forEach((p,j)=>p.classList.toggle('on',i==j));
  const t=$('#ptabs'),b=t.querySelectorAll('button')[i];b&&t.scrollTo({left:b.offsetLeft-(t.clientWidth-b.offsetWidth)/2,behavior:'smooth'})});
const fmSeg=seg($('#fm'),i=>{fmt=['1/1','9/16','16/9'][i];setFmt()});
function setFmt(){const r={'1/1':1,'9/16':.5625,'16/9':1.7778}[fmt];stage.style.setProperty('--r',r);fmSeg(['1/1','9/16','16/9'].indexOf(fmt));pos=0;setTimeout(fit,750);fit()}
function fit(){sc.width=stage.clientWidth;sc.height=stage.clientHeight;pcv.width=innerWidth;pcv.height=innerHeight;bgL=null;rebuildBg()}
new ResizeObserver(()=>{if(!$('#edit').hidden)fit()}).observe(stage);addEventListener('resize',()=>{pcv.width=innerWidth;pcv.height=innerHeight;bgL=null});
function place(){const d=fmt=='16/9'?[pos,0]:fmt=='9/16'?[0,pos]:[0,0];
  const w=swayAt(swayT),W=pwW||(pwW=pw.offsetWidth);
  pw.style.transform=`translate(${d[0]+S.px[0]+w.x*W}px,${d[1]+S.py[0]+w.y*W}px) perspective(${W*2.6}px) rotateX(${w.rx}deg) rotateY(${w.ry}deg) rotate(${S.pr[0]+w.rz}deg) scale(${1+S.ps[0]})`;const q=ioAt(vis,frac()<.5);pw.style.transform+=` translate(${q.x*W}px,${q.y*W}px) rotate(${q.r}deg) scale(${q.s*q.sx},${q.s})`;pw.style.cursor=fmt=='1/1'?'default':'grab';pw.style.touchAction=fmt=='1/1'?'auto':'none'}
let pwW=0;new ResizeObserver(()=>pwW=pw.offsetWidth).observe(pw);
let sx0,sp0;pw.onpointerdown=e=>{if(fmt=='1/1'||e.target.isContentEditable||e.target.closest('input,[data-nodrag]'))return;dragging=1;sx0=fmt=='16/9'?e.clientX:e.clientY;sp0=pos;pw.setPointerCapture(e.pointerId)};
pw.onpointermove=e=>{if(!dragging)return;const lim=(fmt=='16/9'?stage.clientWidth-pw.offsetWidth:stage.clientHeight-pw.offsetHeight)/2;pos=Math.max(-lim,Math.min(lim,sp0+(fmt=='16/9'?e.clientX:e.clientY)-sx0))};
pw.onpointerup=()=>dragging=0;

/* ───────── скорость, интро/аутро, настройки ───────── */
$('#sp').oninput=()=>{$('#spv').textContent=(+$('#sp').value).toFixed(2)+'x';au.playbackRate=+$('#sp').value};
function upIO(){$('#v13').textContent=IN().toFixed(1)+' с';$('#v14').textContent=OUT().toFixed(1)+' с';$('#v15').textContent=(+$('#mpow').value).toFixed(1);$('#v16').textContent=Math.round($('#mfl').value*100)+'%';$('#v17').textContent=fxPct($('#mcs').value);$('#v18').textContent=fxPct($('#mps').value)}
['intro','outro','mpow','mfl','mcs','mps'].forEach(i=>$('#'+i).addEventListener('input',upIO));
$('#loopc').onchange=e=>{loopOn=e.target.checked;$('#brep')&&$('#brep').classList.toggle('on',loopOn)};

/* ───────── обложка, цвет, фон, шрифт ───────── */
function setCoverFile(f){return new Promise(ok=>{const im=new Image();im.onload=()=>{coverFile=f;cvImg=im;setCover();rebuildBg();ok(true)};im.onerror=()=>ok(false);im.src=URL.createObjectURL(f)})}
$('#cvIn').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(f&&await setCoverFile(f))toast('Обложка загружена. Фоном её можно сделать во вкладке «Фон»')};
function setCover(){const c=$('#cov');if(!c||!cvImg)return;c.style.backgroundImage=`url(${cvImg.src})`;c.innerHTML='';c.style.opacity=1;addShines();
  const t=document.createElement('canvas');t.width=t.height=1;const g=t.getContext('2d');g.drawImage(cvImg,0,0,1,1);const d=g.getImageData(0,0,1,1).data;
  $('#pl').style.setProperty('--tint',`rgba(${d[0]},${d[1]},${d[2]},.55)`)}
let LINE=false,lastBg=0,lastScroll=0;addEventListener('scroll',()=>lastScroll=performance.now(),{capture:true,passive:true});
let BUILTIN_BG=18,WC='#fff',WU='rgba(255,255,255,.34)';const BUILTIN_FONTS=4;
let bgImg=null,galSel=-1;const gal=['liquid','t4','t5','t6','t7','t8','t9','t10',...Array.from({length:10},(_,i)=>'c'+i)].map(n=>({src:`bg/${n}.jpg`}));
const CF='filter' in CanvasRenderingContext2D.prototype;  // Safari/iOS не умеет ctx.filter: там размытие делаем сами
function softBlur(x,pic,dx,dy,dw,dh,r,w,h){
  let src=document.createElement('canvas');src.width=w;src.height=h;src.getContext('2d').drawImage(pic,dx,dy,dw,dh);let cw=w,ch=h;const f=Math.max(1,r/1.4);
  while(cw>w/f&&cw>16){const n=document.createElement('canvas');n.width=Math.max(16,cw>>1);n.height=Math.max(16,ch>>1);const g=n.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(src,0,0,cw,ch,0,0,n.width,n.height);src=n;cw=n.width;ch=n.height}
  x.imageSmoothingQuality='high';x.drawImage(src,0,0,cw,ch,0,0,w,h)}
function rebuildBg(){
  const pic=galSel==-2?cvImg:galSel<0?null:bgImg,bbl=+$('#bbl').value,bdm=+$('#bdm').value;
  if(!pic||!sc.width)return bc=null;
  const w=sc.width,h=sc.height,r=w/12*bbl/40;bc=document.createElement('canvas');bc.width=w;bc.height=h;const x=bc.getContext('2d');
  const t=document.createElement('canvas');t.width=t.height=1;const tg=t.getContext('2d');tg.drawImage(pic,0,0,1,1);const c=tg.getImageData(0,0,1,1).data;
  x.fillStyle=`rgb(${c[0]},${c[1]},${c[2]})`;x.fillRect(0,0,w,h);                       // подложка, чтобы края не темнели от размытия
  const k=Math.max(w/pic.width,h/pic.height)*(1+Math.min(.12,r/Math.min(w,h)*.5)),dw=pic.width*k,dh=pic.height*k,dx=(w-dw)/2,dy=(h-dh)/2;
  if(r<1.5)x.drawImage(pic,dx,dy,dw,dh);
  else if(CF){x.filter=`blur(${r}px) saturate(1.3)`;x.drawImage(pic,dx,dy,dw,dh);x.filter='none'}
  else softBlur(x,pic,dx,dy,dw,dh,r,w,h);
  x.fillStyle=`rgba(0,0,0,${bdm/100})`;x.fillRect(0,0,w,h)}   // затемнение
/* номера фонов из старых проектов: три убранных фона заменяются фоном по умолчанию */
const oldBg=(i,n=3)=>i<0?i:i>=n?i-n+BUILTIN_BG:i<3?0:i-2;
function drawGal(){$('#gal').innerHTML=`<button class="${galSel==-1?'on':''}" onclick="pickBg(-1)">Нет</button><button class="${galSel==-2?'on':''}" onclick="pickBg(-2)">Обложка</button>`+gal.map((g,i)=>`<button class="${galSel==i?'on':''}" style="background-image:url(${g.src})" onclick="pickBg(${i})"></button>`).join('')}
function pickBg(i){galSel=i;if(i<0){bgImg=null;rebuildBg();return drawGal()}const im=new Image();im.onload=()=>{bgImg=im;rebuildBg();drawGal()};im.src=gal[i].src}
$('#bgIn').onchange=e=>{[...e.target.files].forEach(f=>gal.push({src:URL.createObjectURL(f),blob:f}));pickBg(gal.length-1);e.target.value=''};
const upBg=()=>{$('#v9').textContent=$('#bbl').value;$('#v10').textContent=$('#bdm').value+'%';rebuildBg()};$('#bbl').oninput=$('#bdm').oninput=upBg;drawGal();upBg();
const FONTS=[['Системный','-apple-system,"SF Pro Display","Inter",system-ui,sans-serif'],['Oswald','Oswald,sans-serif'],['Arial Narrow','"Arial Narrow",Arial,sans-serif'],['DS Kork','DSKork,serif']];let fi=0;
function drawF(){$('#fl').innerHTML=FONTS.map((f,i)=>`<button class="${fi==i?'on':''}" style="font-family:${f[1]}" onclick="pickF(${i})">${f[0]}</button>`).join('')}
async function pickF(i){fi=i;const n=FONTS[i][1].split(',')[0].replace(/"/g,'');try{await document.fonts.load('600 16px "'+n+'"')}catch{}applyF();drawF()}
function applyF(){const r=$('#pl');if(r)r.style.setProperty('--pf',FONTS[fi][1])}
async function addFont(blob,name){
  const have=FONTS.findIndex(f=>f.blob&&f.name==name&&f.blob.size==blob.size);if(have>=0)return have;
  try{const n='UF'+FONTS.length,ff=new FontFace(n,await blob.arrayBuffer());await ff.load();document.fonts.add(ff);
    const e=[name,n+',sans-serif'];e.name=name;e.blob=blob;FONTS.push(e);return FONTS.length-1}catch{toast('Не удалось открыть шрифт');return -1}}
$('#fIn').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;const i=await addFont(f,f.name.replace(/\.[^.]+$/,''));if(i>=0)pickF(i)};drawF();
$('#psz').oninput=()=>{stage.style.setProperty('--ps',$('#psz').value/100);$('#v11').textContent=$('#psz').value+'%'};$('#shk').oninput=()=>$('#v12').textContent=(+$('#shk').value).toFixed(1);

/* ───────── звук: цепочка src → fade → анализатор → громкость → выход ───────── */
function ensureAudio(){
  if(ac)return;
  ac=new (window.AudioContext||window.webkitAudioContext)();
  const src=ac.createMediaElementSource(au);fade=ac.createGain();vol=ac.createGain();an=ac.createAnalyser();
  an.fftSize=2048;an.smoothingTimeConstant=.55;vol.gain.value=volLevel;
  src.connect(fade);fade.connect(an);an.connect(vol);vol.connect(ac.destination);
  buf=new Uint8Array(an.frequencyBinCount);tbuf=new Uint8Array(an.fftSize)}
let songFile=null,coverFile=null;
/* загрузка песни; keep = сохранённый отрывок из проекта */
function loadSong(f,keep){
  au.pause();setPlayUI(false);if(au._u)URL.revokeObjectURL(au._u);
  songFile=f;au._u=au.src=URL.createObjectURL(f);abuf=null;peaks=null;ensureAudio();
  const meta=new Promise(ok=>{au.onloadedmetadata=()=>{au.onloadedmetadata=null;
    $('#st').value=fm2(keep?+keep.start||0:0);$('#en').value=fm2(keep?+keep.end||0:Math.min(30,Math.floor(au.duration)));
    $('#pl').classList.add('has');$('#sp').oninput();clipChanged(true);if(!keep)toast('Песня загружена');ok()};setTimeout(ok,6000)});
  f.arrayBuffer().then(x=>ac.decodeAudioData(x)).then(d=>{if(songFile===f){abuf=d;computePeaks()}},()=>{});
  return meta}
function clearMedia(){
  au.pause();setPlayUI(false);if(au._u)URL.revokeObjectURL(au._u);au._u=null;au.removeAttribute('src');au.load();
  songFile=coverFile=cvImg=null;abuf=null;peaks=null}
$('#song').onchange=e=>{const f=e.target.files[0];e.target.value='';if(f)loadSong(f)};
/* реальная форма волны выбранного отрывка: громкость (RMS) по NB столбикам */
function computePeaks(){
  if(!abuf)return peaks=null;
  const sr=abuf.sampleRate,a=A0(),b=B0(),c0=abuf.getChannelData(0),c1=abuf.numberOfChannels>1?abuf.getChannelData(1):c0;
  const i0=Math.max(0,Math.floor(a*sr)),i1=Math.min(c0.length,Math.floor(b*sr));if(i1-i0<NB)return peaks=null;
  const seg=(i1-i0)/NB,out=new Float32Array(NB);
  for(let i=0;i<NB;i++){const s=i0+Math.floor(i*seg),e=i0+Math.floor((i+1)*seg),step=Math.max(1,((e-s)/500)|0);let sum=0,n=0;
    for(let j=s;j<e;j+=step){const v=(c0[j]+c1[j])*.5;sum+=v*v;n++}out[i]=Math.sqrt(sum/Math.max(1,n))}
  const sorted=[...out].sort((x,y)=>x-y),ref=Math.max(1e-4,sorted[Math.floor(NB*.96)]);
  peaks=out.map(v=>.1+.9*Math.pow(Math.min(1,v/ref),.7))}
function clipChanged(now){
  const a=A0(),b=B0();$('#tld').textContent=fm2(Math.max(0,b-a));
  clearTimeout(peakTimer);if(now)computePeaks();else peakTimer=setTimeout(computePeaks,250);
  if(au.src&&(au.currentTime<a||au.currentTime>b))seekTo(a);drawMoments()}
/* поля отрывка: применяем, когда ввод закончен, и приводим к виду м:сс */
function setClip(el){
 const dur=au.src&&isFinite(au.duration)?Math.floor(au.duration):Infinity,old=el._v||0;let t=parseT(el.value);
 if(isNaN(t)){t=old;toast('Напишите время так: 1:05')}
 if(t>dur){t=dur;toast('Песня длится '+fm2(dur))}
 el.value=fm2(t);
 if(au.src&&B0()<=A0()){
  if(el.id=='st'){if(A0()>=dur)el.value=fm2(Math.max(0,dur-30));$('#en').value=fm2(Math.min(dur,A0()+30))}
  else{$('#st').value=fm2(Math.max(0,B0()-30));if(B0()<=A0())$('#en').value=fm2(Math.min(dur,30))}
  toast('Конец должен быть позже начала, поправил отрывок')}
 clipChanged(true)}
['st','en'].forEach(i=>{const e=$('#'+i);e.onfocus=()=>{e._v=parseT(e.value)||0;e.select()};e.onchange=()=>setClip(e);e.onkeydown=k=>{if(k.key=='Enter')e.blur()}});

/* ───────── перемотка ───────── */
function seekTo(t){const a=A0(),b=B0();t=clamp(t,a,Math.max(a,b-.04));if(au.src)au.currentTime=t;prevT=t}
function frac(){const a=A0(),b=B0();return b>a&&au.src?clamp((au.currentTime-a)/(b-a),0,1):0}
function scrubber(el){
  const move=e=>{const r=el.getBoundingClientRect();seekTo(A0()+clamp((e.clientX-r.left)/r.width,0,1)*(B0()-A0()))};
  el.addEventListener('pointerdown',e=>{if(!au.src){toast('Сначала загрузите песню');return}e.preventDefault();el.setPointerCapture(e.pointerId);el.classList.add('d');move(e);
    const up=()=>{el.classList.remove('d');el.removeEventListener('pointermove',move);el.removeEventListener('pointerup',up);el.removeEventListener('pointercancel',up)};
    el.addEventListener('pointermove',move);el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up)});
  el.addEventListener('keydown',e=>{const s=e.shiftKey?10:2;
    if(e.key=='ArrowRight'||e.key=='ArrowUp'){seekTo(au.currentTime+s);e.preventDefault()}
    else if(e.key=='ArrowLeft'||e.key=='ArrowDown'){seekTo(au.currentTime-s);e.preventDefault()}
    else if(e.key=='Home'){seekTo(A0());e.preventDefault()}else if(e.key=='End'){seekTo(B0());e.preventDefault()}})}
scrubber($('#tlt'));

/* ───────── воспроизведение, интро и аутро ───────── */
const gainAt=c=>{const a=A0(),b=B0(),i=IN(),o=OUT();return Math.pow(clamp(i>0?(c-a)/i:1,0,1)*clamp(o>0?(b-c)/o:1,0,1),1.5)};
function toggle(){
  if(!au.src){toast('Сначала загрузите песню');return}
  ensureAudio();ac.resume();
  if(au.paused){const a=A0(),b=B0();let c=au.currentTime;
    if(c<a-.05||c>=b-.08){seekTo(a);c=a}
    if(c-a<IN()*.7){vis=0;swayT=0}          // начало: плеер «открывается» заново
    fade.gain.cancelScheduledValues(0);fade.gain.value=gainAt(c);prevT=c;
    au.play().catch(()=>{});setPlayUI(true)}
  else{au.pause();setPlayUI(false)}}
function finishClip(){
  const a=A0();
  if(loopOn){seekTo(a);vis=0;return}
  au.pause();seekTo(a);setPlayUI(false);if(fade)fade.gain.value=0;
  if($('#edit').classList.contains('rec'))setTimeout(()=>recMode(false),900)}
au.onended=()=>finishClip();au.onerror=()=>{if(au.src)toast('Не удалось открыть файл. Попробуйте MP3 или M4A.')};

/* ───────── ключевые моменты ───────── */
function addMoment(t){
  if(t==null){if(!au.src){toast('Сначала загрузите песню');return}t=au.currentTime}
  t=+(+t).toFixed(2);
  if(moments.some(m=>Math.abs(m.t-t)<.12)){toast('Здесь уже есть момент');return}
  moments.push({t,...momDef()});moments.sort((x,y)=>x.t-y.t);drawMoments();toast('Момент на '+fm3(t))}
/* момент = время t и набор эффектов: p встряска, f вспышка, cs блик по обложке, ps блик по плееру (0 = выключено) */
const MFX=[['p','Встряска',0,5,.1,v=>(+v).toFixed(1),'mpow'],['f','Вспышка',0,1,.05,fxPct,'mfl'],['cs','Блик по обложке',0,1,.05,fxPct,'mcs'],['ps','Блик по плееру',0,1,.05,fxPct,'mps']];
const momDef=()=>Object.fromEntries(MFX.map(x=>[x[0],+$('#'+x[6]).value]));
/* старые проекты: моменты были числами или без бликов */
function normMoments(list){const d=momDef();
  return (list||[]).map(m=>{const o=typeof m=='number'?{t:m}:m,r={t:+o.t||0};
    for(const [k] of MFX)r[k]=Number.isFinite(+o[k])?+o[k]:(k=='cs'||k=='ps')?0:d[k];return r}).sort((x,y)=>x.t-y.t)}
function setM(i,j,v){const x=MFX[j];moments[i][x[0]]=+v;const e=$('#m'+x[0]+i);if(e)e.textContent=+v?x[5](v):'выкл'}
function hitM(i){fireMoment(moments[i])}
function drawMoments(){
  const a=A0(),b=B0();
  $('#mlist').innerHTML=moments.length?moments.map((m,i)=>`<div class="mom"><b>${fm3(m.t)}</b><button title="Прослушать" onclick="previewMoment(${i})">${ic('play')}</button><button title="Проверить момент" onclick="hitM(${i})">${ic('bolt')}</button><button title="−0,1 с" onclick="nudgeM(${i},-.1)">${ic('minus')}</button><button title="+0,1 с" onclick="nudgeM(${i},.1)">${ic('plus')}</button><button title="Удалить" onclick="delM(${i})">${ic('x')}</button><div class="msl">${MFX.map(([k,n,lo,hi,st,f],j)=>`<label>${n}<b id="m${k}${i}">${m[k]?f(m[k]):'выкл'}</b></label><input type="range" min="${lo}" max="${hi}" step="${st}" value="${m[k]}" aria-label="${n}" oninput="setM(${i},${j},this.value)">`).join('')}</div></div>`).join(''):`<div class="empty2 dim">Моментов пока нет</div>`;
  $('#tlm').innerHTML=b>a?moments.filter(m=>m.t>=a&&m.t<=b).map(m=>`<div class="mk" style="left:${(m.t-a)/(b-a)*100}%" onpointerdown="event.stopPropagation()" onclick="seekTo(${m.t})" title="${fm3(m.t)}"><svg viewBox="0 0 24 24"><path d="${P.bolt}"/></svg></div>`).join(''):'';
  $$('#mlist input[type=range]').forEach(fillR)}
function previewMoment(i){seekTo(moments[i].t-1.4);if(au.paused)toggle()}
function nudgeM(i,d){moments[i].t=+Math.max(0,moments[i].t+d).toFixed(2);moments.sort((x,y)=>x.t-y.t);drawMoments()}
function delM(i){moments.splice(i,1);drawMoments()}
let shines=[],swayT=0;
function fireMoment(m){m=m||momDef();if(m.p>0){onHit(m.p,false);kick=1}flash=Math.max(flash,m.f);if(m.cs||m.ps)shines.push({t:performance.now()/1000,cs:m.cs,ps:m.ps})}
function stepShines(){const now=performance.now()/1000;shines=shines.filter(s=>now-s.t<SHINE_DUR);
  const s=shines[shines.length-1],p=s?(now-s.t)/SHINE_DUR:0;setShineEl($('#shc'),p,s?s.cs:0);setShineEl($('#shp'),p,s?s.ps*PLAYER_SHINE:0)}

/* ───────── кадр ───────── */
let bgL=null;
const parts=Array.from({length:innerWidth<700?110:240},()=>({x:Math.random(),y:Math.random(),v:.00007+Math.random()*.00035,l:6+Math.random()*34,a:.1+Math.random()*.6,r:Math.random()<.2}));
const gl=Array.from({length:9},()=>({x:Math.random(),y:Math.random(),p:Math.random()*6,s:5+Math.random()*9}));
const calm=matchMedia('(prefers-reduced-motion: reduce)');
function stepParts(k){if(calm.matches)return;for(const p of parts){p.x+=p.v*k;p.y+=p.v*.28*k;if(p.x>1.05){p.x=-.05;p.y=Math.random()}if(p.y>1.05)p.y=-.05}}
function drawParts(c,w,h,t,l,c1,c2){const k=Math.max(.8,w/1280);c.lineCap='round';c.strokeStyle=l?'#6f7080':c1||'#fff';
  for(const p of parts){c.globalAlpha=p.a*(l?.55:1);c.lineWidth=(p.r?1.6:.9)*k;c.beginPath();c.moveTo(p.x*w,p.y*h);c.lineTo(p.x*w+p.l*k*.96,p.y*h+p.l*k*.28);c.stroke()}
  c.strokeStyle=l?'#999bab':c2||'#fff';c.lineWidth=1.4;for(const s of gl){const a=Math.abs(Math.sin(t/900+s.p)),x=s.x*w,y=s.y*h,r=s.s*(.5+a)*k;c.globalAlpha=a;c.beginPath();c.moveTo(x-r,y);c.lineTo(x+r,y);c.moveTo(x,y-r);c.lineTo(x,y+r);c.stroke()}c.globalAlpha=1}
function mkBg(l){const w=pcv.width,h=pcv.height;bgL=document.createElement('canvas');bgL.width=w;bgL.height=h;bgL.th=l;const x=bgL.getContext('2d');
  x.fillStyle=l?'#e8e8ec':PAL.base;x.fillRect(0,0,w,h);
  let g=x.createLinearGradient(0,h*.25,w*.65,h*.75);g.addColorStop(0,l?'rgba(255,255,255,.9)':'rgba(200,200,212,.17)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,w,h);
  g=x.createRadialGradient(w*.8,h*.8,0,w*.8,h*.8,Math.max(w,h)*.5);g.addColorStop(0,rgba(PAL.acc,l?.22:.45));g.addColorStop(1,rgba(PAL.acc,0));x.fillStyle=g;x.fillRect(0,0,w,h)}
function blob(c,x,y,r,col){const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,col.replace(/[\d.]+\)$/,'0)'));c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)}
function paintPage(t){const l=document.documentElement.dataset.t=='l';if(!bgL||bgL.th!=l)mkBg(l);px.drawImage(bgL,0,0);
  const w=pcv.width,h=pcv.height,k=t/1000,R=Math.max(w,h);px.globalCompositeOperation=l?'source-over':'screen';
  blob(px,w*(.22+.1*Math.sin(k*.23)),h*(.28+.1*Math.cos(k*.17)),R*.45,rgba(PAL.g1,l?.16:.22));
  blob(px,w*(.8+.08*Math.cos(k*.15)),h*(.7+.08*Math.sin(k*.21)),R*.5,rgba(PAL.g2,l?.14:.16));
  blob(px,w*(.5+.12*Math.sin(k*.11)),h*.98,R*.4,rgba(PAL.g3,l?.1:.14));
  px.globalCompositeOperation='source-over';
  if(!LITE)return drawParts(px,w,h,t,l,PAL.snow,PAL.snow);
  for(let i=0;i<26;i++){const x=hsh(i+3)*w,y=hsh(i+91)*h,r=1.5+Math.pow(hsh(i+17),3)*7;px.fillStyle=l?'rgba(120,110,150,.3)':rgba(PAL.snow,.18+.4*hsh(i+5));px.beginPath();px.moveTo(x,y-r);
    for(const[a,b]of[[r,0],[0,r],[-r,0],[0,-r]])px.quadraticCurveTo(x,y,x+a,y+b);px.fill()}}
function paintStage(t){const w=sc.width,h=sc.height;sx.fillStyle=$('#bgc').value;sx.fillRect(0,0,w,h);
  const sw=swayAt(swayT);sx.save();sx.translate(w/2+S.bx[0]+sw.bx*w,h/2+S.by[0]+sw.by*w);sx.rotate(sw.br*Math.PI/180);const z=1.12+S.bs[0]+(FX.sway.on?.04*FX.sway.bg:0);sx.scale(z,z);sx.translate(-w/2,-h/2);
  if(bc)sx.drawImage(bc,0,0);else{const r=sx.createRadialGradient(w*.75,h*.8,0,w*.75,h*.8,Math.max(w,h)*.6);r.addColorStop(0,'rgba(140,10,26,.42)');r.addColorStop(1,'rgba(140,10,26,0)');sx.fillStyle=r;sx.fillRect(0,0,w,h)}
  liveBg(sx,w,h,swayT);sx.restore();sx.save();sx.translate(S.fx[0],S.fy[0]);
  if(FX.bg.type=='snow')drawParts(sx,w,h,t,false,FX.bg.c1,FX.bg.c2);else if(FX.bg.type!='none')drawBgObjects(sx,w,h,swayT*1000);sx.restore();drawInserts(sx,w,h)}
/* физика: плеер, интерфейс, фон и снег двигаются с разной жёсткостью, поэтому появляется глубина */
const S={},K={px:[170,15],py:[170,15],pr:[150,13],ps:[190,16],ix:[80,10],iy:[80,10],bx:[55,8],by:[55,8],bs:[60,9],fx:[110,10],fy:[110,10]};
for(const k in K)S[k]=[0,0];
const hit=(k,v)=>S[k][1]+=v;
function physics(dt){for(const k in S){const s=S[k],[a,c]=K[k];s[1]+=(-a*s[0]-c*s[1])*dt;s[0]+=s[1]*dt}}
let avL=0,avH=0,lastHit=0,kick=0,tp=0;
function onHit(I,useShk=true){const g=(useShk?+$('#shk').value:1)*I,sg=Math.random()<.5?-1:1,a=(Math.random()-.5)*.8,dx=Math.sin(a)*sg,dy=Math.cos(a);
  hit('py',dy*190*g);hit('px',dx*70*g);hit('ps',.55*g);hit('pr',(Math.random()-.5)*30*g);
  hit('ix',-dx*20*g);hit('iy',-dy*22*g);hit('bx',-dx*45*g);hit('by',-dy*50*g);hit('bs',.1*g);hit('fx',-dx*150*g);hit('fy',-dy*170*g);kick=Math.max(kick,Math.min(1,I))}
function analyse(now){
  an.getByteFrequencyData(buf);an.getByteTimeDomainData(tbuf);
  const m=(a,b)=>{let s=0;for(let i=a;i<b;i++)s+=buf[i];return s/(b-a)/255};
  let q=0;for(let i=0;i<tbuf.length;i+=2){const v=(tbuf[i]-128)/128;q+=v*v}
  const lv=Math.min(1,Math.sqrt(q/(tbuf.length/2))*3.4);live+=(lv-live)*(lv>live?.6:.12);
  const I=beat(buf,now);if(I)onHit(I)}

/* динамичная дорожка: реальная форма волны + «дыхание» от текущей громкости, ползунок на позиции */
/* пишем в страницу только изменения: лишние записи заставляют телефон пересчитывать стили */
const putVar=(e,k,v)=>{const c=e._c||(e._c={});if(c[k]!==v){c[k]=v;e.style.setProperty(k,v)}};
const putText=(e,v)=>{if(e._t!==v){e._t=v;e.textContent=v}};
const rr=(p,x,y,w,h,r)=>p.roundRect?p.roundRect(x,y,w,h,r):p.rect(x,y,w,h);
function drawWave(t){
  if(!wvc)return;const g=wvx,W=wvc.width,H=wvc.height;g.clearRect(0,0,W,H);
  const n=NB,step=W/n,bw=Math.max(1.5,step*.56),prog=frac(),head=prog*n,src=peaks||PH,pp=new Path2D,pu=new Path2D,d=Math.min(2,devicePixelRatio||1);
  for(let i=0;i<n;i++){
    const grow=sm(clamp((vis*1.7-.35-i/n*.55)*2.4,0,1)),dd=i+.5-head,
      boost=live*(.9*Math.exp(-dd*dd/14)+.45*(.5+.5*Math.sin(t/110+i*1.9))),
      hh=Math.max(2*d,Math.min(1,src[i]*(1+boost))*H*grow),x=i*step+(step-bw)/2;
    if(!LINE)rr(i+.5<=head?pp:pu,x,(H-hh)/2,bw,hh,bw/2)}
  if(LINE){const th=4*d;rr(pu,0,(H-th)/2,W,th,th/2);rr(pp,0,(H-th)/2,W*prog*sm(vis),th,th/2)}
  g.fillStyle=WU;g.fill(pu);g.fillStyle=WC;g.fill(pp);
  putVar(knob,'left',(prog*100).toFixed(2)+'%')}

function loop(t){
  if(document.hidden)return requestAnimationFrame(loop);
  const editing=!$('#edit').hidden,lite=LITE&&editing;
  if(lite&&t-tp<30)return requestAnimationFrame(loop);          // в лёгком режиме 30 кадров в секунду
  const dt=Math.min(.034,(t-tp)/1000||.016);tp=t;stepParts(dt*60);
  if(!bgL||(!LITE&&t-lastBg>32&&t-lastScroll>160&&!$('#home').classList.contains('intro'))){lastBg=t;paintPage(t)}
  const hidden=lite&&pvMin&&!$('#edit').classList.contains('rec');
  if(editing){
    const a=A0(),b=B0(),cur=au.currentTime,playing=!au.paused&&!!au.src;
    if(playing&&an){analyse(t);
      if(b>a&&cur>=b-.03)finishClip();
      else if(cur>prevT&&cur-prevT<.5)for(const m of moments)if(m.t>prevT&&m.t<=cur)fireMoment(m)}
    else live*=Math.pow(.02,dt);
    if(au.src)prevT=au.currentTime;
    /* интро и аутро: видимость плеера и громкость идут по времени отрывка */
    let target=1;if(playing){const i=IN(),o=OUT();target=sm(clamp(i>0?(cur-a)/i:1,0,1))*sm(clamp(o>0?(b-cur)/o:1,0,1))}
    vis+=(target-vis)*(1-Math.exp(-dt*(playing?14:5)));if(Math.abs(target-vis)<.002)vis=target;
    if(playing&&fade)fade.gain.setTargetAtTime(gainAt(cur),ac.currentTime,.05);
    if(needG)applyGlass();
    if(pl&&!hidden){putVar(pl,'--v',vis.toFixed(3));putVar(pl,'--ix',S.ix[0].toFixed(1)+'px');putVar(pl,'--iy',S.iy[0].toFixed(1)+'px');putVar(pl,'--k',kick.toFixed(2));
      putText(eTc,fm2(cur-a));putText(eTd,'-'+fm2(b-cur));drawWave(t);
      if(playing&&an)SW.forEach((e,i)=>e.style.transform=`scaleY(${(.08+Math.min(1,buf[Math.min(500,Math.floor(2+Math.pow(1.19,i%28)*1.2))]/255)*.92).toFixed(3)})`);else SW.forEach(e=>e.style.transform='')}
    const f=(frac()*100).toFixed(1)+'%';putVar($('#tlf'),'width',f);putVar($('#tlk'),'left',f);putText($('#tlc'),fm2(cur-a));
    swayT+=dt;stepShines();physics(dt);kick*=Math.pow(.02,dt);flash*=Math.pow(.004,dt);putVar($('#fx'),'opacity',flash<.01?'0':flash.toFixed(3));
    if(!hidden){paintStage(t);place()}}
  requestAnimationFrame(loop)}
requestAnimationFrame(loop);

/* ───────── проекты, экспорт, горячие клавиши ───────── */
function exp(){$('#ov').hidden=false}
let recT=0;
function recMode(on=true){
  const e=$('#edit');$('#ov').hidden=true;clearInterval(recT);
  if(on&&!au.src){toast('Сначала загрузите песню');return}
  e.classList.toggle('rec',on);$('#recx').hidden=!on;
  if(LITE&&pl&&window.LG){pl.classList.toggle('lite',!on);if(on&&!plLG)plLG=LG.mount(pl,G);else if(!on&&plLG){plLG.destroy();plLG=null}}
  if(!au.paused)toggle();
  if(!on)return;
  seekTo(A0());vis=0;let n=3;toast('Запись: старт через 3');
  recT=setInterval(()=>{n--;if(!e.classList.contains('rec'))return clearInterval(recT);
    if(n>0)toast('Запись: старт через '+n);else{clearInterval(recT);if(au.paused)toggle()}},1000)}
addEventListener('keydown',e=>{
  if($('#edit').hidden||e.target.closest('input,textarea,[contenteditable],[role=slider]'))return;
  if(e.code=='Space'&&!e.target.closest('button')){e.preventDefault();toggle()}
  else if(e.code=='KeyM'){addMoment()}
  else if(e.key=='Escape'){if($('#edit').classList.contains('rec'))recMode(false)}
  else if(e.key=='ArrowRight'){seekTo(au.currentTime+(e.shiftKey?10:2))}
  else if(e.key=='ArrowLeft'){seekTo(au.currentTime-(e.shiftKey?10:2))}});
(()=>{const c=document.createElement('canvas');c.width=c.height=140;const x=c.getContext('2d'),d=x.createImageData(140,140);for(let i=0;i<d.data.length;i+=4){const v=Math.random()*255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255}x.putImageData(d,0,0);document.body.style.setProperty('--noise',`url(${c.toDataURL()})`)})();

/* ───────── старт ───────── */
$$('input[type=range]').forEach(fillR);setG({});upIO();setPlayUI(false);
pcv.width=innerWidth;pcv.height=innerHeight;
function route(){showMode('start');enter().catch(()=>{go('apply');$('#er').textContent='Нет связи с сервером.'})}
const spl=$('#splash');
if(sessionStorage.lm_s){spl.remove();route()}
else{sessionStorage.lm_s=1;setTimeout(route,1550);setTimeout(()=>spl.classList.add('out'),1500);setTimeout(()=>spl.remove(),2800)}
