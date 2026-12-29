/* LIQUIDMUSIC · живые детали фонов. Зависят только от времени, поэтому превью и MP4 совпадают. */
function liveBg(c,w,h,t){
  const m=galSel>=0&&gal[galSel]&&/bg\/(liquid|c\d)\.jpg$/.exec(gal[galSel].src);if(!m)return;
  const k=m[1],u=Math.min(w,h)/1000,T=Math.PI*2,S=Math.sin,R=i=>hsh(i+31);
  c.save();c.lineCap='round';
  const path=(y,a,f,ph)=>{c.beginPath();for(let i=0;i<=40;i++){const x=i/40*w,v=y*h+S(i/40*f+t*.35+ph)*a*u+S(i/11+t*.2)*a*.3*u;i?c.lineTo(x,v):c.moveTo(x,v)}};
  /* шёлковая лента: пучок тонких нитей */
  const silk=(y,col,n,ph)=>{for(let i=0;i<n;i++){path(y+i*.006,70,5,ph+i*.09);c.strokeStyle=col;c.globalAlpha=.12+.3*S(i/n*Math.PI);c.lineWidth=2*u;c.stroke()}};
  const glint=(n,col,y0=0,y1=1)=>{c.fillStyle=col;for(let i=0;i<n;i++){const a=Math.pow(Math.max(0,S(t*(.6+R(i)) +R(i+7)*T)),3),r=(5+16*R(i+3))*u*a,x=R(i+11)*w,y=(y0+(y1-y0)*R(i+19))*h;if(r<.5)continue;
    c.globalAlpha=a;c.beginPath();c.moveTo(x,y-r);for(const[p,q]of[[r,0],[0,r],[-r,0],[0,-r]])c.quadraticCurveTo(x,y,x+p,y+q);c.fill()}};
  const bokeh=(n,col,v)=>{for(let i=0;i<n;i++){const r=(10+45*R(i+2))*u,x=R(i)*w+S(t*.3+i)*30*u,y=frac1(R(i+5)-t*v*(.4+R(i+9)))*(h+2*r)-r,g=c.createRadialGradient(x,y,r*.6,x,y,r);
    g.addColorStop(0,col);g.addColorStop(1,col+'00');c.globalAlpha=.25+.2*S(t+i);c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)}};
  if(k=='liquid'){silk(.72,'#e0244a',22,0);silk(.2,'#8d6aa0',16,2);bokeh(18,'#b3122e',.012);glint(30,'#ffd6de')}
  else if(k=='c0'){silk(.78,'#d4146a',26,0);silk(.14,'#ffffff',18,3);glint(28,'#ffffff')}
  else if(k=='c1'){const s=w/10;for(let row=0;row<4;row++)for(let i=-1;i<11;i++){if((i+row)&1)continue;c.globalAlpha=.08+row*.05;c.fillStyle='#1c2f9a';c.fillRect(i*s+frac1(t*.06)*s*2,h-(4-row)*s*.5,s,s*.5)}bokeh(16,'#ffffff',.02);glint(24,'#ffffff')}
  else if(k=='c2'){glint(70,'#fff3c4');bokeh(14,'#ffd27a',.015)}
  else if(k=='c3'){for(let i=0;i<9;i++){const x=frac1(R(i)+t*(.04+.05*R(i+4)))*w*1.6-w*.3,y=(.55+.45*R(i+8))*h,g=c.createLinearGradient(x,y,x+260*u,y);g.addColorStop(0,'transparent');g.addColorStop(1,'#ff2a6d');c.strokeStyle=g;c.lineWidth=(2+4*R(i))*u;c.globalAlpha=.7;c.beginPath();c.moveTo(x,y);c.lineTo(x+260*u,y-30*u);c.stroke()}bokeh(20,'#e0245e',.02);glint(22,'#ffc2d4')}
  else if(k=='c4'){for(let i=0;i<170;i++){const x=R(i)*w,y=(.8+.22*R(i+1))*h,l=(30+70*R(i+2))*u,b=S(t*1.1+x/(90*u))*16*u;c.strokeStyle=i%3?'#4d5c30':'#8a8a55';c.globalAlpha=.8;c.lineWidth=2.4*u;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x,y-l*.6,x+b,y-l);c.stroke()}bokeh(14,'#ffd9a0',.012);glint(14,'#fff0c0',0,.4)}
  else if(k=='c5'){for(let i=0;i<14;i++){const y=(.53+i*.009)*h,x=w*.74+S(t*1.4+i)*18*u,l=(40+i*9+20*S(t+i*2))*u;c.strokeStyle='#ffe3a0';c.globalAlpha=.6;c.lineWidth=3*u;c.beginPath();c.moveTo(x-l,y);c.lineTo(x+l,y);c.stroke()}silk(.86,'#b8e23c',8,1);glint(26,'#ffffff',0,.5)}
  else if(k=='c6'){for(let i=0;i<9;i++){const x=(i+.5)/9*w+S(t*.4+i)*24*u,g=c.createLinearGradient(x-50*u,0,x+50*u,0);g.addColorStop(0,'transparent');g.addColorStop(.5,i%2?'#ff3b3b':'#200003');g.addColorStop(1,'transparent');c.globalAlpha=.22;c.fillStyle=g;c.fillRect(x-50*u,0,100*u,h)}glint(34,'#ffdf9a');bokeh(12,'#d9a344',.015)}
  else if(k=='c7'){silk(.3,'#b4302c',7,0);silk(.66,'#c8ad85',20,2);glint(20,'#ffffff')}
  else if(k=='c8'){for(let i=0;i<22;i++){const x=frac1(R(i)+t*.008*(.5+R(i+3)))*(w*1.4)-w*.2,y=(.55+.5*R(i+6))*h,r=(70+90*R(i+2))*u;for(let j=0;j<4;j++){const px=x+(j-1.5)*r*.5,py=y+S(t*.5+i+j)*9*u-(j%3?r*.25:0),g=c.createRadialGradient(px,py,0,px,py,r*.6);g.addColorStop(.3,'#ffe3e8');g.addColorStop(1,'#ffe3e800');c.globalAlpha=.5;c.fillStyle=g;c.fillRect(px-r,py-r,2*r,2*r)}}glint(26,'#ffffff')}
  else{c.strokeStyle='#eaffff';for(let i=0;i<16;i++){path(i/15,24,22,i*2.1);c.globalAlpha=.16+.1*S(t+i);c.lineWidth=(3+3*R(i))*u;c.stroke()}glint(45,'#ffffff')}
  c.restore()}
