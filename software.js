// CPU perspective renderer for browsers without WebGL. Uses the same scene graph.
import * as T from './three.module.min.js';
export class SoftwareRenderer{
 constructor(canvas){this.canvas=canvas;this.ctx=canvas.getContext('2d',{alpha:false});if(!this.ctx)throw Error('Canvas not supported');this.shadowMap={enabled:false};this.ratio=1;this.cache=new WeakMap();this.matrix=new T.Matrix4();this.lastPaint=0;this.software=true}
 setPixelRatio(r){this.ratio=Math.min(r,.7);this.setSize(this.w||innerWidth,this.h||innerHeight)}
 setSize(w,h){this.w=w;this.h=h;this.canvas.width=Math.round(w*this.ratio);this.canvas.height=Math.round(h*this.ratio)}
 geometry(g){if(this.cache.has(g))return this.cache.get(g);let type=g.type,geo=g;
 if(type==='TorusGeometry')geo=new T.TorusGeometry(g.parameters.radius,g.parameters.tube,7,18,g.parameters.arc);
 else if(type==='TorusKnotGeometry'){const p=g.parameters;geo=new T.TorusKnotGeometry(p.radius,p.tube,35,5,p.p,p.q)}
 else if(type==='SphereGeometry')geo=new T.SphereGeometry(g.parameters.radius,10,6);
 else if(type==='CylinderGeometry'){const p=g.parameters;geo=new T.CylinderGeometry(p.radiusTop,p.radiusBottom,p.height,8)}
 else if(type==='RingGeometry'){const p=g.parameters;geo=new T.RingGeometry(p.innerRadius,p.outerRadius,24)}
 let pos=geo.attributes.position,uv=geo.attributes.uv,faces=[],ind=geo.index;
 let n=ind?ind.count:pos.count;
 for(let i=0;i<n;i+=3){let face=[];for(let j=0;j<3;j++){let k=ind?ind.getX(i+j):i+j;face.push([pos.getX(k),pos.getY(k),pos.getZ(k),uv?uv.getX(k):0,uv?1-uv.getY(k):0])}faces.push(face)}
 if(type==='BoxGeometry'){let merged=[];for(let i=0;i<faces.length;i+=2){let a=faces[i],b=faces[i+1];if(!b){merged.push(a);continue}let unique=[];for(let p of [...a,...b])if(!unique.some(q=>p[0]===q[0]&&p[1]===q[1]&&p[2]===q[2]))unique.push(p);if(unique.length===4){let center=unique.reduce((r,p)=>r.map((v,k)=>v+p[k]/4),[0,0,0]);let u=unique[0].slice(0,3).map((v,k)=>v-center[k]);let v=unique[1].slice(0,3).map((a,k)=>a-center[k]);let n=new T.Vector3().subVectors(new T.Vector3(...a[1]),new T.Vector3(...a[0])).cross(new T.Vector3().subVectors(new T.Vector3(...a[2]),new T.Vector3(...a[0]))).normalize();let U=new T.Vector3(...u).normalize(),V=new T.Vector3().crossVectors(n,U);unique.sort((p,q)=>{let P=new T.Vector3(p[0]-center[0],p[1]-center[1],p[2]-center[2]),Q=new T.Vector3(q[0]-center[0],q[1]-center[1],q[2]-center[2]);return Math.atan2(P.dot(V),P.dot(U))-Math.atan2(Q.dot(V),Q.dot(U))});merged.push(unique)}else merged.push(a,b)}faces=merged}let out={faces,type,params:g.parameters};this.cache.set(g,out);return out}
 transform(v,e){return [e[0]*v[0]+e[4]*v[1]+e[8]*v[2]+e[12],e[1]*v[0]+e[5]*v[1]+e[9]*v[2]+e[13],e[2]*v[0]+e[6]*v[1]+e[10]*v[2]+e[14],v[3],v[4]]}
 clip(p){let out=[];const z=-.07;for(let i=0;i<p.length;i++){let a=p[i],b=p[(i+1)%p.length],aa=a[2]<z,bb=b[2]<z;if(aa)out.push(a);if(aa!==bb){let t=(z-a[2])/(b[2]-a[2]);out.push(a.map((n,j)=>n+(b[j]-n)*t))}}return out}
 project(v){return [this.cx+v[0]*this.f/-v[2],this.cy-v[1]*this.f/-v[2],v[3],v[4]]}
 textureTriangle(c,image,p){let a=p[0],b=p[1],d=p[2],w=image.width,h=image.height;let u0=a[2]*w,v0=a[3]*h,u1=b[2]*w,v1=b[3]*h,u2=d[2]*w,v2=d[3]*h;let det=u0*(v1-v2)+u1*(v2-v0)+u2*(v0-v1);if(Math.abs(det)<1e-6)return;
 let m0=(a[0]*(v1-v2)+b[0]*(v2-v0)+d[0]*(v0-v1))/det,m1=(a[1]*(v1-v2)+b[1]*(v2-v0)+d[1]*(v0-v1))/det,m2=(a[0]*(u2-u1)+b[0]*(u0-u2)+d[0]*(u1-u0))/det,m3=(a[1]*(u2-u1)+b[1]*(u0-u2)+d[1]*(u1-u0))/det,m4=(a[0]*(u1*v2-u2*v1)+b[0]*(u2*v0-u0*v2)+d[0]*(u0*v1-u1*v0))/det,m5=(a[1]*(u1*v2-u2*v1)+b[1]*(u2*v0-u0*v2)+d[1]*(u0*v1-u1*v0))/det;
 c.save();c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.lineTo(d[0],d[1]);c.closePath();c.clip();c.transform(m0,m1,m2,m3,m4,m5);c.drawImage(image,0,0);c.restore()}
 render(scene,cam){let now=performance.now();if(now-this.lastPaint<42)return;this.lastPaint=now;let c=this.ctx,w=this.canvas.width,h=this.canvas.height;this.cx=w/2;this.cy=h/2;this.f=h/(2*Math.tan(cam.fov*Math.PI/360));scene.updateMatrixWorld(true);cam.updateMatrixWorld(true);cam.matrixWorldInverse.copy(cam.matrixWorld).invert();let faces=[],room=[];
 let bg=c.createLinearGradient(0,0,0,h);let sky=scene.userData.sky||['#cfcac1','#e3ded1','#a9a092'];bg.addColorStop(0,sky[0]);bg.addColorStop(.55,sky[1]);bg.addColorStop(1,sky[2]);c.fillStyle=bg;c.fillRect(0,0,w,h);
 scene.traverseVisible(o=>{
 if(o.isSprite){let v=new T.Vector3();v.setFromMatrixPosition(o.matrixWorld).applyMatrix4(cam.matrixWorldInverse);if(v.z>-.18)return;let p=this.project([v.x,v.y,v.z,0,0]);let ww=o.scale.x*this.f/-v.z,hh=o.scale.y*this.f/-v.z;if(p[0]+ww/2<0||p[0]-ww/2>w||p[1]+hh/2<0||p[1]-hh/2>h)return;faces.push({z:-v.z,sprite:o.material.map?.image,x:p[0]-ww/2,y:p[1]-hh/2,w:ww,h:hh});return}
 if(!o.isMesh||!o.geometry||Array.isArray(o.material))return;let g=this.geometry(o.geometry),m=o.material;if(!m.visible)return;
 let e=this.matrix.multiplyMatrices(cam.matrixWorldInverse,o.matrixWorld).elements;
 let isRoom=g.type==='BoxGeometry'&&((g.params.width>=23.5)||(g.params.depth>=19.5));let list=isRoom?room:faces;
 let rgb=m.color?m.color.getHex(T.SRGBColorSpace):0xffffff;let r=(rgb>>16)&255,gg=(rgb>>8)&255,b=rgb&255;
 if(isRoom&&m.map){r=174;gg=164;b=151}
 let image=g.type==='PlaneGeometry'?m.map?.image:null;let paintDepth=null;if(o.parent?.userData.painting){let v=new T.Vector3().setFromMatrixPosition(o.parent.matrixWorld).applyMatrix4(cam.matrixWorldInverse);paintDepth=-v.z-o.position.z*2;}
 for(let verts of g.faces){let p=verts.map(v=>this.transform(v,e));if(p.every(v=>v[2]>=-.07))continue;
 let ax=p[1][0]-p[0][0],ay=p[1][1]-p[0][1],az=p[1][2]-p[0][2],bx=p[2][0]-p[0][0],by=p[2][1]-p[0][1],bz=p[2][2]-p[0][2];
 let nx=ay*bz-az*by,ny=az*bx-ax*bz,nz=ax*by-ay*bx,L=Math.hypot(nx,ny,nz);if(L<1e-9)continue;nx/=L;ny/=L;nz/=L;
 if(m.side!==T.DoubleSide&&nx*p[0][0]+ny*p[0][1]+nz*p[0][2]>=0)continue;
 let clipped=this.clip(p);if(clipped.length<3)continue;
 let q=clipped.map(v=>this.project(v));if(q.every(v=>v[0]<-2)||q.every(v=>v[0]>w+2)||q.every(v=>v[1]<-2)||q.every(v=>v[1]>h+2))continue;
 let depth=paintDepth!==null?paintDepth:clipped.reduce((s,v)=>s-v[2],0)/clipped.length;let light=m.isMeshBasicMaterial?1:Math.max(.52,.83+ny*.14+nx*.09+nz*.10);let fog=Math.min(.12,Math.max(0,depth-16)*.009);let f=n=>Math.round(n*light*(1-fog)+195*fog);
 list.push({z:depth,p:q,image,color:'rgb('+f(r)+','+f(gg)+','+f(b)+')',alpha:m.opacity??1});
 }
 });
 const draw=f=>{if(f.sprite){c.drawImage(f.sprite,f.x,f.y,f.w,f.h);return}c.globalAlpha=f.alpha??1;if(f.image){for(let i=1;i<f.p.length-1;i++)this.textureTriangle(c,f.image,[f.p[0],f.p[i],f.p[i+1]])}else{c.beginPath();f.p.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fillStyle=f.color;c.fill();c.strokeStyle=f.color;c.lineWidth=.65;c.stroke()}c.globalAlpha=1};
 room.sort((a,b)=>b.z-a.z).forEach(draw);
 // Ground tile seams are projected onto the actual gallery floor.
 c.strokeStyle='#756e6244';c.lineWidth=.65;const grid=(a,b)=>{let p=[a,b].map(v=>this.transform(v,cam.matrixWorldInverse.elements));if(p.every(v=>v[2]>=-.07))return;if(p[0][2]>=-.07||p[1][2]>=-.07){let i=p[0][2]>=-.07?0:1,j=1-i,t=(-.07-p[i][2])/(p[j][2]-p[i][2]);p[i]=p[i].map((n,k)=>n+(p[j][k]-n)*t)}let u=this.project(p[0]),v=this.project(p[1]);c.beginPath();c.moveTo(u[0],u[1]);c.lineTo(v[0],v[1]);c.stroke()};
 for(let x=-10;x<=10;x+=2)grid([x,.005,-9.8,0,0],[x,.005,9.8,0,0]);for(let z=-8;z<=8;z+=2)grid([-11.8,.005,z,0,0],[11.8,.005,z,0,0]);
 faces.sort((a,b)=>b.z-a.z).forEach(draw);
 }
}
