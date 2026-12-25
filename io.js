/* LIQUIDMUSIC · варианты интро и аутро (вкладка «Движение») */
/* интро и аутро: v — видимость 0…1 */
const IOS=[['classic','Классика'],['up','Снизу'],['down','Сверху'],['left','Слева'],['right','Справа'],['spin','Вихрь'],['zoom','Из глубины'],['pop','Бимбо-поп'],['flip','Переворот'],['swing','Маятник'],['glitch','Глитч']];
function ioAt(v,first){const u=1-Math.min(1,Math.max(0,v)),o={x:0,y:0,r:0,s:1,sx:1};
  switch(FX.io[first?'in':'out']){case'up':o.y=1.6*u;break;case'down':o.y=-1.6*u;break;case'left':o.x=-1.6*u;break;case'right':o.x=1.6*u;break;
    case'spin':o.r=360*u;o.s=1-.8*u;break;case'zoom':o.s=1+1.8*u;break;case'pop':o.s=1+Math.sin(v*Math.PI*3)*u*.4-.6*u*u;break;
    case'flip':o.sx=Math.max(.02,Math.cos(u*Math.PI/2));break;case'swing':o.r=Math.sin(u*9)*35*u;o.y=-.5*u;break;
    case'glitch':o.x=u>.01?(hsh(Math.floor(v*24))-.5)*u*.7:0;o.sx=1+(hsh(Math.floor(v*31))-.5)*u}return o}
const fxUI2=fxUI;fxUI=function(){fxUI2();const box=$('#fxsway');[['in','Интро'],['out','Аутро']].forEach(([k,n])=>{const h=document.createElement('h4');h.textContent=n;box.append(h);fxChips(box,IOS,FX.io[k],v=>{FX.io[k]=v;vis=0;fxUI()})})};
