const T=THREE,$=id=>document.getElementById(id),pi=Math.PI
const r=new T.WebGLRenderer({canvas:$('screen'),antialias:true}),s=new T.Scene(),cam=new T.PerspectiveCamera(48,1,.08,110)
s.background=new T.Color(0xbde9ff);s.fog=new T.Fog(0xc8f3ff,17,68)
s.add(new T.HemisphereLight(0xfffaff,0xadc4eb,1.74))
function light(x,y,z,c,i){let l=new T.DirectionalLight(c,i);l.position.set(x,y,z);s.add(l)}
light(-5,9,5,0xffedcd,2.1);light(4,4,-6,0xc0faff,2.4)
const W=0xfffcf7,N=0x10254a,G=0x00964c,Y=0xffbf02,R=0xff413c,A=0x19bdee
function group(p,x=0,y=0,z=0){let a=new T.Group;p.add(a);a.position.set(x,y,z);return a}
let mats={}
function mesh(p,g,c,x,y,z){let a=new T.Mesh(g,c.isMaterial?c:(mats[c]??=new T.MeshPhongMaterial({color:c,shininess:58,specular:0x333333})));a.position.set(x,y,z);p.add(a);return a}
let ballG=new T.SphereGeometry(1,28,18),boxG=new T.BoxGeometry()
function ball(p,c,x,y,z,w,h=w,d=w){let a=mesh(p,ballG,c,x,y,z);a.scale.set(w,h,d);return a}
function box(p,c,x,y,z,w,h,d,f=0){
if(!f){let a=mesh(p,boxG,c,x,y,z);a.scale.set(w,h,d);return a}
let g=new T.BoxGeometry(w,h,d,10,10,10),v=g.attributes.position,q=new T.Vector3(),m=new T.Vector3(w/2-f,h/2-f,d/2-f)
for(let i=0;i<v.count;i++){q.fromBufferAttribute(v,i);let t=q.clone().clamp(m.clone().negate(),m);q.sub(t).setLength(f).add(t);v.setXYZ(i,q.x,q.y,q.z)}
g.computeVertexNormals();return mesh(p,g,c,x,y,z)}
function cyl(p,c,x,y,z,a,b,h){return mesh(p,new T.CylinderGeometry(a,b,h,36),c,x,y,z)}
function ring(p,c,x,y,z,a,b){let o=mesh(p,new T.TorusGeometry(a,b,12,48),c,x,y,z);o.rotation.x=pi/2;return o}
function line(p,c,b,...pts){return mesh(p,new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(v=>new T.Vector3(...v))),20,b,8),c,0,0,0)}
const baked=new T.MeshPhongMaterial({vertexColors:true,shininess:45,specular:0x292929})
function bake(p){let pos=[],norm=[],col=[],idx=[];for(let a of [...p.children]){
a.updateMatrix();let g=a.geometry.clone().applyMatrix4(a.matrix),n=pos.length/3
for(let i of g.index?.array??Array.from({length:g.attributes.position.count},(_,i)=>i))idx.push(i+n)
pos.push(...g.attributes.position.array);norm.push(...g.attributes.normal.array);for(let i=0;i<g.attributes.position.count;i++)col.push(...a.material.color.toArray());p.remove(a)}
let g=new T.BufferGeometry();for(let [k,d] of Object.entries({position:pos,normal:norm,color:col}))g.setAttribute(k,new T.Float32BufferAttribute(d,3));g.setIndex(idx);mesh(p,g,baked,0,0,0)}
function texture(draw){let c=document.createElement('canvas');c.width=c.height=256;draw(c.getContext('2d'));let t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t}
let shade=texture(c=>{let g=c.createRadialGradient(128,128,0,128,128,128);g.addColorStop(0,'#082756bb');g.addColorStop(1,'#08275600');c.fillStyle=g;c.fillRect(0,0,256,256)})
const flat=new T.PlaneGeometry(),sm=new T.MeshBasicMaterial({map:shade,transparent:true,depthWrite:false});function shadow(p,w,d){let a=mesh(p,flat,sm,0,.015,0);a.scale.set(w,d,1);a.rotation.x=-pi/2;return a}
const player=group(s),body=group(player),legs=[],dark=0x281816
box(body,W,0,1.91,-.44,1.64,1.36,.74,.15)
box(body,W,0,2.59,-.44,1.76,.17,.85,.08)
let bowl=mesh(body,new T.LatheGeometry([[0,.64],[.32,.68],[.57,.79],[.73,.95],[.81,1.14],[.84,1.35],[.82,1.55],[.79,1.65],[.67,1.65],[.63,1.52],[.55,1.36],[.36,1.24],[0,1.2]].map(a=>new T.Vector2(...a)),56),W,0,0,.21);bowl.scale.z=1.19
ball(body,0x4bccea,0,1.42,.22,.59,.028,.68)
ring(body,W,0,1.65,.21,.75,.115).scale.y=1.19
for(let j of [-1,1]){
ball(body,W,j*.35,2.04,-.045,.35,.404,.17)
ball(body,0x603824,j*.305,2.04,.102,.19,.235,.073)
ball(body,0x170f19,j*.305,2.04,.123,.16,.201,.07)
ball(body,W,j*.305-.055,2.14,.187,.055)
line(body,dark,.061,[j*.07,2.23,.155],[j*.42,2.435,.11],[j*.68,2.37,.043])
ball(body,dark,j*.07,2.23,.155,.061)
let l=group(player,j*.49,.94,0);legs.push(l)
cyl(l,W,0,-.24,0,.146,.155,.59)
box(l,W,0,-.825,.14,.81,.21,1.36,.1)
box(l,0x008143,0,-.64,.14,.79,.27,1.34,.13)
box(l,G,0,-.51,-.08,.77,.39,.86,.16)
ball(l,G,0,-.59,.32,.393,.158,.48)
ring(l,0x006a36,0,-.335,-.08,.269,.054)
for(let k=0;k<4;k++)box(l,0x23ce62,0,-.335-.04*k,.17+.085*k,.42,.045,.066,.02)
for(let side of [-1,1]){
let sh=new T.Shape();sh.moveTo(-.49,.12);sh.lineTo(.18,-.004);sh.quadraticCurveTo(.34,-.03,.31,.14);sh.quadraticCurveTo(.49,-.19,.15,-.115);sh.lineTo(-.49,.12)
let logo=mesh(l,new T.ExtrudeGeometry(sh,{depth:.012,bevelEnabled:false}),W,side*.389,-.5,0);logo.rotation.y=-pi/2
}
for(let k=-2;k<=2;k++)ball(l,0x00512e,k*.073,-.47,.585-.014*k*k,.017)
bake(l)
}
ball(body,0x899aa9,-.828,2.3,-.4,.09);box(body,0xbcc9da,-.9,2.3,-.29,.106,.1,.325,.045)
box(body,G,0,1.97,-.82,.81,.81,.055,.025).rotation.z=pi/4
for(let j of [-1,1])box(body,W,.06*j,1.97+j*.14,-.86,.17,.39,.04).rotation.z=-.49
box(body,W,0,1.97,-.86,.35,.09,.04)
bake(body)
let footShade=shadow(s,3.8,2.7),bubbleMat=new T.ShaderMaterial({transparent:true,depthWrite:false,vertexShader:'varying vec3 v;void main(){v=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 v;void main(){vec3 n=normalize(v);float a=pow(1.-abs(n.z),2.);float b=smoothstep(.97,.99,dot(n,normalize(vec3(-.4,.6,.7))));gl_FragColor=vec4(mix(vec3(.29,.83,1.),vec3(1.),b+a*.7),.09+.85*a+b);}'})
footShade.material=sm.clone();let shield=ball(player,bubbleMat,0,1.29,0,1.74)
function tiles(color,numX,numY){let t=texture(c=>{c.fillStyle='#9dadbf';c.fillRect(0,0,256,256);let g=c.createLinearGradient(0,0,145,250);g.addColorStop(0,'#ffffff');g.addColorStop(.045,'#f9ffff');g.addColorStop(.96,'#e0ecfa');g.addColorStop(1,'#c7dcea');c.fillStyle=g;c.beginPath();c.roundRect(2,2,252,252,7);c.fill()});t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(numX,numY);return new T.MeshPhongMaterial({map:t,color,shininess:30})}
let floor=tiles(0x71d7f0,9,40),wall=tiles(0xffad81,40,7),world=group(s)
box(world,floor,0,-.11,-25,19.8,.22,88)
for(let j of [-1,1]){
box(world,wall,j*8,6,-25,.25,15,88)
box(world,W,j*4.05,.12,-25,1.42,.25,88)
box(world,0x138fa8,j*3.39,.025,-25,.15,.06,88)
box(world,0xffd12a,j*7.7,3.8,-25,.35,.19,88)
for(let k=0;k<8;k++){
let z=14-11*k,p=group(world,j*5.7,0,z)
box(p,j===1?0x0fbf9c:0xff708b,0,1.47,0,1.65,2.93,1.8,.39)
cyl(p,N,0,3.04,0,.49,.49,.36);cyl(p,W,0,3.4,0,.17,.17,.49)
box(p,N,-j*.29,3.68,0,1.17,.23,.36,.1)
box(p,W,0,1.5,0,1.68,1.26,1.86,.24)
ball(p,0xffc42c,-j*.83,1.49,0,.07,.45,.45)
for(let h=0;h<3;h++)box(p,[0xffd84a,0xff7878,W][h],0,.22+.44*h,-4.6,2.1,.44,3,.21)
box(p,0xc0e7f2,j*1.67,1,-7,.42,7,.42,.18)
box(p,W,j*1.67,2.3,-7,.54,.35,.54,.1)
bake(p)
}}
function duck(p){
ball(p,Y,0,.38,0,.69,.43,.48);ball(p,Y,.34,.88,0,.414)
ball(p,0xff6611,.73,.81,0,.25,.09,.19)
for(let j of [-1,1]){ball(p,N,.48,.96,j*.35,.063);ball(p,0xff9b09,-.09,.45,j*.38,.392,.214,.14)}
ball(p,Y,-.55,.56,0,.24,.14,.16).rotation.z=-.66}
let models={}
for(let k of ['duck','roll','soap','block','power']){
let p=new T.Group
if(k==='duck')duck(p)
if(k==='roll'){
cyl(p,0xffb000,0,0,0,.36,.36,.52);ring(p,0xffea65,0,.25,0,.295,.063);cyl(p,0x9b4917,0,.266,0,.143,.143,.01)
box(p,0xffd229,.33,-.141,.135,.062,.64,.45,.03).rotation.z=.15
}
if(k==='soap'){box(p,R,0,.32,0,1.86,.64,1,.26);box(p,0xff9886,0,.55,0,1.45,.22,.69,.108)
for(let j of [-1,1])box(p,W,j*.136,.32,.502,.38,.085,.017).rotation.z=-j*.59}
if(k==='block'){
cyl(p,0xe74142,0,.38,0,.31,.89,.73);cyl(p,0xbc233b,0,.12,0,.888,.888,.23);cyl(p,0x91452d,0,1.54,0,.16,.16,2.1);ball(p,0xffc05c,0,2.57,0,.18)
box(p,N,0,1.35,0,1.35,1.35,.2,.09).rotation.z=.785
for(let j of [-1,1])box(p,R,0,1.35,.113,.21,1.28,.04).rotation.z=j*.785}
if(k==='power'){ball(p,A,0,0,0,.51);for(let j of [-1,1])box(p,W,0,0,.51,.15,.59,.04).rotation.z=j*pi/2}
bake(p);if(k==='power')ball(p,bubbleMat,0,0,0,.72)
models[k]=p}
let decor=group(s)
for(let [x,z,a] of [[-1.6,-1,.86],[3,-1,1.32],[-3,-4,.64]]){
let p=models.duck.clone();decor.add(p);p.scale.setScalar(a);p.position.set(x,0,z);shadow(p,2,1.4)}
for(let i=0;i<32;i++)ball(decor,bubbleMat,Math.random()*12-6,Math.random()*5,-Math.random()*7,Math.random()*.32+.06)
let state='menu',time=0,dist,vel,lane,h,vy,hp,coins,inv,guard,objects=[],particles=[],next,step,notice=0,record=0,snd=true,ac,buffer,prev
try{record=+localStorage.turboWC||0}catch{}
function beep(f,end,d=.12){if(!snd||!ac)return;let o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;o.connect(g);g.connect(ac.destination);o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(end,t+d);g.gain.setValueAtTime(.085,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.start();o.stop(t+d)}
function audioOn(){if(window.AudioContext){ac??=new AudioContext();ac.resume()}}
function resize(){let w=innerWidth,h=innerHeight;cam.aspect=w/h;cam.updateProjectionMatrix();r.setPixelRatio(Math.min(navigator.maxTouchPoints?1.25:1.6,devicePixelRatio,Math.sqrt(2400000/(w*h))));r.setSize(w,h);$('pad').hidden=state!=='run'||(!navigator.maxTouchPoints&&w>800)}
if(navigator.maxTouchPoints) keys.textContent='← → Полосы　↑ Прыжок　↓ Подкат';onresize=resize
function show(mode){
state=mode;presentOffer(mode);let menu=mode==='menu',run=mode==='run'
$('menu').hidden=$('keys').hidden=!menu;decor.visible=menu;
$('hud').hidden=menu;$('pause').hidden=!run;$('modal').hidden=menu||run
best();syncSong()
$('note').hidden=!run;resize()
if(!run&&!menu){
$('title').textContent=mode==='pause'?'Пауза':mode==='win'?'Финиш!':'Крушение!'
$('result').innerHTML=Math.floor(dist)+' м　•　'+coins+' мон.　•　'+score()+' очк.<br>Рекорд '+Math.max(record,score())+' очк.'
$('again').textContent=mode==='pause'?'Продолжить':'Ещё раз'}
}
function score(){return Math.floor(dist)+coins*10}
function clear(){for(let o of objects)s.remove(o.p);for(let a of particles)s.remove(a);objects=[];particles=[];player.position.set(0,0,0);dist=h=vy=lane=coins=inv=step=buffer=notice=0;flight=magnet=elapsed=double=0;clouds.forEach(a=>a.visible=false);changeZone(0);guard=false;hp=1;slide=crouch=ride=alt=0;lastGate=-100;next=18;prev=0;$('note').textContent='';world.position.z=0}
function say(t){$('note').textContent=t;notice=1.35}
function spawn(k,l,d,y=0){let p=group(s,l*2.2,0,-d+dist),a=models[k].clone();p.add(a);a.position.y=y;shadow(p,k==='coin'?1.1:2.55,k==='coin'?1:1.75);objects.push({p,a,k,y,d,l})}
const zones=[world], names=['Ванная','Пальмовый пляж','Неон-сити','Кратер','Открытый космос'], skies=[0xbde9ff,0x70daff,0x201247,0xff784d,0x09092a]
let zone=-1,flight=0,magnet=0,double=0,elapsed=0,gas=0,puff=0,bank=0,owned=[],shop=false
const music=new Audio();music.preload='none'
music.loop=true;music.volume=.42
function syncSong(){if(state==='run'&&snd){if(!music.getAttribute('src'))music.src='./music.mp3';music.play().catch(()=>{})}else music.pause()}
let slide=0,crouch=0,ride=0,alt=0,tab=0,preview=0,picked=[0,0],unlocked=[0,6],lastGate=-100
const catalog=[['Оригинал','Саныч','Фараон','Кот-ниндзя','Адмирал','Марсианин'],['Daewoo Nexia','ВАЗ-2107','УАЗ Буханка','Toyota Supra','DeLorean DMC-12','Лада Нива']]
const prices=[[0,25,100,150,210,280],[0,50,125,180,250,320]]
try{
let d=JSON.parse(localStorage.turboSave3)
if(d){({bank,unlocked,picked}=d)}
else {let old=JSON.parse(localStorage.turboSave2);if(old)bank=old.bank+old.owned.reduce((a,i)=>a+[30,65,90,120,240][i],0)}
}catch{}
function save(){try{localStorage.turboSave3=JSON.stringify({bank,unlocked,picked});localStorage.turboWC=record}catch{}}
function drawShop(){
$('wallet').textContent='◉ '+bank
$('wares').replaceChildren()
for(let t=0;t<2;t++)$('cat'+t).className=t===tab?'active':''
catalog[tab].forEach((name,i)=>{
let b=document.createElement('button');b.textContent=name;b.className=(preview===i?'active':'')+(picked[tab]===i?' chosen':'')
b.onclick=()=>{preview=i;drawShop()}
$('wares').append(b)})
let has=unlocked.includes(tab*6+preview),price=prices[tab][preview],btn=$('buy')
btn.disabled=picked[tab]===preview||(!has&&bank<price)
btn.textContent=picked[tab]===preview?'✓ Выбрано':has?'Выбрать':(price>bank?'Нужно ':'Купить за ')+price+' ◉'
dress(tab?picked[0]:preview)
}
$('buy').onclick=()=>{
let id=tab*6+preview,price=prices[tab][preview]
if(!unlocked.includes(id)){if(bank<price)return;bank-=price;unlocked.push(id)}
picked[tab]=preview;save();drawShop();best();beep(540,1150)}
for(let t=0;t<2;t++)$('cat'+t).onclick=()=>{tab=t;preview=picked[t];drawShop()}
function best(){$('best').textContent='◉ '+bank+' в банке'+(record?'   •   Рекорд '+record:'')}
function toggleShop(){
shop=!shop;$('shop').hidden=!shop;$('menu').hidden=$('keys').hidden=$('top').hidden=shop
if(shop){audioOn();preview=picked[tab];drawShop()}else dress(picked[0])}
$('store').onclick=$('close').onclick=toggleShop

function fart(){
if(!ac||!snd)return
let n=ac.createBuffer(1,Math.floor(ac.sampleRate*.48),ac.sampleRate),v=n.getChannelData(0),phase=0,q=0
for(let i=0;i<v.length;i++){
let t=i/ac.sampleRate,f=102-137*t+14*Math.sin(91*t)+Math.random()*8;phase+=f/ac.sampleRate
q=.74*q+.26*(Math.random()-.5)
v[i]=(.29*Math.tanh(5*Math.sin(phase*6.28))+.5*q)*(.64+.36*Math.sin(134*t))*Math.min(1,t*120)*(1-t/.48)}
let a=ac.createBufferSource(),filter=ac.createBiquadFilter();filter.frequency.value=490;filter.Q.value=3;a.buffer=n;a.connect(filter);filter.connect(ac.destination);a.start()
}
for(let n=1;n<5;n++){
let g=group(s);zones.push(g)
if(n<4){
let c=[0,0xffe6ae,0x595399,0x805267][n],edge=[0,W,0x17edff,0xffab16][n]
box(g,tiles(c,3,40),0,-.12,-26,6.6,.24,88)
box(g,[0,0x14bcd8,0x1e124c,0xfa4211][n],0,-.51,-26,95,.5,90)
for(let j of [-1,1]){
box(g,edge,j*3.35,0,-26,.15,.22,88)
for(let i=0;i<8;i++){
let p=group(g,j*5,0,14-i*11)
if(n===1){
cyl(p,0xb36231,0,1.9,0,.17,.35,4.4).rotation.z=j*.094
for(let l=0;l<7;l++){let t=l*6.28/7;let a=ball(p,l%2?0x11ac57:0x84cd31,Math.sin(t)-.38*j,4.14,Math.cos(t),.48,.21,1.47);a.rotation.order='YXZ';a.rotation.y=t;a.rotation.x=.25}
cyl(p,W,0,1,-5,.06,.06,2.6);cyl(p,j>0?R:Y,0,2.2,-5,.1,1.55,.65)
ring(p,0xff6d55,0,.13,-2,.68,.21)
}else if(n===2){
for(let l=0;l<3;l++){let height=5+l*3+(j+1)*1.3,x=j*(l%2?3:1),z=-l*3.6
box(p,0x262050,x,height/2,z,3,height,3.35)
for(let y=1;y<height;y+=1.3)box(p,l===1?0xff31aa:0x44eaff,x,y,z,3.06,.31,3.41)}
box(p,0xff37ad,0,4,0,.13,8,.13)
}else{
for(let l=0;l<6;l++){
let h=1+l%3*1.65;let a=mesh(p,new T.DodecahedronGeometry(1),0x462c46,j*1.2,.3,-l*1.8);a.scale.set(2,h,1.45)}
cyl(p,0xff9812,0,1,0,.09,.75,2.5);ball(p,Y,0,2.8,0,.21)
}
bake(p)
}}
}else{
let arr=[];for(let i=0;i<1800;i++)arr.push(Math.random()*80-40,Math.random()*45-20,Math.random()*90-77)
let geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(arr,3));g.add(new T.Points(geo,new T.PointsMaterial({color:W,size:.105,fog:false})))
for(let j of [-1,1])for(let i=0;i<5;i++){
let p=group(g,j*(8+i%2*4),i%2?5:-3,10-i*16)
ball(p,[0xfe965d,0x8c66ff,0x3aaaff][i%3],0,0,0,2.6);ring(p,0xffd98b,0,0,0,3.6,.21).rotation.z=.34;bake(p)}
for(let j of [-1,1])box(g,0x19a6ff,j*3.42,-.33,-30,.065,.065,96)
}}
function changeZone(i){zone=i}
let pack=group(player,0,1.84,-.99)
function rocket(p){
for(let j of [-1,1]){
let x=j*.48
cyl(p,0x35d45b,x,0,0,.24,.24,1);ball(p,0xa5ff32,x,.5,0,.24)
cyl(p,N,x,-.56,0,.17,.28,.23);cyl(p,Y,x,-.18,0,.253,.253,.14)}
box(p,N,0,0,0,.34,.64,.34);bake(p)
}
rocket(pack)
let clouds=Array.from({length:38},(_,i)=>{let a=ball(s,new T.MeshBasicMaterial({color:[0xb6fc28,0x39df30,0x82ff22][i%3],transparent:true,depthWrite:false}),0,0,0,.2);a.visible=false;return a})
function exhaust(dt){
if((gas-=dt)<0){gas=.047
for(let j of [-1,1]){let a=clouds[puff++%38];a.visible=true;a.age=0;a.position.set(player.position.x+j*.48,h+1.38,1.28);a.dx=(Math.random()-.5)*2}}
for(let a of clouds)if(a.visible){a.age+=dt;a.position.z+=dt*6;a.position.y-=dt*4;a.position.x+=dt*a.dx;a.scale.setScalar(.15+a.age*.67);a.material.opacity=Math.max(0,.82-a.age);if(a.age>.82)a.visible=false}
}
for(let k of ['jet','mag','x2','crab','cone','wall','rock','coin']){
let p=models[k]=new T.Group
if(k==='jet'){rocket(p);ball(p,bubbleMat,0,0,0,.95);continue}
if(k==='coin'){
for(let [c,rad,len] of [[0xff9a00,.4,.14],[0xffde30,.345,.16]])cyl(p,c,0,0,0,rad,rad,len).rotation.x=pi/2
box(p,0xff9600,0,0,0,.15,.41,.19).rotation.z=-.22
}
if(k==='mag'){line(p,R,.16,[-.39,.45,0],[-.37,-.24,0],[0,-.45,0],[.37,-.24,0],[.39,.45,0]);for(let j of [-1,1])cyl(p,W,j*.39,.41,0,.17,.17,.21)}
if(k==='x2'){for(let j of [-1,1]){ball(p,Y,j*.23,j*.18,0,.37,.37,.13);ring(p,0xff8533,j*.23,j*.18,.12,.27,.045).rotation.x=0}}
if(k==='crab'){ball(p,R,0,.48,0,.65,.36,.4);for(let j of [-1,1]){
ball(p,W,.24*j,.84,0,.19);ball(p,N,.24*j,.86,.145,.09)
ball(p,0xff4b15,.75*j,.68,0,.23,.3,.2)
for(let i=0;i<3;i++)box(p,R,j*(.36+i*.17),.22,0,.11,.5,.13).rotation.z=j*.55}}
if(k==='cone'){box(p,N,0,.1,0,1.45,.2,1.45);cyl(p,0xff5616,0,.68,0,.09,.66,1.15);cyl(p,W,0,.72,0,.3,.47,.29)}
if(k==='wall'){box(p,N,0,1.53,0,1.76,3,.6,.16);for(let i=0;i<5;i++)box(p,0xff165a,0,.53+i*.5,.31,1.42,.19,.05).rotation.z=.26}
if(k==='rock'){let a=mesh(p,new T.IcosahedronGeometry(.92,1),0x582936,0,.79,0);a.scale.y=1.1;ring(p,0xff5d00,0,.8,0,.9,.085).rotation.z=-.5}
bake(p)
if(['mag','x2'].includes(k))ball(p,bubbleMat,0,0,0,.79)
}
const smooth=(a,b,x)=>T.MathUtils.smoothstep(x,a,b)
r.localClippingEnabled=true
const limits=zones.slice(0,4).map(g=>{
let planes=[new T.Plane(new T.Vector3(0,0,1)),new T.Plane(new T.Vector3(0,0,-1))],cache=new Map()
g.traverse(o=>{if(!o.material)return
if(!cache.has(o.material)){let m=o.material.clone();m.clippingPlanes=planes;cache.set(o.material,m)}
o.material=cache.get(o.material)})
return planes})
const colors=skies.map(c=>new T.Color(c)),arch=group(s)
for(let j of [-1,1]){
box(arch,N,j*3.65,2.7,0,.54,5.4,.85)
box(arch,0x33fdfa,j*3.65,2.7,.45,.24,5.4,.05)
}
box(arch,N,0,5.4,0,7.85,.54,.85);box(arch,Y,0,5.4,.45,7.85,.24,.05);bake(arch)
function scenery(){
let section=Math.floor(dist/240),offset=dist%240
for(let i=0;i<4;i++){
let rel=(i-section%4+4)%4;if(rel===3)rel=-1
let edge=offset-rel*240,g=zones[i]
g.visible=section+rel>=0&&edge>-65&&edge<254&&alt<.999
g.position.set(0,-75*alt,dist%11)
limits[i][0].constant=240-edge;limits[i][1].constant=section+rel===0?100:edge
}
arch.position.set(0,-75*alt,offset<12?offset:offset-240);arch.visible=section>0||offset>=12
let space=zones[4];space.visible=alt>.001;space.position.y=68*(1-alt)
let blend=smooth(194,254,offset<14?offset+240:offset)
let id=offset<14?(section+3)%4:section%4
s.background.copy(colors[id]).lerp(colors[(id+1)%4],section===0&&offset<14?1:blend).lerp(colors[4],alt)
s.fog.color.copy(s.background);s.fog.far=62+alt*30
}
function decal(g,map,x,y,z,w,h,back=false){
map.anisotropy=8;map.minFilter=map.isCanvasTexture?T.LinearFilter:T.LinearMipmapLinearFilter;let a=mesh(g,new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,transparent:true,alphaTest:.1}),x,y,z)
if(back)a.rotation.y=pi;return a}
function wording(str,bg,fg){
return texture(c=>{c.fillStyle=bg;c.fillRect(0,0,256,256);c.fillStyle=fg;c.font='900 58px Arial';c.textAlign='center';c.textBaseline='middle';c.scale(1,3.55);c.fillText(str,128,38,243)})}
const plate=texture(c=>{
c.fillStyle='#111';c.fillRect(0,0,256,256);c.fillStyle='#fff';c.fillRect(4,12,248,232);c.fillStyle='#111';c.fillRect(190,12,3,226)
c.scale(1,4.4);c.font='bold 47px Arial';c.fillText('Е112КХ',9,46,175);c.font='bold 34px Arial';c.fillText('71',203,32);c.font='bold 12px Arial';c.fillText('RUS',197,48);c.fillStyle='blue';c.fillRect(226,42,21,4);c.fillStyle='red';c.fillRect(226,46,21,4)})
const proper=models.power=new T.Group
box(proper,0xffd600,0,-.08,0,.88,1.52,.47,.12)
cyl(proper,0x00b8ff,-.13,.77,0,.153,.17,.33)
let label=new T.TextureLoader().load('./proper.jpg');label.colorSpace=T.SRGBColorSpace;
decal(proper,label,0,-.1,.241,.88,1.33);ball(proper,bubbleMat,0,0,0,1.09)
const gate=models.gate=new T.Group
box(gate,0x092e58,0,2.32,0,2.21,1.48,.46,.085)
for(let j of [-1,1]){
box(gate,0x2efafa,0,2.32+j*.63,.24,2.16,.09,.04)
box(gate,Y,j*.245,2.18,.25,.72,.16,.05).rotation.z=j*.66
box(gate,Y,j*.245,2.57,.25,.72,.16,.05).rotation.z=j*.66
}
bake(gate)
let costume=Array.from({length:6},()=>group(body)),face=costume[1]
let portrait=new T.TextureLoader().load('./face.jpg');portrait.colorSpace=T.SRGBColorSpace;
const peach=0xffbb95,shirt=0x0dcacc,hair=0x67391e,arms=[]
let headMan=group(face,0,2.32,0)
ball(headMan,peach,0,0,0,.678,.696,.591)
let skinGeo=new T.SphereGeometry(1,64,44,.16,pi-.32,.45,2.56),uv=skinGeo.attributes.uv,vtx=skinGeo.attributes.position
for(let i=0;i<uv.count;i++)uv.setXY(i,.51+.445*vtx.getX(i),.542+.585*vtx.getY(i))
let skin=mesh(headMan,skinGeo,new T.MeshBasicMaterial({map:portrait}),0,0,.008)
skin.scale.set(.685,.705,.599)
ball(headMan,hair,0,.18,-.21,.696,.603,.54)
ball(headMan,hair,0,.535,.02,.676,.306,.54)
for(let i=-4;i<=4;i++)ball(headMan,i%2?0x814722:hair,i*.133,.536-.008*i*i,.415-.012*i*i,.133,.195,.133).rotation.z=-.49
ball(headMan,hair,.078,.796,.01,.095,.209,.103).rotation.z=-.67
ball(headMan,hair,-.071,.777,0,.077,.156,.08).rotation.z=.71
box(face,shirt,0,1.314,0,1.09,.953,.78,.228)
ball(face,N,0,.878,0,.526,.202,.392)
ring(face,0x027e91,0,1.712,0,.352,.075)
decal(face,wording('САНЫЧ','#083d61','#ffffff'),0,1.33,-.399,.986,.32,true)
for(let j of [-1,1]){
ball(headMan,peach,.666*j,-.05,0,.122,.179,.104)
ball(headMan,N,.727*j,-.04,-.022,.109,.195,.18)
ball(headMan,0xffb400,.805*j,-.04,-.022,.061,.126,.118)
let arm=group(face,.54*j,1.576,0);arms.push(arm)
ball(arm,shirt,j*.054,-.114,0,.187,.241,.205)
line(arm,peach,.109,[.06*j,-.184,0],[.151*j,-.432,0],[.139*j,-.531,.24])
ball(arm,peach,.139*j,-.535,.263,.157)
ball(arm,peach,.065*j,-.472,.324,.082)
}
const pants=legs.map(l=>cyl(l,N,0,-.165,0,.24,.21,.46));let offered=false
const offerKey='TurboFlush.telegram.once.v1'
function presentOffer(mode){
let first=mode==='lost'&&!offered
if(first){
try{first=!localStorage.getItem(offerKey);if(first)localStorage.setItem(offerKey,'shown')}catch{}
offered=true
}
$('offer').hidden=!first
$('modal').classList.toggle('special',first)
$('modal').scrollTop=0
}
$('telegram').onclick=e=>{
if(state!=='lost'||$('offer').hidden){e.preventDefault();return}
if(tg?.isVersionAtLeast('6.1')){try{tg.openTelegramLink(e.currentTarget.href);e.preventDefault()}catch{}}
hp=1;inv=3;slide=buffer=0
for(let o of objects)if(o.d<dist+vel*.75&&!o.y){o.hit=true;o.p.visible=false}
show('pause');$('title').textContent='Жизнь восстановлена!'
$('result').textContent='Ты на отметке '+Math.floor(dist)+' м. После продолжения у тебя 3 секунды защиты.'
say('Защита на 3 секунды')
}

let king=costume[2],cat=costume[3],cap=costume[4],alien=costume[5]
cyl(king,Y,0,2.79,-.4,.69,.58,.32)
for(let i=0;i<9;i++){let x=.59*Math.sin(i*.698),z=-.4+.59*Math.cos(i*.698);cyl(king,Y,x,3,-.0+z,.03,.22,.46);ball(king,R,x,3.23,z,.07)}
for(let j of [-1,1]){
cyl(cat,0x211d37,j*.56,2.84,-.46,.01,.32,.61)
ball(cat,0xfd3890,j*.57,2.82,-.635,.12,.17,.06)
line(alien,0x53e82a,.052,[j*.26,2.6,-.4],[j*.42,2.95,-.35],[j*.68,3.1,-.28]);ball(alien,0xc0fe29,j*.68,3.1,-.28,.17)
}
box(cat,R,0,2.52,-.46,1.78,.16,.86,.075)
cyl(cap,N,0,2.77,-.4,.7,.64,.24);cyl(cap,W,0,2.99,-.4,.84,.69,.29);ball(cap,N,0,2.73,.14,.67,.06,.36)
for(let j of [-1,1])ball(cap,Y,0,2.91,-.4+j*.765,.125)
ring(alien,0x30ecff,0,2.68,-.44,.95,.056)
let shell=body.children[0],baseColors=shell.geometry.attributes.color,original=baseColors.array.slice()
function dress(id){
shell.visible=id!==1;costume.forEach((g,i)=>g.visible=i===id)
let c=new T.Color([W,0x53dada,0xffc43d,0x373350,0x71a4ff,0x91f349][id])
baseColors.array.set(original)
if(id)for(let i=0;i<baseColors.count;i++)if(original[3*i]>.94&&original[3*i+2]>.85)baseColors.setXYZ(i,c.r,c.g,c.b)
baseColors.needsUpdate=true}
dress(picked[0])
const cars=[]
for(let i=0;i<6;i++){
let car=group(s),p=group(car),c=[0x941738,0xf5dfaa,0x78b5ad,0xff6611,0x969da9,0x506638][i],van=i===2,suv=i===5,sport=i===3||i===4,L=van?3.65:suv?2.99:3.47,H=van?1.35:suv?1.12:sport?.8:.96
cars.push(car)
box(p,c,0,H/2+.11,0,1.93,H-.22,L,i===1?.035:.14)
box(p,0x151b29,0,.35,0,1.97,.14,L+.05,.06)
box(p,0x1c2440,0,H,.04,1.58,.08,1.48)
for(let j of [-1,1]){
for(let k of [-1,1]){
let z=k*(L/2-.65)
for(let [x,rad,col] of [[.915,suv?.41:.345,0x121323],[1.026,.22,0xbbbed3],[1.04,.115,N]])cyl(p,col,j*x,suv?.41:.35,z,rad,rad,x<1?.22:.032).rotation.z=pi/2}
box(p,c,j*.875,H+.068,0,.16,.18,1.61,.055)
box(p,N,j*1.01,H+.22,-.56,.225,.146,.18,.055)
box(p,0xf01b30,j*.71,H-.21,L/2,.424,.216,.075,.035)
box(p,0xffc991,j*.71,H-.21,L/2+.04,.29,.05,.024)
box(p,W,j*.669,H-.22,-L/2,.47,.18,.055)
box(p,0xabbccb,j*.82,H+.32,-.68,.083,.73,.081).rotation.x=.36
if(van||suv){box(p,van?W:c,j*.877,H+.34,.68,.125,.79,1.26);box(p,N,j*.883,H+.38,.65,.13,.49,1)}
if(sport)box(p,N,j*.61,H+.17,L/2-.22,.085,.38,.15)
}
if(sport)box(p,i===4?N:c,0,H+.39,L/2-.22,2.06,.105,.32,.04)
if(i===4)for(let j=0;j<4;j++)box(p,N,0,H+.025,.85+j*.14,1.39,.06,.075)
if(van)box(p,W,0,H+.77,.95,1.93,.11,.73)
if(suv)cyl(p,N,.58,H+.04,L/2,.33,.33,.2).rotation.x=pi/2
box(p,N,0,H-.17,-L/2,.84,.225,.03)
for(let j of [-1,1]){
box(p,0x141622,j*.97,.53,0,.026,.057,L-.18)
box(p,0x141622,j*.97,H-.124,.26,.045,.044,.23)
box(p,0x141622,j*.97,.64,-.02,.022,.49,.015)
box(p,0xffbd3c,j*.887,H-.22,-L/2,.095,.15,.062)
}
ball(p,0xb7c6db,0,H-.165,-L/2-.05,.091,.063,.029)
if(i===0){
box(p,0x801331,0,H+.04,L/2-.36,1.81,.1,.69,.048)
for(let j of [-1,1])box(p,c,j*.8,H+.17,.68,.113,.43,.147,.05).rotation.x=.37
box(p,0x323751,0,H+.12,.69,1.53,.2,.08)
}
box(p,0xc1cfde,0,H-.2,-L/2-.02,.72,.048,.03)
box(p,0xb7d5eb,0,H+.67,-.55,1.73,.07,.07)
ring(p,N,-.32,H+.22,-.45,.21,.04).rotation.x=.48
bake(p)
box(car,new T.MeshPhongMaterial({color:0x7ad4fa,transparent:true,opacity:.43}),0,H+.34,-.68,1.58,.66,.03).rotation.x=.36
for(let j of [-1,1])decal(car,plate,0,j===1?H-.23:H-.465,j*(L/2+.07),.979,.245,j<0).rotation.x=j===1?-.3:0
car.userData.seat=H-.33;car.visible=false
}
const foam=Array.from({length:18},()=>ball(s,bubbleMat,0,0,0,.15))
function styling(){
let driving=shop?tab===1:ride>0&&!flight,idx=shop?preview:picked[1],car=cars[idx]
cars.forEach((g,i)=>g.visible=driving&&i===idx)
legs.forEach((l,i)=>{pants[i].visible=face.visible;l.visible=!driving;l.position.x=(i?1:-1)*(face.visible?.347:.49);l.scale.set(face.visible?.81:1,1,face.visible?.81:1)})
if(face.visible){
let sway=state==='menu'?Math.sin(time*2.7)*.14:Math.sin(dist*1.16)*.82
arms.forEach((arm,i)=>{arm.rotation.x=driving?-1.03:(i?1:-1)*sway;arm.rotation.z=driving?(i?-.54:.54):0})
headMan.rotation.z=Math.sin(time*3.1)*.063;headMan.rotation.y=state==='menu'?.2+Math.sin(time*1.9)*.13:0
}
let x=player.position.x,sc=driving?.55:1
player.scale.set(sc,sc*(1-.56*crouch),sc)
player.position.y=h;player.position.z=0
if(driving){
car.position.set(x,h,0);car.rotation.y=shop?time*.63:-player.rotation.z*.59;car.scale.y=1-crouch*.39
player.rotation.y=pi+car.rotation.y;player.position.y=h+car.userData.seat*car.scale.y
player.position.z=.05
}
for(let [i,a] of foam.entries()){a.visible=driving&&!shop;if(a.visible){let u=(time*1.25+i*.237)%1;a.position.set(x+(i%2?1:-1)*(.78+.46*u),h+.3+u*1.49,.72+u*2.35);a.scale.setScalar(.05+.16*Math.sin(pi*u))}}
}

function row(){
let safe=Math.max(-1,Math.min(1,prev+Math.floor(Math.random()*3)-1)),jump=step%5===3
if(step<=1)safe=0
let z=Math.floor(next/240)%4,bonus=({1:'power',10:'jet',15:'mag',19:'x2'})[step%23]
let gate=!flight&&!bonus&&(step===2||step%6===0&&step>0||elapsed>32&&Math.random()<.14&&next-lastGate>22)
if(bonus||gate)jump=false
if(gate)lastGate=next
if(!flight)for(let l=-1;l<=1;l++)if(gate||jump||l!==safe){
let low=['duck','crab','cone','rock'][z],high=z===0?'block':'wall'
spawn(gate?'gate':jump?['soap','crab','cone','soap'][z]:step>1&&Math.random()<Math.min(.87,.29+elapsed*.006)?high:low,l,next)}
for(let i=-1;i<=1;i++)spawn(!flight&&bonus&&!i?bonus:'coin',safe,next+i*2,gate?.58:jump&&!flight?2.16-i*i*.4:1.05)
prev=safe;next+=flight?8:Math.max(11.9,14-elapsed*.04)+Math.random()*1.5;if(!flight)step++}
function launch(){
step=12;flight=10;slide=0;vy=0;fart();gas=0;rumble=.46
say('💨 На газовой тяге!')
for(let o of objects)if(o.d>dist+1){s.remove(o.p);o.p.position.z=10;o.hit=true}
objects=objects.filter(o=>o.d<=dist+1);next=dist+6;prev=lane
}
let rumble=0,hudText=''
function update(dt){
elapsed+=dt
slide=Math.max(0,slide-dt);crouch+=((slide>0?1:0)-crouch)*Math.min(1,dt*29)
if(!flight)ride=Math.max(0,ride-dt)
guard=ride>0
vel=11+13*(1-Math.exp(-elapsed/64))
dist+=dt*vel*(1+alt*.38)
magnet=Math.max(0,magnet-dt);double=Math.max(0,double-dt)
if(flight){
flight=Math.max(0,flight-dt)
if(flight){exhaust(dt);if((rumble-=dt)<0){fart();rumble=.48+Math.random()*.32}}
else{
clouds.forEach(a=>a.visible=false);inv=1.6;h=0;vy=0
for(let o of objects)s.remove(o.p);objects=[];next=dist+vel*1.35;prev=lane;say('Мягкая посадка!')
}}
alt=smooth(0,2.1,Math.min(flight,10-flight))
let area=alt>.58?4:Math.floor(dist/240)%4
if(area!==zone&&area!==4&&!noticeActive())say(names[area])
changeZone(area)
if(flight){zones[4].position.z=0;zones[4].children[0].position.z=dist%14;for(let i=1;i<=10;i++)zones[4].children[i].position.z=10-((i*16-dist%80+80)%80)}
while(next<dist+60)row()
inv-=dt;buffer-=dt;notice-=dt;if(notice<=0&&$('note').textContent)$('note').textContent=''
let dx=lane*2.2-player.position.x;player.position.x+=Math.sign(dx)*Math.min(Math.abs(dx),dt*13.8)
if(flight){h=alt*(.74+.17*Math.sin(time*5))+Math.sin(alt*pi)*.78;vy=0}
else{
if(buffer>0&&!h){slide=0;vy=9.8;buffer=0;beep(210,690,.2)}
vy-=26*dt;h=Math.max(0,h+vy*dt);if(!h)vy=0}
player.position.y=h;player.rotation.z=-Math.max(-.17,Math.min(.17,dx*.14))
for(let o of objects){
let {p,a,k,d,y}=o,z=p.position.z=dist-d;p.children[1].visible=!flight;if(flight)a.position.y=1.5
let loot=y>0
if(loot){a.rotation.y=k==='coin'?time*3:.52*Math.sin(time*3);a.rotation.z=k==='coin'?.22:0;if(k==='power')a.rotation.y*=.4;a.position.y=(flight?1.5:y)+.09*Math.sin(time*5+d)}
if(k==='gate'&&z>-vel*1.1&&z<-vel*.95&&!o.warned){say('↓ Подкат');o.warned=true}
if(z>6){s.remove(p);continue}
let attract=k==='coin'&&magnet>0
if(attract&&z>-7)p.position.x+=(player.position.x-p.position.x)*dt*13
if(k==="gate"&&slide&&h<.36&&Math.abs(z)<.66)o.hit=true; if(o.hit||(!attract&&Math.abs(player.position.x-p.position.x)>(loot?.98:1.1))||Math.abs(z)>(loot?.89:.66))continue
if(loot){
if(!attract&&!flight&&k==='coin'&&(h>y+.24||y>1.4&&h<.42))continue
o.hit=true;p.visible=false;burst(p.position.x,y,k==='coin'?Y:A)
if(k==='jet'){launch();break}
if(k==='power'){guard=true;ride=16;say('✨ Свежесть! '+catalog[1][picked[1]]);beep(500,1800,.32);burst(player.position.x,2,0xbaffff)}
else if(k==='mag'){magnet=12;say('🧲 Магнит');beep(420,1510)}
else if(k==='x2'){double=12;say('Двойные монеты!');beep(640,1810)}
else{let gain=(double?2:1)*1;coins+=gain;bank+=gain;save();beep(780+coins%3*95,1430)}
}else if(!flight&&inv<=0&&(k!=='gate'||!slide||h>.35)&&h<({duck:1.24,soap:.64,cone:1.21,crab:1,rock:1.7}[k]||4)){
o.hit=true;inv=1.6;burst(p.position.x,1,guard?A:R);beep(170,38,.26)
if(guard){guard=false;ride=0;say('Авто приняло удар!')}else hp--
}}
objects=objects.filter(o=>o.p.position.z<=6)
particles=particles.filter(a=>{a.position.addScaledVector(a.v,dt);a.v.y-=20*dt;a.rotation.x+=dt*9;a.position.z+=dt*5;if(a.position.y<0){s.remove(a);return false}return true})
let text='<span style="color:#ff7885">'+'♥'.repeat(hp)+'</span>'+(guard?' 🚗 '+Math.ceil(ride)+'с':'')+'　'+Math.floor(dist)+' м　<b>◉ '+coins+'</b><small>'+names[area]+(flight?' 🚀 '+Math.ceil(flight)+'с':'')+(magnet?' 🧲 '+Math.ceil(magnet)+'с':'')+(double?' ×2 '+Math.ceil(double)+'с':'')+'</small>'
if(text!==hudText){hudText=text;$('stats').innerHTML=text;$('fill').style.width=(flight?flight/10:dist%240/240)*100+'%'}
if(!hp)finish('lost')
}
function noticeActive(){return notice>0}

function start(){audioOn();clear();show('run');beep(350,960);say('Собирай монеты!');update(0)}
function finish(mode){if(score()>record){record=score();try{localStorage.turboWC=record}catch{}}show(mode);beep(mode==='win'?450:230,mode==='win'?1520:40,.65)}
function pause(){if(state==='run')show('pause');else if(state==='pause')show('run')}
$('start').onclick=start;$('again').onclick=()=>state==='pause'?pause():start();$('home').onclick=()=>{clear();show('menu')};$('pause').onclick=pause
$('sound').onclick=()=>{audioOn();snd=!snd;syncSong();$('sound').textContent=snd?'🔊':'🔇';beep(600,800)}
function input(n){if(state!=='run')return;if(n===2){if(!flight){slide=.64;buffer=0;if(h)vy=-19;beep(240,62,.17)}return}if(!n)buffer=.16;else lane=Math.max(-1,Math.min(1,lane+n))}
for(let [id,n] of [['down',2],['up',0],['left',-1],['right',1]])$(id).onpointerdown=()=>input(n)
onkeydown=e=>{let k=e.code;if(shop){if(k==='Escape')toggleShop();return}if(['Space','Enter','ArrowUp','ArrowLeft','ArrowRight'].includes(k))e.preventDefault();if(e.repeat)return
if(e.target.id==='telegram'&&k==='Enter'){e.target.click();return}
if(k==='Escape'||k==='KeyP')pause()
if(k==='Space'||k==='Enter'){if(state==='pause')pause();else if(state!=='run')start();else input(0)}
if(k==='KeyS'||k==='ArrowDown'){e.preventDefault();input(2)}
if(k==='ArrowUp'||k==='KeyW')input(0)
if(k==='ArrowLeft'||k==='KeyA')input(-1)
if(k==='ArrowRight'||k==='KeyD')input(1)}
onblur=()=>{if(state==='run')pause()}
let pt
onpointerdown=e=>{if(state==='run'&&!e.target.closest('button'))pt=e}
onpointercancel=()=>pt=null;onpointerup=e=>{if(!pt||pt.pointerId!==e.pointerId)return;let x=e.clientX-pt.clientX,y=e.clientY-pt.clientY;input(Math.abs(x)>Math.max(20,Math.abs(y))?Math.sign(x):y>22?2:0);pt=null}
function burst(x,y,c){for(let i=0;i<11;i++){let a=box(s,c,x,y,0,.095,.13,.09);a.v=new T.Vector3(Math.random()*8-4,Math.random()*6,Math.random()*5-2);particles.push(a)}}

let last=performance.now()
function frame(now){
let dt=Math.min(.09,(now-last)/1000);last=now
let menu=state==='menu',asp=cam.aspect
if(menu||state==='run')time+=dt
if(state==='run')while(dt>0&&state==='run'){let d=Math.min(dt,.012);update(d);dt-=d}
if(menu){
let tall=asp<=1;cam.position.set(0,2.38,tall?Math.max(6,3.44/asp):Math.max(4.42,5.9/asp));cam.lookAt(0,1.27,0)
cam.setViewOffset(innerWidth,innerHeight,-innerWidth*(tall?.09:.212),-innerHeight*(tall?.15:0),innerWidth,innerHeight)
player.rotation.y=-.44+.12*Math.sin(time*1.6);player.rotation.z=0
}else{
cam.clearViewOffset();cam.position.set(player.position.x*(asp<.8?.64:.48),(T.MathUtils.lerp(5.45+Math.max(0,1-asp)*3.25,5.3,alt))+h*.16,Math.max(6,4.8/asp));cam.lookAt(player.position.x*(asp<.8?.52:.4),1.04+alt*1.32,-4.45);player.rotation.y=pi
}
pack.visible=!!flight;footShade.visible=!flight;player.rotation.x=-.23*alt+.5*crouch;if(flight&&alt<.2)pack.scale.setScalar(Math.max(.01,alt*5));else pack.scale.setScalar(1);let stride=menu?0:Math.sin(dist*1.16)
legs.forEach((l,i)=>{let j=i?1:-1;l.rotation.x=menu?0:crouch>.1?-1.28*crouch:h?j*.65:j*stride*.79;l.rotation.y=j*.19;l.position.z=menu?j*.15:0;l.position.y=.94+(menu?0:Math.max(0,j*stride)*.13)})
body.position.y=menu?.038*Math.sin(time*3):Math.abs(stride)*.093;body.rotation.z=menu?.025*Math.sin(time*3):.065*stride
shield.visible=false;footShade.position.x=player.position.x;footShade.material.opacity=1-h*.36;player.visible=inv<=0||Math.floor(time*12)%2===0
scenery();styling()
if(shop){
let portrait=asp<=1
cam.position.set(0,tab?3.3:2.55,tab?(portrait?10.9:7.8):(portrait?9.5:5.65))
cam.lookAt(0,tab?1:1.55,0)
cam.setViewOffset(innerWidth,innerHeight,portrait?0:-innerWidth*.216,portrait?innerHeight*.247:0,innerWidth,innerHeight)
}
r.render(s,cam);requestAnimationFrame(frame)}
let tg=window.Telegram?.WebApp?.platform && window.Telegram.WebApp.platform!=='unknown'?window.Telegram.WebApp:null
function backgroundPause(){if(state==='run')pause()}
document.addEventListener('visibilitychange',()=>{if(document.hidden)backgroundPause()})
function connectTG(){tg=window.Telegram?.WebApp;if(tg){try{tg.expand();if(tg.isVersionAtLeast('7.7'))tg.disableVerticalSwipes();tg.onEvent('deactivated',backgroundPause);tg.onEvent('viewportChanged',resize)}catch{}tg.ready()}}
clear();show('menu');requestAnimationFrame(frame);if(tg)connectTG();else window.addEventListener('tgReady',connectTG,{once:true})
