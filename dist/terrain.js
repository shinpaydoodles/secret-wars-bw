import * as T from './three.module.min.js'
import {createNoise3D,createNoise2D} from './simplex-noise.js'
import {data} from './data.js'
let seed=489
export const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
const noise=createNoise3D(rand),n2=createNoise2D(rand),r=Math.PI/180
export const vec=(x,y)=>new T.Vector3(Math.sin(x*r)*Math.cos(y*r),Math.sin(y*r),Math.cos(x*r)*Math.cos(y*r))
for(let d of data){d.v=vec(d.x,d.y);d.c=new T.Color(d.color)}
export function sky(c){
let W=c.width=1200,H=c.height=800,g=c.getContext('2d'),img=g.createImageData(W,H)
for(let i=0;i<W*H;i++){
let x=i%W/W,y=Math.floor(i/W)/H,a=x*3,b=y*3,f=0
for(let j=1;j<=128;j*=2)f+=n2(a*j,b*j)*Math.pow(j,-.61)
let cloud=Math.pow(Math.max(0,.6+.46*f),3)*Math.exp(-6*(y-.94+x*.8+.16*f)**2)*(.11+.89*x),t=Math.exp(-6*((x-.65)**2+(y-.43)**2))
img.data.set([3+7*t+24*cloud,6+18*t+59*cloud,13+29*t+87*cloud,255],i*4)}
g.putImageData(img,0,0)
for(let i=0;i<3500;i++){let x=rand()*W,y=rand()*H,s=rand()**8;g.fillStyle='rgba(210,233,255,'+(.12+.85*rand())+')';g.fillRect(x,y,.55+s*1.3,.55+s*1.3);if(s>.95){let l=g.createRadialGradient(x,y,0,x,y,7);l.addColorStop(0,'#a6e3ff88');l.addColorStop(1,'#429dff00');g.fillStyle=l;g.fillRect(x-7,y-7,14,14)}}
}
function sample(v){
let {x,y,z}=v,n=k=>noise(x*k,y*k,z*k),s=n(7)*.036+n(22)*.012+n(59)*.005
let vx=x+s,vy=y+n(9)*.034+s*.4,vz=z+n(11)*.04
let a=-2,b=-2,d
for(let q of data){if(q.id===41)break
let l=vx*q.v.x+vy*q.v.y+vz*q.v.z
if(l>a){b=a;a=l;d=q}else if(l>b)b=l}
let lat=Math.asin(y)/r
if(lat<-63&&d.id<38)d=data[lat<-80?38:x<0?37:38]
if(lat>=-63&&d.id>=38)d=data[36]
let dist=v.distanceTo(d.v),edge=Math.min(Math.abs(y+.891),a-b)
let land=.235-dist+.099*n(5)+.055*n(13)+.034*n(28)+.019*n(73)+.009*n(170)
if(lat<-58)land+=.17
if([18,10,35].includes(d.id))land-=.105
let h=.009+.014*n(12)+.011*n(33)+.005*n(89)+.003*n(186)+.002*n(315)+.065*(1-Math.abs(n(10)+.35*n(23)))**4
h*=Math.min(1,Math.max(.12,dist*8-.45))
h=land>0?(.006+Math.max(0,h)*Math.min(1,land*20)):-.006
if(dist<.093)h=.012
let c=d.c.clone().multiplyScalar(.75+.34*n(28)+.18*n(110)+h*6)
if(h>.046)c.lerp(new T.Color('#dce5ec'),Math.min(1,(h-.046)*29))
if(land<.022)c.lerp(new T.Color('#ffe3a5'),.35)
if(h<0)c.set('#072449').lerp(new T.Color('#139aa7'),Math.exp(land*21)*.8).multiplyScalar(.86+.24*n(60))
if(edge<.0035&&h>0)c.lerp(new T.Color('#ffad55'),.74)
h=h>.012?.012+(h-.012)*.52:h;return {d:Math.abs(lat+63)<1.6?data[40]:d,h,c}}
export function terrain(group){
let geo=new T.SphereGeometry(1,560,280),p=geo.attributes.position,col=[],ids=[]
for(let i=0;i<p.count;i++){let v=new T.Vector3().fromBufferAttribute(p,i).normalize(),{c,h,d}=sample(v);v.multiplyScalar(1+h);p.setXYZ(i,...v);col.push(...c);ids.push(d)}
geo.setAttribute('color',new T.Float32BufferAttribute(col,3));geo.computeVertexNormals()
let mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.87})
mat.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`
float f=1.-max(0.,dot(normalize(vViewPosition),normalize(normal)));
outgoingLight+=vec3(.04,.19,.32)*pow(f,4.);
#include <opaque_fragment>`)}
let ground=new T.Mesh(geo,mat);group.add(ground)
let shell=new T.Mesh(new T.SphereGeometry(1.15,128,96),new T.ShaderMaterial({side:T.BackSide,transparent:true,depthWrite:false,blending:T.AdditiveBlending,vertexShader:`varying vec3 N,V;void main(){N=normalMatrix*normal;vec4 p=modelViewMatrix*vec4(position,1.);V=p.xyz;gl_Position=projectionMatrix*p;}`,fragmentShader:`varying vec3 N,V;void main(){float d=length(cross(normalize(V),normalize(N)))*1.15;float a=exp(-max(0.,d-1.018)*34.)*(1.-smoothstep(1.08,1.15,d));gl_FragColor=vec4(.23,.67,1.,a*.85);}`}))
group.add(shell)
return ray=>{let hit=ray.intersectObject(ground)[0];return hit&&ids[hit.face.a]}}
