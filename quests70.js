function active70(){
 if(below)return 'main'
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
