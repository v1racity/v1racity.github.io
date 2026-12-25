/* LIQUIDMUSIC · точный плеер SHAKE, вставки (9:16 и 16:9), кристаллы из клипа */
function drawInserts(c,w,h){
  const o=FX.ins;if(!o.on||fmt=='1/1')return;const wide=fmt=='16/9',u=wide?h/868:w/485;
  const txt=(s,x,y,size,col,max,align='center',sp=0)=>{if(!s)return;c.font=`800 ${size*u}px Montserrat,Arial,sans-serif`;if('letterSpacing'in c)c.letterSpacing=sp*u+'px';
    const m=c.measureText(s).width;if(m>max)c.font=`800 ${size*u*max/m}px Montserrat,Arial,sans-serif`;c.textAlign=align;c.textBaseline='middle';c.fillStyle=col;c.fillText(s,x,y);if('letterSpacing'in c)c.letterSpacing='0px'};
  c.save();
  if(o.island){const x=w/2-56*u,y=h*.045;c.fillStyle='#0b0709';c.beginPath();c.roundRect(x,y,112*u,32*u,16*u);c.fill();
    if(cvImg)c.drawImage(cvImg,x+6*u,y+5*u,22*u,22*u);c.fillStyle=o.color;for(let i=0;i<6;i++){const b=(4+Math.abs(Math.sin(swayT*7+i*1.7))*10)*u;c.fillRect(x+(76+i*5)*u,y+16*u-b/2,3*u,b)}}
  const lx=wide?w*.17:w/2,mw=wide?w*.28:w*.9;
  txt(o.title,lx,h*(wide?.45:.137),64,o.color,mw);c.shadowColor='rgba(0,0,0,.45)';c.shadowBlur=6;txt(o.sub,lx,h*(wide?.54:.203),18,o.subc,mw,'center',6);c.shadowColor='transparent';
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
  fxColor(box,o,'color','Цвет вставок');fxColor(box,o,'subc','Цвет подзаголовка')}
const setFmt0=setFmt;setFmt=function(){setFmt0();insUI()};
const fxUI1=fxUI;fxUI=function(){fxUI1();insUI()};
const build2=build;build=function(){build2();if(tpl!=4)return;
  pl.classList.add('shake');const ab=$('#pl .ab');ab.innerHTML=`<b class="hrt">${ic('heart')}</b><b>${ic('plus')}</b><b class="pill" contenteditable data-k="pill"></b>`;
  $('#pl .al small').textContent='сейчас играет';
  const v=$$('#pl .vl b');v[0].innerHTML=ic('airpods')+'<span contenteditable data-k="dev"></span>';v[1].innerHTML=ic('send')};
