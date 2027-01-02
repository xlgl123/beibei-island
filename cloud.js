'use strict'
const endpoint='https://home.alingmioka.xyz/bebe-v1/'
let courses=[],token='',account='',revision=0,initial=null,pending=false,busy=false,blocked=false,joined=false,delay
const el=id=>document.getElementById(id)
async function api(path,method='GET',value){
 const headers={}
 if(token)headers.Authorization='Bearer '+token
 if(value)headers['Content-Type']='application/json'
 const fallback=typeof AbortSignal.timeout!=='function'?new AbortController():null
 const timeout=fallback?setTimeout(()=>fallback.abort(),20000):null
 try{
  const response=await fetch(endpoint+path,{method,headers,credentials:'omit',body:JSON.stringify(value),cache:'no-store',signal:fallback?.signal||AbortSignal.timeout(20000)})
  if(!response.ok)throw response.status
  if(response.status!==204)return await response.json()
 }finally{if(timeout)clearTimeout(timeout)}
}
let resetting=false
function gate(create,reset=false){
 resetting=reset
 el('resetFields').hidden=!reset
 el('rescueKey').required=el('repeatPass').required=reset
 el('passLabel').textContent=reset?'新密码':'密码'
 el('resetLink').hidden=reset||create
 el('rescueKey').value=el('repeatPass').value=el('pass').value=el('code').value=''
 joined=create
 el('invitation').hidden=!create
 el('code').required=create
 el('pass').autocomplete=create||reset?'new-password':'current-password'
 el('submit').textContent=reset?'重置密码':create?'注册并登岛':'登录'
 el('swap').textContent=reset?'返回登录':create?'已有账号，返回登录':'首次登岛，用邀请码注册'
 el('problem').textContent=''
}
el('login').onsubmit=async e=>{
 e.preventDefault()
 if(el('submit').disabled)return
 el('resetLink').disabled=el('submit').disabled=el('swap').disabled=true
 el('problem').textContent=resetting?'正在重置密码…':'正在登岛…'
 let unlocking
 try{
  if(!token){
   const password=el('pass').value
   if(resetting){
    try{
    if(password!==el('repeatPass').value){el('problem').textContent='两次新密码不一致';return}
    if(!confirm('重置会退出所有设备，并使旧密码加密的未同步草稿无法自动恢复。已同步进度保留。继续吗？')){el('problem').textContent='已取消重置';return}
    await api('recover','POST',{name:el('username').value.trim(),code:el('rescueKey').value.trim(),newPwd:password})
    gate(false);el('problem').textContent='已重置，请用新密码登录并重新生成找回码。';return
    }finally{el('resetLink').disabled=el('submit').disabled=el('swap').disabled=false}
   }
   let data=await api(joined?'join':'login','POST',{name:el('username').value.trim(),pwd:password,invite:el('code').value.trim()})
   token=data.token;account=data.name
   unlocking=unlockDrafts(password);el('pass').value='';el('code').value=''
   el('username').disabled=true;el('pass').required=el('code').required=false
  }
  el('problem').textContent='正在载入题卡和进度…'
  let [bank,snapshot]=await Promise.all([api('bank'),api('state'),unlocking])
  courses=bank;revision=snapshot.rev;initial=snapshot.state
  try{await findDrafts()}catch{vault=null}
  let script=document.createElement('script')
  script.src='study.js?v=22'
  script.onerror=()=>{el('problem').textContent='加载失败，请重试';el('submit').disabled=false}
  script.onload=()=>{el('login')?.remove();el('identity').hidden=false;el('who').textContent=account;syncLabel(vault?'已同步':'已同步 · 无本机暂存');showRecovery()}
  document.body.append(script)
 }catch(err){
  await unlocking
  if(err===401){token='';el('username').disabled=false;el('pass').required=true;gate(false)}
  el('problem').textContent=({400:'请检查账号格式和密码长度',401:'账号或密码不正确',403:resetting?'账号或找回码无效，找回码只能使用一次':'邀请码无效或已使用',409:'这个账号已有人使用',429:'尝试过多，五分钟后再试'})[err]||'暂时连不上小岛，请稍后重试'
  el('submit').disabled=false;el('resetLink').disabled=el('swap').disabled=!!token
 }
}
// One encrypted, unacknowledged snapshot per tab. No login token in storage.
let vault=null,localID='',localPrefix='',localVersion=0,localOK=false
let changeNo=0,ackNo=0,retryMs=2000,conflict=false,writing=Promise.resolve(),recovered=[]
const utf8=new TextEncoder()
function base64(bytes){
 let s=''
 for(let i=0;i<bytes.length;i+=8192)s+=String.fromCharCode(...bytes.subarray(i,i+8192))
 return btoa(s)
}
const unbase64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0))
async function unlockDrafts(password){
 vault=null;recovered=[]
 try{
  const tag=base64(new Uint8Array(await crypto.subtle.digest('SHA-256',utf8.encode(account))))
  localPrefix='bebe6:'+tag+':'
  const saltName='bebe6-salt:'+tag
  if(!localStorage.getItem(saltName))localStorage.setItem(saltName,base64(crypto.getRandomValues(new Uint8Array(16))))
  const material=await crypto.subtle.importKey('raw',utf8.encode(password),'PBKDF2',false,['deriveKey'])
  vault=await crypto.subtle.deriveKey({name:'PBKDF2',salt:unbase64(localStorage.getItem(saltName)),iterations:600000,hash:'SHA-256'},material,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])
  localID=localPrefix+(crypto.randomUUID?.()||base64(crypto.getRandomValues(new Uint8Array(16))))
 }catch{vault=null}
}
// Flask can return object keys in a different order.
function stateText(state){
 return JSON.stringify(state,(_,v)=>v&&typeof v==='object'&&!Array.isArray(v)?Object.fromEntries(Object.keys(v).sort().map(k=>[k,v[k]])):v)
}
async function findDrafts(){
 if(!vault)return
 recovered=[]
 for(const key of Object.keys(localStorage).filter(k=>k.startsWith(localPrefix)&&k!==localID)){
  try{
   const raw=localStorage.getItem(key),[iv,cipher]=raw.split('.')
   const buf=await crypto.subtle.decrypt({name:'AES-GCM',iv:unbase64(iv)},vault,unbase64(cipher))
   const d=JSON.parse(new TextDecoder().decode(buf))
   if(d.rev<revision&&stateText(d.state)===stateText(initial)){
    if(localStorage.getItem(key)===raw)localStorage.removeItem(key)
   }else recovered.push({...d,key,raw})
  }catch{recovered.push({key,broken:true})}
 }
 recovered.sort((a,b)=>(b.time||0)-(a.time||0))
}
function storeLocal(){
 const seq=++localVersion
 localOK=false
 if(!vault)return
 const rev=revision,version=changeNo
 writing=writing.catch(()=>{}).then(async()=>{
  if(seq!==localVersion||version<=ackNo)return
  const iv=crypto.getRandomValues(new Uint8Array(12))
  const bytes=utf8.encode(JSON.stringify({rev,time:Date.now(),state:st}))
  const sealed=await crypto.subtle.encrypt({name:'AES-GCM',iv},vault,bytes)
  if(seq!==localVersion||version<=ackNo)return
  localStorage.setItem(localID,base64(iv)+'.'+base64(new Uint8Array(sealed)))
  localOK=true
  if(!busy&&!blocked&&pending)syncLabel('本机已暂存 · 待同步')
 }).catch(()=>{if(seq===localVersion){localOK=false;syncLabel('暂存失败 · 请勿关页')}})
}
let uncertain=null
function confirmWrite(sent,rev){
 uncertain=null
 revision=rev;ackNo=sent;retryMs=2000
 if(changeNo===sent){
  pending=false;localOK=false;localVersion++
  try{localStorage.removeItem(localID)}catch{}
  syncLabel(vault?'已同步':'已同步 · 无本机暂存')
 }else{pending=true;storeLocal()}
}
function showRecovery(){
 const host=el('recover')
 host.replaceChildren();host.hidden=!recovered.length
 recovered.forEach(d=>{
  const line=document.createElement('div')
  const title=document.createElement('span')
  title.textContent=d.broken?'有一份暂存暂时无法读取。':new Date(d.time).toLocaleString('zh-CN')+' · '+(d.rev===revision?'未同步的练习':'与当前云端版本不同，已分开保留')
  line.append(title)
  function action(t,fn){let b=document.createElement('button');b.textContent=t;b.onclick=fn;line.append(b)}
  if(!d.broken){
   if(d.rev===revision)action('恢复并同步',async()=>{
    if(pending||busy||blocked||d.rev!==revision||localStorage.getItem(d.key)!==d.raw)return say('当前进度已变动，请先导出暂存')
    if(!confirm('恢复这份未同步的学习记录？确认后回到首页，可点继续学习。'))return
    st=d.state;go('home');save();await push()
    if(!busy&&!blocked&&!pending&&localStorage.getItem(d.key)===d.raw){
     localStorage.removeItem(d.key);recovered=recovered.filter(v=>v!==d)
    }
    showRecovery()
   })
   action('导出暂存',()=>backup(d.state,'本机暂存'))
  }
  action('移除暂存',()=>{
   if(!confirm('只移除这份本机暂存，无法撤销。请确认已备份。'))return
   if(!d.broken&&localStorage.getItem(d.key)!==d.raw)return say('暂存有更新，请重新登录后查看')
   localStorage.removeItem(d.key);recovered=recovered.filter(v=>v!==d);showRecovery()
  })
  host.append(line)
 })
}
function syncLabel(s){
 el('status').textContent=s
 el('status').classList.toggle('warn',blocked||pending&&!localOK)
}
function save(){
 changeNo++;pending=true;storeLocal()
 if(blocked)return
 syncLabel(vault?'待同步':'待同步 · 无本机暂存')
 clearTimeout(delay);delay=setTimeout(push,400)
}
function retrySync(){
 clearTimeout(delay)
 if(!blocked&&pending){
  syncLabel(localOK?'本机已暂存 · 自动重试':'未同步 · 请勿关页')
  delay=setTimeout(push,retryMs);retryMs=Math.min(retryMs*2,30000)
 }
}
async function push(){
 if(busy||blocked||!pending)return
 clearTimeout(delay)
 if(!navigator.onLine){retrySync();return}
 // Reconcile an interrupted write before sending later edits from this tab.
 if(uncertain&&uncertain.sent!==changeNo){
  busy=true;syncLabel('核对上次同步')
  try{
   const latest=await api('state')
   if(latest.rev===revision+1&&stateText(latest.state)===stateText(JSON.parse(uncertain.snapshot))){
    confirmWrite(uncertain.sent,latest.rev)
   }else if(latest.rev!==revision){
    blocked=conflict=true;syncLabel('进度冲突 · 点此处理');return
   }
   uncertain=null
  }catch(err){
   if(err===401){blocked=true;syncLabel('登录过期 · 点此处理')}
   else retrySync()
   return
  }finally{busy=false}
 }
 busy=true;pending=false;syncLabel('同步中')
 const sent=changeNo,snapshot=JSON.stringify(st)
 try{
  let data=await api('state','PUT',{rev:revision,state:st})
  confirmWrite(sent,data.rev)
 }catch(err){
  pending=true
  if(err===409){
   // The write may have succeeded while the acknowledgement was lost.
   try{
    const latest=await api('state')
    if(stateText(latest.state)===stateText(JSON.parse(snapshot))){
     confirmWrite(sent,latest.rev)
     if(pending)delay=setTimeout(push,20)
     return
    }
   }catch{uncertain={sent,snapshot};retrySync();return}
   blocked=conflict=true;syncLabel('进度冲突 · 点此处理')
  }else if(err===401||err===413){
   blocked=true;syncLabel(err===401?'登录过期 · 点此处理':'记录过大 · 请导出')
  }else{uncertain={sent,snapshot};retrySync()}
  return
 }finally{busy=false}
 if(pending)push()
}
async function refreshState(){
 if(!blocked&&pending)return push()
 if(blocked){
  if(confirm((conflict?'云端已有不同进度，未覆盖。':'有进度未能上传。')+'下载本机进度后重新登录？下载文件可在设置中手动导入，导入会替换云端记录。')){
   backup();await writing;pending=false;location.reload()
  }
  return
 }
 if(busy)return
 try{
  const d=await api('state')
  if(pending||busy||blocked)return
  if(d.rev>revision){
   if(confirm('另一设备更新了进度，加载最新进度并返回首页？')){
    st=d.state;revision=d.rev;go('home');showRecovery()
   }else{syncLabel('云端有更新 · 点击加载');return}
  }
  syncLabel(vault?'已同步':'已同步 · 无本机暂存')
 }catch{syncLabel('未能读取，点击重试')}
}
async function leave(){
 if(pending||busy){await push();if(pending||busy){if(!blocked)syncLabel('未同步，请先处理');return}}
 try{await api('logout','POST',{})}catch(err){if(err!==401){syncLabel('退出失败，请重试');return}}
 location.reload()
}
window.addEventListener('beforeunload',e=>{if(pending||busy){e.preventDefault();e.returnValue=''}})
window.addEventListener('online',()=>{if(pending)push();else if(token&&window.go&&!blocked)refreshState()})
window.addEventListener('offline',()=>{if(token&&!blocked)syncLabel(pending&&localOK?'本机已暂存 · 待联网':'已离线')})
window.addEventListener('pagehide',()=>{if(pending&&!busy&&!blocked)push()})
document.addEventListener('visibilitychange',()=>{if(document.hidden&&pending)push();else if(!document.hidden&&token&&window.go&&!blocked)refreshState()})
if(new Date().getHours()>=18||new Date().getHours()<6)document.body.classList.add('night')
const artReady=new Set(),artErrors=new Map()
async function loadIslandArt(){
 const name=document.body.classList.contains('night')?'C2':'A2'
 if(artReady.has(name))return
 artReady.add(name)
 const path=name+'.webp'
 let src=path,cache
 try{
  if(globalThis.caches&&location.protocol==='https:'){
   cache=await caches.open('bebe-island-art-v1')
   let response=await cache.match(path)
   if(!response){
    response=await fetch(path,{credentials:'omit',cache:'force-cache'})
    if(!response.ok||!response.headers.get('content-type')?.startsWith('image/'))throw Error('image')
    cache.put(path,response.clone()).catch(()=>{})
   }
   src=URL.createObjectURL(await response.blob())
  }
 }catch{}
 const img=new Image()
 img.onload=()=>{
  document.body.style.setProperty('--map'+name,'url("'+src+'")')
  document.body.classList.add('ready'+name)
  artErrors.delete(name)
 }
 img.onerror=()=>{
  if(src!==path){URL.revokeObjectURL(src);cache?.delete(path).catch(()=>{});src=path;img.src=src;return}
  artReady.delete(name)
  const count=(artErrors.get(name)||0)+1
  artErrors.set(name,count)
  if(count<=2&&navigator.onLine)setTimeout(loadIslandArt,3000*count)
 }
 img.src=src
}
let artTheme=document.body.classList.contains('night')
new MutationObserver(()=>{
 const night=document.body.classList.contains('night')
 if(night!==artTheme){artTheme=night;loadIslandArt()}
}).observe(document.body,{attributes:true,attributeFilter:['class']})
loadIslandArt()
window.addEventListener('online',loadIslandArt)
document.addEventListener('visibilitychange',()=>{if(!document.hidden)loadIslandArt()})
