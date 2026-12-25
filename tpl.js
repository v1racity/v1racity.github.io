/* LIQUIDMUSIC · шаблоны 4–10: без пресетов, у каждого своя конструкция */
const bx=(x,y,w,h,r=2.5,o=.55)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="currentColor" opacity="${o}"/>`;
const eq=(x,y,n,s=4)=>Array.from({length:n},(_,i)=>{const h=4+(i*7%11);return bx(x+i*s,y-h/2,2,h,1,.7)}).join('');
const dots=(y,n,x,s,r=3)=>Array.from({length:n},(_,i)=>`<circle cx="${x+i*s}" cy="${y}" r="${r}" fill="currentColor" opacity=".7"/>`).join('');
const NEW=[ /* название, рисунок иконки, тонкая полоса вместо волны */
['Split layout V2',bx(14,18,32,32,7)+bx(52,18,34,7)+bx(52,30,22,4)+bx(52,40,34,12,3,.25)+eq(55,46,8)+bx(14,56,72,12,5,.25)+eq(18,62,17)+dots(78,5,22,14,4),0],
['Split layout V3',bx(14,16,32,32,7)+bx(52,18,22,4,2,.3)+bx(52,26,34,6)+eq(53,40,9)+dots(49,4,55,9)+bx(14,58,72,2)+dots(68,3,36,14,4)+bx(22,77,56,2)+bx(14,84,22,5),1],
['Split layout V4',bx(52,15,14,6,3,.35)+bx(69,15,14,6,3,.35)+bx(14,16,32,32,7)+bx(52,26,34,9)+bx(52,39,22,4)+eq(16,57,18)+bx(14,66,72,2)+dots(75,3,36,14,4)+bx(14,83,14,4)+bx(43,83,14,4)+bx(72,83,14,4),1],
['Split layout V5',bx(34,13,32,4,2,.3)+bx(14,22,32,32,7)+bx(52,26,30,7)+eq(53,43,9)+dots(62,3,34,16,6)+bx(14,71,72,2)+dots(80,3,36,14,4)+bx(26,87,48,2),1],
['Centered artwork V2',bx(33,12,34,34,7)+bx(14,52,34,6)+bx(14,61,22,4)+eq(62,58,4)+dots(58,1,82,0,5)+bx(14,70,72,2)+dots(80,5,22,14,3.5)+bx(14,88,20,3),1],
['Centered artwork V3',bx(34,13,32,30,7)+bx(14,48,44,6)+dots(52,2,74,10,4)+bx(14,59,30,8,4,.3)+bx(56,59,30,8,4,.3)+eq(16,73,18)+dots(83,3,36,14,4)+bx(26,90,48,2),0],
['Centered artwork V4',bx(28,11,44,42,9)+bx(14,58,32,6)+eq(56,61,5)+dots(61,2,78,9,4)+bx(14,69,72,2)+bx(36,73,28,7,3.5,.3)+dots(84,3,36,14,4)+bx(26,91,48,2),1]];
NEW.forEach((d,n)=>{const i=4+n;NAMES.push(d[0]);
  $('#grid').insertAdjacentHTML('beforeend',`<div class="ap" style="--i:${i}"><div class="ico glass sh" data-lg="icon" onclick="openEd(${i})"><svg class="pv" viewBox="0 0 100 100"><rect x="6" y="6" width="88" height="88" rx="18" fill="currentColor" opacity=".1" stroke="currentColor" stroke-opacity=".4"/>${d[1]}</svg></div><span>${d[0]}</span></div>`)});
$$('#grid small').forEach(e=>e.remove());if(!$('#home').hidden)$$('#grid [data-lg]').forEach(mountLG);
const build1=build;build=function(){
  LINE=!!(NEW[tpl-4]||[])[2];build1();if(tpl<5)return;
  pl.classList.remove('t'+tpl);pl.classList.add('u','u'+tpl);
  const ab=$('#pl .ab'),b=(...a)=>ab.innerHTML=a.map(k=>`<b>${ic(k)}</b>`).join('');
  if(tpl==5)b('heart','plus','download','send');if(tpl==7)b('heart','plus','download');if(tpl==8)b('heart');if(tpl==9)b('send','heart');
  const v=$$('#pl .vl b');
  if(tpl==5||tpl==8||tpl==9)v[0].insertAdjacentHTML('beforeend','<span contenteditable data-k="dev"></span>');
  if(tpl==6)['Текст','AirPlay','Очередь'].forEach((t,i)=>v[[1,0,2][i]].insertAdjacentHTML('beforeend',`<span>${t}</span>`))};
