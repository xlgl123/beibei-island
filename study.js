// Keep new per-course counters independent of the older daily totals.
function logOutcome(day,r,pass,assisted){
 const d=(day.detail??={})[r.i]??={n:0,ok:0,lost:0,solo:0}
 d.n++
 if(pass)d.ok++
 const x=get(r)
 if(!pass&&x.lastSolo){d.lost++;x.lastLapse=today()}
 if(!assisted||!pass)x.lastSolo=pass&&!assisted
 if(pass&&!assisted)d.solo++
}
function logTime(day,i){
 if(!courses[i])return
 const times=day.bySeconds??={}
 times[i]=(times[i]||0)+10
}
let graphRange=28,graphSubject=-1
const graphNum=x=>Number.isSafeInteger(x)&&x>=0?x:0
const graphRate=(x,n)=>n?Math.round(x*100/n)+'%':'—'
const graphTime=s=>s>=3600?Math.floor(s/3600)+'时'+Math.floor(s%3600/60)+'分':s>=60?Math.floor(s/60)+'分'+(s%60?s%60+'秒':''):s+'秒'
function graphRows(n,i){
 const date=new Date(),rows=[]
 for(let j=0;j<n;j++,date.setDate(date.getDate()-1)){
  const day=date.toLocaleDateString('sv-SE'),h=st.history?.[day]||{},parts=h.detail||{},part=i<0?h:parts[i]||{}
  const sum=k=>(i<0?Object.values(parts):[part]).reduce((a,b)=>a+graphNum(b?.[k]),0)
  rows.unshift({day,count:graphNum(i<0?st.days[day]:h.byCourse?.[i]),seconds:graphNum(i<0?h.seconds:h.bySeconds?.[i]),n:graphNum(part.n),ok:graphNum(part.ok),lost:sum('lost'),solo:sum('solo'),tracked:sum('n')})
 }
 return rows
}
function graphSum(rows){
 return rows.reduce((a,r)=>{for(let k of ['count','seconds','n','ok','lost','solo','tracked'])a[k]=(a[k]||0)+r[k];return a},{})
}
function graphTrend(data){
 let lines='',dots='',prev=''
 data.forEach(({n,ok},i)=>{
  if(!n){prev='';return}
  const x=10+i*260/(data.length-1),y=83-74*Math.min(1,ok/n)
  lines+=(prev?'L':'M')+x+' '+y+' ';prev='yes'
  dots+='<circle cx="'+x+'" cy="'+y+'" r="3.5" fill="var(--accent)" stroke="currentColor"/>'
 })
 return '<svg class="trend20" viewBox="0 0 280 94" aria-label="每日自评通过率，范围 0 到 100%" role="img"><path d="M10 9H270M10 46H270M10 83H270" stroke="currentColor" opacity=".25" stroke-dasharray="3 3"/><path d="'+lines+'" stroke="currentColor" fill="none" stroke-width="1.7"/>'+dots+'</svg>'
}
function graphRadar(values){
 const xy=(i,v)=>[120+Math.sin(i*Math.PI*.4)*69*v,94-Math.cos(i*Math.PI*.4)*69*v]
 const shape=scale=>values.map((v,i)=>xy(i,scale??v).join(',')).join(' ')
 return '<svg class="radar20" viewBox="0 0 240 184" role="img" aria-label="各科掌握比例，详见下方">'+[.25,.5,.75,1].map(n=>'<polygon points="'+shape(n)+'" fill="none" stroke="currentColor" opacity=".3"/>').join('')+
 values.map((v,i)=>{const [x,y]=xy(i,1),[a,b]=xy(i,1.23);return '<path d="M120 94L'+x+' '+y+'" stroke="currentColor" opacity=".18"/><text x="'+a+'" y="'+(b+5)+'" font-size="11" text-anchor="middle" fill="currentColor">'+esc(courses[i].key)+'</text>'}).join('')+
 '<polygon points="'+shape()+'" fill="var(--accent)" fill-opacity=".64" stroke="currentColor" stroke-width="1.6"/>'+values.map((v,i)=>{let [x,y]=xy(i,v);return '<circle cx="'+x+'" cy="'+y+'" r="3" fill="currentColor"/>'}).join('')+'</svg>'
}
function graphPick(day){
 for(let b of page.querySelectorAll('[data-date]'))b.setAttribute('aria-pressed',String(b.dataset.date===day))
 const d=graphRows(graphRange,graphSubject).find(x=>x.day===day)
 if(d)$('#day20').innerHTML='<b>'+day.slice(5)+'　练习 '+d.count+' 次</b> · '+graphTime(d.seconds)+'<br>自评通过 '+(d.n?d.ok+' / '+d.n:'—')+' · 再次遗忘 '+(d.tracked?d.lost:'—')+' 次'
}
function graphSwitch(n,i){
 graphRange=n;graphSubject=i
 go('insights')
}
function insightsPage(){
 const n=graphRange,i=graphSubject,data=graphRows(n*2,i),recent=data.slice(n),total=graphSum(recent),prior=graphSum(data.slice(0,n))
 const latest=recent.at(-1),yesterday=recent.at(-2),delta=latest.count-yesterday.count
 const list=i<0?all:courses[i].rows
 const marks=new Set()
 for(const p of Object.values(st.paths||{}))for(const [id,m] of Object.entries(p.marks||{}))if(m[4]===3)marks.add(id)
 const learned=r=>mastered(r)||marks.has(r.id)
 const values=courses.map(c=>c.rows.filter(learned).length/c.rows.length)
 const tile=(title,v)=>'<div><small>'+title+'</small><b>'+v+'</b></div>'
 const controls=row([7,28].map(v=>B('近 '+v+' 天','graphSwitch('+v+','+i+')',v===n?'sel':'')).join('')+'<select aria-label="统计科目" onchange="graphSwitch(graphRange,+this.value)">'+['全部科目',...courses.map(c=>c.key)].map((k,j)=>'<option value="'+(j-1)+'" '+(i===j-1?'selected':'')+'>'+esc(k)+'</option>').join('')+'</select>')
 const calendar=recent.map(d=>B(d.day.slice(-2),"graphPick('"+d.day+"')",'heat'+(d.count>=30?4:d.count>=15?3:d.count>=5?2:d.count?1:0),'data-date="'+d.day+'" aria-label="'+d.day+' 练习 '+d.count+' 次" aria-pressed="'+(d.day===latest.day)+'"')).join('')
 const weak=new Map()
 for(let r of list)if(stat(r).wrong){
  let key=courses[r.i].key+' · '+r.chapter
  if(!weak.has(key))weak.set(key,[])
  weak.get(key).push(r)
 }
 let lapses=list.filter(r=>stat(r).lastLapse>=recent[0].day&&stat(r).lastLapse<=latest.day&&stat(r).wrong)
 const practice=(t,rs,group='chapter')=>B(esc(t)+' · '+rs.length+' 题',"begin('"+rs.map(r=>r.id).join(',')+"'.split(',').map(id=>db[id]),5,'review:insight:"+group+':'+i+':'+rs[0].id+"')",'card')
 return '<div class="report20">'+box(spread(heading('学习足迹'),B('今日计划',"go('stats')"))+controls+
 '<div class="tiles20">'+tile('区间练习',total.count+' 次')+tile('活跃时长',graphTime(total.seconds))+tile('自评通过',graphRate(total.ok,total.n))+tile('练习天数',recent.filter(d=>d.count).length+' 天')+'</div>'+
 '今天 '+latest.count+' 次，较昨天 '+(delta>0?'多 '+delta+' 次':delta<0?'少 '+(-delta)+' 次':'持平')+'。上个 '+n+' 天练习 '+prior.count+' 次，自评通过 '+graphRate(prior.ok,prior.n)+'。')+
 box(heading('练习日历')+spread(recent[0].day.slice(5)+' 至 '+latest.day.slice(5),'<small>点日期看当天</small>')+'<div class="calendar20">'+calendar+'</div><small>颜色由浅到深　0 · 1 · 5 · 15 · 30 次以上</small><p id="day20" aria-live="polite"><b>'+latest.day.slice(5)+'　练习 '+latest.count+' 次</b> · '+graphTime(latest.seconds)+'<br>自评通过 '+(latest.n?latest.ok+' / '+latest.n:'—')+' · 再次遗忘 '+(latest.tracked?latest.lost:'—')+' 次</p>'+
 '<h2>自评通过率</h2>'+(total.n?graphTrend(recent)+spread(recent[0].day.slice(5),'0 – 100%',latest.day.slice(5)):'还没有评分记录。')+
 '<p>通过 '+total.ok+' / '+total.n+' 次 · 无提示通过 '+(total.tracked?total.solo+' / '+total.tracked:'—')+'</p><small>初读不计通过率，模拟卷单列。缺少评分的日期断开显示。分科计时、分科通过率、无提示通过和遗忘从本次更新起记录，旧记录未统计的时长和次数按 0 显示。</small>')+
 box(heading('五科掌握图')+'<small>当前累计 · 自由练习满级或任一范围第五关独立通过，同题只算一次。待复习错题另列。</small>'+graphRadar(values)+
 grid(courses.map((c,j)=>{
 let rs=c.rows,t=graphSum(graphRows(n,j)),paper=st.paperHistory?.[j]?.[0]
 return B('<b>'+esc(c.key)+'　'+graphRate(rs.filter(learned).length,rs.length)+'</b>'+bar(rs.filter(learned).length,rs.length)+'自由满级 '+rs.filter(mastered).length+' · 第五关独立 '+rs.filter(r=>marks.has(r.id)).length+'<small>未答 '+rs.filter(r=>!answered(r)).length+' · 到期 '+rs.filter(due).length+' · 错题 '+rs.filter(r=>stat(r).wrong).length+'</small><small>近 '+n+' 天 '+t.count+' 次 · '+graphTime(t.seconds)+'</small>'+(paper?'<small>最近模拟卷 '+graphNum(paper.ok)+' / '+graphNum(paper.total)+'</small>':''),'openCourse('+j+')','card')
 }).join('')))+
 box(heading('回头再练')+'<p>近 '+n+' 天，曾无提示通过、后来又答错 '+(total.tracked?total.lost:'—')+' 次。</p>'+(lapses.length?practice('仍需巩固',lapses,'lapse'+n):'目前没有这类待练题。')+'<h2>薄弱章节</h2><small>按当前错题数排列，点章节开始复习。</small>'+grid([...weak].sort((a,b)=>b[1].length-a[1].length).slice(0,6).map(([k,rs])=>practice(k,rs)).join('')||'暂无错题'))+'</div>'
}

// Public shell only. All privileges and question contents come from authenticated API requests.
let adminTab=0,adminQ='',adminFilter='open',adminEpoch=0,securityBusy=false
const accountError=e=>({400:'请检查输入。新密码至少 10 位，且须与原密码不同。',401:'登录已过期，请先导出未同步记录，再重新登录。',403:'当前密码、认领码或权限不正确。',404:'未找到记录，请刷新。',409:'记录已更新或已失效，请重新加载。',422:'原文须保留全部挖空词。请核对下方词表。',429:'尝试太多，五分钟后再试。'})[e]||'暂时无法确认结果，请检查网络并刷新。'
function remotePanel(path,render){
 const version=++adminEpoch,where=route
 Promise.resolve().then(()=>api(path)).then(data=>{
  if(version===adminEpoch&&route===where&&$('#remote20'))$('#remote20').innerHTML=render(data)
 }).catch(e=>{
  if(version===adminEpoch&&route===where&&$('#remote20'))$('#remote20').innerHTML=box(accountError(e)+B('重新加载','go(route)'))
 })
 return '<div id="remote20" class="panel20" aria-live="polite">正在读取…</div>'
}
function secretField(label,name,auto='current-password'){
 return '<label>'+label+'<input name="'+name+'" type="password" required maxlength="128" autocomplete="'+auto+'" '+(auto==='new-password'?'minlength="10"':'')+'></label>'
}
function securityForm(action,title,note,extra=''){
 return box('<details><summary>'+title+'</summary><p>'+note+'</p><form method="post" onsubmit="event.preventDefault();securitySubmit(this,\''+action+'\')"><input hidden name="username" autocomplete="username" value="'+esc(account)+'">'+secretField('当前密码','pwd')+extra+'<button class="primary">'+title+'</button><p role="status"></p></form></details>')
}
function revealSecret(code,title){
 return '<h2>'+esc(title)+'</h2>仅显示这一次，请立即保存。<input readonly aria-label="一次性代码" spellcheck="false" value="'+esc(code)+'">'+B('复制','copySecret(this)','flat','type="button"')+B('已保存，关闭','go(route)','flat','type="button"')
}
async function copySecret(btn){
 const field=btn.previousElementSibling
 try{await navigator.clipboard.writeText(field.value);say('已复制，请妥善保管')}catch{field.select();say('请长按复制')}
}
function securityPage(){
 return box(spread(heading('账号安全'),B('返回设置',"go('set')"))+'当前账号　'+esc(account))+
 remotePanel('account',a=>
 (a.admin?box(spread('<b>岛主管理员</b>',B('进入岛务管理',"adminOpen(0)",'primary'))):'')+
 box('<h2>登录与找回</h2><p>有效登录 '+a.sessions+' 个，含当前登录。登录有效期为 24 小时。</p><b>'+(a.recovery?'已设置找回码':'未设置找回码，请先生成并单独保存。')+'</b><p>找回码可以重置密码，请勿发给别人。修改或重置密码后须重新生成。</p>')+
 securityForm('recovery',a.recovery?'更换找回码':'生成找回码','生成后，之前的找回码立即失效。忘记密码时可在登录页使用。')+
 securityForm('password','修改密码','先确认所有设备均已同步。修改后所有设备会退出，旧密码加密的本机草稿无法自动恢复。已同步记录保留。',secretField('新密码 · 至少 10 位','newPwd','new-password')+secretField('重复新密码','repeat','new-password'))+
 securityForm('revoke','退出其他设备','保留本次登录。其他设备的未同步内容请先保存。')+
 (a.claim?securityForm('claim','认领管理员','仅限部署人。认领后管理员永久绑定到当前账号，请仔细核对。',secretField('部署时保存的认领码','code','off')):''))
}
async function securitySubmit(form,action){
 if(securityBusy)return
 const data=Object.fromEntries(new FormData(form)),out=form.querySelector('[role=status]')
 if(action==='password'){
  if(data.newPwd!==data.repeat){out.textContent='两次新密码不一致';return}
  if(pending||blocked||busy||recovered.length){out.textContent='请先同步并处理本机待恢复的草稿。';return}
 }
 if(action==='claim'&&!confirm('确认把管理员绑定给 '+account+'？仅能认领一次。'))return
 if(action!=='claim'&&!confirm('确认'+form.querySelector('button').textContent+'？'))return
 securityBusy=true
 form.querySelector('button').disabled=true
 out.textContent='正在处理…'
 const lock=action==='password'
 if(lock)document.body.inert=true
 try{
  const result=await api('account/'+action,'POST',data)
  form.reset()
  if(lock){alert('密码已修改，请重新登录并生成新找回码。');location.reload();return}
  if(!form.isConnected){say(action==='recovery'?'请重新生成并保存找回码':'已完成');return}
  if(action==='recovery'){const panel=form.closest('details');panel.querySelector('summary').textContent='已生成找回码';form.outerHTML='<div>'+revealSecret(result.code,'我的找回码')+'</div>';panel.open=true;return}
  go('security');say(action==='claim'?'已绑定当前账号':'其他登录已退出')
 }catch(e){out.textContent=accountError(e)}
 finally{securityBusy=false;if(lock)document.body.inert=false;const btn=form.querySelector('button');if(btn)btn.disabled=false}
}
function adminOpen(i,id=''){
 adminTab=i;adminQ=id;go('admin')
}
const stamp20=t=>new Date(t*1000).toLocaleString('zh-CN',{hour12:false})
function adminPage(){
 const tabs=['运行概览','邀请码','纠错箱','题库校订']
 const base=box(spread(heading('岛务管理'),B('账号安全',"go('security')"))+row(tabs.map((t,i)=>B(t,'adminOpen('+i+')',i===adminTab?'sel':'')).join('')))
 if(adminTab===1)return base+remotePanel('admin/invites',d=>box('<h2>一次性邀请码</h2><p>每枚只能注册一个账号。注册后自动从列表移除。撤销不会影响已经注册的岛民。</p>'+B('生成一枚','invite20(this,0)','primary')+'<div id="invite20"></div>')+box('<h2>待使用 · '+d.items.length+'</h2>'+d.items.map(x=>spread('<p>#'+x.id+'　'+(x.created?stamp20(x.created):'早期发放')+'</p>',B('撤销','invite20(this,'+x.id+')'))).join('')))
 if(adminTab===2)return base+remotePanel('admin/reports',renderInbox)
 if(adminTab===3){
  if(!db[adminQ])adminQ=all[0].id
  return base+remotePanel('admin/question/'+adminQ,renderEdit)
 }
 return base+remotePanel('admin/overview',d=>box(spread('<b>服务可用 · '+stamp20(d.now)+'</b>',B('刷新',"go('admin')"))+
 '<div class="tiles20">'+[['岛民账号',d.users],['有效登录',d.sessions],['可用邀请',d.available],['待处理',d.pending],['题卡总数',d.cards],['已校订',d.edited]].map(([k,v])=>'<div><small>'+k+'</small><b>'+v+'</b></div>').join('')+'</div>主数据库 '+d.dbKB+' KB · 当前服务进程运行 '+graphTime(d.uptime)+'<p>有效登录含未到期的会话，不代表实时在线人数。这里不展示其他人的学习记录、笔记或密码。</p>'))
}
async function invite20(btn,id){
 if(id&&!confirm('撤销邀请码 #'+id+'？'))return
 btn.disabled=true
 try{
  const d=await api('admin/invites','POST',{action:id?'revoke':'create',id})
  if(!btn.isConnected){say(id?'已撤销':'邀请码已生成，请在列表撤销未保存的代码 #'+d.id);return}
  if(id){go('admin');say('已撤销');return}
  $('#invite20').innerHTML=revealSecret(d.code,'邀请码 #'+d.id)
  page.querySelectorAll('#remote20 button').forEach(b=>{if(!b.closest('#invite20'))b.disabled=true})
 }catch(e){say(accountError(e));btn.disabled=false}
}
const reportKinds={open:'待处理',hold:'待核对',done:'已处理'}
function renderInbox(d){
 const items=d.items.filter(x=>x.status===adminFilter)
 return box(row(Object.entries(reportKinds).map(([k,v])=>B(v+' '+d.items.filter(x=>x.status===k).length,"adminFilter='"+k+"';go('admin')",adminFilter===k?'sel':'')).join('')))+
 (items.map(x=>box('<small>#'+x.id+' · '+stamp20(x.created)+'</small><h2>'+esc(x.kind)+'</h2><b>'+esc(db[x.q]?.q)+'</b><p class="note20">'+esc(x.note||'无附言')+'</p>'+row((db[x.q]?B('打开题卡',"adminOpen(3,'"+db[x.q].id+"')",'primary'):'')+Object.keys(reportKinds).filter(k=>k!==x.status).map(k=>B('转为'+reportKinds[k],"moveReport(this,"+x.id+",'"+k+"')")).join('')))).join('')||box('这个分组暂时没有反馈。'))
}
async function moveReport(btn,id,status){
 btn.disabled=true
 try{await api('admin/reports','POST',{id,status});if(btn.isConnected)go('admin')}
 catch(e){btn.disabled=false;say(accountError(e))}
}
function matchCards(s){
 return all.filter(r=>!s||[r.id,courses[r.i].key,r.chapter,r.q,r.a].some(x=>x.includes(s.trim()))).slice(0,30).map(r=>B(esc(courses[r.i].key+' · '+r.id+'　'+r.q),"adminOpen(3,'"+r.id+"')",'card')).join('')||'未找到题卡'
}
function renderEdit(d){
 const r=db[adminQ]
 return box('<details><summary>搜索其他题卡</summary><input type="search" aria-label="搜索题卡" placeholder="科目、题号或原文，显示前 30 条" oninput="document.getElementById(\'matches20\').innerHTML=matchCards(this.value)"><div id="matches20">'+matchCards('')+'</div></details>')+
 box('<small>'+esc(courses[r.i].key+' · '+r.chapter+' · '+r.id)+' · 修订 '+d.rev+'</small><h2>题库校订</h2><details><summary>对照初始稿</summary><p>'+esc(d.sourceTitle)+'</p><p class="note20">'+esc(d.sourceAnswer)+'</p></details><label>题干<textarea id="title20" maxlength="1500" rows="3">'+esc(d.title)+'</textarea></label><label>完整原文<textarea id="answer20" maxlength="12000" rows="9">'+esc(d.answer)+'</textarea></label><p>须保留挖空词　'+esc(d.keys.join(' · '))+'</p><small>发布后所有人下次登录时看到新版。题号、旧记录和本次登录中的练习不变。处理完请回纠错箱更新状态。</small><p id="editMsg20" role="status"></p>'+
 row(B('发布校订','editQuestion(this,'+d.rev+',false)','primary')+(d.edited?B('恢复初始稿','editQuestion(this,'+d.rev+',true)'):'')+B('回纠错箱','adminOpen(2)')))
}
async function editQuestion(btn,rev,restore){
 if(!confirm(restore?'将这张题卡恢复到最初版本？':'确认发布给所有岛民？'))return
 btn.disabled=true
 try{
  await api('admin/question/'+adminQ,'POST',{rev,action:restore?'restore':'save',title:$('#title20').value,answer:$('#answer20').value})
  if(btn.isConnected){go('admin');say(restore?'已恢复初始稿':'已发布，下次登录生效')}
 }catch(e){btn.disabled=false;if(btn.isConnected)$('#editMsg20').textContent=accountError(e)}
}

// Preserve the private bank and any blanks locked by an older session.
// New blanks must not start or end inside another number.
function wholeAt(text,i,word){
 const before=text.slice(Math.max(0,i-4),i),after=text.slice(i+word.length,i+word.length+4)
 if(/^\d/.test(word)&&/(?:\d|\d[.，,])$/.test(before))return false
 if(/\d$/.test(word)&&/^(?:\d|\.\d|[,，]\d{3})/.test(after))return false
 if(/^[零〇一二三四五六七八九十百千万两]/.test(word)&&/[零〇一二三四五六七八九十百千万两]$/.test(before))return false
 return true
}
function termStart(text,word){
 if(!word)return -1
 for(let i=text.indexOf(word);i>=0;i=text.indexOf(word,i+1)){
  if(wholeAt(text,i,word))return i
 }
 return -1
}
let preciseBlanks=true
function selectedKeys(r,ranked,n){
 const options=[...new Set(ranked)].filter(k=>k.trim()&&termStart(r.a,k)>=0)
 const hidden=options.filter(k=>!clean(r.q).includes(clean(k)))
 const eligible=hidden.length?hidden:options
 const compact=eligible.filter(k=>k.length<=20||/^[a-z][a-z -]+$/i.test(k))
 const ordered=compact.length?compact:eligible
 const picked=[]
 let cost=0
 for(const k of ordered){
  const p=termStart(r.a,k)
  if(picked.some(t=>p<termStart(r.a,t)+t.length&&p+k.length>termStart(r.a,t)))continue
  const extra=(r.a.split(k).length-1)*k.length
  if(picked.length&&cost+extra>r.a.length*.63)continue
  picked.push(k);cost+=extra
  if(picked.length>=n)break
 }
 return picked
}
function maskedText(t,words,mark){
 // Use the original blank number for subsequent occurrences.
 const seq=words.map((k,i)=>[k,i+1]).filter(([k])=>k).sort((a,b)=>b[0].length-a[0].length)
 let out='',pos=0
 while(pos<t.length){
  const same=seq.find(([k])=>t.startsWith(k,pos)&&wholeAt(t,pos,k))
  if(same){out+=mark||'〔同第'+same[1]+'空〕';pos+=same[0].length}
  else out+=t[pos++]
 }
 return esc(out)
}
const themes=['期限与时间','比例与倍数','人数与金额','否定与例外']
const topicRules=[
 /(?:\d+(?:\.\d+)?|[零〇一二三四五六七八九十百千万两半]+)\s*(?:个工作日|个自然日|工作日|自然日|个月|周年|小时|分钟|年|日|天|周)(?:以内|以上|以下|届满|之内|内|前|后)?/g,
 /(?:百分之[零一二三四五六七八九十百点\d]+|[一二三四五六七八九十]+分之[一二三四五六七八九十]+|(?:\d+(?:\.\d+)?|[一二三四五六七八九十百两]+)\s*(?:[%％倍成]))/g,
 /(?:\d+(?:[ ,，]\d{3})*(?:\.\d+)?|[一二三四五六七八九十百千万两]+)\s*(?:亿|万)?(?:元|人|次|户|名|件)(?:以上|以下|以内)?/g,
 /不得不|不得|不能|不应当|不属于|不适用|不予|不需要|不承担|不超过|不少于|不低于|不高于|不足|未满|禁止|无需|无须|除外|无效|不受|不具有|并非|但书|严禁|另有规定|不成立|无权|不可以|不生效/g
]
function topicTerms(r,n){
 if(choiceKey(r))return []
 const words=[]
 for(const m of r.a.matchAll(topicRules[n])){
  const k=m[0],left=r.a.slice(0,m.index),right=r.a.slice(m.index+k.length)
  if(!k||words.includes(k)||termStart(r.a,k)!==m.index||clean(r.q).includes(clean(k)))continue
  if(n!==3&&(/第\s*$/.test(left)||/[\d.年月\/]\s*$/.test(left)||/^\d{4}\s*年/.test(k)))continue
  if(n===2&&(/^(一人|个人|一次|一件|一名|一户)$/.test(k)||/^[民身格生为员事工]/.test(right)))continue
  if(n===1&&(/成$/.test(k)&&/^立/.test(right)))continue
  if(n===3&&(/^(不得不|但书)$/.test(k)||/不$/.test(left)))continue
  words.push(k)
 }
 return selectedKeys(r,words,3)
}
const topicSlot=n=>runID(0,'topic'+n)
function topicList(n){
 return pool().filter(r=>topicTerms(r,n).length).sort(reviewOrder)
}
function topicDesk(){
 return box(spread(heading('易混专项'),B('返回选题',"go('course')"))+
 '<div class="tint">'+esc(courses[subject].key)+' · '+esc(chapter||'全部章节')+(priority?' · 只练重点':'')+'</div>'+
 '<p>从讲义原文中抽词，每题最多三空。重复的词只填一次。核对后可看原文与出处。题量按本组范围计算，各专项可能包含同一道题。</p>'+
 grid(themes.map((name,n)=>{
  const saved=slotMap()[topicSlot(n)],rs=topicList(n)
  return B('<b>'+name+'</b><small>'+(saved?'继续 · 已练 '+saved.pos+' / '+saved.ids.length:rs.length?rs.length+' 题':'本范围暂无匹配')+'</small>','startTopic('+n+')','card',saved||rs.length?'':'disabled')
 }).join(''))+'<small>计入关键词填空和错题复习，不影响闯关。可在选题页调整范围、随机顺序和逐字核对。</small>')
}
function startTopic(n){
 const slot=topicSlot(n),v=slotMap()[slot]
 if(v)return resume(v)
 const rs=topicList(n)
 if(!rs.length)return say('当前范围没有匹配项')
 if(shuffle)mix(rs)
 session={topic:n,slot,m:0,c:subject,chapter,priority,shuffle,strict,label:chapter||'全部章节',ids:rs.map(r=>r.id),pos:0,ok:0,first:rs.length}
 next()
}
function topicEnd(){
 return box(buddy()+heading(themes[session.topic]+' · 练完了')+'<p>本轮自评通过 '+session.ok+' / '+session.pos+' 题</p>'+bar(session.ok,session.pos)+row(B('换个专项',"go('topics')",'primary')+B('本科错题',"filter=String(subject);reviewTab=0;go('wrong')")))
}

function validPaths(x){
 for(let [id,p] of Object.entries(x.paths||{})){
  if(!Number.isInteger(p.c)||!courses[p.c]||typeof p.chapter!=='string'||typeof p.priority!=='boolean'||!p.marks||!phaseIds.includes(p.unlocked))return false
  if(id!==['path',p.c,courses[p.c].rows.findIndex(r=>r.chapter===p.chapter),+p.priority,1].join(':'))return false
  const ids=new Set(pathRows(p).map(r=>r.id))
  if(!ids.size||Object.entries(p.marks).some(([q,a])=>!ids.has(q)||!Array.isArray(a)||a.length!==5||a.some(v=>![0,1,2,3].includes(v))))return false
 }
 for(let run of [...Object.values(x.runs||{}),x.last]){
  if(!run?.stage)continue
  const p=x.paths?.[run.track]
  if(!p||!phaseIds.includes(run.stage)||run.stage>p.unlocked||run.m!==1||p.c!==run.c||run.chapter!==p.chapter||run.priority!==p.priority||run.slot!==run.track+':'+run.stage||![run.earned,run.assisted,run.ok].every(Number.isInteger))return false
  let valid=new Set(pathRows(p).map(r=>r.id))
  if(run.ids.some(k=>!valid.has(k)))return false
 }
 return true
}
// Stage state belongs to one course, chapter and priority filter. Practice has its own log.
const phases=['初读理解','术语填空','条件强化','骨架回忆','独立背诵']
const phaseIds=[1,2,3,4,5]
const trackKey=()=>runID(1,'path')
const pathData=()=>st.paths?.[trackKey()]||{marks:{},unlocked:1}
const phaseSlot=n=>trackKey()+':'+n
const titleRun=v=>v.topic!=null?themes[v.topic]:v.gap?'章节查漏':v.cards?'口袋卡':v.sprint?'考前冲刺':v.stage?'第 '+v.stage+' 关 · '+phases[v.stage-1]:modes[v.m]
const pct=(a,b)=>a===0?'0%':a===b?'100%':(100*a/b<0.1?'不足 0.1':Math.floor(1000*a/Math.max(1,b))/10)+'%'
function phaseInfo(p,n,rs){
 const value=r=>p.marks[r.id]?.[n-1]||0
 const seen=rs.filter(value).length,pass=rs.filter(r=>value(r)===3).length
 const need=n===1||n===5?rs.length:Math.ceil(rs.length*4/5)
 return {seen,pass,need,clear:rs.length>0&&seen===rs.length&&pass>=need,weak:rs.filter(r=>value(r)&&value(r)!==3)}
}
function recentPath(i){
 return Object.values(st.paths||{}).filter(p=>p.c===i).sort((a,b)=>b.time-a.time)[0]
}
function skeleton(r){
 if(choiceKey(r))return '<div class="tint">先写选项，再回忆依据。原稿仅有选项时只需写选项。</div>'
 const points=r.a.split(/\n+|；/).map(t=>t.trim()).filter(Boolean)
 const lines=points.slice(0,10).map((t,i)=>{
   let words=t.replace(/^[\s•（()）一二三四五六七八九十、.．\d]+/,'')
   let cue=words.split(/[：:]/)[0]
   if(cue===words||cue.length>10)cue=words.slice(0,Math.min(4,Math.floor(words.length/3)))
   return (i+1)+'．'+esc(cue)+'……'
 })
 return '<div class="tint">按骨架回忆各点，再核对原文。<br>'+lines.join('<br>')+(points.length>10?'<br>其余要点请自行补充':'')+'</div>'
}
function pathRows(p){
 return courses[p.c].rows.filter(r=>(!p.chapter||r.chapter===p.chapter)&&(!p.priority||r.focus))
}
function shortName(ch,pri){return (ch||'全部章节')+(pri?' · 重点':'')}
function pathScore(p,rs){
 const units=phaseIds.reduce((s,n)=>s+phaseInfo(p,n,rs).pass,0)
 return pct(units,rs.length*5)
}
function coursePaths(i){
 const paths=Object.values(st.paths||{}).filter(p=>p.c===i).sort((a,b)=>b.time-a.time)
 return paths.length?'<small>最近闯关 · '+esc(shortName(paths[0].chapter,paths[0].priority))+' · '+pathScore(paths[0],pathRows(paths[0]))+'</small>':'<small>渐进闯关 · 未开始</small>'
}
function pickPath(j){
 const p=Object.values(st.paths||{})[j]
 subject=p.c;chapter=p.chapter;priority=p.priority;go('course')
}
function portal(rs){
 let p=pathData()
 let other=Object.values(st.paths||{}).map((v,i)=>v.c===subject&&(v.chapter!==chapter||v.priority!==priority)?B(esc(shortName(v.chapter,v.priority))+' · '+pathScore(v,pathRows(v)),'pickPath('+i+')','flat'):'').join('')
 return '<div class="journey">'+spread('<div><b>渐进闯关 · '+esc(shortName(chapter,priority))+'</b><br>综合掌握度 '+pathScore(p,rs)+' · '+rs.length+' 题</div>',B('查看五关','go(\'path\')','primary',rs.length?'':'disabled'))+
 '<div class="steps">'+phaseIds.map(n=>{let a=phaseInfo(p,n,rs);return '<div class="'+(n>p.unlocked?'sealed':'')+'">'+phases[n-1].slice(0,2)+bar(a.pass,rs.length)+(n>p.unlocked?'待解锁':a.pass+'/'+rs.length)+'</div>'}).join('')+'</div>'+
 (other?'<details><summary>其他闯关范围</summary>'+row(other)+'</details>':'')+
 '<h2>自由练习</h2><p class="sub">任意切换难度。历史练习、原有草稿和贝壳保留，不计入闯关。</p>'
}
function pathPage(){
 const rs=pool(),p=pathData()
 let cards=phaseIds.map(n=>{
  const a=phaseInfo(p,n,rs),locked=n>p.unlocked,run=slotMap()[phaseSlot(n)]
  const text=locked?'未解锁':run?'接着练':a.seen<rs.length?(a.seen?'继续本关':'开始本关'):a.weak.length?'补练 '+a.weak.length+' 题':'重温本关'
  return '<div class="stepCard '+(locked?'sealed':'')+'">'+spread('<b>'+n+'　'+phases[n-1]+'</b>',B(text,'launchStage('+n+')',locked?'':'primary',locked?'disabled':''))+
  bar(a.pass,rs.length)+'已练 '+a.seen+'/'+rs.length+'　'+(n===1?'已读':'独立通过')+' '+a.pass+'/'+rs.length+' · '+pct(a.pass,rs.length)+
  '<br><small>'+(locked?'完成上一关后开放':a.clear?'已通关':n===1?'读完本组所有题':n===5?'全部独立通过后毕业':'练完全部题，至少独立通过 '+a.need+' 题')+'</small>'+
  (a.weak.length&&!run&&a.seen===rs.length?B('重温全组','launchStage('+n+',true)','flat'):'')+'</div>'
 }).join('')
 let legend='— 未练　读 已读　✓ 独立通过　提 看过提示　补 待复习'
 return box(spread(heading(courses[subject].key+' · 渐进闯关'),B('返回课程',"go('course')"))+
 '<p>'+esc(shortName(chapter,priority))+' · 综合掌握度 <b>'+pathScore(p,rs)+'</b></p><small>第二至第五关每题先看原文，点「开始填空」再作答。预读不计提示。五关等权。初读计已读，后四关计独立通过。中间三关全练完且至少 80% 独立通过即可晋级，已解锁的关卡保持开放。进度按每题各关最近一次自评计算，补练通过可提高掌握度。</small>'+cards)+
 box('<h2>逐题掌握表</h2><small>'+legend+'</small><div class="matrix"><b>题目</b>'+phases.map(t=>'<b>'+t.slice(0,2)+'</b>').join('')+
 rs.map((r,i)=>'<details><summary>'+(i+1)+' · '+esc(r.q.slice(0,22))+(r.q.length>22?'…':'')+'</summary>'+esc(r.q)+'</details>'+phaseIds.map(n=>{let m=p.marks[r.id]?.[n-1]||0;return '<span class="'+(m===3?'good':m?'miss':'')+'">'+(['—','补','提',n===1?'读':'✓'][m])+'</span>'}).join('')).join('')+'</div>')
}
function launchStage(n,full=false){
 let rs=pool(),p=pathData()
 if(!rs.length||!phaseIds.includes(n)||n>p.unlocked)return say('请先完成上一关')
 let slot=phaseSlot(n),existing=slotMap()[slot]
 if(existing)return resume(existing)
 let a=phaseInfo(p,n,rs)
 if(!full){
  if(a.seen<rs.length)rs=rs.filter(r=>!p.marks[r.id]?.[n-1])
  else if(a.weak.length)rs=a.weak
 }
 if(shuffle)mix(rs)
 st.paths??={}
 st.paths[trackKey()]??={c:subject,chapter,priority,marks:{},unlocked:1,time:Date.now()}
 session={slot,stage:n,track:trackKey(),m:1,c:subject,chapter,priority,strict,shuffle,label:shortName(chapter,priority),ids:rs.map(r=>r.id),pos:0,ok:0,first:rs.length,assisted:0,earned:0}
 next()
}
function markStage(r,pass,earned){
 let p=st.paths[session.track],n=session.stage
 const scores=p.marks[r.id]??=[0,0,0,0,0]
 scores[n-1]=!pass?1:hint?2:3
 p.time=Date.now()
 if(pass&&hint)session.assisted++
 session.earned+=earned
 if(session.pos+1===session.ids.length&&phaseInfo(p,n,pathRows(p)).clear&&p.unlocked===n&&n<5){
  p.unlocked++;session.opened=true
 }
}
// Pre-reading is separate from hints, grades and the initial reading stage.
let stagePreview=false
function startStageAnswer(){
 if(route!=='quiz'||!stagePreview||!session?.stage||checked)return
 stagePreview=false
 go('quiz')
 persist()
}
function readStage(){
 if(route!=='quiz'||session.stage!==1)return
 const r=current(),day=today(),p=st.paths[session.track]
 let earned=get(r).read?0:2
 get(r).read=true
 if(earned){planProgress(r.i);st.days[day]=(st.days[day]||0)+1;earned+=studyReward(day);st.coins+=earned}
 session.reaction='joy';markStage(r,true,earned);session.ok++;session.pos++;next()
}
function stageFinish(){
 const p=st.paths[session.track],n=session.stage,a=phaseInfo(p,n,pathRows(p))
 let headingText=a.clear?(n===5?'本组全部独立通过！':'第 '+n+' 关通过！'):'第 '+n+' 关 · 再练一轮'
 return box(heading(headingText)+'<div class="journey">'+buddy()+'　'+esc(session.label)+' · '+phases[n-1]+
 '<p>'+(n===1?'本轮已读 '+session.ok:'本轮独立通过 '+(session.ok-session.assisted)+'　提示后通过 '+session.assisted+'　待复习 '+(session.pos-session.ok))+'</p>获得贝壳 +'+session.earned+bar(a.pass,pathRows(p).length)+
 '全组'+(n===1?'已读':'独立通过')+' '+a.pass+' / '+pathRows(p).length+(session.opened?' · 已解锁'+phases[n]:!a.clear?' · 还需独立通过 '+Math.max(0,a.need-a.pass)+' 题':'')+'</div>'+
 row((a.weak.length?B('补练薄弱题 · '+a.weak.length,'launchStage('+n+')','primary'):'')+(n<5&&n<p.unlocked?B('进入下一关','launchStage('+(n+1)+')','primary'):'')+B('查看五关',"go('path')")+B('回到小岛',"go('home')")))
}

// Spaced cloze practice. Slots store their own answer-key order.
let lockedKeys=null,legacyDraft=false
const clean=t=>String(t??'').normalize('NFKC').toLowerCase().replace(/[，。！？；、：,;:!?“”‘’（）()\s]/gu,'').replace(/\.$/,'')
function digits(s){
 const d='零一二三四五六七八九'
 s=s.replaceAll('两','二').replaceAll('〇','零')
 if(!/[十百千]/.test(s))return Array.from(s,c=>d.indexOf(c)).join('')
 let sum=0,k=0
 for(let c of s){if(d.includes(c))k=d.indexOf(c);else{sum+=(k||1)*({十:10,百:100,千:1000})[c];k=0}}
 return String(sum+k)
}
function numeric(t){
 return String(t??'').normalize('NFKC')
 .replace(/百分之\s*(\d+(?:\.\d+)?|[零〇一二三四五六七八九十百两]+(?:点[零〇一二三四五六七八九]+)?)/g,(_,v)=>/^\d/.test(v)?v+'%':v.split('点').map(digits).join('.')+'%')
 .replace(/[零〇一二三四五六七八九十百千两]+(?=\s*(?:个月|个工作日|工作日|年|月|日|天|周|小时|分钟|人|元|倍|%|万元|条|款|项|次|件|户|名))/g,digits)
}
function choiceKey(r){return r.keys.find(k=>/^[A-E](?:[、,， ]?[A-E])*$/.test(k)&&/[AＡ]/.test(r.q)&&/[BＢ]/.test(r.q))}
const synonyms=[['待证事实','证明对象'],['主要事实','实体要件事实'],['辅助事实','证据事实']]
function match(k,t,exact=false){
 if(!String(t??'').trim())return false
 if(clean(k)===clean(t))return true
 if(exact)return false
 if(/^[A-E](?:[、,， ]?[A-E])*$/.test(k)&&/^[a-e]+$/.test(clean(t)))return [...clean(t)].sort().join('')===[...clean(k)].sort().join('')
 if(clean(numeric(k))===clean(numeric(t)))return true
 if(synonyms.some(g=>g.includes(clean(k))&&g.includes(clean(t))))return true
 if(!k.includes('、')||/先后|依次|顺序|阶段|流程/.test(k))return false
 const split=s=>numeric(s).split(/[、,，;；]/).map(clean).sort()
 return JSON.stringify(split(k))===JSON.stringify(split(t))
}
function candidates(r,n){
 const x=stat(r),tries=x.practice||{},seen=x.exposures||{}
 const scored=r.keys.map((k,i)=>{
  const p=r.a.indexOf(k),repeated=r.a.indexOf(k,p+k.length)!==-1
  let score=10/(i+1)+(k.length>=2&&k.length<=12?4:0)
  if(/不得|应当|可以|除外|必须|以上|以下|\d|期限|个月/.test(k))score+=4
  if(n===1&&k.length>14)score-=6
  if(r.q.includes(k))score-=18
  if(repeated)score-=6
  let hits=seen['#'+k]||0,weak=tries['#'+k]||0
  return {k,p,score:score+weak*32-hits*22}
 }).sort((a,b)=>b.score-a.score)
 const eligible=scored.filter(o=>!r.q.includes(o.k));return (eligible.length?eligible:scored).map(v=>v.k)
}
function rememberTerms(r,x,keys,answers,exact){
 x.exposures??={};x.practice??={}
 keys.forEach((k,i)=>{
  const id='#'+k
  x.exposures[id]=(x.exposures[id]||0)+1
  if(!String(answers[i]??'').trim()&&!exact)return
  const next=(x.practice[id]||0)+(match(k,answers[i],exact)?-1:1)
  if(next<=0)delete x.practice[id];else x.practice[id]=Math.min(3,next)
 })
}
function diffWord(k,t,exact){
 if(match(k,t,exact))return '<mark>'+esc(k)+' ✓</mark>'
 if(!t)return esc(k)+' · 未填'
 let l=0,h=0
 while(l<k.length&&k[l]===t[l])l++
 while(h<Math.min(k.length,t.length)-l&&k[k.length-h-1]===t[t.length-h-1])h++
 const show=s=>esc(s.slice(0,l))+'<span class="miss">'+(esc(s.slice(l,s.length-h))||'∅')+'</span>'+esc(s.slice(s.length-h))
 return show(String(t))+' → '+show(k)+(exact?'':' · 请自评')
}
function outlineSections(r){
 const lines=r.a.split(/\n+/).map(t=>t.trim()).filter(Boolean)
 return lines.length>1?lines:r.a.split(/(?<=[。；])/).map(t=>t.trim()).filter(Boolean)
}
function essayEditor(r){
 const groups=outlineSections(r)
 const count=Math.min(groups.length,round)
 let hints=groups.slice(0,count).map((line,i)=>{
  const start=line.replace(/^\s*(?:\d+[.．、]|[（(]\d+[）)])\s*/,'')
  const key=r.keys.filter(k=>line.includes(k)).sort((a,b)=>line.indexOf(a)-line.indexOf(b))[0]
  const cue=key||start
  const part=cue.slice(0,Math.min(4,Math.max(1,Math.floor(cue.length/2))))
  return '<li>'+esc(part)+'…</li>'
 }).join('')
 const read=checked?' readonly':''
 const field=(i,title,p)=>'<label class="essayLabel">'+title+'<textarea'+read+' aria-label="'+title+'" oninput="answer['+i+']=this.value" placeholder="'+p+'">'+esc(answer[i])+'</textarea></label>'
 return '<div class="essay">'+field(0,'第一步 · 默写提纲','每行一个要点，也可以先口述')+
 (checked?'':row('<small>原文分为 '+groups.length+' 段或句</small>'+(count<groups.length?B(count?'再提示一处':'提示第一处',"hint=true;round++;persist();go('quiz')"):'已展开全部线索')))+
 (hints?'<ol class="tint cues">'+hints+'</ol>':'')+
 field(1,'第二步 · 展开作答',session.strict?'逐字核对只看这里的完整答案':'补充条件、例外和结论，或口述后自评')+'</div>'
}
// Use number boundaries and compare immediately preceding negative qualifiers.
function termContexts(text,term){
 const found=new Set()
 if(!term)return found
 for(let i=text.indexOf(term);i!==-1;i=text.indexOf(term,i+term.length)){
  const before=text.slice(0,i),after=text.slice(i+term.length)
  if(/^\d/.test(term)&&/(?:\d|\d\.)$/.test(before))continue
  if(/\d$/.test(term)&&/^(?:\d|\.\d)/.test(after))continue
  const prefix=before.match(/(?:不应当|不得|不能|无需|无须|禁止|并非|不予|不可|不再|没有|不|未|非|无)$/)?.[0]||''
  found.add(prefix)
 }
 return found
}
function essayTerms(r){
 const normText=t=>clean(numeric(t||''))
 const a=normText(answer[0]),b=normText(answer[1]),source=normText(r.a)
 const buckets=[[],[],[]]
 for(const k of new Set(r.keys)){
  if(termStart(r.a,k)<0)continue
  const term=normText(k),allowed=termContexts(source,term)
  const present=text=>text===term||[...termContexts(text,term)].some(prefix=>allowed.has(prefix))
  if(term)buckets[present(b)?0:present(a)?1:2].push(k)
 }
 return buckets
}
function essayReport(r){
 if(!answer[0]?.trim()&&!answer[1]?.trim())return '口述练习 · 请对照原文自评'
 const terms=essayTerms(r)
 return '<b>关键词查漏</b>'+terms.map((keys,i)=>keys.length?'<div class="termGroup"><b>'+['正文已写','仅在提纲','未匹配'][i]+' · '+keys.length+'</b><br>'+keys.map(k=>'<span>'+esc(k)+'</span>').join('')+'</div>':'').join('')+
 '<small>数字或前置否定词不符时可能列为未匹配。请自行核对原意、例外和不同表述。</small>'+
 (terms[1].length+terms[2].length?row(B('遮住原文，补练这些词',"go('repair')",'primary')):'')
}
function repair(){
 const r=current(),[,outline,missing]=essayTerms(r)
 const targets=new Set([...missing,...outline])
 const items=r.keys.map((k,i)=>({k,i})).filter(({k})=>targets.delete(k)).sort((a,b)=>r.a.indexOf(a.k)-r.a.indexOf(b.k))
 const lines=outlineSections(r)
 const cards=items.map(({k,i},j)=>{
  let context=lines.find(s=>termStart(s,k)>=0)||r.a
  const anchor=termStart(context,k),left=Math.max(0,anchor-28),right=anchor+k.length+28
  const mask=s=>maskedText(s,[...missing,...outline],'＿＿')
  return '<div class="item"><b>'+(j+1)+' · '+(outline.includes(k)?'提纲扩写':'补全关键词')+'</b><p>'+(left?'…':'')+mask(context.slice(left,anchor))+'【　】'+mask(context.slice(anchor+k.length,right))+(right<context.length?'…':'')+'</p><input aria-label="补练第'+(j+1)+'空" autocomplete="off" value="'+esc(answer[2+i])+'" oninput="answer['+(2+i)+']=this.value;persist();this.parentNode.lastElementChild.textContent=\'\'">'+B('核对','verifyRepair(this,'+i+')')+'<div role="status"></div></div>'
 }).join('')
 return box(spread(heading('大题补练'),B('返回自评',"go('quiz')"))+'<b>'+esc(r.q)+'</b><p>按原文顺序补写。这里不重复计分，返回后按首次作答自评。</p><div class="repair">'+cards+'</div>'+B('返回原题自评',"go('quiz')",'primary'))
}
function verifyRepair(btn,i){
 const k=current().keys[i]
 btn.nextElementSibling.textContent=match(k,answer[2+i],session.strict)?'匹配成功 · '+k:'原文用词 · '+k
}
function reviewEssay(r){
 const text=answer[1]||''
 if(!text.trim())return '口述练习 · 展开原文自行核对'
 const found=essayTerms(r)[0]
 return '匹配到 '+found.length+' / '+r.keys.length+' 个关键词，仅供查漏，请自行判断含义和否定词。'+
 '<div>'+r.keys.map(k=>found.includes(k)?'<mark>'+esc(k)+'</mark>':'<span class="miss">'+esc(k)+'</span>').join('　')+'</div>'
}
function reportBox(r){
 return '<details class="extra"><summary>题目纠错</summary><p>只提交题号、问题类型和说明，请勿填写个人信息。</p><select aria-label="问题类型"><option>挖空不合理</option><option>题干提示答案</option><option>原文或答案疑问</option><option>判分问题</option><option>其他</option></select><textarea maxlength="500" placeholder="哪里有问题？可留空"></textarea>'+
 B(typeof api==='function'?'提交纠错':'下载纠错单',"sendReport(this,'"+r.id+"')")+'<span role="status"></span></details>'
}
async function sendReport(btn,id){
 let panel=btn.closest('details'),el=panel.querySelector('span'),item={id,type:panel.querySelector('select').value,note:panel.querySelector('textarea').value}
 if(typeof api!=='function'){
  let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(item)],{type:'application/json'}));a.download='背背岛纠错-'+id+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),500);return
 }
 btn.disabled=true
 try{await api('feedback','POST',item);el.textContent=' 已收到，题号 '+id;btn.textContent='已提交'}
 catch(e){el.textContent=e===429?' 反馈过于频繁，请稍后再试':' 提交失败，请检查网络或登录状态';btn.disabled=false}
}
function planKind(r){
 if(due(r))return 0
 if(stat(r).wrong||answered(r))return -1
 return stat(r).read?1:2
}
function planRows(now=Date.now()){
 const active=courses.filter(c=>exam(c).getTime()>now).sort((a,b)=>exam(a)-exam(b))
 let remaining=Math.max(0,st.goal-(st.days[today()]||0))
 const lists=active.map(c=>{
  const slot=ongoing(courses.indexOf(c)).find(v=>v.slot.startsWith('plan'+today()+':'))
  if(slot){
   const list=slot.ids.slice(slot.pos).map(id=>db[id])
   remaining=Math.max(0,remaining-list.length)
   return {c,slot,list,choices:[],limit:0}
  }
  const days=Math.max(1,Math.ceil((exam(c)-now)/86400000))
  const choices=c.rows.filter(r=>planKind(r)>=0)
  const rank=r=>stat(r).wrong?0:due(r)?1:(r.focus?2:4)+(stat(r).read?0:1)
  choices.sort((a,b)=>rank(a)-rank(b)||reviewOrder(a,b))
  const review=choices.filter(due).length
  return {c,choices,limit:review+Math.ceil((choices.length-review)/days),list:[]}
 })
 for(const it of lists){
  it.list.push(...it.choices.splice(0,Math.min(remaining,it.limit)))
  if(!it.slot)remaining-=it.list.length
 }
 for(const it of lists){
  const extra=it.choices.splice(0,remaining)
  it.list.push(...extra);remaining-=extra.length
 }
 return lists
}
function planProgress(i){
 let d=diary()
 d.byCourse??={}
 d.byCourse[i]=(d.byCourse[i]||0)+1
}
function startPlan(i){
 let c=courses[i],rs=planRows().find(o=>o.c===c)?.list||[]
 subject=i;chapter='';priority=shuffle=strict=false
 begin(rs,0,'plan'+today())
}
function dashboard(){
 let n=st.days[today()]||0,history=st.history||{},d=new Date(),days=[]
 for(let i=0;i<28;i++){days.unshift(d.toLocaleDateString('sv-SE'));d.setDate(d.getDate()-1)}
 let streak=0;d=new Date();if(!n)d.setDate(d.getDate()-1)
 while(st.days[d.toLocaleDateString('sv-SE')]){streak++;d.setDate(d.getDate()-1)}
 const plans=planRows()
 let plan=plans.map(({c,list,slot})=>{
  const i=courses.indexOf(c),completed=history[today()]?.byCourse?.[i]||0
  if(!slot&&!list.length&&!completed)return ''
  const counts=[0,0,0,0]
  for(const r of list){const k=planKind(r);counts[k<0?3:k]++}
  const status='新学 '+counts[2]+' · 仅初读 '+counts[1]+' · 到期 '+counts[0]+(counts[3]?' · 已排入 '+counts[3]:'')
  return B('<b>'+esc(c.key)+'</b><small>'+c.date.slice(5)+' · 今日已练 '+completed+' 次</small><small>'+status+'</small>'+ (slot?'继续本组 '+slot.pos+' / '+slot.ids.length:list.length?'开始 '+list.length+' 题':'进入课程'),list.length?'startPlan('+i+')':'openCourse('+i+')','card')
 }).join('')
 const status=!plans.length?'本轮考试均已开考，可以从课程自由复习。':n>=st.goal?'今日目标已完成，未结束的练习仍可继续。':plans.some(it=>it.list.length)?'先排临考科目的到期题与未答重点。':'目前没有新题或到期题，到期后再来。'
 let rate=day=>history[day]?.n?Math.round(100*history[day].ok/history[day].n)+'%':'—'
 let timeline=days.map(day=>'<div class="day" style="background:'+(st.days[day]?'var(--lite)':'transparent')+'"><small>'+day.slice(-5)+'</small><br><b>'+(st.days[day]||0)+'</b></div>').join('')
 let chapters=new Map()
 for(const r of all){let k=courses[r.i].key+' · '+r.chapter;chapters.set(k,(chapters.get(k)||0)+(stat(r).wrong?1:0))}
 let weak=[...chapters].filter(x=>x[1]).sort((a,b)=>b[1]-a[1]).slice(0,5)
 let top=all.filter(r=>stat(r).errors).sort((a,b)=>stat(b).errors-stat(a).errors).slice(0,5)
 return box(spread(heading('今日计划'),B('学习足迹与图表',"go('insights')",'primary'),B('章节查漏','gapOpen(Math.max(0,courses.indexOf(nearestExam())))'),B('到期错题 '+all.filter(r=>stat(r).wrong&&due(r)).length,"filter='';reviewTab=1;go('wrong')"),B('课程列表',"go('list')"))+'今日练习 '+n+' / '+st.goal+' 次 · 连续学习 '+streak+' 天'+bar(n,st.goal)+'<small>'+status+' 分科次数从本版开始记录，旧记录仍计入总数。</small>'+grid(plan))+
 box(heading('学习记录')+'近 28 天 · 每格为练习次数<div class="calendar">'+timeline+'</div><p>近七天自评通过率（从更新日起统计）</p>'+days.slice(-7).map(day=>day.slice(-5)+' '+rate(day)).join('　')+'<p>今日有效学习 '+Math.floor((history[today()]?.seconds||0)/60)+' 分钟 · 仅计活跃答题页</p>'+
 grid(courses.map((c,i)=>B('<b>'+c.key+'</b>'+tally(c.rows)+'<small>剩余未练 '+c.rows.filter(r=>!practiced(r)).length+'</small>','openCourse('+i+')','card')).join('')))+
 box(heading('易错章节')+(weak.map(([k,n])=>esc(k)+' · '+n+' 道待复习').join('<br>')||'暂时没有待复习错题。')+'<hr><h2>历史易错题</h2>'+top.map(r=>B(esc(r.q)+' · '+stat(r).errors+' 次',"begin([db['"+r.id+"']],0,'single:"+r.id+"')",'card')).join(''))
}
function diary(){
 st.history??={}
 return st.history[today()]??={n:0,ok:0,seconds:0}
}
let activity=Date.now()
for(let event of ['pointerdown','keydown','scroll'])window.addEventListener(event,()=>activity=Date.now(),{passive:true})
setInterval(()=>{
 if(!document.hidden&&(['quiz','sheet'].includes(route)||route==='paper'&&!paperNow()?.done)&&Date.now()-activity<60000){
  let d=diary();d.seconds+=10;logTime(d,route==='quiz'?current()?.i:subject)
  if(d.seconds%60===0)save()
 }
},10000)

'use strict'
const $=s=>document.querySelector(s), page=$('#page'), esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;').replaceAll('>','&gt;')
const paths=['M1 14h14v2H1zM7 5h2v9H7zM3 2h4v2H3zM9 2h4v2H9zM1 4h14v2H1zM3 6h2v2H3zM11 6h2v2h-2z','M0 2h7v2h2V2h7v12H9v2H7v-2H0zM2 4v8h5V4zM9 4v8h5V4z','M2 1h12v14H2zM4 3v10h8V3zM5 5h6v2H5zM5 9h4v2H5z','M7 0h2v3h2v2h5v2h-2v2h-2v3h1v3h-2v-1H9v-1H7v1H5v1H3v-3h1V9H2V7H0V5h5V3h2z','M4 1h8v2h2v2h2v6h-3v2h-2v2H5v-2H3v-2H0V5h2V3h2zM7 4v7h2V4z','M6 0h4v3h3v3h3v4h-3v3h-3v3H6v-3H3v-3H0V6h3V3h3zM6 6v4h4V6z','M8 1h2v2h2v2h2v2h2v2h-2v2h-2v2h-2v2H8v-3h2v-2H0V6h10V4H8z']
const icon=i=>'<svg aria-hidden="true" viewBox="0 0 16 16"><path fill-rule="evenodd" d="'+paths[i]+'"/></svg>'
const modes=['关键词填空','自由分级','大题骨架','易混辨析','极速背诵','错题追杀'],desc=['保留上下文，补齐术语','自由选难度 · 不计闯关','默写提纲、逐段提示、漏词补练','在同章题目中辨认答案','点开遮挡，口头背诵','到期优先，答错隔题重练']
let all=[],db={}
courses.forEach((c,i)=>c.rows.forEach((r,j)=>{r.id=i+'-'+j;r.i=i;db[r.id]=r;all.push(r)}))
const key='bebe-isle-1',fresh=()=>({version:1,log:{},days:{},goal:60,theme:0,coins:0,bag:[],style:0,pet:1})
let st=fresh(),timer,route='',subject=0,chapter='',priority=false,shuffle=false,strict=false,session=null,idx=0,answer=[],checked=false,hint=false,round=0,level=1,options=[],filter='',order=0,quizFocus=false
st=initial||fresh()
function say(s){clearTimeout(timer);$('#msg').textContent=s;timer=setTimeout(()=>$('#msg').textContent='',3200)}
const today=()=>new Date().toLocaleDateString('sv-SE'),stat=r=>st.log[r.id]||{},get=r=>st.log[r.id]??={},bar=(n,t)=>'<div class="bar"><i style="width:'+Math.min(100,100*n/Math.max(1,t))+'%"></i></div>'
const B=(text,act,cl='',extra='')=>'<button class="'+cl+'" onclick="'+act+'" '+extra+'>'+text+'</button>', box=s=>'<section class="box">'+s+'</section>',row=s=>'<div class="row">'+s+'</div>',spread=(...items)=>'<div class="spread">'+items.join('')+'</div>',grid=s=>'<div class="grid">'+s+'</div>',heading=s=>'<h1>'+esc(s)+'</h1>'
function theme(){let skin=fitting??st.style;document.body.dataset.skin=Number(skin)||0;document.body.classList.toggle('still',!!st.still);document.body.style.setProperty('--accent',['','#ff8e8a','#63d5b5','#ba99fc'][skin]||'');let h=new Date().getHours();document.body.classList.toggle('night',st.theme===2||(!st.theme&&(h>=18||h<6)));document.body.style.setProperty('--size',(st.size||19)+'px');document.body.style.setProperty('--line',st.line||2)}
function nav(){
theme();document.body.classList.toggle('alone',quizFocus&&route==='quiz')
$('header').innerHTML=B('背背岛<small>BEBE ISLE</small>',"go('home')",'brand')+['小岛','课程','错题本','收藏'].map((t,i)=>{let n=['home','list','wrong','fav'][i];return B(icon(i)+t,"go('"+n+"')",route===n?'sel':'')}).join('')+B(icon(4)+st.coins,"go('shop')",'currency','aria-label="贝壳商店与成就"')+B(icon(5)+'设置',"go('set')")
}
function go(n){closeDock();fitting=null;if(n==='quiz'&&route!=='quiz')quizFocus=false;if(n==='course'&&chapter&&!courses[subject].rows.some(r=>r.chapter===chapter))chapter='';route=n;nav();window.scrollTo(0,0);page.innerHTML=n==='home'?home():'<main>'+({topics:topicDesk,bench:workbench,gaps:gapDesk,paperMenu:paperMenu,paper:paperPage,decks:deckList,finder:finderPanel,sprint:sprintDesk,repair:repair,path:pathPage,insights:insightsPage,stats:dashboard,security:()=>securityPage(),admin:()=>adminPage(),list:catalog,course:course,quiz:quiz,wrong:reviewDesk,fav:library,shop:shop,set:settings,read:read,sheet:sheet,done:done}[n])()+'</main>'}
const exam=c=>new Date(c.date+'T'+c.start), due=r=>stat(r).due<=Date.now(), mastered=r=>stat(r).lv>=5
function ornament(p){
if(p<.1)return ''
let stage=p>=1?4:p>=.75?3:p>=.5?2:p>=.25?1:0
const leaf='<path fill="#47763b" d="M6 6h2v7H6zM3 8h3v2H3zM8 9h3v2H8z"/><path fill="#ff789d" d="M5 1h4v2h2v3H9v2H5V6H3V3h2z"/><path fill="#ffed92" d="M6 3h2v2H6z"/>'
const flag='<path fill="#603033" d="M2 0h2v14H2z"/><path fill="#ef5677" d="M4 1h9v2h-2v2h2v2H4z"/>'
const hat='<path fill="#342857" d="M0 4h3V2h4V1h3v1h4v2h2v2h-3v5H4V6H0z"/><path fill="#fdc349" d="M2 6h2v7H2zM5 8h7v2H5z"/>'
let art=stage===4?hat:stage===3?flag:leaf
return '<svg class="ornament" viewBox="0 0 16 16"><title>'+['花芽','花丛','花园','彩旗','毕业帽'][stage]+'</title>'+art+'</svg>'+([1,2].includes(stage)?'<svg class="ornament second" viewBox="0 0 16 16">'+leaf+'</svg>':'')+(stage===2?'<svg class="ornament third" viewBox="0 0 16 16">'+leaf+'</svg>':'')
}
let sprintIndex=0,sprintSize=10
const sprintNames=['到期错题','重点未答','其他到期']
function nearestExam(){
 return courses.filter(c=>exam(c)>Date.now()).sort((a,b)=>exam(a)-exam(b))[0]
}
function enterSprint(i=courses.indexOf(nearestExam())){
 sprintIndex=i<0?0:i;go('sprint')
}
function sprintPack(i,size){
 const groups=[[],[],[]],picked=[],why=[]
 let waiting=0
 for(const r of courses[i].rows){
  const x=stat(r)
  if(x.wrong){
   if(due(r)||!x.due)groups[0].push(r)
   else waiting++
  }else if(r.focus&&!x.count&&!x.stageTries)groups[1].push(r)
  else if(due(r))groups[2].push(r)
 }
 groups[0].sort(reviewOrder)
 groups[2].sort((a,b)=>Number(b.focus)-Number(a.focus)||reviewOrder(a,b))
 const counts=groups.map(g=>g.length)
 while(picked.length<size&&groups.some(g=>g.length)){
  for(const n of [0,1,0,1,2]){
   if(picked.length>=size)break
   if(groups[n].length){picked.push(groups[n].shift());why.push(n)}
  }
 }
 return {picked,why,counts,waiting}
}
function sprintDesk(){
 const i=sprintIndex,c=courses[i],run=slotMap()['sprint:'+i],next=nearestExam()
 const {picked,counts,waiting,why}=sprintPack(i,sprintSize)
 const select='<select aria-label="冲刺科目" onchange="enterSprint(Number(this.value))">'+courses.map((v,j)=>'<option value="'+j+'" '+(j===i?'selected':'')+'>'+esc(v.key)+(v===next?' · 下一门':'')+'</option>').join('')+'</select>'
 const top=spread(heading('考前冲刺'),select)+'<div class="tint"><b>'+esc(c.key)+'　'+c.date.slice(5).replace('-',' 月 ')+' 日 '+c.start+'</b><br>'+(c===next?'下一门考试':exam(c)<=Date.now()?'已过开考时间 · 可自由回顾':'已选科目')+'</div>'
 const summary='<div class="sprintCounts">'+counts.map((n,j)=>'<div><b>'+n+'</b><br>'+sprintNames[j]+'</div>').join('')+'</div>'
 const help='<p class="sub">只初读过的重点仍算未答。'+(waiting?'另有 '+waiting+' 道错题在等复习间隔。':'')+'每题只出一次，按关键词填空自评，记录到自由练习。</p>'
 const sizes=row([5,10,20].map(n=>B(n+' 题','sprintSize='+n+";go('sprint')",n===sprintSize?'sel':'','aria-pressed="'+(n===sprintSize)+'"')).join(''))
 const play=run?bar(run.pos,run.ids.length)+B('继续冲刺 · 已答 '+run.pos+' / '+run.ids.length,'startSprint()','primary'):picked.length?sizes+'<p>'+B('开始冲刺 · '+picked.length+' 题','startSprint()','primary')+'</p>':'<p>这门课暂时没有到期题或未答重点，可以回课程自由练习。</p>'
 const ids=run?run.ids.slice(run.pos).map(k=>db[k]):picked
 const preview=ids.length?'<details><summary>查看本轮剩余题目 · '+ids.length+'</summary>'+ids.map((r,j)=>'<p><small>'+sprintNames[run?run.why?.[run.pos+j]:why[j]]+'</small><br>'+esc(r.q)+'</p>').join('')+'</details>':''
 return box(top+summary+help+play+preview+row(B('刷新清单',"go('sprint')")+B('进入课程','openCourse('+i+')')+B('今日计划',"go('stats')")))
}
function startSprint(){
 const i=sprintIndex,slot='sprint:'+i
 if(slotMap()[slot])return resume(slotMap()[slot])
 const {picked,why}=sprintPack(i,sprintSize)
 if(!picked.length)return go('sprint')
 subject=i;chapter='';priority=shuffle=strict=false
 session={sprint:true,slot,m:0,c:i,chapter,priority,shuffle,strict,label:courses[i].key,ids:picked.map(r=>r.id),why,pos:0,ok:0,first:picked.length}
 next()
}
function sprintEnd(){
 const left=session.ids.map(id=>db[id]).filter(r=>stat(r).wrong)
 return box(buddy()+heading('冲刺完成 · '+courses[session.c].key)+'<p>本轮 '+session.pos+' 题，自评通过 '+session.ok+' 题。</p>'+bar(session.ok,session.pos)+
 (left.length?'<h2>还要回顾 · '+left.length+'</h2>'+left.map(r=>'<p>'+esc(r.q)+'<br><small>'+(stat(r).recheck?'待巩固':'待纠正')+' · '+new Date(stat(r).due).toLocaleString('zh-CN',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'})+'</small></p>').join(''):'<p>本组没有待处理错题。</p>')+
 row(B('再选一组','enterSprint('+session.c+')','primary')+B('本科错题',"filter='"+session.c+"';reviewTab=0;go('wrong')")+B('回到小岛',"go('home')")))
}
// Older worksheets use course:<id>:<first row of chapter>:<focus>:6.
let lastActivityStamp=0
function activityStamp(){
 lastActivityStamp=Math.max(Date.now(),lastActivityStamp+1)
 return lastActivityStamp
}
function resumeList(){
 const jobs=[]
 for(const run of Object.values(slotMap())){
  const r=db[run.ids[run.pos]]
  if(!r)continue
  const d=run.draft
  const state=d?.checked?(run.cards?'已翻面':'已核对，待自评'):d?.answer?.some(v=>v!=null&&v!=='')?'有草稿':'待作答'
  jobs.push({run,i:r.i,title:titleRun(run),note:run.label,state,pos:run.pos,total:run.ids.length,time:run.t||0})
 }
 for(const [key,p] of Object.entries(st.papers||{})){
  if(p.done||!courses[key])continue
  jobs.push({paper:p,i:+key,title:'闭卷小测',note:p.label,state:'第 '+(p.pos+1)+' 题 · 标记 '+p.cards.filter(c=>c.flag).length,pos:p.cards.filter(c=>c.value.trim()).length,total:p.cards.length,time:p.t||0})
 }
 for(const [key,s] of Object.entries(st.sheets||{})){
  const m=/^course:(\d+):(-?\d+):([01]):6$/.exec(key)
  if(!m||!courses[m[1]])continue
  const c=courses[m[1]],ch=c.rows[m[2]]?.chapter||'',important=m[3]==='1'
  const rows=c.rows.filter(r=>(!ch||r.chapter===ch)&&(!important||r.focus))
  const pos=rows.filter(r=>s.items[r.id]?.rated).length
  if(!rows.length||pos===rows.length)continue
  jobs.push({sheet:s,i:+m[1],ch,important,title:'连篇填空',note:(ch||'全部章节')+(important?' · 重点':''),state:'第 '+(s.order/6+1)+' 页',pos,total:rows.length,time:s.t||0})
 }
 return jobs.sort((a,b)=>b.time-a.time)
}
function takeUp(j=0){
 const v=resumeList()[j]
 if(!v)return go('list')
 if(v.run)return resume(v.run)
 subject=v.i;chapter=v.ch||'';priority=!!v.important;shuffle=false
 if(v.paper){v.paper.t=activityStamp();save();return go('paper')}
 strict=!!v.sheet.strict;sheetStart()
}
function workbench(){
 const jobs=resumeList()
 return box(spread(heading('进行中 · '+jobs.length),B('选新题',"go('list')"))+
 '<p class="sub">按最近练习排序。进度条按已自评题数计算，小测按已填写题数计算。</p>'+
 (jobs.map((v,j)=>'<div class="item">'+spread('<b>'+esc(courses[v.i].key)+' · '+esc(v.title)+'</b>',B('接着练','takeUp('+j+')',j?'':'primary'))+
 '<small>'+esc(v.note)+'</small>'+bar(v.pos,v.total)+spread('<span>'+v.pos+' / '+v.total+' · '+v.state+'</span>',v.time?'<small>'+new Date(v.time).toLocaleString('zh-CN',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'})+'</small>':'')+'</div>').join('')||'<p>还没有进行中的练习，去选一组吧。</p>'))
}
function studyTile(next){
 const jobs=resumeList(),v=jobs[0]
 return B('<b>'+icon(1)+(v?esc(courses[v.i].key):esc((next||courses[0]).key))+'</b><br>'+(v?esc(v.title)+' · '+v.pos+'/'+v.total+'<br><small>查看进行中 '+jobs.length+' 组 ›</small>':'选择复习模式'),v?"go('bench')":"go('list')",'tint shelf')+
 B((v?'继续学习':'开始学习')+' '+icon(6),v?'takeUp()':'openCourse('+Math.max(0,courses.indexOf(next))+')','primary')
}
function studyReward(day){
 const d=diary()
 if(st.days[day]!==st.goal||d.goalReward)return 0
 d.goalReward=true
 return 30
}
function home(){
slotMap()
let next=nearestExam(),count=st.days[today()]||0
let map=[[12,6,32,29],[51,5,37,33],[6,39,39,26],[56,40,38,28],[24,65,41,25]].map(([x,y,w,h],i)=>{let c=courses[i],recent=recentPath(i),p=recent?(parseFloat(pathScore(recent,pathRows(recent)))||0)/100:c.rows.filter(mastered).length/c.rows.length;let n=c.rows.filter(practiced).length;return B(ornament(p)+(recent?'<span class="isle-count">闯关 '+pathScore(recent,pathRows(recent))+'</span>':n?'<span class="isle-count">'+n+'/'+c.rows.length+'</span>':''),'openCourse('+i+')','zone','aria-label="'+c.key+'" style="--ax:'+[69,72,88,70,65][i]+'%;--ay:'+[31,34,23,28,14][i]+'%;left:'+x+'%;top:'+y+'%;width:'+w+'%;height:'+h+'%"')}).join('')
return '<div class="home"><div class="map"><i class="wave"></i><i class="wave two"></i>'+map+'</div><aside class="side"><div class="cat"></div><div>'+spread('<b>'+esc(st.name||'今日复习')+'</b><b>'+count+' / '+st.goal+'</b>')+bar(count,st.goal)+'</div>'+studyTile(next)+
B('今日计划与统计',"go('stats')",'flat')+B('考前冲刺'+(next?'<br><b>'+next.date.slice(5).replace('-','.')+' '+next.key+' '+next.start+'</b>':''),'enterSprint()','next')+'</aside></div>'
}
function catalog(){return box(spread(heading('我的课程'),B('进行中 '+resumeList().length,"go('bench')"),B('随身笔记本','openFinder()'),B('考前冲刺','enterSprint()'),B('今日计划与统计',"go('stats')",'primary'))+spread('已练 '+all.filter(practiced).length+' · 自由练习满级 '+all.filter(mastered).length+' / '+all.length+'　到期 '+all.filter(due).length,B('复习到期题',"begin(all.filter(due),5,'allDue')"))+grid(courses.map((c,i)=>{return B('<h2>'+c.key+'</h2>'+c.date+'　'+c.start+'–'+c.end+coursePaths(i)+tally(c.rows)+'<br>'+resumeList().filter(v=>v.i===i).length+' 组进行中'+'　错题 '+c.rows.filter(r=>stat(r).wrong).length,'openCourse('+i+')','card')}).join('')))}
function openCourse(i){let last=recentPath(i);subject=i;chapter=last?.chapter||'';priority=!!last?.priority;go('course')}
const pool=()=>courses[subject].rows.filter(r=>(!chapter||r.chapter===chapter)&&(!priority||r.focus))
const answered=r=>!!(stat(r).count||stat(r).stageTries)
const gapNames=['全部章节','有未答重点','有错题','整章未答']
let gapFilter=0
function gapOpen(i){
 subject=i;gapFilter=0;go('gaps')
}
function gapGroups(){
 const groups=new Map()
 for(const r of courses[subject].rows){
  if(!groups.has(r.chapter))groups.set(r.chapter,[])
  groups.get(r.chapter).push(r)
 }
 return [...groups.values()]
}
function gapStats(rs){
 const done=rs.filter(answered).length,read=rs.filter(r=>!answered(r)&&stat(r).read).length
 return {done,read,fresh:rs.length-done-read,focus:rs.filter(r=>r.focus&&!answered(r)).length,wrong:rs.filter(r=>stat(r).wrong).length}
}
function gapMeter(rs){
 const s=gapStats(rs)
 return '<div class="gapMeter" aria-hidden="true"><i style="width:'+100*s.done/rs.length+'%"></i><i style="width:'+100*s.read/rs.length+'%"></i></div>'+
 '<small>已答 '+s.done+'　仅初读 '+s.read+'　未练 '+s.fresh+'</small>'
}
function gapSlot(j,n){return 'gap:'+subject+':'+j+':'+n}
function gapRows(rs,n){
 return rs.filter(r=>n===2?stat(r).wrong&&due(r):!answered(r)&&!stat(r).wrong&&(!n||r.focus))
}
function gapPractice(j,n){
 const slot=gapSlot(j,n),saved=slotMap()[slot]
 if(saved)return resume(saved)
 const rs=gapGroups()[j]
 chapter=rs[0].chapter;priority=n===1;strict=shuffle=false
 const rows=gapRows(rs,n).slice(0,10)
 if(!rows.length)return go('gaps')
 session={gap:true,slot,m:0,c:subject,chapter,priority,strict,shuffle,label:chapter+' · '+['未答','未答重点','到期错题'][n],ids:rows.map(r=>r.id),pos:0,first:rows.length,ok:0}
 next()
}
function gapDesk(){
 const c=courses[subject],s=gapStats(c.rows),groups=gapGroups()
 const tabs=gapNames.map((t,i)=>B(t,'gapFilter='+i+";go('gaps')",gapFilter===i?'sel':'')).join('')
 const cards=groups.map((rs,j)=>{
  const a=gapStats(rs),title=rs[0].chapter
  if(![true,a.focus,a.wrong,!a.done][gapFilter])return ''
  const actions=['练未答','练未答重点','练到期错题'].map((v,n)=>{
   const saved=slotMap()[gapSlot(j,n)],count=gapRows(rs,n).length
   if(!saved&&(!count||n===0&&count===gapRows(rs,1).length))return ''
   return B(saved?'继续'+v.slice(1)+' '+saved.pos+'/'+saved.ids.length:v+' '+Math.min(10,count),'gapPractice('+j+','+n+')',n===1?'primary':'')
  }).join('')
  return '<div class="item"><b>'+esc(title)+'</b>'+gapMeter(rs)+'<p>未答重点 '+a.focus+' · 错题 '+a.wrong+'</p>'+row(actions+B('选本章','chapter=gapGroups()['+j+'][0].chapter;priority=false;go(\'course\')','flat'))+'</div>'
 }).join('')
 const picker='<select aria-label="查漏科目" onchange="gapOpen(+this.value)">'+courses.map((v,i)=>'<option value="'+i+'" '+(i===subject?'selected':'')+'>'+esc(v.key)+'</option>').join('')+'</select>'
 return box(spread(heading('章节查漏'),picker,B('返回课程','openCourse(subject)'))+
 '<div class="tint"><b>答过 '+s.done+' / '+c.rows.length+' 题 · '+groups.length+' 章</b>'+gapMeter(c.rows)+'<p>未答重点 '+s.focus+' · 错题 '+s.wrong+'</p></div>'+
 '<p class="sub">按自由练习和闯关自评统计。初读和小测单独记录。每组最多 10 题，错题到期后再练。</p><div class="reviewTabs">'+tabs+'</div>'+(cards||'<p>当前没有符合条件的章节。</p>'))
}
function course(){let c=courses[subject],rs=pool()
return box(spread(heading(c.key),B('章节查漏','gapOpen(subject)'),B('搜题与笔记','openFinder(subject)'),B('课程列表',"go('list')"))+tally(rs)+'　<small>自由练习和闯关分开统计</small><div class="continues">'+continuePanel()+'</div>'+row('<select aria-label="章节" onchange="chapter=this.value;go(\'course\')"><option value="">全部章节</option>'+[...new Set(c.rows.map(r=>r.chapter))].map(t=>'<option '+(chapter===t?'selected':'')+'>'+esc(t)+'</option>').join('')+'</select>'+[['只练重点',priority,'priority'],['随机顺序',shuffle,'shuffle'],['逐字核对',strict,'strict']].map(([t,v,k])=>'<label><input type=checkbox '+(v?'checked':'')+' onchange="'+k+'=this.checked;go(\'course\')">'+t+'</label>').join(''))+'<p class="sub">共 '+rs.length+' 题 · 默认按要点自评 · 重点为复习建议</p>'+portal(rs)+row(B('易混专项',"go('topics')",'primary')+B(paperNow()?(paperNow().done?'小测结果':'继续小测'):'闭卷小测',"go('paperMenu')")+B('口袋卡',"go('decks')",'primary')+B('连篇填空'+(st.sheets?.[runID(6)]?' · 第'+(st.sheets[runID(6)].order/6+1)+'页':''),"sheetStart()")+B('按讲义顺序阅读',"go('read')")+B('到期复习 '+rs.filter(due).length,"begin(pool().filter(due),5,'due')"))+grid(modes.map((m,i)=>B('<h2>'+m+'</h2><small>'+desc[i]+'</small>'+'本模式已练 '+subset(rs,i).filter(r=>stat(r).modes?.includes(i)).length+' / '+subset(rs,i).length+(slotMap()[runID(i)]?' · 继续':''),'begin(subset(pool(),'+i+'),'+i+')','card',subset(rs,i).length?'':'disabled')).join('')))}
function paperNow(){return st.papers?.[subject]}
function paperNew(size){
 const cards=mix(pool().slice()).map(r=>{
  const key=choiceKey(r)||selectedKeys(r,candidates(r,1),1).find(k=>k.trim()&&r.a.includes(k)&&!r.q.includes(k))
  return key?{id:r.id,k:r.keys.indexOf(key),value:''}:null
 }).filter(Boolean).slice(0,size)
 if(!cards.length)return say('这个范围没有合适的空，请扩大范围')
 if(paperNow()&&!confirm('新卷会替换本科上次的试卷，已加入的错题会保留。确定继续？'))return
 st.papers??={}
 st.papers[subject]={cards,pos:0,t:activityStamp(),label:(chapter||'全部章节')+(priority?' · 重点':''),strict}
 save();go('paper')
}
function paperKey(c){return db[c.id].keys[c.k]}
function paperPass(c,p){return match(paperKey(c),c.value,p.strict)}
function paperHistory(){
 const list=st.paperHistory?.[subject]
 if(!list?.length)return ''
 return '<h2>最近测验</h2>'+list.map(h=>'<div class="item">'+spread('<small>'+esc(h.date)+' · '+(h.retry?'重测':'新卷')+'</small>','<b>'+Number(h.ok)+' / '+Number(h.total)+'</b>')+esc(h.label)+bar(Number(h.ok),Number(h.total))+'</div>').join('')
}
function retryPaper(){
 const p=paperNow()
 if(!p?.done)return
 const cards=p.cards.filter(c=>!paperPass(c,p)).map(c=>({id:c.id,k:c.k,value:''}))
 if(!cards.length||!confirm('只重测未匹配的 '+cards.length+' 题？会替换本科当前试卷，保留成绩摘要。'))return
 st.papers[subject]={...p,t:activityStamp(),cards:mix(cards),pos:0,retry:true,done:false};save();go('paper')
}
function paperMenu(){
 const p=paperNow()
 return box(spread(heading('闭卷小测'),B('返回选题',"go('course')"))+
 (p?'<div class="tint">'+esc(p.label)+' · '+p.cards.length+' 题'+bar(p.cards.filter(c=>c.value.trim()).length,p.cards.length)+B(p.done?'查看上次结果':'继续作答 · 第 '+(p.pos+1)+' 题',"go('paper')",'primary')+'</div>':'')+
 '<h2>抽一份新卷</h2><p>'+esc(courses[subject].key)+' · '+esc(chapter||'全部章节')+(priority?' · 重点':'')+(strict?' · 逐字核对':' · 常用等价写法')+'</p>'+
 row([5,10,20].map(n=>B(n+' 题','paperNew('+n+')')).join(''))+
 '<p class="sub">每题一空，随机抽取，题量不足时按实际数量出卷。翻题自动保存，交卷再看答案。每科保留一份试卷，不发贝壳，不改变闯关或掌握等级。</p>'+paperHistory())
}
function paperMove(i){
 const p=paperNow()
 if(!p||p.done||!p.cards[i])return
 p.pos=i;p.t=activityStamp();save();go('paper')
}
function paperEdit(el){
 const p=paperNow()
 if(p.done)return
 p.cards[p.pos].value=el.value;p.t=activityStamp()
 save();$('#paperNav').innerHTML=paperNav(p)
}
function paperNav(p){
 const n=p.cards.filter(c=>!c.value.trim()).length
 return '<small>未答 '+n+' · 标记 '+p.cards.filter(c=>c.flag).length+' · 实心底色表示已答</small><div class="paperNums">'+p.cards.map((c,i)=>B((i+1)+(c.flag?' *':''),'paperMove('+i+')',c.value.trim()?'sel':'',i===p.pos?'aria-current="step"':'')).join('')+'</div>'
}
function paperSubmit(){
 const p=paperNow()
 if(p.done)return
 const n=p.cards.filter(c=>!c.value.trim()).length,flag=p.cards.filter(c=>c.flag).length
 if(!confirm('还有 '+n+' 道未答，'+flag+' 道标记。交卷后不能再改，确认交卷？'))return
 p.done=true
 st.paperHistory??={}
 const history=st.paperHistory[subject]??=[]
 history.unshift({date:today(),label:p.label,retry:!!p.retry,ok:p.cards.filter(c=>paperPass(c,p)).length,total:p.cards.length})
 history.splice(10)
 save();go('paper')
}
function paperPage(){
 const p=paperNow()
 if(!p)return paperMenu()
 if(p.done)return paperResults(p)
 const c=p.cards[p.pos],r=db[c.id],k=paperKey(c)
 const input='<input id="paperAnswer" class="blank" aria-label="第'+(p.pos+1)+'题答案" autocomplete="off" maxlength="500" placeholder="填写答案" value="'+esc(c.value)+'" oninput="paperEdit(this)">'
 const start=termStart(r.a,k),offset=start<0?r.a.indexOf(k):start
 const body=choiceKey(r)?'填写选项 '+input:esc(r.a.slice(0,offset))+input+maskedText(r.a.slice(offset+k.length),[k])
 return box(spread(heading('小测 · '+(p.pos+1)+' / '+p.cards.length),B('暂离',"go('paperMenu')"))+
 '<small>'+esc(courses[subject].key)+' · '+esc(p.label)+'</small><h2>'+esc(r.q)+'</h2><div class="text">'+body+'</div>'+
 row(B('上一题','paperMove('+(p.pos-1)+')','',p.pos?'':'disabled')+B(c.flag?'取消标记':'标记',"let p=paperNow(),c=p.cards[p.pos];c.flag=!c.flag;p.t=activityStamp();save();go('paper')",c.flag?'sel':'')+
 (p.pos+1<p.cards.length?B('下一题','paperMove('+(p.pos+1)+')','primary'):B('回到首题','paperMove(0)')))+
 '<hr><div id="paperNav">'+paperNav(p)+'</div>'+B('交卷核对','paperSubmit()','primary'))
}
function paperAdd(btn,i){
 const p=paperNow(),c=p.cards[i]
 if(!p.done||c.added||paperPass(c,p))return
 const r=db[c.id],x=get(r)
 if(!x.wrong){
  x.errors=(x.errors||0)+1;x.old=c.value||'小测未答';x.wrong=true;x.due=Date.now();delete x.recheck
  if(c.value.trim())rememberTerms(r,x,[paperKey(c)],[c.value],p.strict)
 }
 c.added=true;save();btn.disabled=true;btn.textContent='已加入错题本'
}
function paperResults(p){
 const misses=p.cards.filter(c=>!paperPass(c,p)),n=p.cards.length
 return box(spread(heading('匹配 '+(n-misses.length)+' / '+n),B('选新卷',"go('paperMenu')"))+
 '<small>'+esc(courses[subject].key)+' · '+esc(p.label)+' · '+(p.strict?'逐字核对':'常用等价写法')+'</small>'+bar(n-misses.length,n)+
 '<p>未答 '+p.cards.filter(c=>!c.value.trim()).length+' 题。请核对原文，自行选择要加入错题本的题。</p>'+
 (misses.length?B('只重测未匹配的 '+misses.length+' 题','retryPaper()','primary'):'')+
 p.cards.map((c,i)=>({c,i,ok:paperPass(c,p)})).sort((a,b)=>Number(a.ok)-Number(b.ok)).map(({c,i,ok})=>{
 const r=db[c.id]
 return '<details class="item" '+(ok?'':'open')+'><summary>第 '+(i+1)+' 题 · '+(ok?'匹配':'待核对')+(c.flag?' · 已标记':'')+'<br>'+esc(r.q)+'</summary><p>我的答案　'+(esc(c.value)||'未作答')+'<br>原文用词　<b>'+esc(paperKey(c))+'</b></p><div class="text">'+esc(r.a)+'</div><small>'+esc(r.source)+'</small>'+
 (ok?'':row(c.added||stat(r).wrong?'<small>已加入错题本</small>':B('加入错题本','paperAdd(this,'+i+')')))+'</details>'
 }).join('')+row(B('本科错题',"filter=String(subject);reviewTab=0;go('wrong')")+B('返回选题',"go('course')")))
}
function sheetState(){st.sheets??={};return st.sheets[runID(6)]??={order:0,items:{}}}
function sheetStart(){if(!pool().length)return say('当前范围没有题目');order=sheetState().order;sheetState().strict=strict;go('sheet')}
function sheet(){
let rs=pool(),p=rs.slice(order,order+6);sheetState().order=order;sheetState().t=activityStamp();save()
return box(spread(heading('连篇填空'),B('返回选题',"go('course')"))+'<p>每页最多六题 · '+(order+1)+'–'+(order+p.length)+' / '+rs.length+' · 逐题核对后自评</p>'+p.map((r,j)=>{
let s='',pos=0,k=0,entry=sheetState().items[r.id]||{},ch=choiceKey(r)
const sheetKeys=entry.keys||(entry.values?(!entry.updated?(r.oldKeys||r.keys):ch?[ch]:r.keys):ch?[ch]:selectedKeys(r,r.keys,3))
const spots=ranges(r,3,sheetKeys,entry.precise??!entry.values),words=spots.map(([a,b])=>r.a.slice(a,b))
for(let [a,b] of spots){s+=(ch&&(!entry.values||entry.updated)?'选项 ':maskedText(r.a.slice(pos,a),words))+'<input class="blank" aria-label="第'+(++k)+'空" placeholder="'+k+'" '+(entry.rated?'readonly':'')+' oninput="storeSheet(this,'+j+')"  value="'+esc(entry.values?.[k-1])+'" data-key="'+esc(r.a.slice(a,b))+'">';pos=b}
return '<section class="item">'+(entry.rated?'<small>已自评 · </small>':'')+'<b>'+esc(r.q)+'</b><div class="text">'+s+(ch&&(!entry.values||entry.updated)?'':maskedText(r.a.slice(pos),words))+'</div>'+B('核对本题','sheetCheck(this)')+'<div hidden><div class="text">'+esc(r.a)+'</div><small>'+esc(r.source)+'</small>'+(entry.rated?row(B('重新作答','resetSheetItem('+j+')')):row(B('再练','sheetRate(this,'+j+',0)')+B('已会','sheetRate(this,'+j+',2)')))+reportBox(r)+'</div></section>'}).join('')+row((order?B('上一页',"order-=6;go('sheet')"):'')+(order+6<rs.length?B('下一页',"order+=6;go('sheet')",'primary'):B('完成阅读',"go('course')",'primary'))))}
function resetSheetItem(j){
 const id=pool()[order+j].id
 if(!confirm('清空这题的试填答案重新作答？已计入的练习记录保留。'))return
 delete sheetState().items[id];go('sheet')
}
function storeSheet(el,j){
 let id=pool()[order+j].id
 sheetState().t=activityStamp();sheetState().items[id]={precise:sheetState().items[id]?.precise??!sheetState().items[id]?.values,keys:[...el.closest('section').querySelectorAll('input')].map(x=>x.dataset.key),updated:sheetState().items[id]?.values?sheetState().items[id].updated:true,values:[...el.closest('section').querySelectorAll('input')].map(x=>x.value)}
 save()
}
function sheetCheck(b){closeDock();b.nextElementSibling.hidden=false;b.parentNode.querySelectorAll('input').forEach(el=>{el.classList.remove('miss','good');el.classList.add(match(el.dataset.key,el.value,strict)?'good':'miss')})}
function sheetRate(b,j,g){if(sheetState().items[pool()[order+j].id]?.rated)return;sheetCheck(b.closest('section').querySelector('button'));if(strict&&g&&b.closest('section').querySelector('.miss'))return say('请核对各空后重新检查');let r=pool()[order+j];session={m:0,ids:[r.id],pos:0,ok:0};level=stat(r).lv||1;checked=true;hint=false;answer=[...b.closest('section').querySelectorAll('input')].map(i=>i.value);sheetState().t=activityStamp();sheetState().items[r.id]={precise:sheetState().items[r.id]?.precise??!sheetState().items[r.id]?.values,keys:[...b.closest('section').querySelectorAll('input')].map(x=>x.dataset.key),updated:sheetState().items[r.id]?.updated,values:answer,rated:true};rememberTerms(r,get(r),[...b.closest('section').querySelectorAll('input')].map(i=>i.dataset.key),answer,strict);grade(g,true);b.closest('section').querySelectorAll('input').forEach(el=>el.readOnly=true);let actions=b.parentNode;actions.textContent=g?'已记录掌握进度':'已加入错题本';actions.insertAdjacentHTML('beforeend',B('重新作答','resetSheetItem('+j+')'))}
function read(){return box(spread(heading(courses[subject].key),B('返回选题',"go('course')"))+pool().map(r=>'<details class="item"><summary>'+esc(r.q)+'</summary><div class="text">'+esc(r.a)+'</div>'+esc(r.source)+B('练这题',"begin([db['"+r.id+"']],0,'single:"+r.id+"')")+'</details>').join(''))}
const subset=(rs,m)=>rs.filter(r=>m===2?r.big:m===5?stat(r).wrong:true)
function mix(a){for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const practiced=r=>!!(stat(r).count||stat(r).stageTries||stat(r).read)
function tally(rs){
 let n=rs.filter(practiced).length
 return bar(n,rs.length)+'已练 '+n+' / '+rs.length+' · 其中仅初读 '+(n-rs.filter(answered).length)+ '　自由练习满级 '+rs.filter(mastered).length
}
function runID(m,kind='course'){
 return [kind,subject,courses[subject].rows.findIndex(r=>r.chapter===chapter),+priority,m].join(':')
}
function slotMap(){
 if(!st.runs){
  st.runs={}
  let v=st.last
  if(v){
   let c=db[v.ids[v.pos]].i
   let id=['course',c,-1,0,v.m].join(':')
   let exact=v.ids.length===subset(courses[c].rows,v.m).length&&v.ids.every(k=>db[k].i===c)
   if(!exact)id='legacy:'+c
   Object.assign(v,{slot:id,c,chapter:'',priority:false,t:activityStamp(),label:exact?'全部章节':'旧版续练'})
   st.runs[id]=v
  }
 }
 return st.runs
}
function ongoing(i){
 return Object.values(slotMap()).filter(v=>v.c===i).sort((a,b)=>b.t-a.t)
}
function continuePanel(){
 return ongoing(subject).map((v,j)=>spread('<div><b>'+titleRun(v)+'</b> · '+esc(v.label)+'<br><small>已完成 '+v.pos+' / '+v.ids.length+(v.draft?' · 有草稿':'')+(v.shuffle?' · 随机':'')+(v.strict?' · 逐字':'')+'</small></div>',row(B('接着练','resume(ongoing(subject)['+j+'])','primary')+(v.stage?'':B('重开','restart('+j+')','flat'))))).join('')
}
function restart(j){
 let v=ongoing(subject)[j]
 if(!confirm('从第一题重新练？本轮位置和草稿会清除，已练、错题和掌握记录保留。'))return
 let prev=slotMap();delete prev[v.slot]
 if(st.last?.slot===v.slot)st.last=Object.values(prev).sort((a,b)=>b.t-a.t)[0]||null
 save();go('course')
}
function begin(rs,m,kind='course'){
 let slot=kind.startsWith("review")?kind:runID(m,kind),existing=slotMap()[slot]
 if(existing)return resume(existing)
 let rows=m===5?rs.slice().sort(reviewOrder):subset(rs,m)
 if(!rows.length)return say('当前范围没有待练题')
 if(shuffle&&m!==5)mix(rows)
 let label=kind==='course'?(chapter||'全部章节')+(priority?' · 重点':''):kind.startsWith('plan')?'今日计划':kind.startsWith('single')?'单题':kind.startsWith('fav')?'收藏':kind.startsWith('review')||kind.startsWith('wrong')?'错题本':'到期复习'
 session={slot,m,c:subject,chapter,priority,shuffle,label,ids:rows.map(r=>r.id),pos:0,strict,ok:0,first:rows.length}
 next()
}
function resume(v){
 slotMap()
 let {draft,...rest}=v||st.last
 session=structuredClone(rest)
 chapter=session.chapter||'';priority=!!session.priority;strict=!!session.strict;shuffle=!!session.shuffle
 next(draft)
}
function persist(){
 if(st.last&&(route==='quiz'||route==='repair')){
  st.last.t=activityStamp();st.last.draft={stagePreview,lockedKeys,preciseBlanks,legacyDraft,answer:[...answer],level,hint,round,checked,options:options.map(o=>o.id)}
  slotMap()[st.last.slot]=st.last;save()
 }
}
page.addEventListener('input',persist)
function next(draft){
 let slots=slotMap()
 if(session.pos>=session.ids.length){
  delete slots[session.slot];st.last=Object.values(slots).sort((a,b)=>b.t-a.t)[0]||null;save();go('done');return
 }
 let r=current();subject=r.i;preciseBlanks=draft?.preciseBlanks??!draft?.lockedKeys;lockedKeys=draft?.lockedKeys||null;legacyDraft=!!draft&&(draft.legacyDraft??!draft.lockedKeys);answer=draft?.answer||[];checked=!!draft?.checked;hint=!!draft?.hint;level=session.stage||draft?.level||stat(r).lv||1;round=draft?.round||0;options=(draft?.options||[]).map(k=>db[k]).filter(Boolean)
 // A pre-update draft with no preview flag already belongs to the answering screen.
 stagePreview=session.stage>1&&!checked&&(!draft||draft.stagePreview===true)
 session.t=activityStamp();st.last=slots[session.slot]=structuredClone(session)
 if(draft)st.last.draft=draft
 save();go('quiz')
}
function current(){return db[session.ids[session.pos]]}

let blanks=[]
const norm=clean
function ranges(r,n,keys=r.keys,precise=false){
let spans=[]
for(let k of keys){let p=precise?termStart(r.a,k):r.a.indexOf(k);if(p<0||!k.trim()||spans.some(([l,u])=>p<u&&p+k.length>l))continue
spans.push([p,p+k.length]);if(spans.length>=n)break}
return spans.sort((a,b)=>a[0]-b[0])}
function parts(r,n){
 let choice=choiceKey(r)
 if(choice&&!legacyDraft){
  blanks=[choice];lockedKeys=[choice]
  if(session.m===4)return B(checked||answer[0]?esc(choice):'点开答案','reveal(this,0)','blank')
  return '选项 '+('<input class="blank '+(checked?match(choice,answer[0],session.strict)?'good':'miss':'')+'" aria-label="选择答案" placeholder="填写字母" oninput="answer[0]=this.value" value="'+esc(answer[0])+'" '+(checked?'readonly':'')+'>')
 }
 if(!lockedKeys)lockedKeys=legacyDraft?(r.oldKeys||r.keys):session.topic!=null?topicTerms(r,session.topic):selectedKeys(r,candidates(r,n),n)
 let spans=ranges(r,n,lockedKeys,preciseBlanks&&!legacyDraft);if(!spans.length)spans=ranges(r,n);const hiddenWords=spans.map(([a,b])=>r.a.slice(a,b));let start=0,s=''
for(let [l,u] of spans){let k=r.a.slice(l,u),j=blanks.push(k)-1;s+=maskedText(r.a.slice(start,l),hiddenWords)
s+=session.m===4?B(checked||answer[j]?esc(k):'点开 '+(j+1),'reveal(this,'+j+')','blank'):('<input aria-label="第'+(j+1)+'空" class="blank '+(checked?(match(k,answer[j],session.strict)?'good':'miss'):'')+'" style="width:'+Math.min(22,Math.max(5,k.length+2))+'em" placeholder="'+(j+1)+'" oninput="answer['+j+']=this.value" value="'+esc(answer[j])+'" '+(checked?'readonly':'')+'>')
start=u}return s+maskedText(r.a.slice(start),hiddenWords)}
function reveal(el,j){answer[j]=blanks[j];persist();el.textContent=blanks[j];el.classList.add('good')}
function check(){
 if(checked||stagePreview||session?.stage===1)return
 checked=true;persist();go('quiz')
 const result=$('#result')
 if(!result)return
 const controls=result.parentNode.querySelectorAll('button[onclick^="grade("]')
 controls.forEach(b=>b.disabled=true)
 setTimeout(()=>controls.forEach(b=>b.disabled=false),360)
 requestAnimationFrame(()=>result.scrollIntoView({block:'start'}))
}
const deckNames=['全部题目','只背大题','我的收藏','有笔记','到期错题']
function deckRows(n){
 return pool().filter(r=>[true,r.big,stat(r).fav,String(stat(r).note||'').trim(),stat(r).wrong&&due(r)][n])
}
function deckSlot(n){return runID(4,'cards'+n)}
function deckList(){
 const groups=deckNames.map((name,n)=>{
  const v=slotMap()[deckSlot(n)],count=deckRows(n).length
  return B('<b>'+name+'</b><small>'+(v?'继续 · 已评 '+v.pos+' / '+v.ids.length:count+' 张')+'</small>','openDeck('+n+')','card',v||count?'':'disabled')
 }).join('')
 return box(spread(heading('口袋卡'),B('返回选题',"go('course')"))+
 '<div class="tint">'+esc(courses[subject].key)+' · '+esc(chapter||'全部章节')+(priority?' · 只练重点':'')+(shuffle?' · 随机':' · 讲义顺序')+'</div>'+
 '<p>先看题干，口述后翻面自评。每张只出一次，计入极速背诵，不影响闯关。想换范围或随机顺序可返回选题。</p>'+
 grid(groups)+'<small>各组独立续练。中途新增的笔记和收藏，下次开新组时加入。</small>')
}
function openDeck(n){
 const slot=deckSlot(n),v=slotMap()[slot]
 if(v)return resume(v)
 const rows=deckRows(n)
 if(!rows.length)return go('decks')
 if(shuffle)mix(rows)
 session={cards:true,slot,m:4,c:subject,chapter,priority,shuffle,strict,label:deckNames[n]+' · '+(chapter||'全部章节')+(priority?' · 重点':''),ids:rows.map(r=>r.id),pos:0,ok:0,first:rows.length,missed:[]}
 next()
}
function flipDeck(){
 checked=!checked;persist();go('quiz')
 if(checked)requestAnimationFrame(()=>$('#cardBack')?.scrollIntoView({block:'nearest'}))
}
function deckCard(r){
 const s=stat(r),n=session.pos+1
 const top=spread(B('卡组',"go('decks')",'flat'),'<b>'+n+' / '+session.ids.length+'</b>',B(icon(3)+(s.fav?'已收藏':'收藏'),'toggleFav(this)'))
 const face='<div class="cardFace">'+spread('<small>'+esc(courses[r.i].key)+' · '+esc(r.chapter)+'</small>',buddy())+'<h2>'+esc(r.q)+'</h2>'+
 (checked?'<div id="cardBack"><hr><b>原文</b><div class="text">'+esc(r.a)+'</div>'+(s.note?'<div class="tint text">我的笔记\n'+esc(s.note)+'</div>':'')+'<small>'+esc(r.source)+'</small></div>':'<p class="sub">先试着把答案完整说一遍。</p>')+'</div>'
 const buttons=checked?B('再遮住','flipDeck()','flat')+B('没记住','grade(0)')+B('模糊','grade(1)')+B('记住了','grade(2)','primary'):B('翻面核对','flipDeck()','primary')
 return '<section class="deckView">'+top+bar(session.pos,session.ids.length)+face+'<div class="deckDock">'+buttons+'</div></section>'
}
function deckFinish(){
 const missed=session.missed||[]
 return box(buddy()+heading('这一叠背完啦')+esc(session.label)+'<p>记住 '+session.ok+' 张 · 还需回顾 '+missed.length+' 张</p>'+
 (missed.length?'<details><summary>展开本轮模糊和没记住的题目</summary>'+missed.map(id=>'<p>'+esc(db[id].q)+'</p>').join('')+'</details>':'')+
 row(B('回到卡组',"go('decks')",'primary')+B('本科错题',"filter='"+session.c+"';reviewTab=0;go('wrong')")))
}
function quiz(){
if(session.cards){blanks=[];return deckCard(current())}
let r=current(),m=session.m,s=stat(r),n=session.pos+1;blanks=[]
let intro=stagePreview||session.stage===1||m===1&&level===1&&!choiceKey(r),long=m===2||m===1&&level===5&&(!choiceKey(r)||session.stage)||session.stage===4
let t=spread(buddy()+B(session.topic!=null?'易混专项':session.gap?'章节查漏':session.sprint?'冲刺清单':session.stage?'关卡':'返回课程',session.topic!=null?"go('topics')":session.gap?"go('gaps')":session.sprint?'enterSprint('+session.c+')':session.stage?"go('path')":"go('course')",'flat')+'<b>'+titleRun(session)+'　'+n+' / '+session.ids.length+'</b>',row(B(quizFocus?'退出专注':'专注',"quizFocus=!quizFocus;go('quiz')")+B(icon(3)+(s.fav?'已收藏':'收藏'),"toggleFav(this)")))+bar(n-1,session.ids.length)+'<p class="sub">'+courses[r.i].key+' · '+esc(r.chapter)+(r.focus?' · 重点':'')+(stagePreview?' · 原文复习':session.stage===1?' · 阅读':session.strict?' · 逐字':' · 自评')+(session.stage?'':' · Lv.'+level)+'</p>'
if(session.sprint)t+='<small class="tint">'+(sprintNames[session.why?.[session.pos]]||'考前冲刺')+'</small>'
let question=esc(r.q)
let body=''
if(m===3){
if(!options.length){
 const unique=new Set([r.a.slice(0,155)]),near=x=>Number(x.chapter===r.chapter)*2+Number(x.big===r.big)+Number(!!choiceKey(x)===!!choiceKey(r))
 let a=mix(courses[r.i].rows.filter(x=>x.q!==r.q)).sort((x,y)=>near(y)-near(x))
 options=[r]
 for(let v of a){let part=v.a.slice(0,155);if(unique.has(part))continue;unique.add(part);options.push(v);if(options.length===3)break}
 mix(options)
}
body='<p>哪一项与本题对应？请留意限定条件。</p>'+options.map((v,j)=>B('选项 '+(j+1)+'　'+esc(v.a.slice(0,155))+(v.a.length>155?'…':'')+(checked?'<br>对应问题 · '+esc(v.q):''),'answer[0]='+j+';check()','card '+(checked?v===r?'good':answer[0]===j?'miss':'':''),'style="width:100%;margin:6px 0" '+(checked?'disabled':''))).join('')
}else if(intro){body=esc(r.a)}
else if(m===2)body=essayEditor(r)
else if(long){body=(session.stage===4?skeleton(r):'')+'<textarea oninput="answer[1]=this.value" placeholder="独立作答，也可以口述">'+esc(answer[1])+'</textarea>'}
else {body=parts(r,m===1?[0,0,1,3,12][level]:m===4?12:4)}
t+='<h2>'+question+'</h2><div class="text">'+body+'</div>'
if(!session.stage&&m===1&&!checked&&!choiceKey(r))t+=row([1,2,3,4,5].map(l=>B(['初读','术语','条件','骨架','独立'][l-1],"level="+l+";lockedKeys=null;legacyDraft=false;answer=[];persist();go('quiz')",level===l?'sel':'')).join(''))+'<p></p>'
if(session.stage===1)t+=B('读完了，下一题','readStage()','primary')
else if(stagePreview)t+=B('开始填空','startStageAnswer()','primary stageStart')
else if(intro)t+=B('读完了，遮住关键词',"level=2;legacyDraft=false;lockedKeys=null;persist();go('quiz')",'primary')
else if(!checked&&m!==3)t+=row(B(m===4?'展开原文':'核对答案','check()','primary')+(m===2||choiceKey(r)||session.stage>=4?'':B('给我提示',"hint=true;persist();go('quiz')")))+(hint&&m!==2?'<p>首字提示　'+(blanks.length?blanks:r.keys).map(k=>esc(k[0])+'…').join('　')+'</p>':'')
if(checked){
let result=m===3?(options[answer[0]]===r?'选中了对应原文':'看看两项分别回答了什么问题'):long?(session.strict?(norm(answer[1])===norm(r.a)?'全文一致':'请对照原句'):reviewEssay(r)):m===4?'回想刚才有几处需要提示':blanks.map((k,i)=>(i+1)+'. '+diffWord(k,answer[i],session.strict)).join('　')
if(m===2)result=(session.strict?result+'<br>':'')+essayReport(r)
const checklist=session.topic!=null||m===1||m===2?'':r.keys.map(k=>'<label><input type=checkbox>'+esc(k)+'</label>').join('')
t+='<div id="result" class="tint">'+result+'</div><details open><summary>'+(m===1?'查看原文':'原文与自评要点')+'</summary><div class="text">'+esc(r.a)+'</div>'+checklist+'</details><p class="sub">'+esc(r.source)+'</p>'+row((m===3&&options[answer[0]]!==r?['记入错题，下一题']:session.strict&&m!==4&&m!==3&&(long?norm(answer[1])!==norm(r.a):blanks.some((k,i)=>norm(k)!==norm(answer[i])))?['逐字有差异，加入错题']:['没记住','有点模糊','记住了','秒答']).map((v,j)=>B(v,'grade('+j+')',j===2?'primary':'')).join(''))}
return box(t+reportBox(r)+'<details class="extra"><summary>笔记与出处</summary>'+esc(r.source)+'<textarea oninput="get(current()).note=this.value;save()">'+esc(s.note)+'</textarea></details>')}
function toggleFav(el){let x=get(current());x.fav=!x.fav;el.innerHTML=icon(3)+(x.fav?'已收藏':'收藏');save()}
function grade(g,sheetMode=false){
if(!checked)return;checked=false
let r=current(),x=get(r),pass=g>=2
if(session.m===3&&options[answer[0]]!==r){pass=false;g=0}
if(!sheetMode&&session.strict&&session.m!==4&&session.m!==3&&pass&&(blanks.length?blanks.some((k,i)=>norm(k)!==norm(answer[i])):norm(answer[1])!==norm(r.a))){pass=false;g=1;say('逐字核对有差异，已标记待练')}
planProgress(r.i);let dayStats=diary();dayStats.n++;if(pass)dayStats.ok++;logOutcome(dayStats,r,pass,hint)
if(!sheetMode&&[0,1,5].includes(session.m)&&blanks.length)rememberTerms(r,x,blanks,answer,session.strict)
let now=Date.now(),first=!x.count&&!x.stageTries,earned=0
if(!pass){if(session.cards)(session.missed??=[]).push(r.id);x.wrong=true;x.errors=(x.errors||0)+1;x.old= session.m===3?options[answer[0]]?.a:(session.m===2?answer.slice(0,2):answer).join(' / ')||'口头回忆';if(!session.stage&&!session.sprint&&!session.cards&&!session.gap&&session.topic==null&&g===0&&session.ids.filter(id=>id===r.id).length<3)session.ids.splice(session.pos+4,0,r.id)}
else session.ok++
if(!session.stage){
x.modes=[...new Set([...(x.modes||[]),sheetMode?6:session.m])];x.count=(x.count||0)+1;x.lv=pass?Math.min(5,level+(hint?0:g===3&&session.m!==1?2:1)):Math.max(1,level-1)
}else x.stageTries=(x.stageTries||0)+1
let delay=[3,10,1440,x.lv===5?4320:1440][g]*60000,deadline=exam(courses[r.i]).getTime()-3600000
x.due=now+(deadline>now?Math.min(delay,deadline-now):delay)
let cleared=recallResult(x,pass,hint,now,deadline)
if(cleared)earned+=5
let day=today();st.days[day]=(st.days[day]||0)+1
earned+=(first?2:0)+(pass&&!hint?3:0)+studyReward(day)
if((session.stage===5&&pass&&!hint||!session.stage&&x.lv===5)&&!x.medal){earned+=10;x.medal=true}
if(session.m===2&&pass&&!hint&&!x.big){earned+=15;x.big=true}
session.reaction=pass&&!hint?'joy':'rest';if(session.stage)markStage(r,pass,earned);st.coins+=earned;session.pos++;if(sheetMode){save();nav()}else next();if(!st.quiet&&!session.cards)say((cleared?'巩固成功，已移出错题本':!pass?'留给下一轮再练':x.wrong?(hint?'用过提示，下次试试独立答':'待巩固，到期后再答一次'):'已记录')+(earned?'　贝壳 +'+earned:''))
}
function done(){if(session.topic!=null)return topicEnd();if(session.gap)return box(buddy()+heading('本组查漏完成')+esc(session.label)+'<p>自评通过 '+session.ok+' / '+session.pos+' 题</p>'+gapMeter(pool())+row(B('继续查漏',"go('gaps')",'primary')+B('回到课程',"go('course')")))
if(session.cards)return deckFinish();if(session.sprint)return sprintEnd();if(session.stage)return stageFinish();
if(session.slot?.startsWith('review')){
 let rs=[...new Set(session.ids)].map(id=>db[id]),left=rs.filter(r=>stat(r).wrong),wait=left.filter(r=>stat(r).recheck).length
 return box(buddy()+heading('这组复习完成啦')+'<p>共 '+rs.length+' 题 · 已移出 '+(rs.length-left.length)+' · 待巩固 '+wait+' · 待纠正 '+(left.length-wait)+'</p>'+row(B('回错题本',"go('wrong')",'primary')+B('今日计划',"go('stats')")))
}return box(buddy()+heading('这一轮结束啦')+'<p>共练习 '+session.pos+' 次，独立或自评通过 '+session.ok+' 次。</p>'+row(B('回到小岛',"go('home')",'primary')+B('错题本',"go('wrong')")+B('继续选题',"go('course')")))}
// Recalling immediately after seeing an answer is only the first step.
function recallResult(x,pass,assisted,now,deadline){
 if(!pass){x.wrong=true;delete x.recheck;return false}
 if(!x.wrong)return false
 if(!assisted&&x.recheck&&now>=x.recheck){
  x.wrong=false;delete x.recheck;return true
 }
 const gap=deadline>now?Math.min(600000,deadline-now):600000
 if(assisted){delete x.recheck;x.due=now+gap}
 else{x.recheck=x.recheck||now+gap;x.due=x.recheck}
 return false
}
let reviewTab=0
function reviewOrder(a,b){
 const x=stat(a),y=stat(b)
 return Number(due(b))-Number(due(a))||Number(!!y.wrong)-Number(!!x.wrong)||
 (y.errors||0)-(x.errors||0)||exam(courses[a.i])-exam(courses[b.i])||(x.due||0)-(y.due||0)
}
function wrongScope(){
 return all.filter(r=>stat(r).wrong&&(!filter||r.i===Number(filter))).sort(reviewOrder)
}
function tabRows(rs){
 return rs.filter(r=>[true,due(r),!!stat(r).recheck,stat(r).errors>=2][reviewTab])
}
function reviewKey(short){
 return 'review'+(short?'Due':reviewTab)+'-'+filter
}
function startReview(short){
 const key=reviewKey(short),saved=slotMap()[key]
 if(saved)return resume(saved)
 const rs=wrongScope(),rows=short?rs.filter(due).slice(0,10):tabRows(rs)
 if(!rows.length)return go('wrong')
 subject=rows[0].i;chapter='';priority=shuffle=strict=false
 begin(rows,5,key)
}
function reviewDesk(){
 const rs=wrongScope(),rows=tabRows(rs),ready=rs.filter(due).length
 const counts=[rs.length,ready,rs.filter(r=>stat(r).recheck).length,rs.filter(r=>stat(r).errors>=2).length]
 const tabs=['全部','已到期','待巩固','反复错'].map((s,i)=>B(s+' '+counts[i],"reviewTab="+i+";go('wrong')",i===reviewTab?'sel':'','aria-pressed="'+(i===reviewTab)+'"')).join('')
 function launch(short){
  const v=slotMap()[reviewKey(short)]
  const name=short?'到期小练':'当前分组'
  return v|| (short?ready:rows.length)?B(v?'继续'+name+' '+v.pos+'/'+v.ids.length:short?'先练到期 '+Math.min(ready,10)+' 题':'练这组 '+rows.length+' 题','startReview('+short+')',short?'primary':''):''
 }
 const picker='<select aria-label="筛选科目" onchange="filter=this.value;go(route)"><option value="">全部科目</option>'+courses.map((c,i)=>'<option value="'+i+'" '+(filter===String(i)?'selected':'')+'>'+esc(c.key)+'</option>').join('')+'</select>'
 const list=rows.map(r=>{
  const x=stat(r),time=new Date(x.due)
  const label=due(r)?'现在可练':time.toLocaleString('zh-CN',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'})+' 回顾'
  return '<details class="item"><summary><small>'+esc(courses[r.i].key)+' · 错 '+x.errors+' 次 · '+(x.recheck?'待巩固':'待纠正')+' · '+label+'</small><br>'+esc(r.q)+'</summary><p>上次失误　'+esc(x.old)+'</p><div class="text">'+esc(r.a)+'</div><p>'+esc(r.source)+'</p><p>'+esc(x.note)+'</p>'+B('单题重练',"begin([db['"+r.id+"']],0,'single:"+r.id+"')")+'</details>'
 }).join('')
 return box(spread(heading('错题本 · '+rs.length),B('易错词自测','openFinder(filter,2)'),picker)+'<div class="tint">独立答对一次，进入待巩固。通常隔 10 分钟再独立答对，才移出错题本。提前练不跳过间隔，用提示后重新计次。</div>'+'<div class="reviewActions">'+launch(true)+launch(false)+B('刷新到期题',"go('wrong')",'flat')+'</div><div class="reviewTabs">'+tabs+'</div>'+(list||'<p>这组暂时没有错题。</p>'))
}

const finder={course:'',tab:0,q:'',page:0}
function practiceWords(r){
 const extra=Object.keys(stat(r).practice||{}).filter(k=>k.startsWith('#')&&k.length>1&&r.a.includes(k.slice(1))).map(k=>k.slice(1))
 return [...new Set([...r.keys,...extra])]
}
function weakWords(r){
 const p=stat(r).practice||{}
 return practiceWords(r).filter(k=>p['#'+k]>0&&termStart(r.a,k)>=0).sort((a,b)=>p['#'+b]-p['#'+a])
}
function openFinder(i='',tab=0){
 Object.assign(finder,{course:String(i),tab,q:'',page:0});go('finder')
}
function finderPanel(){
 const subjects=courses.map((c,i)=>'<option value="'+i+'" '+(finder.course===String(i)?'selected':'')+'>'+esc(c.key)+'</option>').join('')
 return box(spread(heading('随身笔记本'),B('返回课程',"go('list')",'flat'))+
 '<div class="findBar"><select aria-label="笔记科目" onchange="finder.course=this.value;findAgain()"><option value="">全部科目</option>'+subjects+'</select><input type="search" aria-label="搜索题库和笔记" placeholder="搜题目、答案、章节、笔记" value="'+esc(finder.q)+'" oninput="finder.q=this.value;findAgain()"></div><div id="matches">'+findList()+'</div>')
}
function findAgain(tab=finder.tab,p=0){
 finder.tab=tab;finder.page=p;$('#matches').innerHTML=findList()
}
function findList(){
 const words=finder.q.trim().normalize('NFKC').toLowerCase().split(/\s+/)
 const rs=all.filter(r=>(!finder.course||r.i===+finder.course)&&(!finder.q.trim()||words.every(w=>[r.q,r.a,r.chapter,stat(r).note].some(v=>String(v||'').normalize('NFKC').toLowerCase().includes(w)))))
 const groups=[rs,rs.filter(r=>String(stat(r).note||'').trim()),rs.filter(r=>weakWords(r).length),rs.filter(r=>stat(r).fav)]
 const rows=groups[finder.tab],n=rows.length,limit=12,p=Math.min(finder.page,Math.max(0,Math.ceil(n/limit)-1))
 if(finder.tab===2)rows.sort((a,b)=>weakWords(b).length-weakWords(a).length)
 const tabs=['全部','笔记','易错词','收藏'].map((v,i)=>B(v+' '+groups[i].length,'findAgain('+i+')',i===finder.tab?'sel':'','aria-pressed="'+(i===finder.tab)+'"')).join('')
 const cards=rows.slice(p*limit,p*limit+limit).map(r=>{
  const w=weakWords(r).length,id="'"+r.id+"'"
  return '<details class="item pocket" ontoggle="if(this.open&&!this.querySelector(\'textarea\'))fillNote(this,'+id+')"><summary><small>'+esc(courses[r.i].key)+' · '+esc(r.chapter)+(w?' · 易错词 '+w:'')+(String(stat(r).note||'').trim()?' · 有笔记':'')+'</small><br>'+esc(r.q)+'</summary></details>'
 }).join('')
 const jump=d=>"findAgain(finder.tab,"+(p+d)+");window.scrollTo(0,0)"
 return '<div class="reviewTabs">'+tabs+'</div><small>'+(finder.tab===2?'按含易错词的题数统计。正常练习填对后，易错标记会逐步消退。':'展开题目可写笔记，原文默认收起。')+'</small>'+
 (cards||'<p>这里还没有匹配的题目。试试其他分类或关键词。</p>')+
 (n>limit?spread(p?B('上一页',jump(-1)):'','<small>'+(p+1)+' / '+Math.ceil(n/limit)+'</small>',(p+1)*limit<n?B('下一页',jump(1)):''):'')
}
function fillNote(card,id){
 const r=db[id],terms=weakWords(r),arg="'"+id+"'"
 const drills=terms.map((k,j)=>{
  const p=termStart(r.a,k)
  const mask=t=>maskedText(t,[k],'＿＿')
  const context=p<0?'':(p>30?'…':'')+mask(r.a.slice(Math.max(0,p-30),p))+'【　】'+mask(r.a.slice(p+k.length,p+k.length+30))+(r.a.length>p+k.length+30?'…':'')
  return '<div class="tryWord"><p>'+context+'</p><input autocomplete="off" aria-label="易错词第'+(j+1)+'空" placeholder="回忆原词" oninput="this.parentNode.lastElementChild.textContent=\'\'">'+B('核对','testWord(this,'+arg+','+practiceWords(r).indexOf(k)+')')+'<div role="status"></div></div>'
 }).join('')
 card.insertAdjacentHTML('beforeend',(drills?'<div class="tint"><b>易错词自测</b><br><small>仅供回忆，不计分，不保存试填内容。</small>'+drills+'</div>':'')+
 '<details><summary>查看原文与出处</summary><div class="text">'+esc(r.a)+'</div><small>'+esc(r.source)+'</small></details>'+
 '<label>我的笔记<textarea placeholder="写下易混点或自己的口诀" oninput="editNote(this,'+arg+')">'+esc(stat(r).note)+'</textarea></label>'+B('练这题',"begin([db["+arg+"]],0,'single:"+id+"')"))
}
function editNote(field,id){
 const x=get(db[id]),before=!!String(x.note||'').trim()
 x.note=field.value;save()
 if(before!==!!x.note.trim()){
  const root=$('#matches'),old=root.querySelector('.reviewTabs button:nth-child(2)')
  old.textContent='笔记 '+(Number(old.textContent.split(' ').pop())+(before?-1:1))
  const badge=field.closest('.pocket').querySelector('summary small')
  badge.textContent=badge.textContent.replace(/ · 有笔记$/,'')+(before?'':' · 有笔记')
 }
}
function testWord(btn,id,i){
 const k=practiceWords(db[id])[i],v=btn.previousElementSibling.value
 btn.nextElementSibling.textContent=(match(k,v)?'匹配成功 · ':'原文用词 · ')+k
}
function library(){let wrong=route==='wrong',rs=all.filter(r=>stat(r)[wrong?'wrong':'fav']&&(!filter||r.i===Number(filter)))
return box(spread(heading((wrong?'错题本':'我的收藏')+' · '+rs.length),B('随身笔记本','openFinder()'),B('开始复习','reviewLib()','primary'))+'<select aria-label="筛选科目" onchange="filter=this.value;go(route)"><option value="">全部科目</option>'+courses.map((c,i)=>'<option value="'+i+'" '+(filter===String(i)?'selected':'')+'>'+c.key+'</option>').join('')+'</select>'+(rs.map(r=>{let s=stat(r);return '<details class="item"><summary>'+courses[r.i].key+' · '+esc(r.q)+'</summary>'+(wrong?'错过 '+s.errors+' 次，上次作答 '+esc(s.old):'')+'<div class="text">'+esc(r.a)+'</div><p>'+esc(r.source)+'</p><p>'+esc(s.note)+'</p>'+row(B('重练',"begin([db['"+r.id+"']],0,'single:"+r.id+"')")+(!wrong?B('移出收藏',"st.log['"+r.id+"'].fav=false;save();go(route)"):'') )+'</details>'}).join('')||'<p>这里暂时没有题目。</p>'))}
function reviewLib(){begin(all.filter(r=>stat(r)[route==='wrong'?'wrong':'fav']&&(!filter||r.i===Number(filter))),route==='wrong'?5:0,route+filter)}

const colors=['','蜜桃苏打','薄荷汽水','芋泥牛乳'],pets=['仓鼠','三花猫','垂耳兔','小熊','企鹅']
function refund(i){
 if(!st.bag.includes(i)||!confirm('退回「'+colors[i]+'」并收回 '+i*20+' 个贝壳？之后仍可重新兑换。'))return
 st.bag=st.bag.filter(id=>id!==i);st.coins+=i*20;if(st.style===i)st.style=0;save();go('shop');say('已退回 '+i*20+' 个贝壳')
}
function shop(){

return petRoom()+box(heading('贝壳商店')+'<div id="fitting" class="tint" hidden></div>'+'<p>首次练习 +2，独立答对 +3，错题巩固移出 +5，首次掌握 +10，完成每日目标 +30。贝壳只用来换装饰。</p>'+'<p>换肤会改变导航、卡片、按钮、填空和进度条。岛屿原画仍随昼夜变化。</p>'+grid(['随昼夜变化',...colors.slice(1)].map((t,i)=>{
 let owned=!i||st.bag.includes(i)
 return '<div class="sample" data-sample="'+i+'"><b>'+t+'</b><div class="swatch"><i></i><i></i><i></i></div>'+row(B('试穿','fittingRoom('+i+')')+B(st.style===i?'已穿戴':owned?'换上':i*20+' 贝壳兑换','buy('+i+')','primary')+(i&&owned?B('退回 '+i*20+' 贝壳','refund('+i+')','flat'):''))+'</div>'
}).join('')))+medals()}
function buy(i){if(i&&!st.bag.includes(i)){if(st.coins<i*20)return say('贝壳还不够');if(!confirm('花 '+i*20+' 个贝壳兑换「'+colors[i]+'」？可随时退回。'))return;st.coins-=i*20;st.bag.push(i)}st.style=i;save();go('shop')}
function settings(){
return (typeof securityPage==='function'?box(spread(heading('账号与权限'),B('账号安全与管理',"go('security')",'primary'))+'修改密码、找回码、登录设备与岛务管理。'):'')+box(heading('小岛设置')+'<p>日间 06:00–18:00，其他时间为夜景。</p>'+row(['自动','日间','夜景'].map((s,i)=>B(s,'st.theme='+i+';save();go(\'set\')',st.theme===i?'sel':'')).join(''))+'<p></p><label>昵称 <input maxlength=12 value="'+esc(st.name)+'" onchange="st.name=this.value;save()"></label><label>每日目标 <input type=number min=1 max=999 value="'+st.goal+'" onchange="st.goal=Math.max(1,Math.min(999,Math.round(+this.value)));save()"></label><p>陪读岛民</p>'+row(pets.map((p,i)=>B(petArt(i)+p,'st.pet='+i+';save();go(\'set\')',st.pet===i?'sel':'')).join(''))+'<p></p><label>字号 <input type=range min=15 max=26 value="'+(st.size||19)+'" oninput="st.size=+this.value;theme();save()"></label><label>行距 <input type=range min=1.5 max=2.6 step=.1 value="'+(st.line||2)+'" oninput="st.line=+this.value;theme();save()"></label><div class="text">阅读预览　从证明的终点倒推起点。</div><label><input type=checkbox '+(st.quiet?'checked':'')+' onchange="st.quiet=this.checked;save()">关闭鼓励语</label><label><input type=checkbox '+(st.still?'checked':'')+' onchange="st.still=this.checked;theme();save()">关闭动效</label>')+box(heading('学习记录')+'<p>自动同步到当前账号。点击顶部同步状态可检查云端进度。导入会替换本账号的进度。</p>'+row(B('导出记录','backup()','primary')+B('导入记录', "document.getElementById('importer').click()")+'<input hidden id=importer type=file accept=".json" onchange="restore(this.files[0])">')+'<p></p>累计练习 '+Object.values(st.days).reduce((a,b)=>a+b,0)+' 次，学习 '+Object.keys(st.days).length+' 天。')+box(heading('关于题库')+'依据五科课程整理稿制作。易混辨析采用同章或同科原文配对。练习以自评为准，内容未独立核对现行法条。')}
function backup(record=st,label='背背岛记录'){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(record)],{type:'application/json'}));a.download=label+'-'+today()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1500)}
async function restore(file){if(!file)return;try{
let x=JSON.parse(await file.text());if(['line','size','theme','style','pet'].some(k=>x[k]!=null&&!Number.isFinite(x[k]))||x.last&&(!Number.isInteger(x.last.ok)||!Array.isArray(x.last.ids)||x.last.m<0||x.last.m>5||x.last.draft&&(!Number.isInteger(x.last.draft.level)||!Array.isArray(x.last.draft.answer)))||x.version!==1||!x.log||!x.days||!Array.isArray(x.bag)||!Number.isInteger(x.goal)||!Number.isInteger(x.coins)||Object.values(x.days).some(v=>!Number.isInteger(v))||Object.entries(x.log).some(([k,s])=>!Object.hasOwn(db,k)||!s||typeof s!=='object'||['lv','errors','count'].some(f=>s[f]!=null&&!Number.isInteger(s[f])))||x.last&&(!Number.isInteger(x.last.pos)||!Number.isInteger(x.last.m)||!x.last.ids[x.last.pos]||!x.last.ids.every(k=>Object.hasOwn(db,k))))throw Error()
if(!validPaths(x))throw Error()
if(x.paperHistory&&Object.values(x.paperHistory).some(a=>!Array.isArray(a)||a.some(h=>!h||!Number.isInteger(h.ok)||!Number.isInteger(h.total))))throw Error()
if(x.papers&&Object.entries(x.papers).some(([i,p])=>!courses[i]||!Array.isArray(p.cards)||p.cards.length>20||!Number.isInteger(p.pos)||!p.cards[p.pos]||p.cards.some(c=>!Object.hasOwn(db,c.id)||db[c.id].i!==Number(i)||!Number.isInteger(c.k)||!db[c.id].keys[c.k]||typeof c.value!=='string')))throw Error()
if(x.sheets&&Object.values(x.sheets).some(s=>!Number.isInteger(s.order)||!s.items))throw Error()
if(x.runs&&Object.entries(x.runs).some(([k,v])=>k!==v.slot||!Number.isInteger(v.pos)||!Number.isInteger(v.ok)||!Number.isInteger(v.c)||!courses[v.c]||!Number.isInteger(v.m)||!modes[v.m]||!Array.isArray(v.ids)||!v.ids[v.pos]||!v.ids.every(i=>Object.hasOwn(db,i))||v.draft&&(!Number.isInteger(v.draft.level)||!Array.isArray(v.draft.answer))))throw Error()
if(confirm('导入会替换当前学习进度。确认已备份并继续？')){st=x;save();go('home')}}catch{say('记录格式不匹配，未导入')}}
let fitting=null
const hats=['不戴配饰','樱花发夹','星星王冠'],needs=[0,5,20]
const lifetime=()=>Object.values(st.days).reduce((n,v)=>n+v,0)
function petArt(i=st.pet,mood='',hat=st.hat||0){
 if(!Number.isInteger(i)||!pets[i])i=1
 const ink='#462739',cream='#fff4dc',pink='#ff93a4',gold='#ffbf43'
 const fur=['#efad60',cream,'#fff7f5','#bd7651','#424978'][i]
 let art=''
 const rect=(x,y,w,h,c=ink)=>art+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'"/>'
 function tile(x,y,w,h,c){
  rect(x+1,y,w-2,h);rect(x,y+1,w,h-2)
  rect(x+1,y+1,w-2,h-2,c)
 }
 for(let x of [3,15]){
  if(i===0||i===3){tile(x,5,6,6,fur);rect(x+2,7,2,2,pink)}
  if(i===1){
   let a=x===3?4:18,d=x===3?1:-1
   for(let j=0;j<6;j++){rect(d===1?a:a-j,4+j,j+2,1);if(j>1)rect(d===1?a+1:a-j+1,4+j,j,1,pink)}
  }
 }
 tile(4,8,16,12,fur);rect(7,7,10,2);rect(7,8,10,2,fur)
 if(i===2)for(let x of [1,18]){tile(x,7,5,10,fur);rect(x+2,10,1,5,pink)}
 if(i===1){rect(5,9,4,3,gold);rect(7,8,3,2,gold);rect(15,9,4,3,ink);rect(14,8,3,2,ink)}
 if(i===4){rect(6,12,12,6,cream);for(let x of [7,13])rect(x,11,4,3,cream)}
 if(i===0||i===3){rect(8,15,8,4,cream);rect(9,14,6,2,cream)}
 for(let x of [7,15]){
  if(mood==='joy'){rect(x,13,2,1);rect(x-1,14,1,1);rect(x+2,14,1,1)}
  else if(mood==='rest')rect(x,14,2,1)
  else{rect(x,12,2,3);rect(x,12,1,1,'white')}
 }
 for(let x of [6,16])rect(x,15,2,1,pink)
 if(i===4){rect(10,15,4,1,gold);rect(11,16,2,1,'#f68c36')}
 else{rect(11,15,2,1);rect(10,16,1,1);rect(13,16,1,1)}
 if(hat===1){tile(14,5,7,5,pink);tile(15,4,5,7,pink);rect(15,6,5,3,pink);rect(17,7,1,1,gold)}
 if(hat===2){rect(7,4,10,4);for(let x of [7,11,15])rect(x,2,2,3);rect(8,5,8,2,gold);for(let x of [8,11,14])rect(x,3,2,3,gold);rect(11,5,2,1,pink)}
 return '<svg class="pixelPal" viewBox="0 0 24 22" aria-hidden="true">'+art+'</svg>'
}
function buddy(){
 const mood=checked?'rest':session?.reaction||''
 return B(petArt(st.pet,mood),'petTalk()','extra pal '+(mood==='joy'?'happy':''),'aria-label="'+(pets[st.pet]||'陪读伙伴')+'，点一下互动"')
}
function petTalk(){
 const phrases=['把这一题藏进腮帮子里。','翻页吧，我帮你压住书角。','耳朵竖好啦，背给我听听。','先伸个懒腰，再背下一条。','冰面有点滑，慢慢走也算前进。']
 say(pets[st.pet]+' · '+phrases[st.pet])
}
function equipPal(i,h){
 if(!pets[i]||!hats[h]||lifetime()<needs[h])return
 st.pet=i;st.hat=h;save();refreshStall()
}
function refreshStall(){
 let y=window.scrollY;go('shop');window.scrollTo(0,y)
}
function fittingRoom(i){
 fitting=i;theme()
 const banner=$('#fitting')
 banner.hidden=i===null
 banner.innerHTML=i===null?'':spread('<b>试穿中 · '+(colors[i]||'随昼夜变化')+'（未扣贝壳）</b>',B('结束试穿','fittingRoom(null)'))
 if(i!==null)banner.scrollIntoView({block:'center'})
}
function petRoom(){
 const n=lifetime(),hat=st.hat||0
 return box(spread(heading('陪读小屋'),'<b>'+icon(4)+st.coins+' 贝壳</b>')+
 '<div class="palRow">'+pets.map((t,i)=>B(petArt(i,i===st.pet?'joy':'',hat)+'<br>'+t,'equipPal('+i+','+hat+')',i===st.pet?'sel':'','aria-pressed="'+(i===st.pet)+'"')).join('')+'</div>'+
 '<p>'+pets[st.pet]+'陪你读书 · 全岛累计练习 '+n+' 次</p>'+row(hats.map((t,h)=>B(t+(n<needs[h]?' · 还差 '+(needs[h]-n)+' 次':''),'equipPal('+st.pet+','+h+')',h===hat?'sel':'',n<needs[h]?'disabled':'')).join(''))+
 '<small>配饰随练习解锁，所有伙伴都能戴。答题时点头像可以互动。</small>')
}
function medals(){
 const best=Math.max(0,...Object.values(st.days))
 const badges=[['初次登岛',Object.keys(st.days).length,1],['樱花发夹',lifetime(),5],['星星王冠',lifetime(),20],['今日面包 · 单日练习',best,50],['回忆收藏家 · 自由满级',all.filter(mastered).length,100],['错题清扫员 · 已移出',all.filter(r=>stat(r).errors&&!stat(r).wrong).length,20],...courses.map(c=>[c.key+'毕业 · 自由满级',c.rows.filter(mastered).length,c.rows.length])]
 return box(heading('成就册')+grid(badges.map(([t,n,total])=>'<div class="tint">'+icon(3)+t+bar(n,total)+'<small>'+(n>=total?'已达成':'还差 '+(total-n))+' · '+n+' / '+total+'</small></div>').join('')))
}
// Floating blank controls track the visual viewport, including keyboard resize.
let editingBlank=null,blankDock=null,alignFrame=0,composing=false
function editableBlanks(){
 return [...page.querySelectorAll('input.blank:not([readonly]):not([disabled])')].filter(el=>el.getClientRects().length)
}
function closeDock(){
 editingBlank=null;composing=false
 if(blankDock)blankDock.hidden=true
 document.body.classList.remove('editingBlank')
}
function alignDock(){
 cancelAnimationFrame(alignFrame)
 alignFrame=requestAnimationFrame(()=>{
  if(!editingBlank?.isConnected)return closeDock()
  const v=window.visualViewport,top=v?.offsetTop||0,bottom=top+(v?.height||innerHeight)
  blankDock.style.bottom=Math.max(0,innerHeight-bottom)+'px'
  const rect=editingBlank.getBoundingClientRect(),max=bottom-blankDock.offsetHeight-14
  if(rect.top<top+18||rect.bottom>max)window.scrollBy(0,rect.top-(top+max-rect.height)/2)
 })
}
function moveBlank(dir){
 if(composing||!editingBlank)return
 const fields=editableBlanks(),idx=fields.indexOf(editingBlank)
 if(idx<0)return closeDock()
 let next=fields[idx+dir]
 if(!dir)next=[...fields.slice(idx+1),...fields.slice(0,idx+1)].find(f=>!f.value.trim())
 if(next){next.focus({preventScroll:true});alignDock()}
 else if(!dir)say('本页每一空都填过了')
 else{editingBlank.blur();closeDock()}
}
function initBlankNav(){
 blankDock=document.createElement('div');blankDock.id='blankDock';blankDock.hidden=true
 blankDock.setAttribute('role','group');blankDock.setAttribute('aria-label','填空导航')
 blankDock.innerHTML='<small aria-live="polite"></small>'+B('上一空','moveBlank(-1)')+B('找漏空','moveBlank(0)')+B('下一空','moveBlank(1)','primary')
 document.body.append(blankDock)
 blankDock.addEventListener('pointerdown',e=>{if(e.target.closest('button'))e.preventDefault()})
 page.addEventListener('focusin',e=>{
  if(!e.target.matches('input.blank:not([readonly])'))return
  editingBlank=e.target
  const fields=editableBlanks(),i=fields.indexOf(editingBlank),end=i===fields.length-1
  if(i<0)return closeDock()
  editingBlank.setAttribute('enterkeyhint',end?'done':'next')
  blankDock.querySelector('small').textContent=(i+1)+' / '+fields.length
  blankDock.querySelector('button').disabled=!i
  blankDock.lastElementChild.textContent=end?'收键盘':'下一空'
  blankDock.hidden=false;document.body.classList.add('editingBlank');alignDock()
 })
 document.addEventListener('focusout',()=>requestAnimationFrame(()=>{
  if(document.activeElement!==editingBlank&&!blankDock.contains(document.activeElement))closeDock()
 }))
 page.addEventListener('compositionstart',()=>composing=true)
 page.addEventListener('compositionend',()=>composing=false)
 page.addEventListener('keydown',e=>{
  if(e.key!=='Enter'||e.isComposing||composing||e.keyCode===229||e.target!==editingBlank)return
  e.preventDefault()
  if(!e.repeat)moveBlank(e.shiftKey?-1:1)
 })
 window.visualViewport?.addEventListener('resize',()=>{if(editingBlank)alignDock()})
 window.addEventListener('resize',()=>{if(editingBlank)alignDock()})
}
initBlankNav()
go('home');setInterval(()=>{theme();if(route==='home')page.innerHTML=home()},60000)