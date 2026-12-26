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
 frame68(0)
}
function end68(){
 if(!scene68)return
 let {seal,flare}=scene68
 scene68=null;runW=stepW=0;seal.removeFromParent();flare.removeFromParent()
 seal.traverse(o=>{if(o.isMesh)o.geometry.dispose()})
 $('film68').hidden=true;document.querySelector('main').hidden=false
 foe.blade.quaternion.identity();hero.blade.quaternion.identity()
 hero.root.rotation.set(0,0,0);hero.root.scale.setScalar(1)
 heavy32=false;cut43=0;neck29.rotation.set(0,0,0)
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
 function bind(blade){
 let h=blade.getWorldPosition(V()),parent=blade.parent.getWorldQuaternion(new T.Quaternion()).invert()
 let dir=contact.clone().sub(h).normalize().applyQuaternion(parent)
 blade.quaternion.slerp(new T.Quaternion().setFromUnitVectors(V(0,0,-1),dir),press)}
 foe.blade.quaternion.identity()
 bind(hero.blade);bind(foe.blade)
 if(cue(2.7))call61(149,9)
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
