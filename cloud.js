'use strict'
const endpoint='https://home.alingmioka.xyz/bebe-v1/'
let courses=[],token='',account='',revision=0,initial=null,pending=false,busy=false,blocked=false,joined=false,delay
const el=id=>document.getElementById(id)
async function api(path,method='GET',value){
 const headers={}
 if(token)headers.Authorization='Bearer '+token
 if(value)headers['Content-Type']='application/json'
 const response=await fetch(endpoint+path,{method,headers,credentials:'omit',body:JSON.stringify(value),cache:'no-store',signal:AbortSignal.timeout(20000)})
 if(!response.ok)throw response.status
 if(response.status!==204)return response.json()
}
function gate(create){
 joined=create
 el('invitation').hidden=!create
 el('code').required=create
 el('pass').autocomplete=create?'new-password':'current-password'
 el('submit').textContent=create?'注册并登岛':'登录'
 el('swap').textContent=create?'已有账号，返回登录':'首次登岛，用邀请码注册'
 el('problem').textContent=''
}
el('login').onsubmit=async e=>{
 e.preventDefault()
 el('submit').disabled=el('swap').disabled=true
 el('problem').textContent='正在登岛…'
 try{
  if(!token){
   let data=await api(joined?'join':'login','POST',{name:el('username').value.trim(),pwd:el('pass').value,invite:el('code').value.trim()})
   token=data.token;account=data.name
  }
  let [bank,snapshot]=await Promise.all([api('bank'),api('state')])
  courses=bank;revision=snapshot.rev;initial=snapshot.state
  let script=document.createElement('script')
  script.src='study.js?v=3'
  script.onerror=()=>{el('problem').textContent='加载失败，请重试'}
  script.onload=()=>{el('login')?.remove();el('identity').hidden=false;el('who').textContent=account;syncLabel('已同步')}
  document.body.append(script)
 }catch(err){
  if(err===401)token=''
  el('problem').textContent=({400:'请检查账号格式和密码长度',401:'账号或密码不正确',403:'邀请码无效或已使用',409:'这个账号已有人使用',429:'尝试过多，五分钟后再试'})[err]||'暂时连不上小岛，请稍后重试'
 }finally{el('submit').disabled=el('swap').disabled=false}
}
function syncLabel(s){el('status').textContent=s}
function save(){
 pending=true
 if(blocked)return
 syncLabel('待同步')
 clearTimeout(delay);delay=setTimeout(push,350)
}
async function push(){
 if(busy||blocked||!pending)return
 busy=true;pending=false;syncLabel('同步中')
 try{
  let data=await api('state','PUT',{rev:revision,state:st})
  revision=data.rev;syncLabel('已同步')
 }catch(err){
  pending=true
  if(err===409||err===401){blocked=true;syncLabel(err===409?'另一设备已更新，点此处理':'登录已过期，点此处理')}
  else syncLabel('同步失败，点击重试')
  return
 }finally{busy=false}
 if(pending)push()
}
async function refreshState(){
 if(!blocked&&pending)return push()
 if(blocked){
  if(confirm('当前修改尚未同步。先下载这份进度，再重新登录读取云端？')){backup();pending=false;location.reload()}
  return
 }
 if(busy)return
 try{
  const d=await api('state')
  if(pending||busy)return
  if(d.rev>revision){blocked=true;syncLabel('云端有更新');if(confirm('另一设备更新了进度，加载最新进度并返回首页？')){st=d.state;revision=d.rev;blocked=false;go('home')}else return}
  syncLabel('已同步')
 }catch{syncLabel('未能读取，点击重试')}
}
async function leave(){
 if(pending||busy){await push();if(pending||busy){if(!blocked)syncLabel('未同步，请先处理');return}}
 try{await api('logout','POST',{})}catch(err){if(err!==401){syncLabel('退出失败，请重试');return}}
 location.reload()
}
window.addEventListener('beforeunload',e=>{if(pending||busy){e.preventDefault();e.returnValue=''}})
window.addEventListener('online',()=>{if(pending)push()})
document.addEventListener('visibilitychange',()=>{if(document.hidden&&pending)push();else if(!document.hidden&&token&&window.go&&!blocked)refreshState()})
if(new Date().getHours()>=18||new Date().getHours()<6)document.body.classList.add('night')
const artReady=new Set()
function loadIslandArt(){
 const name=document.body.classList.contains('night')?'C2':'A2'
 if(artReady.has(name))return
 artReady.add(name)
 const img=new Image()
 img.onload=()=>document.body.classList.add('ready'+name)
 img.onerror=()=>artReady.delete(name)
 img.src=name+'.webp'
}
let artTheme=document.body.classList.contains('night')
new MutationObserver(()=>{
 const night=document.body.classList.contains('night')
 if(night!==artTheme){artTheme=night;loadIslandArt()}
}).observe(document.body,{attributes:true,attributeFilter:['class']})
loadIslandArt()
window.addEventListener('online',loadIslandArt)
