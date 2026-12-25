/* LIQUIDMUSIC · точный плеер SHAKE, вставки (9:16 и 16:9), кристаллы из клипа */
const SHI=[[77,73],[407,70],[53,192],[466,215],[239,696],[36,692],[444,692]].map(([x,y],i)=>{const im=new Image();im.src=`fx/sh${i}.png`;return{im,x:x/485,y:y/868}});
function drawShake(c,w,h,tms){const t=tms/1000,k=Math.min(w,h*.5625)/485;
  SHI.forEach((s,i)=>{if(!s.im.width)return;const z=k*485/1072;c.drawImage(s.im,s.x*w-s.im.width*z/2,s.y*h-s.im.height*z/2+Math.sin(t*1.3+i)*5*k,s.im.width*z,s.im.height*z)});
  c.fillStyle='#fff';for(let i=0;i<14;i++){const x=(i%2?.02+hsh(i)*.1:.88+hsh(i)*.1)*w,y=(.2+hsh(i+40)*.6)*h,r=(4+hsh(i+9)*9)*k*Math.abs(Math.sin(t*2+i*2));
    c.beginPath();c.moveTo(x,y-r);c.quadraticCurveTo(x,y,x+r,y);c.quadraticCurveTo(x,y,x,y+r);c.quadraticCurveTo(x,y,x-r,y);c.quadraticCurveTo(x,y,x,y-r);c.fill()}}
BGTYPES.splice(-1,0,['shake','Кристаллы и искры SHAKE']);
function drawInserts(c,w,h){
  const o=FX.ins;if(!o.on||fmt=='1/1')return;const wide=fmt=='16/9',u=wide?h/868:w/485;
  const txt=(s,x,y,size,col,max,align='center',sp=0)=>{if(!s)return;c.font=`800 ${size*u}px Montserrat,Arial,sans-serif`;if('letterSpacing'in c)c.letterSpacing=sp*u+'px';
    const m=c.measureText(s).width;if(m>max)c.font=`800 ${size*u*max/m}px Montserrat,Arial,sans-serif`;c.textAlign=align;c.textBaseline='middle';c.fillStyle=col;c.fillText(s,x,y);if('letterSpacing'in c)c.letterSpacing='0px'};
  c.save();
  if(o.island){const x=w/2-56*u,y=h*.045;c.fillStyle='#0b0709';c.beginPath();c.roundRect(x,y,112*u,32*u,16*u);c.fill();
    if(cvImg)c.drawImage(cvImg,x+6*u,y+5*u,22*u,22*u);c.fillStyle=o.color;for(let i=0;i<6;i++){const b=(4+Math.abs(Math.sin(swayT*7+i*1.7))*10)*u;c.fillRect(x+(76+i*5)*u,y+16*u-b/2,3*u,b)}}
  const lx=wide?w*.17:w/2,mw=wide?w*.28:w*.9;
  txt(o.title,lx,h*(wide?.45:.137),64,o.color,mw);txt(o.sub,lx,h*(wide?.54:.203),18,'#1a0a12',mw,'center',6);
  txt(o.left,wide?w*.83:w*.04,h*(wide?.47:.833),14,'#fff',wide?mw:w*.4,wide?'center':'left');
  txt(o.right,wide?w*.83:w*.96,h*(wide?.53:.833),14,'#fff',wide?mw:w*.5,wide?'center':'right');
  if(!wide)txt(o.big,w/2,h*.93,170,o.color,w*1.02);
  c.restore()}
function insUI(){
  const box=$('#insed'),o=FX.ins;box.innerHTML='';
  if(fmt=='1/1'){box.innerHTML='<p class="dim hint">Вставки доступны в форматах 9:16 и 16:9.</p>';return}
  fxCheck(box,o,'on','Показывать вставки');fxCheck(box,o,'island','Dynamic Island');
  [['title','Крупный заголовок'],['sub','Подзаголовок'],['left','Подпись слева'],['right','Подпись справа'],['big','Огромное слово снизу (9:16)']].forEach(([k,n])=>{
    const i=document.createElement('input');i.type='text';i.className='insi';i.placeholder=n;i.setAttribute('aria-label',n);i.value=o[k];i.oninput=()=>o[k]=i.value;box.append(i)});
  fxColor(box,o,'color','Цвет вставок')}
const setFmt0=setFmt;setFmt=function(){setFmt0();insUI()};
const fxUI1=fxUI;fxUI=function(){fxUI1();insUI()};
const build2=build;build=function(){build2();if(tpl!=4)return;
  pl.classList.add('shake');const ab=$('#pl .ab');ab.innerHTML=`<b class="hrt">${ic('heart')}</b><b>${ic('plus')}</b><b class="pill">Текст · Клип</b>`;
  $('#pl .al small').textContent='сейчас играет';
  $('#pl .top').insertAdjacentHTML('beforeend','<div class="covw"></div>');
  const v=$$('#pl .vl b');v[0].innerHTML=ic('airpods')+'<span contenteditable data-k="dev">AirPods Pro</span>';v[1].innerHTML=ic('send')};
const covw=()=>{const e=$('#pl .covw');if(e)e.textContent=$('#pl .t').textContent};
document.addEventListener('input',e=>{if(e.target.matches('#pl .t'))covw()});
const openEd2=openEd;openEd=function(t){openEd2(t);if(t!=4)return;
  Object.entries({album:'INSTASAMKA · SHAKE',title:'SHAKE',artist:'INSTASAMKA'}).forEach(([k,v])=>$(`#pl [data-k=${k}]`).textContent=v);covw();
  FX.chips.list=[['none','HI-RES'],['none','LOSSLESS']];FX.bg.type='shake';
  Object.assign(FX.ins,{on:true,island:true,title:'INSTASAMKA',sub:'SHAKE',left:'INSTASAMKA',right:'PROD. BY REALMONEYKEN',big:'SHAKE'});
  fmt='9/16';$('#psz').value=93;$('#psz').oninput();setFmt();fxUI()};
