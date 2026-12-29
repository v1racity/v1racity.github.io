/*
 * LIQUIDMUSIC · эффекты: покачивание, блики моментов, обводка текста, эффект на фоне.
 * Одни и те же функции используются в редакторе (app.js) и в рендере MP4 (render.js).
 */
const FXDEF={
  io:{in:'classic',out:'classic'},
  chk:{c:'#a30f22'},
  ins:{on:false,island:true,title:'',sub:'',left:'',right:'',big:'',color:'#e0156b',subc:'#ffffff'},
  chips:{list:[['wave','Lossless']]},
  sway:{on:true,tilt:7,roll:2,shift:1.2,period:7,bg:1},
  ol:{on:false,style:'soft',color:'#000000',width:1},
  bg:{type:'snow',c1:'#ffffff',c2:'#ffffff',amount:1,size:1,speed:1}};
/* удары: всплеск относительно самой песни, поэтому реагирует и на бас, и на тихие части */
function beatDet(){let prev=null,avg=0,dev=0,peak=.02,last=-999;return(b,ms)=>{let lo=0,mi=0;
  if(prev){for(let i=1;i<10;i++)lo+=Math.max(0,b[i]-prev[i]);for(let i=10;i<200;i++)mi+=Math.max(0,b[i]-prev[i])}prev=b.slice(0,200);
  const f=lo/2295+.6*mi/48450,on=f>avg+1.3*dev+.008&&ms-last>110;peak=Math.max(f,peak*.996);dev+=(Math.abs(f-avg)-dev)*.05;avg+=(f-avg)*.05;
  if(!on)return 0;last=ms;return Math.min(1,.3+.7*f/peak)}}
const beat=beatDet();
const fxClone=o=>JSON.parse(JSON.stringify(o));
let FX=fxClone(FXDEF);

/* ───────── покачивание: всё считается от времени ───────── */
function swayAt(t){
  const s=FX.sway;if(!s.on)return{rx:0,ry:0,rz:0,x:0,y:0,bx:0,by:0,br:0};
  const w=Math.PI*2*t/s.period,x=s.shift/100*Math.sin(w+1.6),y=s.shift/100*.7*Math.sin(w*1.37),rz=s.roll*Math.sin(w+.9);
  return{ry:s.tilt*Math.sin(w),rx:s.tilt*.6*Math.sin(w*.76+1.3),rz,x,y,bx:-x*1.4*s.bg,by:-y*1.4*s.bg,br:-rz*.45*s.bg}}

/* ───────── блики моментов ───────── */
const SHINE_DUR=.95;
/* блик: наклонная световая полоса, проезжающая слева направо; p от 0 до 1 */
function drawShine(c,x,y,w,h,p,alpha){
  if(p<=0||p>=1||alpha<=0)return;
  const e=p*p*(3-2*p),bw=w*.38,cx=x+(-.6+2.2*e)*w+bw/2;
  c.save();c.globalAlpha*=alpha*Math.min(1,Math.sin(Math.PI*p)*1.5);c.translate(cx,y+h/2);c.rotate(20*Math.PI/180);
  const g=c.createLinearGradient(-bw/2,0,bw/2,0);
  g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.42,'rgba(255,255,255,.35)');g.addColorStop(.5,'rgba(255,255,255,1)');g.addColorStop(.58,'rgba(255,255,255,.35)');g.addColorStop(1,'rgba(255,255,255,0)');
  c.fillStyle=g;c.fillRect(-bw/2,-h,bw,h*2);c.restore()}
/* то же самое в редакторе: обычные элементы поверх обложки и плеера */
function setShineEl(el,p,alpha){
  if(!el)return;if(p<=0||p>=1||alpha<=0){el.style.opacity=0;return}
  const e=p*p*(3-2*p);el.style.opacity=(alpha*Math.min(1,Math.sin(Math.PI*p)*1.5)).toFixed(3);el.firstChild.style.left=((-.6+2.2*e)*100)+'%'}
const PLAYER_SHINE=.45;   // блик по плееру всегда мягче, чем по обложке

/* ───────── эффект на фоне ───────── */
const BGTYPES=[['snow','Метель с блёстками'],['crystals','Кристаллы'],['minerals','Минералы'],['stars','Блёстки'],['bubbles','Пузыри'],['hearts','Сердца'],['none','Без эффекта']];
const BGCOL={snow:['#ffffff','#ffffff'],crystals:['#9fd4ff','#d9b3ff'],minerals:['#a30f22','#5b4a66'],stars:['#ffffff','#ffd6f2'],bubbles:['#bfe6ff','#ffc9e6'],hearts:['#ff4d7a','#ffb0c8']};
const frac1=v=>v-Math.floor(v);
const hsh=n=>frac1(Math.sin(n*127.1+311.7)*43758.5453);       // «случайные», но всегда одинаковые числа
function shade(hex,k,a=1){const n=parseInt(hex.slice(1),16),f=v=>Math.round(k<0?v*(1+k):v+(255-v)*k);return`rgba(${f(n>>16)},${f(n>>8&255)},${f(n&255)},${a})`}
const sprites={};
function sprite(type,col,v){
  const key=type+col+v;if(sprites[key])return sprites[key];
  const cv=document.createElement('canvas');cv.width=cv.height=200;
  const c=cv.getContext('2d');c.translate(100,100);c.lineJoin='round';
  const poly=(pts,fill)=>{c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fillStyle=fill;c.fill();c.strokeStyle='rgba(255,255,255,.45)';c.lineWidth=1.5;c.stroke()};
  if(type=='crystals'){          // шестигранный кристалл с острыми концами
    const w=24+v*6,h=44+(3-v)*8,T=[0,-h-38],B=[0,h+34],xs=[-w,-w*.35,w*.45,w];
    [-.35,.45,-.05].forEach((k,i)=>{const a=xs[i],b=xs[i+1];
      poly([[a,-h],[b,-h],[b,h],[a,h]],shade(col,k,.88));poly([T,[b,-h],[a,-h]],shade(col,k+.28,.92));poly([B,[a,h],[b,h]],shade(col,k-.25,.92))});
    c.beginPath();c.moveTo(-w*.6,-h+6);c.lineTo(-w*.6,h-10);c.strokeStyle='rgba(255,255,255,.85)';c.lineWidth=3;c.stroke()
  }else if(type=='minerals'){    // неровный огранённый камень
    const n=7+v%3,pts=[];for(let i=0;i<n;i++){const a=i/n*Math.PI*2,r=52+38*hsh(v*31+i);pts.push([Math.cos(a)*r,Math.sin(a)*r*.82])}
    const m=[-12+v*5,-14];pts.forEach((p,i)=>{const q=pts[(i+1)%n],a=(i+.5)/n*Math.PI*2;poly([m,p,q],shade(col,-.12+.5*Math.cos(a+2.2)+(hsh(v+i*7)-.5)*.3,.95))})
  }else if(type=='stars'){
    const g=c.createRadialGradient(0,0,0,0,0,90);g.addColorStop(0,shade(col,.6,.9));g.addColorStop(.25,shade(col,0,.3));g.addColorStop(1,shade(col,0,0));c.fillStyle=g;c.fillRect(-100,-100,200,200);
    c.beginPath();const R=88,r=9+v*3;for(let i=0;i<8;i++){const a=i*Math.PI/4,d=i%2?r:R*(i%4?.7:1);c[i?'lineTo':'moveTo'](Math.sin(a)*d,-Math.cos(a)*d)}c.closePath();c.fillStyle=shade(col,.7);c.fill()
  }else if(type=='bubbles'){
    const g=c.createRadialGradient(-22,-28,4,0,0,82);g.addColorStop(0,shade(col,.8,.55));g.addColorStop(.55,shade(col,0,.12));g.addColorStop(.92,shade(col,.1,.5));g.addColorStop(1,shade(col,.5,.85));
    c.beginPath();c.arc(0,0,82,0,7);c.fillStyle=g;c.fill();c.beginPath();c.ellipse(-32,-40,22,12,-.7,0,7);c.fillStyle='rgba(255,255,255,.85)';c.fill()
  }else{                         // сердце
    const g=c.createRadialGradient(-28,-30,4,0,0,100);g.addColorStop(0,shade(col,.7));g.addColorStop(.5,shade(col,0));g.addColorStop(1,shade(col,-.4));
    c.beginPath();c.moveTo(0,72);c.bezierCurveTo(-120,0,-72,-100,0,-40);c.bezierCurveTo(72,-100,120,0,0,72);c.fillStyle=g;c.fill();
    c.beginPath();c.ellipse(-40,-34,17,9,-.6,0,7);c.fillStyle='rgba(255,255,255,.75)';c.fill()}
  return sprites[key]=cv}
/* рисует выбранные объекты; положение зависит только от времени, поэтому рендер совпадает с превью */
function drawBgObjects(c,w,h,tms){
  const b=FX.bg,t=tms/1000,u=Math.min(w,h);if(ART[b.type])return drawArt(c,w,h,t);
  const base={stars:26,bubbles:24,hearts:22}[b.type]||20,n=Math.round(base*b.amount);
  for(let i=0;i<n;i++){
    const r=k=>hsh(i*13+k),z=(i+.5)/n,S=u*(.035+.11*z*z+.02*r(1))*b.size,up=b.type=='bubbles'||b.type=='hearts';
    const y=frac1(r(2)+(up?-1:1)*t*b.speed*(.014+.03*z))*(h+S*2)-S;
    const x=frac1(r(3)+t*b.speed*.006*(r(4)-.3))*(w+S*2)-S+Math.sin(t*b.speed*(.4+r(5))+r(6)*6)*u*.012;
    const col=i%2?b.c2:b.c1,sp=sprite(b.type,col,i%4);
    c.save();c.translate(x,y);
    c.rotate(up?Math.sin(t*.8+i)*.25:b.type=='stars'?0:r(7)*6.28+t*b.speed*(r(8)-.5)*.5);
    let a=.45+.55*z;if(b.type=='stars')a*=Math.abs(Math.sin(t*(1+r(9)*1.5)*b.speed+i));
    c.globalAlpha=a;const d=b.type=='stars'?S*1.5:S*1.3;c.drawImage(sp,-d/2,-d/2,d,d);c.restore()}
  c.globalAlpha=1}

/* ───────── обводка текста ───────── */
function applyOutline(){
  const p=document.getElementById('pl');if(!p)return;const o=FX.ol;p.style.setProperty('--chk',FX.chk.c);p.classList.toggle('ol',o.on);
  const k={soft:[.55,1.6,.75],line:[.75,0,.9],glow:[.3,3.2,.95]}[o.style],n=parseInt(o.color.slice(1),16),rgb=`${n>>16},${n>>8&255},${n&255}`;
  p.style.setProperty('--olw',`calc(var(--u) * ${(k[0]*o.width).toFixed(3)})`);
  p.style.setProperty('--olg',`calc(var(--u) * ${(k[1]*o.width).toFixed(3)})`);
  p.style.setProperty('--olc',`rgba(${rgb},${k[2]})`);
  p.style.setProperty('--olsc',k[1]?`rgba(${rgb},${k[2]})`:'transparent')}

/* ───────── настройки в боковой панели ───────── */
function fxSlider(box,obj,key,name,a,b,s,fmtV,after){
  const l=document.createElement('label'),v=document.createElement('b'),r=document.createElement('input');
  l.textContent=name;l.appendChild(v);r.type='range';r.min=a;r.max=b;r.step=s;r.value=obj[key];v.textContent=fmtV(obj[key]);
  r.oninput=()=>{obj[key]=+r.value;v.textContent=fmtV(+r.value);after&&after()};box.append(l,r);fillR(r)}
function fxCheck(box,obj,key,name,after){
  const l=document.createElement('label'),i=document.createElement('input');l.className='chk';i.type='checkbox';i.checked=obj[key];
  i.onchange=()=>{obj[key]=i.checked;after&&after()};l.append(i,name);box.append(l)}
function fxChips(box,list,cur,pick){
  const d=document.createElement('div');d.className='chips';
  list.forEach(([k,n])=>{const b=document.createElement('button');b.textContent=n;if(k==cur)b.className='on';b.onclick=()=>pick(k);d.append(b)});box.append(d)}
/* маленькие картинки эффектов для списка; рисуются по одной, чтобы телефон не замирал */
const thumbs={};let thumbQ=[],thumbT=0;
function thumb(k){
  const cv=document.createElement('canvas');cv.width=cv.height=112;const c=cv.getContext('2d');
  if(ART[k]){const o=ART[k];c.translate(11.2,11.2);c.scale(.896,.896);c.lineJoin='round';o.draw(c,o.c[0],o.c[1],0,.2)}
  else if(k=='snow'||k=='none'){c.strokeStyle='#fff';c.lineWidth=5;c.lineCap='round';c.beginPath();
    if(k=='none'){c.arc(56,56,30,0,7);c.moveTo(35,77);c.lineTo(77,35)}else for(const[x,y]of[[20,34],[52,20],[40,66],[74,48],[60,92]]){c.moveTo(x,y);c.lineTo(x+22,y+7)}c.stroke()}
  else c.drawImage(sprite(k,BGCOL[k][0],1),0,0,112,112);
  return cv.toDataURL()}
function thumbStep(){const t0=performance.now();while(thumbQ.length&&performance.now()-t0<12){const[k,img]=thumbQ.shift();img.src=thumbs[k]||(thumbs[k]=thumb(k))}thumbT=thumbQ.length?setTimeout(thumbStep,16):0}
let pickScroll=0,fxTab='';
/* вкладки тем: вместо названий — значки (помада-губы, бабочка, луна, пиксель-череп, снежинка) */
const FXTABS=[
  ['bimbo','Bimbo / slay','<path d="M2 12c4-1 5-6 8-6l2 2 2-2c3 0 4 5 8 6-4 5-7 6-10 6s-6-1-10-6zM2 12h20"/>'],
  ['y2k','Y2K','<path d="M12 7C9 2 2 3 3 8s4 4 6 4c-4 1-5 8-1 8 3 0 4-3 4-5 0 2 1 5 4 5 4 0 3-7-1-8 2 0 5 1 6-4s-6-6-9-1zM12 7v10"/>'],
  ['witch','Rich Witch','<path d="M15 3a9.5 9.5 0 1 0 6 14A8 8 0 0 1 15 3zM18 5l1 3 3 1-3 1-1 3-1-3-3-1 3-1z"/>'],
  ['digi','DIGICORE','<path d="M5 3h14v3h2v9h-4v6h-2v-3h-2v3h-2v-3H9v3H7v-6H3V6h2zM7 9v3h3V9zM14 9v3h3V9z"/>'],
  ['other','Другие','<circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/>'],
  ['base','Базовые','<path d="M12 2v20M3 7l18 10M3 17L21 7M9 4l3 2 3-2M9 20l3-2 3 2"/>']];
function fxPicker(box,cur,pick){
  const d=document.createElement('div');d.className='fxgrid';thumbQ=[];
  const grp=k=>ART[k]?ART[k].g||'bimbo':'base';
  if(!fxTab)fxTab=grp(cur);
  const tabs=document.createElement('div');tabs.className='fxtabs';
  FXTABS.forEach(([g,n,svg])=>{const b=document.createElement('button');b.innerHTML='<svg viewBox="0 0 24 24">'+svg+'</svg>';b.title=n;b.setAttribute('aria-label',n);
    if(g==fxTab)b.className='on';b.onclick=()=>{fxTab=g;pickScroll=0;fxUI()};tabs.append(b)});
  box.append(tabs);
  BGTYPES.filter(([k])=>k=='none'||grp(k)==fxTab).forEach(([k,n])=>{const o=ART[k];if(o&&o.sec){const h=document.createElement('div');h.className='fxsep';h.textContent=o.sec;d.append(h)}
    const b=document.createElement('button'),img=new Image(),s=document.createElement('span');s.textContent=n;img.alt='';
    if(k==cur)b.className='on';b.onclick=()=>{pickScroll=d.scrollTop;pick(k)};b.append(img,s);d.append(b);
    if(thumbs[k])img.src=thumbs[k];else thumbQ.push([k,img])});
  box.append(d);d.scrollTop=pickScroll;if(thumbQ.length&&!thumbT)thumbT=setTimeout(thumbStep,30)}
function fxColor(box,obj,key,name,after){
  const l=document.createElement('label'),i=document.createElement('input');l.textContent=name;i.type='color';i.value=obj[key];
  i.oninput=()=>{obj[key]=i.value;after&&after()};l.append(i);box.append(l)}
const fx1=v=>(+v).toFixed(1),fxPct=v=>Math.round(v*100)+'%';
function fxUI(){
  const sw=document.getElementById('fxsway'),ol=document.getElementById('fxol'),bg=document.getElementById('fxbg');
  sw.innerHTML=ol.innerHTML=bg.innerHTML='';
  const S=FX.sway;
  fxCheck(sw,S,'on','Покачивать плеер и фон');
  fxSlider(sw,S,'tilt','Наклон в глубину',0,16,.5,v=>fx1(v)+'°');
  fxSlider(sw,S,'roll','Крен вбок',0,8,.25,v=>fx1(v)+'°');
  fxSlider(sw,S,'shift','Смещение',0,5,.1,fx1);
  fxSlider(sw,S,'period','Один цикл, сек (больше = медленнее)',2,16,.5,fx1);
  fxSlider(sw,S,'bg','Качание фона',0,2.5,.1,v=>v?fx1(v):'выкл');
  const rs=document.createElement('button');rs.className='btn';rs.style.marginTop='14px';rs.textContent='Как по умолчанию';rs.onclick=()=>{FX.sway=fxClone(FXDEF.sway);fxUI()};sw.append(rs);
  const O=FX.ol;
  fxColor(ol,FX.chk,'c','Цвет галочки',applyOutline);
  fxCheck(ol,O,'on','Обводка текста',applyOutline);
  fxChips(ol,[['soft','Мягкая'],['line','Контур'],['glow','Ореол']],O.style,k=>{O.style=k;O.on=true;fxUI()});
  fxColor(ol,O,'color','Цвет обводки',applyOutline);
  fxSlider(ol,O,'width','Толщина',.4,2.5,.1,fx1,applyOutline);
  const B=FX.bg;
  fxPicker(bg,B.type,k=>{B.type=k;if(BGCOL[k])[B.c1,B.c2]=BGCOL[k];fxUI()});
  if(B.type!='none'){
    fxColor(bg,B,'c1','Цвет 1');fxColor(bg,B,'c2','Цвет 2');
    if(B.type!='snow'){fxSlider(bg,B,'amount','Количество',.3,2.5,.1,fxPct);fxSlider(bg,B,'size','Размер',.4,2.2,.1,fxPct);fxSlider(bg,B,'speed','Скорость',0,3,.1,fxPct)}}
  applyOutline()}
