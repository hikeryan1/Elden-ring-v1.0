let scene68=null
const second68=typeof location!=='undefined'&&new URLSearchParams(location.search).has('story')
function fists68(){return !!g.exile68&&!bag60.extra&&blade()===0}
function guard68(){return !g.exile68||bag60.guard!=='kite'}
function hands68(s,hand,shoulder,attack,tuck){
 if(!fists68()||cast37||drink29>=0||riding)return
 let side=guard68()||heavy32||!(cut43%2)?1:-1
 let power=sin(pi*clamp((attack-.15)/.64,0,1))**2
 let p=s===side?power:0
 hand.set(s*(.255-.12*p),1.35+.06*s+p*(heavy32?.12:-.09),-.32-.31*p)
 hand.lerp(V(s*.35,1.17,-.24),tuck)
 hand.sub(shoulder).clampLength(.16,.655).add(shoulder)
 if(s>0)hero.arm.position.copy(hand)
 else sceneFist68.position.copy(hand)
}
function interface68(){
 let f=fists68()
 hero.shield.visible=guard68()
 if(hero.blade.parent)hero.blade.visible=!f
 sceneFist68.visible=!guard68()
 if(!guard68()&&!f)sceneFist68.position.copy(hero.shield.position)
 $('special37').hidden=f
 $('quick37').hidden=!unlocked37(selected37())
 $('guard68').disabled=!guard68()
 $('punch68').textContent=f?'Punch':'Strike'
 $('heal68').disabled=!flasks()
}
function init68(){
 $('storyslot68').onclick=()=>{let url=new URL(location.href);if(second68)url.searchParams.delete('story');else url.searchParams.set('story','1');location.href=url.href}
 $('storyslot68').textContent=second68?'Return to original save':'Story save · Separate progress'
 $('replay72').onclick=replayFilm72
 if(!g.first68)return
 let old=bag60.suit
 bag60.suit='knight';gear();bag60.suit=old
 cellar(true);paused=true;push=1;hero.root.visible=hero.shield.visible=hero.blade.visible=true
 doors.forEach((o,i)=>o.rotation.y=(1-2*i)*pi/2)
 document.querySelector('main').hidden=true
 $('film68').hidden=false
 $('skip68').onclick=end68
 let seal=group(0,0,0,vault),flare=new T.PointLight(0xffaa45,0,7)
 vault.add(flare)
 let material=new T.MeshBasicMaterial({color:0x97ecff,side:T.DoubleSide,transparent:true,blending:T.AdditiveBlending,depthWrite:false})
 for(let j=0;j<3;j++){
 let halo=group(0,0,0,seal)
 shape(halo,new T.TorusGeometry(1,.017,6,64),material,0,0,0,1,1,1)
 for(let i=0;i<16;i++){
 let a=i*pi/8
 box(halo,material,.91*sin(a),.91*cos(a),0,.026,i%2?.085:.18,.022,0,0,-a+.39)}
 cast52(halo)}
 scene68={t:0,seal,flare,material}
 $('film68').onpointerdown=()=>sound()
 set72(scene68);scene68.grip=orb(scene68.props,iron,0,0,0,.217,.157,.16);scene68.grip.visible=false;film72(.001);$('shade68').style.opacity=.86
}
function end68(){
 if(!scene68)return
 cleanup72(scene68);let {seal,flare}=scene68
 scene68=null;runW=stepW=0;seal.removeFromParent();flare.removeFromParent()
 seal.traverse(o=>{if(o.isMesh)o.geometry.dispose()})
 $('film68').hidden=true;document.querySelector('main').hidden=false
 foe.blade.quaternion.identity();hero.blade.quaternion.identity()
 hero.root.rotation.set(0,0,0);hero.root.scale.setScalar(1)
 heavy32=false;cut43=0;neck29.rotation.set(0,0,0)
 if(replay72)return
 delete g.first68;g.exile68=true;g.hunt=0
 revive30();pause(false);animateHero(.016,0,0);store30()
 say('A century later · Punch with K or Heavy with H. Tap Quests or press T to find your first weapon.',9)
 draw()
}
function frame68(dt){
 let q=scene68,t=q.t+=dt
 if(t>=21)return end68()
 const ramp=(start,d)=>{let u=clamp((t-start)/d,0,1);return u*u*(3-2*u)}
 const cue=a=>t>=a&&t-dt<a
 let {seal,material,flare}=q
 clock=t
 $('caption68').textContent=t<3.6?'The Crown sent you beneath the bell tower with one order.':t<7?'Slay the Hollow Warden, imprisoned here for a thousand years.':t<10?'':t<13?'“They buried me alive and called it peace.”':t<16.6?'“Now sleep beneath my bell for a hundred years.”':t<19.2?'ONE HUNDRED YEARS LATER':'RAVENBROOK'
 $('shade68').style.opacity=Math.max(1-ramp(0,1),ramp(15.6,1.1)-ramp(18.4,1.6))
 if(t>=18.4){
 if(!q.awake){
 q.awake=true;cellar(false);gear();P.set(0,0,18);hero.blade.visible=hero.shield.visible=false;sceneFist68.visible=true;sceneFist68.position.set(-.49,1.04,-.24)
 fx40('bell',.55,.65);groundActors39();terrain39();sky.position.copy(P)}
 let rise=ramp(18.7,2.25)
 animateHero(Math.max(.001,dt),0,0);hero.blade.visible=hero.shield.visible=false
 hero.body.rotation.x=1.45*(1-rise)
 hero.body.position.y=.32*(1-rise);neck29.rotation.x=.3*(1-rise)
 C.position.set(2.8*(1-rise),1.25+rise,19.2+rise*3);C.lookAt(0,.42+rise*.95,17.6)
 R.render(S,C);return
 }
 let run=ramp(2.45,2.5),fall=ramp(9.6,1.15),curse=ramp(12,3.4)
 let contacts=[5.18,6.96,9.32],i=t<6.1?0:t<8?1:2,a=contacts[i],delta=t-a
 let press=ramp(a-.51,.51)-ramp(a+.22,.55)
 let recoil=ramp(a+.16,.27)-ramp(a+.43,.44)
 P.set(.04,curse*.94,-4-7.35*run-.21*press+.32*recoil+fall*2.45)
 A.set(0,0,-17+2.69*run+.23*press-.18*recoil)
 let stride=t>2.45&&t<4.95?dt*3.1:0
 runW=stride?.78:0;stepW=t*7
 atk=delta<-.83||delta>.86?0:1-ramp(a-.83,1.66)
 cut43=[0,1,3][i];heavy32=i===2
 action=['Crosscut','Impale','Bell breaker'][i]
 phase=[.65,.89,1.15][i]+delta
 if(t<4.35||t>10.45){action=t>10.45?'Bell breaker':'';phase=ramp(10.45,1.87)*.93}
 poseW(dt);animateHero(Math.max(.001,dt),0,-stride)
 hero.blade.visible=true
 waist.rotation.x+=.35*recoil+.38*fall-.72*curse
 neck29.rotation.x=-.26*curse
 let contact=V([.03,-.08,.1][i],[1.57,1.31,1.86][i],-12.73)
 function bind(blade){if(!blade.parent)return
 let h=blade.getWorldPosition(V()),parent=blade.parent.getWorldQuaternion(new T.Quaternion()).invert()
 let dir=contact.clone().sub(h).normalize().applyQuaternion(parent)
 blade.quaternion.slerp(new T.Quaternion().setFromUnitVectors(V(0,0,-1),dir),press)}
 foe.blade.quaternion.identity()
 bind(hero.blade);bind(foe.blade)
 $('caption68').textContent=''
 if(cue(a-.34))fx40('blade0',.64,.82)
 if(cue(a))fx40('clang',.95,1.18-i*.17)
 if(cue(10.1))fx40('brute',.52,.63)
 if(cue(12))fx40('magic',.85,.56)
 if(cue(15.45))fx40('bell',.92,.48)
 let flash=delta<0?0:Math.exp(-delta*10)
 flare.position.copy(contact);flare.intensity=4+flash*67
 for(let [j,s] of sparksW.entries()){
 s.visible=delta>=0&&delta<.47
 if(s.visible)s.position.copy(contact).add(V(4*sin(j*42),1+j%6-13*delta,4*cos(j*42)).multiplyScalar(delta))}
 seal.visible=t>=11.8
 if(seal.visible){
 seal.position.copy(P);seal.position.y+=1
 material.opacity=ramp(11.8,.58)
 seal.children.forEach((o,j)=>{o.rotation.set(pi/2+.7*sin(t*2+j),t+j,t*1.8);o.scale.setScalar((2.4+.3*j)*(1-.72*curse)*(1-ramp(15.5,.8)))})
 flare.color.setHex(0x60cfff);flare.position.copy(seal.position);flare.position.x+=.7;flare.intensity=20+curse*54}
 let shake=.105*flash*sin(82*t),aspect=Math.min(1,C.aspect/1.35)
 if(t<4.3){C.position.set(1.1+run*2,2.1,Math.min(6,P.z+4.2));C.lookAt(0,1.83,-14)}
 else if(t<10.5){C.position.set((4.25+.56*cos(t*2))/aspect,1.23+.63*sin(t)+shake,-11.9+sin(t*1.6));C.lookAt(0,1.52,-12.78)}
 else if(t<12.7){C.position.set(-1.7,1.41,-11);C.lookAt(0,2.61,-14)}
 else{C.position.set(4*cos(t*.68)/aspect,2+curse*2.5,P.z+4*sin(t*.68)/aspect);C.lookAt(0,1.05+P.y,P.z)}
 R.render(vault,C)
}

function speech60(name,msg){
if(!window.speechSynthesis||!window.SpeechSynthesisUtterance||!level40||document.hidden)return
try{
let line=new SpeechSynthesisUtterance(msg),seed=Array.from(name).reduce((s,c)=>s+c.charCodeAt(0),0)
let voices=speechSynthesis.getVoices().filter(v=>v.lang.startsWith('en'))
if(voices.length)line.voice=voices[seed%voices.length]
line.lang=line.voice?.lang||'en-US';line.rate=.93+seed%5*.024;line.pitch=.89+(seed%7)*.035;line.volume=level40===1?.5:.9
speechSynthesis.speak(line)
}catch{}}


function render60(note='',event63){
let b=bag60,eq=tab60==='Equipment',ids=owned60(),w=worn60()
let out='<h3>'+tab60+'</h3><p>'+g.coins+' coins　◆ '+b.ore+' smithing stones　✦ '+(g.seeds62||0)+' Golden Seeds<br>Attack '+damage()+'　Armor '+armor()+'%　HP '+hp+'/'+maxHP()+'<br>Flask +'+heal60()+' HP　·　'+b.herbs+' herbs picked　·　'+(3-b.herbs%3)+' until +3 HP</p><small role="status">'+note+'</small>'
function tile(id,action,label=''){
let title=id[0]==='t'&&!stock60[id]?charms32[+id[1]]:name60(id)
return '<button '+(action?'data-'+action+'="'+id+'"':'disabled')+' class="'+(w.includes(id)?'worn':'')+'">'+(w.includes(id)?'✓ ':'')+title+(rank60(id)?' +'+rank60(id):'')+'<span>'+describe60(id)+'</span>'+label+'</button>'}
if(vendor60){
let forge=vendor60.smith
out+='<p>'+vendor60.name+' · '+vendor60.line+'</p><div class=rack>'
if(forge){
for(let id of w.slice(0,3)){
let n=rank60(id)
if(id!=='wrap'&&ids.includes(id))out+=tile(id,n<5?'forge':'',n===5?'Max level':'Temper · '+(1+n)+' stones')}
}else{
for(let [id,c] of Object.entries(vendor60.stock))out+=tile(id,ids.includes(id)?'':'buy',ids.includes(id)?'Owned':c+' coins')
out+=ammo71()+'<button data-buy="ore">Smithing stone · 22 coins</button>'}
out+='</div>'
}else{
let rows=[],add=(id,name,group,icon,desc,stats,buttons='',on=false,count)=>rows.push({id,name,group,icon,desc,stats,buttons,on,count})
for(let id of [...new Set(ids)]){
let t=stock60[id]?.[1]||(id[0]==='t'?'Talisman':'Sword'),i=stock60[id]?.[3]??+id.slice(1),weapon=['Sword','Wand','Bow'].includes(t),q=id==='kite'?22:id[0]==='t'?i+8:null
let title=id[0]==='t'?charms32[i]:name60(id),on=w.includes(id)
let desc=weapon?(stock60[id]?({rod:'Casts piercing frost needles.',staff:'Channels a burst of cinders.',bow:'Fires a spread of arrows.',fang:'A narrow blade for fast thrusts.',cleave:'A heavy blade forged in the kiln.',star:'A blade that splits starlight.'})[id]:smith36.descriptions[i]):({Armor:'Worn on the body. Protection reduces incoming damage.',Shield:'Raise to block a blow or time a perfect guard.',Talisman:'Its effect lasts while worn. Only one talisman can be active.'})[t]
let stats=describe60(id)+(weapon?'<br>'+speed32[i]+' s per strike'+(t==='Bow'?'<br>1 arrow · Volley costs 5':t==='Wand'?'<br>Magic · 10 light / 18 heavy / 30 special':''):'')+(q!=null?'<br>'+details37(q):'')
add(id,title+(rank60(id)?' +'+rank60(id):''),weapon?'Weapons':t,t,desc,stats,(on?'':'<button data-wear="'+id+'">Equip</button>')+(q!=null?quick(q):''),on)}
function quick(i){return i===selected37()?'<small>Quick item · N</small>':'<button data-quick="'+i+'">Set quick item</button>'}
for(let i=11;i<31;i++)if(i!==22&&!weapon39(i)&&unlocked37(i))add('q'+i,smith36.labels[i],'Relics',i===11?'Flask':i===21?'Coin':'Relic',i===11?'Drink to restore '+heal60()+' HP. Rest at Grace to refill.':smith36.descriptions[i],details37(i),quick(i),selected37()===i,i===11?heals+'/'+flasks():i===21?g.coins:null)
if(b.ore)add('ore','Smithing stone','Supplies','Material','Bring these stones to a blacksmith to improve equipped gear.','Held · '+b.ore,'',false,b.ore)
if(g.seeds62)add('seed','Golden Seed','Supplies','Seed','Spend one seed at Grace to gain a permanent flask charge.','Capacity · '+flasks(),'',false,g.seeds62)
if(b.herbs)add('herb','Healing herbs','Supplies','Herb','Mistleaf and Sunbell strengthen your flask automatically every three picks.',(3-b.herbs%3)+' until next upgrade','',false,b.herbs)
rows66(add)
let extra='<button data-inspect60>View relics in 3D</button><details><summary>Treasure trails</summary>'
loot32.forEach((r,i)=>{if(!g.found.includes(i))extra+='<button data-hunt="'+i+'">'+r[2]+' · '+r[3]+'</button>'})
if(!window.satchel63)out+=rows.map(x=>'<details><summary>'+x.name+'</summary>'+x.desc+' '+x.stats+x.buttons+'</details>').join('')+extra;else return window.satchel63($('body60'),rows,tab60,'HP '+hp+' / '+maxHP()+'　 Attack '+damage()+'　 Armor '+armor()+'%　 Coins '+g.coins+'　 Arrows '+(g.arrows71||0),extra+'</details>',event63)}
$('body60').innerHTML=out}

function maxMP71(){return 60+20*(g.magic71||0)}
function ammo71(){return '<button data-buy="arrows" '+(g.coins<20?'disabled':'')+'>5 arrows · 20 coins　Held '+(g.arrows71||0)+'</button>'}
function buy71(){
 if(g.coins<20)return
 g.coins-=20;g.arrows71=(g.arrows71||0)+5;store30();fx40('coins',.4)
}
function upgrade71(){
 if(!resting38||g.coins<300)return
 g.coins-=300;g.magic71=(g.magic71||0)+1;g.mp71=maxMP71()
 store30();chime();book()
}
function pay71(special,heavy){
 let bow=bag60.extra==='bow',cost=bow?(special?5:1):special?30:heavy?18:10
 if(bow){
 if((g.arrows71||0)<cost){say('Need '+cost+' arrow'+(cost>1?'s':'')+' · Buy 5 for 20 coins at a merchant');return false}
 g.arrows71-=cost
 }else{
 if(g.mp71<cost){say('Need '+cost+' magic · Rest at Grace');return false}
 g.mp71-=cost
 }
 store30();return true
}
function weapon71(id,v){
 let ranged=['rod','staff','bow'].includes(id)
 return Math.round(v*(ranged?.39:.57))+rank60(id)*(ranged?5:7)+g.ranks[2]*2+(g.charm===5?8:0)
}
function hud71(){
 let ranged=ranged60()
 $('mp71').style.width=100*g.mp71/maxMP71()+'%'
 $('mana71').textContent='Magic '+g.mp71+'/'+maxMP71()+'　Arrows '+(g.arrows71||0)
 $('aim71').hidden=!ranged||dead
 if(ranged){
 let u=aim71().clone().project(C)
 $('aim71').style.left=(50+50*u.x)+'%';$('aim71').style.top=(50-50*u.y)+'%'
 }
}
function thin71(){
 // Keep original pickup IDs and random placement, even for legacy saves.
 let flowers=finds60.filter(t=>['Mistleaf','Sunbell'].includes(t.type)),trees=finds60.filter(t=>t.type==='Golden Seed')
 let keep=new Set([trees[2],trees[5],trees[8],flowers[5],...flowers.slice(24).filter((_,i)=>i%6===2)])
 for(let t of [...flowers,...trees])if(!keep.has(t)){
 t.o.removeFromParent();finds60.splice(finds60.indexOf(t),1)}
}
function muzzle71(){return V(P.x,P.y+1.32+(riding?.85+air:0),P.z)}
function vector71(){return V(sin(cam)*cos(pitch),-sin(pitch),-cos(cam)*cos(pitch))}
function aim71(){return muzzle71().addScaledVector(vector71(),18)}
function fire60(offset=0,special=false){
let dir=cam+offset;face=cam;hit=true
let bow=bag60.extra==='bow',ice=bag60.extra==='rod',speed=bow?31:ice?24:19
let o=group(...muzzle71().toArray(),below?vault:S)
o.rotation.set(-pitch,-dir,0,'YXZ')
if(bow){box(o,wood,0,0,0,.038,.038,1);shape(o,cone,iron,0,0,-.55,.094,.22,.094,-pi/2)}
else{shape(o,needle59,ice?ice31:fireW,0,0,0,.19,.19,.48);orb(o,hot,0,0,-.24,.099,.099,.22)}
let velocity=vector71().applyAxisAngle(V(0,1,0),-offset).multiplyScalar(speed)
missiles60.push({o,velocity,t:bow?1.15:1.42,power:Math.round(strike32()*(special?(bow?.71:.89):1)),ice})
if(!offset)fx40(bow?'blade1':'magic',.41,1.5)}
function fly60(dt){
for(let j=missiles60.length-1;j>=0;j--){
let s=missiles60[j],p=s.o.position
s.t-=dt
for(let k=0;k<3&&s.t>0;k++){
p.addScaledVector(s.velocity,dt/3)
if(blocked(p.x,p.z,.09)||p.y<(below?0:height39(p.x,p.z))||below&&p.y>8){s.t=0;break}
if(below&&fight&&enemyHP&&Math.hypot(p.x-A.x,p.z-A.z)<1.03&&p.y>A.y&&p.y<A.y+3.6){
s.t=0;enemyHP=Math.max(0,enemyHP-s.power);fx40('clang',.5);if(!enemyHP)fell30()}
if(!below)for(let m of mobs){
 if(!m.hp||m===keeper33&&!(g.trail33>=2))continue
 let a=m.o.position
 if(Math.hypot(p.x-a.x,p.z-a.z)>(m.elite?.96:.61))continue
 let h=(m.avatar?2.15:[1.37,2.35,2.6,1.05][m.k]||2)*m.o.scale.y
 if(p.y<a.y-.05||p.y>a.y+h)continue
 prize(m,s.power);if(s.ice&&!m.elite)m.slow37=.84;s.t=0;break}}
if(s.t<=0){s.o.removeFromParent();missiles60.splice(j,1)}}}

const replay72=typeof location!=='undefined'&&new URLSearchParams(location.search).has('replay')
function replayFilm72(){
 let url=new URL(location.href);url.searchParams.set('replay','1');location.href=url.href
}
function start72(){
 let q=scene68;if(!q||q.started)return
 q.started=true;$('begin72').hidden=true;sound()
 if(audio&&window.music72){
 let zero=audio.currentTime+.25
 for(let [i,clip] of window.music72.entries()){
 audio.decodeAudioData(Uint8Array.from(atob(clip),c=>c.charCodeAt(0)).buffer).then(buf=>{
 if(scene68!==q)return
 let src=audio.createBufferSource(),gain=audio.createGain()
 src.buffer=buf;gain.gain.value=[.42,1,1][i];src.connect(gain);gain.connect(master40)
 let at=zero+[0,.5,50][i],offset=Math.max(0,audio.currentTime-at)
 if(offset<buf.duration){src.start(Math.max(at,audio.currentTime),offset);q.audio.push(src)}
 }).catch(()=>{})}}
}
function command72(k){
 let q=scene68
 if(k==='escape')return end68()
 if(!q.started)return start72()
 if(!q.duel||q.lock>0)return
 if(k==='i'){dodge=.61;q.lock=.64;fx40('walk2',.6)}
 if(k==='k'||k==='h'){heavy32=k==='h';cut43=q.swings++%4;atk=1;q.lock=heavy32?.85:.52;fx40('blade0',.6)}
}
function set72(q){
 q.time=0;q.audio=[];q.lock=q.swings=q.hits=q.parries=0
 let hall=q.hall=new T.Scene(),king=group(0,.52,-3,hall),rig=q.king=town35.figure(king,9,'Elder',0x572037)
 hall.background=new T.Color(0x100d11);hall.fog=new T.FogExp2(0x1e1720,.048)
 hall.add(new T.HemisphereLight(0xffe0bd,0x957062,1.35))
 let lamp=q.lamp=new T.PointLight(0xffb85d,24,10);hall.add(lamp);lamp.position.set(1.4,2.9,-1)
 box(hall,floorMat,0,-.16,0,18,.32,24);box(hall,masonry,0,4,-6,18,9,.7)
 box(hall,red,0,.02,4,2.65,.04,12)
 for(let j=0;j<3;j++)box(hall,stone,0,.09+.165*j,-3,5-j,.18,4-j*.48)
 box(hall,wood,0,2,-3.48,1.43,3,.29);box(hall,red,0,1.99,-3.29,1.19,2.8,.12)
 for(let side of [-1,1]){
 box(hall,gold,side*.71,2,-3.4,.09,3.2,.28)
 box(hall,red,side*2.7,4,-5.55,1.74,6,.05)
 for(let j=0;j<6;j++){
 let x=side*(2.1+j*.14),z=-3+j*1.37
 post(hall,stone,side*4,3,z,.48,6,.48)
 post(hall,brass72(),x,.61,z,.058,1.22,.058)
 post(hall,cloth60,x,1.31,z,.066,.27,.066)
 orb(hall,hot,x,1.5,z,.047,.114,.047)}}
 function brass72(){return gold}
 post(rig.head,gold,0,.258,0,.162,.06,.162)
 for(let j=0;j<9;j++)shape(rig.head,cone,gold,.14*sin(j*.698),.34,.14*cos(j*.698),.047,.163,.047)
 let stairs=q.stairs=new T.Scene();stairs.background=new T.Color(0x100e0c)
 stairs.add(new T.HemisphereLight(0x98abdb,0x63493d,.65))
 for(let i=-8;i<41;i++){
 let a=i*.17
 box(stairs,stone,2.8*sin(a),-.16*i-.14,2.8*cos(a),.95,.28,2.8,0,a)
 box(stairs,masonry,4.42*sin(a),1-.16*i,4.42*cos(a),.83,5,.5,0,a)
 box(stairs,brass72(),4.14*sin(a),1.2-.16*i,4.14*cos(a),.29,.29,.04,0,a,.785)}
 post(stairs,stone,0,-1,0,1.32,14,1.32)
 let torch=q.torch=group(0,0,0,stairs)
 post(torch,wood,0,.21,0,.034,.68,.034);post(torch,iron,0,.53,0,.08,.18,.08)
 orb(torch,light,0,.74,0,.092,.22,.093)
 let fire=q.fire=new T.PointLight(0xff9136,19,8);torch.add(fire);fire.position.y=.85
 let props=q.props=group(0,0,0,vault),link=new T.TorusGeometry(.102,.023,5,10)
 q.links=[]
 for(let s of [-1,1])for(let j=0;j<28;j++){
 let o=shape(props,link,iron,s*(.56+j*.159),1.16+j*.09-.65*sin(j*pi/28),-17-j*.057,1.2,.8,1,j*pi/2,0,.44)
 q.links.push([o,o.position.clone(),s,j])}
 q.bits=Array.from({length:44},(_,i)=>shape(props,rock,[iron,gold,stone][i%3],0,0,0,.07,.12,.045))
 q.eye=new T.PointLight(0xff450d,0,4);props.add(q.eye);q.eye.position.set(0,2.9,-16.4)
 q.ruin=group(0,0,0,hall)
 for(let i=0;i<48;i++)shape(q.ruin,rock,i%3?stone:0x4a5c31,3*sin(i*12),.13,i%9-4,.19,.38,.31,0,i,i)
 for(let j=0;j<32;j++){
 let z=j*.25-4,x=(j%2?1:-1)*(1.45+.9*sin(j*5))
 limb62(q.ruin,0x42512b,[x,0,z],[x+.32,.5,z],.043)
 for(let a of [-1,1])shape(q.ruin,craft.leaf,0x61773b,x+.25+a*.14,.39,z,.11,.47,.14,0,j,a*.97)}
 q.ruin.visible=false
 let crypt=q.crypt=new T.Scene();crypt.background=new T.Color(0x101820);crypt.add(new T.HemisphereLight(0xaddfff,0x938065,1.5))
 box(crypt,floorMat,0,-.17,0,16,.32,16);box(crypt,masonry,0,2,-4,14,5,.6)
 for(let s of [-1,1]){
 post(crypt,stone,2*s,2,-3,.38,5,.38)
 box(crypt,stone,2.7*s,.42,0,1,.84,2.65)
 for(let j=0;j<11;j++)box(crypt,stone,s*1.94*cos(j*.15),2+1.94*sin(j*.15),-3,.43,.33,.64,0,0,s*j*.15)}
 let blue=new T.PointLight(0xbddfff,31,9);blue.position.set(1,3,-1);crypt.add(blue)
 hall.add(hero.root);q.kingRoot=king
 $('begin72').hidden=false;$('begin72').onclick=start72
 $('duel72').onpointerdown=e=>{let k=e.target.dataset.move;if(k){e.preventDefault();command72(k)}}
}
function cleanup72(q){
 for(let s of q.audio)try{s.stop()}catch{}
 q.props.removeFromParent();$('duel72').hidden=true
 foe.body.position.setScalar(0);foe.shield.visible=true;foe.root.rotation.x=0
 hero.blade.scale.setScalar(1);hero.body.scale.setScalar(1);hero.root.visible=true
 hero.body.rotation.set(0,0,0);hero.body.position.setScalar(0)
 for(let s of sparksW)s.visible=false
 if(replay72){let url=new URL(location.href);url.searchParams.delete('replay');location.replace(url.href)}
}
function film72(dt){
 let q=scene68
 if(!q.started||document.hidden)return
 let t=q.time+=dt
 if(t>=74)return end68()
 clock=t;dt=Math.max(.001,dt)
 let r=(a,b)=>{let u=clamp((t-a)/(b-a),0,1);return u*u*(3-2*u)},cue=a=>t>=a&&t-dt<a
 let show=(stage,x,y,z,u,v,w)=>{C.position.set(x,y,z);C.lookAt(u,v,w);R.render(stage,C)}
 let caption=$('caption68')
 $('shade68').style.opacity=Math.max(1-r(0,1),r(59,60)-r(60,61),r(65,66)-r(66,67),r(73,74))
 if(t<13){
 caption.textContent=t<6?'“For a thousand years, that creature has slept beneath our kingdom.”':t<9?'“Last night, the bell rang.”':'“Go. Silence the Hollow Warden.”'
 P.set(0,0,.8);animateHero(dt,0,0)
 let kneel=1-r(9,12)
 hero.body.position.y=-.43*kneel;waist.rotation.x=-.42*kneel
 for(let l of limbsV2){
 let foot=V(.18*l.s,.12+.43*kneel,l.s>0?.12-.5*kneel:.14+.54*kneel),hip=V(.139*l.s,.88,0),knee=joint(hip,foot,V(0,-1,-1),.44)
 span(l.upper,hip,knee);span(l.lower,knee,foot);l.shoe.position.copy(foot)}
 let k=q.king;k.head.rotation.x=.15*sin(t*1.4);k.jaw.position.y=.05-.015*Math.abs(sin(t*14));k.limbs[0].arm.rotation.x=-1.14*r(8,10)
 q.lamp.intensity=30+sin(t*15)
 if(t<5)show(q.hall,2.8-t*.32,1.4+t*.19,4-t*.42,0,1.32,-1.6)
 else show(q.hall,.6-.12*(t-5),2.04,-1.44-.06*(t-5),0,2.09,-3)
 return}
 if(t<21){
 q.stairs.add(hero.root);let a=(t-13)*.61
 P.set(2.8*sin(a),-.16*a/.17+.07,2.8*cos(a));face=facing=pi/2-a
 animateHero(dt,dt*1.708*cos(a),-dt*1.708*sin(a));hero.shield.visible=false;hero.blade.visible=false
 q.torch.position.copy(hero.shield.getWorldPosition(V()));q.fire.intensity=18+2*sin(t*24)
 if(Math.floor(t*3)!==Math.floor((t-dt)*3))fx40('walk1',.43,.78)
 caption.textContent='THE BELL CELLAR'
 return show(q.stairs,3.1*sin(a+.96),P.y+1.56,3.1*cos(a+.96),P.x,P.y+1,P.z)}
 if(t<30){
 vault.add(hero.root);face=facing=0;P.set(0,0,11-r(21,25)*6)
 animateHero(dt,0,-dt);hero.shield.visible=hero.blade.visible=true
 doors.forEach((o,i)=>o.rotation.y=(1-2*i)*r(21,24)*1.57)
 if(cue(21.1))fx40('gate',.84,.56)
 caption.textContent=t<25?'':'THE HOLLOW WARDEN'
 A.set(0,0,-17);poseW(dt);foe.body.position.y=-.96*(1-r(26,29));pivotW.rotation.x=-.6*(1-r(26,29))
 q.eye.intensity=r(25,27)*6
 if(cue(26))call61(149,9)
 if(cue(28)){fx40('chain',1,.65);fx40('brute',.7,.52)}
 for(let [o,p,s,j] of q.links){
 let d=Math.max(0,t-28);o.position.copy(p);o.position.x+=s*d*sin(j)*2;o.position.y=Math.max(.08,p.y+d*(2+sin(j)*2)-6*d*d);o.rotation.z=.44+d*5}
 if(t<25)return show(vault,1,1.62,P.z+3,0,1,-12)
 return show(vault,2.2-r(25,28),1.1+1.24*r(25,28),-11.7-2*r(25,28),0,1.53+r(25,29),-17)}
 q.eye.intensity=0
 if(t<40.5){
 let local=t-30
 // Slow the last bind and recover before the control handoff.
 if(local>8.8&&local<9.85)local=9.32+(local-9.32)*.46
 dodge=local>7.35&&local<7.94?7.94-local:0
 q.t=local-dt;frame68(dt)
 return}
 if(t<50){
 q.duel=true;q.t=0;$('duel72').hidden=false
 let u=(t-40.5)%2.35
 q.lock-=dt;dodge=Math.max(0,dodge-dt);atk=Math.max(0,atk-dt/(heavy32?.85:.52))
 P.set(0,0,-11.35+sin(pi*dodge/.61)*1.1);A.set(0,0,-14.45)
 action='Crosscut';phase=Math.min(1.95,u);poseW(dt);animateHero(dt,0,0)
 if(t>48.9){
 let kick=sin(pi*clamp((t-48.9)/1.1,0,1)),leg=armorW[0].parts
 let hip=V(-.155,.87,.04),knee=V(-.155,.49+.45*kick,-.41*kick),foot=V(-.15,.12+.63*kick,-.91*kick)
 span(leg[0],hip,knee);span(leg[1],knee,foot);leg[2].position.copy(foot)
 A.z+=1.19*kick;waist.rotation.x+=.4*kick
 if(cue(49.45))fx40('hit',.8,.64)}
 if(atk>0&&atk<.55&&!q.landed){q.hits++;q.landed=true;fx40('clang',.7,1.1);q.flare.intensity=33}
 if(atk>.8)q.landed=false
 if(u>=.65&&u-dt<.65){if(dodge>.06){q.parries++;fx40('blade1',.4)}else{q.flare.intensity=40;fx40('hit',.58);q.lock=.32;atk=0}}
 q.flare.intensity*=Math.exp(-dt*7)
 foe.body.rotation.z=.13*q.flare.intensity/40
 caption.textContent='Strike K · Heavy H · Roll I　 |　 Hits '+q.hits+'　 Dodges '+q.parries
 return show(vault,3.4,2.3,-8.8,0,1.36,-13)}
 q.duel=false;$('duel72').hidden=true;foe.body.rotation.z=0
 if(t<60){
 let lift=r(53,56),fade=r(57.2,59.65)
 if(cue(50.1))fx40('clang',1,.59)
 if(cue(51.4))fx40('chain',.85,1.4)
 if(cue(54))fx40('magic',.9,.6)
 if(cue(59))fx40('bell',1,.46)
 caption.textContent=t<54.25?'“Your king condemned me to a thousand years of darkness.”':'“Let us see what a single century does to you.”'
 dodge=atk=0;action='Bell breaker';phase=.79+.49*r(50,51.5)
 P.set(0,lift*.98,-11.45-1.65*r(51,53.5));A.set(0,0,-14.43)
 poseW(dt);animateHero(dt,0,0)
 hero.shield.visible=false;hero.blade.visible=t<51.4
 foe.shield.visible=false;hero.body.scale.setScalar(1-fade)
 let grip=V(0,1.54+P.y,P.z),hand=foe.body.worldToLocal(grip.clone())
 let shoulder=V(-.355,1.4,0),elbow=joint(shoulder,hand,V(-1,-1,0),.5)
 let parts=armorW.find(l=>l.s<0).parts
 if(t>52){span(parts[3],shoulder,elbow);span(parts[4],elbow,hand);q.grip.visible=true;q.grip.position.copy(grip)}
 q.bits.forEach((o,i)=>{
 let d=Math.max(0,t-(i%2?50:51.4))
 o.visible=d>0;o.position.set(sin(i*8)*d,Math.max(.08,1.3+d*(i%6)-6*d*d),-11.7+cos(i*13)*d)
 o.rotation.set(i+d*3,i+d,i)
 if(t>57){o.position.set((.2+fade)*sin(i+t*4),P.y+i%9*.19+fade*2,P.z+(.2+fade)*cos(i+t*4));o.scale.setScalar(.09*(1-fade))}})
 q.seal.visible=t>53;q.material.color.setHex(0xa159ff);q.material.opacity=r(53,55)
 q.seal.position.copy(P);q.seal.position.y+=1
 q.seal.children.forEach((o,i)=>{o.rotation.set(t+i,t*.6,t);o.scale.setScalar((1.6+i*.32)*(1-fade))})
 q.flare.color.setHex(0x9847ff);q.flare.position.copy(grip);q.flare.intensity=12+lift*46
 return show(vault,4.7-3.5*r(54,59),1.65+lift,-11.9,0,1.5+lift,-13.33)}
 if(t<66){
 q.kingRoot.visible=false;q.ruin.visible=true;q.ruin.scale.y=.05+r(60,66)*3
 q.hall.children.forEach(o=>{if(o.isMesh&&o.geometry===cyl&&o.scale.y>5){o.rotation.z=Math.sign(o.position.x)*r(61,65)*.96;o.position.y=3-2*r(61,65)}})
 q.lamp.color.setHSL((t-60)*.28,.45,.61);q.lamp.intensity=30+17*cos(5*t)
 caption.textContent=t<65?'YEAR '+Math.floor(100*r(60,65)):'ONE HUNDRED YEARS LATER'
 return show(q.hall,1.3,2.3,5.7-.48*(t-60),0,1.45,-2)}
 q.crypt.add(hero.root);bag60.suit='wrap';if(!q.changed){gear();q.changed=true}
 hero.body.scale.setScalar(1);P.set(0,0,0);animateHero(dt,0,0)
 hero.shield.visible=hero.blade.visible=false;sceneFist68.visible=true
 let rise=r(66.5,71),look=r(70,71.5)-r(72,73)
 hero.body.rotation.x=1.53*(1-rise);hero.body.position.y=.31*(1-rise);neck29.rotation.x=-.48*look
 for(let l of limbsV2){
 let h=V(.28*l.s,1.05+.36*look,-.37-.16*look),a=V(.353*l.s,1.365,0),b=joint(a,h,V(l.s,-1,1),.33)
 span(l.sleeve,a,b);span(l.bracer,b,h);(l.s>0?hero.arm:sceneFist68).position.copy(h)}
 caption.textContent=t<69?'ONE HUNDRED YEARS LATER':'FALLEN KINGDOM   ·   THE CENTURY CURSE'
 show(q.crypt,2.1-rise*1.45,1.4+rise*.25,3.4-5.9*rise,0,.57+rise*.79,1-rise)
}
