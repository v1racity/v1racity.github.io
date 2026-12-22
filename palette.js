/*
 * LIQUIDMUSIC · цвета самого сайта (страница заявки, главная, редактор вокруг превью).
 * На видео не влияют. Запоминаются для учётной записи на этом устройстве.
 */
const PALS=[
 ['Рубин',  {acc:'#a30f22',base:'#050506',g1:'#be1428',g2:'#3c5ac8',g3:'#7832aa',snow:'#ffffff'}],
 ['Сапфир', {acc:'#1656c9',base:'#04060d',g1:'#1d6ae0',g2:'#19b4c8',g3:'#5a3cd0',snow:'#dbeaff'}],
 ['Изумруд',{acc:'#0d7a52',base:'#030806',g1:'#12a36a',g2:'#1c7f9e',g3:'#6aa21e',snow:'#e2fff0'}],
 ['Аметист',{acc:'#7427b8',base:'#07040c',g1:'#8c32d6',g2:'#3b46c8',g3:'#c032a0',snow:'#f0e2ff'}],
 ['Розовый',{acc:'#c4236f',base:'#0b0408',g1:'#e8388c',g2:'#8a4fe0',g3:'#ff7a6e',snow:'#ffe0f0'}],
 ['Золото', {acc:'#a86a08',base:'#080602',g1:'#d18a10',g2:'#9a3c1c',g3:'#8c7a20',snow:'#fff1cc'}],
 ['Графит', {acc:'#5d6170',base:'#060607',g1:'#8b8f9e',g2:'#4a5468',g3:'#6b6672',snow:'#ffffff'}]];
const PAL_NAMES=[['acc','Кнопки и акценты'],['base','Фон'],['g1','Свечение 1'],['g2','Свечение 2'],['g3','Свечение 3'],['snow','Метель']];
let PAL={...PALS[0][1]};
const rgbStr=h=>{const n=parseInt(h.slice(1),16);return`${n>>16},${n>>8&255},${n&255}`};
const rgba=(h,a)=>`rgba(${rgbStr(h)},${a})`;
const lighten=(h,k)=>'#'+rgbStr(h).split(',').map(v=>Math.round(+v+(255-v)*k).toString(16).padStart(2,'0')).join('');
const palStore=()=>{try{return JSON.parse(localStorage.lm_colors||'{}')}catch{return{}}};
const palUser=()=>{try{return JSON.parse(localStorage.lm_acc||'{}').id||''}catch{return''}};
function paintPalette(){
  const s=document.documentElement.style,def=PAL.acc==PALS[0][1].acc;
  s.setProperty('--red',PAL.acc);s.setProperty('--red2',def?'#d4162f':lighten(PAL.acc,.16));
  s.setProperty('--accl',def?'#ff4d63':lighten(PAL.acc,.4));s.setProperty('--accrgb',rgbStr(PAL.acc));
  if(typeof bgL!=='undefined')bgL=null}            // фон перерисуется новыми цветами
/* вошли в аккаунт: берём его цвета; на странице заявки: те, что были последними */
function usePalette(){
  const d=palStore(),id=palUser(),p=id?(d.by||{})[id]:d.last;
  PAL={...PALS[0][1],...p};paintPalette()}
function savePalette(){
  const d=palStore(),id=palUser();d.last=PAL;if(id){d.by=d.by||{};d.by[id]=PAL}
  try{localStorage.lm_colors=JSON.stringify(d)}catch{}}
function forgetPalette(){const d=palStore(),id=palUser();if(d.by)delete d.by[id];delete d.last;try{localStorage.lm_colors=JSON.stringify(d)}catch{}}
function setPalette(p){PAL={...PAL,...p};paintPalette();savePalette();palUI()}
function palUI(){
  const box=document.getElementById('palbox');if(!box)return;
  box.innerHTML='<div class="pals">'+PALS.map((p,i)=>`<button class="${PAL.acc==p[1].acc&&PAL.g1==p[1].g1?'on':''}" onclick="setPalette(PALS[${i}][1])"><i style="background:linear-gradient(135deg,${p[1].g1},${p[1].acc} 45%,${p[1].g2})"></i>${p[0]}</button>`).join('')+'</div><div class="palc">'+
   PAL_NAMES.map(([k,n])=>`<label><input type="color" value="${PAL[k]}" data-k="${k}">${n}</label>`).join('')+'</div>';
  box.querySelectorAll('input').forEach(i=>i.oninput=()=>{PAL[i.dataset.k]=i.value;paintPalette();savePalette()})}
usePalette();
