// Shared assets, built once. Keep world placement RNG independent of detail.
function craft67(){
let seed=1701
const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
function texture(kind){
 let n=kind==='earth'?512:128,q=canvas(n)
 q.fillStyle=kind==='earth'?'#dedbd0':'#eeeeea';q.fillRect(0,0,n,n)
 for(let j=0;j<(kind==='earth'?24000:1800);j++){
 let x=rand()*n,y=rand()*n,r=rand(),p=j%3===0
 q.fillStyle=p?'#392c1b39':'#ffffff66'
 if(kind==='earth'){
 if(j<230){q.fillStyle=p?'#644e3116':'#ffffff1c';q.beginPath();q.arc(x,y,4+rand()*25,0,7);q.fill()}
 else{q.save();q.translate(x,y);q.rotate(rand()*pi);q.fillRect(0,0,.55+r*1.6,1+rand()*7);q.restore()}
 }else q.fillRect(x,y,r*1.3+.3,kind==='grain'?rand()*13:rand()*2)
 }
 let t=new T.CanvasTexture(q.canvas);t.wrapS=t.wrapT=T.RepeatWrapping
 return t
}
const soil=texture('earth'),fine=texture('fine'),grain=texture('grain')
function mesh(v,f,uv,colors){
 let g=new T.BufferGeometry()
 for(let [key,data,size] of [['position',v,3],['uv',uv,2],['color',colors,3]])if(data)g.setAttribute(key,new T.Float32BufferAttribute(data,size))
 g.setIndex(f);g.computeVertexNormals();return g
}
function rings(rows,n,jitter=0,pleat=0){
 let v=[],f=[],uv=[]
 rows.forEach(([y,w,d,z=0],j)=>{
 for(let i=0;i<=n;i++){
 let a=2*pi*i/n,r=1+pleat*cos(8*a)+jitter*(.47*sin(5*a+1.4*j)+.53*cos(3*a-j)),k=v.length/3
 v.push(w*r*sin(a),y,z+d*r*cos(a));uv.push(i/n,j/(rows.length-1))
 if(i*j)f.push(k-n-2,k-n-1,k,k-n-2,k,k-1)
 }})
 return mesh(v,f,uv)
}
const crag=rings([[-.93,.02,.02],[-.59,.88,.84],[.07,.95,1],[.64,.73,.69],[.91,.37,.41],[.96,.01,.01]],10,.27)
const tuft=rings([[-.52,.03,.04],[-.39,.98,.92],[-.2,.77,.74],[-.16,.91,.85],[.08,.49,.48],[.12,.64,.65],[.51,.01,.01]],13,.32)
const crown=rings([[-.97,.02,.01],[-.47,.95,.75],[.14,.93,.97],[.63,.72,.76],[1,.03,.02]],14,.32)
const leaf=rings([[-.5,.01,.01],[-.34,.85,.68],[.1,1,.94],[.37,.57,.54],[.5,.02,.01]],8,.13)
const head=rings([[-.165,.019,.023,.043],[-.138,.57,.54,.29],[-.085,.79,.8,.14],[-.013,.97,1],[.053,.98,1],[.123,.85,.86],[.173,.39,.51],[.18,.01,.02]],18)
const tunic=rings([[-.16,.14,.11],[-.145,.24,.18],[.1,.206,.16],[.17,.193,.15],[.38,.238,.177],[.514,.26,.149],[.57,.184,.131],[.595,.08,.078]],24,.017,.032)
const wolf=rings([[-.89,.02,.02],[-.7,.24,.29],[-.38,.318,.405],[.06,.29,.345],[.39,.226,.235],[.66,.25,.304],[.85,.13,.17],[.9,.01,.01]],16,.032)
const horse=rings([[-.94,.01,.01],[-.78,.312,.34],[-.54,.417,.457],[-.12,.414,.424],[.32,.38,.39],[.61,.413,.437],[.88,.269,.32],[.99,.01,.01]],24,.012)
function blades(){
 let v=[],uv=[],f=[]
 for(let i=0;i<7;i++){
 let a=i*2.4,w=.12+rand()*.13,r=.35+rand()*.55,h=.46+rand()*.54
 for(let j=0;j<=2;j++){
 let t=j/2,k=v.length/3
 for(let s of [-1,1]){
 let x=r*(.4+t*t),z=w*s*(1-t)
 v.push(x*cos(a)-z*sin(a),t*h-.5,x*sin(a)+z*cos(a));uv.push((s+1)/2,t)}
 if(j)f.push(k-2,k-1,k,k-1,k+1,k)
 }}
 return mesh(v,f,uv)
}
const reed=blades()
const chamfer=new T.BoxGeometry(1,1,1,3,3,3)
let p=chamfer.attributes.position,n=chamfer.attributes.normal
for(let i=0;i<p.count;i++){
 let a=V().fromBufferAttribute(p,i),b=a.clone()
 for(let key of ['x','y','z'])b[key]=Math.sign(a[key])*.459
 let normal=V(...a.toArray().map(x=>Math.abs(x)>.45?Math.sign(x):0)).normalize()
 b.addScaledVector(normal,.041);p.setXYZ(i,b.x,b.y,b.z);n.setXYZ(i,normal.x,normal.y,normal.z)
}
let foliage=new Set([0x263f32,0x314b2c,0x213d32,0x304a32,0x405838,0x52693b,0xc1d2d6,0x304734])
let grass=new Set([0x6b7539,0x515329,0x616936,0x888145,0xb69442,0x556835])
function form(p,g,m,w,h,d){
 if(!p){
 if(g===cone&&foliage.has(m))return tuft
 if(g===cone&&grass.has(m))return reed
 if(g===rock&&w>.48)return m===0x49723a||m===0x464270?crown:crag
 }
 if(g===cube&&Math.min(w,h,d)>.062&&Math.max(w,h,d)<Math.min(w,h,d)*14&&Math.max(w,h,d)<16)return chamfer
 return g
}
function finish(m,g){
 if(!g.attributes.uv||!m.isMeshStandardMaterial||m.map||m.transparent)return
 m.map=g===tuft||g===reed||g===crown?grain:fine
 if(g===reed)m.side=T.DoubleSide
}
function land(g,m){
 let p=g.attributes.position,uv=[]
 for(let i=0;i<p.count;i++)uv.push(p.getX(i)/5,p.getZ(i)/5)
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 m.map=soil;m.bumpMap=soil;m.bumpScale=.018
}
// A camera-local meadow. Rebuild only on crossing a four metre cell.
let patch,last='',dummy=new T.Object3D()
function meadow(){
 if(patch)patch.visible=high&&!below
 if(!high||below)return
 let x=Math.round(P.x/4)*4,z=Math.round(P.z/4)*4,key=x+','+z
 if(last===key)return
 last=key
 if(!patch){
 patch=new T.InstancedMesh(reed,new T.MeshStandardMaterial({side:T.DoubleSide,roughness:1}),900)
 patch.frustumCulled=false;patch.receiveShadow=true;S.add(patch)}
 patch.count=0
 for(let i=x-15;i<x+15;i++)for(let j=z-15;j<z+15;j++){
 let f=sin(i*72.153+j*34.11)*4567.89,t=f-Math.floor(f),a=i+t,b=j+Math.abs(sin(f))
 if(t<.21||road39(a,b,3.8)||shore39(a,b)<12||blockedWild(a,b,.05)||clear55(a,b,16))continue
 let inner=Math.max(Math.abs(a),Math.abs(b))<144
 if(inner&&(Math.abs(a)<9||Math.abs(b)<6||Math.hypot(a,b)<37))continue
 let l=region39(a,b),y=height39(a,b)
 if(!inner&&Math.hypot(l.x-a,l.z-b)<28)continue
 let h=.11+.28*t*t
 dummy.position.set(a,y+h*.42-.055,b);dummy.scale.set(.18,h,.18);dummy.rotation.y=f;dummy.updateMatrix()
 patch.setMatrixAt(patch.count,dummy.matrix)
 patch.setColorAt(patch.count++,new T.Color(inner?0x818643:l.tint).multiplyScalar(.48+t*.55))
 }
 patch.instanceMatrix.needsUpdate=true;if(patch.instanceColor)patch.instanceColor.needsUpdate=true
}
const cask=rings([[-.5,.01,.01],[-.5,.9,.9],[-.24,.98,.98],[0,1,1],[.26,.98,.98],[.5,.9,.9],[.5,.01,.01]],20,0,.014)
const shroud=rings([[-.61,.41,.37],[-.46,.38,.33],[.03,.312,.304],[.31,.405,.38],[.48,.36,.28],[.56,.21,.2]],24,.035,.11)
const shell67=rings([[-.55,.01,.01],[-.48,.26,.21],[-.26,.398,.337],[.07,.445,.411],[.37,.34,.341],[.55,.18,.17],[.59,.01,.01]],18,.03,.024)
const low=new Map([[tuft,cone],[crown,rock],[crag,rock],[chamfer,cube]])
function range(o,d){
 if(o.geometry===reed){o.visible=d<(high?19600:8100);return}
 if(!o.userData.full&&low.has(o.geometry))o.userData.full=o.geometry
 if(o.userData.full)o.geometry=d<(high?12100:4096)?o.userData.full:low.get(o.userData.full)
}
return {range,cask,shroud,shell67,form,finish,land,meadow,head,tunic,wolf,horse,leaf,grain,fine,soil}
}
function drape67(parent,m,height){
 const v=[],f=[],uv=[]
 for(let j=0;j<=8;j++)for(let i=0;i<=16;i++){
 let a=i/8-1,t=j/8,k=v.length/3
 v.push(a*(.212+.079*t),-height*t+.026*sin(i*4)*t**5,-.065-.092*t+.068*a*a+.023*cos(i*1.62+t))
 uv.push(i/16,t)
 if(i*j)f.push(k-18,k-17,k,k-18,k,k-1)}
 let g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(f);g.computeVertexNormals()
 let o=shape(parent,g,m,0,0,0,1,1,1)
 o.material=o.material.clone();o.material.side=T.DoubleSide;o.material.map=craft.grain
}
function detail67(t){
 let p=t.o
 for(let s of [-1,1]){
 for(let j=0;j<4;j++)orb(p,gold,s*.43,.085+.15*j,.41,.022,.022,.014)
 box(p,iron,0,.067,s*.381,1.27,.075,.039)
 box(p,iron,s*.615,.31,0,.056,.11,.72)
 for(let j=0;j<3;j++)box(p,brown,0,.156+j*.15,.375,1.2,.011,.009)}
 box(p,black,0,.515,.438,.038,.061,.011)
 for(let i=-3;i<=3;i++){
 let a=i*.32
 box(t.lid,wood,0,.106+.18*cos(a),.37+.37*sin(a),1.23,.054,.137,a*.61)
 for(let s of [-1,1])box(t.lid,iron,.43*s,.13+.18*cos(a),.37+.37*sin(a),.094,.046,.14,a*.61)}
 cast52(t.lid);cast52(p)
}
