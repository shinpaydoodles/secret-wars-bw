import {room} from './rooms.js'
let interior=null,focus=0,yaw,pitch,scale
import {software} from './software.js'
import * as T from './three.module.min.js'
import {data} from './data.js'
import {terrain,sky} from './terrain.js'
import {build} from './monuments.js'
const $=s=>document.getElementById(s)
const paths={plus:'M5 12h14M12 5v14',minus:'M5 12h14',reset:'M12 2v5m0 10v5M2 12h5m10 0h5M20 12a8 8 0 1 1-16 0 8 8 0 1 1 16 0',tags:'M3 3h9l10 10-9 9L3 12ZM8 8h.1',guide:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 11v6m0-10v.3',sound:'M3 10v4m4-8v12m5-15v18m5-14v10m4-7v4',browse:'M3 4l6-2 6 3 6-2v17l-6 2-6-3-6 2zM9 2v17M15 5v17',close:'M5 5l14 14M5 19L19 5',drag:'M7 11V5a1.5 1.5 0 0 1 3 0v5-7a1.5 1.5 0 0 1 3 0v7-5a1.5 1.5 0 0 1 3 0v6-3a1.5 1.5 0 0 1 3 0v7q0 7-7 7-4 0-9-9-1-4 4-1z',scroll:'M5 9a7 7 0 0 1 14 0v6a7 7 0 0 1-14 0zM12 6v5',tap:'M4 3l6 18 3-8 8-3z'}
paths.back=paths.close
for(let [id,p] of Object.entries(paths)){let el=$(id);el.insertAdjacentHTML('afterbegin','<svg viewBox="0 0 24 24"><path d="'+p+'"/></svg>');if(el.title)el.setAttribute('aria-label',el.title)}
let audio
$('sound').onclick=async()=>{if(!audio){audio=new AudioContext()
for(let f of [55,82.4,110,110.3,164.81,220.2]){let o=audio.createOscillator(),g=audio.createGain();g.gain.value=.026;o.frequency.value=f;o.connect(g).connect(audio.destination);o.start()}await audio.resume()}else if(audio.state==='running')await audio.suspend();else await audio.resume();$('sound').classList.toggle('on',audio.state==='running')}
let panel=$('panel'),active=null
function list(){let q=$('search').value.trim().toLowerCase()
$('rows').replaceChildren()
for(let d of data)if((d.id+' '+d.name+' '+d.book+' '+d.story).toLowerCase().includes(q)){
let b=document.createElement('button');b.innerHTML='<b>'+String(d.id).padStart(2,'0')+'</b><i style="background:'+d.color+'"></i>'+d.name;b.onclick=()=>{panel.close();select(d)};$('rows').append(b)}
if(!$('rows').children.length)$('rows').textContent='No matching locations.'}
$('search').oninput=list
function show(index){$('index').hidden=!index;$('help').hidden=index;$('search').value='';list();panel.showModal();panel.scrollTop=0}
$('browse').onclick=()=>show(true);$('guide').onclick=()=>show(false);$('close').onclick=()=>panel.close();panel.onclick=e=>{if(e.clientX>panel.offsetWidth)panel.close()}
let x=0,y=0,z=1,X=0,Y=0,Z=1,tilt=0,portrait=false,dist,dirty=true
function select(d){
leave();$('enter').hidden=!d;
active=d;document.body.classList.remove('zoomed');document.body.classList.toggle('focused',!!d);$('intro').hidden=!!d;$('details').hidden=$('back').hidden=!d
$('browse').lastChild.textContent=d?'Domain index':'Explore domains'
if(d){$('num').textContent='Map location  /  '+String(d.id).padStart(2,'0');$('name').textContent=d.name;$('story').textContent=d.story;$('source').textContent='Read  /  '+d.book}
X=x+((((d?.x||0)-x)%360+540)%360-180);Y=d?.y||0;Z=d?(d.id===19?4.7:5.9):1;dirty=true
}
$('brand').onclick=$('back').onclick=$('reset').onclick=()=>select(null)
document.onkeydown=e=>{if(e.key==='Escape'&&!panel.open)select(interior?active:null)}
$('tags').onclick=()=>{$('tags').classList.toggle('on');dirty=true}
function zoom(k){if(interior){scale=Math.min(3.5,Math.max(.68,scale*k));dirty=true;return}Z=Math.max(.67,Math.min(active?8:11,Z*k));document.body.classList.toggle('zoomed',Z>1.2);dirty=true}
$('plus').onclick=()=>zoom(1.45);$('minus').onclick=()=>zoom(1/1.45)
sky($('sky'))
const canvas=$('world'),gl=canvas.getContext('webgl2',{antialias:true,alpha:true})
const renderer=gl?new T.WebGLRenderer({canvas,context:gl,alpha:true,antialias:true}):software(canvas),scene=new T.Scene(),camera=new T.PerspectiveCamera(36,1,.009,120),group=new T.Group(),pivot=new T.Group()
pivot.add(group);scene.add(pivot);scene.add(new T.HemisphereLight(0xe2efff,0x9bbcff,1.32))
for(let [a,b,c,f,l] of [[-4,6,3,0xfff0cd,3.3],[4,2,-3,0x78dfff,4]]){let light=new T.DirectionalLight(f,l);light.position.set(a,b,c);scene.add(light)}
const pick=terrain(group);build(group)
const entries=[19,4,5,31,20,1,35,10,27,14,41,...data.map(d=>d.id)].filter((v,i,a)=>a.indexOf(v)===i).map(id=>{
let d=data[id-1],el=document.createElement('button');el.className='pin'+(id===19?' capital':'');el.textContent=id===20?'Manhattan':d.name;el.onclick=()=>select(d);$('labels').append(el);return {d,el,w:el.offsetWidth}})
function resize(){let w=innerWidth,h=innerHeight;portrait=w<=h;renderer.setPixelRatio(Math.min(devicePixelRatio,1.7));renderer.setSize(w,h,false);camera.aspect=w/h
let R=portrait?Math.min(w*.422,h*.239):Math.min(w*.249,h*.385)
dist=Math.sqrt(1+(h/(2*R*Math.tan(Math.PI/10)))**2)-1
camera.setViewOffset(w,h,portrait?0:-w*.153,portrait?h*.161:0,w,h);dirty=true}
onresize=resize;resize()
function pins(){
let boxes=[],max=z<1.5?(portrait?4:7):12
for(let {d,el,w} of entries){
el.hidden=true
if(!$('tags').classList.contains('on')||boxes.length>=max||d===active)continue
let a=d.v.clone().transformDirection(group.matrixWorld)
if(a.dot(camera.position.clone().sub(pivot.position).normalize())<1/camera.position.distanceTo(pivot.position)+.08)continue
let v=group.localToWorld(d.v.clone().multiplyScalar(1.055)).project(camera)
let u=(v.x+1)*innerWidth/2,h=(1-v.y)*innerHeight/2-22
if(u<w/2+8||u>innerWidth-w/2-8||h<85||h>innerHeight*(portrait?.58:.89)||(!portrait&&u-w/2<innerWidth*.39)||boxes.some(([a,b,c])=>Math.abs(a-u)<(w+c)/2+18&&Math.abs(b-h)<66))continue
boxes.push([u,h,w]);el.hidden=false;el.style.left=u+'px';el.style.top=h+'px'
}}
function draw(){
requestAnimationFrame(draw)
if(!dirty)return
if(interior)return renderRoom()
let t=active?Math.max(0,Math.min(.93,(Z-1)*.25)):0
x+=(X-x)*(gl?.115:.28);y+=(Y-y)*(gl?.115:.28);z+=(Z-z)*(gl?.12:.28);tilt+=(t-tilt)*(gl?.12:.28)
if(Math.abs(x-X)+Math.abs(y-Y)+Math.abs(z-Z)+Math.abs(t-tilt)<.0003)dirty=false
group.rotation.set(y*Math.PI/180,-x*Math.PI/180,0,'XYZ')
pivot.rotation.x=-tilt;pivot.position.set(0,-1.05*Math.sin(tilt),1.05*(1-Math.cos(tilt)))
camera.position.z=1.05+dist/z;renderer.render(scene,camera);pins()
}
draw();$('loading').hidden=true
let pointers=new Map(),start,moved,ray=new T.Raycaster()
function span(){let [a,b]=[...pointers.values()];return Math.hypot(a.x-b.x,a.y-b.y)}
canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);start=e;pointers.set(e.pointerId,e);moved=pointers.size>1}
canvas.onpointermove=e=>{let p=pointers.get(e.pointerId);if(!p)return
if(pointers.size===2){let old=span();pointers.set(e.pointerId,e);zoom((span()+1)/(old+1));return}
let dx=e.x-p.x,dy=e.y-p.y;pointers.set(e.pointerId,e)
if(Math.hypot(e.x-start.x,e.y-start.y)>4)moved=true
if(moved&&interior){yaw=Math.max(-1.35,Math.min(1.35,yaw+dx*.008));pitch=Math.max(-.08,Math.min(1.25,pitch+dy*.007));dirty=true;return}
if(moved){let k=115/Math.min(innerWidth,innerHeight)/z;X-=dx*k;Y=Math.max(-89,Math.min(89,Y+dy*k));dirty=true}}
canvas.onpointerup=e=>{pointers.delete(e.pointerId);if(!moved){ray.setFromCamera({x:e.x/innerWidth*2-1,y:1-e.y/innerHeight*2},camera);if(interior){let hit=ray.intersectObjects(interior.root.children)[0];if(hit)inspect(hit.object.userData.id);return}let d=pick(ray);if(d)select(d)}}
canvas.onpointercancel=e=>pointers.delete(e.pointerId)
canvas.onwheel=e=>{e.preventDefault();zoom(Math.exp(-Math.sign(e.deltaY)*.15))}
function leave(){
 if(interior){scene.remove(interior.root);interior.dispose();interior=null;pivot.visible=true;$('labels').hidden=false;document.body.classList.remove('inside')}
}
function inspect(i){
 focus=i;const [label,desc]=interior.spots[i]
 $('name').textContent=i?label:interior.title;$('story').textContent=desc
 $('num').textContent=active.name+'  /  Interior'
 $('source').textContent='Imagined scene  ·  '+active.book
 $('spots').replaceChildren()
 interior.spots.forEach(([n],j)=>{let btn=document.createElement('button');btn.textContent=n;btn.classList.toggle('on',i===j);btn.onclick=()=>inspect(j);$('spots').append(btn)})
 yaw=i===2?-.16:i===3?.18:-.17;pitch=i===2?.14:i===3?.32:.34;scale=[1,1.65,2.75,3.15][i];dirty=true
}
function enter(){
 interior=room(active);scene.add(interior.root);pivot.visible=false;$('labels').hidden=true;document.body.classList.add('inside')
 $('browse').lastChild.textContent='Index';inspect(0)
}
function renderRoom(){
 let obj=interior.root,[,,cx,cy,cz]=interior.spots[focus]
 obj.rotation.set(pitch,yaw,0,'XYZ')
 let f=innerHeight/(2*Math.tan(Math.PI/10)),width=innerWidth*(portrait?.85:.51),height=innerHeight*(portrait?.43:.72)
 let distance=Math.max(16*f/width,11*f/height)+4
 let k=26/distance*scale
 obj.scale.setScalar(k);obj.position.set(-cx,-cy,-cz).multiplyScalar(k).applyQuaternion(obj.quaternion)
 camera.position.z=26;renderer.render(scene,camera);dirty=false
}
$('enter').onclick=enter
$('exit').onclick=()=>select(active)
$('sample').onclick=()=>{select(data[18]);enter()}
