import * as T from './three.module.min.js'
// CPU triangle renderer for browsers without a WebGL context.
export function software(canvas){
let ctx=canvas.getContext('2d'),W,H,img,depth,buffer
const m=new T.Matrix4(),vp=new T.Matrix4(),tmp=new T.Matrix4(),a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3(),color=new T.Color()
function triangle(i,j,k,colors){
let ax=buffer[i],ay=buffer[i+1],az=buffer[i+2],bx=buffer[j],by=buffer[j+1],bz=buffer[j+2],cx=buffer[k],cy=buffer[k+1],cz=buffer[k+2]
if(az<0||bz<0||cz<0)return
let dx=bx-ax,dy=by-ay,ex=cx-ax,ey=cy-ay,area=dx*ey-ex*dy
if(area>=0)return
let x0=Math.max(0,Math.ceil(Math.min(ax,bx,cx))),x1=Math.min(W-1,Math.floor(Math.max(ax,bx,cx))),y0=Math.max(0,Math.ceil(Math.min(ay,by,cy))),y1=Math.min(H-1,Math.floor(Math.max(ay,by,cy)))
if(x1<x0||y1<y0)return
let nx=dy*(cz-az)-ey*(bz-az),ny=ex*(bz-az)-dx*(cz-az),nz=-area
let light=Math.sqrt(.26+1.12*Math.max(0,(-.53*nx-.75*ny+.39*nz)/Math.hypot(nx,ny,nz)))
let r,g,b
if(colors){r=Math.sqrt((colors[i]+colors[j]+colors[k])/3);g=Math.sqrt((colors[i+1]+colors[j+1]+colors[k+1])/3);b=Math.sqrt((colors[i+2]+colors[j+2]+colors[k+2])/3)}
else{r=Math.sqrt(color.r);g=Math.sqrt(color.g);b=Math.sqrt(color.b)}
for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
let u=((x-ax)*ey-(y-ay)*ex)/area,v=((y-ay)*dx-(x-ax)*dy)/area
if(u<0||v<0||u+v>1)continue
let p=y*W+x,z=az+(bz-az)*u+(cz-az)*v
if(depth[p]>=z)continue
depth[p]=z;let o=p*4,px=img.data
px[o]=255*r*light;px[o+1]=255*g*light;px[o+2]=255*b*light;px[o+3]=255
}}
return {setPixelRatio(){},setSize(w,h){let scale=Math.min(1,1500/w);W=canvas.width=w*scale;H=canvas.height=h*scale;img=ctx.createImageData(W,H);depth=new Float32Array(W*H);buffer=new Float32Array(600000)},
render(scene,cam){
scene.updateMatrixWorld();cam.updateMatrixWorld()
img.data.fill(0);depth.fill(0)
vp.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse)
let ox=W*(.5-cam.projectionMatrix.elements[8]/2),oy=H*(.5+cam.projectionMatrix.elements[9]/2),f=H*cam.projectionMatrix.elements[5]/2
scene.traverseVisible(obj=>{
if(!obj.isMesh||obj.material.transparent)return
let geo=obj.geometry,P=geo.attributes.position.array,idx=geo.index?.array,colors=geo.attributes.color?.array
for(let t=0;t<(obj.count||1);t++){
if(obj.isInstancedMesh){
obj.getMatrixAt(t,tmp);obj.getColorAt(t,color);m.multiplyMatrices(obj.matrixWorld,tmp)
a.setFromMatrixPosition(m)
if(a.z<obj.parent.matrixWorld.elements[14]+.18)continue
a.project(cam);if(Math.abs(a.x)>1.6||Math.abs(a.y)>1.7)continue
}else m.copy(obj.matrixWorld)
let e=m.elements
for(let i=0;i<P.length;i+=3){
let x=P[i],y=P[i+1],z=P[i+2],s=f/(cam.position.z-e[2]*x-e[6]*y-e[10]*z-e[14])
buffer[i]=ox+(e[0]*x+e[4]*y+e[8]*z+e[12])*s
buffer[i+1]=oy-(e[1]*x+e[5]*y+e[9]*z+e[13])*s
buffer[i+2]=s*cam.position.z
}
if(idx)for(let j=0;j<idx.length;j+=3)triangle(idx[j]*3,idx[j+1]*3,idx[j+2]*3,colors)
else for(let j=0;j<P.length;j+=9)triangle(j,j+3,j+6,colors)
}})
ctx.putImageData(img,0,0)
let r=f/Math.sqrt(cam.position.z**2-1)
if(cam.position.z<12&&r<H*1.2){let g=ctx.createRadialGradient(ox,oy,r*.85,ox,oy,r*1.22);g.addColorStop(0,'#479fff00');g.addColorStop(.39,'#51b3ff66');g.addColorStop(.52,'#319fff20');g.addColorStop(1,'#3296ff00');ctx.fillStyle=g;ctx.fillRect(0,0,W,H)}
}}}
