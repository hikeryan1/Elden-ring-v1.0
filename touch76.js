// Separate pointer ownership lets a thumb keep steering while another turns or attacks.
function controls76(){
 const pad=$('pad'),stick=$('stick'),canvas=R.domElement
 let origin,radius,queued=null,sprint=false
 const buttons=new Map()
 function capture(el,e){
  if(e.cancelable)e.preventDefault()
  try{el.setPointerCapture(e.pointerId)}catch{}
 }
 function bind(el,start,move,end){
  el.onpointerdown=start
  if(move)el.onpointermove=move
  el.onpointerup=el.onpointercancel=el.onlostpointercapture=end
  el.oncontextmenu=e=>e.preventDefault()
 }
 function center(){
  padId=null;jx=jz=0;sprint=false;stick.style.transform=''
 }
 function steer(e){
  if(e.pointerId!==padId||paused)return
  let x=e.clientX-origin.x,y=e.clientY-origin.y,d=Math.hypot(x,y)
  let amt=Math.min(1,Math.max(0,(d-2)/(radius-2)))
  let scale=amt/Math.max(1,d)
  jx=x*scale;jz=-y*scale
  sprint=amt>(sprint?.78:.9)
  stick.style.transform='translate3d('+jx*radius+'px,'+(-jz*radius)+'px,0)'
 }
 bind(pad,e=>{
  if(paused||padId!==null)return
  padId=e.pointerId;capture(pad,e)
  const r=pad.getBoundingClientRect()
  origin={x:r.left+r.width/2,y:r.top+r.height/2}
  radius=Math.min(52,r.width*.295)
  steer(e)
 },steer,e=>{if(e.pointerId===padId)center()})
 bind(canvas,e=>{
  if(lookId!==null||paused)return
  capture(canvas,e);lookId=e.pointerId;drag=[e.clientX,e.clientY]
 },e=>{
  if(!drag||paused||lookId!==e.pointerId)return
  const touch=e.pointerType==='touch'||e.pointerType==='pen'
  const dx=e.clientX-drag[0],dy=e.clientY-drag[1]
  drag[0]=e.clientX;drag[1]=e.clientY
  cam+=dx*(touch?(ranged60()?.007:.0085):.006)
  pitch=clamp(pitch+dy*(touch?.0062:.005),ranged60()?-.65:-.28,.76)
 },e=>{if(e.pointerId===lookId)lookId=drag=null})
 function waiting(k){
  return dodge>0||atk>0&&(k!=='i'||atk>=.34)||k==='o'&&recovery>0
 }
 function release(id){
  const b=buttons.get(id);if(!b)return
  buttons.delete(id)
  for(let held of buttons.values())if(held===b)return
  b.classList.remove('held76');keys[b.dataset.k]=0
 }
 for(let b of document.querySelectorAll('[data-k]')){
  bind(b,e=>{
   if(paused||b.disabled)return
   capture(b,e)
   const k=b.dataset.k
   buttons.set(e.pointerId,b);b.classList.add('held76')
   if(['h','k','i','o'].includes(k)){
    queued=null
    // Accept one slightly early tap without skipping stamina, recovery or cast rules.
    if(!film74&&!cast37&&dizzy<=0&&drink29<0&&waiting(k)){
     queued={k,until:performance.now()+145};return
    }
   }
   press(k)
  },null,e=>release(e.pointerId))
 }
 function reset(){
  for(let id of buttons.keys())release(id)
  center();drag=lookId=queued=null
 }
 window.addEventListener?.('blur',reset)
 window.addEventListener?.('resize',reset)
 document.addEventListener?.('visibilitychange',()=>{if(document.hidden)reset()})
 return {
  running:()=>sprint,
  frame(){
   if((paused||film74||dead)&&(buttons.size||queued||padId!==null||lookId!==null))reset()
  },
  step(){
   if(!queued)return
   let {k,until}=queued
   if(performance.now()>until||cast37||dizzy>0||drink29>=0||dead){queued=null;return}
   if(waiting(k))return
   queued=null;press(k);keys[k]=0
  }
 }
}
