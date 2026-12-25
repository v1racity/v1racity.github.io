/* LIQUIDMUSIC · 40 эффектов Y2K (рисуются кодом) и варианты интро/аутро. Фигуры в сетке 100×100: [ключ, название, цвет1, цвет2, контур, детали] */
const Y2K={};[
['bfly','Бабочки','#ff5fc8','#8ef','M50 45C38 8 4 6 8 36c2 14 16 17 26 17C14 58 12 86 30 88c13 1 19-17 20-27c1 10 7 28 20 27c18-2 16-30-4-35c10 0 24-3 26-17C96 6 62 8 50 45z','M50 40v34M50 40L42 24M50 40l8-16M22 28l18 16M78 28L60 44'],
['lips','Глянцевые губы','#ff1f6b','#ff9ac4','M6 48C22 40 32 22 43 28l7 5l7-5c11-6 21 12 37 20C78 76 62 82 50 82S22 76 6 48z','M10 49c18 4 26-4 40 3c14-7 22 1 40-3'],
['cherry','Вишенки','#e3003f','#ff7b9c','M28 56a17 17 0 1 0 .1 0zM72 62a17 17 0 1 0 .1 0z','M28 56C34 34 50 22 66 10M72 62C70 40 68 24 66 10q18-2 26 12q-18 6-26-12'],
['bow','Бантики','#ff7ec4','#ffe0f2','M45 42C24 14 4 20 8 44s22 24 37 12L30 92l18-8l4-24l4 24l18 8l-15-36c15 12 33 12 37-12s-16-30-37-2q-7-6-14 0z','M44 44v14M56 44v14M20 34l22 14M80 34L58 48'],
['tiara','Тиара','#e8e8ff','#ff9ee0','M6 76L12 34l18 18l8-30l12 24l12-24l8 30l18-18l6 42q-44-12-88 0z','M14 68q36-10 72 0M50 26v-12M46 18h8'],
['gem','Бриллианты','#7fe9ff','#e6b3ff','M28 14h44l24 26l-46 50L4 40z','M4 40h92M28 14l8 26l14 50l14-50l8-26M36 40l14-26l14 26'],
['cd','CD-диски','#b9f3ff','#ffc2f4','M50 6a44 44 0 1 0 .1 0zM50 38a12 12 0 1 1-.1 0z','M50 26a24 24 0 1 0 .1 0M20 30l18 12M80 70L62 58'],
['phone','Раскладушки','#ff4fb0','#ffd1ec','M30 4h40q8 0 8 8v34H22V12q0-8 8-8zM22 52h56v36q0 8-8 8H30q-8 0-8-8z','M30 12h40v26H30zM34 62h6M47 62h6M60 62h6M34 73h6M47 73h6M60 73h6M34 84h6M47 84h6M60 84h6'],
['stick','Помады','#ff2d78','#c9a0ff','M38 46V20L62 6v40zM34 48h32v14H34zM30 62h40v32H30z','M38 70v18M44 24v18'],
['heel','Туфельки','#ff3ea5','#ffc1e3','M8 30c12 26 30 36 52 36c14 0 34 6 34 20H62c-10 0-14-10-24-10l-6 2l-4 18h-8l2-34q-14-12-14-32z','M14 34c12 20 28 28 46 28M70 72l8 8'],
['bag','Сумочки','#ff66c4','#ffe3f5','M16 40h68l8 52H8zM30 40c0-40 40-40 40 0h-8c0-28-24-28-24 0z','M16 54q34 18 68 0M50 58a6 6 0 1 0 .1 0'],
['glass','Очки','#ff8ad8','#8af0ff','M4 36h40q4 36-20 36T4 36zM56 36h40q0 36-20 36T56 36z','M44 40q6-8 12 0M12 44l10-4M64 44l10-4M4 36L0 26M96 36l4-10'],
['mirror','Зеркальца','#ffd36e','#ff8fd0','M50 4a32 34 0 1 0 .1 0zM44 70h12l4 26H40z','M50 14a22 24 0 1 0 .1 0M36 30l14-10M36 42l24-18'],
['parf','Духи','#d59bff','#ffc6e5','M38 6h24v18H38zM42 24h16v12H42zM20 36h60q10 30-8 58H28Q10 66 20 36z','M28 52h44M50 60c-20-10-12 18 0 22c12-4 20-32 0-22'],
['ring','Кольца','#ffe27a','#fff6c9','M50 30a32 32 0 1 0 .1 0zM50 42a20 20 0 1 1-.1 0zM34 16l8-12h16l8 12l-16 18z','M34 16h32M42 4l8 30l8-30'],
['flame','Огонь','#ff2e93','#ffd24a','M50 4c6 22 34 30 32 58c-2 46-62 46-64 0c0-16 10-22 14-32q8 8 8 18c10-10 14-26 10-44z','M50 52c14 14 14 34 0 36c-14-2-14-22 0-36'],
['bolt','Молнии','#fff45c','#ff6ad5','M58 2L16 56h26l-8 42l50-60H56z','M54 14L28 50M46 80l24-32'],
['cursor','Курсоры','#f4f4ff','#9bd8ff','M24 6l58 52H54l16 30l-16 8l-14-32l-16 20z','M32 22v42'],
['pxheart','Пиксельные сердца','#ff3b7f','#ffa6c9','M16 14h24v12h20V14h24v12h12v30H84v12H72v12H60v12H40V80H28V68H16V56H4V26h12z','M18 28h16M18 28v16'],
['popup','Окошки','#c6b7ff','#9ff5ff','M6 16h88v68H6z','M6 34h88M74 20v10M82 20l8 10M90 20l-8 10M26 54h48M36 68h28'],
['smile','Смайлики','#fff06a','#ff9fdc','M50 6a44 44 0 1 0 .1 0z','M34 32v14M66 32v14M26 60q24 30 48 0M18 56l12 2M82 56l-12 2'],
['daisy','Ромашки Y2K','#ffffff','#ff9ad9','M50 34C38-6 76-4 62 36C96 14 108 50 66 50c42 12 14 48-10 14c4 42-36 40-22 0C10 98-14 62 30 52C-12 40 14 8 42 36z','M50 40a10 10 0 1 0 .1 0'],
['cloud','Облачка','#ffffff','#b8d8ff','M24 78C0 78 2 46 24 48c0-30 40-36 48-10c28-6 36 40 4 40z','M34 52q6-14 20-12M28 66h16'],
['moon','Полумесяцы','#e5c8ff','#8fd8ff','M62 6C24 4 6 36 14 62s48 46 76 14C48 90 22 40 62 6z','M30 40a5 5 0 1 0 .1 0M44 70a4 4 0 1 0 .1 0'],
['planet','Планеты','#9d7bff','#ff8ed4','M50 20a30 30 0 1 0 .1 0z','M22 40C-10 56 0 72 40 66s62-24 54-34q-6-8-20-4'],
['wings','Крылья ангела','#ffffff','#ffc8ee','M48 60C40 20 20 10 2 14c6 8 4 14 10 18c-6 4 2 12 8 12c-4 8 6 12 12 10c0 10 10 12 16 6zM52 60c8-40 28-50 46-46c-6 8-4 14-10 18c6 4-2 12-8 12c4 8-6 12-12 10c0 10-10 12-16 6z','M14 24q22 4 30 28M86 24q-22 4-30 28'],
['lock','Замочки','#ffcf5a','#ff85c2','M14 44h72v50H14zM28 44V30c0-34 44-34 44 0v14H62V30c0-20-24-20-24 0v14z','M50 62a7 7 0 1 0 .1 0M50 76v10'],
['key','Ключики','#ffe08a','#ffb0e0','M30 4C6 6 8 44 34 44l8-4v56h14V84h16V72H56v-8h12V52H56V40C76 26 60 0 30 4zM34 16a9 9 0 1 1-.1 0z','M49 46v44'],
['note','Ноты','#7df9ff','#ff77d9','M36 16l52-10v62a14 12 0 1 1-10-12V26l-32 7v45a14 12 0 1 1-10-12z','M46 24l32-7'],
['dollar','Мани','#8dffb0','#f9ff8a','M50 6a44 44 0 1 0 .1 0z','M64 32C40 20 26 46 50 50s14 30-14 18M50 18v64'],
['drink','Коктейли','#ff6fae','#7ff0ff','M10 20h80L56 58v28h18v8H26v-8h18V58z','M20 30h60M62 30L80 4M70 26a9 9 0 1 0 .1 0'],
['ice','Мороженое','#ffb4dc','#fff0b8','M28 46h44L50 96zM26 46C6 30 30 14 34 22C34-2 70-2 66 22c10-8 30 10 8 24z','M34 56l24 20M66 56L42 76M50 12v8M38 32l4 6M62 30l-4 6'],
['kitty','Котики','#ffffff','#ffa8d8','M14 8l24 18q12-4 24 0L86 8l4 44c4 56-84 56-80 0z','M32 52v8M68 52v8M46 68h8l-4 5zM6 62l20 4M6 76l20-4M94 62l-20 4M94 76l-20-4'],
['dice','Кубики','#ff4d8d','#ffd0e8','M20 8h60q12 0 12 12v60q0 12-12 12H20Q8 92 8 80V20Q8 8 20 8z','M28 28a5 5 0 1 0 .1 0M72 28a5 5 0 1 0 .1 0M50 45a5 5 0 1 0 .1 0M28 64a5 5 0 1 0 .1 0M72 64a5 5 0 1 0 .1 0'],
['hphones','Наушники','#c58bff','#7fe6ff','M10 58C6-10 94-10 90 58v26q0 10-14 8H66V54h12C82 6 18 6 22 54h12v38H24q-14 2-14-8z','M16 62v22M84 62v22'],
['wand','Волшебные палочки','#fff1a8','#ff8fe0','M34 4l8 20l22 2l-17 14l6 22l-19-12l-19 12l6-22L4 26l22-2zM44 52l8-6l42 46l-8 6z','M34 18v20M24 30h20'],
['game','Приставки','#8affd2','#c29bff','M22 26h56c24 0 28 58 10 58c-12 0-16-18-26-18H38c-10 0-14 18-26 18C-6 84-2 26 22 26z','M28 38v18M19 47h18M68 40a4 4 0 1 0 .1 0M78 50a4 4 0 1 0 .1 0'],
['floppy','Дискеты','#7aa2ff','#ff9bea','M8 8h72l12 12v72H8z','M26 8v26h44V8M56 13v16M22 92V54h56v38M32 66h36M32 78h36'],
['mail','Любовные письма','#ffd4ea','#ff6fb5','M6 22h88v60H6z','M6 22l44 34l44-34M6 82l30-34M94 82L64 48M50 58c-16-10-8-20 0-10c8-10 16 0 0 10'],
['spark','Супер-блики','#ffffff','#ffb6f0','M50 0q6 44 50 50q-44 6-50 50q-6-44-50-50q44-6 50-50z','M50 22v56M22 50h56M36 36l28 28M64 36L36 64']
].forEach(([k,n,c1,c2,d,e])=>{Y2K[k]={d,e};BGTYPES.splice(-1,0,[k,n]);BGCOL[k]=[c1,c2]});
function y2k(k,col,v){const cv=document.createElement('canvas');cv.width=cv.height=200;const c=cv.getContext('2d'),p=new Path2D(Y2K[k].d),e=new Path2D(Y2K[k].e);
  c.translate(30,30);c.scale(1.4,1.4);c.lineJoin=c.lineCap='round';
  const g=c.createLinearGradient(10,0,90,100);[[0,.85],[.3,0],[.48,-.35],[.52,.6],[.7,0],[1,-.3]].forEach(([s,a])=>g.addColorStop(s,shade(col,a)));
  c.shadowColor=shade(col,0,.9);c.shadowBlur=22;c.strokeStyle=shade(col,-.55);c.lineWidth=7;c.stroke(p);c.shadowBlur=0;c.fillStyle=g;c.fill(p,'evenodd');
  c.save();c.clip(p,'evenodd');const gl=c.createLinearGradient(0,0,0,60);gl.addColorStop(0,'rgba(255,255,255,.75)');gl.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=gl;c.beginPath();c.ellipse(45,12,60,34,-.2,0,7);c.fill();
  for(let i=0;i<55;i++){const x=hsh(i+v*9)*100,y=hsh(i+77+v)*100,r=.6+hsh(i+5)*1.7;c.fillStyle=i%3?'rgba(255,255,255,.8)':shade(col,.4,.9);c.beginPath();c.arc(x,y,r,0,7);c.fill()}c.restore();
  c.strokeStyle=shade(col,-.45,.9);c.lineWidth=5;c.stroke(e);c.strokeStyle='#fff';c.lineWidth=2;c.stroke(e);c.lineWidth=1.6;c.stroke(p);
  c.fillStyle='#fff';[[18,14,9],[86,72,6]].forEach(([x,y,r])=>{c.beginPath();c.moveTo(x,y-r);for(const[a,b]of[[r,0],[0,r],[-r,0],[0,-r]])c.quadraticCurveTo(x,y,x+a,y+b);c.fill()});
  return cv}
/* интро и аутро: v — видимость 0…1 */
const IOS=[['classic','Классика'],['up','Снизу'],['down','Сверху'],['left','Слева'],['right','Справа'],['spin','Вихрь'],['zoom','Из глубины'],['pop','Бимбо-поп'],['flip','Переворот'],['swing','Маятник'],['glitch','Глитч']];
function ioAt(v,first){const u=1-Math.min(1,Math.max(0,v)),o={x:0,y:0,r:0,s:1,sx:1};
  switch(FX.io[first?'in':'out']){case'up':o.y=1.6*u;break;case'down':o.y=-1.6*u;break;case'left':o.x=-1.6*u;break;case'right':o.x=1.6*u;break;
    case'spin':o.r=360*u;o.s=1-.8*u;break;case'zoom':o.s=1+1.8*u;break;case'pop':o.s=1+Math.sin(v*Math.PI*3)*u*.4-.6*u*u;break;
    case'flip':o.sx=Math.max(.02,Math.cos(u*Math.PI/2));break;case'swing':o.r=Math.sin(u*9)*35*u;o.y=-.5*u;break;
    case'glitch':o.x=u>.01?(hsh(Math.floor(v*24))-.5)*u*.7:0;o.sx=1+(hsh(Math.floor(v*31))-.5)*u}return o}
const fxUI2=fxUI;fxUI=function(){fxUI2();const box=$('#fxsway');[['in','Интро'],['out','Аутро']].forEach(([k,n])=>{const h=document.createElement('h4');h.textContent=n;box.append(h);fxChips(box,IOS,FX.io[k],v=>{FX.io[k]=v;vis=0;fxUI()})})};
