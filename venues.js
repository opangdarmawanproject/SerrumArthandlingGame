import * as T from './three.module.min.js';
// All decorative content is original, constructed for the game.
export function buildVenue(id,api){
 const {scene,mesh,box,cyl,group,collision,wall,makeTexture,textPlane,table,pedestal,lightTrack,spotlightAt,mat,seed}=api;
 const ivory=mat(0xe5ded0), charcoal=mat(0x242928), steel=mat(0x626d70,.4,.5), brass=mat(0xc5a46f,.52,.4), walnut=mat(0x795333), clay=mat(0xb56c4c,.78), sage=mat(0x78876d), stone=mat(0xc0b7a6), black=mat(0x111b23), teal=mat(0x367d84,.4,.2);
 const colors={archive:[0xd8cfbc,0xd7c5ae,0xb3906a,0xf0e0c4],warehouse:[0x96918a,0x8d8176,0x7d756c,0xc2bdb3],media:[0x101b25,0x1e2936,0x27333d,0x10202c],garden:[0xa4cce0,0xc4bca4,0x769267,0xdfd3a8]};
 const [bg,wc,fc,ceil]=colors[id];const wallMat=mat(wc),floorMat=mat(fc),ceiling=mat(ceil);
 scene.background=new T.Color(bg);scene.fog=new T.Fog(bg,id==='garden'?25:18,50);scene.userData.sky=id==='garden'?['#a0c8df','#d8e7df','#9fa57c']:id==='media'?['#101820','#23343d','#1a2229']:id==='warehouse'?['#9c9c93','#b9b4a8','#82786d']:['#c1af98','#d6c9b8','#ac9478'];
 scene.add(new T.HemisphereLight(id==='media'?0x8ac3f5:0xfff1d5,id==='garden'?0x608453:0x62594e,id==='media'?1.25:2.15));const sun=new T.DirectionalLight(id==='media'?0xa4c7ff:0xffefd7,id==='media'?.5:1.4);sun.position.set(-5,10,6);scene.add(sun);
 box(24,.13,20,0,-.07,0,floorMat);
 if(id!=='garden'){box(24,.18,20,0,4.7,0,ceiling);wall(.26,4.6,20,-12,0,wallMat);wall(.26,4.6,20,12,0,wallMat);wall(24,4.6,.28,0,-10,wallMat);wall(24,4.6,.28,0,10,wallMat);}
 else {wall(.24,1.05,20,-12,0,stone);wall(.24,1.05,20,12,0,stone);wall(24,.9,.24,0,10,stone);wall(24,3.35,.25,0,-10,stone);box(4.5,.016,19.6,0,.005,0,stone);box(23.7,.013,3.4,0,.005,2.6,stone);box(23.7,.014,2.6,0,.005,-7.5,stone)}
 const glow=(color)=>new T.MeshBasicMaterial({color});
 function sign(name,x,z,ry=0,y=3.7,w=10,opts={}){return textPlane(name,w,.64,x,y,z,{ry,bold:true,color:id==='media'?'#8de9f5':'#302f28',...opts})}
 sign({archive:'A R S I P   /   M E M O R I',warehouse:'I N S T A L A S I   /   M A T E R I A L',media:'M E D I A   /   L I G H T   L A B',garden:'S E R R U M   /   P U B L I C   A R T'}[id],0,-9.82,0,id==='garden'?2.98:3.9,12);
 function texture(kind,n=0){return makeTexture((c,w,h)=>{
  let r=seed(n*733+kind.length*753),grad=c.createLinearGradient(0,0,w,h);
  c.clearRect(0,0,w,h);
  if(kind==='photo'){
   grad.addColorStop(0,'#e1dfd8');grad.addColorStop(1,'#8f9698');c.fillStyle=grad;c.fillRect(0,0,w,h);c.fillStyle='#eae3d8';c.beginPath();c.arc(w*(.2+r()*.55),h*.22,h*.11,0,7);c.fill();
   for(let k=0;k<5;k++){c.beginPath();c.moveTo(0,h);c.lineTo(0,h*(.35+k*.12));for(let i=0;i<=16;i++)c.lineTo(w*i/16,h*(.36+k*.12+r()*.14));c.lineTo(w,h);c.fillStyle=['#aaafb0','#8b9491','#667373','#414e4b','#293734'][k];c.fill()}
   c.fillStyle='#293534';for(let i=0;i<31;i++){let x=r()*w,y=h*(.65+r()*.25),t=10+r()*36;c.beginPath();c.moveTo(x,y-t);c.lineTo(x-t*.27,y);c.lineTo(x+t*.27,y);c.fill()}
  }else if(kind==='document'){
   c.fillStyle='#ead9b7';c.fillRect(0,0,w,h);c.strokeStyle='#a98f66';c.lineWidth=3;c.strokeRect(w*.07,h*.07,w*.86,h*.86);c.fillStyle='#554b38';c.font='bold 38px Georgia';c.textAlign='center';c.fillText(['ARSIP PAMERAN','CATATAN STUDIO','KATALOG KARYA','UNDANGAN'][n%4],w/2,h*.18);c.font='22px Georgia';c.fillText(String(1954+n*8),w/2,h*.27);for(let y=h*.35;y<h*.81;y+=23){c.fillStyle='#8e7d61';c.fillRect(w*.13,y,w*(.52+r()*.2),2)}c.strokeStyle='#a4493f';c.lineWidth=4;c.beginPath();c.arc(w*.76,h*.77,38,0,7);c.stroke();c.font='bold 16px Arial';c.fillStyle='#a4493f';c.fillText('ARSIP',w*.76,h*.78)
  }else if(kind==='poster'){
   const pal=['#723d2f','#214f52','#b9a05c','#eee1cc'];c.fillStyle=pal[n%4];c.fillRect(0,0,w,h);c.fillStyle=pal[(n+1)%4];c.fillRect(w*.08,h*.08,w*.84,h*.65);c.fillStyle=pal[(n+2)%4];c.beginPath();c.arc(w*.50,h*.35,h*.25,0,7);c.fill();c.fillStyle=pal[(n+3)%4];c.font='bold 68px Arial';c.fillText('RUANG',w*.1,h*.76);c.font='bold 33px Arial';c.fillText('PAMERAN / '+(1972+n*4),w*.10,h*.88)
  }else if(kind==='textile'){
   c.fillStyle='#a55239';c.fillRect(0,0,w,h);for(let y=0;y<h;y+=35){c.fillStyle=y%70?'#e3b87c':'#4b655c';c.fillRect(0,y,w,20);for(let x=0;x<w;x+=55){c.fillStyle='#e5d2a3';c.beginPath();c.moveTo(x,y+10);c.lineTo(x+25,y+28);c.lineTo(x+50,y+10);c.lineTo(x+25,y-8);c.fill()}}for(let x=0;x<w;x+=6){c.strokeStyle='#211c1423';c.beginPath();c.moveTo(x,0);c.lineTo(x,h);c.stroke()}
  }else if(kind==='media'){
   grad.addColorStop(0,'#11132f');grad.addColorStop(.45,'#17546d');grad.addColorStop(1,'#321344');c.fillStyle=grad;c.fillRect(0,0,w,h);c.lineWidth=3;for(let i=0;i<28;i++){c.strokeStyle=['#71f2e6','#ee6cb7','#eebd7c'][i%3]+'a0';c.beginPath();for(let j=0;j<=80;j++){let x=j*w/80,y=h/2+Math.sin(j*.14+i*.18+n)*h*.28*Math.cos(i*.09)+i*2-28;j?c.lineTo(x,y):c.moveTo(x,y)}c.stroke()}c.fillStyle='#c9f5eb';c.font='20px monospace';c.fillText('SIGNAL / '+String(n+1).padStart(2,'0'),20,h-22)
  }else if(kind==='mural'){
   c.fillStyle='#e2c08c';c.fillRect(0,0,w,h);for(let i=0;i<26;i++){c.fillStyle=['#365c59','#ae563b','#e7d4a5','#d8954c','#446a88'][i%5];c.beginPath();let x=r()*w,y=r()*h,sz=40+r()*180;c.ellipse(x,y,sz,sz*.45,r()*Math.PI,0,7);c.fill()}c.strokeStyle='#f3dfb8';c.lineWidth=6;for(let i=0;i<7;i++){c.beginPath();c.arc(w*(.13+i*.14),h*.55,h*.17,0,Math.PI*1.7);c.stroke()}
  }else if(kind==='mosaic'){
   const p=['#cf8f56','#4c8b83','#697c43','#e2c48d','#659ac0','#f1dcaf'];for(let y=0;y<h;y+=22)for(let x=0;x<w;x+=22){c.fillStyle=p[(Math.floor((x+y)/88)+Math.floor(r()*3)+n)%p.length];c.fillRect(x+1,y+1,20,20)}
  }
  if(kind!=='media'&&kind!=='mosaic'){for(let i=0;i<9000;i++){c.fillStyle=r()>.5?'#ffffff0d':'#2117090b';c.fillRect(r()*w,r()*h,1+r()*2,1+r()*2)}}
 },640,420)}
 function frame(kind,n,x,y,z,w,h,ry=0,frameMat=walnut){let g=group(x,y,z);g.rotation.y=ry;g.userData.painting=true;box(w+.12,h+.12,.105,0,0,0,frameMat,g);let m=kind==='media'?new T.MeshBasicMaterial({map:texture(kind,n)}):new T.MeshStandardMaterial({map:texture(kind,n),roughness:.84});mesh(new T.PlaneGeometry(w,h),m,0,0,.09,g);return g}
 function label(s,x,y,z,ry=0){return textPlane(s,1.65,.26,x,y,z,{ry,bg:id==='media'?'#243b45':'#dfd5bd',color:id==='media'?'#a5edf1':'#372e26',bold:true})}
 function plinth(x,z,w=1.6,h=.95,m=ivory){const g=group(x,0,z);box(w,h,w,0,h/2,0,m,g);box(w+.05,.06,w+.05,0,h+.03,0,m,g);collision(x,z,w,w);return g}
 function caseDisplay(x,z,w=2.3,d=1.25,obj=null){let g=group(x,0,z);box(w,.92,d,0,.46,0,walnut,g);box(w,.08,d,0,.95,0,ivory,g);for(let xx of [-w/2,w/2])for(let zz of [-d/2,d/2])box(.045,.8,.045,xx,1.36,zz,brass,g);for(let zz of [-d/2,d/2])box(w,.045,.045,0,1.76,zz,brass,g);for(let xx of [-w/2,w/2])box(.045,.045,d,xx,1.76,0,brass,g);if(obj)obj(g);collision(x,z,w,d);return g}
 function vase(x,y,z,parent=scene,material=clay){let g=group(x,y,z,parent);let points=[new T.Vector2(.17,0),new T.Vector2(.30,.13),new T.Vector2(.36,.35),new T.Vector2(.27,.55),new T.Vector2(.15,.68),new T.Vector2(.21,.73)];mesh(new T.LatheGeometry(points,16),material,0,0,0,g);return g}
 function bench(x,z,m=walnut,w=2.1){let g=group(x,0,z);box(w,.17,.65,0,.46,0,m,g);box(.1,.40,.55,-w*.38,.2,0,charcoal,g);box(.1,.4,.55,w*.38,.2,0,charcoal,g);collision(x,z,w,.65);return g}
 function checklistDesk(x,z,labelText){let g=table(x,z,2.3,1.25);box(.5,.045,.61,.3,1.05,0,ivory,g);box(.75,.10,.4,-.48,1.08,0,charcoal,g);textPlane(labelText,1.7,.3,0,.67,.65,{parent:g,bg:'#d8c4a5',bold:true});return g}
 function strip(x,y,z,w,h,c=0xd8c8a8,ry=0){let g=group(x,y,z);g.rotation.y=ry;box(w,h,.06,0,0,0,glow(c),g);return g}
 let visual=()=>{},tick=()=>{};
 if(id==='archive'){
  // Open wooden archive hall with a row of vitrine islands and shelves.
  for(let x of [-9,-3,3,9]){box(.23,4.2,.22,x,2.1,-9.55,walnut);box(.23,4.2,.22,x,2.1,9.55,walnut)}
  for(let x of [-6,6])lightTrack(x,0,17);
  for(let x of [-8,-3,3,8]){strip(x,4.5,0,2.6,.06,0xffe7bd).rotation.x=Math.PI/2;}
  checklistDesk(-8.1,6,'ARSIP / KONDISI');
  checklistDesk(8,6,'KURATOR');
  for(let z of [-5,0,4]){for(let side of [-1,1]){let x=side*11.75;frame(side<0?'document':'photo',Math.round(z+6),x,1.8,z,2,1.4,side<0?Math.PI/2:-Math.PI/2)}}
  let timeline=[];for(let i=0;i<4;i++)timeline.push(frame(i===1?'photo':'poster',i,-8.7+i*1.7,1.8,-9.6,1.47,1.6));
  let photo=frame('photo',10,0,1.23,-9.67,2.6,1.7);let text=label('SERI / MEMORI',0,.8,-9.58);
  let ceramic;caseDisplay(5,0,2.3,1.5,g=>{ceramic=vase(.34,1.02,0,g,teal);vase(-.64,1.02,.1,g,clay)});
  caseDisplay(-5,3.1,2.5,1.2,g=>{box(.72,.08,.95,-.58,1.035,0,ivory,g);box(.7,.085,.93,.55,1.035,0,sage,g);});
  caseDisplay(-5,-3.8,2.5,1.2,g=>{vase(-.58,1.02,0,g,brass);vase(.57,1.02,0,g,clay)});
  let doc=frame('document',7,7,1.77,-9.65,2.45,1.7);let light=spotlightAt(7,-6.8,7,-9.6,2);let halo=strip(7,3.04,-9.5,2.65,.06,0xe9d5a4);
  bench(0,3.6,walnut,2.7);
  // Rearranging the chronology causes the dated pictures to swap their positions.
  const originalOrder=[2,0,3,1];
  visual=step=>{timeline.forEach((f,i)=>{let slot=step>=2?i:originalOrder[i];f.position.x=-8.7+slot*1.7});photo.position.y=step>=3?1.45:1.23;ceramic.position.x=step>=4?0:.34;ceramic.rotation.y=step>=4?0:.8;light.intensity=step>=5?20:3;halo.visible=step>=5;text.visible=step>=3};
 }else if(id==='warehouse'){
  // Concrete hall with overhead trusses, an offset free-standing panel, and industrial objects.
  for(let z of [-7,-2,3,8]){box(23.5,.22,.23,0,4.38,z,steel);for(let x of [-11.5,11.5])box(.24,4.3,.24,x,2.15,z,steel);}
  for(let x of [-7,0,7]){box(.14,.12,16,x,4.26,0,steel);for(let z of [-5,0,5])strip(x,4.15,z,1.8,.07,0xffecd1).rotation.x=Math.PI/2;}
  for(let i=0;i<14;i++){let z=-8.2+i*1.22;box(.05,.055,.64,11.77,.04,z,brass)}
  checklistDesk(-8,6,'BRIEFING');checklistDesk(8,6,'INSPEKSI');
  const crate=group(-8,0,-1.6);box(2.2,1.4,1.2,0,.7,0,walnut,crate);for(let z of [-.63,.63])for(let x of [-1,0,1])box(.13,1.42,.05,x,.71,z,brass,crate);let lid=group(0,1.45,0,crate);box(2.3,.08,1.3,0,0,0,walnut,lid);collision(-8,-1.6,2.25,1.25);
  let moduleLeft=group(-1,0,-2),moduleRight=group(1,0,-2);for(let g of [moduleLeft,moduleRight]){box(1.1,2.9,1.25,0,1.45,0,steel,g);box(.78,1.86,1.33,0,1.55,0,clay,g);box(1.3,.08,1.45,0,.045,0,charcoal,g)}collision(-1.5,-2,1.25,1.4);collision(1.5,-2,1.25,1.4); // conservative collision around final layout 
  let textile=frame('textile',0,-4.5,2.02,-9.63,3.8,2.5,0,steel);let pole=box(4.1,.08,.08,-4.5,3.39,-9.5,steel);
  for(let n=0;n<3;n++)frame('textile',n+1,11.74,1.8,-6+5.2*n,2.8,2.1,-Math.PI/2,steel)
  let rel=group(5.8,1.85,-9.6);box(3.4,2.3,.14,0,0,0,charcoal,rel);for(let i=0;i<7;i++){let bar=box(.28,1.7,.23,-1.28+i*.43,0,.2,i%2?brass:steel,rel);bar.rotation.z=(i-3)*.07}
  plinth(6.5,1,2,.85,stone);let asm=group(6.9,.93,1);box(1.05,.11,.9,0,.05,0,charcoal,asm);for(let i=0;i<5;i++){let p=box(.19,1.25,.18,-.38+i*.19,.69,0,i%2?clay:brass,asm);p.rotation.z=(i-2)*.21}mesh(new T.TorusGeometry(.45,.075,10,28),steel,0,.98,.17,asm).rotation.y=.48;
  let hanging=group(5,2.9,-5);for(let i=0;i<5;i++){let x=-.85+i*.43;box(.025,.95,.025,x,.64,0,steel,hanging);mesh(new T.OctahedronGeometry(.34),i%2?brass:clay,x,.1,0,hanging)}collision(5,-5,2.15,.75); 
  wall(2.8,2.4,.17,-9,-5.2,steel);
  visual=step=>{lid.rotation.z=step>=2?-.9:0;lid.position.x=step>=2?-.35:0;moduleLeft.position.x=step>=3?-1.5:-.8;moduleRight.position.x=step>=3?1.5:.8;textile.rotation.z=step>=4?0:.10;asm.position.x=step>=5?6.5:6.9;asm.rotation.y=step>=5?Math.PI/6:-.35};tick=t=>{hanging.rotation.y=Math.sin(t*.3)*.14};
 }else if(id==='media'){
  // Black box divided by staggered acoustic panels, cyan floor edges, separate projection and LED installations.
  wall(3.9,3.65,.25,-7.5,-3.1,black);wall(3.8,3.65,.25,7.5,3.8,black);
  for(let x of [-11.7,11.7]){let g=strip(x,.18,0,19.25,.045,0x48b1c2,Math.PI/2);for(let z of [-6,-1,4])frame('media',Math.round(z+8),x,1.88,z,2.6,1.45,x<0?Math.PI/2:-Math.PI/2,black)}
  for(let z of [-9.7,9.7])strip(0,.18,z,23.3,.045,0x48b1c2);
  checklistDesk(-8,6,'KONTROL');checklistDesk(8,6,'TEKNISI');
  const screen=frame('media',0,-5,2.03,-9.55,5.4,2.65,0,black);screen.rotation.z=.11;
  let projector=group(-5,3.8,-5.8);box(.7,.3,.55,0,0,0,steel,projector);cyl(.10,.10,.17,0,0,-.34,charcoal,projector).rotation.x=Math.PI/2;
  const projected=strip(-5,3.58,-9.42,5.3,.075,0x93f0e8);projected.visible=false;
  let ob=group(4.8,0,-1);box(1.8,.14,1.5,0,.07,0,black,ob);box(1.8,2.5,.22,0,1.39,0,black,ob);let kiosk=frame('media',3,4.8,1.5,-.82,1.6,2.1,0,black);collision(4.8,-1,1.8,1.5);
  let lines=[];for(let i=0;i<4;i++)lines.push(box(.35,.018,.055,4.2+i*.4,.015,1.1,glow(0xffc877))); 
  let led=[];for(let i=0;i<3;i++)led.push(frame('media',5+i,4.8+i*1.65,1.9,-9.59,1.5,2.15,0,black));let good=strip(6.5,3.16,-9.43,5,.07,0x96ffb1);
  let lightArt=group(-4.9,.1,3.2);for(let i=0;i<3;i++){let t=mesh(new T.TorusGeometry(.62+i*.16,.04,8,28),glow([0x39d6e7,0xf289cb,0xf2c76b][i]),0,1.1,0,lightArt);t.rotation.y=i*.7;t.rotation.x=i*.5}plinth(-4.9,3.2,1.2,.1,black);
  let soundArt=group(3,0,-5.2);for(let i=0;i<9;i++){box(.20,.45+(Math.sin(i*1.1)+1)*.7,.35,-1.3+i*.32,.4+(Math.sin(i*1.1)+1)*.35,0,glow(i%2?0x78e1f0:0xbe76ea),soundArt)}collision(3,-5.2,3,.45);
  visual=step=>{screen.rotation.z=step>=2?0:.11;projected.visible=step>=3;projector.rotation.y=step>=3?0:.22;lines.forEach(l=>l.position.z=step>=4?1.8:1.1);good.visible=step>=5;led.forEach((l,i)=>l.rotation.y=step>=5?0:.12*(i-1))};tick=t=>{lightArt.rotation.y=t*.19;};
 }else if(id==='garden'){
  // Outdoor park with separated sculpture courts, original murals and mosaics.
  checklistDesk(-8,6,'SURVEI');checklistDesk(8,6,'FESTIVAL');
  let mural=frame('mural',0,-5.8,1.7,-9.68,6.2,2.2,0,stone);let center=strip(-5.8,1.32,-9.53,6.2,.035,0xede2ad);
  let mosaics=[];for(let i=0;i<4;i++)mosaics.push(frame('mosaic',i,4.0+i*1.55,1.72,-9.67,1.44,2.0,0,stone));
  function tree(x,z){let g=group(x,0,z);cyl(.16,.26,2.2,0,1.1,0,walnut,g,9);for(let i=0;i<4;i++)mesh(new T.SphereGeometry(.74-i*.05,10,8),mat([0x56834c,0x729d5b,0x476d44,0x91a969][i]),(i%2-.5)*.65,2.25+(i>1?.47:0),i%2?.22:-.25,g);collision(x,z,.9,.9)}
  for(let [x,z] of [[-10,-6],[-10,2],[10,-6],[10,2],[-10,8],[10,8]])tree(x,z);
  for(let x of [-8.7,8.8])bench(x,-5.2,walnut,2.0);
  plinth(5.3,.5,2.6,.66,stone);const statue=group(5.8,.7,.5);const sculptMat=mat(0xc7a481,.47,.25);let arch=mesh(new T.TorusGeometry(.94,.22,12,36,Math.PI*1.76),sculptMat,0,1.16,0,statue);arch.rotation.z=.55;mesh(new T.SphereGeometry(.28,16,12),sculptMat,.17,1.12,.17,statue);box(.9,.18,.8,0,.09,0,sculptMat,statue);
  plinth(-5,-.5,1.35,.34,stone);let kinetic=group(-5,.4,-.5);cyl(.075,.11,2,0,1,0,steel,kinetic);let spinner=group(0,1.85,0,kinetic);for(let j=0;j<4;j++){let p=group(0,0,0,spinner);p.rotation.y=j*Math.PI/2;box(.85,.08,.10,.43,0,0,brass,p);mesh(new T.OctahedronGeometry(.25),j%2?clay:teal,.85,0,0,p)}
  let barrier=[];for(let x of [-6.5,-3.5]){barrier.push(cyl(.055,.055,.65,x,.325,1.1,brass));barrier.push(cyl(.13,.13,.08,x,.04,1.1,stone))}let rope=box(3,.035,.035,-5,.56,1.1,brass);barrier.push(rope);
  plinth(-8.2,-6.7,1.4,.65,stone);vase(-8.2,.72,-6.7,scene,clay);plinth(8.9,-6.9,1.25,.55,stone);vase(8.9,.61,-6.9,scene,teal);
  let orig=[1,3,0,2];visual=step=>{center.position.y=step>=2?1.7:1.32;statue.position.x=step>=3?5.3:5.8;statue.rotation.y=step>=3?Math.PI/4:0;barrier.forEach(b=>b.position.z=step>=4?1.55:1.1);mosaics.forEach((f,i)=>{f.position.x=4+(step>=5?i:orig[i])*1.55})};tick=t=>{spinner.rotation.y=t*.27}
 }
 return {visual,tick};
}
