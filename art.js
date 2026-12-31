/*
 * LIQUIDMUSIC · 40 эффектов Y2K / bimbo / slay.
 * У каждого предмета свой рисунок (draw), свой материал и своё движение (move).
 * Рисунок — в сетке 100×100. Движение зависит только от времени, поэтому превью и MP4 совпадают.
 *   draw(c,a,b,v,f): a — цвет предмета, b — второй цвет, v — вариант 0…3, f — кадр внутренней анимации 0…1
 *   move(t,i,k):     t — секунды, i — номер предмета, k — случайное 0…1
 *                    → x,y (в долях размера), r (рад), sx,sy, al (прозрачность), f (кадр)
 */
const ART=(()=>{
const TAU=Math.PI*2,{sin,cos,abs,min,max,floor,PI}=Math;

/* ───── инструменты и материалы ───── */
const P=d=>new Path2D(d);
const circ=(x,y,r)=>{const p=new Path2D();p.arc(x,y,r,0,TAU);return p};
const oval=(x,y,rx,ry,rot=0)=>{const p=new Path2D();p.ellipse(x,y,rx,ry,rot,0,TAU);return p};
const box=(x,y,w,h,r=0)=>{const p=new Path2D();p.roundRect(x,y,w,h,r);return p};
const poly=pts=>{const p=new Path2D();pts.forEach(([x,y],i)=>i?p.lineTo(x,y):p.moveTo(x,y));p.closePath();return p};
const lin=(c,x0,y0,x1,y1,st)=>{const g=c.createLinearGradient(x0,y0,x1,y1);st.forEach(([o,col])=>g.addColorStop(o,col));return g};
const rad=(c,x,y,r0,r,st)=>{const g=c.createRadialGradient(x,y,r0,x,y,r);st.forEach(([o,col])=>g.addColorStop(o,col));return g};
const fill=(c,p,s,rule)=>{c.fillStyle=s;c.fill(p,rule||'nonzero')};
const line=(c,p,s,w)=>{c.strokeStyle=s;c.lineWidth=w;c.stroke(p)};
const clip=(c,p,fn,rule)=>{c.save();c.clip(p,rule||'nonzero');fn();c.restore()};
const glow=(c,p,col,blur,rule)=>{c.save();c.shadowColor=col;c.shadowBlur=blur;c.fillStyle=col;c.fill(p,rule||'nonzero');c.restore()};
/* хром: полосы горизонта, как на металле 2000-х */
const chrome=(c,col,y0=0,y1=100,x=0)=>lin(c,x,y0,100-x,y1,[[0,shade(col,.9)],[.22,shade(col,.35)],[.44,shade(col,.8)],[.5,shade(col,-.55)],[.62,shade(col,-.15)],[.82,shade(col,.55)],[1,shade(col,-.35)]]);
const gold=(c,y0=0,y1=100)=>chrome(c,'#f0b84a',y0,y1,20);
const holo=(c,x0=0,y0=0,x1=100,y1=100)=>lin(c,x0,y0,x1,y1,[[0,'#ffb8ea'],[.2,'#b9a6ff'],[.4,'#9ff1ff'],[.55,'#d8ffd0'],[.7,'#fff3b0'],[.85,'#ffb8d8'],[1,'#c6a8ff']]);
/* желе: объёмная глянцевая пластмасса */
function jelly(c,p,col,cx=38,cy=30,r=70,rule){
  fill(c,p,rad(c,cx,cy,2,r,[[0,shade(col,.7)],[.3,shade(col,.15)],[.72,shade(col,-.08)],[1,shade(col,-.48)]]),rule);
  clip(c,p,()=>{c.save();c.shadowColor=shade(col,.75,.95);c.shadowBlur=9;c.lineWidth=3;c.strokeStyle=shade(col,.6,.55);c.translate(0,-3.5);c.stroke(p);c.restore()},rule)}
const gloss=(c,x,y,rx,ry,rot=0,a=.85)=>{c.save();c.translate(x,y);c.rotate(rot);fill(c,oval(0,0,rx,ry),lin(c,0,-ry,0,ry,[[0,`rgba(255,255,255,${a})`],[1,'rgba(255,255,255,0)']]));c.restore()};
const edge=(c,p,col,w=1.6)=>line(c,p,col,w);
function spark(c,x,y,r,col='#fff'){
  c.save();c.shadowColor=col;c.shadowBlur=8;c.fillStyle=col;c.beginPath();c.moveTo(x,y-r);
  for(const[a,b]of[[r,0],[0,r],[-r,0],[0,-r]])c.quadraticCurveTo(x+a*.04,y+b*.04,x+a,y+b);
  c.fill();c.restore()}
/* страза: восемь граней и блик */
function stone(c,x,y,r,col='#ffffff'){
  fill(c,circ(x,y,r*1.22),shade('#8890a8',-.1,.8));
  for(let i=0;i<8;i++){const a=i*TAU/8,b=a+TAU/8;fill(c,poly([[x,y],[x+cos(a)*r,y+sin(a)*r],[x+cos(b)*r,y+sin(b)*r]]),shade(col,[.85,.2,.6,-.2,.95,.05,.5,-.35][i]))}
  fill(c,circ(x-r*.28,y-r*.32,r*.26),'#fff')}
const stones=(c,list,r,col)=>list.forEach(([x,y])=>stone(c,x,y,r,col));
function pearl(c,x,y,r,col='#fff4fa'){
  fill(c,circ(x,y,r),rad(c,x-r*.35,y-r*.4,0,r*1.5,[[0,'#fff'],[.35,col],[.75,shade(col,-.18)],[1,shade('#8a6fb0',0)]]));
  fill(c,circ(x-r*.32,y-r*.36,r*.2),'#fff')}
function flecks(c,p,col,seed,n=70,rule){
  clip(c,p,()=>{for(let i=0;i<n;i++){const x=hsh(i*3.1+seed)*100,y=hsh(i*7.7+seed+1)*100,r=.4+hsh(i+seed+9)*1.3;
    fill(c,circ(x,y,r),i%4==0?'#fff':i%4==1?shade(col,.65,.9):i%4==2?shade(col,-.35,.7):'rgba(190,240,255,.85)')}},rule)}
/* мех/плюш */
function fur(c,p,col,n,seed){
  clip(c,p,()=>{c.lineCap='round';for(let i=0;i<n;i++){const x=hsh(i*5.3+seed)*100,y=hsh(i*9.1+seed)*100,a=Math.atan2(y-50,x-50)+hsh(i)-.5;
    c.strokeStyle=shade(col,[.6,.25,-.12,.85][i%4],.75);c.lineWidth=.8;c.beginPath();c.moveTo(x,y);c.lineTo(x+cos(a)*4.5,y+sin(a)*4.5);c.stroke()}})}
const heartP=(x,y,s)=>{const p=new Path2D();p.moveTo(x,y+s*.9);p.bezierCurveTo(x-s*1.5,y,x-s*.9,y-s*1.15,x,y-s*.4);p.bezierCurveTo(x+s*.9,y-s*1.15,x+s*1.5,y,x,y+s*.9);return p};
const starP=(x,y,R,r,n=5)=>poly(Array.from({length:n*2},(_,i)=>{const a=-PI/2+i*PI/n,d=i%2?r:R;return[x+cos(a)*d,y+sin(a)*d]}));
const curve=(c,pts,col,w)=>{const p=new Path2D();p.moveTo(...pts[0]);p.bezierCurveTo(...pts[1],...pts[2],...pts[3]);c.lineCap='round';line(c,p,col,w)};

/* ───── предметы ───── */
const A={};
const add=(k,n,c1,c2,draw,move,o)=>A[k]=Object.assign({n,c:[c1,c2],draw,move,dir:1,speed:1,size:1,frames:1},o);
const sway=(t,k,f,a)=>sin(t*f+k*TAU)*a;

add('bfly','Бабочки','#ff5fc8','#7fdcff',(c,a,b,v)=>{
  const wing=()=>{const up=P('M50 44C42 12 12-2 4 12C-2 26 10 40 24 45C32 50 44 50 50 48z'),dn=P('M50 50C34 48 14 54 14 70C14 84 24 82 28 92C38 100 50 76 50 56z');
    for(const[p,y]of[[up,20],[dn,74]]){glow(c,p,shade(a,.2,.7),9);
      fill(c,p,rad(c,48,48,2,52,[[0,'#fff'],[.3,shade(b,.2)],[.68,a],[1,shade(a,-.45)]]));
      clip(c,p,()=>{for(let i=0;i<6;i++)curve(c,[[50,48],[36,y+i*3-8],[20,y+i*9-22],[2,y+i*13-34]],'rgba(255,255,255,.55)',.7)});
      edge(c,p,shade(a,-.6),2.2)}
    [[9,14],[7,23],[12,31],[20,77],[26,87],[17,68]].forEach(([x,y],i)=>pearl(c,x+1,y,i%3?1.5:2.1));
    stone(c,26,26,3.6,b);stone(c,30,66,2.6,b)};
  wing();c.save();c.translate(100,0);c.scale(-1,1);wing();c.restore();
  fill(c,oval(50,55,3.6,22),chrome(c,'#c9b8ff',30,80,46));fill(c,circ(50,30,5),chrome(c,'#c9b8ff',24,36,44));
  for(const s of[-1,1]){curve(c,[[50,27],[50+s*4,14],[50+s*10,10],[50+s*15,8]],'#e9e0ff',1.3);pearl(c,50+s*15,8,2.6)}
},(t,i,k)=>({x:sway(t,k,1.1,.9),y:sway(t,k,2.3,.25),r:sway(t,k,1.1,.35),sx:.25+.75*abs(cos(t*(7+k*3)+i))}),{dir:-1,speed:1.1});

add('lips','Глянцевые губы','#ff1f6b','#ff9ac4',(c,a,b,v)=>{
  const up=P('M4 48C18 40 28 18 40 20C45 21 48 27 50 28C52 27 55 21 60 20C72 18 82 40 96 48C74 50 62 46 50 50C38 46 26 50 4 48z'),
        dn=P('M4 48C26 51 38 49 50 53C62 49 74 51 96 48C84 72 68 84 50 84S16 72 4 48z');
  glow(c,dn,shade(a,0,.55),14);glow(c,up,shade(a,0,.55),10);
  jelly(c,up,shade1(a,-.14),36,24,58);jelly(c,dn,a,40,56,56);
  if(v%2){flecks(c,dn,a,v,60);flecks(c,up,a,v+4,40)}
  clip(c,dn,()=>{for(let i=0;i<9;i++)curve(c,[[18+i*8,50],[20+i*7.6,60],[24+i*6.6,72],[30+i*5,86]],shade(a,-.45,.22),.8)});
  gloss(c,35,62,13,6.5,.18,.95);gloss(c,63,65,6,3,-.2,.8);gloss(c,36,30,8,3.6,-.45,.8);gloss(c,64,29,5,2.4,.45,.6);
  curve(c,[[6,48],[30,50],[40,48],[50,52]],shade(a,-.65),1.6);curve(c,[[50,52],[60,48],[70,50],[94,48]],shade(a,-.65),1.6);
  spark(c,30,57,7);spark(c,72,74,4)
},(t,i,k)=>{const q=(t*.55+k)%1,m=q<.18?sin(q/.18*PI):0;return{x:sway(t,k,.8,.35),r:sway(t,k,.6,.22)+(k-.5)*.6,sx:1+m*.18,sy:1-m*.28}},{dir:-1,speed:.8});

add('cherry','Вишенки','#e3003f','#ff7b9c',(c,a,b,v)=>{
  curve(c,[[29,62],[32,36],[48,22],[64,9]],'#2f7d3a',3.6);curve(c,[[70,70],[72,44],[66,26],[64,9]],'#2f7d3a',3.6);
  curve(c,[[29,62],[32,36],[48,22],[64,9]],'#8fe08a',1.1);curve(c,[[70,70],[72,44],[66,26],[64,9]],'#8fe08a',1.1);
  const leaf=P('M64 9C74-2 90 2 98 16C86 24 70 22 64 9z');fill(c,leaf,lin(c,64,0,96,22,[[0,'#b8f59a'],[.5,'#3fae4f'],[1,'#146b34']]));curve(c,[[65,10],[74,10],[84,12],[95,16]],'#d9ffc4',.9);gloss(c,79,7,9,3,.25,.7);
  for(const[x,y,r]of[[28,74,20],[70,80,17]]){const p=P(`M${x} ${y-r*.72}C${x+r*.5} ${y-r*1.2} ${x+r*1.2} ${y-r*.5} ${x+r} ${y+r*.2}C${x+r*.85} ${y+r*1.15} ${x-r*.85} ${y+r*1.15} ${x-r} ${y+r*.2}C${x-r*1.2} ${y-r*.5} ${x-r*.5} ${y-r*1.2} ${x} ${y-r*.72}z`);
    glow(c,p,shade(a,0,.55),10);jelly(c,p,a,x-r*.35,y-r*.35,r*1.55);
    gloss(c,x-r*.4,y-r*.36,r*.34,r*.2,-.6,1);fill(c,circ(x-r*.56,y-r*.02,r*.07),'#fff');curve(c,[[x+r*.72,y+r*.2],[x+r*.6,y+r*.66],[x+r*.2,y+r*.84],[x-r*.1,y+r*.86]],shade(b,.3,.8),2)}
  fill(c,circ(64,9,3.4),'#5b3a1e');spark(c,44,62,5)
},(t,i,k)=>{const r=sway(t,k,2.2,.45);return{r,x:-sin(r)*.42,y:(cos(r)-1)*.42}},{speed:1.15});

add('bow','Бантики','#ff7ec4','#ffe0f2',(c,a,b,v)=>{
  const satin=p=>{fill(c,p,lin(c,6,10,94,80,[[0,shade(a,-.18)],[.16,shade(a,.65)],[.32,a],[.5,shade(a,-.3)],[.68,shade(a,.55)],[.84,a],[1,shade(a,-.3)]]));edge(c,p,shade(a,-.45),1.3)};
  const tl=P('M45 46C38 60 28 78 16 88L27 88L31 97C40 82 48 64 52 50z'),tr=P('M55 46C62 60 72 78 84 88L73 88L69 97C60 82 52 64 48 50z'),
        ll=P('M46 40C30 14 6 10 6 34C4 58 24 62 46 48z'),lr=P('M54 40C70 14 94 10 94 34C96 58 76 62 54 48z');
  glow(c,ll,shade(a,.2,.55),10);glow(c,lr,shade(a,.2,.55),10);satin(tl);satin(tr);satin(ll);satin(lr);
  for(const s of[1,-1]){c.save();c.translate(50,44);c.scale(s,1);fill(c,P('M-6-2C-16-18-30-18-32-8C-24-4-14-1-6 2z'),shade(a,-.45,.75));
    curve(c,[[-6,4],[-18,10],[-28,14],[-38,8]],shade(a,.8,.8),1.6);curve(c,[[-8,-6],[-16,-24],[-34,-28],[-40,-14]],shade(a,.85,.7),2.2);c.restore()}
  const kn=box(41,34,18,22,7);satin(kn);gloss(c,48,39,6,3,-.3);
  if(v%2){stones(c,[[50,45]],6,b);stones(c,[[50,37],[50,53]],2.4,b)}else{pearl(c,50,45,5.5,b)}
  spark(c,20,22,5);spark(c,80,58,3.5)
},(t,i,k)=>({x:sway(t,k,1.4,.5),r:sway(t,k,1.4,.4),sx:1-.14*abs(sin(t*3+i)),sy:1+.05*sin(t*6+i)}),{speed:.7});

add('tiara','Тиара','#e8e8ff','#ff9ee0',(c,a,b,v,f)=>{
  const base=P('M6 74Q50 60 94 74L92 84Q50 71 8 84z'),crown=P('M9 72L10 40Q18 58 27 54Q36 46 36 28Q42 48 50 12Q58 48 64 28Q64 46 73 54Q82 58 90 40L91 72Q50 59 9 72z');
  glow(c,crown,shade(b,.3,.8),14);fill(c,crown,chrome(c,a,8,86));edge(c,crown,shade(a,-.4),1.2);
  fill(c,base,chrome(c,a,62,86));edge(c,base,shade(a,-.45),1);
  c.save();c.setLineDash([.1,4.4]);c.lineCap='round';line(c,P('M10 70Q50 57 90 70'),'#fff',2.8);line(c,P('M9 81Q50 68 91 81'),'#fff',2.4);c.restore();
  for(const[x,y]of[[10,39],[36,27],[64,27],[90,39]])pearl(c,x,y,4.2);
  stone(c,50,12,6,b);
  const hp=heartP(50,48,9.5);jelly(c,hp,b,47,44,14);edge(c,hp,'#fff',1.3);gloss(c,46,45,3.5,2,-.5);
  stones(c,[[24,66],[37,64],[63,64],[76,66]],3.6,b);stones(c,[[50,64]],4.8,a);stones(c,[[27,58],[73,58]],2.2,'#ffffff');
  const x=8+f*84;spark(c,x,76-sin(f*PI)*14,9);spark(c,100-x,46-sin(f*PI)*22,5)
},(t,i,k)=>({x:sway(t,k,.5,.25),y:sway(t,k,1.6,.14),r:sway(t,k,.9,.14),f:(t*.6+k)%1}),{dir:-1,speed:.45,frames:8,size:1.05});

add('gem','Бриллианты','#7fe9ff','#e6b3ff',(c,a,b,v,f)=>{
  const top=[[28,14],[72,14],[96,40],[4,40]],all=P('M28 14H72L96 40L50 94L4 40z');glow(c,all,shade(a,.2,.85),18);
  const cut=(pts,k)=>{const l=sin(f*TAU+k*1.9);const p=poly(pts);fill(c,p,shade(k%3==0?b:a,l*.5+.12-(k%2)*.16,.94));edge(c,p,'rgba(255,255,255,.75)',.8)};
  [[[4,40],[28,14],[34,40]],[[28,14],[50,14],[34,40]],[[34,40],[50,14],[66,40]],[[50,14],[72,14],[66,40]],[[72,14],[96,40],[66,40]],
   [[4,40],[34,40],[50,94]],[[34,40],[50,40],[50,94]],[[50,40],[66,40],[50,94]],[[66,40],[96,40],[50,94]]].forEach(cut);
  clip(c,all,()=>{fill(c,poly([[14,0],[40,0],[20,100],[-6,100]]),'rgba(255,255,255,.22)');fill(c,poly([[30,44],[41,44],[49,80]]),'rgba(255,255,255,.55)')});
  edge(c,all,'#fff',1.8);spark(c,30,24,6+6*abs(sin(f*PI)));spark(c,76,38,4+7*abs(cos(f*PI*2)));spark(c,52,70,3+3*abs(sin(f*PI*3)))
},(t,i,k)=>({x:sway(t,k,.7,.15),r:sway(t,k,1,.3),sx:.72+.28*abs(cos(t*1.3+i)),f:(t*.5+k)%1}),{speed:1.3,frames:10,size:.85});

add('cd','CD-диски','#b9f3ff','#ffc2f4',(c,a,b,v,f)=>{
  const disc=new Path2D(circ(50,50,46));disc.addPath(circ(50,50,7));
  glow(c,circ(50,50,45),shade(a,.3,.6),12);
  if(c.createConicGradient){const g=c.createConicGradient(f*TAU,50,50);['#eef2ff',a,'#b69cff',b,'#fff6b8','#b8ffd9','#eef2ff',a,'#b69cff',b,'#fff6b8','#b8ffd9','#eef2ff'].forEach((col,i)=>g.addColorStop(i/12,col));fill(c,disc,g,'evenodd')}
  else fill(c,disc,holo(c),'evenodd');
  fill(c,disc,rad(c,50,50,8,46,[[0,'rgba(255,255,255,.75)'],[.35,'rgba(160,165,190,.25)'],[.7,'rgba(255,255,255,0)'],[1,'rgba(255,255,255,.5)']]),'evenodd');
  for(let r=21;r<45;r+=2.4)line(c,circ(50,50,r),'rgba(255,255,255,.16)',.6);
  clip(c,disc,()=>{c.save();c.translate(50,50);c.rotate(-.7+f*TAU);for(const s of[0,PI]){c.beginPath();c.moveTo(0,0);c.arc(0,0,50,s-.16,s+.16);c.fillStyle='rgba(255,255,255,.6)';c.fill()}c.restore()},'evenodd');
  fill(c,circ(50,50,16),'rgba(235,240,255,.55)');line(c,circ(50,50,16),'#fff',1.4);line(c,circ(50,50,7),shade('#8a90b0',0),2);line(c,circ(50,50,46),'#fff',1.8);
  if(v%2){fill(c,heartP(50,76,9),shade(b,-.15,.9));edge(c,heartP(50,76,9),'#fff',1.2)}else fill(c,starP(50,77,9,4),shade(a,-.3,.9));
  spark(c,24,28,8)
},(t,i,k)=>({r:t*.5*(i%2?1:-1)+i,sx:max(.08,abs(cos(t*(.7+k*.5)+k*6))),f:(t*.35+k)%1}),{frames:12,speed:.9});

add('phone','Раскладушки','#ff4fb0','#ffd1ec',(c,a,b,v,f)=>{
  const lid=box(25,2,50,46,11),base=box(23,50,54,48,11);
  glow(c,lid,shade(a,0,.6),12);jelly(c,lid,a,34,8,56);jelly(c,base,a,34,54,60);
  const scr=box(31,8,38,32,4);fill(c,scr,lin(c,31,8,69,40,[[0,'#c9f6ff'],[.5,'#ffc6f1'],[1,'#b9a2ff']]));
  clip(c,scr,()=>{const s=8+1.6*sin(f*TAU);fill(c,heartP(50,23,s),a);edge(c,heartP(50,23,s),'#fff',1.4);
    for(let i=0;i<4;i++)fill(c,box(33+i*3,13-i*1.3,2,2+i*1.3),'#fff');fill(c,box(60,10,7,3.4,1),'#fff');
    fill(c,poly([[31,8],[52,8],[34,40],[31,40]]),'rgba(255,255,255,.3)')});
  edge(c,scr,chrome(c,'#dfe2f5',6,42),2.2);
  for(let y=0;y<4;y++)for(let x=0;x<3;x++){const k=box(32+x*13,63+y*8,10,6,3);fill(c,k,chrome(c,b,63+y*8,69+y*8,30));fill(c,circ(37+x*13,66+y*8,.9),shade(a,-.3))}
  const pad=oval(50,56,10,4.6);fill(c,pad,chrome(c,'#dfe2f5',51,61,30));fill(c,circ(50,56,2.2),a);
  fill(c,box(21,46,58,6,3),chrome(c,'#dfe2f5',46,52));
  stones(c,[[28,45],[36,45],[44,45],[52,45],[60,45],[68,45]].map(([x,y])=>[x+2,y-.5]),2,b);
  curve(c,[[73,12],[92,10],[96,34],[86,46]],'#fff',.8);const ch=starP(85,54,9,4.4);fill(c,ch,holo(c,76,45,94,63));edge(c,ch,'#fff',1.2);
  gloss(c,33,5.5,8,2,-.1);spark(c,70,10,6)
},(t,i,k)=>{const q=(t*.5+k)%1,z=q<.3?sin(t*55)*(1-q/.3):0;return{x:sway(t,k,.6,.2)+z*.05,r:(k-.5)*.7+z*.16,f:(t*1.6+k)%1}},{speed:.85,frames:6,size:1.1});

add('stick','Помады','#ff2d78','#c9a0ff',(c,a,b,v)=>{
  const bullet=P('M39 46V24Q39 20 44 18L57 6Q61 4 61 10V46z');glow(c,bullet,shade(a,0,.7),10);
  fill(c,bullet,lin(c,39,0,61,0,[[0,shade(a,-.38)],[.3,shade(a,.45)],[.5,a],[1,shade(a,-.42)]]));
  clip(c,bullet,()=>fill(c,poly([[39,24],[61,6],[61,14],[39,30]]),shade(a,.55,.65)));gloss(c,45,31,2.6,12,0,.95);
  fill(c,box(36,44,28,14,2),gold(c,44,58));fill(c,box(30,56,40,40,4),lin(c,30,0,70,0,[[0,shade(b,-.45)],[.18,shade(b,.6)],[.34,b],[.62,shade(b,-.25)],[.82,shade(b,.75)],[1,shade(b,-.4)]]));
  for(const y of[58,90])fill(c,box(30,y,40,3),gold(c,y,y+3));
  const lab=heartP(50,75,9);fill(c,lab,gold(c,66,84));edge(c,lab,'#fff',1);stones(c,[[50,74]],3,a);
  if(v%2)for(let i=0;i<6;i++)stone(c,34+i*6.4,65,2,'#ffffff');
  gloss(c,36,70,2,14,0,.9);spark(c,56,11,7);spark(c,70,58,4)
},(t,i,k)=>({y:sway(t,k,1.8,.12),r:(k-.5)*1.2+sway(t,k,.9,.3),sx:.8+.2*cos(t*2+i)}),{speed:1});

add('heel','Туфельки','#ff3ea5','#ffc1e3',(c,a,b,v)=>{
  const shoe=P('M13 24C22 42 38 62 57 66C67 67 80 72 90 78C99 84 96 89 86 89H68C56 88 50 76 42 68C36 62 26 61 17 62C10 52 9 36 13 24z'),
        heel=P('M14 56H31C25 62 23 70 23 78L22 95H17L15 76C13 68 12 62 14 56z');
  jelly(c,heel,shade1(a,-.18),18,62,34);fill(c,box(16,93,7,4,1.5),gold(c,93,97));
  glow(c,shoe,shade(a,0,.65),12);jelly(c,shoe,a,32,48,66);
  if(v%2)flecks(c,shoe,a,v,120);
  fill(c,P('M15 28C25 46 39 61 57 65C65 66 71 68 76 70C64 73 52 73 42 65C30 57 19 45 15 28z'),shade(b,-.06));
  curve(c,[[13,24],[22,44],[39,63],[58,66]],'#fff',1.7);curve(c,[[58,66],[70,68],[82,73],[90,78]],'#fff',1.2);
  curve(c,[[43,70],[52,82],[58,88],[72,88]],shade(a,-.55),2.2);
  const strap=P('M13 36C24 22 40 28 36 44C34 50 30 52 27 50');c.lineCap='round';line(c,strap,shade(a,-.35),4.6);line(c,strap,a,2.8);stone(c,35,35,3.4,'#ffffff');
  const bx=76,by=73;for(const s of[-1,1]){const p=P(`M${bx} ${by}C${bx+s*5} ${by-13} ${bx+s*19} ${by-10} ${bx+s*14} ${by+1}C${bx+s*13} ${by+9} ${bx+s*5} ${by+5} ${bx} ${by}z`);jelly(c,p,b,bx+s*5,by-5,16);edge(c,p,'#fff',1)}
  stone(c,bx,by,4.2,'#ffffff');
  gloss(c,25,54,9,3.2,.5,.9);gloss(c,66,81,15,2.6,.2,.9);gloss(c,19,68,1.3,9,0,.9);spark(c,92,82,6);spark(c,46,40,5)
},(t,i,k)=>{const s=t*3+k*TAU;return{x:sway(t,k,.55,.8),y:-abs(sin(s))*.22,r:cos(s)*.2,sx:i%2?-1:1}},{speed:.8,size:1.05});

add('bag','Сумочки','#ff66c4','#ffe3f5',(c,a,b,v)=>{
  c.lineCap='round';const h=P('M30 46C28 2 72 2 70 46');line(c,h,shade(a,-.45),7);line(c,h,gold(c,6,46),4);c.save();c.setLineDash([3,3]);line(c,h,shade('#fff3c0',0),1.4);c.restore();
  const body=P('M18 42H82Q88 42 89 50L94 86Q95 94 86 94H14Q5 94 6 86L11 50Q12 42 18 42z');glow(c,body,shade(a,0,.6),12);
  jelly(c,body,a,34,50,70);
  clip(c,body,()=>{if(v%2){c.lineWidth=.9;for(let i=-6;i<14;i++){for(const s of[1,-1]){c.strokeStyle=shade(a,-.4,.6);c.beginPath();c.moveTo(i*13,40);c.lineTo(i*13+s*56,96);c.stroke();c.strokeStyle=shade(a,.6,.5);c.beginPath();c.moveTo(i*13+1.2,40);c.lineTo(i*13+s*56+1.2,96);c.stroke()}}}
    else{for(let y=50;y<98;y+=11)for(let x=4;x<100;x+=13){const o=(y%22?6:0);fill(c,heartP(x+o,y,3),shade(b,.1,.55))}}});
  const flap=P('M17 41H83L86 56Q68 74 50 66Q32 74 14 56z');jelly(c,flap,shade1(a,.12),36,44,56);edge(c,flap,shade(a,-.4),1.2);
  c.save();c.setLineDash([2.4,2.4]);line(c,P('M18 45H82M18 55Q33 68 50 61Q67 68 82 55'),'rgba(255,255,255,.75)',.9);c.restore();
  const hp=heartP(50,66,9);fill(c,hp,gold(c,56,76));edge(c,hp,'#fff',1.2);stones(c,[[50,65]],3.4,b);
  for(const x of[30,70]){line(c,circ(x,43,3.6),gold(c,39,47),2.2)}
  gloss(c,30,46,11,3,-.05);spark(c,80,80,6)
},(t,i,k)=>{const r=sway(t,k,2,.34);return{r,x:-sin(r)*.45,y:(cos(r)-1)*.45}},{speed:.95});

add('glass','Очки','#ff8ad8','#8af0ff',(c,a,b,v,f)=>{
  const lens=x=>v%2?heartP(x,49,20):box(x-21,36,42,30,[9,9,17,17]);
  for(const s of[-1,1]){curve(c,[[50+s*44,42],[50+s*52,32],[50+s*48,24],[50+s*42,26]],chrome(c,a,20,46),4.5)}
  curve(c,[[41,44],[46,35],[54,35],[59,44]],chrome(c,a,34,46),4);
  for(const x of[25,75]){const p=lens(x);glow(c,p,shade(a,0,.7),10);
    fill(c,p,lin(c,x-20,32,x+16,68,[[0,shade(a,-.2,.95)],[.45,shade(a,.25,.75)],[1,shade(b,0,.7)]]));
    clip(c,p,()=>{const o=-50+f*100;fill(c,poly([[x+o,20],[x+o+10,20],[x+o-12,80],[x+o-22,80]]),'rgba(255,255,255,.65)');fill(c,poly([[x-6,30],[x-1,30],[x-16,72],[x-21,72]]),'rgba(255,255,255,.35)')});
    edge(c,p,chrome(c,a,28,72),4.5);edge(c,p,'#fff',1)}
  stones(c,[[7,39],[12,35],[18,33.5],[93,39],[88,35],[82,33.5]],2.3,b);spark(c,10,37,8);spark(c,66,42,5)
},(t,i,k)=>({x:sway(t,k,.7,.8),y:sway(t,k,1.9,.1),r:sway(t,k,.7,.26),f:(t*.7+k)%1}),{speed:.6,frames:10,size:1.15});

add('mirror','Зеркальца','#ffd36e','#ff8fd0',(c,a,b,v,f)=>{
  const hd=P('M43 64H57L54 92Q50 100 46 92z');jelly(c,hd,b,46,70,30);for(const y of[66,73])fill(c,box(42,y,16,3.4,1.7),chrome(c,a,y,y+4));stone(c,50,88,3,a);
  const rim=oval(50,36,35,34);glow(c,rim,shade(a,0,.75),14);fill(c,rim,chrome(c,a,2,70,18));
  for(let i=0;i<20;i++){const q=i*TAU/20;fill(c,circ(50+cos(q)*34,36+sin(q)*33,3.6),chrome(c,a,30+sin(q)*33,42+sin(q)*33,20))}
  const gl=oval(50,36,26,25);fill(c,gl,lin(c,26,12,74,60,[[0,'#f4fbff'],[.4,'#b9d8ff'],[.62,'#8f9ed8'],[1,shade(b,.35)]]));
  clip(c,gl,()=>{const o=-45+f*90;fill(c,poly([[46+o,0],[58+o,0],[34+o,80],[22+o,80]]),'rgba(255,255,255,.8)');fill(c,poly([[62+o,0],[66+o,0],[42+o,80],[38+o,80]]),'rgba(255,255,255,.6)')});
  edge(c,gl,'#fff',1.6);for(let i=0;i<14;i++){const q=i*TAU/14+.2;stone(c,50+cos(q)*29.5,36+sin(q)*28.5,1.8,b)}
  const bw=heartP(50,66,8);jelly(c,bw,b,46,62,14);edge(c,bw,'#fff',1);spark(c,28,14,8);spark(c,68,48,4)
},(t,i,k)=>({y:sway(t,k,1.3,.12),r:sway(t,k,.8,.28),sx:max(.25,abs(cos(sway(t,k,.9,1.3)))),f:(t*.55+k)%1}),{speed:.75,frames:10,size:1.05});

add('parf','Духи','#d59bff','#ffc6e5',(c,a,b,v,f)=>{
  const bot=v%2?heartP(50,66,32):box(22,36,56,60,[10,10,22,22]);glow(c,bot,shade(a,.1,.75),14);
  fill(c,bot,lin(c,20,30,82,96,[[0,'rgba(255,255,255,.55)'],[.5,shade(a,.45,.35)],[1,shade(a,0,.55)]]));
  clip(c,bot,()=>{const y=62+sin(f*TAU)*1.6,p=new Path2D();p.moveTo(0,y);p.bezierCurveTo(30,y-7+sin(f*TAU)*4,70,y+7-sin(f*TAU)*4,100,y);p.lineTo(100,100);p.lineTo(0,100);
    fill(c,p,lin(c,0,58,0,98,[[0,shade(b,.15,.95)],[1,shade(a,-.18,.95)]]));for(let i=0;i<6;i++){const q=(f+i/6)%1;line(c,circ(32+i*7,94-q*30,1.4+i%3*.5),'rgba(255,255,255,.8)',.8)}});
  edge(c,bot,'#fff',2.2);gloss(c,31,52,4,13,.1,.9);curve(c,[[70,50],[76,62],[74,78],[66,88]],'rgba(255,255,255,.7)',2.2);
  const lab=oval(50,66,13,10);fill(c,lab,'rgba(255,255,255,.88)');line(c,lab,gold(c,56,76),1.8);fill(c,heartP(50,66,5),shade(b,-.35));
  fill(c,box(41,27,18,11,2),gold(c,27,38));const cap=P('M50 2L66 12L62 27H38L34 12z');fill(c,cap,shade(b,.35,.9));
  [[[50,2],[34,12],[50,14]],[[50,2],[66,12],[50,14]],[[34,12],[38,27],[50,14]],[[66,12],[62,27],[50,14]]].forEach((p,i)=>fill(c,poly(p),shade(b,[.7,.2,-.1,.45][i],.85)));edge(c,cap,'#fff',1.3);spark(c,42,9,6);
  curve(c,[[59,31],[68,28],[74,32],[74,40]],shade(b,-.1),2);jelly(c,oval(75,46,7,8),b,72,42,12);
  for(let i=0;i<12;i++){const q=(f+i/12)%1,x=36-q*32,y=30-q*18+(hsh(i)-.5)*26*q;fill(c,circ(x,y,.7+q*1.8),`rgba(255,255,255,${(1-q)*.95})`)}
},(t,i,k)=>({x:sway(t,k,.6,.22),y:sway(t,k,1.5,.12),r:sway(t,k,.9,.18),f:(t*.8+k)%1}),{dir:-1,speed:.55,frames:10,size:1.1});

add('ring','Кольца','#ffe27a','#fff6c9',(c,a,b,v,f)=>{
  const band=new Path2D(circ(50,62,34));band.addPath(circ(50,62,25));
  c.save();c.shadowColor=shade(a,.1,.8);c.shadowBlur=12;fill(c,band,chrome(c,a,28,96,16),'evenodd');c.restore();
  line(c,circ(50,62,33),'rgba(255,255,255,.85)',1.2);line(c,circ(50,62,26),shade(a,-.45),1.4);
  for(let i=0;i<13;i++){const q=PI*.12+i*PI*.063;stone(c,50+cos(q)*29.5,62+sin(q)*29.5,2,'#ffffff')}
  for(const s of[-1,1])curve(c,[[50+s*12,32],[50+s*18,26],[50+s*18,18],[50+s*15,14]],gold(c,12,34),4);
  const heart=v%2,st=heart?heartP(50,18,17):P('M36 2H64L72 14L50 36L28 14z'),col=heart?'#ff6fc2':'#cdefff';
  glow(c,st,shade(col,.2,.9),14);fill(c,st,shade(col,.1,.95));
  clip(c,st,()=>{[[[28,14],[38,2],[42,16]],[[42,16],[50,2],[58,16]],[[58,16],[64,2],[74,14]],[[28,12],[42,16],[50,38]],[[42,16],[58,16],[50,38]],[[58,16],[74,14],[50,38]]].forEach((p,i)=>fill(c,poly(p),shade(col,sin(f*TAU+i*1.7)*.65,.92)))});
  edge(c,st,'#fff',1.6);for(const x of[37,63])fill(c,circ(x,27,3),gold(c,24,30));
  spark(c,40,9,5+7*abs(sin(f*PI)));spark(c,77,52,4+4*abs(cos(f*PI)))
},(t,i,k)=>{const q=t*1.9+k*TAU;return{sx:max(.12,abs(cos(q))),r:(k-.5)*.5+sin(q)*.1,f:(t*.7+k)%1}},{speed:1.5,frames:8,size:.85});

add('flame','Огонь','#ff2e93','#ffd24a',(c,a,b,v,f)=>{
  const s=sin(f*TAU),q=cos(f*TAU),layer=(k,w,col)=>{const y=96-(96-4)*k,p=new Path2D();p.moveTo(50+s*7*w,y);
    p.bezierCurveTo(56+q*5,y+20*k,50+34*w,y+28*k,50+30*w,96-26*k);p.bezierCurveTo(50+32*w,96+4*k-6,50-32*w,96+4*k-6,50-30*w,96-26*k);
    p.bezierCurveTo(50-33*w,96-46*k,50-20*w,96-52*k-q*3,50-20*w+s*3,96-68*k);p.bezierCurveTo(50-12*w,96-56*k,50-8*w,96-52*k,50-7*w,96-50*k);
    p.bezierCurveTo(50-10*w,96-70*k,50+s*3,y+14*k,50+s*7*w,y);fill(c,p,col);return p};
  c.save();c.shadowColor=a;c.shadowBlur=20;layer(1,1.05,lin(c,0,0,0,96,[[0,shade(a,0,.55)],[.45,a],[1,shade(a,-.25)]]));c.restore();
  layer(.74,.78,lin(c,0,20,0,94,[[0,shade(b,-.1,.85)],[1,'#ff7a3d']]));layer(.5,.55,lin(c,0,44,0,94,[[0,b],[1,shade(b,.55)]]));layer(.28,.34,rad(c,50,80,1,20,[[0,'#fff'],[1,shade(b,.6,.85)]]));
  for(let i=0;i<7;i++){const g=(f+i/7)%1;spark(c,28+hsh(i)*46+sin(g*6+i)*5,60-g*56,(1-g)*4,i%2?b:'#ffc0e6')}
},(t,i,k)=>({x:sway(t,k,2.4,.14),r:sway(t,k,3,.1),sx:1+sin(t*13+i)*.05,sy:1+sin(t*9+i*2)*.09,f:(t*1.7+k)%1}),{dir:-1,speed:1.6,frames:10});

add('bolt','Молнии','#fff45c','#ff6ad5',(c,a,b,v,f)=>{
  const p=v%2?P('M60 2L22 52H42L20 70H38L28 98L82 40H58L76 20H58L70 2z'):P('M62 2L16 57H43L32 98L84 39H56L72 2z');
  c.save();c.shadowColor=b;c.shadowBlur=22;line(c,p,b,8);c.restore();line(c,p,shade(b,-.1),6);
  fill(c,p,lin(c,20,0,84,96,[[0,'#fff'],[.3,a],[.55,shade(a,.7)],[.75,shade(a,-.12)],[1,shade(b,.2)]]));
  clip(c,p,()=>{fill(c,poly([[56,0],[66,0],[26,56],[20,56]]),'rgba(255,255,255,.85)')});edge(c,p,'#fff',2);
  c.lineCap='round';for(let j=0;j<3;j++){let x=[24,78,66][j],y=[24,66,8][j];const z=new Path2D();z.moveTo(x,y);for(let i=1;i<4;i++){x+=(hsh(j*9+i+floor(f*4)*17)-.3)*13*(j?1:-1);y+=(hsh(j*5+i+floor(f*4)*31)-.5)*14;z.lineTo(x,y)}
    c.save();c.shadowColor=b;c.shadowBlur=7;line(c,z,'#fff',1.3);c.restore()}
  spark(c,62,8,8)
},(t,i,k)=>{const q=(t*(.55+k*.4)+k)%1,fl=q<.08?(floor(q*75)%2?.25:1):q<.55?1:max(.12,1-(q-.55)*2.4);return{x:q<.1?(hsh(floor(t*30)+i)-.5)*.3:0,r:(k-.5)*.8,sx:1+(q<.1?.18:0),sy:1+(q<.1?.18:0),al:fl,f:floor(t*9)%4/4}},{speed:.35,frames:4});

add('cursor','Курсоры','#f4f4ff','#9bd8ff',(c,a,b,v,f)=>{
  let p;
  if(v%4==2){p=P('M38 8q7-5 12 2v34q6-6 11 1q7-4 11 3q10-3 11 7v14q-2 16-10 27H42q-6-10-22-28q-4-10 6-9l12 9V8z')}
  else if(v%4==3){p=P('M22 4H78V16Q64 36 56 50Q64 64 78 84V96H22V84Q36 64 44 50Q36 36 22 16z')}
  else p=P('M22 4L82 58H55L71 89L54 97L39 65L22 83z');
  c.save();c.translate(4,4);fill(c,p,'rgba(60,20,110,.45)');c.restore();glow(c,p,shade(b,0,.9),12);
  fill(c,p,chrome(c,a,0,100));edge(c,p,'#2a1850',4.4);edge(c,p,'#fff',1.4);
  if(v%4==3){fill(c,P('M32 18H68Q58 34 50 44Q42 34 32 18z'),shade(b,-.2));fill(c,P('M30 86Q50 62 70 86z'),shade(b,-.2));fill(c,box(49,46,2,26),shade(b,-.2))}
  else clip(c,p,()=>gloss(c,34,30,7,22,-.6,.9));
  if(f>.5){c.lineCap='round';for(let i=0;i<5;i++){const q=PI*.7+i*PI*.27,x=22,y=8;curve(c,[[x+cos(q)*9,y+sin(q)*9],[x+cos(q)*12,y+sin(q)*12],[x+cos(q)*14,y+sin(q)*14],[x+cos(q)*17,y+sin(q)*17]],b,2.6)}}
  spark(c,76,20,7)
},(t,i,k)=>{const sp=t*.9+k*5,n=floor(sp),q=sp-n,e=min(1,q/.45),m=e*e*(3-2*e),at=(m2,s)=>(hsh(m2*7+i*3+s)-.5)*1.5,cl=q>.55&&q<.7;return{x:at(n,1)+(at(n+1,1)-at(n,1))*m,y:at(n,2)+(at(n+1,2)-at(n,2))*m,sx:cl?.78:1,sy:cl?.78:1,f:q>.55&&q<.85?.75:0}},{dir:0,frames:2,size:.8});

add('pxheart','Пиксельные сердца','#ff3b7f','#ffa6c9',(c,a,b,v,f)=>{
  const M=['.XXX...XXX.','XooaX.XaaaX','XoaaaXaaaaX','XoaaaaaaaaX','XaaaaaaaadX','.XaaaaaaaX.','..XaaaaadX.','...XaaadX..','....XadX...','.....X.....'],s=8,ox=6,oy=10;
  c.save();c.shadowColor=a;c.shadowBlur=14;fill(c,box(ox+s,oy+s,s*9,s*4),a);c.restore();
  M.forEach((row,y)=>[...row].forEach((ch,x)=>{if(ch=='.')return;const col=ch=='X'?'#3a0626':ch=='o'?'#ffffff':ch=='d'?shade(a,-.35):a;
    fill(c,box(ox+x*s,oy+y*s,s+.4,s+.4),col);if(ch=='a'&&hsh(x*11+y*5+v+floor(f*4)*3)>.86)fill(c,box(ox+x*s+2,oy+y*s+2,s-4,s-4),shade(b,.5))}));
  const px=(x,y,col)=>{for(const[i,j]of[[1,0],[0,1],[1,1],[2,1],[1,2]])fill(c,box(x+i*3.4,y+j*3.4,3.5,3.5),col)};px(f<.5?84:88,f<.5?2:6,'#fff');px(2,f<.5?80:74,shade(b,.4))
},(t,i,k)=>{const q=(t*2.2+k*4)%4,big=q<.5||q>1&&q<1.5;return{x:floor(sin(t*.8+k*6)*5)/10,y:floor(sin(t*2+k*6)*3)/14,r:0,sx:big?1.14:1,sy:big?1.14:1,f:floor(t*3+i)%4/4}},{dir:-1,speed:.8,frames:4,size:.9,step:12});

add('popup','Окошки','#c6b7ff','#9ff5ff',(c,a,b,v)=>{
  const w=box(3,14,94,72,7);fill(c,box(9,21,94,70,7),'rgba(60,20,120,.3)');glow(c,w,shade(a,0,.55),10);
  fill(c,w,lin(c,0,14,0,86,[[0,'#ffffff'],[1,shade(a,.7)]]));
  clip(c,w,()=>{fill(c,box(3,14,94,18),lin(c,3,14,97,32,[[0,shade(a,-.25)],[.5,shade(b,-.12)],[1,shade('#ff8fd8',0)]]));gloss(c,50,18,48,6,0,.7)});
  [['#ff5fa2',0],['#ffe36a',1],['#7dffb4',2]].forEach(([col,i])=>{fill(c,circ(88-i*10,23,3.8),col);line(c,circ(88-i*10,23,3.8),'#fff',1)});
  c.strokeStyle='#5a2a7a';c.lineWidth=1.1;c.beginPath();c.moveTo(86.4,21.4);c.lineTo(89.6,24.6);c.moveTo(89.6,21.4);c.lineTo(86.4,24.6);c.stroke();
  c.font='800 8px Montserrat,Arial,sans-serif';c.textBaseline='middle';c.textAlign='left';c.fillStyle='#fff';c.fillText(['slay.exe','bimbo.txt','love.mp3','hot.jpg'][v],9,23.5);
  c.textAlign='center';c.fillStyle='#3b1760';c.font='800 10px Montserrat,Arial,sans-serif';c.fillText(['u r hot','so cute!!','play me?','OMG ♡'][v],64,48);
  const ic=v%2?heartP(24,52,11):starP(24,52,14,6.5);jelly(c,ic,v%2?'#ff4fa8':'#ffc93d',20,46,18);edge(c,ic,'#fff',1.4);
  for(const[x,t,col]of[[20,'yes','#ff6fc0'],[55,'yesss','#8f7bff']]){const bt=box(x,64,29,14,7);jelly(c,bt,col,x+9,66,24);edge(c,bt,'#fff',1.2);c.fillStyle='#fff';c.font='800 8px Montserrat,Arial,sans-serif';c.fillText(t,x+14.5,71.4)}
  line(c,w,'#fff',2);spark(c,94,82,7)
},(t,i,k)=>{const q=(t*.22+k)%1;let s=1;if(q<.08){const e=q/.08;s=e*(1+.35*sin(e*PI))}else if(q>.86)s=max(0,1-(q-.86)/.09);return{sx:s,sy:s,r:(k-.5)*.28,al:s?1:0}},{dir:0,size:1.12});

add('smile','Смайлики','#fff06a','#ff9fdc',(c,a,b,v)=>{
  const f=circ(50,50,45);glow(c,f,shade(a,0,.65),14);jelly(c,f,a,34,28,68);line(c,f,shade(a,-.45),1.6);
  c.lineCap='round';c.fillStyle=c.strokeStyle='#2a0f2e';
  if(v==0){for(const x of[35,65]){fill(c,oval(x,38,5.4,10),'#2a0f2e');fill(c,circ(x-1.8,33,2.2),'#fff')}}
  else if(v==1){for(const x of[34,66]){const h=heartP(x,39,9);jelly(c,h,'#ff2d88',x-3,35,13);fill(c,circ(x-3,35,1.8),'#fff')}}
  else if(v==2){for(const x of[34,66]){const s=starP(x,38,12,5);jelly(c,s,'#ff4fc0',x-3,34,16);edge(c,s,'#fff',1.2)}}
  else{fill(c,oval(35,38,5.4,10),'#2a0f2e');fill(c,circ(33.2,33,2.2),'#fff');curve(c,[[57,40],[61,33],[69,33],[74,39]],'#2a0f2e',4)}
  if(v%2){const m=P('M24 60Q50 66 76 60Q72 84 50 84T24 60z');fill(c,m,'#5a0a2e');clip(c,m,()=>{fill(c,box(20,58,60,9),'#fff');fill(c,oval(50,84,17,10),'#ff6f9c')});edge(c,m,'#2a0f2e',2.4)}
  else curve(c,[[23,60],[33,82],[67,82],[77,60]],'#2a0f2e',5);
  for(const x of[20,80])fill(c,oval(x,57,9,5.5),shade(b,-.05,.65));
  gloss(c,42,16,22,9,-.2,.85);stones(c,[[81,26],[86,35]],2.6,b);spark(c,81,20,7)
},(t,i,k)=>{const s=t*2.6+k*TAU,y=-abs(sin(s))*.35,sq=abs(sin(s))<.25?1-abs(sin(s))*4:0;return{x:sway(t,k,.8,.7),y,r:sway(t,k,.8,1.1),sx:1+sq*.13,sy:1-sq*.13}},{speed:.85,size:.95});

add('daisy','Ромашки Y2K','#ffffff','#ff9ad9',(c,a,b,v)=>{
  const n=6+v%2*2;for(let i=0;i<n;i++){c.save();c.translate(50,50);c.rotate(i*TAU/n);
    const p=P('M0-6C-22-16-20-47 0-47S22-16 0-6z');c.shadowColor=shade(b,0,.7);c.shadowBlur=8;
    fill(c,p,lin(c,0,-47,0,-6,[[0,a],[.55,shade(a,0,.95)],[1,shade(b,-.02)]]));c.shadowBlur=0;edge(c,p,shade(b,-.15,.9),1.3);
    gloss(c,-6,-34,4,9,.2,1);curve(c,[[0,-12],[1,-20],[1,-28],[0,-34]],shade(b,0,.6),1.1);c.restore()}
  const m=circ(50,50,15);jelly(c,m,'#ffd23f',45,44,22);
  for(let i=0;i<22;i++){const q=i*2.4,r=Math.sqrt(i/22)*12;fill(c,circ(50+cos(q)*r,50+sin(q)*r,1.3),i%2?'#fff3a0':'#e8930f')}
  if(v>1){curve(c,[[42,47],[44,44],[47,44],[48,47]],'#5a2a00',1.8);curve(c,[[52,47],[53,44],[56,44],[58,47]],'#5a2a00',1.8);curve(c,[[43,54],[47,60],[53,60],[57,54]],'#5a2a00',1.8)}
  line(c,m,'#fff',1.4);gloss(c,46,43,6,3,-.4,.8);pearl(c,77,25,3.4);spark(c,22,24,6)
},(t,i,k)=>({x:sway(t,k,1.2,.7),r:t*(.4+k*.5)*(i%2?1:-1),sx:.55+.45*abs(cos(t*1.3+k*7))}),{speed:.8});

add('cloud','Облачка','#ffffff','#b8d8ff',(c,a,b,v,f)=>{
  const puffs=[[24,62,19],[42,46,23],[66,44,21],[80,62,17],[58,64,22],[38,66,19]];
  c.save();c.shadowColor=shade(b,0,.9);c.shadowBlur=18;for(const[x,y,r]of puffs)fill(c,circ(x,y,r),b);c.restore();
  for(const[x,y,r]of puffs)fill(c,circ(x,y,r),rad(c,x-r*.3,y-r*.45,1,r*1.35,[[0,a],[.55,shade(a,0,.96)],[.85,shade(b,.25,.9)],[1,shade(b,-.08,0)]]));
  if(v%2){for(const x of[38,62])curve(c,[[x-6,58],[x-3,63],[x+3,63],[x+6,58]],'#5a4a9a',2);curve(c,[[46,67],[48,70],[52,70],[54,67]],'#5a4a9a',2);for(const x of[29,71])fill(c,oval(x,66,5,3),'rgba(255,130,200,.6)')}
  else{const rb=['#ff8fd0','#ffd36e','#9ff0c4','#9fc8ff'];rb.forEach((col,i)=>{c.beginPath();c.arc(52,70,21-i*3,PI,TAU);c.strokeStyle=col;c.lineWidth=2.8;c.stroke()})}
  for(let i=0;i<5;i++){const q=(f+i/5)%1,x=22+i*14+sin(i)*3;c.globalAlpha=sin(q*PI);if(i%2)fill(c,heartP(x,82+q*13,3),'#ff9fda');else spark(c,x,82+q*13,3.6)}c.globalAlpha=1;
  spark(c,84,30,6);spark(c,16,36,4)
},(t,i,k)=>({x:sway(t,k,.28,1.6),y:sway(t,k,.9,.1),r:0,sx:1+.05*sin(t*1.4+i),sy:1-.05*sin(t*1.4+i),f:(t*.6+k)%1}),{dir:0,frames:8,size:1.15});

add('moon','Полумесяцы','#e5c8ff','#8fd8ff',(c,a,b,v,f)=>{
  const m=P('M60 5C28 2 5 24 5 52C5 78 27 96 52 96C70 96 85 87 93 73C62 82 38 68 36 45C35 28 45 12 60 5z');
  glow(c,m,shade(a,.1,.85),20);fill(c,m,lin(c,8,8,86,94,[[0,'#fff'],[.3,a],[.62,shade(b,.05)],[1,shade(a,-.35)]]));
  clip(c,m,()=>{for(const[x,y,r]of[[18,42,6],[24,70,8],[47,84,5],[28,22,4],[68,86,3.5],[14,58,3]]){fill(c,circ(x,y,r),shade(a,-.3,.55));line(c,circ(x,y+.8,r),'rgba(255,255,255,.6)',1)}flecks(c,m,a,v,30)});
  edge(c,m,'#fff',1.6);
  if(v%2){curve(c,[[17,48],[20,53],[27,53],[30,48]],'#3a1d63',2);for(let i=0;i<3;i++)curve(c,[[19+i*4.6,52],[18+i*4.8,54],[18+i*5,55],[17+i*5.4,57]],'#3a1d63',1.2);curve(c,[[30,66],[33,69],[36,68],[38,65]],'#b0306e',2)}
  curve(c,[[60,6],[70,18],[74,26],[72,34]],'#e8e0ff',.8);const s=starP(72+sin(f*TAU)*3,43,10,4.6);glow(c,s,b,10);fill(c,s,gold(c,32,54));edge(c,s,'#fff',1);
  spark(c,88,18,3+6*abs(sin(f*PI)));spark(c,62,58,2+4*abs(cos(f*PI)));spark(c,86,50,1+4*abs(sin(f*PI*2)))
},(t,i,k)=>({y:sway(t,k,.8,.1),r:sway(t,k,1.2,.4),f:(t*.45+k)%1}),{speed:.4,frames:10});

add('planet','Планеты','#9d7bff','#ff8ed4',(c,a,b,v,f)=>{
  const ring=front=>{c.save();c.translate(50,50);c.rotate(-.36);for(const[rx,ry,col,w]of[[46,13,shade(b,.35),4],[40,11,shade(a,.6,.9),2.4],[49,14.5,'rgba(255,255,255,.75)',1]]){c.beginPath();c.ellipse(0,0,rx,ry,0,front?0:PI,front?PI:TAU);c.strokeStyle=col;c.lineWidth=w;c.stroke()}c.restore()};
  ring(false);const g=circ(50,50,27);glow(c,g,shade(a,.15,.9),16);fill(c,g,a);
  clip(c,g,()=>{c.save();c.translate(50,50);c.rotate(-.36);for(let i=0;i<6;i++){const y=-26+i*10;const p=new Path2D();p.moveTo(-40,y);for(let x=-40;x<=40;x+=8)p.lineTo(x,y+sin((x+f*40*(i%2?1:-1))*PI/20+i)*2.4);p.lineTo(40,y+4.5);p.lineTo(-40,y+4.5);fill(c,p,i%3==0?shade(b,.1,.9):i%3==1?shade(a,.55,.75):shade(a,-.25,.8))}
    for(let i=0;i<3;i++){const x=((f+i/3)%1)*70-35;fill(c,oval(x,[-6,10,3][i],5,2.6),shade(b,.6,.85))}c.restore();
    fill(c,g,rad(c,39,37,2,44,[[0,'rgba(255,255,255,.65)'],[.35,'rgba(255,255,255,0)'],[.75,'rgba(30,0,70,.25)'],[1,'rgba(30,0,70,.7)']]))});
  ring(true);gloss(c,41,35,9,4,-.6,.9);
  const q=f*TAU;pearl(c,50+cos(q)*44,22+sin(q)*9,4.4);spark(c,82,20,6);spark(c,18,78,4)
},(t,i,k)=>({x:cos(t*.6+k*TAU)*.45,y:sin(t*.6+k*TAU)*.45,r:sway(t,k,.4,.2),f:(t*.25+k)%1}),{dir:0,frames:12});

add('wings','Крылья ангела','#ffffff','#ffc8ee',(c,a,b,v)=>{
  const feather=(x,y,len,w,ang,col)=>{c.save();c.translate(x,y);c.rotate(ang);const p=P(`M0 0C${len*.3} ${-w} ${len*.85} ${-w*.8} ${len} 0C${len*.85} ${w*.8} ${len*.3} ${w} 0 0z`);
    fill(c,p,lin(c,0,0,len,0,[[0,a],[.6,shade(a,0,.97)],[1,col]]));edge(c,p,shade(b,-.22,.75),.7);curve(c,[[1,0],[len*.3,0],[len*.6,0],[len*.9,0]],shade(b,-.1,.8),.6);c.restore()};
  const wing=()=>{c.save();c.shadowColor=shade(b,0,.95);c.shadowBlur=14;fill(c,P('M48 56C36 30 18 16 4 16C2 38 18 62 46 66z'),a);c.restore();
    for(let i=0;i<7;i++)feather(44-i*5.4,52-i*5.2,30-i*.8,5.5,PI*.98-i*.155,b);
    for(let i=0;i<6;i++)feather(46-i*5,54-i*5.4,21,5,PI*.9-i*.17,shade(b,.35));
    for(let i=0;i<5;i++)feather(47-i*5.5,52-i*6.4,13,4,PI*.86-i*.14,shade(b,.65));
    curve(c,[[48,56],[38,34],[22,19],[5,17]],a,5);curve(c,[[47,54],[37,34],[22,20],[7,17]],gold(c,14,56),1.4)};
  wing();c.save();c.translate(100,0);c.scale(-1,1);wing();c.restore();
  if(v%2){const h=heartP(50,56,9);glow(c,h,'#ff5fc0',10);jelly(c,h,'#ff5fc0',46,52,14);edge(c,h,'#fff',1.2)}
  else{c.save();c.shadowColor='#ffe27a';c.shadowBlur=8;line(c,oval(50,27,13,4.4),gold(c,22,32),2.8);c.restore()}
  if(v%2==0)pearl(c,50,57,5);spark(c,8,22,5);spark(c,92,22,5);spark(c,50,80,4)
},(t,i,k)=>{const q=t*3.2+k*TAU;return{x:sway(t,k,.7,.35),y:sin(q)*.14,r:sway(t,k,.7,.16),sx:.74+.26*cos(q),sy:1+.07*sin(q)}},{dir:-1,speed:.75,size:1.4});

add('lock','Замочки','#ffcf5a','#ff85c2',(c,a,b,v)=>{
  c.lineCap='round';const sh=P('M30 50V30C30 0 70 0 70 30V50');line(c,sh,'#6a6e8a',12);line(c,sh,chrome(c,'#e9ebff',8,50),9);curve(c,[[34,32],[34,18],[40,12],[48,10]],'#fff',2);
  const body=v%2?box(16,42,68,54,14):heartP(50,66,35);glow(c,body,shade(a,0,.7),14);fill(c,body,chrome(c,a,36,100,20));
  c.save();c.translate(50,68);c.scale(.82,.82);c.translate(-50,-68);jelly(c,body,b,38,54,52);c.restore();
  edge(c,body,'#fff',1.6);
  const key=new Path2D(circ(50,63,7));fill(c,key,gold(c,56,70));fill(c,poly([[47,66],[53,66],[56,81],[44,81]]),gold(c,66,82));fill(c,circ(50,63,3.4),'#3a0a2a');fill(c,poly([[48.6,64],[51.4,64],[53,77],[47,77]]),'#3a0a2a');
  for(let i=0;i<(v%2?14:12);i++){const q=i*TAU/(v%2?14:12);const x=50+cos(q)*(v%2?29:25),y=66+sin(q)*(v%2?22:19);if(y>50)stone(c,x,y,1.9,'#ffffff')}
  gloss(c,34,54,10,5,-.6,.85);spark(c,74,50,7);spark(c,34,14,4)
},(t,i,k)=>{const r=sway(t,k,2.6,.3)*(1+.4*sin(t*.7+i));return{r,x:-sin(r)*.5,y:(cos(r)-1)*.5}},{speed:1.35,size:.95});

add('key','Ключики','#ffe08a','#ffb0e0',(c,a,b,v)=>{
  const bow=heartP(50,27,21),hole=heartP(50,27,9),ring=new Path2D(bow);ring.addPath(hole);
  const shaft=P('M45 44H55V94Q50 99 45 94z'),teeth=v%2?P('M55 68H70V76H63V82H72V92H55z'):P('M55 66H68V72H74V80H55zM55 85H70V93H55z');
  glow(c,bow,shade(a,0,.85),14);fill(c,shaft,chrome(c,a,0,100,30));fill(c,teeth,gold(c,62,96));fill(c,ring,chrome(c,a,6,48,18),'evenodd');
  edge(c,bow,shade(a,-.35),1.4);edge(c,hole,shade(a,-.35),1.4);edge(c,shaft,shade(a,-.35),1);edge(c,teeth,shade(a,-.35),1);
  for(const y of[46,54])fill(c,box(40,y,20,5,2.5),chrome(c,a,y,y+5,30));
  c.save();c.translate(50,27);c.scale(.74,.74);c.translate(-50,-27);c.setLineDash([.1,6.4]);c.lineCap='round';line(c,bow,'#fff',4.2);line(c,bow,b,2.4);c.restore();
  stone(c,50,9.5,4.4,b);curve(c,[[47,60],[47,70],[47,80],[47,90]],'rgba(255,255,255,.9)',1.8);gloss(c,36,18,7,3.6,-.7,.9);
  const tag=P('M42 51C22 50 14 60 18 72C28 72 40 66 44 54z');fill(c,tag,lin(c,18,50,44,72,[[0,shade(b,.6)],[1,shade(b,-.2)]]));edge(c,tag,'#fff',1.1);
  spark(c,68,14,7);spark(c,52,92,4)
},(t,i,k)=>({x:sway(t,k,1.1,.25),r:(k-.5)*1.6+sway(t,k,.8,.5),sx:cos(t*2.2+k*TAU)}),{speed:1.2});

add('note','Ноты','#7df9ff','#ff77d9',(c,a,b,v)=>{
  const col=v%2?b:a,head=(x,y)=>{const p=oval(x,y,15,11.5,-.38);jelly(c,p,col,x-5,y-5,22);gloss(c,x-4,y-4,6,3,-.5,1);edge(c,p,'#fff',1.3)};
  c.save();c.shadowColor=shade(col,0,.95);c.shadowBlur=14;
  if(v<2){fill(c,poly([[35,18],[87,6],[87,22],[35,34]]),chrome(c,col,6,36));fill(c,box(35,20,7,56,2),chrome(c,col,0,90,30));fill(c,box(80,10,7,56,2),chrome(c,col,0,90,70));c.restore();head(27,76);head(72,66)}
  else{fill(c,box(48,8,7,68,2),chrome(c,col,0,90,40));fill(c,P('M54 8C58 28 88 26 80 58C82 38 66 36 54 34z'),chrome(c,col,6,60));c.restore();head(40,76)}
  stones(c,v<2?[[47,23],[60,20],[73,17]]:[[51.5,20],[51.5,34],[51.5,48]],2.6,'#ffffff');
  spark(c,86,10,8);spark(c,18,56,5)
},(t,i,k)=>{const q=t*3+k*TAU;return{x:sin(t*1.2+k*TAU)*.8,y:sin(q)*.22,r:sin(q)*.28,sy:1+.1*cos(q*2)}},{dir:-1,speed:1.2,size:.9});

add('dollar','Мани','#8dffb0','#f9ff8a',(c,a,b,v)=>{
  const bill=(dx,dy,rot,col)=>{c.save();c.translate(50+dx,50+dy);c.rotate(rot);const p=box(-47,-25,94,50,5);
    c.shadowColor=shade(col,0,.75);c.shadowBlur=9;fill(c,p,lin(c,-47,-25,47,25,[[0,shade(col,.55)],[.45,col],[.6,shade(col,.75)],[1,shade(col,-.22)]]));c.shadowBlur=0;
    line(c,box(-42,-20,84,40,3),shade(col,-.55),1.8);c.save();c.setLineDash([1,2.4]);line(c,box(-38.5,-16.5,77,33,2),shade(col,-.5),1);c.restore();
    for(let i=0;i<5;i++){line(c,oval(0,0,17-i*2.6,17,i*PI/5),shade(col,-.4,.4),.7)}
    fill(c,oval(0,0,14,15),shade(col,.8,.95));line(c,oval(0,0,14,15),shade(col,-.55),1.6);
    c.fillStyle=shade(col,-.62);c.textAlign='center';c.textBaseline='middle';c.font='900 21px Montserrat,Arial,sans-serif';c.fillText('$',0,1);
    c.font='800 9px Montserrat,Arial,sans-serif';for(const[x,y]of[[-32,-11],[32,11]])c.fillText('100',x,y);
    fill(c,heartP(31,-9,6),'#ff4fa8');fill(c,heartP(-31,10,6),'#ff4fa8');
    clip(c,p,()=>fill(c,poly([[-20,-30],[-8,-30],[-30,30],[-42,30]]),'rgba(255,255,255,.45)'));c.restore()};
  if(v%2){bill(-2,8,.24,v==3?b:a);bill(2,-4,-.14,a)}else bill(0,0,0,v==2?b:a);
  spark(c,86,24,8);spark(c,14,76,5)
},(t,i,k)=>{const q=t*2+k*TAU;return{x:sin(q)*.75,y:-abs(cos(q))*.18,r:cos(q)*.45,sx:.85+.15*sin(t*4+i),sy:max(.18,abs(cos(t*1.7+k*9)))}},{speed:1,size:1.25});

add('drink','Коктейли','#ff6fae','#7ff0ff',(c,a,b,v,f)=>{
  const bowl=P('M8 24H92L54 62H46z'),liq=P('M17 33H83L53 61H47z');
  c.lineCap='round';line(c,P('M62 46L80 4H92'),shade(b,-.1),5);c.save();c.setLineDash([3,4]);line(c,P('M62 46L80 4H92'),'#fff',5);c.restore();
  glow(c,liq,shade(a,0,.8),14);fill(c,liq,lin(c,0,33,0,62,[[0,shade(b,.2,.95)],[.35,shade(a,.25)],[1,shade(a,-.25)]]));
  clip(c,liq,()=>{for(let i=0;i<14;i++){const q=(f+hsh(i))%1;line(c,circ(26+hsh(i+3)*48+sin(q*9+i)*2,62-q*30,.7+hsh(i+9)*1.6),'rgba(255,255,255,.95)',.9)}
    for(const[x,y,an]of[[34,39,.3],[60,37,-.4]]){c.save();c.translate(x,y+sin(f*TAU+x)*1.2);c.rotate(an);const q=box(-6,-6,12,12,3);fill(c,q,'rgba(255,255,255,.45)');line(c,q,'#fff',1.1);c.restore()}});
  fill(c,bowl,'rgba(255,255,255,.2)');edge(c,bowl,'#fff',2.2);fill(c,oval(50,24,42,4),'rgba(255,255,255,.3)');line(c,oval(50,24,42,4),'#fff',1.6);
  c.save();c.setLineDash([.1,3.4]);line(c,oval(50,23.6,42,4),'#fff',3);c.restore();
  fill(c,box(47.5,60,5,30,2),chrome(c,'#e6ecff',60,90,45));const ft=oval(50,91,22,5.4);fill(c,ft,chrome(c,'#e6ecff',85,97,28));line(c,ft,'#fff',1.2);
  curve(c,[[17,28],[26,40],[36,49],[44,56]],'rgba(255,255,255,.85)',2.4);
  jelly(c,circ(24,21,9),'#e3003f',21,18,13);curve(c,[[25,13],[28,6],[34,3],[40,4]],'#3fae4f',2);gloss(c,21,18,3,2,-.5,1);
  spark(c,70,27,7);spark(c,56,88,4)
},(t,i,k)=>({x:sway(t,k,.9,.2),y:sway(t,k,1.8,.08),r:sway(t,k,1.3,.22),f:(t*.55+k)%1}),{speed:.7,frames:10});

add('ice','Мороженое','#ffb4dc','#fff0b8',(c,a,b,v,f)=>{
  const cone=P('M28 52H72L52 98Q50 100 48 98z');fill(c,cone,lin(c,28,0,72,0,[[0,'#d9822f'],[.35,'#ffd38a'],[.7,'#eda24a'],[1,'#b5651d']]));
  clip(c,cone,()=>{c.lineWidth=1.3;for(let i=-6;i<12;i++)for(const s of[1,-1]){c.strokeStyle='rgba(130,60,10,.6)';c.beginPath();c.moveTo(i*11,50);c.lineTo(i*11+s*40,100);c.stroke()}});
  const top=v%2?'#c9b4ff':b,sc=(p,col,cx,cy)=>{jelly(c,p,col,cx,cy,34);edge(c,p,shade(col,-.22),.8)};
  sc(P('M24 54C16 42 26 28 40 30C46 24 62 24 66 32C80 30 86 46 76 54Q72 62 66 56Q62 68 56 58Q50 62 46 56Q40 70 34 56Q28 60 24 54z'),a,38,34);
  sc(P('M32 32C26 18 40 8 50 10C62 8 74 18 68 32Q62 38 56 33Q50 40 44 34Q38 38 32 32z'),top,43,16);
  for(let i=0;i<22;i++){const x=32+hsh(i+v)*36,y=14+hsh(i*3+v)*34;c.save();c.translate(x,y);c.rotate(hsh(i*7)*PI);fill(c,box(-2.4,-.9,4.8,1.8,.9),['#ff2d88','#7fe9ff','#fff45c','#ffffff'][i%4]);c.restore()}
  jelly(c,circ(52,8,7),'#e3003f',49,5,11);curve(c,[[53,2],[56,-2],[60,0],[63,1]],'#3fae4f',1.8);
  gloss(c,38,37,8,4,-.6,.9);gloss(c,42,17,6,3,-.6,.9);
  const q=f;if(q<.8)fill(c,oval(34,60+q*34,2.4,3.4),shade(a,.1,1-q));spark(c,72,22,6)
},(t,i,k)=>{const s=sin(t*5+k*TAU)*Math.exp(-((t*.8+k)%1)*3);return{x:sway(t,k,.7,.2),r:sway(t,k,1.1,.24),sx:1+s*.16,sy:1-s*.16,f:(t*.5+k)%1}},{speed:1,frames:8});

add('kitty','Котики','#ffffff','#ffa8d8',(c,a,b,v,f)=>{
  const h=P('M14 14Q15 6 22 10L38 22Q50 18 62 22L78 10Q85 6 86 14L89 50C98 100 2 100 11 50z');
  glow(c,h,shade(b,0,.85),14);fill(c,h,rad(c,42,40,4,62,[[0,a],[.7,shade(a,0,.95)],[1,shade(b,.25)]]));fur(c,h,shade1(a,-.04),330,v);
  for(const s of[1,-1]){c.save();c.translate(50,0);c.scale(s,1);fill(c,P('M-31 16L-17 27Q-24 30-30 37z'),shade(b,-.02));c.restore()}
  const blink=f>.82;
  for(const x of[32,68]){if(blink)curve(c,[[x-8,52],[x-4,58],[x+4,58],[x+8,52]],'#38143a',3);
    else{const e=oval(x,53,8,10);fill(c,e,'#38143a');fill(c,oval(x,57,6,5),v%2?'#7a5cff':shade(b,-.35));fill(c,circ(x-2.6,49,3.2),'#fff');fill(c,circ(x+3,57,1.5),'#fff')}
    for(let i=0;i<3;i++){const s=x<50?-1:1;curve(c,[[x+s*(3+i*2.6),45+i*.6],[x+s*(5+i*3),43+i],[x+s*(7+i*3),42+i*1.4],[x+s*(9+i*3),42+i*2]],'#38143a',1.6)}}
  jelly(c,P('M46 62Q50 59 54 62L50 68z'),'#ff5fa8',49,61,8);curve(c,[[50,68],[49,74],[43,74],[41,70]],'#38143a',1.8);curve(c,[[50,68],[51,74],[57,74],[59,70]],'#38143a',1.8);
  for(const s of[-1,1])for(let i=0;i<3;i++)curve(c,[[50+s*30,62+i*6],[50+s*36,61+i*6],[50+s*42,60+i*7],[50+s*49,59+i*9]],shade(b,-.3),1.1);
  for(const x of[24,76])fill(c,oval(x,66,7,4.4),'rgba(255,90,170,.45)');
  const bx=75,by=20;for(const s of[-1,1]){const p=P(`M${bx} ${by}C${bx+s*8} ${by-16} ${bx+s*22} ${by-10} ${bx+s*17} ${by+3}C${bx+s*16} ${by+13} ${bx+s*6} ${by+8} ${bx} ${by}z`);jelly(c,p,'#ff3f9e',bx+s*6,by-5,18);edge(c,p,'#fff',1)}
  stone(c,bx,by,5,'#ffffff');spark(c,18,36,6)
},(t,i,k)=>{const q=(t*.35+k)%1;return{x:sway(t,k,.6,.25),y:-abs(sin(t*2+k*6))*.1,r:sway(t,k,1.4,.28),f:q>.9?.9:0}},{speed:.6,frames:2,size:1.05});

add('dice','Кубики','#ff4d8d','#ffd0e8',(c,a,b,v)=>{
  const face=(pts,col,light)=>{const p=poly(pts);c.lineJoin='round';line(c,p,col,7);fill(c,p,col);fill(c,p,lin(c,20,10,80,95,[[0,`rgba(255,255,255,${light})`],[.55,'rgba(255,255,255,0)'],[1,'rgba(60,0,40,.22)']]))};
  const T=[[50,7],[90,27],[50,48],[10,27]],L=[[10,27],[50,48],[50,94],[10,72]],R=[[50,48],[90,27],[90,72],[50,94]];
  glow(c,poly([[50,7],[90,27],[90,72],[50,94],[10,72],[10,27]]),shade(a,0,.8),16);
  face(T,shade(a,.3,.93),.7);face(L,shade(a,0,.93),.35);face(R,shade(a,-.24,.93),.2);
  flecks(c,poly([[50,7],[90,27],[90,72],[50,94],[10,72],[10,27]]),a,v,45);
  const pip=(x,y,rx,ry,an)=>{fill(c,oval(x,y,rx,ry,an),shade(a,-.5,.55));fill(c,oval(x,y-.5,rx*.82,ry*.82,an),rad(c,x-1,y-1,0,rx,[[0,'#fff'],[1,b]]))};
  const h=heartP(50,27,9);fill(c,h,'#fff');edge(c,h,shade(a,-.3),1.2);
  [[19,44],[41,77]].forEach(([x,y])=>pip(x,y,5,6,-.45));[[30,60]].forEach(([x,y])=>{if(v%2)pip(x,y,5,6,-.45)});
  [[59,56],[81,45],[59,79],[81,68],[70,62]].slice(0,v<2?5:4).forEach(([x,y])=>pip(x,y,4.6,5.6,.45));
  curve(c,[[13,28],[26,35],[38,41],[49,47]],'rgba(255,255,255,.95)',1.8);curve(c,[[51,47],[63,41],[76,34],[88,28]],'rgba(255,255,255,.85)',1.6);curve(c,[[50,50],[50,62],[50,76],[50,91]],'rgba(255,255,255,.7)',1.6);
  spark(c,16,24,8);spark(c,84,74,5)
},(t,i,k)=>{const q=t*1.5+k*3,n=floor(q),p=q-n,e=min(1,p/.6),m=1-Math.pow(1-e,3);return{x:sway(t,k,.7,.2),y:-sin(e*PI)*.45,r:(n+m)*PI/2*(i%2?1:-1)}},{speed:1.25,size:.95});

add('hphones','Наушники','#c58bff','#7fe6ff',(c,a,b,v,f)=>{
  c.lineCap='round';const band=P('M17 58C10-4 90-4 83 58');glow(c,oval(17,66,12,20),shade(a,0,.6),10);
  line(c,band,shade(a,-.45),13);line(c,band,chrome(c,a,4,60),10);curve(c,[[22,38],[28,15],[44,9],[56,11]],'rgba(255,255,255,.95)',2.6);
  const pad=P('M31 20C40 14 60 14 69 20');line(c,pad,shade(b,.2),8);
  for(const x of[10,70]){const cup=box(x,48,20,40,9.5);glow(c,cup,shade(a,0,.7),12);jelly(c,cup,a,x+6,54,34);edge(c,cup,'#fff',1.3)}
  for(const x of[29,61])fill(c,box(x,52,10,32,5),lin(c,x,0,x+10,0,[[0,shade(b,.4)],[.5,b],[1,shade(b,-.35)]]));
  for(const x of[20,80]){const h=heartP(x,68,7+1.4*sin(f*TAU));fill(c,h,holo(c,x-8,60,x+8,76));edge(c,h,'#fff',1.3)}
  stones(c,[[14,52],[26,52],[74,52],[86,52]],2,'#ffffff');
  if(v%2)for(const s of[-1,1]){const x=50+s*30;fill(c,poly([[x-10,20],[x-6,0],[x+8,12]]),chrome(c,a,0,22));fill(c,poly([[x-5,15],[x-4,6],[x+3,12]]),b)}
  c.globalAlpha=.9;for(let i=0;i<3;i++){const q=(f+i/3)%1;for(const s of[-1,1]){c.beginPath();c.arc(50+s*30,68,17+q*14,s>0?-.5:PI-.5,s>0?.5:PI+.5);c.strokeStyle=shade(b,.3,1-q);c.lineWidth=2;c.stroke()}}c.globalAlpha=1;
  spark(c,50,10,6)
},(t,i,k)=>{const q=(t*2+k)%1,p=Math.exp(-q*5);return{x:sway(t,k,.5,.2),r:sway(t,k,2,.2),sx:1+p*.14,sy:1+p*.14,f:(t*2+k)%1}},{speed:.7,frames:8,size:1.05});

add('wand','Волшебные палочки','#fff1a8','#ff8fe0',(c,a,b,v,f)=>{
  c.lineCap='round';line(c,P('M44 46L90 94'),shade(b,-.4),10);line(c,P('M44 46L90 94'),shade(b,.2),7.5);c.save();c.setLineDash([4,6]);line(c,P('M44 46L90 94'),'#fff',7.5);c.restore();line(c,P('M46 45L91 91'),'rgba(255,255,255,.8)',1.4);
  pearl(c,91,95,5);
  for(const s of[-1,1]){curve(c,[[48,50],[48+s*14-6,56+s*3],[50+s*20-8,66],[46+s*22-12,74]],shade(b,0,.95),3.4)}
  const st=v%2?heartP(34,34,25):starP(34,36,33,15);glow(c,st,shade(a,0,.95),22);
  fill(c,st,rad(c,28,26,2,38,[[0,'#fff'],[.35,a],[.72,shade(a,-.06)],[1,shade(b,.1)]]));edge(c,st,gold(c,6,66),3.6);edge(c,st,'#fff',1);
  const inner=v%2?heartP(34,34,13):starP(34,36,16,7.5);jelly(c,inner,b,28,28,24);edge(c,inner,'#fff',1.3);
  stone(c,34,35,4.6,'#ffffff');gloss(c,26,24,8,4,-.7,.9);
  for(let i=0;i<9;i++){const q=(f+i/9)%1,an=i*2.4;spark(c,34+cos(an)*(20+q*26),36+sin(an)*(20+q*26),sin(q*PI)*6,i%3?'#fff':b)}
},(t,i,k)=>{const q=t*2.4+k*TAU;return{x:sin(q*.5)*.4,y:cos(q)*.12,r:sin(q)*.6,f:(t*.9+k)%1}},{speed:.8,frames:9,size:1.1});

add('game','Приставки','#8affd2','#c29bff',(c,a,b,v,f)=>{
  const body=box(16,2,68,96,[14,14,26,14]);glow(c,body,shade(a,0,.7),14);
  const col=v%2?b:a;fill(c,body,lin(c,16,2,84,98,[[0,shade(col,.6,.96)],[.4,shade(col,.05,.9)],[1,shade(col,-.35,.96)]]));
  clip(c,body,()=>{c.globalAlpha=.3;for(let i=0;i<5;i++)line(c,P(`M${24+i*12} 58V92H${40+i*8}`),'#fff',1.1);fill(c,box(24,66,22,18,2),'#2b6a4a');c.globalAlpha=1});
  edge(c,body,'#fff',1.8);fill(c,box(23,9,54,40,[5,5,12,5]),'#4a3b6e');
  const scr=box(29,13,42,31,2);fill(c,scr,lin(c,0,13,0,44,[[0,'#d9ffb0'],[1,'#8fd96a']]));
  clip(c,scr,()=>{const px=(x,y,w,h,q='#20461f')=>fill(c,box(x,y,w,h),q),n=floor(f*4);
    const hy=n%2?22:24;[[0,0],[2,0],[-1,1],[0,1],[1,1],[2,1],[3,1],[0,2],[1,2],[2,2],[1,3]].forEach(([x,y])=>px(44+x*4,hy+y*3.4,4.1,3.5));
    for(let i=0;i<6;i++)px(30+((i*8-n*2+48)%48)-2,40,5,3);px(33+n*3,17,3,3);px(64-n*2,19,3,3);
    fill(c,poly([[29,13],[46,13],[33,44],[29,44]]),'rgba(255,255,255,.3)')});
  fill(c,box(26,63,8,22,2),'#2b1d45');fill(c,box(19,70,22,8,2),'#2b1d45');fill(c,circ(30,74,2.4),'#6a57a0');
  for(const[x,y]of[[69,66],[57,76]]){fill(c,circ(x,y+1.4,7),'rgba(0,0,0,.35)');jelly(c,circ(x,y,7),'#ff3f9e',x-2,y-2,11);gloss(c,x-2,y-3,3,1.8,-.5,.9)}
  for(const x of[40,53])fill(c,box(x,87,9,3.4,1.7),'#4a3b6e');
  fill(c,heartP(50,56,4),'#fff');gloss(c,24,20,2.6,20,0,.8);spark(c,76,8,7)
},(t,i,k)=>{const q=(t*.7+k)%1,z=q<.25?sin(t*26)*(1-q/.25):0;return{x:sway(t,k,.6,.2)+z*.04,r:(k-.5)*.7+z*.14+sway(t,k,.9,.12),f:floor(t*5+i)%4/4}},{speed:.95,frames:4,size:1.1});

add('floppy','Дискеты','#7aa2ff','#ff9bea',(c,a,b,v)=>{
  const col=v%2?b:a,body=P('M10 6H80L94 20V88Q94 94 88 94H12Q6 94 6 88V12Q6 6 10 6z');
  glow(c,body,shade(col,0,.75),14);jelly(c,body,col,28,20,92);flecks(c,body,col,v,55);edge(c,body,'#fff',1.6);
  fill(c,box(24,6,48,27,2),chrome(c,'#e3e7fb',6,33,24));fill(c,box(54,10,12,19,2),shade(col,-.45));fill(c,box(56,12,3,15),'rgba(255,255,255,.35)');
  const lab=box(17,46,66,48,[5,5,0,0]);fill(c,lab,lin(c,17,46,83,94,[[0,'#ffffff'],[1,'#ffe6f6']]));
  clip(c,lab,()=>fill(c,box(17,46,66,9),holo(c,17,46,83,55)));
  for(let y=66;y<90;y+=8)fill(c,box(23,y,54,.8),shade(col,.3,.7));
  c.fillStyle='#4a1d6a';c.textAlign='center';c.textBaseline='middle';c.font='800 9.5px Montserrat,Arial,sans-serif';c.fillText(['my baby','SLAY','mix 2000','top secret'][v],50,62);
  fill(c,heartP(50,79,8),'#ff4fa8');fill(c,starP(30,83,7,3),'#ffc93d');fill(c,starP(70,75,7,3),'#8f7bff');
  for(const x of[10,86])fill(c,box(x,84,4,4,1),shade(col,-.55));gloss(c,17,44,6,30,.1,.55);spark(c,84,20,7)
},(t,i,k)=>{const q=t*1.4+k*TAU;return{x:sway(t,k,.6,.25),r:(k-.5)+sway(t,k,.5,.4),sx:cos(q)}},{speed:1.1,size:.95});

add('mail','Любовные письма','#ffd4ea','#ff6fb5',(c,a,b,v,f)=>{
  const env=box(6,30,88,60,7);glow(c,env,shade(b,0,.7),14);fill(c,env,shade(a,-.14));
  const up=(1-cos(f*TAU))/2;
  fill(c,poly([[7,33],[50,33-30*up],[93,33]]),shade(a,-.05));edge(c,poly([[7,33],[50,33-30*up],[93,33]]),'#fff',1.2);
  c.save();c.translate(0,-up*20);const letter=box(20,32,60,44,4);fill(c,letter,'#fff');edge(c,letter,shade(b,.2),1.4);
  for(let i=0;i<3;i++)fill(c,box(28,40+i*8,44-i*9,1.6,.8),shade(b,.35));const h=heartP(68,44,6);jelly(c,h,'#ff2d88',65,41,9);c.restore();
  const l=poly([[6,33],[50,64],[6,89]]),r=poly([[94,33],[50,64],[94,89]]),d=P('M8 89L45 60Q50 56 55 60L92 89Q90 90 87 90H13z');
  fill(c,l,lin(c,6,33,40,89,[[0,shade(a,.45)],[1,a]]));fill(c,r,lin(c,94,33,60,89,[[0,shade(a,.2)],[1,shade(a,-.1)]]));fill(c,d,lin(c,0,58,0,90,[[0,shade(a,.7)],[1,a]]));
  for(const p of[l,r,d])edge(c,p,shade(b,.15,.9),1);edge(c,env,'#fff',1.8);
  const seal=heartP(50,69,11);glow(c,seal,b,8);jelly(c,seal,b,45,64,17);edge(c,seal,'#fff',1.2);gloss(c,45,65,4,2.2,-.5,1);
  if(v%2){stones(c,[[15,83],[85,83],[15,40],[85,40]],2.6,'#ffffff')}else{for(const[x,y]of[[16,81],[84,81]])fill(c,starP(x,y,6,2.6),b)}
  for(let i=0;i<3;i++){const q=(f+i/3)%1;c.globalAlpha=sin(q*PI);fill(c,heartP(30+i*20+sin(q*6+i)*4,30-q*26,3.4),b)}c.globalAlpha=1;spark(c,88,36,6)
},(t,i,k)=>({x:sway(t,k,.55,1),y:sway(t,k,2,.14),r:sway(t,k,.55,.34)+.1*sin(t*5+i),f:(t*.4+k)%1}),{dir:-1,speed:.9,frames:10,size:1.1});

add('spark','Супер-блики','#ffffff','#ffb6f0',(c,a,b,v)=>{
  fill(c,circ(50,50,48),rad(c,50,50,0,48,[[0,shade(a,0,.95)],[.14,shade(b,.3,.6)],[.45,shade(b,0,.18)],[1,shade(b,0,0)]]));
  const ray=(len,w,an,col)=>{c.save();c.translate(50,50);c.rotate(an);fill(c,P(`M0 ${-len}Q${w*.14} ${-w} ${len} 0Q${w*.14} ${w} 0 ${len}Q${-w*.14} ${w} ${-len} 0Q${-w*.14} ${-w} 0 ${-len}z`),col);c.restore()};
  if(v==1){for(let i=0;i<8;i++){c.save();c.translate(50,50);c.rotate(i*PI/4);fill(c,poly([[-1.2,0],[0,-(i%2?26:48)],[1.2,0]]),i%2?shade(b,.3):'#fff');c.restore()}}
  else if(v==2){line(c,circ(50,50,24),shade(b,.3,.85),1.2);line(c,circ(50,50,30),shade('#9ff5ff',0,.55),2.6);ray(48,9,0,'#fff')}
  else{ray(49,13,0,'#fff');ray(27,8,PI/4,shade(b,.35))}
  fill(c,circ(50,50,8),rad(c,50,50,0,9,[[0,'#fff'],[.7,'#fff'],[1,shade(a,0,0)]]));
  for(const[x,y,r,col]of[[76,24,6,'#9ff5ff'],[22,72,4.5,b],[80,76,2.6,'#fff']])spark(c,x,y,r,col)
},(t,i,k)=>{const q=abs(sin(t*(1.4+k*1.6)+i*1.7)),s=.2+Math.pow(q,3)*1.05;return{r:t*(i%2?.35:-.35),sx:s,sy:s,al:.25+.75*q}},{dir:0,speed:.6});

/* ───── Y2K · серебро и лёд ───── */
const Y={g:'y2k'},W={g:'witch'},D={g:'digi'},SV='#dfe5f2';
const txt=(c,s,x,y,px,col)=>{c.fillStyle=col;c.font=`800 ${px}px monospace`;c.textAlign='center';c.textBaseline='middle';c.fillText(s,x,y)};

add('tama','Тамагочи','#cfd8ea','#7fd4ff',(c,a,b,v,f)=>{
  const body=P('M50 6C78 6 94 38 92 62C90 86 72 96 50 96S10 86 8 62C6 38 22 6 50 6z');
  glow(c,body,shade(b,0,.7),12);fill(c,body,chrome(c,a,6,96));edge(c,body,'#fff',1.6);flecks(c,body,b,v,30);
  fill(c,box(24,28,52,42,9),chrome(c,b,28,70,24));const s=box(29,33,42,32,4);fill(c,s,lin(c,29,33,71,65,[[0,'#e4fbff'],[1,'#8fb8cc']]));
  const j=f<.5?0:3;[[1,0],[4,0],[0,1],[1,1],[2,1],[3,1],[4,1],[5,1],[0,2],[2,2],[3,2],[5,2],[0,3],[1,3],[2,3],[3,3],[4,3],[5,3],[1,4],[4,4]].forEach(([x,y])=>fill(c,box(38+x*4,39+y*4-j,3.6,3.6),'#17243a'));
  for(const x of[32,50,68]){fill(c,circ(x,80,5),chrome(c,b,75,85,x-8));gloss(c,x-1,78,2.6,1.4,-.4)}
  gloss(c,30,20,12,6,-.6);spark(c,80,26,7)
},(t,i,k)=>({x:sway(t,k,.8,.3),r:sway(t,k,1.3,.35),f:(t*1.2+k)%1}),{...Y,frames:2,speed:.8});

add('mp3','MP3-плееры','#e3e8f4','#8ecbff',(c,a,b,v,f)=>{
  curve(c,[[50,8],[60,-8],[96,4],[86,44]],'#eef3ff',1.6);fill(c,circ(86,46,5),chrome(c,a,41,51,40));
  const body=box(22,6,56,90,11);glow(c,body,shade(b,0,.7),12);fill(c,body,chrome(c,v%2?b:a,6,96,22));edge(c,body,'#fff',1.5);
  fill(c,box(28,13,44,34,4),'#0a1220');fill(c,box(30,15,40,30,2),lin(c,30,15,70,45,[[0,'#bfeaff'],[1,'#2f6fc4']]));
  for(let i=0;i<7;i++){const h=4+15*abs(sin(f*TAU+i*1.7));fill(c,box(33+i*5,41-h,3.4,h),'#fff')}
  txt(c,'♫ 2003',50,21,6,'#08264a');fill(c,circ(50,72,18),chrome(c,SV,54,90,30));edge(c,circ(50,72,18),shade(a,-.4),1);
  fill(c,circ(50,72,7),chrome(c,b,65,79,40));txt(c,'▶❚❚',50,85,4.6,'#27364f');gloss(c,30,30,3,20,0,.7);spark(c,70,12,7)
},(t,i,k)=>({y:sway(t,k,1.6,.15),r:(k-.5)*.9+sway(t,k,.7,.2),f:(t*.9+k)%1}),{...Y,frames:8});

add('chstar','Хром-звёзды','#dce6ff','#8fe3ff',(c,a,b,v,f)=>{
  const s=P('M50 0Q56 42 100 50Q56 58 50 100Q44 58 0 50Q44 42 50 0z');
  glow(c,s,shade(b,0,.9),18);fill(c,s,chrome(c,a,12,88));edge(c,s,'#fff',1.6);
  clip(c,s,()=>{fill(c,P('M50 0L50 50L100 50Q56 42 50 0z'),shade(b,.2,.55));fill(c,P('M50 100L50 50L0 50Q44 58 50 100z'),shade(a,-.6,.45));fill(c,poly([[10+f*70,0],[24+f*70,0],[f*70-6,100],[f*70-20,100]]),'rgba(255,255,255,.6)')});
  line(c,P('M50 4V96M4 50H96'),'rgba(255,255,255,.7)',.8);stone(c,50,50,8,b);spark(c,78,22,8);spark(c,22,76,5)
},(t,i,k)=>({r:sway(t,k,.8,.5),sx:.45+.55*abs(cos(t*1.5+i)),f:(t*.5+k)%1}),{...Y,frames:8});

add('chheart','Хром-сердца','#e6ebf8','#5fb8ff',(c,a,b,v)=>{
  const h=heartP(50,48,46);glow(c,h,shade(b,0,.8),16);fill(c,h,chrome(c,a,8,92));edge(c,h,shade(a,-.5),2);
  const n=heartP(50,49,29);jelly(c,n,v%2?b:a,40,34,44);edge(c,n,'#fff',1.4);
  curve(c,[[2,62],[30,82],[66,26],[98,34]],shade(a,-.45),4);curve(c,[[2,62],[30,82],[66,26],[98,34]],'#fff',1.4);
  for(const[x,y]of[[16,66],[33,66],[52,52],[70,37],[86,33]]){fill(c,poly([[x-5,y-6],[x+1,y-1],[x+5,y+6],[x-1,y+1]]),chrome(c,a,y-6,y+6,x-10))}
  gloss(c,33,30,11,6,-.6);spark(c,76,20,9)
},(t,i,k)=>{const q=(t*1.1+k)%1,p=q<.25?sin(q*4*PI)*.13:0;return{x:sway(t,k,.7,.3),r:sway(t,k,1,.3),sx:1+p,sy:1+p}},{...Y,dir:-1});

add('disco','Диско-шары','#cdd8f0','#9fe8ff',(c,a,b,v,f)=>{
  line(c,P('M50 0V14'),SV,1.5);const s=circ(50,54,40);glow(c,s,shade(b,0,.8),18);fill(c,s,shade(a,-.55));
  clip(c,s,()=>{for(let y=0;y<10;y++)for(let x=0;x<12;x++){const u=(x+f)/12*PI-PI/2,w=(y-4.5)/10*PI,px=50+sin(u)*cos(w)*42,py=54+sin(w)*41,h=hsh(x*7+y*3);
    fill(c,box(px-4*cos(u),py-3.6,8*cos(u)*.9+.5,7),shade(h>.82?b:a,h*1.3-.55))}
    fill(c,s,rad(c,36,38,2,58,[[0,'rgba(255,255,255,.6)'],[.4,'rgba(255,255,255,0)'],[1,'rgba(5,10,30,.75)']]))});
  fill(c,box(43,10,14,7,2),chrome(c,SV,10,17,30));spark(c,34,36,11);spark(c,72,66,3+6*abs(sin(f*TAU)))
},(t,i,k)=>({r:sway(t,k,1.2,.18),x:sway(t,k,1.2,.2),f:(t*.8+k)%1}),{...Y,frames:8,speed:.6});

/* ───── Rich Witch · кровь, чёрный, серебро, золото ───── */
add('potion','Зелья','#b30024','#c9ced9',(c,a,b,v,f)=>{
  const s=P('M41 16H59V38C78 44 88 58 86 72C84 90 68 96 50 96S16 90 14 72C12 58 22 44 41 38z');
  glow(c,s,shade(a,0,.8),16);fill(c,s,'rgba(20,8,16,.8)');
  clip(c,s,()=>{const y=54+sin(f*TAU)*3;fill(c,P(`M0 ${y}Q25 ${y-7} 50 ${y}T100 ${y}V100H0z`),lin(c,0,50,0,96,[[0,shade(a,.3)],[.4,a],[1,shade(a,-.7)]]));
    for(let i=0;i<7;i++){const q=(f+i/7)%1;fill(c,circ(28+i*7,92-q*36,1+i%3),'rgba(255,190,200,.75)')}});
  edge(c,s,b,2);fill(c,box(37,12,26,7,3),chrome(c,b,12,19,30));fill(c,box(43,2,14,11,3),'#3a1c14');
  fill(c,starP(50,73,11,4.6),gold(c,62,84));gloss(c,27,66,4,15,.45,.8);spark(c,70,54,7)
},(t,i,k)=>({x:sway(t,k,.7,.3),r:sway(t,k,1.1,.3),f:(t*.6+k)%1}),{...W,frames:8,dir:-1,speed:.7});

add('eye','Всевидящий глаз','#9e001c','#d9b15a',(c,a,b,v,f)=>{
  for(let i=0;i<13;i++){const g=PI+i*PI/12;line(c,P(`M${50+cos(g)*34} ${50+sin(g)*34}L${50+cos(g)*(i%2?42:50)} ${50+sin(g)*(i%2?42:50)}`),b,2)}
  const s=P('M3 54Q50 6 97 54Q50 98 3 54z');glow(c,s,shade(a,0,.8),15);fill(c,s,'#140a10');
  const o=f>.85?.15:1;c.save();c.translate(0,54);c.scale(1,o);c.translate(0,-54);
  fill(c,P('M12 54Q50 20 88 54Q50 86 12 54z'),'#f3e9e6');fill(c,circ(50,53,18),rad(c,50,53,2,18,[[0,shade(a,.5)],[.6,a],[1,shade(a,-.7)]]));
  fill(c,oval(50,53,4,14),'#050003');fill(c,circ(43,46,4),'#fff');c.restore();edge(c,s,chrome(c,b,30,78),4);
  for(const x of[26,50,74])stone(c,x,x==50?88:83,3.4,a);spark(c,80,34,6)
},(t,i,k)=>({x:sway(t,k,.6,.3),y:sway(t,k,1.3,.2),r:sway(t,k,.8,.2),f:(t*.35+k)%1}),{...W,frames:10,dir:0});

add('candle','Чёрные свечи','#1b1218','#ff3b2f',(c,a,b,v,f)=>{
  const w=sin(f*TAU)*4;fill(c,circ(50,22,30),rad(c,50,22,0,30,[[0,shade(b,.3,.75)],[1,shade(b,0,0)]]));
  const fl=P(`M${50+w} 2C${56+w} 14 62 22 58 30C55 38 45 38 42 30C38 22 46 14 ${50+w} 2z`);glow(c,fl,b,14);fill(c,fl,lin(c,0,2,0,36,[[0,b],[.6,'#ffc44d'],[1,'#fff7d8']]));
  const s=box(34,40,32,46,4);fill(c,s,lin(c,34,0,66,0,[[0,'#050305'],[.35,shade(a,.3)],[1,'#000000']]));edge(c,s,'#8d8794',1);
  fill(c,P('M34 40Q50 34 66 40V48Q62 50 61 62Q57 66 55 50Q48 46 44 56Q42 74 38 72Q35 70 34 52z'),'#8f0018');
  line(c,P('M50 40V33'),'#111111',2);fill(c,oval(50,88,30,7),chrome(c,SV,81,95,20));stone(c,50,89,4,'#c4002a');gloss(c,40,66,2,16,0,.45)
},(t,i,k)=>({y:sway(t,k,1.2,.18),r:sway(t,k,.9,.12),f:(t*2+k)%1}),{...W,frames:8,dir:-1,speed:.5});

add('rose','Кровавые розы','#a8001f','#c7ccd8',(c,a,b,v)=>{
  for(const s of[-1,1]){const l=P(`M50 66Q${50+s*30} 58 ${50+s*48} 82Q${50+s*22} 96 50 66z`);fill(c,l,chrome(c,b,60,94));edge(c,l,shade(b,-.5),1);curve(c,[[50,66],[50+s*16,74],[50+s*30,78],[50+s*46,82]],'#fff',.8)}
  const h=circ(50,44,35);glow(c,h,shade(a,0,.75),15);
  for(let n=0;n<4;n++){const r=36-n*8;for(let i=0;i<5;i++){const g=i*TAU/5+n*.7,x=50+cos(g)*r*.45,y=44+sin(g)*r*.45,p=circ(x,y,r*.62);
    fill(c,p,rad(c,50,44,1,r+6,[[0,shade(a,-.75)],[.6,shade(a,-.2)],[1,shade(a,n%2?.2:.05)]]));edge(c,p,shade(a,.35,.55),.9)}}
  curve(c,[[45,44],[46,36],[60,40],[52,48]],shade(a,.5),1.6);gloss(c,35,24,9,4,-.6,.5);pearl(c,70,58,3,'#ffd9de');spark(c,30,22,6)
},(t,i,k)=>({x:sway(t,k,.8,.6),r:t*.4*(i%2?1:-1)+k*TAU}),{...W,speed:.9});

add('bat','Летучие мыши','#22101c','#d0102f',(c,a,b,v)=>{
  for(const s of[1,-1]){c.save();c.translate(50,0);c.scale(s,1);const p=P('M4 44C16 20 34 18 50 24Q42 34 46 54Q36 48 32 62Q24 52 18 68Q12 58 4 62z');
    glow(c,p,shade(b,0,.8),10);fill(c,p,lin(c,0,20,50,66,[[0,shade(a,.25)],[1,'#050205']]));edge(c,p,SV,1.2);
    for(const[x,y]of[[46,52],[32,60],[18,66]])curve(c,[[5,45],[14,32],[x-12,30],[x,y]],shade(SV,-.25,.7),.8);c.restore()}
  const body=P('M42 38L40 20L47 30H53L60 20L58 38Q64 56 50 72Q36 56 42 38z');fill(c,body,'#0c0509');edge(c,body,SV,1.2);
  for(const x of[46,54]){fill(c,circ(x,40,2.4),b);spark(c,x,40,4,b)}stone(c,50,55,4,b)
},(t,i,k)=>({x:sway(t,k,1.3,1.1),y:sway(t,k,3,.25),r:sway(t,k,1.3,.25),sx:.45+.55*abs(cos(t*(8+k*3)+i))}),{...W,dir:-1,speed:1.2});

/* ───── DIGICORE · чёрный, неон-голубой, серебро, красный ───── */
add('chip','Микрочипы','#35d6ff','#d6dcea',(c,a,b,v,f)=>{
  for(let i=0;i<6;i++){const p=24+i*10;for(const r of[box(p,4,4,14),box(p,82,4,14),box(4,p,14,4),box(82,p,14,4)])fill(c,r,chrome(c,b,4,96))}
  const s=box(16,16,68,68,7);glow(c,s,shade(a,0,.8),15);fill(c,s,lin(c,16,16,84,84,[[0,'#232c3d'],[1,'#030509']]));edge(c,s,b,2);
  c.save();c.globalAlpha=.45+.55*abs(sin(f*TAU));for(const d of['M22 30H34L40 36','M78 30H66L60 36','M22 70H34L40 64','M78 70H66L60 64','M50 20V36','M50 80V64'])line(c,P(d),a,1.8);c.restore();
  const k=box(36,36,28,28,4);glow(c,k,a,12);fill(c,k,chrome(c,a,36,64,30));txt(c,'01',50,50,14,'#031018');
  for(const x of[24,76])fill(c,circ(x,23,2),a);gloss(c,34,24,14,4,-.3,.4);spark(c,74,76,7)
},(t,i,k)=>({x:sway(t,k,.5,.2),r:(k-.5)*.8+sway(t,k,.7,.2),f:(t*.8+k)%1}),{...D,frames:6});

add('wcube','3D-кубы','#3fe0ff','#ff1f4b',(c,a,b,v,f)=>{
  const q=f*PI/2,pt=[];for(const y of[-1,1])for(let i=0;i<4;i++){const g=q+i*PI/2+PI/4,z=sin(g);pt.push([50+cos(g)*40,50+y*27+z*13])}
  const col=v%2?b:a;c.save();c.shadowColor=col;c.shadowBlur=10;
  fill(c,poly(pt.slice(0,4)),shade(col,0,.3));
  for(let i=0;i<4;i++){const j=(i+1)%4;for(const[m,n]of[[i,j],[i+4,j+4],[i,i+4]]){const p=poly([pt[m],pt[n]]);line(c,p,col,3.4);line(c,p,'#fff',1)}}c.restore();
  for(const[x,y]of pt){fill(c,box(x-3,y-3,6,6),chrome(c,SV,y-3,y+3,x-10))}stone(c,50,50,9,col);spark(c,pt[1][0],pt[1][1],7)
},(t,i,k)=>({y:sway(t,k,1.4,.2),r:sway(t,k,.6,.35),f:(t*.7+k)%1}),{...D,frames:8,dir:-1});

add('pxskull','Пиксель-черепа','#e8edf7','#ff143c',(c,a,b,v,f)=>{
  const m=['..######..','.########.','##########','#..####..#','#..####..#','####..####','.########.','..#.##.#..','..#.##.#..'];
  const dx=f>.75?5:0,draw=(ox,col)=>m.forEach((s,y)=>[...s].forEach((ch,x)=>ch=='#'&&fill(c,box(10+x*8+ox,14+y*8,8.3,8.3),col)));
  draw(-4-dx,'rgba(40,220,255,.85)');draw(4+dx,shade(b,0,.85));draw(0,chrome(c,a,14,86));
  for(const x of[18,66]){fill(c,box(x,38,16,16),'#08030a');fill(c,box(x+4,42,8,8),b);spark(c,x+8,46,6,b)}
  if(f>.75)for(const y of[30,62])fill(c,box(2,y,96,3),'rgba(120,240,255,.8)')
},(t,i,k)=>{const z=(t*.8+k)%1;return{x:sway(t,k,.6,.2)+(z>.85?sin(t*60)*.15:0),r:(k-.5)*.4,f:z}},{...D,frames:8});

add('err','Ошибки системы','#2a63ff','#d8deea',(c,a,b,v,f)=>{
  for(const o of[10,5]){fill(c,box(6+o,18-o,82,62,3),shade(b,-.35));edge(c,box(6+o,18-o,82,62,3),'#10131c',1)}
  const w=box(6,20,82,64,3);glow(c,w,shade(a,0,.8),14);fill(c,w,chrome(c,b,0,200));edge(c,w,'#fff',1.4);
  fill(c,box(9,23,76,13),lin(c,9,0,85,0,[[0,shade(a,-.55)],[1,a]]));txt(c,['ERROR','VOID.exe','404','LOVE?.sys'][v],36,30,8,'#fff');
  fill(c,box(73,25,9,9),SV);txt(c,'×',77.5,29.5,10,'#000000');
  const h=circ(24,54,10);jelly(c,h,'#e0002d',21,50,14);txt(c,'×',24,54,16,'#fff');
  for(let i=0;i<3;i++)fill(c,box(40,47+i*6,38-i*8,2.4),'#2b3145');
  fill(c,box(20,68,54,9,2),'#0a0e1a');fill(c,box(22,70,50*f,5),a);gloss(c,30,40,20,3,0,.6);spark(c,86,20,7)
},(t,i,k)=>{const q=(t*.45+k)%1,p=q<.15?sin(q/.15*PI)*.18:0;return{x:sway(t,k,.5,.2),r:(k-.5)*.25,sx:1+p,sy:1+p,f:q}},{...D,frames:8,size:1.1});

add('target','Прицелы','#ff1740','#7fe7ff',(c,a,b,v,f)=>{
  const col=v%2?b:a;c.save();c.shadowColor=col;c.shadowBlur=12;
  c.setLineDash([22,9]);c.lineDashOffset=-f*62;line(c,circ(50,50,40),col,4);c.setLineDash([2,4]);line(c,circ(50,50,30),SV,3);c.setLineDash([]);
  line(c,P('M50 0V30M50 70V100M0 50H30M70 50H100'),col,3);c.restore();
  for(const d of['M6 20V6H20','M80 6H94V20','M94 80V94H80','M20 94H6V80'])line(c,P(d),chrome(c,SV,0,100),3.5);
  const r=starP(50,50,13,4,4);glow(c,r,col,10);fill(c,r,chrome(c,SV,37,63));stone(c,50,50,4.5,col);txt(c,'LOCK',68,66,6,'#fff');spark(c,78,22,6)
},(t,i,k)=>{const s=.85+.2*sin(t*3+k*TAU);return{r:sway(t,k,.9,.8),sx:s,sy:s,f:(t*.6+k)%1}},{...D,frames:8,dir:0});

/* объёмный металл: свечение, хром, кант */
const metal=(c,p,col,gl,y0=0,y1=100)=>{glow(c,p,shade(gl,0,.75),13);fill(c,p,chrome(c,col,y0,y1,20));edge(c,p,'#fff',1.4)};
const scr=(c,x,y,w,h,col)=>{fill(c,box(x-3,y-3,w+6,h+6,5),'#0a101c');fill(c,box(x,y,w,h,3),lin(c,x,y,x+w,y+h,[[0,shade(col,.7)],[1,shade(col,-.45)]]))};
const fm=(k,f,a,o)=>(t,i,r)=>({x:sway(t,r,f,a),r:sway(t,r,f*1.3,k),f:(t*.7+r)%1,...(o?o(t,i,r):{})});

add('ufo','НЛО','#dce4f6','#7fffe0',(c,a,b,v,f)=>{
  fill(c,poly([[36,66],[64,66],[84,100],[16,100]]),lin(c,0,66,0,100,[[0,shade(b,0,.75)],[1,shade(b,0,0)]]));
  const d=P('M28 48C28 8 72 8 72 48z');fill(c,d,rad(c,42,28,2,36,[[0,'#fff'],[.4,b],[1,shade(b,-.6)]]));edge(c,d,'#fff',1.2);
  metal(c,oval(50,54,47,17),a,b,37,71);for(let i=0;i<7;i++){const x=14+i*12,on=(i+floor(f*4))%2;fill(c,circ(x,57+sin(i/6*PI)*5,3),on?b:'#31406a');on&&spark(c,x,57+sin(i/6*PI)*5,5,b)}
  gloss(c,40,28,8,5,-.6)},fm(.2,1,.8),{...Y,frames:4,dir:0});

add('alien','Инопланетяне','#c6d4ee','#59d8ff',(c,a,b,v)=>{
  const h=P('M50 96C28 90 6 58 8 36C12-4 88-4 92 36C94 58 72 90 50 96z');metal(c,h,a,b);
  for(const s of[-1,1]){const e=oval(50+s*19,48,17,10,s*.55);fill(c,e,rad(c,50+s*19,44,1,20,[[0,b],[.45,'#0a1430'],[1,'#000000']]));edge(c,e,'#fff',1);gloss(c,50+s*22,44,5,2.6,s*.5)}
  curve(c,[[42,76],[46,80],[54,80],[58,76]],shade(a,-.6),2);stone(c,50,20,5,b);spark(c,78,20,7)},fm(.35,.8,.4),{...Y,dir:-1});

add('pager','Пейджеры','#9fdcff','#e2e7f5',(c,a,b,v,f)=>{
  metal(c,box(6,22,88,58,15),v%2?b:a,a,22,80);scr(c,17,32,66,24,'#b8f0c8');txt(c,f<.5?'143 ♥':'CALL ME',50,45,13,'#10301c');
  for(const x of[26,50,74]){fill(c,circ(x,68,6),chrome(c,b,62,74,x-6));gloss(c,x-1,65,3,1.6,-.4)}
  flecks(c,box(6,22,88,58,15),a,v,18);spark(c,86,26,7)},fm(.3,.9,.3,t=>({})),{...Y,frames:2});

add('globe','Веб-глобусы','#6fc8ff','#e6ecfa',(c,a,b,v,f)=>{
  const s=circ(50,50,36);glow(c,s,a,16);fill(c,s,rad(c,38,36,2,50,[[0,'#dff6ff'],[.45,a],[1,'#06184a']]));
  for(let i=0;i<5;i++)line(c,oval(50,50,abs(cos((i+f)*PI/5))*36+.5,36),'rgba(255,255,255,.75)',1.1);
  for(const y of[-20,0,20])line(c,oval(50,50+y,Math.sqrt(1296-y*y),5),'rgba(255,255,255,.6)',1);
  c.save();c.translate(50,50);c.rotate(-.4);line(c,oval(0,0,48,13),chrome(c,b,-13,13,-48),4);c.restore();gloss(c,36,30,11,6,-.6);spark(c,86,28,7)},fm(.2,.6,.3),{...Y,frames:8});

add('tv','Телевизоры','#d5dced','#7ab8ff',(c,a,b,v,f)=>{
  for(const s of[-1,1]){curve(c,[[50,28],[50+s*8,18],[50+s*18,8],[50+s*26,3]],a,2.4);pearl(c,50+s*26,4,3)}
  metal(c,box(6,26,88,66,18),a,b,26,92);scr(c,17,36,50,45,b);for(let i=0;i<9;i++)fill(c,box(17,36+((i*5+f*20)%44),50,1.6),'rgba(255,255,255,.3)');
  txt(c,['Y2K','MTV?','PLAY ▶','2000'][v],42,58,11,'#fff');for(const y of[44,60])fill(c,circ(81,y,6),chrome(c,SV,y-6,y+6,75));
  gloss(c,28,42,9,4,-.5,.7);spark(c,88,30,6)},fm(.25,.7,.3),{...Y,frames:6});

add('cam','Цифровые камеры','#e1e6f2','#63c9ff',(c,a,b,v,f)=>{
  fill(c,box(16,18,24,10,3),chrome(c,a,18,28));metal(c,box(4,25,92,58,11),v%2?b:a,b,25,83);
  for(const[r,col]of[[25,chrome(c,SV,29,79,30)],[19,'#090d18'],[13,rad(c,46,49,1,18,[[0,'#fff'],[.3,b],[1,'#04102c']])]])fill(c,circ(50,54,r),col);
  fill(c,box(75,31,14,9,2),'#eaf8ff');gloss(c,44,48,6,3,-.6);txt(c,'5.0 MP',21,74,6,'#1b2640');if(f>.8)spark(c,82,36,22)},fm(.3,.6,.3),{...Y,frames:6});

add('rocket','Ракеты','#dbe3f5','#4fc3ff',(c,a,b,v,f)=>{
  const h=14+abs(sin(f*TAU))*12,fl=P(`M40 72Q50 ${72+h*2} 60 72z`);glow(c,fl,b,14);fill(c,fl,lin(c,0,72,0,100,[[0,'#fff'],[1,b]]));
  for(const s of[-1,1]){const w=poly([[50+s*14,48],[50+s*34,82],[50+s*12,72]]);metal(c,w,b,b)}
  metal(c,P('M50 2C70 18 72 48 62 74H38C28 48 30 18 50 2z'),a,b);fill(c,circ(50,36,10),chrome(c,SV,26,46,40));fill(c,circ(50,36,7),rad(c,47,33,1,9,[[0,'#fff'],[.4,b],[1,'#06204a']]));
  gloss(c,42,30,3,16,.2)},fm(.25,1,.5),{...Y,dir:-1,frames:4,speed:1.3});

add('cbfly','Хром-бабочки','#dfe7fb','#6ad1ff',(c,a,b)=>{
  const w=()=>{const p=P('M49 46C40 16 14 2 2 8C10 20 8 34 22 42C28 48 40 50 49 50C36 52 16 60 18 78C22 82 26 80 28 96C40 84 46 68 49 56z');metal(c,p,a,b);
    for(const[x,y]of[[10,12],[22,42],[28,88]])curve(c,[[49,50],[38,42],[24,30],[x,y]],shade(a,-.55),1.6);stone(c,26,28,5,b);stone(c,33,66,3.5,b)};
  w();c.save();c.translate(100,0);c.scale(-1,1);w();c.restore();fill(c,oval(50,52,3,24),chrome(c,SV,28,76,45));spark(c,86,16,7)},
  (t,i,k)=>({x:sway(t,k,1,.9),r:sway(t,k,1,.3),sx:.3+.7*abs(cos(t*6+i))}),{...Y,dir:-1});

add('yinyang','Инь-ян','#e8edf8','#2f9bff',(c,a,b)=>{
  const s=circ(50,50,43);glow(c,s,b,16);fill(c,s,chrome(c,a,7,93));
  jelly(c,P('M50 7A43 43 0 0 1 50 93A21.5 21.5 0 0 1 50 50A21.5 21.5 0 0 0 50 7z'),b,62,28,66);
  jelly(c,circ(50,28.5,7),b,47,26,10);fill(c,circ(50,71.5,7),chrome(c,a,64,79,40));edge(c,s,'#fff',2);gloss(c,30,28,12,6,-.7);spark(c,80,22,8)},
  (t,i,k)=>({r:t*.8*(i%2?1:-1)+k*TAU,x:sway(t,k,.6,.4)}),{...Y});

add('mouse','Компьютерные мыши','#cfe0ff','#59b7ff',(c,a,b,v)=>{
  curve(c,[[50,22],[30,2],[76,16],[62,-6]],SV,2.4);const m=box(22,20,56,76,28);metal(c,m,v%2?b:a,b,20,96);
  clip(c,m,()=>fill(c,oval(50,72,20,26),'rgba(255,255,255,.3)'));line(c,P('M24 52Q50 60 76 52M50 21V56'),shade(a,-.55),1.6);
  jelly(c,box(45,29,10,19,5),b,48,32,12);flecks(c,m,b,v,20);gloss(c,34,40,5,15,.35);spark(c,68,30,7)},fm(.5,.8,.5),{...Y});

add('lava','Лава-лампы','#4db8ff','#e4e9f6',(c,a,b,v,f)=>{
  const g=P('M36 14H64L76 76H24z');glow(c,g,a,18);fill(c,g,lin(c,0,14,0,76,[[0,'#0a1c4a'],[1,shade(a,-.3)]]));
  clip(c,g,()=>{for(let i=0;i<4;i++){const y=45+sin(f*TAU+i*1.8)*28;jelly(c,oval(40+i*7,y,7+i%2*4,9+i%3*3),i%2?'#c8f6ff':a,38+i*7,y-4,14)}});
  edge(c,g,'#fff',1.3);metal(c,poly([[24,76],[76,76],[68,86],[76,96],[24,96],[32,86]]),b,a,76,96);metal(c,poly([[36,14],[41,3],[59,3],[64,14]]),b,a,3,14);gloss(c,39,40,3,22,.2,.7)},fm(.12,.5,.25),{...Y,frames:8,speed:.6});

add('tag','Жетоны','#dde5f4','#72d4ff',(c,a,b,v)=>{
  c.setLineDash([.1,6]);c.lineCap='round';line(c,P('M20 2Q50 44 80 2'),SV,4.4);c.setLineDash([]);
  const s=box(26,30,48,66,17);metal(c,s,a,b,30,96);line(c,box(31,35,38,56,13),shade(a,-.4),1.4);fill(c,circ(50,40,4),'#27324c');
  txt(c,['ANGEL','BABY','2000','CUTIE'][v],50,57,10,'#1d2c52');const h=heartP(50,75,9);jelly(c,h,b,46,71,14);stone(c,50,74,3,'#ffffff');spark(c,68,36,7)},fm(.45,1.2,.3),{...Y});

add('tape','Кассеты','#bcd2f5','#3fb4ff',(c,a,b,v,f)=>{
  const s=box(4,20,92,62,7);metal(c,s,v%2?b:a,b,20,82);flecks(c,s,b,v,30);fill(c,box(12,27,76,38,4),'#f4f8ff');fill(c,box(12,27,76,9),holo(c,12,27,88,36));
  txt(c,['mix vol.1','Y2K HITS','for u ♥','summer 00'][v],50,42,8,'#17325c');fill(c,box(24,47,52,15,7),'#0b1324');
  for(const x of[33,67]){fill(c,circ(x,54.5,6),SV);for(let i=0;i<3;i++){const g=f*TAU+i*TAU/3;line(c,P(`M${x} 54.5L${x+cos(g)*6} ${54.5+sin(g)*6}`),'#0b1324',2)}}
  fill(c,poly([[22,82],[30,70],[70,70],[78,82]]),shade(a,-.3));gloss(c,20,24,12,3,0);spark(c,90,22,7)},fm(.35,.7,.4),{...Y,frames:8});

add('atom','Атомы','#8fe0ff','#e3e9f8',(c,a,b,v,f)=>{
  for(let i=0;i<3;i++){c.save();c.translate(50,50);c.rotate(i*PI/3);c.shadowColor=a;c.shadowBlur=9;line(c,oval(0,0,47,17),chrome(c,b,-17,17,-47),3);
    const g=f*TAU+i*2;stone(c,cos(g)*47,sin(g)*17,6,a);c.restore()}
  glow(c,circ(50,50,13),a,16);jelly(c,circ(50,50,13),a,45,45,20);gloss(c,46,45,5,3,-.6);spark(c,50,50,7)},fm(.6,.5,.3),{...Y,frames:10,dir:0});

add('ball8','Шар предсказаний','#1a2440','#7fd8ff',(c,a,b,v)=>{
  const s=circ(50,50,44);glow(c,s,b,16);fill(c,s,rad(c,34,30,2,62,[[0,'#8fa4d0'],[.25,a],[1,'#000000']]));edge(c,s,SV,1.6);
  fill(c,circ(50,50,24),chrome(c,SV,26,74,30));fill(c,circ(50,50,19),'#050a18');fill(c,poly([[50,34],[65,60],[35,60]]),lin(c,0,34,0,60,[[0,b],[1,'#1a3cb0']]));
  txt(c,['YES','SLAY','NO','8'][v],50,52,8,'#fff');gloss(c,32,24,14,7,-.7);spark(c,78,70,6)},fm(.4,.8,.5),{...Y});

add('mphase','Лунные фазы','#d8dbe4','#b30024',(c,a,b,v)=>{
  const s=circ(50,50,40);glow(c,s,b,20);fill(c,s,chrome(c,a,10,90));
  for(const[x,y,r]of[[36,32,8],[62,66,11],[68,34,5],[34,68,4]])fill(c,circ(x,y,r),rad(c,x+2,y+2,0,r,[[0,shade(a,-.45)],[1,shade(a,-.15,.4)]]));
  clip(c,s,()=>fill(c,circ([82,104,18,50][v],44,40),'rgba(12,2,8,.9)'));edge(c,s,SV,1.6);for(const[x,y]of[[8,16],[90,24],[84,88]])spark(c,x,y,6,x>80?'#fff':b)},fm(.25,.5,.3),{...W,dir:0});

add('raven','Вороны','#15101c','#c4001f',(c,a,b)=>{
  const p=P('M94 22L76 24C70 10 50 12 48 30C28 36 18 58 2 80L22 74L14 92L34 78C56 86 76 70 74 40z');metalless:{glow(c,p,b,14);fill(c,p,lin(c,20,10,70,90,[[0,'#4a3c5c'],[.45,a],[1,'#000000']]));edge(c,p,SV,1.3)}
  for(let i=0;i<4;i++)curve(c,[[66,44+i*5],[52,62+i*4],[36,66+i*5],[18+i*5,76+i*3]],'rgba(200,205,235,.55)',1.2);
  fill(c,circ(64,24,4),b);spark(c,64,24,6,b);line(c,P('M48 80V96M60 76V96'),SV,2);stone(c,66,46,4.5,b)},fm(.2,.9,.8),{...W,dir:-1});

add('dagger','Кинжалы','#cfd4df','#a60020',(c,a,b)=>{
  metal(c,P('M43 36H57L55 78L50 99L45 78z'),a,b,36,99);line(c,P('M50 40V88'),shade(a,-.55),1.6);
  metal(c,P('M16 28Q30 42 50 32Q70 42 84 28Q80 46 58 40H42Q20 46 16 28z'),'#d9b15a',b,28,46);fill(c,box(44,10,12,24,3),'#2a0810');
  for(let y=13;y<32;y+=5)line(c,P(`M44 ${y+3}L56 ${y}`),SV,1.2);stone(c,50,7,7,b);stone(c,50,37,5,b);
  const d=P('M50 99Q45 92 50 86Q55 92 50 99z');jelly(c,d,b,48,90,8);spark(c,54,52,8)},fm(.3,.6,.3),{...W,speed:1.2});

add('penta','Пентакли','#d5d9e3','#c00026',(c,a,b)=>{
  const s=circ(50,54,42);c.save();c.shadowColor=b;c.shadowBlur=16;line(c,s,chrome(c,a,12,96),7);
  const p=P('M50 14L73.5 86.4L12 41.6H88L26.5 86.4z');line(c,p,chrome(c,a,14,86),5);c.restore();line(c,p,'#fff',1);line(c,s,'#fff',1);
  line(c,circ(50,10,6),SV,3);for(const[x,y]of[[50,14],[73.5,86],[12,42],[88,42],[26.5,86]])stone(c,x,y,4,b);stone(c,50,55,9,b);spark(c,78,22,7)},fm(.45,1,.3),{...W});

add('grim','Гримуары','#4a0612','#d9b15a',(c,a,b)=>{
  fill(c,box(22,12,66,84,6),'#e9dfc8');for(let y=18;y<94;y+=5)line(c,P(`M80 ${y}H87`),'#9a8d72',1);
  const s=box(12,6,68,86,6);glow(c,s,a,14);fill(c,s,lin(c,12,6,80,92,[[0,shade(a,.3)],[.5,a],[1,'#0c0004']]));
  line(c,box(19,13,54,72,3),gold(c,13,85),2);for(const[x,y]of[[19,13],[73,13],[19,85],[73,85]])stone(c,x,y,4,'#c4002a');
  metal(c,P('M28 49Q46 28 64 49Q46 70 28 49z'),b,b,28,70);jelly(c,circ(46,49,9),'#b00022',43,46,13);fill(c,oval(46,49,2.4,7),'#000000');
  fill(c,box(72,42,16,12,3),gold(c,42,54));spark(c,66,22,7)},fm(.25,.6,.3),{...W});

add('cauldron','Котлы','#17121c','#d1001f',(c,a,b,v,f)=>{
  for(const x of[28,72]){const fl=P(`M${x-10} 96Q${x} ${70+sin(f*TAU+x)*6} ${x+10} 96z`);glow(c,fl,b,10);fill(c,fl,gold(c,76,96))}
  const s=P('M16 42H84C100 70 80 92 50 92S0 70 16 42z');glow(c,s,b,14);fill(c,s,rad(c,34,52,2,58,[[0,'#6a6078'],[.35,a],[1,'#000000']]));edge(c,s,SV,1.4);
  const q=oval(50,42,37,9);fill(c,q,rad(c,50,42,2,37,[[0,'#ff6070'],[.5,b],[1,'#3a0008']]));edge(c,q,chrome(c,SV,33,51),5);
  for(let i=0;i<5;i++){const t=(f+i/5)%1;jelly(c,circ(28+i*11,40-t*34,3+i%3*1.6),b,27+i*11,38-t*34,8)}
  stone(c,50,67,7,b);gloss(c,28,60,4,13,.6,.5)},fm(.2,.6,.3),{...W,frames:8});

add('spider','Пауки','#160d18','#c80028',(c,a,b)=>{
  line(c,P('M50 0V30'),SV,1);for(const s of[-1,1])for(let i=0;i<4;i++){const p=P(`M50 ${46+i*5}L${50+s*(28+i%3*4)} ${24+i*13}L${50+s*(46-i*3)} ${44+i*16}`);c.lineCap='round';line(c,p,chrome(c,SV,20,95),4);line(c,p,a,2.2)}
  const body=oval(50,66,20,24);glow(c,body,b,14);jelly(c,body,a,42,56,34);edge(c,body,SV,1);jelly(c,circ(50,37,12),a,45,32,18);
  fill(c,P('M42 54H58L50 66L58 80H42L50 66z'),b);for(const x of[45,55])spark(c,x,35,5,b);gloss(c,40,56,5,9,.5,.6)},fm(.25,1.1,.2),{...W,speed:.6});

add('snake','Змеи','#0f0a12','#cfd5e2',(c,a,b,v)=>{
  const p=P('M24 88C90 108 96 62 54 60C10 58 8 20 48 18C62 17 70 22 72 30');c.lineCap='round';c.save();c.shadowColor='#c4002a';c.shadowBlur=14;line(c,p,chrome(c,b,10,96),17);c.restore();
  line(c,p,a,13);c.setLineDash([1,6]);line(c,p,shade(b,-.2,.8),10);c.setLineDash([]);
  const h=P('M62 26Q80 18 90 34Q92 46 78 46Q62 44 62 26z');jelly(c,h,a,72,28,24);edge(c,h,b,1.3);stone(c,78,31,3.6,'#c4002a');
  curve(c,[[85,45],[90,52],[88,56],[96,62]],'#e0002d',2);curve(c,[[89,54],[88,58],[86,60],[86,66]],'#e0002d',1.6);spark(c,40,22,6)},fm(.3,.8,.5),{...W});

add('skull','Черепа','#e4e2ea','#b8001f',(c,a,b,v)=>{
  const s=P('M50 6C14 6 4 38 16 60Q24 66 26 72V90Q50 98 74 90V72Q76 66 84 60C96 38 86 6 50 6z');metal(c,s,a,b,6,96);
  for(const x of[34,66]){const e=oval(x,48,12,13);fill(c,e,'#10030a');stone(c,x,49,6,b)}fill(c,P('M50 60L43 73H57z'),'#10030a');
  for(let x=36;x<=64;x+=9.4)line(c,P(`M${x} 79V92`),shade(a,-.6),2);curve(c,[[50,8],[44,20],[58,24],[52,34]],shade(a,-.55),1.3);
  if(v%2){const h=heartP(50,22,8);jelly(c,h,b,47,19,12)}gloss(c,30,22,10,6,-.6);spark(c,78,26,7)},fm(.35,.8,.4),{...W});

add('goblet','Кубки крови','#d3d8e4','#a3001c',(c,a,b,v,f)=>{
  metal(c,P('M16 14H84C84 44 68 58 55 60V80Q72 84 76 96H24Q28 84 45 80V60C32 58 16 44 16 14z'),a,b,14,96);
  const q=oval(50,15,34,7);fill(c,q,lin(c,16,8,84,22,[[0,'#4a0008'],[.5,b],[1,'#4a0008']]));edge(c,q,'#fff',1.4);
  const y=26+((f*1.5)%1)*46,d=P(`M80 ${y-8}Q87 ${y+3} 80 ${y+4}Q73 ${y+3} 80 ${y-8}z`);jelly(c,d,b,78,y,9);
  for(const[x,r]of[[50,7],[32,4],[68,4]])stone(c,x,35,r,b);stone(c,50,70,4,b);gloss(c,28,32,3,13,-.3);spark(c,22,16,7)},fm(.25,.6,.3),{...W,frames:8});

add('hour','Песочные часы','#d9b15a','#c3002a',(c,a,b,v,f)=>{
  const g=P('M27 16H73C73 36 54 42 54 50S73 64 73 84H27C27 64 46 58 46 50S27 36 27 16z');glow(c,g,b,14);fill(c,g,'rgba(60,20,40,.7)');
  clip(c,g,()=>{fill(c,box(20,24+f*22,60,26-f*22),b);fill(c,P(`M22 86Q50 ${80-f*42} 78 86z`),b);line(c,P('M50 48V84'),shade(b,.4),1.6)});edge(c,g,SV,1.6);
  for(const y of[6,84])metal(c,box(17,y,66,10,4),a,b,y,y+10);for(const x of[21,79])fill(c,box(x-2.5,16,5,68,2),chrome(c,a,16,84,x-50));
  stone(c,50,11,4,b);stone(c,50,89,4,b);gloss(c,37,27,3,9,.5);spark(c,76,12,7)},fm(.2,.7,.35),{...W,frames:8});

add('tarot','Карты Таро','#1c0a18','#d9b15a',(c,a,b,v)=>{
  const s=box(21,3,58,94,7);glow(c,s,'#c4002a',15);fill(c,s,lin(c,21,3,79,97,[[0,shade(a,.3)],[.5,a],[1,'#000000']]));edge(c,s,gold(c,3,97),3);line(c,box(27,9,46,72,4),b,1);
  for(let i=0;i<16;i++){const g=i*TAU/16;line(c,P(`M${50+cos(g)*15} ${42+sin(g)*15}L${50+cos(g)*(i%2?19:23)} ${42+sin(g)*(i%2?19:23)}`),b,1.2)}
  if(v%2){jelly(c,circ(50,42,13),'#b00022',45,37,20);fill(c,circ(56,38,11),a)}else{const e=P('M36 42Q50 26 64 42Q50 58 36 42z');fill(c,e,gold(c,30,54));stone(c,50,42,6,'#c4002a')}
  txt(c,['THE MOON','DEATH','LA LUNE','QUEEN'][v],50,89,6.5,b);for(const x of[33,67])fill(c,starP(x,70,5,2),b);spark(c,70,16,6)},
  (t,i,k)=>({r:sway(t,k,.7,.35),x:sway(t,k,.6,.5),sx:cos(t*1.1+k*TAU)}),{...W});

add('amulet','Амулеты','#d4d9e6','#c00028',(c,a,b)=>{
  c.setLineDash([.1,5.5]);c.lineCap='round';line(c,P('M14 0Q50 46 86 0'),SV,4);c.setLineDash([]);metal(c,circ(50,62,32),a,b,30,94);
  for(let i=0;i<12;i++){const g=i*TAU/12;pearl(c,50+cos(g)*26,62+sin(g)*26,3,'#2a1d30')}
  const h=heartP(50,61,18);glow(c,h,b,14);jelly(c,h,b,42,52,30);edge(c,h,gold(c,44,80),2.4);gloss(c,43,54,5,3,-.6,1);stone(c,50,25,5,b);spark(c,70,50,8)},fm(.4,.9,.45),{...W});

add('web','Паутина','#e3e6ef','#c8002a',(c,a,b)=>{
  c.save();c.shadowColor=b;c.shadowBlur=9;const pt=(i,r)=>[50+cos(i*PI/4)*r,50+sin(i*PI/4)*r];
  for(let i=0;i<8;i++){line(c,poly([[50,50],pt(i,48)]),a,1.6);for(const r of[14,25,36,46]){const p=new Path2D();p.moveTo(...pt(i,r));p.quadraticCurveTo(...pt(i+.5,r*.74),...pt(i+1,r));line(c,p,a,1.2)}}c.restore();
  for(const[i,r]of[[1,36],[3,25],[5,46],[6,14]]){const[x,y]=pt(i,r);pearl(c,x,y,3,'#ffdbe2')}stone(c,50,50,7,b);spark(c,78,66,7)},fm(.15,.4,.6),{...W,speed:.5});

add('qcrown','Короны ведьмы','#2a2230','#d10028',(c,a,b)=>{
  const s=P('M8 80L4 24L24 52L30 12L42 48L50 2L58 48L70 12L76 52L96 24L92 80Q50 68 8 80z');glow(c,s,b,16);fill(c,s,chrome(c,a,2,82));edge(c,s,SV,1.6);
  metal(c,P('M8 76Q50 62 92 76L90 90Q50 77 10 90z'),SV,b,66,90);for(const[x,y]of[[4,24],[30,12],[70,12],[96,24]])pearl(c,x,y,4,'#3a2a40');
  for(const[x,y,r]of[[50,54,9],[27,66,4.5],[73,66,4.5],[50,77,5],[50,8,4]])stone(c,x,y,r,b);spark(c,66,40,8)},fm(.25,.6,.2),{...W,dir:-1});

/* ───── DIGICORE ───── */
add('usb','Флешки','#cbd6ea','#12cfff',(c,a,b,v,f)=>{
  metal(c,box(34,4,32,30,3),SV,b,4,34);for(const x of[40,53])fill(c,box(x,11,7,7),'#10182a');
  const s=box(24,30,52,66,11);metal(c,s,v%2?a:'#232a3c',b,30,96);line(c,P('M34 42V84'),b,2.4);txt(c,'64GB',55,56,10,'#fff');
  fill(c,circ(54,76,6),f<.5?b:'#0b2233');f<.5&&spark(c,54,76,10,b);gloss(c,32,44,3,14,0)},fm(.4,.8,.5),{...D,frames:2});

add('term','Терминалы','#aab6cc','#27e0ff',(c,a,b,v,f)=>{
  metal(c,box(4,14,92,72,8),a,b,14,86);fill(c,box(9,28,82,53,3),'#02060c');for(const[i,col]of['#ff2746','#dfe5f2',b].entries())fill(c,circ(14+i*9,21,3),col);
  const n=1+floor(f*4);['> run soul.exe','> loading...','> 0xDEAD','> ACCESS ok'].slice(0,n).forEach((s,i)=>{c.textAlign='left';c.fillStyle=i==2?'#ff3355':b;c.font='700 8px monospace';c.textBaseline='middle';c.fillText(s,14,37+i*11)});
  f*8%2<1&&fill(c,box(14,74,7,3),'#fff');gloss(c,30,34,22,4,0,.3);spark(c,88,16,7)},fm(.25,.6,.2),{...D,frames:8});

add('virus','Вирусы','#ff1d45','#4be4ff',(c,a,b,v,f)=>{
  for(let i=0;i<10;i++){const g=i*TAU/10+f*TAU/10,x=50+cos(g)*42,y=50+sin(g)*42;line(c,poly([[50,50],[x,y]]),chrome(c,SV,0,100),4);jelly(c,circ(x,y,6),i%2?b:a,x-2,y-2,9)}
  const s=circ(50,50,27);glow(c,s,a,16);jelly(c,s,a,40,38,44);edge(c,s,'#fff',1);
  for(const x of[40,60]){fill(c,poly([[x-8,40],[x+8,46],[x,54]]),'#12020a');spark(c,x,47,4,b)}line(c,P('M36 64L42 60L47 66L53 60L58 66L64 62'),'#12020a',3);gloss(c,40,31,8,4,-.6)},fm(.4,.6,.5),{...D,frames:6,dir:0});

add('barb','Колючая проволока','#dbe1ee','#ff173d',(c,a,b)=>{
  c.save();c.shadowColor=b;c.shadowBlur=11;const w=s=>P(`M0 ${50+s*9}C20 ${50-s*22} 30 ${50+s*22} 50 50S80 ${50-s*22} 100 ${50+s*9}`);
  for(const s of[1,-1]){line(c,w(s),chrome(c,a,30,70),6);line(c,w(s),'#fff',1.2)}c.restore();
  for(const x of[18,50,82]){for(const d of[-1,1]){const p=poly([[x-d*13,30],[x+1,47],[x+d*13,70],[x-1,53]]);fill(c,p,chrome(c,a,30,70,x-50));edge(c,p,shade(a,-.6),.8)}stone(c,x,50,3.5,b)}spark(c,70,32,7)},fm(.2,.7,.8),{...D});

add('cyeye','Киберглаза','#19d8ff','#ff1f48',(c,a,b,v,f)=>{
  const col=v%2?b:a;metal(c,P('M2 50Q50 2 98 50Q50 98 2 50z'),SV,col,22,78);fill(c,P('M11 50Q50 15 89 50Q50 85 11 50z'),'#040914');
  const i=circ(50,50,22);glow(c,i,col,14);fill(c,i,rad(c,50,50,2,22,[[0,'#fff'],[.35,col],[1,'#020818']]));
  c.save();c.translate(50,50);c.rotate(f*TAU);c.setLineDash([9,5]);line(c,circ(0,0,17),'#fff',2);c.setLineDash([2,3]);line(c,circ(0,0,27),col,3);c.restore();
  fill(c,circ(50,50,6),'#000000');fill(c,circ(45,45,3),'#fff');for(const d of['M2 50H0M50 8V20','M50 80V92','M76 30L90 18H98','M24 70L10 82H2'])line(c,P(d),col,2);spark(c,80,34,6)},fm(.25,.5,.2),{...D,frames:8,dir:0});

add('hdd','Жёсткие диски','#c6cfdf','#33d6ff',(c,a,b,v,f)=>{
  metal(c,box(14,3,72,94,8),a,b,3,97);const d=circ(50,42,31);fill(c,d,chrome(c,SV,11,73,20));
  clip(c,d,()=>{c.save();c.translate(50,42);c.rotate(f*TAU);fill(c,poly([[0,0],[-12,-34],[12,-34]]),shade(b,0,.5));fill(c,poly([[0,0],[-12,34],[12,34]]),'rgba(255,40,90,.4)');c.restore()});
  for(const r of[30,22,14])line(c,circ(50,42,r),'rgba(255,255,255,.6)',.8);jelly(c,circ(50,42,8),'#242c40',47,39,12);
  line(c,P(`M74 82L${58+sin(f*TAU)*8} 52`),chrome(c,SV,52,82),6);stone(c,74,82,6,b);for(const[x,y]of[[21,10],[79,10],[21,90]])fill(c,circ(x,y,2.6),'#242c40');spark(c,70,22,7)},fm(.3,.6,.3),{...D,frames:8});

add('vr','VR-очки','#d0d9ec','#ff2a55',(c,a,b,v,f)=>{
  line(c,P('M12 44C-2 14 102 14 88 44'),chrome(c,a,20,44),7);
  metal(c,P('M8 34Q50 24 92 34Q100 76 72 76Q60 76 56 64Q50 58 44 64Q40 76 28 76Q0 76 8 34z'),a,b,28,76);
  const s=P('M15 40Q50 33 85 40Q89 66 72 66Q62 66 57 56Q50 50 43 56Q38 66 28 66Q11 66 15 40z');fill(c,s,lin(c,15,36,85,66,[[0,'#06112a'],[.5,'#0f6fc0'],[1,b]]));
  clip(c,s,()=>{for(let y=38;y<68;y+=5)fill(c,box(10,y,80,.8),'rgba(130,240,255,.55)');fill(c,poly([[f*100,30],[f*100+10,30],[f*100-6,72],[f*100-16,72]]),'rgba(255,255,255,.55)')});edge(c,s,'#fff',1.2);spark(c,84,30,7)},fm(.3,.7,.3),{...D,frames:8});

add('keycap','Клавиши','#1c2334','#3be2ff',(c,a,b,v)=>{
  const col=v%2?'#ff2449':b,base=box(8,14,84,82,15);glow(c,base,col,18);fill(c,base,chrome(c,a,14,96));edge(c,base,SV,1.4);
  const top=box(18,10,64,64,11);fill(c,top,lin(c,18,10,82,74,[[0,shade(a,.3)],[1,a]]));edge(c,top,col,2.4);
  c.save();c.shadowColor=col;c.shadowBlur=10;txt(c,['ESC','DEL','</3','ALT'][v],50,43,22,col);c.restore();gloss(c,40,19,18,6,0,.5);spark(c,82,14,7)},fm(.4,.7,.5),{...D});

add('hex','Гексагоны','#2adfff','#ff1a44',(c,a,b,v,f)=>{
  const col=v%2?b:a,h=r=>poly(Array.from({length:6},(_,i)=>[50+cos(i*PI/3)*r,50+sin(i*PI/3)*r]));
  c.save();c.shadowColor=col;c.shadowBlur=14;fill(c,h(46),shade(col,-.7,.55));line(c,h(46),chrome(c,SV,8,92),5);line(c,h(34),col,2.6);
  c.setLineDash([14,8]);c.lineDashOffset=f*44;line(c,h(40),'#fff',1.5);c.restore();metal(c,h(18),col,col,32,68);stone(c,50,50,8,col);
  for(let i=0;i<6;i++)fill(c,circ(50+cos(i*PI/3)*46,50+sin(i*PI/3)*46,3),SV);spark(c,72,26,7)},fm(.3,.5,.5),{...D,frames:8});

add('binary','Двоичный дождь','#21e6ff','#ff2750',(c,a,b,v,f)=>{
  for(let x=0;x<5;x++){const head=(floor(f*8)+x*3)%8;for(let y=0;y<8;y++){const d=(head-y+8)%8,col=v%2?b:a;
    c.save();c.globalAlpha=1-d*.11;c.shadowColor=col;c.shadowBlur=d?4:12;txt(c,hsh(x*9+y+v)>.5?'1':'0',14+x*18,7+y*12.3,13,d?col:'#fff');c.restore()}}},
  (t,i,k)=>({f:(t*1.2+k)%1}),{...D,frames:8,speed:1.3});

add('load','Загрузка','#35dcff','#e1e7f4',(c,a,b,v,f)=>{
  metal(c,circ(50,50,45),'#1b2233',a,5,95);for(let i=0;i<12;i++){const d=(i-floor(f*12)+12)%12;c.save();c.translate(50,50);c.rotate(i*PI/6);c.globalAlpha=.2+d/14;
    const s=box(-4,-39,8,17,4);glow(c,s,a,d>8?12:0);fill(c,s,d==11?'#fff':a);c.restore()}
  txt(c,floor(f*100)+'%',50,50,13,b);line(c,circ(50,50,43),chrome(c,b,7,93),2);gloss(c,34,22,12,5,-.6,.5);spark(c,80,20,7)},fm(.3,.5,.2),{...D,frames:12,dir:0});

add('wifi','Сигнал','#29d9ff','#ff2148',(c,a,b,v,f)=>{
  const n=floor(f*4);c.lineCap='round';[18,33,48].forEach((r,i)=>{const p=new Path2D();p.arc(50,76,r,PI*1.22,PI*1.78);const col=i<n?a:'#3b4663';c.save();c.shadowColor=col;c.shadowBlur=12;line(c,p,col,10);c.restore();line(c,p,'rgba(255,255,255,.7)',1.6)});
  metal(c,circ(50,78,11),SV,a,67,89);stone(c,50,78,6,n?a:b);if(!n)for(const d of['M72 62L90 80','M90 62L72 80'])line(c,P(d),b,6);spark(c,78,34,7)},fm(.35,.7,.3),{...D,frames:4});

add('bheart','Глитч-сердца','#ff1c49','#2ee5ff',(c,a,b,v,f)=>{
  const h=heartP(50,48,44),g=f>.6?6:2;for(const[d,col]of[[-g,b],[g,'#ff0038']]){c.save();c.translate(d,0);fill(c,h,shade(col,0,.7));c.restore()}
  metal(c,h,v%2?'#232a3e':a,a,8,92);const cr=poly([[48,30],[60,44],[44,56],[58,68],[50,88],[47,70],[34,58],[50,45],[40,32]]);fill(c,cr,'#06020a');edge(c,cr,b,1.4);
  if(f>.6)for(const[y,x]of[[34,10],[60,-10]]){fill(c,box(12+x,y,76,4),shade(b,0,.85))}gloss(c,28,30,10,6,-.6);spark(c,78,24,8)},fm(.5,.6,.3),{...D,frames:8,dir:-1});

add('barcode','Штрихкоды','#e4e9f5','#ff1d42',(c,a,b,v,f)=>{
  metal(c,box(4,18,92,66,6),a,'#2adfff',18,84);let x=11;for(let i=0;x<86;i++){const w=1+floor(hsh(i+v*13)*3.5);fill(c,box(x,27,w,42),'#070a12');x+=w+1.6}
  txt(c,['0 666 2000','NO SIGNAL','1 010 1101','DELETE ME'][v],50,76,8,'#070a12');const y=27+abs(sin(f*PI))*40;c.save();c.shadowColor=b;c.shadowBlur=12;fill(c,box(2,y,96,2.6),b);c.restore();spark(c,4,y,7,b)},fm(.3,.7,.3),{...D,frames:8});

add('joy','Джойстики','#232a3d','#ff2850',(c,a,b,v,f)=>{
  const tx=50+sin(f*TAU)*14;line(c,P(`M50 66L${tx} 28`),chrome(c,SV,24,66,30),9);const k=circ(tx,24,19);glow(c,k,b,15);jelly(c,k,v%2?'#17c8f0':b,tx-7,17,30);gloss(c,tx-7,16,7,4,-.6);
  metal(c,box(10,62,80,32,10),a,'#2adfff',62,94);fill(c,oval(50,66,15,5),'#05070d');for(const[x,col]of[[24,b],[76,'#35dcff']]){jelly(c,circ(x,78,7),col,x-2,76,11);spark(c,x,76,4)}},fm(.3,.6,.3),{...D,frames:8});

/* ───── ДРУГИЕ · Shake: чёрный, малиновый, серебро ───── */
const O={g:'other'},mv=(t,i,k)=>{const s=1+sway(t,k,1.4,.07);return{x:sway(t,k,.6,.25),y:sway(t,k,.9,.14),r:sway(t,k,.8,.22),sx:s,sy:s,f:t*.45+k}};
/* контур-наклейка и мелкие детали для предметов из «Других» */
function sticker(c,draw){const mk=()=>{const t=document.createElement('canvas');t.width=c.canvas.width;t.height=c.canvas.height;return t};
  const art=mk(),x=art.getContext('2d');x.setTransform(c.getTransform());draw(x);
  const u=Math.hypot(c.getTransform().a,c.getTransform().b);
  c.save();c.setTransform(1,0,0,1,0,0);
  for(const[col,r]of[['#2a0626',2.6],['#ffe3f4',1.1]]){const s=mk(),y=s.getContext('2d');y.drawImage(art,0,0);y.globalCompositeOperation='source-in';y.fillStyle=col;y.fillRect(0,0,s.width,s.height);
    for(let i=0;i<12;i++)c.drawImage(s,cos(i/12*TAU)*r*u,sin(i/12*TAU)*r*u)}
  c.drawImage(art,0,0);c.restore()}
const row=(c,x1,y1,x2,y2,n,r,col)=>{for(let i=0;i<n;i++){const t=i/(n-1);stone(c,x1+(x2-x1)*t,y1+(y2-y1)*t,r,col)}};
const DT={
  sk_hoop:(c,a,b)=>{ring(c,50,56,23,32,30,1.2,b);line(c,P('M50 94v3'),'#ddd',1.5);jelly(c,heartP(50,83,9),a,46,79,10);stone(c,50,83,2.5,'#fff')},
  sk_eye:(c,a,b)=>{curve(c,[[10,28],[34,4],[66,4],[92,12]],'#2a0c14',5);for(let i=0;i<14;i++)line(c,P(`M${18+i*5} ${19-sin(i/13*PI)*10}l5 -3`),'#6a3040',1);row(c,22,44,70,38,11,1.1,'#fff')},
  sk_heel:(c,a,b)=>{row(c,14,83,56,70,9,1.8,'#fff');row(c,62,66,84,50,6,1.8,b);curve(c,[[20,76],[38,68],[52,54],[64,28]],'rgba(255,255,255,.7)',1.5);jelly(c,heartP(63,45,8),'#ffffff',60,41,10)},
  sk_gloss:(c,a,b)=>{c.save();c.translate(50,50);c.rotate(.35);c.translate(-50,-50);row(c,39,31,61,31,7,1.8,b);row(c,39,88,61,88,7,1.8,'#fff');for(let i=0;i<9;i++)pearl(c,40+(i*7)%21,56+(i*11)%28,.9);line(c,P('M39 9h22M39 24h22'),'#d8b25a',1.6);c.restore()},
  sk_gem:(c,a,b)=>{line(c,P('M6 42H94M24 20L28 42L50 20L72 42L76 20M28 42L50 92L72 42M50 42V92'),'rgba(255,255,255,.75)',.9);row(c,26,20,74,20,9,1.3,'#fff')},
  sk_polish:(c,a,b)=>{for(let i=0;i<5;i++)line(c,P(`M${39+i*5.5} 7v26`),'rgba(255,255,255,.3)',1);row(c,28,59,72,59,10,1.8,b);row(c,28,85,72,85,10,1.8,b);for(let i=0;i<8;i++)pearl(c,29+(i*13)%42,80+(i*5)%9,.8)},
  sk_powder:(c,a,b)=>{ring(c,50,72,30,19,26,1.6,b);curve(c,[[36,16],[44,10],[56,12],[60,18]],'#fff',2);for(let i=0;i<10;i++)pearl(c,32+(i*17)%38,66+(i*7)%12,.7)},
  sk_lock:(c,a,b)=>{ring(c,50,59,25,20,20,1.7,'#fff');jelly(c,oval(36,26,7,5),'#ffffff',33,23,8);jelly(c,oval(50,27,7,5),'#ffffff',47,24,8);stone(c,43,26,3,b);row(c,33,14,33,40,5,1.2,b)},
  sk_ring:(c,a,b)=>{for(let i=0;i<22;i++){const t=PI*.05+i/21*PI*.9;stone(c,50+cos(t)*28,66+sin(t)*27,2,i%2?'#fff':b)}for(const x of[31,69])fill(c,circ(x,45,4),gold(c,40,50))},
  sk_bag:(c,a,b)=>{ring(c,50,64,13,13,14,1.6,'#fff');row(c,13,88,87,88,17,1.4,b);line(c,P('M18 46H82'),'rgba(255,255,255,.7)',1);fill(c,heartP(78,73,6),gold(c,68,78))},
  km_pawn:(c,a,b)=>{row(c,34,40,66,40,7,1.8,b);row(c,26,85,74,85,11,1.8,'#fff');jelly(c,heartP(50,58,7),b,48,55,8)},
  km_knight:(c,a,b)=>{row(c,26,85,74,85,11,1.8,'#fff');curve(c,[[30,28],[40,36],[52,42],[62,56]],'#e8ecff',2.5);row(c,30,28,62,56,7,1.6,b);for(let i=0;i<5;i++)curve(c,[[54+i*4,18+i*9],[66+i*2,16+i*10],[72+i,24+i*9],[68+i,30+i*9]],'#c9d2ff',1.2)},
  km_queen:(c,a,b)=>{row(c,34,32,66,32,9,1.7,'#fff');row(c,32,37,68,37,9,1.4,b);row(c,26,85,74,85,11,1.8,'#fff');for(const x of[37,63])stone(c,x,24,2.6,b);jelly(c,heartP(50,57,7),b,48,54,8)},
  km_spider:(c,a,b)=>{for(let i=0;i<40;i++){const t=i/40*TAU,x=50+cos(t)*17,y=70+sin(t)*20;line(c,P(`M${x} ${y}l${cos(t)*4} ${sin(t)*4}`),'#8a6248',.8)}jelly(c,heartP(50,72,7),'#c0182c',48,69,8);curve(c,[[45,35],[42,30],[44,28],[47,31]],'#140c10',2);curve(c,[[55,35],[58,30],[56,28],[53,31]],'#140c10',2)},
  km_web:(c,a,b)=>{for(let i=0;i<8;i++){const t=i/8*TAU;pearl(c,50+cos(t)*46,50+sin(t)*46,2.2)}for(let i=0;i<16;i++){const t=i*2.4,r=10+i*2.2;pearl(c,50+cos(t)*r,50+sin(t)*r,1)}jelly(c,oval(50,50,6,7),'#3a241c',48,47,8);for(const d of[-1,1])for(let i=0;i<4;i++)line(c,P(`M50 50l${d*9} ${-7+i*4.5}l${d*3} 4`),'#3a241c',1.4)},
  km_beanie:(c,a,b)=>{row(c,29,42,71,42,11,1.4,'#fff');row(c,29,59,71,59,11,1.4,b);for(let i=0;i<9;i++)curve(c,[[24+i*7,40],[26+i*6.5,30],[34+i*4,20],[42+i*2,16]],'rgba(120,130,180,.3)',1);row(c,18,82,82,82,15,1.2,b)},
  km_chain:(c,a,b)=>{for(let i=0;i<4;i++){const x=26+i*16;jelly(c,circ(x,x,3.5),'#eef0fa',x-1,x-1,5);stone(c,x,x,2.2,b)}row(c,82,86,82,96,3,2.4,a)},
  km_pendant:(c,a,b)=>{for(let i=0;i<8;i++){const t=i/8;stone(c,10+t*36,7+sin(t*PI/2)*29,1.6,'#fff');stone(c,90-t*36,7+sin(t*PI/2)*29,1.6,'#fff')}row(c,40,73,60,73,5,1.3,'#fff');pearl(c,50,98,3)},
  km_eye:(c,a,b)=>{curve(c,[[12,26],[34,6],[62,6],[92,18]],'#c9b48a',3);for(let i=0;i<30;i++)pearl(c,20+(i*23)%64,20+(i*7)%18+Math.abs(i%5-2),.7);row(c,20,66,74,66,8,1.2,b)},
  km_lips:(c,a,b)=>{for(let i=0;i<9;i++){const x=22+i*7;curve(c,[[x,54],[x+1,60],[x,66],[x-1,70]],'rgba(70,20,60,.35)',.9)}gloss(c,62,68,6,2.5,-.3);gloss(c,64,38,7,2,.5);for(let i=0;i<14;i++)pearl(c,20+(i*29)%60,52+(i*11)%22,.6)}};
const ad=(k,n,draw,o)=>add(k,n,...(o&&o.col||['#e0156b','#ffd6e8']),(c,a,b,v,f)=>{sticker(c,c=>{draw(c,a,b,v);DT[k](c,a,b)});const p=sin(f*PI),q=sin(frac1(f+.5)*PI);if(p>.1)spark(c,14+v*4,26,3+10*p*p);if(q>.1)spark(c,84,70-v*5,2+8*q*q);},mv,{...O,frames:12,...o});
const ring=(c,x,y,rx,ry,n,r,col)=>{for(let i=0;i<n;i++){const t=i/n*TAU;stone(c,x+cos(t)*rx,y+sin(t)*ry,r,col)}};
ad('sk_hoop','Серьги-кольца',(c,a,b)=>{line(c,oval(50,56,29,38),chrome(c,'#c8ccd8'),8);ring(c,50,56,29,38,26,3.5,'#ffffff');
  jelly(c,circ(50,17,9),a,47,14,14);stone(c,50,17,4,b);spark(c,23,70,14);spark(c,76,36,8)},{sec:'Shake'});
ad('sk_eye','Стрелки',(c,a,b)=>{const e=P('M10 54Q42 24 76 48Q48 74 10 54Z');fill(c,P('M8 52Q30 8 96 18Q76 30 76 48Q42 24 8 52Z'),lin(c,20,20,90,40,[[0,shade(a,.4,.9)],[1,a]]));
  fill(c,e,'#fff4f6');clip(c,e,()=>{fill(c,circ(45,48,15),rad(c,42,45,1,16,[[0,'#c98a5a'],[.7,'#5a2b1c'],[1,'#1a0808']]));fill(c,circ(45,48,7),'#0b0405');fill(c,circ(40,43,3.5),'#fff')});
  curve(c,[[10,54],[30,30],[60,30],[94,22]],'#14060c',4.5);curve(c,[[10,54],[32,70],[58,70],[76,48]],'#3a1020',2);
  for(let i=0;i<9;i++){const x=16+i*7.5,y=47-sin(i/8*PI)*11;curve(c,[[x,y],[x,y-7],[x+3,y-12],[x+8,y-15]],shade(a,-.45),1.8)}
  [[20,72],[34,77],[50,78],[64,73]].forEach(([x,y],i)=>stone(c,x,y,i%2?2.4:3.2,b));spark(c,86,44,8)});
ad('sk_heel','Шпильки',(c,a,b)=>{const s=P('M8 80Q20 70 34 62Q52 50 64 22Q76 16 88 30Q92 46 82 56L60 70Q40 88 14 88Q4 86 8 80Z');
  fill(c,poly([[78,54],[88,52],[82,94],[78,94]]),chrome(c,'#c8ccd8',50,95));jelly(c,s,a,60,42,56);edge(c,s,shade(a,-.6),2);
  curve(c,[[66,24],[62,44],[78,50],[87,38]],shade(a,-.7),5);curve(c,[[62,24],[46,4],[86,0],[86,28]],'#1a0a12',3.5);
  stones(c,[[66,23],[72,20],[79,21],[85,27]],2.6,b);gloss(c,34,70,14,3.5,-.6);spark(c,16,78,9)});
ad('sk_gloss','Блески',(c,a,b)=>{c.save();c.translate(50,50);c.rotate(.35);c.translate(-50,-50);
  const t=box(35,40,30,54,9);fill(c,t,'rgba(255,255,255,.3)');clip(c,t,()=>jelly(c,box(35,52,30,44),a,44,64,40));edge(c,t,'#fff',1.8);
  fill(c,box(38,28,24,13,3),gold(c,28,42));fill(c,box(36,4,28,25,8),chrome(c,'#2a1820',4,29,36));
  txt(c,'SHAKE',50,70,8,'#fff');gloss(c,41,66,2.5,22);stone(c,50,16,5,b);c.restore();spark(c,22,30,9)});
ad('sk_gem','Бриллианты',(c,a,b)=>{const top=[[24,20],[76,20],[94,42],[6,42]],d=poly([...top.slice(0,3),[50,92],top[3]]);glow(c,d,a,12);
  const x=[6,28,50,72,94];for(let i=0;i<4;i++)fill(c,poly([[x[i],42],[x[i+1],42],[50,92]]),shade(a,[.55,.1,.35,-.3][i]));
  const u=[24,50,76];fill(c,poly(top),shade(a,.6));[[6,42,24,20,28,42],[24,20,50,20,39,42],[50,20,76,20,61,42],[76,20,94,42,72,42]].forEach((p,i)=>fill(c,poly([[p[0],p[1]],[p[2],p[3]],[p[4],p[5]]]),shade(a,[.2,.8,.4,.05][i])));
  edge(c,d,'#fff',1.4);gloss(c,36,29,10,4,-.3);spark(c,28,26,12);spark(c,66,58,7)});
ad('sk_polish','Лаки',(c,a,b)=>{const g=box(22,46,56,48,16);fill(c,g,'rgba(255,255,255,.3)');clip(c,g,()=>jelly(c,box(24,54,52,38,12),a,38,62,44));edge(c,g,'#fff',2);
  fill(c,box(38,36,24,11,3),chrome(c,'#c8ccd8',36,47));fill(c,box(37,4,26,33,7),chrome(c,'#2a1820',4,37,36));
  fill(c,box(33,63,34,16,8),'#fff4f8');txt(c,'♡ 05',50,71,9,shade(a,-.3));gloss(c,30,68,3,16);spark(c,74,48,10);stone(c,50,42,3,b)});
ad('sk_powder','Пудреницы',(c,a,b)=>{jelly(c,circ(50,28,25),a,40,16,34);fill(c,circ(50,28,19),lin(c,30,10,70,46,[[0,'#fff'],[.45,'#b8c4e0'],[.55,'#eef2ff'],[1,'#8f9ac0']]));
  jelly(c,oval(50,72,34,23),a,36,62,44);fill(c,oval(50,70,25,15),rad(c,45,66,2,28,[[0,'#ffe0cc'],[1,'#d99a80']]));
  c.save();c.globalAlpha=.6;txt(c,'♡',50,70,17,'#fff');c.restore();fill(c,box(41,48,18,8,3),gold(c,48,56));ring(c,50,28,22,22,20,2.2,b);gloss(c,40,20,9,3,-.8);spark(c,82,58,9)});
ad('sk_lock','Замочки',(c,a,b)=>{curve(c,[[32,46],[28,-2],[72,-2],[68,46]],chrome(c,'#c8ccd8',8,46),9);const h=heartP(50,58,39);jelly(c,h,a,36,44,56);edge(c,h,shade(a,-.6),2.4);
  line(c,heartP(50,59,31),gold(c,28,90),2);fill(c,circ(50,56,7),'#24040f');fill(c,poly([[47,58],[53,58],[56,76],[44,76]]),'#24040f');
  stones(c,[[30,44],[24,54],[70,44],[76,54]],2.8,b);gloss(c,33,42,9,5,-.6);spark(c,78,30,10)});
ad('sk_ring','Кольца',(c,a,b)=>{line(c,oval(50,66,28,27),gold(c,38,95),10);line(c,oval(50,66,23,22),'rgba(120,60,10,.7)',1.2);
  const h=heartP(50,28,21);glow(c,h,a,10);jelly(c,h,a,42,20,30);line(c,heartP(50,28,11),shade(a,.6,.8),1.4);
  ring(c,50,29,24,22,18,3,'#ffffff');stones(c,[[28,52],[72,52]],3,b);gloss(c,41,20,6,3,-.6);spark(c,80,16,11)});
ad('sk_bag','Сумочки',(c,a,b)=>{for(let i=0;i<13;i++){const t=PI+i/12*PI;pearl(c,50+cos(t)*26,44+sin(t)*34,4)}
  const s=P('M14 42H86L94 84Q95 92 86 92H14Q5 92 6 84Z');jelly(c,s,a,36,52,62);
  clip(c,s,()=>{for(let i=-6;i<12;i++){line(c,P(`M${i*14} 40l56 56`),'rgba(70,0,30,.45)',1);line(c,P(`M${i*14+56} 40l-56 56`),'rgba(255,255,255,.3)',1)}});
  const f=P('M14 42H86L84 56Q50 76 16 56Z');jelly(c,f,a,38,46,48);edge(c,f,shade(a,-.55),1.8);fill(c,circ(50,64,9),gold(c,55,73));stone(c,50,64,5,b);spark(c,18,48,9)});

/* ───── ДРУГИЕ · Kiss My Diss: синий, белый, лайм ───── */
const cv=(c,p,col,w)=>curve(c,p.length==3?[p[0],p[1],p[1],p[2]]:p,col,w);
const kd=(k,n,draw,o)=>ad(k,n,draw,{col:['#2a3fc4','#a8e63a'],...o});
const foot=(c,a)=>{jelly(c,oval(50,86,29,9),a,40,82,34);jelly(c,oval(50,77,22,7),a,42,74,26)};
kd('km_pawn','Пешки',(c,a,b)=>{const s=P('M42 40Q44 62 30 78H70Q56 62 58 40Z');jelly(c,s,a,42,48,40);foot(c,a);jelly(c,oval(50,41,18,5),a,42,38,20);jelly(c,circ(50,24,17),a,42,16,24);gloss(c,43,17,7,4,-.6);gloss(c,42,58,3,13,.3);spark(c,76,30,10)},{sec:'Kiss My Diss'});
kd('km_knight','Кони',(c,a,b)=>{const s=P('M32 78Q30 62 46 48Q34 54 22 52Q12 46 22 36L42 18L44 6L54 16Q78 22 76 50Q74 66 68 78Z');jelly(c,s,a,44,28,54);edge(c,s,shade(a,-.55),1.8);foot(c,a);
  for(let i=0;i<5;i++)cv(c,[[56+i*3,22+i*8],[66+i*2,24+i*9],[70+i,32+i*9]],shade(a,.5),2);fill(c,circ(40,30,4),'#fff');fill(c,circ(39,30,2),'#0a0a20');cv(c,[[22,45],[28,47],[34,44]],shade(a,-.6),2);stones(c,[[36,70],[50,70],[64,70]],3,b)});
kd('km_queen','Ферзи',(c,a,b)=>{jelly(c,P('M36 36Q44 58 30 78H70Q56 58 64 36Z'),a,42,46,40);foot(c,a);jelly(c,oval(50,36,20,5),a,42,32,22);
  jelly(c,poly([[32,34],[24,10],[39,22],[50,5],[61,22],[76,10],[68,34]]),a,44,18,34);[[24,9],[50,5],[76,9]].forEach(([x,y])=>pearl(c,x,y,4.5));stone(c,50,27,5,b);gloss(c,42,56,3,12,.3);spark(c,78,44,9)});
kd('km_spider','Пауки',(c,a,b)=>{line(c,P('M50 0V40'),'rgba(255,255,255,.7)',1);for(const d of[-1,1])[[20,28,6,40],[24,44,4,62],[24,60,10,80],[18,74,22,94]].forEach(([x1,y1,x2,y2])=>{const p=[[50+d*10,54],[50+d*(50-x1),y1],[50+d*(50-x2),y2]];cv(c,p,'#140c10',6);cv(c,p,'#6b4a36',2.5)});
  jelly(c,oval(50,70,17,20),'#3a241c',44,60,26);jelly(c,oval(50,46,12,12),'#4a2e22',46,42,16);for(let i=0;i<7;i++)cv(c,[[40+i*3.3,60],[38+i*4,72],[42+i*2.7,84]],'rgba(200,160,120,.45)',1);
  [[45,40],[55,40],[48,36],[52,36]].forEach(([x,y])=>stone(c,x,y,2.4,b))});
kd('km_web','Паутина',(c,a,b)=>{const p=(i,r)=>[50+cos(i/8*TAU)*r,50+sin(i/8*TAU)*r];for(let i=0;i<8;i++){line(c,P(`M50 50L${p(i,46)}`),'#eef2ff',1.6);
  for(const r of[14,25,35,44]){line(c,P(`M${p(i,r)}Q${p(i+.5,r*.78)} ${p(i+1,r)}`),'#dfe6ff',1.2)}}
  [[0,35],[2,44],[3,25],[5,35],[6,44],[7,14]].forEach(([i,r])=>{const[x,y]=p(i,r);stone(c,x,y,2.8,b)});spark(c,66,30,9)});
kd('km_beanie','Шапки',(c,a,b)=>{const s=P('M18 68Q14 26 44 18Q62 4 66 22Q86 34 82 68Z');jelly(c,s,'#f4f4fa',38,30,58);edge(c,s,'#9aa0c0',1.6);
  const f=box(14,60,72,24,9);jelly(c,f,'#ffffff',36,64,50);edge(c,f,'#9aa0c0',1.6);for(let x=19;x<84;x+=6)line(c,P(`M${x} 63v18`),'rgba(110,120,170,.35)',1.4);
  fill(c,box(27,44,46,13,3),a);txt(c,'DISS',50,51,11,'#fff');fill(c,oval(72,38,7,9),'#3a241c');for(const d of[-1,1])for(let i=0;i<3;i++)cv(c,[[72,36+i*3],[72+d*12,30+i*5],[72+d*14,38+i*7]],'#3a241c',2);stone(c,72,33,2,b)});
kd('km_chain','Цепи',(c,a,b)=>{const m=chrome(c,'#c8ccd8',8,92);for(let i=0;i<5;i++){const x=18+i*16,y=18+i*16;c.save();c.translate(x,y);c.rotate(i%2?.2:1.35);
  line(c,oval(0,0,14,9),'#4a4e66',9);line(c,oval(0,0,14,9),m,6.5);for(let j=0;j<6;j++)stone(c,cos(j/6*TAU)*14,sin(j/6*TAU)*9,2,j%3?'#fff':b);c.restore()}spark(c,74,28,11);spark(c,26,72,8)});
kd('km_pendant','Кулоны',(c,a,b)=>{cv(c,[[8,4],[28,34],[50,38]],chrome(c,'#c8ccd8',4,40),4);cv(c,[[92,4],[72,34],[50,38]],chrome(c,'#c8ccd8',4,40),4);line(c,circ(50,41,5),'#dfe2f0',3);
  const h=heartP(50,70,27);glow(c,h,a,10);jelly(c,h,a,40,58,36);edge(c,h,'#eef0fa',4);for(let i=0;i<18;i++){const t=i/18*TAU;stone(c,50+16*Math.pow(sin(t),3)*1.55,68-(13*cos(t)-5*cos(2*t)-2*cos(3*t)-cos(4*t))*1.55,2.3,'#fff')}
  txt(c,'KISS',50,66,11,'#fff');stone(c,50,79,4,b);spark(c,78,52,9)});
kd('km_eye','Зелёные тени',(c,a,b)=>{const e=P('M16 54Q46 30 80 50Q52 74 16 54Z');fill(c,P('M8 54Q24 10 62 16Q92 22 96 40Q70 40 80 50Q46 30 8 54Z'),lin(c,10,50,90,14,[[0,'#f6e43a'],[.5,b],[1,'#1f6b22']]));
  fill(c,e,'#fff');clip(c,e,()=>{fill(c,circ(48,50,14),rad(c,45,47,1,15,[[0,'#d99a50'],[.7,'#6b3418'],[1,'#1a0a04']]));fill(c,circ(48,50,6),'#080404');fill(c,circ(43,45,3.4),'#fff')});
  cv(c,[[14,55],[36,32],[62,34],[92,36]],'#101008',3.5);for(let i=0;i<8;i++){const x=24+i*7.5,y=48-sin(i/7*PI)*9;cv(c,[[x,y],[x+1,y-6],[x+7,y-11]],'#101008',1.7)}cv(c,[[16,54],[48,76],[80,50]],'#2c6b24',2.5);
  [[30,74],[46,80],[62,75]].forEach(([x,y])=>stone(c,x,y,2.8,a));spark(c,84,62,9)});
kd('km_lips','Сиреневые губы',(c,a,b)=>{const col='#a86a9c',up=P('M8 48Q28 40 38 26Q45 22 50 31Q55 22 62 26Q72 40 92 48Q50 58 8 48Z'),lo=P('M8 48Q50 58 92 48Q76 82 50 82Q24 82 8 48Z');
  jelly(c,lo,col,40,62,42);jelly(c,up,'#8a4a80',38,34,40);line(c,P('M8 48Q30 54 50 50Q70 54 92 48'),'#4a2044',2);gloss(c,40,66,13,5,.1);gloss(c,34,37,6,2.5,-.6);
  c.save();c.translate(70,70);c.rotate(-.3);fill(c,box(-12,-8,24,16,8),a);txt(c,'DISS',0,0,8,'#fff');c.restore();spark(c,22,70,9);spark(c,78,30,8)});

function shade1(hex,k){const n=parseInt(hex.slice(1),16);return'#'+[n>>16,n>>8&255,n&255].map(v=>Math.round(k<0?v*(1+k):v+(255-v)*k).toString(16).padStart(2,'0')).join('')}
return A})();

/* ───── картинки предметов рисуются один раз и запоминаются ───── */
const ART_PX=256,artCache=new Map();
function artSprite(type,col,alt,v,fr){
  const key=type+col+alt+v+'_'+fr;let cv=artCache.get(key);if(cv)return cv;
  if(artCache.size>160)artCache.delete(artCache.keys().next().value);   // бережём память телефона
  const o=ART[type];cv=document.createElement('canvas');cv.width=cv.height=ART_PX;const c=cv.getContext('2d');
  c.translate(ART_PX*.1,ART_PX*.1);c.scale(ART_PX*.008,ART_PX*.008);c.lineJoin='round';
  o.draw(c,col,alt,v,fr/o.frames);artCache.set(key,cv);return cv}

function drawArt(c,w,h,t){
  const b=FX.bg,o=ART[b.type],u=Math.min(w,h),n=Math.max(1,Math.round(18*b.amount));
  for(let i=0;i<n;i++){
    const r=k=>hsh(i*13+k),z=(i+.5)/n,S=u*(.055+.1*z*z+.02*r(1))*b.size*o.size,sp=b.speed,k=r(6),m=o.move(t*Math.max(.001,sp),i,k),W=w+S*2,H=h+S*2;
    let x,y;
    if(!o.dir){ // висят на месте и лишь гуляют: раскладываем по сетке, чтобы не слипались
      x=frac1(.13+i*.618034+t*sp*.004*(r(4)-.5))*w;y=frac1(.07+i*.414214)*h}
    else{y=frac1(r(2)+o.dir*t*sp*o.speed*(.018+.03*z))*H-S;x=frac1(.11+i*.618034+t*sp*.004*(r(4)-.5))*W-S}
    x+=(m.x||0)*S;y+=(m.y||0)*S;
    if(o.step){const q=u/(o.step*8);x=Math.round(x/q)*q;y=Math.round(y/q)*q}
    const al=(.6+.4*z)*(m.al==null?1:m.al);if(al<=0||m.sx===0)continue;
    const fr=o.frames>1?Math.floor(frac1(m.f||0)*o.frames):0,col=i%2?b.c2:b.c1,alt=i%2?b.c1:b.c2;
    const img=artSprite(b.type,col,alt,(i>>1)%4,fr),d=S*1.75;
    c.save();c.globalAlpha=Math.min(1,al);c.translate(x,y);c.rotate(m.r||0);c.scale(m.sx==null?1:m.sx,m.sy==null?1:m.sy);c.drawImage(img,-d/2,-d/2,d,d);c.restore()}
  c.globalAlpha=1}

/* добавляем в список эффектов перед «Без эффекта» */
for(const k in ART){BGTYPES.splice(-1,0,[k,ART[k].n]);BGCOL[k]=ART[k].c}
