// Overhaul: graphics, surface detail, wilderness, boss/player detail, attack effects.
(()=>{
const M=o=>new T.MeshStandardMaterial(o);
const steel=M({color:0x9aa3ad,metalness:.85,roughness:.32}),brass=M({color:0xc9a45c,metalness:.8,roughness:.35});
const glow=(c,o=1)=>new T.MeshBasicMaterial({color:c,transparent:true,opacity:o,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide});
function add(p,g,m,x=0,y=0,z=0,rx=0,ry=0,rz=0){const o=new T.Mesh(g,m);o.position.set(x,y,z);o.rotation.set(rx,ry,rz);o.castShadow=!m.transparent;p.add(o);return o}

// Surface grain and mottling on every lit material, so flat colours gain texture.
const done=new WeakSet();
function grain(m){
 if(!m||!m.isMeshStandardMaterial||done.has(m))return;done.add(m);
 const prev=m.onBeforeCompile,key=m.customProgramCacheKey();
 m.onBeforeCompile=(s,r)=>{prev.call(m,s,r);
  s.vertexShader='varying vec3 ovP;\n'+s.vertexShader.replace('#include <project_vertex>',`#include <project_vertex>
   vec4 ovW=vec4(transformed,1.);
   #ifdef USE_INSTANCING
   ovW=instanceMatrix*ovW;
   #endif
   ovP=(modelMatrix*ovW).xyz;`);
  s.fragmentShader=`varying vec3 ovP;
   float ovH(vec3 p){return fract(sin(dot(p,vec3(12.9898,78.233,37.719)))*43758.5453);}
   float ovN(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
    return mix(mix(mix(ovH(i),ovH(i+vec3(1,0,0)),f.x),mix(ovH(i+vec3(0,1,0)),ovH(i+vec3(1,1,0)),f.x),f.y),
     mix(mix(ovH(i+vec3(0,0,1)),ovH(i+vec3(1,0,1)),f.x),mix(ovH(i+vec3(0,1,1)),ovH(i+vec3(1,1,1)),f.x),f.y),f.z);}
  `+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   diffuseColor.rgb*=.80+.25*ovN(ovP*1.7)+.15*ovN(ovP*11.);`);
 };
 m.customProgramCacheKey=()=>key+'ov';m.needsUpdate=true;
}

// Wilderness outside the town: grass, flowers and rocks that follow the player.
const dummy=new T.Object3D();
function field(geo,mat,n,spread,size){const f=new T.InstancedMesh(geo,mat,n);f.frustumCulled=false;f.receiveShadow=true;S.add(f);return{f,n,spread,size}}
const blade3=new T.ConeGeometry(.07,.55,3);blade3.translate(0,.27,0);
const fields=[
 field(blade3,M({color:0x6f8a3a,roughness:1}),5000,70,1),
 field(new T.IcosahedronGeometry(.09,0),M({color:0xe8d27a,emissive:0x332a08}),350,60,1),
 field(new T.DodecahedronGeometry(.4,1),M({color:0x77746d,roughness:.95,flatShading:true}),220,120,1.4)];
const rnd=(a,b)=>{const s=Math.sin(a*127.1+b*311.7)*43758.5453;return s-Math.floor(s)};
let cx=1e9,cz=1e9;
function scatter(){
 const nx=Math.round(P.x/16)*16,nz=Math.round(P.z/16)*16;if(nx===cx&&nz===cz)return;cx=nx;cz=nz;
 for(const {f,n,spread,size} of fields){
  const side=Math.ceil(Math.sqrt(n)),step=spread/side,ox=Math.floor((cx-spread/2)/step),oz=Math.floor((cz-spread/2)/step);
  for(let i=0;i<n;i++){
   const gx=ox+i%side,gz=oz+Math.floor(i/side),x=(gx+rnd(gx,gz))*step,z=(gz+rnd(gz,gx+7))*step;
   const out=x<900&&Math.max(Math.abs(x),Math.abs(z))>216;
   dummy.position.set(x,out?height39(x,z):-999,z);
   dummy.rotation.set(0,rnd(gx+3,gz)*6.3,(rnd(gx,gz+5)-.5)*.3);
   dummy.scale.setScalar(out?size*(.5+rnd(gx+9,gz+2)):0);
   dummy.updateMatrix();f.setMatrixAt(i,dummy.matrix);
  }
  f.instanceMatrix.needsUpdate=true;
 }
}

// Extra armour on the player.
function detailHero(){
 const b=hero.body;if(!b)return;
 for(const s of [-1,1]){
  add(b,new T.TorusGeometry(.17,.022,8,24),brass,s*.31,1.43,0,Math.PI/2,0,s*.25);
  for(let i=0;i<3;i++)add(b,new T.ConeGeometry(.035,.13,8),steel,s*(.31+i*.06),1.57-i*.035,0,0,0,-s*(.25+i*.3));
  add(b,new T.BoxGeometry(.14,.2,.09),steel,s*.23,.8,-.17,0,0,s*.12);
 }
 add(b,new T.TorusGeometry(.31,.032,8,32),brass,0,.93,0,Math.PI/2);
 add(b,new T.OctahedronGeometry(.065,1),M({color:0x66bbff,emissive:0x2277cc,emissiveIntensity:1.6}),0,1.3,-.25);
}

// Boss regalia, ground sigil and a new shockwave attack.
const bosses=[];
function detailBoss(m){
 const b=m.model50,col=b.eye.color,body=b.torso,halo=add(body,new T.TorusGeometry(.34,.018,8,40),glow(col,.9),0,2.18,.1);
 for(let i=0;i<9;i++){const a=i/9*Math.PI*2;add(body,new T.ConeGeometry(.032,.2+(i%2)*.1,6),b.trim,Math.sin(a)*.2,2.04,Math.cos(a)*.2,Math.cos(a)*.35,0,-Math.sin(a)*.35)}
 for(const s of [-1,1])for(let i=0;i<4;i++)add(body,new T.ConeGeometry(.05,.3-i*.03,6),b.metal,s*(.4+i*.05),1.55-i*.09,.05,0,0,-s*(.6+i*.25));
 for(let i=0;i<3;i++)add(body,new T.TorusGeometry(.3-i*.025,.018,6,28),b.trim,0,1.15-i*.11,0,Math.PI/2);
 const sigil=add(m.o,new T.RingGeometry(1,1.16,48),glow(col,.35),0,.06,0,-Math.PI/2);
 const wave=add(S,new T.RingGeometry(.86,1,64),glow(col,.8),0,0,0,-Math.PI/2);wave.visible=false;
 bosses.push({m,halo,sigil,wave,cool:6,t:-1,hit:false});
}

// Sparks and player slash arcs.
const fx=[],spark=new T.OctahedronGeometry(.05);
function burst(p,col,n){for(let i=0;i<n;i++){const o=add(S,spark,glow(col),p.x,p.y,p.z);fx.push({o,life:.55,max:.55,v:new T.Vector3((Math.random()-.5)*6,Math.random()*5,(Math.random()-.5)*6)})}}
let wasAtk=0,flip=1;
function slash(){
 const r=hero.root.rotation.y,p=hero.root.position;flip=-flip;
 for(const [inner,outer,c,o] of [[1,1.85,0x77bbff,.45],[1.7,1.9,0xffffff,.9]]){
  const g=new T.Group();g.position.set(p.x,p.y+1.15,p.z);g.rotation.y=r;S.add(g);
  add(g,new T.RingGeometry(inner,outer,40,1,Math.PI*.1,Math.PI*.8),glow(c,o),0,0,0,-Math.PI/2+.28*flip);
  fx.push({o:g,life:.22,max:.22,spin:flip*5,base:o});
 }
 burst(new T.Vector3(p.x-Math.sin(r)*1.5,p.y+1.1,p.z-Math.cos(r)*1.5),0xffd28a,10);
}

let last=0,scan=0,ready=false;
function step(){
 const dt=Math.min(.05,Math.max(0,clock-last));last=clock;
 if(!ready){ready=true;detailHero();
  [...wardens39,keeper33,hunter].filter(m=>m&&m.model50).forEach(detailBoss);
  sun.shadow.mapSize.set(2048,2048);if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null}
  const rim=new T.DirectionalLight(0x8fb8ff,.6);rim.position.set(20,12,-30);S.add(rim);}
 if(clock>scan){scan=clock+3;S.traverse(o=>{if(o.isMesh)[].concat(o.material).forEach(grain)})}
 scatter();
 if(atk>0&&wasAtk<=0)slash();wasAtk=atk;
 for(const b of bosses){
  const {m,wave}=b,p=m.o.position,live=m.hp>0&&m.o.visible;
  b.halo.rotation.set(Math.PI/2+Math.sin(clock*2)*.15,0,clock);b.sigil.scale.setScalar(1+Math.sin(clock*3)*.07);
  if(!live){wave.visible=false;b.t=-1;continue}
  const rage=m.hp<m.life*.5;
  if(b.t<0){
   if(m.alert>0)b.cool-=dt;
   if(b.cool<=0){b.t=0;b.hit=false;b.at=p.clone();wave.visible=true}
   continue;
  }
  b.t+=dt;const wind=1,grow=b.t-wind,r=grow<0?1.6+Math.sin(b.t*30)*.15:1.6+grow*9;
  wave.position.set(b.at.x,b.at.y+.15,b.at.z);wave.scale.setScalar(r);wave.material.opacity=grow<0?.35+.5*b.t:Math.max(0,.9-grow);
  if(grow>=0){
   if(Math.random()<.6)burst(new T.Vector3(b.at.x+Math.cos(b.t*31)*r,b.at.y+.2,b.at.z+Math.sin(b.t*31)*r),b.halo.material.color.getHex(),2);
   const d=Math.hypot(P.x-b.at.x,P.z-b.at.z);
   if(!b.hit&&Math.abs(d-r*.93)<.55){b.hit=true;hurt31(rage?22:15)}
  }
  if(grow>.9){b.t=-1;wave.visible=false;b.cool=rage?6:10}
 }
 for(let i=fx.length-1;i>=0;i--){
  const e=fx[i];e.life-=dt;const k=Math.max(0,e.life/e.max);
  if(e.v){e.v.y-=12*dt;e.o.position.addScaledVector(e.v,dt);e.o.material.opacity=k}
  else{e.o.rotation.y+=e.spin*dt;e.o.children.forEach(c=>c.material.opacity=k*e.base)}
  if(e.life<=0){S.remove(e.o);(e.v?[e.o]:e.o.children).forEach(c=>{c.material.dispose();if(!e.v)c.geometry.dispose()});fx.splice(i,1)}
 }
}
const render=R.render.bind(R);let broken=false;
R.render=(scene,cam)=>{if(scene===S&&!broken){try{step()}catch(e){broken=true;console.error('overhaul.js',e)}}render(scene,cam)};
})();
