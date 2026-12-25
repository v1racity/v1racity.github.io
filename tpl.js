/* LIQUIDMUSIC · шаблоны 4–10: без пресетов, у каждого своя конструкция */
const bx=(x,y,w,h,r=2.5,o=.55)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="currentColor" opacity="${o}"/>`;
const eq=(x,y,n,s=4)=>Array.from({length:n},(_,i)=>{const h=4+(i*7%11);return bx(x+i*s,y-h/2,2,h,1,.7)}).join('');
const dots=(y,n,x,s,r=3)=>Array.from({length:n},(_,i)=>`<circle cx="${x+i*s}" cy="${y}" r="${r}" fill="currentColor" opacity=".7"/>`).join('');
/* рамки блоков в процентах плеера [x,y,ширина,высота]: по ним строятся и плеер, и иконка */
const LAY=[
 {cov:[6,16,38,38],inf:[48,16,46,20],wr:[48,37,46,7],ab:[48,46,46,8],wvw:[6,58,88,3],tm:[6,62,88,4],ct:[6,67,88,12],vl:[6,81,88,15]},
 {cov:[6,16,40,40],inf:[50,16,44,29],ab:[50,47,44,9],wr:[6,59,88,8],wvw:[6,69,88,3],tm:[6,73,88,4],ct:[6,78,88,11],vl:[6,91,88,6]},
 {cov:[6,15,35,35],inf:[45,16,49,21],wr:[45,39,49,9],ab:[6,53,88,11],wvw:[6,67,88,3],tm:[6,71,88,4],ct:[6,76,88,12],vl:[6,90,88,6]},
 {cov:[33,14,34,34],inf:[6,51,55,20],wr:[63,53,17,7],ab:[83,52,11,9],wvw:[6,73,88,3],tm:[6,77,88,4],ct:[6,81,88,11],vl:[6,93,88,5]},
 {cov:[36,13,28,28],inf:[6,43,65,19],ab:[73,44,21,9],wvw:[6,63,88,10],tm:[6,74,88,4],ct:[6,79,88,11],vl:[6,91,88,6]},
 {cov:[29,13,42,42],inf:[6,57,50,13],wr:[57,58,15,7],ab:[74,57,20,9],wvw:[6,72,88,3],tm:[6,75,88,3],ct:[6,83,88,10],vl:[6,94,88,5]}];
const NEW=['Split layout V2','Split layout V3','Split layout V4','Split layout V5','Centered artwork V2','Centered artwork V3','Centered artwork V4'];
/* иконка = уменьшенная копия плеера: те же рамки и то же число кнопок */
const C=(x,y,r,o=.75)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="currentColor" opacity="${o}"/>`;
const SH={cov:[4,15,44,44],inf:[51,15,45,21],ab:[51,37,45,8],wr:[51,46,44,13],wvw:[5,61,90,9],tm:[8,71,84,3],ct:[10,75,80,14],vl:[7,91,86,4]};
const icon=n=>{const L=n?LAY[n-1]:SH,m=v=>+(6+v*.88).toFixed(1);
  let s=C(m(8),m(7),3,.5)+C(m(92),m(7),3,.5)+bx(m(34),m(4),28,2.5,1,.5)+bx(m(38),m(9),22,2.5,1,.8);
  for(const [k,[X,Y,W,H]] of Object.entries(L)){const x=m(X),y=m(Y),w=W*.88,h=H*.88,cy=y+h/2;
    if(k=='cov')s+=bx(x,y,w,h,5);
    if(k=='inf'){let t=y+1;if(n==2){s+=bx(x,t,w*.5,4,2,.3);t+=6}s+=bx(x,t,w*.85,5)+bx(x,t+7,w*.55,3,1.5,.4);if(n!=2&&n!=6)s+=bx(x,t+12,n?w*.45:w*.6,4,2,.3)}
    if(k=='wr')s+=eq(x,cy,Math.floor(w/4));
    if(k=='ab'){const q=[3,4,2,3,1,2,2][n];for(let i=0;i<q;i++){const cx=n==2?(i?x+w-4:x+4):n==3?x+w/2+(i-1)*13:n>3?x+w-4-i*9:x+4+i*9;s+=C(cx,cy,n==3?4.5:3.2,.6)}if(!n)s+=bx(x+27,cy-3,w-27,6,3,.3)}
    if(k=='wvw')s+=(n&&n!=5)?bx(x,cy-.8,w,1.6,.8,.45)+C(x+2,cy,2.5,1):eq(x,cy,19);
    if(k=='tm')s+=bx(x,y,7,2,1,.4)+bx(x+w-7,y,7,2,1,.4);
    if(k=='ct')[0,1,2,3,4].forEach(i=>s+=C(x+4+i*(w-8)/4,cy,i==2?5.5:2.4,i==2?1:.7));
    if(k=='vl')s+=n==1?bx(x,y+1,18,3)+bx(x+20,y+9,42,1.5,.7)+C(x+w-3,y+2,2):n==2?bx(x,cy-1,13,3)+bx(x+w/2-7,cy-1,13,3)+bx(x+w-13,cy-1,13,3):n==4?bx(x,cy-1,20,3)+C(x+w-10,cy,2)+C(x+w-3,cy,2):C(x+2,cy,2)+bx(x+16,cy-.8,w-40,1.6,.8)+C(x+w-10,cy,2)+C(x+w-3,cy,2)}
  return s};
NEW.forEach((name,n)=>{const i=4+n;NAMES.push(name);
  $('#grid').insertAdjacentHTML('beforeend',`<div class="ap" style="--i:${i}"><div class="ico glass sh" data-lg="icon" onclick="openEd(${i})"><svg class="pv" viewBox="0 0 100 100"><rect x="6" y="6" width="88" height="88" rx="18" fill="currentColor" opacity=".1" stroke="currentColor" stroke-opacity=".4"/>${icon(n)}</svg></div><span>${name}</span></div>`)});
$$('#grid small').forEach(e=>e.remove());if(!$('#home').hidden)$$('#grid [data-lg]').forEach(mountLG);
function place2(L){const put=(q,[x,y,w,h])=>{const e=$('#pl '+q);e&&Object.assign(e.style,{position:'absolute',left:x+'cqw',top:y+'cqw',width:w+'cqw',height:h+'cqw',margin:0})};
  put('.hd',[5,3,90,9]);put('.top',[0,0,100,100]);const S={cov:'.cov',inf:'.inf',wr:'.wv.r',ab:'.ab',wvw:'.wvw',tm:'.tm',ct:'.ct',vl:'.vl'};
  for(const k in S)L[k]?put(S[k],L[k]):$('#pl '+S[k])?.style.setProperty('display','none')}
const build1=build;build=function(){
  LINE=tpl>4&&tpl!=9;build1();if(tpl<5)return;
  pl.classList.remove('t'+tpl);pl.classList.add('u','u'+tpl);place2(LAY[tpl-5]);
  const ab=$('#pl .ab'),b=(...a)=>ab.innerHTML=a.map(k=>`<b>${ic(k)}</b>`).join('');
  if(tpl==5)b('heart','plus','download','send');if(tpl==7)b('heart','plus','download');if(tpl==8)b('heart');if(tpl==9)b('send','heart');
  const v=$$('#pl .vl b');
  if(tpl==5||tpl==8||tpl==9)v[0].insertAdjacentHTML('beforeend','<span contenteditable data-k="dev"></span>');
  if(tpl==6)['Текст','AirPlay','Очередь'].forEach((t,i)=>v[[1,0,2][i]].insertAdjacentHTML('beforeend',`<span>${t}</span>`))};
