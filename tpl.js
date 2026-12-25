/* LIQUIDMUSIC · шаблоны к релизу «ТАКОЕ ЧУВСТВО» (номера 4–10) */
const NEW=[ /* название, подпись, раскладка, классы, тонировка, заливка, эффект, цвета эффекта */
['Split layout V2','розовый постер',0,'light capsule','#ffd6e7',.3,'stars',['#ffffff','#ff5fa2']],
['Split layout V3','графит',0,'row4','#8a8f99',.12,'stars',['#ffffff','#cfd6e6']],
['Split layout V4','красный Hi-Res',0,'chipsup labels','#e0001b',.34,'minerals',['#b80f2a','#e8b84a']],
['Split layout V5','красный праздник',0,'row4','#f0001f',.36,'crystals',['#ff7ab0','#b58cff']],
['Centered artwork V2','фуксия',1,'cen novol','#d5248a',.28,'stars',['#ffffff','#ffb3dc']],
['Centered artwork V3','нежно-розовый',1,'cen light','#ffd3e8',.34,'stars',['#ffffff','#ffc2e0']],
['Centered artwork V4','новогодний',1,'cen','#ff4a0a',.36,'snow',['#ffffff','#ffe7a8']]];
NEW.forEach((d,n)=>{const i=4+n,cen=d[2]==1,L=(x,y,w)=>`<rect x="${x}" y="${y}" width="${w}" height="5" rx="2.5" fill="currentColor" opacity=".55"/>`;
  NAMES.push(d[0]);SUBS.push(d[1]);gal.push({src:`bg/t${i}.jpg`});
  const art=cen?`<rect x="34" y="14" width="32" height="32" rx="7" fill="${d[4]}"/>${L(14,54,44)}${L(14,64,28)}<circle cx="80" cy="60" r="6" fill="${d[4]}"/>${L(14,76,72)}`
    :`<rect x="14" y="18" width="34" height="34" rx="7" fill="${d[4]}"/>${L(54,22,32)}${L(54,32,22)}${[0,1,2,3,4,5,6].map(k=>`<rect x="${55+k*4.5}" y="${46-k%3*3}" width="2.5" height="${6+k%3*6}" fill="${d[4]}"/>`).join('')}${L(14,62,72)}`;
  $('#grid').insertAdjacentHTML('beforeend',`<div class="ap" style="--i:${i}"><div class="ico glass sh" data-lg="icon" onclick="openEd(${i})"><svg class="pv" viewBox="0 0 100 100">${art}<circle cx="50" cy="86" r="7" fill="currentColor"/>${L(24,83,12)}${L(64,83,12)}</svg></div><span>${d[0]}<small>${d[1]}</small></span></div>`)});
BUILTIN_BG=gal.length;drawGal();if(!$('#home').hidden)$$('#grid [data-lg]').forEach(mountLG);
const build1=build;build=function(){
  const d=NEW[tpl-4];WC='#fff';WU='rgba(255,255,255,.34)';
  if(d&&d[3].includes('light')){WC='#e0156b';WU='rgba(224,21,107,.3)'}
  build1();if(!d)return;
  pl.className=`pl t${d[2]==1?'c':0} sk ${d[3]}`+(pl.classList.contains('lite')?' lite':'')+(FX.ol.on?' ol':'');
  const ab=$('#pl .ab');
  if(d[3]=='row4')ab.insertAdjacentHTML('beforeend',`<b>${ic('download')}</b><b>${ic('send')}</b>`);
  if(d[3].includes('labels'))[['lyrics','Текст'],['airplay','AirPlay'],['queue','Очередь']].forEach(([k,t])=>{const p=P[k];$$('#pl .vl b').forEach(b=>{if(b.innerHTML==ic(k))b.insertAdjacentHTML('beforeend',`<span>${t}</span>`)})})};
const openEd1=openEd;openEd=function(t){
  openEd1(t);const d=NEW[t-4];if(!d)return;
  setG({tint:d[4],fill:d[5]});FX.bg.type=d[6];[FX.bg.c1,FX.bg.c2]=d[7];
  $('#bbl').value=0;$('#bdm').value=0;pickBg(t-1);upBg();$$('#edit input[type=range]').forEach(fillR);fxUI()};
