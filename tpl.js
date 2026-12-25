/* LIQUIDMUSIC · шаблоны 4–10: без пресетов, у каждого своя конструкция */
const bx=(x,y,w,h,r=2.5,o=.55)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="currentColor" opacity="${o}"/>`;
const eq=(x,y,n,s=4)=>Array.from({length:n},(_,i)=>{const h=4+(i*7%11);return bx(x+i*s,y-h/2,2,h,1,.7)}).join('');
const dots=(y,n,x,s,r=3)=>Array.from({length:n},(_,i)=>`<circle cx="${x+i*s}" cy="${y}" r="${r}" fill="currentColor" opacity=".7"/>`).join('');
/* рамки блоков в процентах плеера [x,y,ширина,высота]: по ним строятся и плеер, и иконка */
const LAY=[
 {cov:[6,16,37,37],inf:[48,17,46,20],wr:[48,38,46,7],ab:[48,47,46,8],wvw:[6,57,88,4],tm:[6,62,88,4],ct:[6,67,88,13],vl:[6,81,88,15]},
 {cov:[6,17,40,40],inf:[50,17,44,30],ab:[50,49,44,8],wr:[6,60,88,9],wvw:[6,70,88,4],tm:[6,74,88,4],ct:[6,78,88,11],vl:[6,90,88,6]},
 {cov:[6,15,34,34],inf:[44,17,50,20],wr:[44,38,50,10],ab:[6,52,88,12],wvw:[6,66,88,4],tm:[6,71,88,4],ct:[6,76,88,12],vl:[6,89,88,6]},
 {cov:[33,14,34,34],inf:[6,51,54,18],wr:[61,52,18,7],ab:[82,51,12,9],wvw:[6,69,88,4],tm:[6,74,88,4],ct:[6,78,88,12],vl:[6,91,88,6]},
 {cov:[36,13,28,28],inf:[6,43,66,21],ab:[73,44,21,9],wvw:[6,63,88,11],tm:[6,74,88,4],ct:[6,78,88,12],vl:[6,90,88,6]},
 {cov:[27,13,46,46],inf:[6,61,52,9],wr:[55,61,17,7],ab:[74,60,20,9],wvw:[6,71,88,4],tm:[6,75,88,3],ct:[6,84,88,10],vl:[6,94,88,5]}];
const NEW=['Split layout V2','Split layout V3','Split layout V4','Split layout V5','Centered artwork V2','Centered artwork V3','Centered artwork V4'];
const icon=n=>{if(!n)return bx(14,18,32,32,7)+bx(52,18,34,7)+bx(52,30,22,4)+bx(52,40,34,12,3,.25)+eq(55,46,8)+bx(14,56,72,12,5,.25)+eq(18,62,17)+dots(78,5,22,14,4);
  const L=LAY[n-1],m=v=>6+v*.88,line=n!=5;
  return Object.entries(L).map(([k,[x,y,w,h]])=>{x=m(x);y=m(y);w*=.88;h*=.88;const cy=y+h/2;
    if(k=='cov')return bx(x,y,w,h,6);
    if(k=='inf')return bx(x,y+(n==2?7:1),w*.8,5)+bx(x,y+(n==2?14:8),w*.5,3,1.5,.35)+(n==2?bx(x,y,w*.35,4,2,.3)+bx(x+w*.4,y,w*.35,4,2,.3):n==5?bx(x,y+13,26,5,2.5,.3)+bx(x+34,y+13,26,5,2.5,.3):n==6?bx(38,72,24,4,2,.35):'');
    if(k=='wr')return eq(x,cy,Math.floor(w/4));
    if(k=='ab')return n==3?dots(cy,3,35,15,4.5):Array.from({length:[0,4,4,3,1,2,2][n]},(_,i)=>`<circle cx="${x+4+i*8}" cy="${cy}" r="3" fill="currentColor" opacity=".7"/>`).join('');
    if(k=='wvw')return line?bx(x,cy-1,w,2,1):eq(x,cy,19);
    if(k=='ct')return dots(cy,3,38,12,3.5);
    if(k=='vl')return n==1?bx(x,y,w,1.5,1)+bx(x,y+6,22,5):n==2?bx(x,y,14,3)+bx(43,y,14,3)+bx(72,y,14,3):n==4?bx(x,y,22,3):bx(26,cy-1,48,1.5,1);
    return ''}).join('')};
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
