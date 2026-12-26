// Each row defines title, defense, metal, lining, helm, shoulder, chest and cloak length.
const sets75=[
 ['Furnace Vanguard',22,0x693a2f,0xff773d,0,0,0,.52],
 ['Winter Heron',15,0xb0dbea,0x4773a9,1,1,1,1],
 ['Stagheart Hide',14,0x68452d,0x96ac5a,2,2,2,.62],
 ['Abyss Diver',20,0x38777a,0xf1cb7e,3,3,3,0],
 ['Harvest Marshal',16,0x996331,0xffd073,4,4,4,.4],
 ['Veil of Mourning',12,0x50445f,0xc3ace5,5,1,5,1.04],
 ['Red Lion Bastion',24,0x852d29,0xe2b063,6,0,2,.92],
 ['Astral Oracle',17,0x36355f,0xbda5ff,7,3,5,1],
 ['Thornbound Rider',18,0x475c38,0xd2b474,8,2,4,.67],
 ['Moonless Cavalier',23,0x252945,0x798df2,9,1,0,1],
 ['Bronze Phalanx',19,0x996d46,0xe44832,6,4,1,.45],
 ['Northwind Scout',13,0x7797ad,0xd8efff,1,2,3,.73],
 ['Sepulchral Crown',27,0x393344,0xffd382,7,0,5,1.08],
 ['River Pilgrim',10,0x315961,0x72d2ba,5,4,4,.88],
 ['Saltstone Delver',18,0x756957,0xf0af57,3,0,0,0],
 ['Widow Guard',21,0x412840,0xe388ad,9,3,1,.9],
 ['Foxtrail Leathers',8,0x874225,0xf3c08b,8,4,2,.35],
 ['Iron Gate Watch',16,0x545e64,0x8dc3bd,0,3,4,.5],
 ['Sunroad Courier',11,0xb38648,0xffecad,4,1,3,.68],
 ['Old Forest Keeper',19,0x355340,0xb99e66,2,2,5,.96]
]
const arm75=i=>'armor'+i
function spec75(id){return id?.startsWith('armor')?sets75[+id.slice(5)]:null}
function award75(i){
 let id=arm75(i)
 if(!bag60.owned.includes(id)){bag60.owned.push(id);$('kitBtn60').textContent='C · Gear ✦'}
}
function init75(){
 sets75.forEach(([n,d],i)=>stock60[arm75(i)]=[n,'Armor',d])
 for(let i of legacy74.wins)award75(i)
 for(let i of legacy74.letters)award75(13+i)
 for(let p of traders60)if(p.stock)for(let j=0;j<4;j++)p.stock[arm75(j+16)]=[48,135,82,195][j]
 // Relocate after world generation to preserve the placement and IDs of other pickups.
 for(let t of finds60)if(t.type==='Chest'&&Math.hypot(t.x,t.z)<30){
 let [x,z]=t.loot==='knight'?[-33,14]:[31,31]
 for(let j=0;j<160;j++){
 let a=x+sin(j*2.4)*j*.1,b=z+cos(j*2.4)*j*.1
 if(Math.hypot(a,b)<31||blockedWild(a,b,1.35)||finds60.some(q=>Math.hypot(q.x-a,q.z-b)<4))continue
 t.x=a;t.z=b;t.o.position.set(a,height39(a,b),b);break}}
}
const worn75=[]
function outfit75(){
 for(let g of worn75){g.removeFromParent();for(let o of g.children)o.geometry.dispose()}
 worn75.length=0
 const part=p=>{let g=group(0,0,0,p);worn75.push(g);return g}
 let cloak=hero.cape.children[0]
 if(!cloak.userData.original75)cloak.userData.original75=cloak.material
 if(cloak.material!==cloak.userData.original75)cloak.material.dispose();cloak.material=cloak.userData.original75;cloak.scale.set(1,1,1)
 for(let k=0;k<4;k++){
 let spec=spec75(slot74(k));if(!spec)continue
 let [name,d,m,c,h,s,b,len]=spec
 if(k===0){
 let a=part(neck29)
 for(let o of plates60)if(o.parent===neck29)o.visible=false
 post(a,iron,0,.045,0,.185,.21,.18)
 orb(a,m,0,.23,0,.225,.232,.226)
 post(a,m,0,.165,0,.215,.267,.222)
 box(a,black,0,.214,-.214,.316,.065,.038)
 box(a,c,0,.249,-.212,.337,.02,.048)
 for(let j=-2;j<=2;j++)box(a,black,j*.043,.119,-.217,.014,.093,.021)
 if(h===0){post(a,m,0,.347,0,.242,.16,.241);box(a,c,0,.22,-.241,.035,.311,.02)}
 if(h===3){orb(a,c,0,.198,-.208,.146,.15,.062);orb(a,black,0,.198,-.226,.123,.125,.057);for(let j=-1;j<2;j++)box(a,m,j*.06,.198,-.284,.013,.208,.013)}
 if(h===4)shape(a,cone,m,0,.382,0,.446,.219,.442)
 if(h===5){shape(a,cone,m,0,.437,.066,.252,.417,.256,.35);orb(a,black,0,.181,-.218,.162,.152,.043);post(a,c,0,.035,0,.248,.086,.243)}
 if(h===6)for(let j=-4;j<=4;j++)orb(a,c,0,.234+.276*cos(j*.31),.287*sin(j*.31),.043,.123,.091)
 if(h===7)for(let j=0;j<9;j++)shape(a,cone,c,.223*sin(j*.698),.445,.223*cos(j*.698),.049,j%2?.24:.38,.048)
 for(let f of [-1,1]){
 if(h===1)for(let j=0;j<4;j++)orb(a,c,f*(.215+j*.028),.337+j*.044,.046+j*.05,.036,.144,.056,.41,0,-f*.42)
 if(h===2){box(a,c,f*.288,.44,0,.043,.487,.05,0,0,-f*.46);for(let j=0;j<3;j++)shape(a,cone,c,f*(.327+j*.053),.421+j*.084,0,.039,.21,.038,0,0,-f*1.06)}
 if(h===8)shape(a,cone,m,.157*f,.428,0,.092,.252,.083,0,0,-f*.32)
 if(h===9)shape(a,cone,c,f*.228,.368,.094,.076,.445,.112,.7,0,-f*.36)}
 }
 if(k===1){
 let a=part(chest);hero.cape.visible=len>0
 if(len){cloak.material=cloak.material.clone();cloak.material.color.set(c);cloak.scale.set(.74+d*.013,len,1)}
 for(let f of [-1,1]){
 let x=.388*f
 if(s===0)for(let j=0;j<3;j++)box(a,m,x+.035*j*f,1.53-j*.106,0,.403,.144,.5,0,0,-f*.16)
 if(s===1)for(let j=0;j<5;j++)orb(a,c,x+f*j*.042,1.517-j*.038,.063,.113,.06,.309,-.36,0,-f*.44)
 if(s===2)for(let j=0;j<7;j++)shape(a,rock,j%2?m:c,x+.145*f*sin(j),1.47+.04*cos(j*3),.198*cos(j),.116,.136,.12,j,0,j)
 if(s===3){orb(a,m,x,1.441,0,.241,.221,.255);for(let j=0;j<4;j++)shape(a,cone,c,x+f*j*.051,1.646-j*.024,0,.047,.214,.045,0,0,-f*j*.37)}
 if(s===4)for(let j=0;j<4;j++)post(a,j===3?c:m,x+f*j*.025,1.544-.066*j,0,.22,.063,.238)
 for(let j=0;j<3;j++)box(a,b%2?m:c,f*(.147+j*.055),.781,-.208,.087,.302+j*.047,.077,0,0,.14*f)
 if(b===1||b===2)box(a,c,.135*f,1.25,-.274,.063,.56,.051,0,0,-f*(b===1?.64:1.07))
 if(b===3)post(a,c,.14*f,1.289,-.25,.125,.057,.125,pi/2)
 if(b===5)box(a,c,f*.129,1.046,-.291,.076,.87,.039,0,0,-f*.083)}
 if(b===0||b===4)for(let j=0;j<5;j++)post(a,j%2?c:m,0,1.053+j*.08,0,.339+j*.012,.074,.259+j*.011)
 orb(a,c,0,1.365,-.297,.074,.094,.034)
 }
 for(let l of limbsV2){
 if(k===2){let a=part(l.bracer)
 for(let j=0;j<=s+1;j++)post(a,j%2?c:m,0,-.39+j*.76/(s+1),0,.122,.108,.124)
 if(h%2)box(a,c,0,0,-.123,.061,.92,.044)}
 if(k===3){let a=part(l.shoe),g=part(l.lower)
 for(let j=0;j<2+b%3;j++)box(a,j%2?m:c,0,.033-j*.018,-.099-j*.062,.23-j*.026,.084,.091)
 post(g,c,0,.194,0,.137,.109,.149)
 shape(g,b%2?rock:ball,m,0,.346,-.134,.15,.277,.104)}
 }}
 for(let o of worn75)cast52(o)
}
function icon75(id){
 let [,d,m,c,h,s,b,len]=spec75(id),hex=n=>'#'+n.toString(16).padStart(6,'0')
 let crest=['M35 19H65V10H35Z','M41 23L22 5L28 24L41 32M59 23L78 5L72 24L59 32','M40 20L21 3L23 14L15 10L34 27M60 20L79 3L77 14L85 10L66 27','M32 18H68V36H32Z','M20 25L50 6L80 25Z','M32 31L44 2L67 31Z','M46 19Q35 0 70 2L56 16Z','M32 22L29 3L41 13L50 1L59 13L71 3L68 22Z','M34 24L32 3L46 18M66 24L68 3L54 18','M39 24L12 5L30 29M61 24L88 5L70 29'][h]
 let svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><g stroke="#191918" stroke-width="2" fill="'+hex(m)+'"><path fill="'+hex(c)+'" d="M28 43L17 '+(55+len*41)+'H83L72 43Z"/><path d="M22 42L41 36H59L78 42L66 69L73 88H27L34 69Z"/><circle cx="50" cy="26" r="16"/><path fill="'+hex(c)+'" d="'+crest+'"/><path d="M36 27H64" stroke-width="5"/>'
 for(let x of [21,79])for(let j=0;j<=s;j++)svg+='<ellipse cx="'+x+'" cy="'+(45+j*4)+'" rx="15" ry="8"/>'
 for(let j=0;j<=b;j++)svg+='<path stroke="'+hex(c)+'" d="M37 '+(50+j*5)+'l13 5 13 -5"/>'
 return '<img alt="" draggable="false" src="data:image/svg+xml,'+encodeURIComponent(svg+'</g></svg>')+'">'
}

let legacy74,film74,dot74=false,boss74=null,tip74,prev74,track74,buffer74,playing74,arena74,boltLine74
const gates74=[],wagons74=[],wards74=[],pieces74=['Helm','Chest','Gloves','Boots'],elements74=['Plain','Bleed','Frost','Poison','Burn']
const letters74=[
'Year 1 · The king wrote my death warrant before I entered the cellar. My company was ordered to brick up the stairs.',
'Year 43 · The burial rolls name the Warden’s daughter. The crown drowned her village to bind her father to the bell a thousand years ago.',
'Year 99 · The Warden kept me asleep until the king’s blood oath expired. He took my place beneath the bell. One more toll can bind another soul.']
const endings74=['The Crown Restored · The heir inherits the bell. A new watch begins beneath the stones.','The Unbound Vale · Mara reads the warrants aloud. The villages melt the bell into ploughshares.','The Last Vigil · You take the oath freely. At dawn, the Warden and his daughter cross the river together.']
const relic74=['Kiln','Hoarfrost','Antler','Brine','Sickle','Shroud','Lion','Eclipse','Briar','Midnight','Bronze','Gale','Hollow']
const tint74=[0xff7134,0x85ecff,0x97cc5b,0x61eadd,0xffce69,0xcd9dff,0xff5050,0x858cff,0x9fb75b,0x929dff,0xd49754,0xc0efff,0xfed585]
function index74(m){return m===foe?12:m.model50?.i??(roam.includes(m)?10+roam.indexOf(m):-1)}
function win74(i){if(i===12&&ready81&&below&&!enemyHP)queue81(foe);if(i>=0&&!legacy74.wins.includes(i)){legacy74.wins.push(i);award75(i);$('open74').textContent='Y · Legacy ✦'}}
function slot74(i){return legacy74?.slots[i]||bag60.suit}
function def74(){return Math.round(pieces74.reduce((v,_,i)=>v+(.2+(i===1?.2:0))*(stock60[slot74(i)][2]+2*rank60(slot74(i))),0))+(legacy74?.mail>=0?4+legacy74.mail%5:0)}
function weight74(){return pieces74.reduce((v,_,i)=>v+stock60[slot74(i)][2]*.5,0)+(fists68()?0:blade()===5?14:6)+(guard68()?7:0)+(legacy74.mail>=0?6:0)}
function roll74(){let w=weight74()-legacy74.stats[3]*3;return w<22?7.5:w>46?5.1:6.4}
function two74(){return !!legacy74?.two&&!scene68&&!fists68()&&!ranged60()}
function bonus74(){if(!legacy74)return 0
let [str,dex,int]=legacy74.stats
return (['rod','staff'].includes(bag60.extra)?int*3:bag60.extra==='bow'||blade()===4?dex*3:2*str+dex)+(legacy74.edge>=0&&!ranged60()?6+legacy74.edge:0)}
function part74(p){return p===neck29?0:p===chest?1:p===fist29||limbsV2.some(l=>l.sleeve===p||l.bracer===p)?2:3}
function wear74(){
 let l=legacy74;if(!l||scene68)return;if(!sceneFist68.userData.unique){sceneFist68.material=sceneFist68.material.clone();sceneFist68.userData.unique=true}sceneFist68.material.color.set([skinMat60,0x714330,0xe3b799,0x482920][l.skin])
 for(let a of plates60)a.visible=slot74(part74(a.parent))!=='wrap'
 for(let a of skin60)a.visible=slot74(part74(a.parent))==='wrap'
 for(let o of wards74)o.visible=false
 for(let a of plates60){
 let v=slot74(part74(a.parent))
 if(!a.isMesh||!a.material?.color)continue
 if(!a.userData.base74){a.userData.base74=a.material.color.clone();a.material=a.material.clone()}
 a.material.color.copy(a.userData.base74).multiply(new T.Color(({sun:0xffdf97,ash:0xb899b5,wolf:0x92b5c8})[v]||0xffffff))}
 outfit75();if(l.mail>=0)wards74[l.mail].visible=true
 for(let o of skin60)o.traverse(a=>{if(!a.isMesh)return
 if(!a.userData.paint74&&[skinMat60,0x39281f].includes(a.material.color?.getHex())){a.userData.paint74=a.material.color.getHex();a.material=a.material.clone()}
 if(a.userData.paint74)a.material.color.set(a.userData.paint74===skinMat60?[skinMat60,0x714330,0xe3b799,0x482920][l.skin]:[0x39281f,0xd6ba84,0x813621,0xafaead][l.hair])})
 for(let a of [...hero.blade.children])if(a.name==='edge74')a.removeFromParent()
 if(l.edge>=0&&!fists68()&&!ranged60()){let a=group(0,0,0,hero.blade);a.name='edge74'
 for(let s of [-1,1])for(let j=0;j<=l.edge%4;j++)box(a,tint74[l.edge],s*(.09+j*.022),0,-.28-j*.095,.052,.043,.29,0,-s*(.35+.03*l.edge))}
}
function chart74(){
 let pins=gates74.map((v,i)=>'<g transform="translate('+(160+v.x)+' '+(91+v.z)+')"><circle r="7" fill="#66331f"/><text y="4" text-anchor="middle" fill="#ffecbc">'+(i+1)+'</text></g>').join('')
 return '<svg width="100%" style="max-height:230px" viewBox="0 0 320 180" aria-label="Treasure map with three sites relative to Ravenbrook"><rect width="320" height="180" fill="#c5ad79"/><path d="M15 92 Q89 87 160 91L280 91 M160 15V174 M160 91L115 136 M160 91L52 26 M160 91L224 164" fill="none" stroke="#795430" stroke-dasharray="4 3"/><g fill="#30241a" font-size="11"><text x="155" y="12">N</text><text x="165" y="86">Ravenbrook</text><text x="62" y="140">Falls</text><text x="235" y="167">Mine</text><text x="66" y="30">Keep</text></g>'+pins+'<circle cx="160" cy="91" r="4" fill="#554029"/></svg>'
}
function close74(){let b=$('book74');if(b.open)b.close();paused=false;keys={};store30()}
function book74(){
 let b=$('book74'),l=legacy74
 if(!b.open){if(paused||scene68||film74||dead)return;if(atk>0||dodge>0||cast37){say('Finish your move first');return}paused=true;keys={};jx=jz=0;b.showModal();$('open74').textContent='Y · Legacy'}
 let y=b.scrollTop,btn=(k,v,n,on=false)=>'<button class="'+(on?'on':'')+'" data-p="'+k+'" data-v="'+v+'">'+n+'</button>',opts=(k,a)=>a.map((v,i)=>btn(k,i,v,l[k]===i)).join('')
 b.innerHTML='<button style="float:right;position:sticky;top:0" data-p="close">Return ×</button><h2>Legacy · '+g.coins+' coins</h2>Origin '+opts('skin',['Amber','Umber','Sand','Ebony'])+'<br>Hair '+opts('hair',['Oak','Flax','Rust','Silver'])+'<p>Remove your helm to see your face. Change your appearance freely.</p><h3>Attributes</h3>120 coins per rank · STR melee, DEX precision, INT spells, END stamina & load<br>'+['STR','DEX','INT','END'].map((v,i)=>btn('stat',i,v+' '+l.stats[i]+' +')).join('')+'<h3>Armory · '+damage()+' power · '+armor()+'% armor</h3>'+btn('two',+!l.two,l.two?'Two hands · +25% melee, no shield':'One hand',l.two)+'<p>'+weight74()+' load · '+(roll74()>7?'Light':roll74()<6?'Heavy':'Medium')+' roll</p>'+pieces74.map((n,i)=>n+' '+[...new Set([...owned60(),bag60.suit,...Object.values(l.slots)])].filter(v=>stock60[v]?.[1]==='Armor').map(v=>btn('slot'+i,v,stock60[v][0],slot74(i)===v)).join('')).join('<br>')+'<h3>Enchant equipped weapon</h3>Two smithing stones · '+bag60.ore+' held<br>'+elements74.map((e,i)=>btn('ench',i,e,(l.ench[main60()]||0)===i)).join('')+'<h3>Boss relics</h3>Fit an heirloom blade to a melee hilt and a mantle over armor. Each blade inflicts a status unless enchanted.<br>'+[-1,...l.wins].map(i=>btn('edge',i,i<0?'Remove blade':relic74[i]+' blade +'+(6+i)+' '+elements74[1+i%4],l.edge===i)+btn('mail',i,i<0?'Remove mantle':relic74[i]+' mantle +'+(4+i%5),l.mail===i)).join('<br>')+'<h3>The lost century</h3>'+chart74()+'Track a royal letter here or in Quests. Read the carvings at each door for the order of the seals.<br>'+gates74.map((a,i)=>btn('map',i,a.name+' · '+Math.round(a.x)+', '+Math.round(a.z),l.map===i)+(l.letters.includes(i)?'<p>'+letters74[i]+'</p>':a.hint)+'<br>').join('')+btn('map',-1,'Stop tracking')+'<h3>The last toll</h3>'+(l.end!=null?endings74[l.end]:'Your choice takes effect when you ring the bell.<br>'+btn('vote',0,'Serve the heir',!l.vote)+(l.letters.length>=2&&l.kin?btn('vote',1,'Expose the king',l.vote===1):' Meet Mara and read two letters to expose the king. ')+(l.letters.length===3?btn('vote',2,'Take the oath',l.vote===2):' Find all three for the oath.'))+'<p id=note74></p>'
 b.scrollTop=y
 b.oncancel=e=>{e.preventDefault();close74()}
 b.onclick=e=>{let {p,v}=e.target.dataset;if(!p)return
 if(p==='close')return close74()
 if(p==='stat'){if(g.coins<120||l.stats[v]>=10){$('note74').textContent='120 coins needed · Maximum rank 10';$('note74').scrollIntoView?.();return}g.coins-=120;l.stats[v]++}
 else if(p.startsWith('slot')){let i=+p.slice(4);if(i===1)bag60.suit=v;else l.slots[i]=v}
 else if(p==='ench'){if(fists68()||(+v&&bag60.ore<2)){$('note74').textContent='Equip a weapon and collect two stones';$('note74').scrollIntoView?.();return}if(+v===l.ench[main60()])return;if(+v)bag60.ore-=2;l.ench[main60()]=+v}
 else if(p==='map')l.map=+v<0?null:+v
 else l[p]=+v
 gear();store30();book74()}
}
function desc74(p){
 let l=legacy74
 if(!['Mara','Otto'].includes(p.name)||l[p.name]===l.letters.length)return
 l[p.name]=l.letters.length
 if(p.name==='Mara')l.kin=true
 let msg=p.name==='Mara'?['My great-grandmother carried your torch down those stairs. I still have her maps. Look under Legacy.','That is the royal seal. She kept the duplicate in our flour jar.','The king told us the Warden flooded the valley. You have proof. Will you speak?','When the bell rings, I will tell them what you chose.'][l.letters.length]:['My grandfather forged your sword. He waited fifty winters for you to collect it.','The mortar on the stairs was mixed before you left.','He lost his child and we called him a monster.','The oath needs a willing voice. Think carefully.'][l.letters.length]
 say(p.name+' — '+msg,8);speech60(p.name,msg);store30();return true
}
function touch74(p,r){
 let d=distance(p.x,p.z),len=reachHit32(),x=p.x-P.x,z=p.z-P.z
 if(d>len+r*.3||x*sin(face)-z*cos(face)<-.12*d)return false
 let a=V(P.x,0,P.z),b=V(p.x,0,p.z),end=V()
 let seg=(u,v)=>new T.Line3(u,v).closestPointToPoint(b,true,end).distanceTo(b)
 if(!fists68()&&tip74&&prev74&&(seg(a,tip74)<r+.23||seg(prev74,tip74)<r+.23))return true
 let sweep=(fists68()?.45:blade()===4?.38:1.05)*(cut43%2?1:-1)*clamp((atk-.43)*8,-1,1)
 return seg(a,V(P.x+len*sin(face+sweep),0,P.z-len*cos(face+sweep)))<r+.35
}
function impact74(m,n){
 let l=legacy74,p=m===foe?A:m.o.position,s=m.effect74??={},i=index74(m),d=distance(p.x,p.z)
 let melee=!cast37&&!ranged60()&&d<reachHit32()+.4
 if(melee&&two74())n*=1.25
 if(melee&&s.break>clock){n*=2.2;s.break=0;s.poise=0;say('Critical strike',1)}
 else if(melee&&i<0&&d<2.15&&(m.alert<=0||!m.wind&&m.back>0)&&(P.x-p.x)*sin(m.o.rotation.y)+(P.z-p.z)*cos(m.o.rotation.y)>.62*d){n*=2.8;say('Backstab',1)}
 s.poise=Math.max(0,(s.poise||0)-Math.max(0,clock-(s.last||0)-1)*22)+(melee&&heavy32?55:21);s.last=clock
 if(s.poise>=(i>=0?165:70)){s.poise=0;s.break=clock+1.4;if(m.model50)cancel53(m);say('Stance broken · Strike now',1.3)}
 let e=fists68()?0:l.ench[main60()]||(l.edge>=0&&!ranged60()?1+l.edge%4:0)
 if(e&&!(s.until>clock)){s.count=s.type===e?s.count+1:1;s.type=e
 if(s.count>=3){s.count=0;s.until=clock+[0,1,4,8,3][e];s.next=clock+.5
 if(e===1)n+=Math.min(140,Math.ceil((m===foe?life57:m.life)*.12))
 say(elements74[e],1)}}
 return Math.round(n*(s.type===2&&s.until>clock?1.18:1))
}
function status74(m,dt){
 let s=m.effect74;if(!s)return false
 if(s.until>clock&&s.type>=3&&clock>=s.next){
 s.next=clock+.5;let n=s.type===3?3:6
 if(m===foe){enemyHP=Math.max(0,enemyHP-n);if(!enemyHP)fell30()}
 else{dot74=true;try{prize(m,n)}finally{dot74=false}}
 if(m===foe?!enemyHP:!m.hp)return true}
 if(s.break>clock)return true
 return s.type===2&&s.until>clock&&clock%.1<.036
}
function reset74(){fight74(null);tip74=prev74=null;for(let m of [...mobs,foe])delete m.effect74}
const rune74=['Moon','Wave','Thorn'],pattern74=[[0,2,1],[2,1,0],[1,0,2]]
function room74(x=P.x){return gates74.find(a=>Math.abs(x-a.c)<15)}
function wall74(x,z,r){let a=room74(x);if(!a)return true
 let u=Math.abs(x-a.c)
 return u>10-r||Math.abs(z)>14-r||Math.abs(z+5)<.48+r&&(u>2-r||a.stage<3)||Math.abs(u-6)<.62+r&&Math.abs(z)<.62+r}
function target74(){
 let a=room74()||gates74[legacy74?.map];if(!a)return
 if(P.x<900)return [a.x,a.z,a.name+' · Enter']
 if(legacy74.letters.includes(a.i))return [a.c,12,'Return to the surface']
 if(a.stage<3)return [a.c,5,a.order.map(i=>rune74[i]).join(' → ')]
 return [a.c,-12,a.mob.hp?'Defeat the archivist':'Take the letter']
}
function use74(use){
 let a=room74()
 if(!a){
 a=gates74.find(v=>distance(v.x,v.z)<2.6)
 if(!a)return
 if(use){foot33();a.o.visible=true;P.set(a.c,0,10);face=facing=cam=0;grace31=1;say('Carved into the door · '+a.order.map(i=>rune74[i]).join(' → '),6)}
 return 'Enter '+a.name}
 if(distance(a.c,12)<2.45){if(use){a.o.visible=false;P.set(a.x,0,a.z+1.4);grace31=2}return 'Return to daylight'}
 if(a.stage<3)for(let j=0;j<3;j++)if(distance(a.c+(j-1)*5,4)<2.2){
 if(use){a.stage=a.order[a.stage]===j?a.stage+1:0;a.door.visible=a.stage!==3
 for(let k=0;k<3;k++)a.runes[k].visible=a.order.slice(0,a.stage).includes(k)
 fx40(a.stage?'bell':'gate',.5);say(a.stage===3?'The archive opens':a.stage?'Seal '+a.stage+' of 3':'The seals reset',2)}
 return 'Press '+rune74[j]}
 if(distance(a.c,-12)<2.5&&!legacy74.letters.includes(a.i)){
 if(a.mob.hp)return 'Defeat the archivist'
 if(use){legacy74.letters.push(a.i);award75(13+a.i);legacy74.map=null;a.scroll.visible=false;bag60.ore+=3;g.coins+=90;store30();say(letters74[a.i],10);chime()}
 return 'Read the royal letter'}
}
function buildRoom74(i,x,z,name,hint){
 let c=1040+80*i,order=pattern74[i],stage=legacy74.letters.includes(i)?3:0
 for(let k=0;k<90;k++){if(!blockedWild(x,z,2)&&!blockedWild(x,z+2,.8))break;x+=2.3}
 let ext=group(x,0,z),o=group(c,0,0),runes=[],rain=[],rings=[]
 for(let s of [-1,1]){
 for(let j=0;j<6;j++)shape(ext,i===2?cube:rock,stone,s*(2.55-.055*j),.52+j*.96,-1.35,1.8,1.12,2.5,0,i===2?0:j,0)
 if(i===2){post(ext,stone,s*4,4,-3,2,8,2);for(let j=0;j<9;j++)box(ext,stone,s*4+1.7*sin(j*.698),8,-3+1.7*cos(j*.698),.65,1.45,.65,0,j*.698)}
 box(o,stone,s*10.45,4,0,1,8,29);box(o,stone,0,4,s*14.45,21,8,1)
 box(o,stone,s*6,4,-5,8,8,1)
 post(o,stone,s*6,4,0,.59,8,.59)
 for(let j=0;j<14;j++)shape(o,i===2?cube:rock,j%4?stone:iron,9.89*s,3,-13+2*j,.65,7,2,0,0,i===2?0:.06*sin(j))
 for(let j of [-11,-3,8]){box(o,wood,s*9.5,1.7,j,.55,1.52,.23);orb(o,light,s*9.26,2.6,j,.15,.4,.15)}
 }
 box(ext,stone,0,6,-1.4,7,1.2,3)
 box(ext,0x16181b,0,2.7,-2,3.4,5.4,.3)
 box(o,stone,0,8,0,21,1,30);box(o,stone,0,-.31,0,21,.6,30)
 for(let j=0;j<10;j++)for(let k=0;k<14;k++)box(o,(j+k)%3?stone:road,2*j-9,-.041,2*k-13,1.98,.08,1.98)
 for(let j=0;j<3;j++){let u=(j-1)*5;post(o,iron,u,.56,4,.46,1.12,.46)
 for(let k=0;k<=j;k++)box(o,gold,u+.19*(k-j*.5),1.04,4.46,.062,.5,.06)
 let gem=orb(o,light,u,1.28,4,.18,.24,.18);gem.visible=stage===3;runes.push(gem);let h=group(0,0,0,o);h.add(gem)}
 box(o,wood,0,.6,-12,2,1.2,1);box(o,gold,0,.97,13.9,2,1.94,.12)
 // Three distinct chambers beyond the seals.
 if(i===0){
 for(let j=0;j<32;j++){
 let side=j%2?1:-1,z=-12+24*j/32
 shape(o,cone,stone,side*(7+1.4*sin(j*3)),7.4,z,.58,1.9+sin(j*4),.57,pi)
 shape(o,rock,0x426377,side*9.4,.21,z,1.54,.82,.97,j,j)}
 for(let j=0;j<8;j++)box(o,0x235066,(j%2?1:-1)*7,.018,j*3-10,4,.028,2.97)
 }else if(i===1){
 for(let z=-12;z<=12;z+=4){
 for(let side of [-1,1]){
 box(o,wood,side*8.9,3,z,.48,6,.53)
 box(o,wood,side*7.74,5,z,.33,3,.44,0,0,side*.91)
 box(o,iron,side*.82,.025,z,.07,.045,4)
 for(let j=0;j<5;j++)shape(o,cone,j%2?gold:light,side*(8+.2*sin(j*z)),.54,z+j*.39,.28,1.5+.68*sin(j+z),.24,0,j,side*.34)}
 box(o,wood,0,6.17,z,18.5,.45,.58)
 for(let j=0;j<3;j++)box(o,wood,0,.014,z+j,2.4,.024,.23)}
 }else{
 box(o,0x701934,0,.014,0,3.66,.023,26)
 for(let side of [-1,1]){
 box(o,gold,side*1.77,.035,0,.088,.02,26)
 for(let z of [-10,-3,3,10]){
 post(o,stone,side*8.7,3.2,z,.69,6.4,.69)
 box(o,0x571522,side*8,4.1,z,.062,4.3,1.65)
 box(o,gold,side*7.95,4.1,z,.062,1.7,.14)
 box(o,gold,side*7.95,4.3,z,.062,.14,1.03)}
 for(let j=0;j<6;j++)box(o,wood,side*(3+j),.3,-13,1,.6,.76)}
 for(let j=-3;j<=3;j++)box(o,gold,j*.36,2.1,-13.6,.26,4.2-.65*Math.abs(j),.33)}
 if(i===0){
 let stream=new T.MeshStandardMaterial({color:0x95d4e2,transparent:true,opacity:.67,roughness:.19})
 for(let j=0;j<14;j++){let h=group((j-6.5)*.26,0,-.63,ext);box(h,stream,0,2.85,0,.29,6,.16);rain.push(h)}
 let pool=pond74=new T.MeshStandardMaterial({color:0x568da0,roughness:.18,metalness:.35,transparent:true,opacity:.83})
 let h=group(0,0,0,ext);orb(h,pool,0,.015,1,3.3,.045,3.1)
 for(let j=0;j<4;j++){let r=new T.Mesh(new T.RingGeometry(.96,1,40),new T.MeshBasicMaterial({color:0xcffafd,transparent:true}));h.add(r);r.rotation.x=-pi/2;r.position.set(0,.066,.52);rings.push(r)}
 }
 cast52(ext);cast52(o)
 let door=box(o,iron,0,3,-5,4,6,.55);door.visible=stage!==3
 let scroll=post(o,light,0,1.39,-12,.13,1.29,.13,0,0,pi/2);scroll.visible=stage!==3
 o.visible=false;let lamp=new T.PointLight([0x79e3ff,0xffb25d,0xdc8cff][i],38,19);lamp.position.set(0,4,0);o.add(lamp)
 let mob=add34(c,-10,2,'Royal archivist',220+80*i)
 gates74.push({name,hint,x,z,i,c,stage,order,door,scroll,runes,mob,ext,o,rain,rings})
}
function hunt74(an,dt){
 let p=an.o.position
 if(an.hide74>clock){an.o.visible=false;return true}
 let wolf=an.wolf74
 if(!wolf||!wolf.hp||wolf.alert>0||wolf.o.position.distanceTo(p)>10){
 if(clock<(an.scan74||0))return false;an.scan74=clock+1
 wolf=an.wolf74=mobs.find(m=>m.k===0&&!m.q&&m.hp&&m.alert<=0&&m.o.position.distanceTo(p)<8)
 if(!wolf)return false}
 let w=wolf.o.position,a=Math.atan2(p.x-w.x,p.z-w.z)
 if(w.distanceTo(p)<.9){an.hide74=clock+32;an.o.visible=false;an.wolf74=null;return true}
 if(Math.hypot(w.x-wolf.x,w.z-wolf.z)<15){move(w,dt*3.8*sin(a),dt*3.8*cos(a),.29);wolf.o.rotation.y=a+pi}
 move(p,dt*3.35*sin(a+.4*sin(clock*4)),dt*3.35*cos(a+.4*sin(clock*4)),.2);an.o.rotation.y=a+pi;return true
}
function bolt74(){
 if(boltLine74){boltLine74.removeFromParent();boltLine74.geometry.dispose();boltLine74.material.dispose()}
 let a=clock*3,x=P.x+18*sin(a),z=P.z+18*cos(a),h=height39(x,z)
 boltLine74=new T.Line(new T.BufferGeometry().setFromPoints(Array.from({length:19},(_,j)=>V(x+sin(j*48)*1.7,h+j*2,z+sin(j*29)*.76))),new T.LineBasicMaterial({color:0xe4f8ff}))
 S.add(boltLine74);burst37(1,x,h+.1,z,1,0,true)
}
function life74(dt){
 if(boltLine74)boltLine74.visible=!!storm34
 for(let a of gates74){
 a.ext.visible=distance(a.x,a.z)<86;a.o.visible=room74()===a
 if(a.ext.visible){a.rain.forEach((h,i)=>h.position.y=.2*sin(clock*9+i))
 a.rings.forEach((r,i)=>{let t=(clock*.46+i/4)%1;r.scale.setScalar(2.6*t);r.material.opacity=.66*(1-t)})}}
 for(let t of places55)t.flag74.visible=(g.parish55[t.j]>=4||legacy74.end===1)&&distance(t.x,t.z)<68
 for(let w of wagons74){
 let {p,o}=w,d=distance(p.x,p.z);o.visible=d<45;if(!o.visible)continue
 o.rotation.y=p.dir;o.position.set(p.x-1.67*sin(p.dir),height39(p.x,p.z),p.z-1.67*cos(p.dir))
 if(!w.band&&d<17&&!legacy74.saved.includes(p.i)){
 w.band=[-1,1].map(s=>{let m=add34(p.x+s*6,p.z+4,1,'Road thief',84);m.q=0;m.hp=m.life;m.raid74=true;return m})
 p.raid74=true;w.hp=100;say('Ambush · Protect '+p.name+'’s wagon!',4)}
 if(!p.raid74)continue
 for(let m of w.band)if(m.hp){let h=m.o.position,v=Math.hypot(h.x-p.x,h.z-p.z)
 if(v<2)w.hp-=dt*4
 else if(distance(h.x,h.z)>4)move(h,(p.x-h.x)*dt*3.6/v,(p.z-h.z)*dt*3.6/v,.3)}
 if(w.hp<=0||w.band.every(m=>!m.hp)){p.raid74=false;legacy74.saved.push(p.i)
 for(let m of w.band){m.q=0;if(w.hp<=0){m.hp=0;m.o.visible=false}}
 if(w.hp>0){g.coins+=75;say('Caravan saved · 75 coins',4)}else say('The thieves took the cargo',4)
 store30()}}
}
function setup74(){
 let l=legacy74=g.legacy74??={stats:[0,0,0,0],skin:0,hair:0,slots:{},vote:0,letters:[],wins:[],edge:-1,mail:-1,ench:{},saved:[]}
 for(let [i,v] of tint74.entries()){
 let o=group(0,1.47,.18,chest);o.visible=false;wards74.push(o)
 for(let s of [-1,1]){orb(o,v,s*.308,0,0,.19,.083,.21);for(let j=0;j<=i%4;j++)shape(o,cone,gold,s*(.27+j*.047),.08,.02,.037,.14+.01*i,.037,0,0,-s*.32)}
 cast52(o)}
 for(let i of [-1,1]){box(skin60[1],0x36271e,i*.066,.2,-.149,.07,.012,.021,0,0,i*.16);orb(skin60[1],0xf3f3db,i*.06,.174,-.164,.005,.005,.005)}
 buildRoom74(0,-47,45,'Veiled Falls','Pass through the falling water west of Pine Gate.')
 buildRoom74(1,64,73,'Salt Mine','Find the sealed mine southeast of the village.')
 buildRoom74(2,-110,-65,'Widow Keep','Look between the two ruined towers.')
 water74();for(let i of [0,1,2]){let m=add34(-78+i*76,93+i*6,1,'Glass pilgrim',165);m.o.scale.setScalar(1.32);m.pilgrim74=i;post(m.o,tint74[i],0,2,0,.36,.08,.36)}
 for(let t of places55){let [x,z]=t.at(3,4),o=t.flag74=group(x,height39(x,z),z);post(o,wood,0,3,0,.082,6,.082);box(o,t.l.color,.72,5,0,1.44,1.58,.08);box(o,gold,.72,5,.05,.17,1.23,.04);o.visible=false}
 for(let p of traders60.filter(p=>p.points&&p.points.length>4)){
 let o=group(0,0,0);box(o,wood,0,.63,0,1.28,.51,1.57)
 for(let s of [-1,1]){post(o,iron,.69*s,.42,0,.433,.12,.433,0,0,pi/2);orb(o,0xaa8651,.3*s,1,0,.32,.43,.55)}
 cast52(o);wagons74.push({p,o})}
 for(let m of mobs)if(g.kills.includes(m.id)||m.zone39&&won57(m))win74(index74(m))
 if(g.boss)win74(12);if(g.veyr)win74(9)
 ready81=true;init75();$('open74').onclick=()=>book74()
}
function music74(i){
 if(!audio||!master40||!window.score74)return
 if(i===track74)return
 if(playing74){playing74.stop();playing74=null}
 track74=i;if(i<0)return
 buffer74??=audio.decodeAudioData(Uint8Array.from(atob(window.score74),c=>c.charCodeAt(0)).buffer)
 buffer74.then(b=>{if(i!==track74||playing74)return
 let s=playing74=audio.createBufferSource(),gain=audio.createGain()
 s.buffer=b;s.loop=true;s.loopStart=i*12;s.loopEnd=Math.min(b.duration,i*12+11.98)
 gain.gain.value=.38;s.connect(gain);gain.connect(master40);s.start(0,s.loopStart)}).catch(()=>{track74=-1})
}
function fight74(m){
 if(arena74){arena74.o.removeFromParent();arena74.halo.traverse(a=>{if(a.geometry?.type==='TorusGeometry'){a.geometry.dispose();a.material.dispose()}})}arena74=null;boss74=m
 if(!m){music74(-1);return}
 let i=index74(m),p=m===foe?A:m.o.position,o=group(p.x,p.y,p.z,below?vault:S),posts=[]
 for(let j=0;j<6;j++){
 let a=j*pi/3+i,r=4.4+i%3,h=group(r*sin(a),0,r*cos(a),o)
 post(h,stone,0,1.02,0,.31,2,.31);post(h,tint74[i],0,1.92,0,.38,.11,.38);posts.push(h)}
 let halo=group(0,0,0,o)
 for(let j=0;j<7;j++)shape(halo,cone,tint74[i],.67*sin(j*.898),0,.67*cos(j*.898),.11,.62,.11)
 for(let j=0;j<=i%4;j++){
 let r=new T.Mesh(new T.TorusGeometry(.94+j*.14,.027,5,32),new T.MeshBasicMaterial({color:tint74[i]}));r.rotation.x=pi/2+j*.38;r.rotation.y=i*.17;halo.add(r)}
 halo.visible=false;arena74={o,posts,halo,i}
 if(!m.seen74){keys={};jx=jz=0;film74={t:1.9,i,p};m.seen74=true;say(m===foe?'The Hollow Warden':m.title||'Thorn Rider',3)}
 music74(i)
}
function tick74(dt){
 life74(dt)
 prev74=tip74;let v=hero.blade.localToWorld(V(0,0,-1.45));v.y=0;let h=V(P.x,0,P.z)
 tip74=v.sub(h).clampLength(0,reachHit32()).add(h)
 for(let m of mobs)if(m.pilgrim74!=null&&m.hp&&m.alert<=0&&distance(m.x,m.z)<60){
 let p=m.o.position;move(p,dt*1.6*cos(clock*.17+m.id),dt*1.4*sin(clock*.17+m.id),.4)}
 let m=below?(fight&&enemyHP?foe:null):mobs.find(m=>m.hp&&m.alert>0&&index74(m)>=0&&distance(m.o.position.x,m.o.position.z)<38)||null
 if(m!==boss74||!m&&arena74)fight74(m)
 if(!m)return
 let {o,posts,halo,i}=arena74,p=m===foe?A:m.o.position
 music74(i)
 let rage=m===foe?enemyHP<life57*.5:m.hp<m.life*.5
 if(rage&&!halo.visible){halo.visible=true;shakeW=.48;fx40('thunder',.6);burst37(i%7,p.x,p.y+1,p.z,2,0,true);say(relic74[i]+' awakening',2)}
 halo.position.copy(p).sub(o.position);halo.position.y+=3.2+.18*sin(4*clock);halo.rotation.y=clock
 for(let a of posts){
 let x=a.position.x+o.position.x,z=a.position.z+o.position.z
 if(!a.fall&&(rage||atk>0&&distance(x,z)<reachHit32()||Math.hypot(x-p.x,z-p.z)<1.72)){
 a.fall=.01;fx40('clang',.32,.65);burst37(3,x,p.y+1,z,.5,0,true)}
 if(a.fall){a.fall=Math.min(1,a.fall+dt*2);a.rotation.x=a.fall*1.54;a.position.y=-.2*a.fall}}
}
function view74(){
 if(pending81&&!scene68){begin81();return}
 if(!below&&legacy74.wins.includes(12)){
 festival81??=festivalBuild81()
 party81(festival81.sites.find(([x,z])=>distance(x,z)<39),clock)}
 if(dead)music74(-1);if(legacy74.end===1)bell.visible=false;if(room74()){sun.intensity=.16;hemi34.intensity=.45;S.fog.density=.035;S.fog.color.setHex(0x142330)}else{sea74.envMapIntensity=pond74.envMapIntensity=night?.14:storm34?1.65:.75}
 if(two74()){hero.shield.visible=false;sceneFist68.visible=true}else if(!g.exile68)sceneFist68.visible=false
 if(!below&&legacy74?.map!=null)$('chapter').textContent='The lost century'
 if(!film74)return
 let {i,t,p}=film74,f=1-t/1.9,a=i*1.77+f*(i%2?1.9:-1.35),r=6.7-3*f
 while(r>1.7&&blocked(p.x+sin(a)*r,p.z+cos(a)*r,.15,2))r-=.25
 C.position.set(p.x+sin(a)*r,p.y+1.26+(i%4)*.6+cos(f*pi),p.z+cos(a)*r)
 C.lookAt(p.x,p.y+1.4,p.z)
}
function map74(){
 if(!legacy74)return
 let a=$('atlas')
 a.innerHTML+=gates74.map(v=>'<g transform="translate('+v.x+' '+v.z+')"><path d="M0 -7 L6 0 L0 7 L-6 0Z" fill="'+(legacy74.letters.includes(v.i)?'#859687':'#ffd47e')+'" stroke="#281e16"/><text y="-10" text-anchor="middle" font-size="9" fill="#fff4c9">'+v.name+'</text></g>').join('')
}
function water74(){
 // Low-cost sky reflection probe. The horizon darkens below the treeline.
 let data=new Uint8Array(128*64*4)
 for(let j=0;j<64;j++)for(let i=0;i<128;i++){
 let k=4*(128*j+i),d=j-32-2*sin(i*.22)-sin(i*.9),v=d<0?.13:.95-.01*d
 data.set([135*v,204*v,249*v,255],k)}
 let e=new T.DataTexture(data,128,64);e.mapping=T.EquirectangularReflectionMapping;e.needsUpdate=true
 for(let m of [sea74,pond74]){m.envMap=e;m.envMapIntensity=.9;m.needsUpdate=true}
}
let pond74,sea74

function prize(m,n,kind=blade()){
if(!m.hp||m===keeper33&&!(g.trail33>=2))return
if(!dot74)n=impact74(m,n);m.recoil37=.25;m.kind37=kind
if(!fists68()||cast37)burst37(kind,m.o.position.x,m.k===3?.52:1,m.o.position.z,.43+.06*(kind%5),face,true)
m.flinch=.16;m.hp=Math.max(0,m.hp-n);enemy41(m,m.hp?"hurt":"fall");fx40(m.k===2?'clang':'hit',.5,m.hp?1:.74,m.o.position)
if(m.hp)return
queue81(m);win74(index74(m));stop59(m);if(m.model50)cancel53(m);m.bind37=m.slow37=m.recoil37=0;m.o.rotation.z=0
if(g.charm===1)hp=Math.min(maxHP(),hp+10)
let c=[12,18,32,9][m.k];g.coins+=c;m.o.visible=false;m.resp=65
let drop=drop60(m);if(m.q){g.kills.push(m.id);if(!g.track&&m.q<8)g.track=m.q}
if(m===hunter){if(g.route34===-1)g.route34=null;g.veyr=true;bag60.extra='';g.weapon=7;gear();chime();say('Sir Veyr has fallen · Nightfall equipped'+drop,5);store30();return}
if(m.zone39&&!g.boss){
let n=seals57()
say(m.title+' fallen · '+(n<required57?'Seals '+n+'/'+required57:n===required57?'Final seal broken · Return to the bell tower':'Warden weakened · −300 max HP')+drop,5);store30();return}
say((m.title?m.title+' defeated · +'+c+' coins':(m===keeper33?'Thorn Rider':species[m.k])+' defeated  ·  +'+c+' coins')+drop,2.6);store30()
}

function wild(dt){
focus30=near30()
if(focus30&&active32()){
for(let m of mobs)if(m.hp){let p=m.o.position,d=distance(p.x,p.z)
if(touch74(p,m.k===2?.62:.42)&&clear31(P.x,P.z,p.x,p.z)){hit=true;prize(m,strike32())}}}
update31(dt)
for(let [i,o] of relics.entries()){o.visible=!g.items.includes(i);o.rotation.y=clock}
for(let o of shrines)if(o)o.rotation.y=clock
}

function skyTick34(){
if(below)return
let h=g.time34%24,day=clamp((sin((h-6)*pi/12)+.36)*1.52,0,1),weather=Math.floor(g.time34/3)%6,wet=weather===1||weather===3
let flash34=weather===3&&clock%11<.18
if(flash34&&!storm34&&!below&&P.x<900)bolt74();if(flash34&&!storm34)fx40('thunder',.57,.88+Math.random()*.25,null,.45+Math.random()*1.6)
storm34=flash34
sky.material.uniforms.daylight.value=night?0:day;sky.material.uniforms.overcast.value=wet?.65:weather===4?.18:0;
sun.intensity=.34+day*3.05+(flash34?2:0);hemi34.intensity=.84+.58*day
sun.color.setHex(0x729bea).lerp(sky34.setHex(0xffba72),day)
S.background.setHex(0x101c37).lerp(sky34.setHex(0xe78a66),Math.min(1,day*2)).lerp(sky34.setHex(0xc1dcef),Math.max(0,day*2-1))
if(wet)S.background.lerp(sky34.setHex(0x485969),.6)
S.fog.color.copy(S.background);S.fog.density=weather===4?.0012:wet?.001:high?.00025:.00035
let veil=Math.exp(-Math.pow((Math.hypot(P.x,P.z)-244)/32,2));S.fog.density=Math.max(S.fog.density,.0018*veil);S.fog.color.lerp(sky34.setHex(night?0x263449:0xaebbc1),veil*.78)
lunar.visible=night;lunar.position.set(P.x+25,P.y+23,P.z-48)
lamp34.position.set(P.x,P.y+2,P.z);lamp34.intensity=night?6:0
rain34.visible=wet&&!room74();rain34.position.copy(P)
if(wet){wetGeo.setDrawRange(0,high?720:320)
drops34.forEach(([x,y,z],i)=>{let j=i*6,b=12-(clock*15+y)%12
wetData[j]=x;wetData[j+1]=b;wetData[j+2]=z;wetData[j+3]=x+.09;wetData[j+4]=b-.54;wetData[j+5]=z})
wetGeo.attributes.position.needsUpdate=true}
$('season').textContent=String(Math.floor(h)).padStart(2,'0')+' · '+(night?'Night':'Day')+' / '+['Clear','Rain','Clear','Storm','Mist','Clear'][weather]
}

function active70(){
 if(below)return 'main'
 if(legacy74?.map!=null)return 'past'+legacy74.map
 if(g.dest39!=null)return 'zone'+g.dest39
 if(g.route34===-1)return 'night'
 if(g.route34>=2)return 'camp'+g.route34
 if(g.hunt!=null&&!g.found.includes(g.hunt))return 'loot'+g.hunt
 if(g.track)return 'site'+g.track
 return 'main'
}
function main70(){
 if(below)return target()
 if(quest===3)return [0,0,'Bell restored · Free exploration']
 if(g.exile68&&!g.flask68&&fists68()&&!g.found.includes(0))return [3.6,22,'Open the south gate chest for Duskfang']
 if(g.exile68&&!g.flask68)return [1.28,18,'Rest at South Gate Grace to receive your flasks']
 if(!enemyHP)return [0,-18.5,'Ring the village bell']
 return seals57()<required57?next57():[0,-18.5,'Enter the cellar and defeat the Hollow Warden']
}
function list70(){
 let rows=[]
 function add(id,type,title,point,info,reward,complete){
 let [x,z,step]=point
 rows.push({id,type,title,step,info,reward,complete:!!complete,d:Math.round(distance(x,z))})}
 add('main','Story','The Silent Bell',main70(),'Break the curse. Defeat any five regional bosses, enter the cellar beneath the bell tower, then ring the bell. Each extra boss weakens the Warden.','Regional victories · '+seals57()+'/8',quest===3)
 sites.slice(1).forEach(([x,z,n,l,d,r],j)=>add('site'+(j+1),'Vale',l,destination(j+1),n+' · '+d,r,done(j+1)))
 lands39.forEach(l=>add('zone'+l.i,'Regions',l.quest,focus39(l),l.name+' · Clear the patrol, '+l.verb.toLowerCase()+', defeat '+l.boss+' and claim your reward at Grace.',l.reward+' · 40 + 125 coins',g.front39[l.i]===2))
 places55.forEach(t=>{
 let j=t.j,s=stories55[j],k=g.parish55[j]||0
 add('zone'+(8+j),'Villages',s[1],task55(t),t.name+' · '+k+'/4 steps · '+s.slice(2).join(' → '),name60(['dew','fang','oak','moon','bow','wall','sun','staff'][j%8])+' · 65 coins',k>=4)})
 stops.slice(2).forEach(([x,z,n],j)=>add('camp'+(j+2),'Vale','Rescue at '+n,[x,z,camps34[j].guards.some(m=>m.hp)?'Defeat the bandits':'Free the captive'],'Clear the camp, then use the interaction button beside the prisoner.','80 coins',g.rescued.includes(j+2)))
 add('night','Vale','Knight of Midnight',[-71,-127,night?'Enter the altar and defeat Sir Veyr':'Return to the altar at night'],'Sir Veyr appears only when you step inside the altar after dark.','Nightfall',g.veyr)
 loot32.forEach(([x,z,n,h],i)=>add('loot'+i,'Treasure',i?'Find '+n:'South Gate · Duskfang',[x,z,'Open the chest'],h,n+' · 10 coins · 1 smithing stone',g.found.includes(i)))
 gates74.forEach((a,i)=>add('past'+i,'Story',a.name,[a.x,a.z,'Search the '+a.name],a.hint,'Royal letter · 90 coins · 3 stones',legacy74.letters.includes(i)))
 return rows
}
function journal70(filter='Open'){
 let dlg=$('log70')
 if(!dlg.open){
 if(scene68||paused||dead||tab60||show35||$('bond').open||$('shop').open)return
 paused=true;keys={};jx=jz=0;drag=null;hush41();dlg.showModal();fx40('page',.38)}
 let all=list70(),active=active70(),num=all.filter(q=>q.complete).length
 let rows=all.filter(q=>filter==='Done'?q.complete:!q.complete&&(filter==='Open'||filter===q.type))
 rows.sort((a,b)=>Number(b.id===active)-Number(a.id===active)||Number(b.id==='main')-Number(a.id==='main')||a.d-b.d)
 dlg.innerHTML='<header><button data-close>Return ×</button><small>RAVENBROOK　'+num+' / '+all.length+' complete</small><h2>Quest journal</h2><nav>'+['Open','Story','Vale','Regions','Villages','Treasure','Done'].map(f=>'<button data-filter="'+f+'" aria-pressed="'+(filter===f)+'">'+f+'</button>').join('')+'</nav></header><p>Follow the gold compass marker. Tap Use or press E when you arrive.'+(below?' Leave the cellar to track outdoor quests.':'')+'</p>'+
 (rows.map(q=>'<article><small>'+q.type+(q.complete?' · Completed':q.id===active?' · ◆ Tracking':'')+(q.complete||below?'':'　'+q.d+' m')+'</small><h3>'+q.title+'</h3>'+(q.complete?'':'<strong>'+q.step+'</strong>')+'<p>'+q.info+'</p><div>'+q.reward+'</div>'+(q.complete||below?'':'<button data-go="'+q.id+'">'+(q.id===active?'Continue':'Track quest')+'</button>')+'</article>').join('')||'<p>No quests in this section yet.</p>')
 dlg.scrollTop=0
}
function close70(){
 $('log70').close();paused=false;keys={};jx=jz=0;prev=performance.now()
}
function track70(id){
 if(below||!list70().some(q=>q.id===id&&!q.complete))return
 legacy74.map=id.startsWith('past')?+id.slice(4):null
 g.track=0;g.dest39=g.hunt=g.route34=null
 if(id.startsWith('site'))g.track=+id.slice(4)
 if(id.startsWith('zone'))g.dest39=+id.slice(4)
 if(id.startsWith('loot'))g.hunt=+id.slice(4)
 if(id.startsWith('camp'))g.route34=+id.slice(4)
 if(id==='night')g.route34=-1
 store30();close70();say('◆ '+target()[2],4)
}
function setup70(){
 $('quests70').onclick=()=>journal70()
 $('log70').oncancel=e=>{e.preventDefault();close70()}
 $('log70').onclick=e=>{
 let d=e.target.closest('button')?.dataset
 if(!d)return
 if(d.filter)journal70(d.filter)
 else if(d.go)track70(d.go)
 else close70()}
}

let scene68=null
const second68=typeof location!=='undefined'&&new URLSearchParams(location.search).has('story')
function fists68(){return !!g.exile68&&!bag60.extra&&blade()===0}
function guard68(){return !two74()&&(!g.exile68||bag60.guard!=='kite')}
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
 if(!guard68()&&!f&&!two74())sceneFist68.position.copy(hero.shield.position)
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
 if(g.exile68||g.first68){
 // The broken seal stays on the road even when returning to a save.
 let marks=group(0,height39(0,18)+.012,18,S)
 for(let i=0;i<36;i++){
 let a=i*pi/18
 if(i%7!==0)box(marks,stone,1.23*sin(a),0,1.23*cos(a),.2,.019,.087,0,a,0)
 if(i%3===0)box(marks,gold,1.09*sin(a),0,1.09*cos(a),.024,.02,.16,0,a,0)}
 cast52(marks)}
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
 let awake80=scene68.changed;cleanup72(scene68);let {seal,flare}=scene68
 scene68=null;runW=stepW=0;seal.removeFromParent();flare.removeFromParent()
 seal.traverse(o=>{if(o.isMesh)o.geometry.dispose()})
 $('film68').hidden=true;document.querySelector('main').hidden=false
 foe.blade.quaternion.identity();hero.blade.quaternion.identity()
 hero.root.rotation.set(0,0,0);hero.root.scale.setScalar(1)
 heavy32=false;cut43=0;neck29.rotation.set(0,0,0)
 if(replay72)return
 delete g.first68;g.exile68=true;g.hunt=0
 if(!awake80)revive30();else clock=0
 pause(false);animateHero(.016,0,0);store30()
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
 let run=ramp(2.45,2.5),fall=ramp(9.6,.42)-ramp(10.02,.48),curse=ramp(12,3.4)
 let contacts=[5.18,6.96,9.32],i=t<6.1?0:t<8?1:2,a=contacts[i],delta=t-a
 let press=ramp(a-.51,.51)-ramp(a+.22,.55)
 let recoil=ramp(a+.16,.27)-ramp(a+.43,.44)
 P.set(.04,curse*.94,-4-7.35*run-.21*press+.32*recoil+fall*.55)
 A.set(0,0,-17+2.69*run+.23*press-.18*recoil)
 let slip=ramp(7.1,.39)-ramp(7.66,.52)
 P.x+=.64*slip;A.x-=.26*slip
 let stride=t>2.45&&t<4.95?dt*3.1:0
 runW=stride?.78:0;stepW=t*7
 atk=delta<-.83||delta>.86?0:1-ramp(a-.83,1.66)
 cut43=[0,1,3][i];heavy32=i===2
 action=['Crosscut','Impale','Bell breaker'][i]
 phase=[.65,.89,1.15][i]+delta
 if(t<4.35||t>10.45){action=t>10.45?'Bell breaker':'';phase=ramp(10.45,1.87)*.93}
 poseW(dt);animateHero(Math.max(.001,dt),0,-stride)
 hero.blade.visible=true
 hero.body.position.y-=.24*slip;waist.rotation.x-=.51*slip;waist.rotation.x+=.35*recoil+.38*fall-.72*curse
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
 else if(t>8.84&&t<9.84){C.position.set(2.08/aspect,1.57+shake,-12.28);C.lookAt(0,1.84,-12.73)}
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
if(spec75(id)){let [,d,,,h,s]=spec75(id);desc=['Forge helm','Feathered helm','Antler helm','Grated visor','Wide brim','Pointed hood','Horsehair crest','Spire crown','Fox ears','Swept horns'][h]+' with '+['layered pauldrons','feathered shoulders','fur trim','spiked pauldrons','banded shoulders'][s]+'. Mix pieces in Legacy.'}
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
s.t=0;enemyHP=Math.max(0,enemyHP-impact74(foe,s.power));fx40('clang',.5);if(!enemyHP)fell30()}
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
 let at=zero+[0,.5,64][i],offset=Math.max(0,audio.currentTime-at)
 if(offset<buf.duration){src.start(Math.max(at,audio.currentTime),offset);q.audio.push(src)}
 }).catch(()=>{})}}
}
function command72(k){
 if(scene68?.victory){if(k==="escape")finish81();return}
 let q=scene68
 if(k==='escape')return end68()
 if(!q.started)return start72()
 if(!q.duel||q.lock>0)return
 if(k==='i'){dodge=.61;q.lock=.64;fx40('walk2',.6)}
 if(k==='k'||k==='h'){heavy32=k==='h';cut43=q.swings++%4;atk=1;q.lock=heavy32?.85:.52;fx40('blade0',.6)}
}
function set72(q){
 q.scar=group(0,0,0,torsoW);q.scar.visible=false
 let glow=new T.MeshBasicMaterial({color:0xbefaff})
 let seam=[[-.12,1.94],[-.045,1.84],[-.082,1.8],[.025,1.71],[-.02,1.69],[.065,1.59]]
 seam.slice(1).forEach(([x,y],i)=>{
 let [a,b]=seam[i],dx=x-a,dy=y-b
 box(q.scar,glow,(a+x)/2,(b+y)/2,-.253,.015,Math.hypot(dx,dy)+.004,.015,0,0,Math.atan2(-dx,dy))})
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
 box(stairs,stone,0,-.16*i-.14,-.476*i,3.8,.28,.49)
 for(let side of [-1,1])box(stairs,masonry,side*2.16,1-.16*i,-.476*i,.55,5,.485)
 box(stairs,brass72(),(i%2?1:-1)*1.87,1.2-.16*i,-.476*i,.045,.29,.29,.785)}
 box(stairs,iron,0,-2.7,-18.8,3.8,8,.38)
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
 age77(q);hall.add(hero.root);q.kingRoot=king
 $('begin72').hidden=false;$('begin72').onclick=start72
 $('duel72').onpointerdown=e=>{let k=e.target.dataset.move;if(k){e.preventDefault();command72(k)}}
}
function cleanup72(q){
 q.crypt.removeFromParent();q.scar.removeFromParent();foe.body.rotation.z=0;foe.blade.quaternion.identity()
 for(let s of q.audio)try{s.stop()}catch{}
 neck29.rotation.set(0,0,0);q.props.removeFromParent();$('duel72').hidden=true
 foe.body.position.setScalar(0);foe.shield.visible=true;foe.root.rotation.x=0
 hero.blade.scale.setScalar(1);hero.body.scale.setScalar(1);hero.root.visible=true
 hero.body.rotation.set(0,0,0);hero.body.position.setScalar(0)
 for(let s of sparksW)s.visible=false
 if(replay72){let url=new URL(location.href);url.searchParams.delete('replay');location.replace(url.href)}
}
// Local time for the additional scripted exchange. Each combo uses the boss's
// existing animation keys, including their original contact times.
function exchange79(q,t,dt){
 const ramp=(a,b)=>{let x=clamp((t-a)/(b-a),0,1);return x*x*(3-2*x)}
 const pulse=(a,b,c,d)=>ramp(a,b)-ramp(c,d)
 const cue=a=>t>=a&&t-dt<a
 const combos=[
 [0,'Crosscut',[.65,1.21]],
 [1.96,'Execution',[.59,1.03,2.11]],
 [5.7,'Impale',[.89]],
 [7.56,'Step cut',[.56,1.16]],
 [9.48,'Red tempest',[.51,.86,1.33,2.48]],
 [12.86,'Quickdraw',[.43]]]
 let [start,move,keys]=combos.filter(c=>c[0]<=t).pop()
 action=move;phase=t-start
 let i=keys.reduce((j,k,n)=>Math.abs(phase-k)<Math.abs(phase-keys[j])?n:j,0)
 let delta=phase-keys[i],slam=move==='Execution'&&i===2,evade=move==='Impale',last=move==='Quickdraw'
 let bind=last?.46:.045,press=pulse(start+keys[i]-.16,start+keys[i],start+keys[i]+bind,start+keys[i]+bind+.12)
 let knock=pulse(4.07,4.61,5.28,6.46),rush=ramp(5.34,6.56)-ramp(6.91,7.91)
 let duck=pulse(6.22,6.55,6.77,7.33),counter=pulse(6.74,7.11,7.23,7.84)
 let drive=pulse(9.78,11.12,11.95,13.3),recover=ramp(13.74,14)
 let lane=.64*sin(t*1.3)*ramp(0,1)*(1-ramp(11,13))
 let shock=delta<0?0:Math.exp(-12*delta)
 let old=P.clone()
 P.set(lane+.96*duck,.32*pulse(4.07,4.29,4.3,4.57),-11.35+2.65*knock+1.08*rush+.86*drive-.52*press-.58*counter)
 A.set(lane,0,-14.45+1.76*rush+.86*drive+.34*press-.38*counter)
 runW=.88*rush;stepW=t*9
 heavy32=slam||last||counter>.1;cut43=(i+Math.floor(start))%4
 atk=counter>0?1-ramp(6.75,7.49):clamp(.5-delta*1.85,0,1)*ramp(start+keys[i]-.34,start+keys[i]-.22)
 if(last)atk=(.5+.42*(1-ramp(12.86,13.29)))*(1-recover)
 dodge=0;poseW(dt);animateHero(dt,clamp(P.x-old.x,-dt*4,dt*4),clamp(P.z-old.z,-dt*5,dt*5))
 hero.body.position.y-=.34*duck+.23*knock
 waist.rotation.x+=.51*knock-.62*duck+.18*shock
 pivotW.rotation.z+=.3*counter
 hero.blade.visible=true
 let point=V(lane+(i%2?-.22:.16),slam?1.15:last?1.82:1.43+.21*(i%3),(P.z+A.z)/2+.14)
 for(let blade of [hero.blade,foe.blade]){
 blade.quaternion.identity()
 let dir=point.clone().sub(blade.getWorldPosition(V())).normalize().applyQuaternion(blade.parent.getWorldQuaternion(new T.Quaternion()).invert())
 if(!evade)blade.quaternion.slerp(new T.Quaternion().setFromUnitVectors(V(0,0,-1),dir),press)}
 if(cue(start+keys[i]-.17))fx40('blade0',.59,slam?.62:1.13)
 if(!evade&&cue(start+keys[i]))fx40('clang',.87,last?.57:.88+.16*i)
 if(cue(4.07)||cue(11.96))fx40('thunder',.64,.82)
 if(cue(5.44))fx40('brute',.64,.78)
 if(cue(7.11))fx40('hit',.87,.74)
 if(cue(9.54))fx40('charge',.66,.8)
 if(evade){point.set(lane+.28,1.85,A.z+.5);shock=t<7.11?0:Math.exp(-11*(t-7.11))}
 let age=evade?t-7.11:delta
 if(age>=0&&age<dt+.001)q.impact79=point.clone()
 sparksW.forEach((s,j)=>{
 s.visible=age>=0&&age<.29
 if(s.visible)s.position.copy(q.impact79||point).add(V(4*sin(j*42),1+j%6-14*age,4*cos(j*42)).multiplyScalar(age))})
 q.bits.forEach((o,j)=>{
 let d=t-(t<10?4.07:11.96)
 if(d<0||d>1.1){o.position.set(0,0,0);return}
 o.position.set(lane+sin(j*19)*d*3,Math.max(0,d*(2+j%8)-10*d*d),-11.3+cos(j*19)*d*3)
 o.rotation.set(d*j,j,d*6)})
 q.flare.position.copy(point);q.flare.intensity=3+48*shock
 q.eye.position.set(lane,2.8,A.z+.43);q.eye.intensity=12*pulse(9.4,9.98,12,12.85)
 let z=(P.z+A.z)/2,shake=shock*sin(t*97)*(slam?.16:.055),wide=1/Math.min(1,C.aspect/1.35)
 if(t<3.87)C.position.set(lane+(2.52+.91*ramp(0,3.87))*wide,1.64+shake,z+1.45*sin(t))
 else if(t<5.58)C.position.set(5.1*wide,.85+shake,-10.8)
 else if(t<7.54)C.position.set(lane+2.95*wide,1.12+shake,z-1.2)
 else if(t<12.86)C.position.set(lane+3.75*wide,2.42-.96*ramp(8,11)+shake,z+2.35*cos(t*.74))
 else C.position.set((2.17+1.23*recover)*wide,1.68+.62*recover,z+.43+3.54*recover)
 C.lookAt(lane+.4*duck,1.54+shake,z)
 R.render(vault,C)
}

function film72(dt){
 if(scene68?.victory)return victory81(scene68,dt)
 let q=scene68
 if(!q.started||document.hidden)return
 let elapsed=q.time+=dt
 if(elapsed>=40.5&&elapsed<54.5){
 clock=elapsed
 return exchange79(q,elapsed-40.5,Math.max(.001,dt))}
 let t=elapsed>=54.5?elapsed-14:elapsed
 if(t>=77.3)return end68()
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
 P.set(0,-.16*a/.17+.07,-2.8*a);face=facing=0
 animateHero(dt,0,-dt*1.708);hero.shield.visible=false;hero.blade.visible=false
 q.torch.position.copy(hero.shield.getWorldPosition(V()));q.fire.intensity=18+2*sin(t*24)
 if(Math.floor(t*3)!==Math.floor((t-dt)*3))fx40('walk1',.43,.78)
 caption.textContent='THE BELL CELLAR'
 return show(q.stairs,.65,P.y+2.08,P.z+2.72,P.x,P.y+1,P.z)}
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
 if(local>8.8&&local<9.85)local=9.32+Math.pow((local-9.32)/.525,3)*.525
 dodge=0
 q.t=local-dt;frame68(dt)
 return}
 if(t<48.9){
 if(!q.duel){hero.blade.quaternion.identity();foe.blade.quaternion.identity();runW=0;for(let s of sparksW)s.visible=false}
 q.duel=true;q.t=0;$('duel72').hidden=false
 let beat=t<42.6?0:t<44.4?1:t<46.75?2:3
 let u=t-[40.5,42.6,44.4,46.75][beat],hit=[.65,.89,1.15,.65][beat]
 let lunge=r(40.5,40.9)*Math.exp(-9*(u-hit)**2),side=.56*sin((t-40.5)*1.45)*r(40.5,41)*(1-r(48,48.9))
 q.lock-=dt;dodge=Math.max(0,dodge-dt);atk=Math.max(0,atk-dt/(heavy32?.85:.52))
 P.set(side,0,-11.35+sin(pi*dodge/.61)*1.1-.44*sin(pi*atk));A.set(side*.65,0,-14.45+.64*lunge)
 action=['Crosscut','Impale','Bell breaker','Crosscut'][beat];phase=Math.min(1.95,u);poseW(dt);animateHero(dt,0,0)
 q.flare.position.set(side,1.46,-12.48)
 if(atk>0&&atk<.55&&!q.landed){q.hits++;q.landed=true;fx40('clang',.7,1.1);q.flare.intensity=33}
 if(atk>.8)q.landed=false
 if(u>=hit&&u-dt<hit){if(dodge>.06){q.parries++;fx40('blade1',.4)}else{q.flare.intensity=40;fx40('hit',.58);q.lock=.32;atk=0}}
 q.flare.intensity*=Math.exp(-dt*7)
 foe.body.rotation.z=.13*q.flare.intensity/40
 caption.textContent='Strike K · Heavy H · Roll I　 |　 Hits '+q.hits+'　 Dodges '+q.parries
 return show(vault,3.4+.42*sin(t*1.5),2.3-.55*lunge,-8.8,side,1.36,-13)}
 q.duel=false;$('duel72').hidden=true;foe.body.rotation.z=0
 if(t>=52&&q.dropped){
 let d=t-52
 q.dropped.position.copy(q.release);q.dropped.position.x+=Math.min(.86,d*1.5)
 q.dropped.position.y=Math.max(.09,q.release.y-5*d*d)
 q.dropped.quaternion.copy(q.startAngle).slerp(new T.Quaternion().setFromAxisAngle(V(0,1,0),-.73),r(52,52.5))
 if(cue(52.53))fx40('clang',.48,.81)}
 if(t<53.5){
 let kick=r(48.9,49.2)-r(49.23,49.61),push=r(49.2,49.53)-r(49.56,50.13)
 let strike=r(49.58,50.1),catching=r(50.38,51.4),pull=r(51.6,53.5)
 let shock=r(50.1,50.29)-r(50.46,51.19)
 P.set(0,.38*push+.35*(strike-catching),-11.35+1.04*push-1.74*strike)
 A.set(0,0,-14.43+.94*kick-.18*shock)
 action='Bell breaker';phase=.42+.86*strike
 dodge=0;heavy32=true;cut43=3;atk=(1-strike)*r(49.38,49.6)+.44*strike
 poseW(dt);animateHero(dt,0,0)
 hero.shield.visible=false;foe.shield.visible=false;hero.blade.visible=true
 waist.rotation.x+=.46*push; pivotW.rotation.x+=.28*shock-.19*strike
 let leg=armorW[0].parts
 if(kick>0){
 let hip=V(-.155,.87,.04),knee=V(-.155,.49+.45*kick,-.41*kick),foot=V(-.15,.12+.63*kick,-.91*kick)
 span(leg[0],hip,knee);span(leg[1],knee,foot);leg[2].position.copy(foot)}
 let mask=torsoW.localToWorld(V(-.04,1.79,-.26)),h=hero.blade.getWorldPosition(V())
 let target=mask.clone().lerp(V(.35,1.83,-13.59),catching)
 let dir=target.clone().sub(h).normalize().applyQuaternion(hero.blade.parent.getWorldQuaternion(new T.Quaternion()).invert())
 hero.blade.quaternion.slerp(new T.Quaternion().setFromUnitVectors(V(0,0,-1),dir),strike)
 let grip=hero.blade.localToWorld(V(0,0,-.82)).lerp(V(0,1.54,P.z),pull)
 if(catching>0){
 let parts=armorW.find(l=>l.s<0).parts,shoulder=V(-.355,.364,0).applyQuaternion(pivotW.quaternion).add(V(0,1.03,0))
 let hand=foe.shield.position.clone().lerp(foe.body.worldToLocal(grip.clone()),catching)
 let elbow=joint(shoulder,hand,V(-1,-1,0),.5)
 span(parts[3],shoulder,elbow);span(parts[4],elbow,hand);q.grip.visible=true;q.grip.position.copy(foe.body.localToWorld(hand))}
 if(t>=52){
 if(!q.dropped){
 q.dropped=hero.blade.clone();q.props.add(q.dropped)
 hero.blade.updateWorldMatrix(true,false)
 hero.blade.matrixWorld.decompose(q.dropped.position,q.dropped.quaternion,q.dropped.scale)
 q.release=q.dropped.position.clone();q.startAngle=q.dropped.quaternion.clone()}
 hero.blade.visible=false}
 if(cue(49.2))fx40('hit',.85,.62)
 if(cue(49.79))fx40('blade0',.86,.76)
 if(cue(50.1)){fx40('clang',1,.59);q.origin=mask.clone()}
 if(cue(51.4))fx40('chain',.85,1.4)
 q.scar.visible=t>=50.1
 let d=t-50.1,flash=d<0?0:Math.exp(-10*d)
 sparksW.forEach((o,j)=>{o.visible=d>=0&&d<.66
 if(o.visible)o.position.copy(q.origin||mask).add(V(sin(j*7)*3,1+j%4-8*d,cos(j)*2).multiplyScalar(d))})
 q.flare.position.copy(mask).lerp(grip,catching);q.flare.color.setHex(0x99ddff);q.flare.intensity=5+flash*47+12*catching
 caption.textContent=t<50?'':'“Your king condemned me to a thousand years of darkness.”'
 if(t<49.95)return show(vault,4.6,1.28,-11,0,1.62,-12.65)
 let focus=mask.clone().lerp(grip,catching)
 return show(vault,1.32+pull*3.38,focus.y+.14-.18*flash,-12.18,focus.x,focus.y,focus.z)}
 if(t<60){
 let lift=r(53,56),fade=r(57.2,59.65)
 if(cue(54))fx40('magic',.9,.6)
 if(cue(59))fx40('bell',1,.46)
 caption.textContent=t<54.25?'“Your king condemned me to a thousand years of darkness.”':'“Let us see what a single century does to you.”'
 dodge=atk=0;action='Bell breaker';phase=.79+.49*r(50,51.5)
 P.set(0,lift*.98,-11.45-1.65*r(51,53.5));A.set(0,0,-14.43)
 poseW(dt);animateHero(dt,0,0)
 hero.shield.visible=false;hero.blade.visible=false
 foe.shield.visible=false;hero.body.scale.setScalar(1-fade)
 let grip=V(0,1.54+P.y,P.z),hand=foe.body.worldToLocal(grip.clone())
 let shoulder=V(-.355,1.4,0),elbow=joint(shoulder,hand,V(-1,-1,0),.5)
 let parts=armorW.find(l=>l.s<0).parts
 if(t>52){span(parts[3],shoulder,elbow);span(parts[4],elbow,hand);q.grip.visible=true;q.grip.position.copy(grip)}
 q.bits.forEach((o,i)=>{
 let d=Math.max(0,t-(i%2?53.5:53.55))
 o.visible=d>0;o.position.set(sin(i*8)*d,Math.max(.08,1.3+d*(i%6)-6*d*d),-11.7+cos(i*13)*d)
 o.rotation.set(i+d*3,i+d,i)
 if(t>57){o.position.set((.2+fade)*sin(i+t*4),P.y+i%9*.19+fade*2,P.z+(.2+fade)*cos(i+t*4));o.scale.setScalar(.09*(1-fade))}})
 q.seal.visible=t>53;q.material.color.setHex(0xa159ff);q.material.opacity=r(53,55)
 q.seal.position.copy(P);q.seal.position.y+=1
 q.seal.children.forEach((o,i)=>{o.rotation.set(t+i,t*.6,t);o.scale.setScalar((1.6+i*.32)*(1-fade))})
 q.flare.color.setHex(0x9847ff);q.flare.position.copy(grip);q.flare.intensity=12+lift*46
 return show(vault,4.7-3.5*r(54,59),1.65+lift,-11.9,0,1.5+lift,-13.33)}
 // Match cuts keep the throne and crown in the same place across generations.
 if(t<68){
  let age=t<62.1?0:t<64.35?1:t<66.4?2:3
  q.kingRoot.visible=false
  q.layers.forEach((g,i)=>g.visible=i<=age)
  q.hall.children.forEach(o=>{
   if(!o.isMesh)return
   if(o.material===hot)o.visible=age===0&&t<61.12+o.position.z*.09
   if(o.material===red)o.visible=age<2
   if(o.position.y===1.31)o.visible=age===0
  })
  q.lamp.color.setHex([0xffb563,0x96b8e0,0xffae69,0xcadaff][age])
  q.lamp.intensity=[30-24*r(60.8,61.7),16,26,12][age]
  q.day77.intensity=[.3,1.6,2.5,1.15][age]
  q.day77.color.setHex([0xffdda0,0x99c8ff,0xffca81,0xbfe7ff][age])
  q.day77.position.set(-4+age*2,5,1)
  q.hall.fog.color.setHex([0x241815,0x344659,0x503621,0x3e5061][age])
  if(cue(61.12))fx40('wind',.34,.78)
  if(cue(62.1))fx40('bell',.44,.7)
  if(cue(64.35))fx40('thunder',.43,.72)
  if(cue(64.79))fx40('gate',.54,.6)
  if(cue(66.4))fx40('bell',.48,.55)
  for(let [i,o] of q.fall77.entries()){
   let u=clamp((t-64.36-i*.018)/.69,0,1)
   o.position.y=.16+(1-u*u)*(2.6+.45*(i%4))+.11*Math.abs(sin(11*u))*(1-u)
   o.position.x=1.64+.51*sin(i*3.6)+u*.52*cos(i)
   o.rotation.set(i+u*2.4,u*3,i*.4+u)
  }
  q.drift77.forEach((o,i)=>{
   o.visible=age!==0
   let v=(i*.618+t*(age===2?.33:.19))%1
   o.position.set(3.2*sin(i*31)+.45*sin(t*2+i),4.8*(1-v),2*cos(i*12)-1)
   o.rotation.set(i+t,t*2,i)
   o.material=age===2?q.leaf77:q.snow77
  })
  caption.textContent=['','YEAR 23','YEAR 61','YEAR 99'][age]
  $('shade68').style.opacity=Math.max(1-r(60,60.65),r(67.38,68))
  return show(q.hall,.36,1.48,4.3-1.6*r(60,68),0,1.61,-3)
 }
 wake77(q,t,r,cue,show,caption)
}

function age77(q){
 let hall=q.hall
 q.layers=Array.from({length:4},()=>group(0,0,0,hall))
 let [first,abandoned,broken,wild]=q.layers
 let crown=group(0,.59,-2.34,first)
 post(crown,gold,0,.068,0,.191,.096,.191)
 for(let j=0;j<9;j++)shape(crown,cone,gold,.166*sin(j*.698),.173,.166*cos(j*.698),.048,.17,.048)
 q.day77=new T.DirectionalLight(0xe3efff,1);hall.add(q.day77)
 for(let s of [-1,1]){
  for(let j=0;j<23;j++){
   let x=s*(1.48+.93*sin(j*5)),z=-1.82+3.59*cos(j*11)
   shape(abandoned,rock,0x796446,x,.064,z,.083,.034,.143,.05,j,.13)
   shape(broken,rock,stone,s*(2.52+.65*sin(j*3)),.099,z,.27,.16,.23,j,j,.6)
   shape(wild,rock,0xd5dce0,s*(1.95+.53*sin(j*3)),.133,z,.47,.12,.38,j*.04,j,.03)
  }
  box(broken,wood,2.5*s,1.16,-2.25,.23,4.35,.22,.91,0,s*.55)
  for(let j=0;j<8;j++)box(broken,0x591e22,s*(2.04+.181*j),5.33-.13*sin(j*8),-5.5,.187,1.55+.47*cos(j*8),.04,0,0,.016)
  for(let j=0;j<4;j++)for(let k=0;k<14;k++){
   let x=s*(1.34+j*.5+.18*sin(k*.69+j)),y=4.75-k*.21-j*.24
   box(wild,0x403927,x,y,-5.36,.034,.28,.035,0,0,-s*.5*cos(k*.69+j))
   for(let side of [-1,1])orb(wild,0x4a6241,x+side*.093,y,-5.31,.135,.066,.032,0,0,side*.53)
  }
 }
 for(let j=0;j<12;j++)box(broken,0x572328,-1.16+j*.21,.022,2.8+.12*sin(j*7),.204,.032,6.5+.67*sin(j*7))
 q.fall77=Array.from({length:17},(_,i)=>shape(broken,rock,stone,0,3,-1.28+1.14*cos(i*7),.23,.194,.29))
 q.snow77=new T.MeshBasicMaterial({color:0xe1ecff})
 q.leaf77=new T.MeshBasicMaterial({color:0xbb6d33})
 q.drift77=Array.from({length:66},()=>shape(hall,rock,q.snow77,0,0,0,.026,.013,.017))
 // Keep moving stones separate from the static batches.
 for(let o of q.fall77)broken.remove(o)
 for(let a of q.layers){cast52(a);a.visible=false}
 broken.add(...q.fall77)
 q.drift77.forEach(o=>o.visible=false);q.day77.intensity=0
 q.crypt=group(0,height39(0,18),18,S)
 q.ring77=group(0,.023,0,q.crypt)
 q.glow77=new T.MeshBasicMaterial({color:0xa77eff,transparent:true})
 for(let j=0;j<32;j++)box(q.ring77,q.glow77,1.19*sin(j*pi/16),0,1.19*cos(j*pi/16),.186,.008,j%4?.019:.121,0,j*pi/16)
 cast52(q.ring77)
 q.dust77=Array.from({length:38},()=>shape(q.crypt,rock,q.snow77,0,0,0,.006,.009,.006))
}
function wake77(q,t,r,cue,show,caption){
 if(!q.changed){
  bag60.suit='wrap';g.exile68=true
  revive30();P.set(0,0,18);groundActors39();terrain39();sky.position.copy(P)
  q.changed=true;hero.root.visible=true
  hero.body.scale.setScalar(1);hero.root.rotation.set(0,0,0);hero.body.rotation.set(0,0,0)
  equip(false);hero.shield.visible=false;sceneFist68.visible=true
  hero.arm.rotation.set(0,0,0)
 }
 let breath=sin((t-68)*3.8),wake=r(68.9,70.2),brace=r(70.1,71.45),push=r(71.45,72.84),stand=r(72.82,74.56),settle=r(74.5,75.45)
 let lean=-.12+.21*wake-.93*brace+.35*push+.49*stand+.014*breath
 let y=.204+.009*breath+.21*push+.47*stand
 let z=(-.38*push-.16*stand)*(1-settle)
 hero.body.position.set(0,y-.88,z)
 waist.rotation.set(lean,.075*sin(t*2)*brace*(1-stand),-.115*brace*(1-stand))
 neck29.rotation.set(-.7+.59*wake-.28*brace+.39*stand+.033*breath,.49*(r(69.38,70.35)-r(70.35,71.3))-.34*(r(74.55,75.4)-r(75.45,76.4)),0)
 chest.updateWorldMatrix(true,false)
 for(let l of limbsV2){
  let s=l.s,hip=V(.139*s,.88,0),pole=V(.21*s,.8*(1-stand),-1)
  let plant=r(s>0?69.95:70.58,s>0?71.38:71.84)
  let foot=V(s*(.198+.055*plant),.119+.88-y+.092*sin(pi*plant),-.823+.056*s+plant*(s>0?.168:.45)-z)
  foot.sub(hip).clampLength(.16,.874).add(hip)
  let knee=joint(hip,foot,pole,.439)
  span(l.upper,hip,knee);span(l.lower,knee,foot);l.shoe.position.copy(foot)
  l.shoe.rotation.set(-1.05*(1-plant),-.15*s,0)
  let shoulder=V(.353*s,1.365,0),hand=V(.444*s,1.008,-.414)
  let floor=chest.worldToLocal(V(.48*s,.093,-.395).add(P))
  let support=s<0?floor:chest.worldToLocal(knee.clone().add(P).add(hero.body.position).add(V(.023,.134,-.03)))
  hand.lerp(support,brace*(1-r(s<0?71.7:72.6,s<0?72.94:74.35)))
  hand.lerp(V(s*.453,.846,-.21),stand)
  hand.lerp(V(.255*s,1.34+.06*s,-.32),settle)
  hand.sub(shoulder).clampLength(.11,.657).add(shoulder)
  let elbow=joint(shoulder,hand,V(.66*s,-.8,1),.33)
  span(l.sleeve,shoulder,elbow);span(l.bracer,elbow,hand)
  ;(s>0?hero.arm:sceneFist68).position.copy(hand)
 }
 q.glow77.opacity=.87*(1-r(68.65,69.66))
 q.dust77.forEach((a,i)=>a.position.set(1.8*sin(42*i)+.13*sin(i+t),2.66*((i*.61+t*.053)%1),-1.1+1.14*cos(7*i)))
 if(cue(69.19))fx40('magic',.31,.64)
 if(cue(71.36))fx40('tap',.39,.59)
 if(cue(72.15))fx40('walk2',.42,.77)
 if(cue(74.68))fx40('bell',.45,.68)
 $('shade68').style.opacity=1-r(68,68.65)
 caption.textContent=t<70.67?'ONE HUNDRED YEARS LATER':t<74.86?'':'RAVENBROOK  ·  THE BROKEN SEAL'
 let turn=r(71.5,77.15),lift=r(69.9,74.7),angle=pi-.24+.24*wake-(pi-.077)*turn
 let radius=1.29+.81*lift+2.464*turn
 let x=radius*sin(angle),zCam=radius*cos(angle)
 show(S,P.x+x,P.y+.81+.94*lift+.375*turn,P.z+zCam,P.x+.228*turn,P.y+.93+.53*stand,P.z-.14-.32*push-1.54*turn)

}

let pending81,festival81,ready81=false
function queue81(m){
 let i=index74(m)
 if(i<0||scene68||pending81?.i===12)return
 pending81={i,actor:m===foe?foe.root:m.o,name:m===foe?'The Hollow Warden':m.title||'The Thorn Rider'}
}
function begin81(){
 let q=pending81;pending81=null
 film74=null;keys={};jx=jz=0
 q.victory=true;q.started=true;q.time=0;scene68=q
 q.stage=q.i===12?vault:S
 let p=q.actor.position
 q.root=group(p.x,p.y,p.z,q.stage)
 q.body=q.actor.clone();q.body.position.setScalar(0);q.body.visible=true;q.root.add(q.body)
 q.yaw=q.actor.rotation.y
 q.light=new T.PointLight(tint74[q.i],0,9);q.light.position.y=1.4;q.root.add(q.light)
 q.mat=new T.MeshBasicMaterial({color:tint74[q.i]})
 q.particles=Array.from({length:55},()=>shape(q.root,rock,q.mat,0,0,0,.026,.057,.026))
 document.querySelector('main').hidden=true;$('film68').hidden=false;$('begin72').hidden=true
 $('duel72').hidden=true;$('skip68').onclick=finish81
 $('shade68').style.opacity=0
 music74(-1)
}
function finish81(){
 let q=scene68;if(!q?.victory)return
 q.root.removeFromParent();q.mat.dispose()
 if(festival81)festival81.root.visible=false
 if(q.restore81){
 for(let [o,v] of q.restore81)o.visible=v
 sky.position.copy(P)
 }
 scene68=null;$('film68').hidden=true;document.querySelector('main').hidden=false
 $('caption68').textContent='';$('shade68').style.opacity=0
 if(q.i===12)say('The Hollow Warden has fallen · Leave the cellar and ring the village bell',7)
 draw()
}
function festivalBuild81(){
 let root=group(),sites=[[0,10,'Ravenbrook',0],[120,4,'Alderwick',0],...places55.map(t=>[...t.at(0,7),t.name,t.yaw])]
 let lamp=new T.PointLight(0xffae58,32,10);lamp.position.y=2.35;root.add(lamp)
 let dancers=Array.from({length:8},(_,i)=>{
 let o=group(0,0,0,root)
 return {o,rig:town35.figure(o,i,'Keeper',[0x903645,0x397989,0xa77334,0x65529a][i%4])}})
 for(let s of [-1,1])post(root,wood,s*3.6,1.9,-2,.07,3.8,.07)
 for(let j=-8;j<=8;j++){
 let y=3.14+.009*j*j
 box(root,wood,j*.42,y,-2,.44,.024,.022,0,0,.043*j)
 if(j%2===0){orb(root,light,j*.42,y-.19,-2,.13,.18,.13);post(root,gold,j*.42,y-.02,-2,.09,.065,.09)}
 else shape(root,cone,red,j*.42,y-.22,-2,.17,.44,.055,pi,0,0)}
 let confetti=Array.from({length:48},(_,i)=>box(root,[light,hot,red][i%3],0,0,0,.04,.083,.009))
 let stars=group(0,0,0,root)
 for(let j=0;j<20;j++){
 let o=group(0,0,0,stars)
 orb(o,hot,0,0,0,.17,.17,.17)
 shape(o,cone,j%2?hot:light,3.6,3.6,0,.115,10.2,.115,0,0,-pi/4)}
 return {root,sites,dancers,confetti,stars,lamp}
}
function party81(site,t,film=false){
 let {root,dancers,stars,confetti,lamp}=festival81
 root.visible=!!site;if(!site)return
 let [x,z,name,yaw]=site
 root.position.set(x,height39(x,z),z);root.rotation.y=yaw
 lamp.intensity=26+4*sin(t*5)
 dancers.forEach(({o,rig},i)=>{
 let a=i*pi/4+t*.47,b=t*6.4+i*.72
 o.position.set(2.17*sin(a),.13*Math.abs(sin(b)),2.17*cos(a))
 o.rotation.y=a+pi+.32*sin(b*.5);rig.torso.rotation.z=.14*sin(b)
 rig.head.rotation.x=-.19+.1*cos(b)
 for(let l of rig.limbs){
 l.arm.rotation.z=l.s*(1.86+.63*sin(b+l.s));l.fore.rotation.x=-.62+.34*cos(b)
 l.thigh.rotation.x=.42*l.s*sin(b);l.shin.rotation.x=.56*Math.max(0,-l.s*sin(b))}})
 confetti.forEach((o,i)=>{o.position.set(3*sin(i*13)+.45*sin(t+i),4.6-(i*.732+t*1.16)%4.6,2.5*cos(i*8));o.rotation.set(t*4,i+t,t+i)})
 stars.visible=film||night
 stars.children.forEach((o,i)=>{
 let u=(t*(.31+i%4*.046)+i*.618)%1
 o.position.set(37*sin(i*43)+21-49*u,49-49*u,-34-i%5*5)
 o.scale.setScalar(Math.sin(pi*u))})
}
function victory81(q,dt){
 let t=q.time+=dt,final=q.i===12,p=q.root.position
 let r=(a,b)=>{let u=clamp((t-a)/(b-a),0,1);return u*u*(3-2*u)}
 let cue=a=>t>=a&&t-dt<a
 if(t>=(final?22:3.85))return finish81()
 let cap=$('caption68'),shade=$('shade68')
 if(!final||t<4.2){
 let v=t/(final?1.44:1),fall=clamp((v-.63)/.85,0,1)**2
 let side=q.i%3===0?1:q.i%3===1?-1:.34
 q.body.rotation.set(.14*sin(v*6)*(1-fall)-1.49*fall,q.yaw,.24*side*sin(pi*fall),'YXZ')
 q.body.position.y=.32*fall*q.body.scale.y
 q.body.visible=v<2.03
 let burst=r(1.47,2.05),fade=r(2.1,final?4:3.78)
 q.light.intensity=(8+69*burst)*(1-fade)
 q.particles.forEach((o,i)=>{
 let a=i*2.4+v*.6,d=(.22+i%7*.18)*burst
 o.position.set(sin(a)*d,.22+burst*(i%11*.13)+fade*(1+i%6),cos(a)*d)
 o.rotation.set(i+t*3,t,i);o.scale.setScalar(.056*burst*(1-fade))})
 if(cue(final?2.13:1.48))fx40('armor',.83,.55)
 if(cue(final?2.85:2))fx40('bell',.82,final?.49:.88)
 let a=q.yaw+2.16+.78*r(0,3.9),d=5.7-1.55*r(0,3.4)
 C.position.set(p.x+d*sin(a),p.y+1.42+.9*r(0,3.8),p.z+d*cos(a))
 C.lookAt(p.x,p.y+1.42-.84*fall+fade,p.z)
 cap.textContent=v<1.46?'':q.name+'  ·  DEFEATED'
 shade.style.opacity=final?r(3.8,4.2):0
 return R.render(q.stage,C)}
 festival81??=festivalBuild81()
 let f=festival81,shot=Math.min(4,Math.floor((t-4.2)/3.56)),site=f.sites[[0,1,2,10,0][shot]]
 if(q.shot!==shot){
 q.restore81??=terrainChunks.map(c=>[c.o,c.o.visible])
 q.shot=shot;fx40('bell',.46,.72+.11*shot)
 for(let c of terrainChunks)c.o.visible=(c.x-site[0])**2+(c.z-site[1])**2<180**2}
 party81(site,t,true)
 let u=(t-4.2)/3.56-shot
 let eye=f.root.localToWorld(V(2.2*sin(t*.78),shot===0?1.8:2.2+1.3*u,7.1))
 C.position.copy(eye);C.lookAt(f.root.localToWorld(V(0,shot===0?7-5.6*u:1.72,0)))
 sky.position.copy(eye);sky.material.uniforms.daylight.value=0;sky.material.uniforms.overcast.value=0
 S.background.setHex(0x101933);S.fog.color.copy(S.background);S.fog.density=.003
 hemi34.intensity=1;sun.intensity=.32;rain34.visible=false
 cap.textContent=shot===0?'THE STARS RETURN':shot===4?'THE VALE IS FREE':site[2].toUpperCase()
 shade.style.opacity=Math.max(1-r(4.2,4.65),r(21.25,22))
 R.render(S,C)
}
