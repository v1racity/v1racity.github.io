/* LIQUIDMUSIC · плашки под названием: свой текст, значок, добавление и удаление */
Object.assign(P,{
  headphones:'M3 18v-6a9 9 0 0 1 18 0v6M3 15h3v6H3zM18 15h3v6h-3z',
  airpods:'M8 3a4 4 0 0 0 0 8h1v10h3V7a4 4 0 0 0-4-4zM18 6a3 3 0 0 0-3 3v12h3z',
  star:'m12 2 3 6.500 7 .8-5 4.800 1.300 6.900L12 17.500 5.700 21 7 14.100 2 9.300l7-.8z',
  diamond:'M6 3h12l4 6-10 12L2 9zM2 9h20',
  crown:'M3 19h18M3 6l5 5 4-7 4 7 5-5-2 10H5z',
  fire:'M12 22a7 7 0 0 0 7-7c0-5-5-7-5-13-4 3-4 7-4 9-2 0-2-3-2-3s-3 3-3 7a7 7 0 0 0 7 7z',
  sparkle:'M12 3l2 7 7 2-7 2-2 7-2-7-7-2 7-2z',
  disc:'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',
  mic:'M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3zM5 11a7 7 0 0 0 14 0M12 18v4',
  explicit:'M4 3h16v18H4zM15 8H9v8h6M9 12h5'});
const CHIPIC=['none','wave','headphones','airpods','music','disc','mic','heart','star','sparkle','diamond','crown','fire','bolt','explicit'];
/* уменьшаем плашки и название, пока всё не помещается над дорожкой */
function fitPlayer(){
  const pl=$('#pl'),ch=$('#pl .ch');if(!pl||!ch||!pl.clientWidth)return;
  for(const e of $$('#pl .t, #pl .a>span, #pl .al span, #pl .pill')){e.style.fontSize='';const base=parseFloat(getComputedStyle(e).fontSize);
    for(let k=.95;e.scrollWidth>e.clientWidth+1&&k>.15;k-=.03)e.style.fontSize=base*k+'px'}
  ch.style.fontSize='';const base=parseFloat(getComputedStyle(ch).fontSize);
  for(let k=.95;ch.scrollWidth>ch.clientWidth+1&&k>.4;k-=.05)ch.style.fontSize=base*k+'px';
  pl.scrollLeft=pl.scrollTop=0}
function renderChips(){
  const box=$('#pl .ch');if(!box)return;
  box.innerHTML=FX.chips.list.filter(([i,t])=>i!='none'||t).map(([i,t])=>`<i>${i!='none'&&P[i]?ic(i):''}${t?`<span>${esc(t)}</span>`:''}</i>`).join('');
  requestAnimationFrame(fitPlayer)}
function chipsUI(){
  const box=$('#chipsed'),list=FX.chips.list;box.innerHTML='';
  list.forEach((c,n)=>{
    const row=document.createElement('div');row.className='chiprow';
    row.innerHTML=`<input type="text" maxlength="28" placeholder="Текст плашки" aria-label="Текст плашки"><button class="btn ib sm" aria-label="Удалить плашку">${ic('x')}</button><div class="chips">${CHIPIC.map(i=>`<button data-ic="${i}" title="${i}" class="${i==c[0]?'on':''}">${i=='none'?'Нет':ic(i,16)}</button>`).join('')}</div>`;
    const inp=row.querySelector('input');inp.value=c[1];inp.oninput=()=>{c[1]=inp.value;renderChips()};
    row.querySelector('.btn').onclick=()=>{list.splice(n,1);chipsUI()};
    row.querySelectorAll('[data-ic]').forEach(b=>b.onclick=()=>{c[0]=b.dataset.ic;chipsUI()});
    box.append(row)});
  if(list.length<4){const a=document.createElement('button');a.className='btn';a.textContent='Добавить плашку';a.onclick=()=>{list.push(['none','Текст']);chipsUI()};box.append(a)}
  renderChips()}
const build0=build;build=function(){build0();renderChips()};
const fxUI0=fxUI;fxUI=function(){fxUI0();chipsUI()};
document.addEventListener('input',e=>{if(e.target.closest('#pl [contenteditable]'))fitPlayer()});
new ResizeObserver(fitPlayer).observe($('#pw'));
