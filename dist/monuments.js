import * as T from './three.module.min.js'
import {rand,vec} from './terrain.js'
import {data} from './data.js'
export function build(root){
let shapes={box:new T.BoxGeometry(),spire:new T.ConeGeometry(.5,1,8),pyr:new T.ConeGeometry(.707,1,4).rotateY(Math.PI/4),tower:new T.CylinderGeometry(.5,.5,1,10),rock:new T.DodecahedronGeometry(.5),disc:new T.TorusGeometry(.5,.035,5,32)},batch={},m=new T.Object3D(),base=new T.Object3D()
function orient(v,h,k){base.position.copy(v).multiplyScalar(h);base.lookAt(v.clone().multiplyScalar(2));base.rotateX(Math.PI/2);base.scale.setScalar(k);base.updateMatrix()}
function put(t,x,z,y,w,h,c,l=w,turn=0){
m.position.set(x,y+h/2,z);m.rotation.set(0,turn,0);m.scale.set(w,h,l);m.updateMatrix()
;(batch[t]??=[]).push([new T.Matrix4().multiplyMatrices(base.matrix,m.matrix),new T.Color(c)])}
const box=(...a)=>put('box',...a),stone='#d5c4a3',gold='#ffbd4b',dark='#263344',ice='#bfe2f0'
for(let d of data.slice(0,40)){
let t=d.type,k=t==='doom'?.015:.011
orient(d.v,1.011,k)
let glow=t==='neon'?'#ff54d5':t==='lava'?'#ff4814':t==='doom'?'#76ffbb':rand()>.45?'#74edff':gold
let fort=['castle','gold','doom'].includes(t),wild=['mesa','lava','float'].includes(t)
function turret(x,z,h){
let c=t==='gold'?gold:stone
put('tower',x,z,0,1.35,h,c);put('tower',x,z,h-.33,1.62,.52,c)
put('spire',x,z,h+.15,1.83,2.6,t==='doom'?'#246258':dark)
for(let i=1;i<h;i+=1.5)box(x,z+.67,i,.22,.62,glow,.07)
}
function block(x,z,h,w,y=0){
let c=[dark,'#425875','#91a2ad','#688287'][Math.floor(rand()*4)]
box(x,z,y,w,h,c);box(x,z,h+y,w*.74,.29,ice)
for(let j=.5;j<h;j+=.76){box(x,z+w/2,j+y,w*.74,.105,glow,.05);box(x+w/2,z,j+y,.04,.11,glow,w*.68)}
if(h>4)box(x,z,h+y,.09,1.1,ice)
}
if(fort){
put('tower',0,0,-.5,12,1.3,dark)
for(let i=-1;i<=1;i+=2){box(0,i*3,0,8,2,stone,.6);box(i*4,0,0,.6,2,stone,6)
for(let j=-1;j<=1;j+=2)turret(i*4,j*3,4.6-j)
turret(i*2,-1,7);turret(i*1.6,2,5)}
box(0,0,0,4,6,stone,4);turret(0,0,t==='doom'?10:7)
box(0,3.35,0,1.5,2,dark,.18)
for(let i=-6;i<=6;i++){
  box(i*.6,3,2,.35,.48,stone,.64)
  for(let j of [-4,4])box(j,i*.48,2,.64,.48,stone,.32)
}
for(let x of [-1,1]){
 box(x,3.2,0,.42,2.9,stone,.76)
 put('spire',x,3.2,2.9,.68,1.3,gold)
 for(let j=0;j<4;j++){
  box(x*1.05,2.04,2+j*.89,.46,.64,dark,.12)
  box(x*1.05,2.12,2.04+j*.89,.26,.47,glow,.04)
 }
 for(let z of [2.9,5.1])box(x*3,z,.47,1.1,.35,'#447a46',1.25)
}
for(let j=0;j<5;j++)box(0,3.48+j*.77,.25,1.5,.19,stone,.8)
for(let i=0;i<4;i++)put('tower',0,0,7+i*.84,1.52,.13,gold)
put('pyr',0,0,6,4.85,2.1,t==='doom'?'#235849':dark)
for(let i=0;i<8;i++)box(0,3.5+i*.4,-.1,2,.9-i*.1,stone,.43)
if(t==='doom'){box(-5,-2,0,.8,6,'#806041');for(let i=0;i<26;i++)put('rock',rand()*4-7,rand()*3-4,4+rand()*2,2.6,2.4,rand()>.5?'#a2bb48':'#399154')}
}else if(t==='pyramid'){
for(let [x,z,s] of [[0,-2,8],[-4,3,4],[4,3,4]]){
put('pyr',x,z,0,s,s*.85,d.id===4?'#ffce77':dark);put('pyr',x,z,s*.68,s*.22,s*.19,gold)}
for(let x of [-1.4,1.4])for(let z of [3,5,7]){box(x,z,0,.43,2,stone);put('pyr',x,z,2,.5,.65,gold)}
}else if(t==='pagoda'||t==='ring'){
for(let j=0;j<5;j++){box(0,0,j*1.4,4-j*.65,1.4,'#bf3722');put('pyr',0,0,j*1.4+1,6-j*.8,1.4,gold)}
put('spire',0,0,7,1,2,gold)
if(t==='ring')put('disc',0,-1,0,12,12,gold)
}else if(wild){
for(let i=0;i<20;i++){let x=rand()*10-5,z=rand()*10-5,h=rand()*5,w=1+rand()*2
put('rock',x,z,0,w,h,d.color);put('rock',x,z,h*.72,w,.65,t==='lava'?glow:'#cb9b57')}
if(t==='float'){put('rock',0,0,5,9,4,'#536051');put('tower',0,0,8,8,.5,'#73c260');for(let i=-2;i<=2;i++)put('spire',i,0,8,1.3,rand()*4+1,ice)}
}else if(t==='field'){box(0,0,0,3,.25,dark,14);for(let j=-6;j<=6;j+=2)box(0,j,.25,.16,.04,ice,1);for(let i of [-4,4])block(i,0,4,2)}
else{
for(let x=-3;x<=3;x++)for(let z=-3;z<=3;z++){
if(rand()<.18&&x*z!==0)continue
let h=(1+rand()*6)*(1-Math.hypot(x,z)*.17)
if(t==='town'){box(x*1.7,z*1.7,0,1,1,stone);put('pyr',x*1.7,z*1.7,1,1.4,.8,'#bb503b')}
else block(x*1.65,z*1.65,t==='ruin'?h*.58:h,1.15)}
if(t==='ny'){put('rock',3,-1,8,6,2.5,dark);put('tower',3,-1,10,5,.38,ice);for(let i=-2;i<=2;i++)put('spire',3+i,-1,10,1,4-Math.abs(i),ice)}
if(t==='web')for(let i=4;i<=10;i+=2)put('disc',0,0,6-i/2,i,i,ice)
if(['tech','neon'].includes(t))for(let j=0;j<5;j++)put('tower',0,0,j*2,2.4-j*.3,2,j%2?glow:dark)
}
for(let i=0;i<110;i++){
let a=rand()*6.28,l=6+rand()*7
if(!wild&&i%3===0){
 let x=Math.cos(a)*l,z=Math.sin(a)*l,h=rand()*1.75+.5
 box(x,z,-.4,.76,h+.1,stone)
 put('pyr',x,z,h-.3,.94,.56,fort?'#294351':'#914430')
 box(x,z+.39,h-.67,.25,.23,dark,.03)
}
else if(!['mesa','ruin','pyramid','lava'].includes(t))put('spire',Math.cos(a)*l,Math.sin(a)*l,-.16,.8,rand()*1.9+.6,rand()>.5?'#16483b':'#338164')
}
}
for(let j=0;j<360;j++){orient(vec(j,-63),1,.01);box(0,0,0,.83,5.2,'#9e8670',1.2);box(0,0,5,.86,.5,gold,1.45);if(j%5===0){box(0,0,0,1.7,6.6,dark);box(0,0,6.6,2,.55,stone)}}
for(let [t,arr] of Object.entries(batch)){let im=new T.InstancedMesh(shapes[t],new T.MeshStandardMaterial({roughness:.7,flatShading:true}),arr.length);arr.forEach(([m,c],i)=>{im.setMatrixAt(i,m);im.setColorAt(i,c)});root.add(im)}
}
