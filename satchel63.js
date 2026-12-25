(()=>{
const art={
Sword:'M12 53L22 37 18 32 21 29 26 33 48 7 57 4 54 15 31 38 36 43 32 46 27 42 15 56 10 57Z M27 36L52 10',
Bow:'M6 9Q49 12 54 55L6 9M10 50L51 8M41 9L55 5 51 19M9 42L9 52 19 52',
Wand:'M9 56L38 20 32 10 41 14 46 3 55 6 57 16 46 24 41 23 13 58Z M41 14L46 24 55 6',
Shield:'M8 15L32 5 56 15Q53 47 32 59Q11 46 8 15Z M15 19L32 12 49 19Q46 42 32 51Q17 40 15 19Z M32 13V50L24 29 32 22 40 29 32 50',
Armor:'M6 22L12 9 23 6Q32 21 41 6L52 9 59 22 49 26 45 44 50 54 32 59 14 54 19 44 15 26Z M12 9L16 25 32 35 48 25 52 9M19 42L32 46 45 42M17 48L32 52 47 48',
Talisman:'M14 6Q19 25 32 29Q45 25 50 6L32 33Z M32 24L47 40 32 59 17 40Z M32 30L40 40 32 52 24 40Z',
Material:'M6 48L13 22 27 9 40 14 54 30 58 47 36 56Z M6 48L23 37 27 9 40 32 54 30M23 37L36 56 40 32Z',
Seed:'M43 5Q52 25 47 41C35 72 5 51 20 31Q36 16 43 5Z M19 51Q36 39 43 5M24 45L23 33M30 37L41 33',
Herb:'M14 58Q23 35 45 16M24 40Q2 35 8 18Q26 22 24 40M27 34Q31 5 55 5Q52 29 27 34M19 49Q36 31 54 42Q42 58 19 49',
Flask:'M24 7H40V13H37V23Q59 34 49 52Q32 64 15 52Q5 34 27 23V13H24Z M15 35Q32 41 49 35M27 17H37M32 26L39 41 32 53 25 41Z',
Relic:'M32 4L39 22 57 18 48 34 55 48 39 46 32 60 25 46 9 48 16 34 7 18 25 22Z M32 15L43 34 32 50 21 34Z',
Coin:'M32 6A26 26 0 1 0 32 58A26 26 0 1 0 32 6M32 12A20 20 0 1 1 32 52A20 20 0 1 1 32 12M32 17L41 32 32 47 23 32Z'}
let selected='',filter='All'
function icon(x){
let hue=[...x.id].reduce((a,c)=>a+c.charCodeAt(0),0)%6
let color={Seed:'#ffd155',Herb:'#86ad68',Flask:'#d84b39',Coin:'#dbac49'}[x.icon]||['#a3b8cf','#b67555','#d5bc83','#91b1a1','#ad95cb','#84cadd'][hue]
return '<svg viewBox="0 0 64 64" aria-hidden="true"><path fill="'+color+'" stroke="#eed7a5" stroke-width="1.3" stroke-linejoin="round" d="'+art[x.icon]+'"/><path fill="url(#shade63)" d="'+art[x.icon]+'"/></svg>'
}
window.satchel63=(el,rows,tab,status,extra,event)=>{
if(!event){filter='All';selected=rows.find(r=>r.group==='Weapons'&&r.on)?.id||''}
if(event?.filter63)filter=event.filter63
let groups=['All',...new Set(rows.map(x=>x.group))]
if(!groups.includes(filter))filter='All'
let list=rows.filter(x=>filter==='All'||x.group===filter)
let x=list.find(i=>i.id===(event?.pick63||selected))||list[0]
selected=x.id
let nav=el.closest('article').querySelector('nav')
nav.querySelectorAll('button').forEach(b=>b.classList.toggle('active63',b.dataset.tab===tab))
let grid=el.querySelector('.grid63'),scroll=event&&!event.filter63?grid?.scrollTop:0
if(!event?.pick63||!grid){
el.innerHTML='<svg width="0" height="0" style="position:absolute"><linearGradient id="shade63" x2="1" y2=".5"><stop stop-color="#000" stop-opacity=".65"/><stop offset=".48" stop-color="#fff" stop-opacity=".3"/><stop offset=".51" stop-color="#000" stop-opacity=".15"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></linearGradient></svg><div class="status63">'+status+'</div><div class="cols63"><div><div class="filters63">'+groups.map(t=>'<button data-filter63="'+t+'" class="'+(filter===t?'active63':'')+'">'+t+'</button>').join('')+'</div><div class="grid63">'+list.map(i=>'<button data-pick63="'+i.id+'" title="'+i.name+'" aria-label="'+i.name+'">'+icon(i)+(i.on?'<b>◆</b>':'')+'<em>'+(i.count??'')+'</em></button>').join('')+'<i></i>'.repeat(Math.max(0,30-list.length))+'</div></div><aside></aside></div>'+extra
}
if(!event?.pick63)el.querySelector('.grid63').scrollTop=scroll||0
el.querySelectorAll('[data-pick63]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.pick63===selected))
el.querySelector('aside').innerHTML='<small>'+x.group+(x.on?'　◆ Equipped':'')+'</small><h3>'+x.name+'</h3>'+icon(x)+'<p>'+x.desc+'</p><div class="stats63">'+x.stats+'</div>'+x.buttons
}
})()
