// Original sprites on an integer grid. Shared palette for the room, outfits and album.
const cocoa='#542e40',paperGold='#fff3cc',rose21='#ff839d',mint21='#70cfaa',honey21='#ffbd49',plum21='#8166b2'
function px(x,y,w,h,c=cocoa){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'"/>'}
function rim(x,y,w,h,c){
 return px(x+1,y,w-2,h)+px(x,y+1,w,h-2)+px(x+1,y+1,w-2,h-2,c)
}
function cluster21(x,y,art,cls=''){return '<g transform="translate('+x+' '+y+')"><g class="'+cls+'">'+art+'</g></g>'}
function sprite(w,h,art,cls=''){
 return '<svg class="sprite21 '+cls+'" viewBox="0 0 '+w+' '+h+'" aria-hidden="true">'+art+'</svg>'
}
const seq21=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
function glint(x,y,c=paperGold){return px(x,y-2,1,5,c)+px(x-2,y,5,1,c)}
function blossom(x,y,c=rose21){return rim(x-2,y-3,5,7,c)+rim(x-3,y-2,7,5,c)+px(x-1,y-2,3,5,c)+px(x-1,y-1,2,2,honey21)}
function miniature(id){
 const p=px,b=rim,g=paperGold,r=rose21,y=honey21,m=mint21,v=plum21,t='#c57951',w='#ffd598',s='#d54d6a'
 switch(id){
 case 'desk':return b(3,5,4,13,t)+b(33,5,4,13,t)+b(4,5,32,6,'#e99059')+b(24,6,10,5,w)+p(28,8,3,1)+b(0,1,40,6,'#f6ad66')+p(2,2,36,1,w)+p(1,5,38,1,t)+p(5,4,8,1,t)
 case 'chair':return b(3,12,4,11,t)+b(14,12,4,11,t)+b(2,0,16,14,w)+b(4,2,12,8,'#ffa09a')+p(5,3,10,1,g)+b(0,11,21,5,'#df8859')+p(2,12,17,1,w)
 case 'book':return b(0,1,15,6,v)+b(1,0,7,6,g)+b(7,0,7,6,g)+p(3,2,3,1,t)+p(9,2,3,1,t)+p(10,4,2,3,r)
 case 'lamp':return b(4,13,10,4,r)+b(7,6,4,9,y)+b(3,3,12,8,s)+b(1,6,16,6,r)+p(4,4,10,6,r)+p(6,1,6,3,m)+p(8,0,2,3,'#44905d')+p(4,10,10,1,g)+[5,8,11].map((x,i)=>p(x,i===1?6:8,1,1,g)).join('')+p(5,5,2,1,g)
 case 'bear':return b(0,1,6,6,t)+b(12,1,6,6,t)+b(1,4,16,11,'#e99a5c')+p(5,7,2,2)+p(11,7,2,2)+p(7,9,4,4,g)+p(8,9,2,2)+p(3,10,2,1,r)+p(13,10,2,1,r)
 case 'tree':return b(10,9,4,14,t)+b(5,20,14,8,'#de7665')+b(4,18,16,5,w)+p(8,23,2,4,r)+b(2,7,20,9,'#629964')+b(5,1,13,12,'#ee6089')+[ [5,9],[17,10],[11,5],[11,12],[18,6] ].map(([x,z],i)=>blossom(x,z,i%2?'#ffc0c9':r)).join('')+p(7,14,3,1,g)
 case 'rug':return b(4,1,36,14,'#df6883')+b(0,4,44,9,r)+p(5,3,34,10,r)+p(6,4,32,8,'#ffe2be')+p(17,8,10,3,r)+p(19,7,6,2,r)+seq21(4,i=>p(15+i*4,i===0||i===3?6:5,2,2,r))+p(1,8,3,1,g)+p(40,8,3,1,g)
 case 'shelf':return b(1,1,27,35,w)+b(0,0,29,5,g)+seq21(3,j=>p(4,5+10*j,21,9,'#a95948')+p(3,14+10*j,23,1,g)+seq21(5,i=>{let h=6+(i+j)%3;return b(5+i*4,14+j*10-h,4,h,[m,r,y,v,g][(j+i)%5])+p(6+i*4,12+j*10,2,1,g)}))
 case 'stars':return b(0,0,36,26,g)+b(2,2,32,21,'#464279')+p(3,13,30,9,'#785fb0')+p(7,6,6,6,y)+p(9,5,5,5,'#464279')+glint(23,8)+glint(29,15,y)+glint(11,17)+p(17,2,2,21,g)+p(2,12,32,2,g)+p(0,23,36,2,w)
 case 'tea':return cluster21(3,0,p(0,1,1,3,g)+p(1,0,1,2,g)+p(4,2,1,3,g),'steam21')+b(8,6,5,5,y)+b(1,5,9,8,g)+p(2,6,7,2,t)+p(4,9,3,2,r)+p(0,12,12,1)
 case 'glasses':return b(0,0,7,6,'#b5ecf1')+b(9,0,7,6,'#b5ecf1')+p(7,2,2,1)+p(1,1,2,1,'white')+p(10,1,2,1,'white')
 case 'scarf':return b(10,3,5,6,r)+b(0,0,16,5,s)+p(2,1,12,2,r)+p(11,6,3,1,g)+p(4,1,2,3,g)
 case 'bow':return b(0,0,6,8,r)+b(8,0,6,8,r)+b(5,2,4,4,y)+p(2,1,2,2,g)+p(10,1,2,2,g)
 case 'cap':return b(1,3,15,6,v)+b(4,1,9,5,v)+p(5,3,6,4,v)+b(0,7,17,4,g)+glint(9,5,y)+b(14,3,5,5,g)
 case 'pack':return b(3,0,6,5,w)+b(0,3,12,12,t)+b(2,8,8,6,y)+p(4,9,4,1,g)+p(2,5,8,1,r)
 case 'gown':return b(0,1,16,9,'#353561')+p(2,2,12,2,v)+p(5,4,6,2,y)+p(7,6,2,3,y)
 case 'grad':return p(1,3,18,3)+p(4,2,12,5)+p(7,1,6,8)+p(5,5,10,5)+p(5,7,10,1,y)+p(17,5,1,5,y)+p(16,9,3,2,y)
 case 'flag':return p(0,0,2,15)+b(1,0,11,8,s)+glint(6,4,g)
 case 'eraser':return b(0,0,11,7,g)+p(1,1,5,5,'#78caea')+p(6,1,1,5)+p(2,2,3,1,g)
 case 'bench':return b(2,1,20,8,t)+p(3,2,18,2,w)+p(3,6,18,1,w)+b(0,8,24,4,'#fbae56')+p(3,12,3,3)+p(18,12,3,3)
 case 'boat':return p(9,1,1,13)+seq21(5,i=>p(8-2*i,3+2*i,1+2*i,2,g))+p(10,1,5,2,r)+b(0,13,20,4,t)+p(3,17,14,1)+p(3,14,13,1,w)
 case 'star':return b(4,0,7,14,y)+b(0,4,15,6,y)+p(5,2,5,10,y)+glint(7,6,g)
 case 'heart':return b(0,0,7,7,s)+b(7,0,7,7,s)+p(2,3,10,5,r)+p(4,8,6,2,r)+p(6,10,2,2,r)+p(2,1,3,2,g)
 }
 return ''
}
function roomWall(){
 const n=document.body.classList.contains('night'),p=px,b=rim
 let art=p(0,0,160,100,n?'#ac91c8':'#ffe4bb')+
 seq21(20,i=>p(i*8,0,3,54,n?'#b59cd2':'#ffedce'))+
 seq21(10,i=>seq21(3,j=>glint(5+16*i,10+16*j,n?'#e2bce0':'#ffceaa')))+
 p(0,47,160,16,n?'#855276':'#cf7958')+seq21(20,i=>p(8*i+1,48,6,14,n?'#aa6984':'#e99c73'))+
 p(0,46,160,2)+p(0,48,160,2,'#ffe1a3')+p(0,59,160,2)+p(0,61,160,2,'#bb6949')+
 seq21(5,j=>p(0,63+8*j,160,8,n?'#774e67':'#ba674c')+p(0,64+8*j,160,7,n?'#a76d7d':'#f6b578')+p(0,64+8*j,160,1,n?'#c28391':'#ffd794')+seq21(5,k=>p(k*39+(j%2)*18,64+j*8,1,7,n?'#774e67':'#bc684c')+p(k*39+7+(j%2)*18,67+j*8,9,1,n?'#95566f':'#df915e')))+
 b(51,8,54,34,'#bf6e50')+b(53,10,50,30,paperGold)+p(55,12,46,26,n?'#494185':'#87daf3')+p(55,27,46,10,n?'#907bc8':'#b7f4f2')
 if(n)art+=p(83,16,7,7,honey21)+p(85,15,6,6,'#494185')+glint(66,19)+glint(93,25)+glint(74,26)
 else art+=p(62,16,7,7,'#ffe67f')+p(80,21,16,3,'#fffbeb')+p(85,19,6,3,'#fffbeb')+p(59,27,14,2,'#fffbeb')
 art+=seq21(9,i=>p(55+5*i,29+(i*7)%6,6,9-(i*7)%6,n?'#515082':'#72ba7b'))+p(77,11,2,28,paperGold)+p(54,24,48,2,paperGold)+b(47,39,62,5,'#ffc983')+
 b(44,6,68,4,'#a45652')+seq21(2,i=>cluster21(i?96:46,9,b(0,0,13,18,rose21)+b(2,12,9,20,rose21)+p(4,3,2,26,'#ffb3be')+b(1,16,11,4,honey21)))+
 seq21(7,i=>cluster21(4+i*6,5+[0,2,4,5,4,2,0][i],p(0,0,7,1)+p(2,1,3,4,[mint21,rose21,honey21][i%3])+p(3,5,1,1,cocoa)))+
 b(119,12,15,15,'#b96258')+b(121,14,11,11,paperGold)+p(126,16,1,5)+p(126,20,4,1)+p(126,20,1,1,rose21)+p(0,0,160,3,'#995452')+p(0,3,160,1,'#ffc37d')
 return sprite(160,100,art,'wall21')
}

// id, label, price, sprite size, suggested position or outfit slot
const inventory21=[
 ['rug','猫爪地毯',80,44,16,57,81],['stars','星空窗户',150,36,26,5,17],
 ['shelf','奶油书架',120,29,36,123,33],['chair','蜜糖木椅',0,21,23,81,56],
 ['desk','榉木书桌',0,40,18,57,65],['book','摊开的书',0,15,7,69,61],
 ['lamp','草莓台灯',30,18,17,52,50],['bear','小熊靠垫',40,18,15,23,66],
 ['tree','樱花盆栽',50,24,28,3,44],['tea','热咖啡',60,13,13,85,54],
 ['glasses','圆框眼镜',20,16,6,'face'],['scarf','莓果围巾',30,16,9,'neck'],
 ['bow','蜜桃蝴蝶结',25,14,8,'head'],['cap','星星睡帽',35,19,11,'head'],
 ['pack','焦糖书包',45,12,15,'back'],['gown','毕业学士服',60,16,10,'body']
].map(([id,name,cost,w,h,x,y])=>({id,name,cost,w,h,x,y,slot:typeof x==='string'?x:''}))
const item21=id=>inventory21.find(t=>t.id===id)
let roomTab='room',selected21='',preview21='',drag21=null
function gameData(){
 if(!st.isle||typeof st.isle!=='object'||Array.isArray(st.isle))st.isle={}
 const d=st.isle
 for(const k of ['owned','pos','hidden','wear','names','stamps','levels'])if(!d[k]||typeof d[k]!=='object'||Array.isArray(d[k]))d[k]={}
 return d
}
function owns21(t){return !t.cost||gameData().owned[t.id]===true}
function palName(i=st.pet){const s=gameData().names[i];return typeof s==='string'&&s.trim()?s.slice(0,12):pets[i]}
function suit21(i=st.pet){
 const wear=gameData().wear
 if(!wear[i]||typeof wear[i]!=='object'||Array.isArray(wear[i]))wear[i]={}
 return wear[i]
}
function worn21(slot,i){
 const test=item21(preview21)
 if(route==='room'&&test?.slot===slot&&i===st.pet)return test.id
 const t=item21(suit21(i)[slot])
 return t&&t.slot===slot&&owns21(t)?t.id:''
}
function roomGo(tab='room'){
 roomTab=tab;preview21=selected21='';drag21=null;go('room')
}
function rerender21(){
 const y=scrollY;go('room');scrollTo(0,y)
}
function rename21(){
 let name=$('#name21').value.trim().slice(0,12)
 gameData().names[st.pet]=name;save();rerender21();say('以后叫我'+palName()+'吧！')
}
function pick21(id){
 const t=item21(id)
 if(!t)return
 selected21=id;preview21=owns21(t)?'':id
 if(t.slot&&owns21(t)){
  let suit=suit21()
  if(suit[t.slot]===id)delete suit[t.slot];else suit[t.slot]=id
  save()
 }else if(!t.slot&&owns21(t)&&gameData().hidden[id]){delete gameData().hidden[id];save()}
 rerender21()
 if(preview21||!t.slot)$('#studio21')?.scrollIntoView({block:'start'})
}
function pay21(id,back=false){
 const t=item21(id),d=gameData()
 if(!t?.cost||owns21(t)!==back||(!back&&preview21!==id))return
 if(!back&&st.coins<t.cost)return say('还差 '+(t.cost-st.coins)+' 枚贝壳')
 if(!confirm((back?'退回「'+t.name+'」，收回 '+t.cost:'兑换「'+t.name+'」，花费 '+t.cost)+' 枚贝壳？'))return
 if(back){
  delete d.owned[id];delete d.pos[id];delete d.hidden[id];if(d.front===id)d.front=''
  for(let i=0;i<pets.length;i++)if(suit21(i)[t.slot]===id)delete suit21(i)[t.slot]
  st.coins+=t.cost;selected21=''
 }else{
  d.owned[id]=true;st.coins-=t.cost
  if(t.slot)suit21()[t.slot]=id
 }
 preview21='';award21();save();rerender21();say(back?'贝壳已退回':t.slot?'换好啦！':'已经摆进自习室啦！')
}
function place21(t,x,y){return [Math.max(0,Math.min(160-t.w,Math.round(x))),Math.max(0,Math.min(100-t.h,Math.round(y)))]}
function position21(t){
 const a=gameData().pos[t.id]
 return Array.isArray(a)&&a.length===2&&a.every(Number.isFinite)?place21(t,...a):[t.x,t.y]
}
function move21(e,kind){
 const area=e.currentTarget,d=gameData()
 if(preview21||roomTab!=='room'||e.target.closest('.local21'))return
 const bounds=area.getBoundingClientRect(),x=(e.clientX-bounds.left)*160/bounds.width,y=(e.clientY-bounds.top)*100/bounds.height
 if(kind==='start'){
  if(!e.isPrimary||e.button!==0)return
  const id=e.target.closest('[data-prop]')?.dataset.prop,t=item21(id||selected21)
  if(!t||t.slot||!owns21(t)||d.hidden[t.id])return
  let [u,v]=position21(t)
  drag21={t,ptr:e.pointerId,dx:id?x-u:t.w/2,dy:id?y-v:t.h/2,current:[u,v],start:[x,y],tap:!id}
  area.setPointerCapture(e.pointerId)
 }
 const a=drag21
 if(!a||a.ptr!==e.pointerId)return
 if(kind==='cancel'){drag21=null;rerender21();return}
 const node=area.querySelector('[data-prop="'+a.t.id+'"]')
 if(a.tap||Math.hypot(x-a.start[0],y-a.start[1])>1){
  a.current=place21(a.t,x-a.dx,y-a.dy)
  node.style.left=a.current[0]/1.6+'%';node.style.top=a.current[1]+'%'
 }
 if(kind==='end'){
  d.pos[a.t.id]=a.current;selected21=a.t.id;drag21=null;save();rerender21()
 }
}
function arrange21(action){
 const t=item21(selected21),d=gameData()
 if(action==='reset'){
  if(!confirm('全部家具回到推荐位置，保留已购家具？'))return
  d.pos={};d.hidden={};selected21=''
 }else if(action==='clear'){selected21=preview21=''}
 else if(t&&!t.slot&&owns21(t)){
  if(action==='hide'){d.hidden[t.id]=true;selected21=''}
  else if(action==='front')d.front=t.id
  else if(action==='home'){delete d.pos[t.id];if(d.front===t.id)d.front=''}
  else{
   let [x,y]=position21(t)
   d.pos[t.id]=place21(t,x+({left:-2,right:2}[action]||0),y+({up:-2,down:2}[action]||0))
  }
 }
 if(action==='reset')d.front=''
 if(action!=='clear')save()
 rerender21()
}
function studio21(){
 const d=gameData(),wear=roomTab==='wear'
 const props=inventory21.filter(t=>!t.slot&&(preview21===t.id||owns21(t)&&!d.hidden[t.id])).map(t=>{
  const [x,y]=position21(t),active=selected21===t.id&&!wear
  return '<span data-prop="'+t.id+'" class="prop21 '+(active?'chosen21':'')+'" style="top:'+y+'%;left:'+x/1.6+'%;width:'+t.w/1.6+'%;z-index:'+(d.front===t.id||active?4:1)+'">'+sprite(t.w,t.h,miniature(t.id))+'</span>'
 }).join('')
 return '<div class="studio21 '+(wear?'dress21':'')+'" id="studio21" onpointerdown="move21(event,\'start\')" onpointermove="move21(event,\'move\')" onpointerup="move21(event,\'end\')" onpointercancel="move21(event,\'cancel\')">'+roomWall()+props+B(actor21(st.pet,wear?'':'walk'),'greet21(this)','local21'+(selected21&&!wear?' moving21':''),'aria-label="和'+esc(palName())+'打招呼"')+'</div>'
}
const tabs21={room:'自习室',wear:'衣帽间',garden:'小岛成长',album:'贴纸册'}
function roomPage(){
 const t=item21(selected21),d=gameData(),wear=roomTab==='wear'
 const top=box(spread(heading(escTitle21()),B(icon(4)+st.coins,"go('shop')",'flat','aria-label="去贝壳商店"'))+'<div class="tabs21">'+Object.entries(tabs21).map(([k,v])=>B(v,"roomGo('"+k+"')",roomTab===k?'sel':'','aria-pressed="'+(roomTab===k)+'"')).join('')+'</div>')
 if(roomTab==='album')return top+album21()
 if(roomTab==='garden')return top+growth21()
 const buttons=(a,b)=>B(a,"arrange21('"+b+"')",'flat')
 const control=preview21?spread('<b>预览 · '+t.name+'（未扣款）</b>',row(B(st.coins<t.cost?'还差 '+(t.cost-st.coins)+' 贝壳':t.cost+' 贝壳兑换',"pay21('"+t.id+"')",'primary',st.coins<t.cost?'disabled':'')+buttons('取消','clear'))):
 t?'<p><b>'+t.name+'</b>　'+(wear?(suit21()[t.slot]===t.id?'已穿戴':'已取下'):'拖动家具，或点空白处摆放。')+'</p>'+row((wear?'':buttons('左','left')+buttons('右','right')+buttons('上','up')+buttons('下','down')+buttons('置顶','front')+buttons('归位','home')+buttons('收起','hide'))+(t.cost?B('退回 '+t.cost+' 贝壳',"pay21('"+t.id+"',true)"):'')+buttons('完成','clear')):
 wear?'<p>每位伙伴都有自己的名字和搭配。衣服共享，再点已穿戴的衣服可脱下。</p>':'<p>拖动家具布置房间，或先点下方家具，再点屋内空位。摆放自动保存。</p>'
 return top+box(studio21()+'<div class="tools21">'+control+'</div>'+
 (wear?'<div class="palRow">'+pets.map((p,i)=>B(petArt(i,'',0)+'<br>'+p,'st.pet='+i+';save();roomGo(\'wear\')',st.pet===i?'sel':'')).join('')+'</div><p></p>'+row('<input id="name21" aria-label="伙伴名字" maxlength="12" placeholder="'+pets[st.pet]+'" value="'+esc(d.names[st.pet]||'')+'">'+B('取名字','rename21()'))+row(hats.map((s,i)=>B(s+(needs[i]>lifetime()?' · 练习 '+needs[i]+' 次':''),'setHat21('+i+')',!suit21().head&&(st.hat||0)===i?'sel':'',needs[i]>lifetime()?'disabled':'')).join('')):'') )+
 box(spread('<h2>'+(wear?'换装小铺':'家具小铺')+'</h2>',wear?'':buttons('重置布局','reset'))+'<div class="catalog21">'+inventory21.filter(t=>!!t.slot===wear).map(t=>{
  const owned=owns21(t),active=wear?suit21()[t.slot]===t.id:!d.hidden[t.id]
  return B(sprite(t.w,t.h,miniature(t.id))+'<b>'+t.name+'</b><small>'+(owned?active?wear?'已穿戴':'已摆放':wear?'换上':'摆回去':'试'+(wear?'穿':'摆')+' · '+t.cost)+'</small>',"pick21('"+t.id+"')",selected21===t.id?'sel':'','data-goods="'+t.id+'"')
 }).join('')+'</div><small>兑换后再点物品，可原价退回。初始家具免费。</small>')
}
function escTitle21(){return roomTab==='room'?palName()+'的自习室':roomTab==='wear'?palName()+'的衣帽间':tabs21[roomTab]}
function setHat21(i){if(lifetime()<needs[i])return;delete suit21().head;st.hat=i;save();roomGo('wear')}

function actor21(i=st.pet,action=''){
 if(!Number.isInteger(i)||!pets[i])i=1
 if(!['walk','joy','grad','flag','read','rest','hello',''].includes(action))action=''
 const p=px,b=rim,fur=['#efad60','#fff4dc','#fff7f5','#bd7651','#424978'][i]
 const head=worn21('head',i),happy=['joy','flag','grad','hello'].includes(action)
 const face=petArt(i,happy?'joy':'',head||action==='grad'?0:st.hat||0).replace(/^<svg[^>]+>/,'').replace('</svg>','')
 let a=p(9,32,20,2,'#663c5c44')+cluster21(24,21,i===4?b(1,4,6,5,fur):i===1?b(0,3,9,5,fur)+b(5,-1,4,7,fur)+p(6,0,2,3,honey21):b(1,1,6,6,fur),'tail21')
 if(worn21('back',i))a+=cluster21(23,14,miniature('pack'))
 a+=cluster21(11,29,b(0,0,7,5,fur),'foot21')+cluster21(20,29,b(0,0,7,5,fur),'foot21 alt21')
 a+=b(11,19,16,13,fur)+p(15,24,8,6,paperGold)
 if(worn21('body',i))a+=cluster21(11,22,miniature('gown'))
 a+=cluster21(7,3,face,'head21')
 if(head||action==='grad')a+=cluster21(action==='grad'?9:head==='cap'?10:17,head==='bow'?6:0,miniature(action==='grad'?'grad':head))
 if(worn21('face',i))a+=cluster21(11,14,p(0,0,7,1)+p(0,5,7,1)+p(0,1,1,4)+p(6,1,1,4)+p(7,2,2,1)+p(9,0,7,1)+p(9,5,7,1)+p(9,1,1,4)+p(15,1,1,4)+p(1,1,1,1,'white')+p(10,1,1,1,'white'))
 if(worn21('neck',i))a+=cluster21(11,22,miniature('scarf'))
 if(['read','joy','rest','flag'].includes(action))a+=cluster21(11,24,miniature('book'),'open21')
 a+=b(8,23,6,5,fur)+cluster21(24,23,b(0,0,6,5,fur),happy?'wave21':'')
 if(action==='flag')a+=cluster21(26,10,miniature('flag'),'cheer21')
 if(action==='rest')a+=cluster21(24,19,miniature('eraser'),'cheer21')
 if(action==='joy'||action==='grad')a+=glint(5,10,honey21)+glint(32,8,rose21)
 a+=cluster21(27,6,p(0,0,5,1)+p(3,1,1,1)+p(2,2,1,1)+p(1,3,1,1)+p(0,4,5,1),'sleep21')
 return sprite(38,36,a,'actor21 '+action+'21')
}
function greet21(button,i=st.pet){
 document.body.classList.remove('sleeping21')
 const a=button.querySelector('.actor21')
 if(a){a.classList.remove('hello21');void a.getBoundingClientRect();a.classList.add('hello21')}
 say(palName(i)+' · '+['把这一题藏进腮帮子里。','翻页吧，我帮你压住书角。','耳朵竖好啦，背给我听听。','先伸个懒腰，再背下一条。','冰面有点滑，慢慢走也算前进。'][i])
}
function track21(pass){
 session.chain21=pass?(session.chain21||0)+1:0
 session.reaction=pass?session.chain21>=3?'flag':'joy':'rest'
 const h=new Date().getHours(),d=gameData()
 if(h>=5&&h<9)d.early=true
 if(h<5||h>=23)d.late=true
 d.chain=Math.max(Number(d.chain)||0,session.chain21)
}
function sheetPal21(){
 $('#sheetPal21')?.remove()
 const b=document.createElement('button')
 b.id='sheetPal21';b.innerHTML=actor21(st.pet,session.reaction);b.ariaLabel='陪读伙伴';b.onclick=()=>greet21(b)
 page.append(b);setTimeout(()=>b.remove(),2000)
}
function gameTick21(){
 document.body.classList.toggle('sleeping21',Date.now()-activity>90000)
}
for(const event of ['pointerdown','keydown','scroll'])window.addEventListener(event,()=>document.body.classList.remove('sleeping21'),{passive:true})
setInterval(gameTick21,5000)
const thresholds21=[0,.1,.25,.5,.75,1],stages21=['起步小屋','门前开花','树下长椅','花园小院','彩灯小屋','毕业学堂']
function scores21(){
 const independent=new Set()
 for(const p of Object.values(st.paths||{}))for(const [id,m] of Object.entries(p.marks||{}))if(m[4]===3)independent.add(id)
 return courses.map((c,i)=>{
  const rows=mainRows(c),n=rows.filter(r=>evAny(r,q=>mastered(q)||independent.has(q.id))).length,total=rows.length
  const raw=thresholds21.filter(t=>n/total>=t).length-1
  const old=gameData().levels[i]
  return {n,total,level:Number.isInteger(old)&&old<=5?Math.max(raw,old):raw}
 })
}
function trackGrowth21(){
 const d=gameData(),before=d.levels[subject]
 for(const [i,r] of scores21().entries())d.levels[i]=r.level
 if(session&&before!==5&&d.levels[subject]===5)session.reaction='grad'
}
function decorations21(level){
 let art=''
 if(level>=1)art+=cluster21(4,43,blossom(0,0)+px(-1,3,2,4,'#48975a'))
 if(level>=2)art+=cluster21(8,35,miniature('bench'))
 if(level>=3)art+=seq21(4,i=>cluster21(60+6*i,43-i%2*3,px(-2,1,5,5,'#569443')+blossom(0,0,i%2?honey21:rose21)))
 if(level>=4)art+=seq21(9,i=>cluster21(10+i*7,8+[0,2,4,5,6,5,4,2,0][i],px(0,0,8,1)+rim(1,1,6,5,i%2?rose21:mint21)+px(2,3,4,2,paperGold),'bulbs21'))
 if(level>=5)art+=cluster21(32,0,miniature('grad'))
 return art
}
function cottage21(i,level){
 const p=px,b=rim,c=['#f4a251','#6faaea','#fa8fa7','#e98c56','#7f98e4'][i]
 let a=p(3,46,76,4,'#63a66a')+b(15,18,54,29,paperGold)+b(34,28,15,19,'#bb6854')+p(37,31,9,14,'#e89961')+p(44,37,2,2,honey21)
 for(const x of [20,53])a+=b(x,29,10,10,'#ffb533')+p(x+4,30,2,8,paperGold)+p(x+1,33,8,1,paperGold)
 if(level===5)a+=b(5,18,14,24,'#ffcb76')+b(64,18,14,24,'#ffcb76')+b(3,15,18,6,c)+b(62,15,18,6,c)+p(9,24,5,8)+p(69,24,5,8)
 a+=seq21(8,j=>b(32-j*3,2+j*3,19+j*6,5,c)+p(34-j*3,3+j*3,14+6*j,1,'#ffffff60'))
 return sprite(84,52,a+decorations21(level),'cottage21')
}
function mapExtra21(i,s){
 const l=s.level
 if(!l)return ''
 const part=(art,w,h,x,y,size)=>'<span class="mapItem21" style="width:'+size+'%;left:'+x+'%;top:'+y+'%">'+sprite(w,h,art)+'</span>'
 const cx=[42,45,57,55,43][i],cy=[9,10,-4,0,-3][i]
 const flowers=blossom(4,4)+px(4,7,1,3,'#437a39')+(l>=3?blossom(12,5,honey21)+blossom(19,4):'')
 const x=[9,19,12,10,6][i],y=[90,91,88,89,94][i]
 return part(flowers,24,11,x-6,y-8,21)+
 (l>=2?part(miniature('bench'),24,15,x+12,y,16):'')+
 (l>=4?part(seq21(7,j=>cluster21(j*6,[0,2,3,4,3,2,0][j],px(0,0,7,1)+rim(1,1,5,5,j%2?honey21:rose21),'bulbs21')),43,11,cx-19,cy+27,39):'')+
 (l>=5?part(rim(4,7,12,10,'#ffc778')+px(8,10,4,6)+miniature('grad'),20,18,cx-7,cy,14):'')
}
function seasons21(){
 return '<span class="sea21">'+sprite(20,18,miniature('boat'))+'</span>'+seq21(8,i=>'<span class="fly21" style="left:'+ [11,44,85,54,23,67,40,74][i]+'%;top:'+ [40,24,37,67,89,42,64,75][i]+'%;animation-delay:-'+i*1.7+'s">'+sprite(11,9,rim(0,1,5,6,rose21)+rim(6,1,5,6,honey21)+px(5,2,1,6))+'</span>')
}
function growth21(){
 return box('<p>自由练习满级或第五关独立通过都算掌握。同题只计一次，证据法概念口袋和国际私法互译不影响毕业。已解锁的建筑会保留。</p>'+row(stages21.map((t,i)=>'<small>'+thresholds21[i]*100+'% · '+t+'</small>').join('')))+
 '<div class="grove21">'+scores21().map(({n,total,level},i)=>box(spread('<b>'+esc(courses[i].key)+'</b>','Lv.'+(level+1)+' '+stages21[level])+'<div class="plot21">'+cottage21(i,level)+B(actor21(i,level===5?'grad':'walk'),'greet21(this,'+i+')','plotPal21','aria-label="和'+pets[i]+'打招呼"')+'</div>'+bar(n,total)+'掌握 '+n+' / '+total+'<br><small>'+(level===5?'已获得毕业纪念帽':'再掌握 '+(Math.ceil(total*thresholds21[level+1])-n)+' 题解锁'+stages21[level+1])+'</small><p></p>'+B('去学习','openCourse('+i+')','primary'))).join('')+'</div>'
}
const stickerIds21=['boat','tree','star','bear','book','eraser','lamp','glasses','bow','pack','flag','tea','cap','scarf','heart','grad']
function badges21(){
 const d=gameData(),s=scores21()
 return [['初次登岛',Object.values(st.days).filter(n=>n>0).length,1],['樱花发夹',lifetime(),5],['星星王冠',lifetime(),20],['单日练习',Math.max(0,...Object.values(st.days)),50],['回忆收藏家 · 自由满级',all.filter(mastered).length,100],['错题终结者 · 已移出',all.filter(r=>stat(r).errors&&!stat(r).wrong).length,20],
 ...courses.map((c,i)=>[c.key+'毕业',s[i].n,s[i].total]),['早起的鸟儿 · 5–9 时答题',+!!d.early,1],['午夜背书人 · 23–5 时答题',+!!d.late,1],['连续独立通过',graphNum(d.chain),5],['布置小屋 · 兑换家具',inventory21.filter(t=>t.cost&&!t.slot&&owns21(t)).length,3],['背背岛荣誉毕业生',s.filter(r=>r.level===5).length,5]]
}
function award21(silent=false){
 const d=gameData(),won=[]
 badges21().forEach(([title,a,b],i)=>{if(a>=b&&!d.stamps[i]){d.stamps[i]=today();won.push([title,i])}})
 if(!won.length||silent||st.quiet)return
 const [title,i]=won[won.length-1],id=stickerIds21[i],t=item21(id)
 document.getElementById('popup21')?.remove()
 const node=document.createElement('div');node.id=node.className='popup21';node.setAttribute('role','status')
 node.innerHTML=sprite(t?.w||20,t?.h||18,miniature(id))+'<span>新贴纸 · '+esc(title)+(won.length>1?' 等 '+won.length+' 枚':'')+'</span>'
 document.body.append(node);setTimeout(()=>node.remove(),2100)
}
function album21(){
 const d=gameData(),list=badges21(),won=list.filter(([,n,t],i)=>d.stamps[i]||n>=t).length
 return box(spread(heading('成就贴纸册'),'<b>'+won+' / '+list.length+'</b>')+bar(won,list.length)+'<p>达成后永久收藏。点亮的贴纸可以点开盖章。</p><div class="album21">'+list.map(([name,n,total],i)=>{
 const done=d.stamps[i]||n>=total,t=item21(stickerIds21[i]),w=t?.w||20,h=t?.h||18
 return B(sprite(w,h,miniature(stickerIds21[i]),'sticker21')+'<b>'+esc(name)+'</b><small>'+(done?'已达成 · 盖章':'还差 '+(total-n)+' · '+n+'/'+total)+'</small>',"stamp21(this,"+i+")",done?'won21':'locked21',done?'':'disabled')
 }).join('')+'</div>')
}
function stamp21(b,i){
 b.classList.remove('ink21');void b.offsetWidth;b.classList.add('ink21')
 say('收录成功 · '+badges21()[i][0])
}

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
 const learned=r=>evAny(r,q=>mastered(q)||marks.has(q.id))
 const values=courses.map(c=>mainRows(c).filter(learned).length/mainRows(c).length)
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
 box(heading('五科掌握图')+'<small>当前累计 · 自由练习满级或任一范围第五关独立通过，同题只算一次。证据法概念和国际私法互译另计。待复习错题另列。</small>'+graphRadar(values)+
 grid(courses.map((c,j)=>{
 let rs=mainRows(c),t=graphSum(graphRows(n,j)),paper=st.paperHistory?.[j]?.[0]
 return B('<b>'+esc(c.key)+'　'+graphRate(rs.filter(learned).length,rs.length)+'</b>'+bar(rs.filter(learned).length,rs.length)+'自由满级 '+rs.filter(r=>evAny(r,mastered)).length+' · 第五关独立 '+rs.filter(r=>evAny(r,q=>marks.has(q.id))).length+'<small>未答 '+rs.filter(r=>!evAny(r,answered)).length+' · 到期 '+rs.filter(due).length+' · 错题 '+rs.filter(r=>stat(r).wrong).length+'</small><small>近 '+n+' 天 '+t.count+' 次 · '+graphTime(t.seconds)+'</small>'+(paper?'<small>最近模拟卷 '+graphNum(paper.ok)+' / '+graphNum(paper.total)+'</small>':''),'openCourse('+j+')','card')
 }).join('')))+
 box(heading('回头再练')+'<p>近 '+n+' 天，曾无提示通过、后来又答错 '+(total.tracked?total.lost:'—')+' 次。</p>'+(lapses.length?practice('仍需巩固',lapses,'lapse'+n):'目前没有这类待练题。')+'<h2>薄弱章节</h2><small>按当前错题数排列，点章节开始复习。</small>'+grid([...weak].sort((a,b)=>b[1].length-a[1].length).slice(0,6).map(([k,rs])=>practice(k,rs)).join('')||'暂无错题'))+'</div>'
}

// Stable row references only. Never copy question text or answers into this file.
const evRange=(a,b)=>Array.from({length:b-a+1},(_,j)=>a+j)
const evGroups=[
 ['基础概念与三性',evRange(0,11)],['制度与原则',evRange(12,19)],
 ['书证与物证',evRange(20,25)],['陈述与自认',evRange(26,31)],
 ['证人、鉴定与专家',evRange(32,36)],['笔录与电子资料',evRange(37,43)],
 ['理论分类',evRange(44,51)],['证据规则',[52,53,56,57,58,59]],
 ['收集与保全',[54,55,72,73,74,75,76]],['举证、交换与妨碍',evRange(60,70)],
 ['调查、质证与审查',[71,77,78,79,80]],['证明对象与事实',evRange(81,88)],
 ['免证与证明方式',evRange(89,92)],['证明责任',evRange(93,101)],
 ['证明标准',evRange(102,107)],['推理与推定',evRange(108,115)]
]
const evTypes=[
 ['简答',[116,117,119,121,123,126,127,130,132,137,257]],
 ['比较辨析',[120,122,124,125,134,135,136,138]],
 ['法条分析',[128,129,131,133,258]],['论述',[118,139,140,141,260]],
 ['案例分析',[142,250,251,252,253,254]]
]
const evAliases=new Map([[203,151],[259,131]])
const evTiers=['重点掌握','理解即可','拓展查阅']
const evHigh=[4,5,9,10,11,15,16,19,21,28,29,32,33,34,36,43,53,55,56,57,59,63,65,66,69,70,79,80,83,84,93,94,95,96,97,103,104,105]
const evExtra=[6,7,8,12,23,24,39,40,61,62,75,76,82,98,99,100,101,102,113]
const evTier=i=>evHigh.includes(i)?0:evExtra.includes(i)?2:1
// One row per essay, in textbook order. First list links the lecture, second the glossary.
const evPairs=[
 [[202,239],[15,4]],[[151,203,156],[16,32]],[[205,196,195,242],[14,3,19]],
 [[197,152,153,244],[4,5,9,10,11]],[[154,209,210,176,246],[20,21,22,25]],
 [[178,247],[26,27,28,29]],[[155,156,214,215,245],[32,33,34,35,36]],
 [[154,216,206,207,208],[37,38,39,40,41]],[[157,158,219,220,221,222],evRange(44,51)],
 [[164,179,180],[52,53,57,58,59]],[[159,223,224,225,226],[54,72,73,74,75,76]],
 [[160],[54,55]],[[163,164,227,228,229,243,240],[56,57,58]],
 [[161,162,243],[56,11]],[[165,166,167,168,169,246],[20,25,42,43,63]],
 [[170,171,172,230,231,232,233,240],[64,65,66]],[[173,174],[67,68]],
 [[177,246],[69,70]],[[145,184,234,235,236],[83,84,85,86,87,88]],
 [[181,182,234,235,236],[93,94,95,96,97]],[[182,183,194,234,235,236],[103,104,105,106,107]],
 [[185,247],[89,90,51]],[[188,189,190,191,247],[110,111,112,113,114,115]],
 [[187,192,193,194,197,249],[78,79,80,103]],[[187,193,194,221,248],[49,79,80,105]],
 [[195,205],[14,19,78]],[[148,186,198,199,200,201,241],[83,84,85,86,87,88]]
]
const evExamples=[
 [[148,157,166,209,234],[20,50,51,63,84,95]],
 [[163,164,227,235],[56,57,58,105]],
 [[170,172,230,231,232,233],[64,65,66]],
 [[154,208,216,236],[41,83,107]],
 [[148,169,193,218,234],[43,79,84,94,104]]
]
const evLecture=[
 [0,1,8],[2,3],[83],[82],[6,7],[84,85],[81,91,92],[12,13,14],[16],[4],[5],
 [20,25,37,41],[32,33,34,35,36],[32,16],[48,51],[44,45,46,47,48,49],
 [54],[55],[56],[56],[56],[57,58,59],[60,61,62,63],[20,63],[25],[42],[43,63],[64],[66],[65,66],[67],[68],[71,77],[21],[69,70],[27,28,29],[52,53],[59],
 [94,95],[106],[104],[83],[89,90],[108,109],[79],[111,113],[114],[115],[110],[78],[79],[80,103],[19],
 [12,13,14],[9,10,11],[84,85],[86],[87],[88],[15],[16],[17],[14],
 [20,25,26,32,34,42,43],[30,31,37,38,39,40],[41,42,43],[20,21,22,23,24],[25],[26],[30],[31],[32,33],[34,35,36],[37,38,39,40,41],[42],[43],
 [44,45],[46,47],[48,49],[50,51],[72],[73,75],[74],[34,76],[31,56],[30,32,56],[20,25,56],[65],[65],[65,66],[65],
 [83,96,104],[83,96,105,106],[83,96,107],[],[],[],[],[],[],[56],[9,10],[32,34],[21,43,69],[28,51,110],[49,80],[78,79]
]
const evLinks=new Map()
function evJoin(i,ids){
 if(!evLinks.has(i))evLinks.set(i,new Set())
 for(const j of ids){
  if(!evLinks.has(j))evLinks.set(j,new Set())
  evLinks.get(i).add(j);evLinks.get(j).add(i)
 }
}
evLecture.forEach((a,j)=>evJoin(143+j,a))
evPairs.forEach(([a,b],j)=>evJoin(116+j,[...a,...b]))
evExamples.forEach(([a,b],j)=>evJoin(250+j,[...a,...b,142]))
evJoin(255,[237,153,197,10,5]);evJoin(256,[238,164,227,180,56,59])
evJoin(257,[119,152,153,239,4,5]);evJoin(258,[128,227,228,229,240,56])
evJoin(259,[131,172,232,240,65,66]);evJoin(260,[118,205,195,242,14,3])
evJoin(151,[203]);evJoin(251,[128]);evJoin(252,[131]);evJoin(253,[123]);evJoin(250,[120]);evJoin(254,[130])
const evNames=['核心讲义','主观题背诵','概念口袋']
const evBuckets=[[...evRange(143,249),255,256].filter(i=>!evAliases.has(i)),evTypes.flatMap(a=>a[1]),evRange(0,115)]
const evAt=i=>courses[1].rows[i],evIndex=r=>Number(r.id.slice(2)),evArea=i=>i<116?2:i<143||i>=250&&i!==255&&i!==256?1:0
const evKey=(k,j=0)=>-1000-k*100-j
function evScopes(){
 const out=[]
 evNames.forEach((name,k)=>{
  const groups=k===2?[...evTiers.map((s,j)=>[s,evBuckets[2].filter(i=>evTier(i)===j)]),...evGroups]:k===1?evTypes:
    [...new Set(evBuckets[0].map(i=>evAt(i).chapter))].map(ch=>[ch,evBuckets[0].filter(i=>evAt(i).chapter===ch)]).sort((a,b)=>parseInt(a[0])-parseInt(b[0]))
  ;[[name,evBuckets[k]],...groups].forEach(([s,ids],j)=>out.push({name:j?name+' · '+s:name,label:s,ids,key:evKey(k,j),k}))
 })
 return out
}
let evCache
function evScope(ch){return (evCache??=evScopes()).find(x=>x.name===ch||x.key===ch)}
function scopeNumber(i,ch){return courseScope(i,ch)?.key??courses[i].rows.findIndex(r=>r.chapter===ch)}
function scopeRows(i,ch,focus){
 const group=courseScope(i,ch)
 const rs=group?group.ids.map(j=>courses[i].rows[j]):courses[i].rows.filter(r=>!ch||r.chapter===ch)
 return rs.filter(r=>!focus||(i===1&&group?.k===2?evTier(evIndex(r))===0:group?trackPriority(r):r.focus))
}
function mainRows(c){return c===courses[1]?evBuckets[0].concat(evBuckets[1]).map(evAt):tracks(courses.indexOf(c))?.main||c.rows}
function evAny(r,fn){if(fn(r))return true;for(const [a,b] of folded(r.i))if(r===courses[r.i].rows[b]&&fn(courses[r.i].rows[a]))return true;return false}
function evPath(ch,focus,c=1){
 const rs=scopeRows(c,ch,focus),marks={}
 for(const p of Object.values(st.paths||{})){
  if(p.c!==c||courseScope(c,p.chapter))continue
  for(const r of rs){
   const ids=[r.id]
   for(const [a,b] of folded(c))if(r===courses[c].rows[b])ids.push(courses[c].rows[a].id)
   for(const id of ids)if(p.marks[id])marks[r.id]=p.marks[id].map((x,j)=>Math.max(x,marks[r.id]?.[j]||0))
  }
 }
 const p={c,chapter:ch,priority:focus,marks,unlocked:1,time:0}
 while(rs.length&&p.unlocked<5&&phaseInfo(p,p.unlocked,rs).clear)p.unlocked++
 return p
}

evJoin(18,[178,211]);evJoin(96,[98,99,100,101]);evJoin(181,[98,99,100,101,96,97]);evJoin(102,[103,194])
evJoin(98,[234]);evJoin(99,[234]);evJoin(100,[234]);evJoin(101,[234])
evJoin(171,[172,230,231,232,233]);evJoin(179,[220,47]);evJoin(66,[172]);evJoin(237,[255]);evJoin(238,[256]);evJoin(241,[250,251,252,253,254])
function evEnter(key){
 const scope=evScope(key)
 if(!scope)return
 subject=1;chapter=scope.name;priority=shuffle=strict=false;go('course')
}
function evDesk(){
 const d=['先按讲义理清规则，随题查概念和大题扩展。','简答、比较、法条、论述、案例，练到能独立写出。','选修词典，按主题或优先级选背。照常获得贝壳。']
 const overall=courseProgress(1)
 const cards=evNames.map((name,k)=>{
  const s=evScope(name),rs=s.ids.map(evAt),p=courseProgress(1,rs)
  const seen=rs.filter(r=>evAny(r,practiced)).length
  return '<section class="box evBlock">'+spread('<h2>'+icon([1,2,3][k])+name+'</h2>','<b>'+rs.length+' 张</b>')+'<p>'+d[k]+'</p>'+bar(seen,rs.length)+'<small>已练 '+seen+' / '+rs.length+'　分区汇总 '+p.score+'</small><p></p>'+row(B(['进入讲义','进入主观题','打开概念口袋'][k],'evEnter('+s.key+')',k?'':'primary')+B('整区五关','evEnter('+s.key+');go(\'path\')'))+'</section>'
 }).join('')
 return box(spread(heading('证据法自习室'),B('全部课程',"go('list')"))+'<p><b>主线闯关 '+overall.score+'</b> · '+overall.done+' / '+overall.total+' 题次</p><p>毕业看讲义和主观题，共 '+mainRows(courses[1]).length+' 张。概念口袋不计入主线。分区汇总合并各章和重点练习，同题同关只计一次。整区五关单独解锁。</p>'+row(B('查概念','evEnter(-1200)')+B('搜题与笔记','openFinder(1)')+B('全部进度',"go('bench')")))+'<div class="evGrid">'+cards+'</div>'+
 (ongoing(1).length?box(heading('接着上次练')+continuePanel()):'')+
 box('<details><summary>原始题序与旧闯关 · 261 张</summary><p>旧存档按原范围保留。新区域首次闯关会按题号带入旧关卡的最佳成绩，之后分别记录。细分范围和整区各自闯关，已练数按题共享。</p>'+B('按原顺序练',"chapter='';priority=false;go('course')")+coursePaths(1)+'</details>'+
 '<details><summary>两组同题怎么处理的？</summary><p>讲义详解与表格速记、背诵册分点与讲义参考答案各合并一组。点开仍可对照两份来源。</p>'+[151,131].map(i=>evEntry(i)+evEntry(i===151?203:259)).join('')+'</details>')
}
function evTitle(i){
 const q=evAt(i).q
 return i<116?q.replace(/^解释「|」。$/g,''):q
}
function evOrigin(i){return i<116?'背诵册 · '+evTiers[evTier(i)]:i<143?'背诵册 · 分点答案':'讲义 · '+evAt(i).chapter}
function evEntry(i,practice=false){
 const r=evAt(i)
 return '<details class="evEntry"><summary>'+esc(evTitle(i))+'</summary><small>'+esc(evOrigin(i))+'</small>'+evNote(i)+'<div class="text">'+esc(r.a)+'</div><small>'+esc(r.source)+'</small>'+(practice?evLinksBar(r)+row(B('单独练习',"begin([db['1-"+i+"']],"+(r.big?2:0)+",'single:1-"+i+"')",'primary')):'')+'</details>'
}
function evRelated(i,k){
 const list=[...(evLinks.get(i)||[])].filter(n=>k===-1||evArea(n)===k)
 if(k===2)list.sort((a,b)=>evTier(a)-evTier(b))
 return list
}
function evLinksBar(r){
 if(r.i>=2)return trackLinks(r)
 if(r.i!==1)return ''
 const i=evIndex(r)
 return '<div class="evLinks">'+[2,0,1].map(k=>{
  const ids=evRelated(i,k)
  if(!ids.length)return ''
  return B([(i<116?'相关讲义':'讲义对照'),'大题拓展','概念速查'][k]+' '+ids.length,'evPopup('+i+','+k+')','flat')
 }).join('')+'</div>'
}
function evPopup(i,k){
 const reading=route==='quiz'&&!checked&&!stagePreview&&session.stage!==1&&!(session.m===1&&level===1&&!choiceKey(current()))
 const dlg=document.createElement('dialog')
 dlg.className='evDialog';dlg.setAttribute('aria-label','相关资料')
 const ids=evRelated(i,k)
 if(i===131||i===151)ids.sort((a,b)=>Number(evAliases.get(b)===i)-Number(evAliases.get(a)===i))
 dlg.innerHTML=spread('<b>'+(['讲义对照','大题拓展','概念速查'][k]||'关联资料')+'</b>',B('关闭',"this.closest('dialog').close()"))+
 (reading?'<small>展开内容会记作本题使用提示。</small>':'')+
 ids.map(j=>(evAliases.get(j)===i?'<small>本题的另一份原稿</small>':'')+evEntry(j)).join('')
 if(reading)for(const entry of dlg.querySelectorAll('details'))entry.addEventListener('toggle',()=>{
  if(entry.open&&route==='quiz'&&current()===evAt(i)&&!checked){hint=true;persist()}
 })
 dlg.addEventListener('close',()=>dlg.remove())
 document.body.append(dlg);dlg.showModal()
}
function evOptions(){
 if(subject>=2&&courseScope(subject,chapter))return trackOptions(courseScope(subject,chapter))
 const s=subject===1&&evScope(chapter)
 if(s)return evCache.filter(x=>x.k===s.k).map(x=>'<option value="'+esc(x.name)+'" '+(s===x?'selected':'')+'>'+esc(x.label)+' · '+x.ids.length+'</option>').join('')
 return '<option value="">全部章节</option>'+[...new Set(courses[subject].rows.map(r=>r.chapter))].map(t=>'<option '+(chapter===t?'selected':'')+'>'+esc(t)+'</option>').join('')
}
function evSearch(q){
 const target=$('#evResults')
 if(!target)return
 const needle=q.trim().toLowerCase()
 const tier=Number($('#evLevel')?.value??-1)
 const rs=pool().filter(r=>tier<0||evTier(evIndex(r))===tier).filter(r=>!needle||(r.q+' '+r.a).toLowerCase().includes(needle))
 target.innerHTML=rs.map(r=>evEntry(evIndex(r),true)).join('')||'此范围没有匹配内容，可切换到整区搜索。'
}
function evDirectory(scope){
 const list=evCache.filter(s=>s.k===scope.k&&s.key<evKey(scope.k)-(s.k===2?3:0))
 return '<details class="evDirectory"><summary>'+['按章节选练','按题型选练','按主题选练'][scope.k]+' · '+list.length+' 组</summary><div>'+list.map(s=>{
  const n=s.ids.filter(i=>evAny(evAt(i),practiced)).length
  return B(esc(s.label)+'<small>已练 '+n+' / '+s.ids.length+'</small>','evEnter('+s.key+')',s.key===scope.key?'sel':'')
 }).join('')+'</div></details>'
}
function evNote(i){
 if([65,66,131,171,172,230,231,232,233,252,259].includes(i))return '<p class="evNotice">对照提醒 · 旧课件的归纳仅作历史对照，请结合讲义分情形的内容复习。</p>'
 if([47,52,53,125,179,220].includes(i))return '<p class="evNotice">易混提醒 · 分清证据来源与陈述用途，注意讲义所说的适用法域。</p>'
 return ''
}
function evTools(rs){
 if(subject>=2&&courseScope(subject,chapter))return trackTools(courseScope(subject,chapter),rs)
 const s=subject===1&&evScope(chapter)
 if(!s)return ''
 const titles=['逐章阅读与大题补充','选题背诵','按词查阅']
 const term=s.k===2
 return '<section class="evTools">'+evDirectory(s)+(term?'<small>优先级参考讲义六组优先内容、复习课件与主观题关联，仅作复习建议。重点、理解、拓展均可练。</small>'+row(evTiers.map((t,i)=>B(t+' '+evScope(-1201-i).ids.length,'evEnter('+(-1201-i)+')',s.key===-1201-i?'sel':'')).join('')):'')+
 (s.k===1?row(B('提纲 → 要点 → 全文',"begin(pool(),2)",'primary',rs.length?'':'disabled')):'')+
 '<details '+(term?'open':'')+'><summary>'+titles[s.k]+' · '+rs.length+'</summary>'+(term&&s.key< -1203?'<select id="evLevel" aria-label="查阅优先级" onchange="evSearch(this.nextElementSibling.value)"><option value="-1">查阅本组全部</option>'+evTiers.map((t,i)=>'<option value="'+i+'">'+t+'</option>').join('')+'</select>':'')+'<input type="search" placeholder="搜索当前范围" aria-label="搜索当前范围" oninput="evSearch(this.value)"><div id="evResults">'+rs.map(r=>evEntry(evIndex(r),true)).join('')+'</div></details></section>'
}

// The three later exams use their own lesson groups. Original indices remain unchanged.
const trackInfo={
 2:{names:['总论与共通规则','律师实务','其他法律职业'],notes:['从基本原则到跨职业准入、培训与责任。','按执业过程分组，留意主体、时间和例外。','法官、检察官、公证员和仲裁员分别练习。'],aliases:[]},
 3:{names:['考点与论述','选项辨析','计算与案例'],notes:['按考点册复习框架、税种规则和材料论述。','按税种练原题。选项不同的相似题分别保留。','包含计算型选择题。先辨题设年份、税率和计税条件。'],aliases:[[45,46],[144,36]]},
 4:{names:['核心讲义','主观题与案例','双向互译'],notes:['按十六章梳理规则，另有两道客观题。','按考法练分点答案、案例框架和五道完整案例。','130 个词，两个方向都可练。互译和中文解释占 20 分，请单独安排复习。'],aliases:[[306,267],[336,287]]}
}
const trackMemo=new Map()
function buildTracks(c){
 const rows=courses[c].rows,info=trackInfo[c],range=evRange
 const alias=new Map(info.aliases),links=rows.map(()=>new Set()),groups=[[],[],[]],extras=[[],[],[]]
 function pair(a,b){
  if(a===b)return
  links[a].add(b);links[b].add(a)
 }
 function link(a,...ids){for(const b of ids.flat())pair(a,b)}
 function contrast(...ids){for(const i of ids)link(i,ids)}
 for(const [a,b] of alias)pair(a,b)
 const ids=rows.map((_,i)=>i).filter(i=>!alias.has(i))
 function chapterGroups(k,selected){
  const chapters=[...new Set(selected.map(i=>rows[i].chapter))]
  if(c===4)chapters.sort((a,b)=>a==='按本课题型做一遍'?1:b==='按本课题型做一遍'?-1:rows.findIndex(r=>r.chapter===a)-rows.findIndex(r=>r.chapter===b))
  for(const chapter of chapters){
   groups[k].push([chapter.split(' · ').at(-1),selected.filter(i=>rows[i].chapter===chapter)])
  }
 }
 if(c===2){
  groups[0]=[['职业身份与准入',range(0,3)],['特征、渊源与原则',range(4,9)],['调整范围与职责',range(10,14)],['培训与版本对照',[77,78]]]
  chapterGroups(1,range(15,51))
  chapterGroups(2,range(52,76))
  const compare=[['准入、兼职与离任',[1,3,15,16,17,18,36,55,56,58,71,77]],['保密与披露',[21,26,27,28,29,30,31,48,72,73,76]],['冲突与回避',[32,33,34,35,36,54,70,74]],['独立与公正',[9,14,53,61,64,65,75]],['处分与追责',[10,49,50,51,60,62,66]]]
  extras[0]=compare.map(([s,a])=>['横向对照 · '+s,a])
  for(const group of [[0,1,77],[1,2,3,15,55],[4,5,6,7],[7,8,9,14],[10,11,12],[13,19,23,24],[14,53,65,75],[15,16,17,18],[18,36,56,71],[19,20,21,22],[22,24,25],[21,26,29],[26,27,28,30,31],[26,31,72],[30,31,48],[32,33,34,35,36],[33,54,70,74],[37,38,39,40],[16,40],[39,41,46],[42,43,44,47],[43,23],[45,46,48],[49,50,51,66],[52,53,57,59],[54,56,58],[55,57,64],[60,61,62],[60,62,66],[63,64,65,66],[67,68,69],[69,70,71,72],[73,74,75,76],[5,78,77]])contrast(...group)
 }
 if(c===3){
  const calc=[36,57,58,73,74,...range(82,88),...range(102,105),111,112,114,115,117,120,123,124,125,126,...range(128,135)]
  chapterGroups(0,range(0,35))
  chapterGroups(1,ids.filter(i=>i>=37&&!calc.includes(i)))
  chapterGroups(2,calc)
  extras[0]=[['简答与材料论述',[0,1,2,4,5,6,8]],['公式与计算入口',[19,23,25,27,30,31,32,35,36]]]
  extras[2]=[['同题变条件',[57,58,87,88,123,124,128,129,133,134]]]
  for(const group of [[0,44,45,46,47,48,49,68,72],[1,3,4,40,41,70],[2,5,6,7,8,50],[7,37,38,39,63],[9,51,52,60,65,66],[10,56,57,58,59,61,62,64],[11,42,43,69],[1,53,54,55,71],[8,67],[12,75,76],[13,73,74,86],[14,77,78],[15,14,17],[16,79,80],[17,89],[18,82],[19,73,74,81,82,83,84,85,86,87,88],[20,90,99],[21,91,92,93,94,95,96,97,98],[22,100,101,102,103,104,105],[23,99,100,102,103,104,105],[24,21,22,105],[25,106,108],[26,107,109,110],[27,111,112,113,114,115,116,117,120],[108,109,110,118],[119,120,121,122],[25,123,124,125],[28,127,145],[29,127,130,131,132,133,134],[30,126,128,129,135],[31,128,129,130,131,135],[32,133,134,135],[33,136,137,138,139],[34,139,140,141,142,143],[35,36,144],[40,70],[142,143],[57,58],[123,124],[87,88]]){
   const [base,...rest]=group;link(base,rest)
  }
  contrast(128,129);contrast(133,134);contrast(79,80);contrast(102,103);contrast(91,95);contrast(92,93,96,97,98)
 }
 if(c===4){
  const lect=ids.filter(i=>i>=290&&(i<385||i>=390))
  chapterGroups(0,lect)
  const ix=groups[0].findIndex(([s])=>s.startsWith('第九章'))
  if(ix>=0)groups[0].splice(8,0,groups[0].splice(ix,1)[0])
  groups[1]=[['简答',[260,263,264,265,266,267,272,274,275,276,280,282,284,285]],['比较辨析',[262,268,269,273,279]],['论述',[261,271,277,278,281,283,286,287]],['法条分析',[270]],['案例答题框架',[288,289]],['完整案例',range(385,389)]]
  const topics=[
   ['概述与调整方法',0,8,[260,290,291,292,293,294,295]],['条约与惯例',10,20,[261,296,338,339,340,341]],['学说与历史',22,34,[262,263,298,342,343,344,345,346,347,348,349]],
   ['主体与豁免',36,52,[264,265,299,300,301,302]],['冲突规范',54,74,[266,303,304,350,351,352,353]],['系属公式与选法',76,98,[267,278,279,305,306,320,321]],
   ['反致',100,108,[268,307,354,355,356,357]],['定性与外国法查明',110,120,[269,270,308,309,310,311,387]],['选法限制与调适',122,128,[271,312,358,359,360,361]],
   ['能力、代理与时效',130,138,[272,362,363,364,365,366,367,368]],['婚姻家庭',140,158,[273,274,369,370,371,372,373,374,375]],['继承',160,168,[275,289,313,376,377,378,379,385]],
   ['物权与跨境破产',170,186,[276,277,314,315,316,317,318,319]],['合同与侵权',188,198,[278,280,297,322,324,380,381,382,383,384]],['区际冲突',200,200,[281,325,326]],
   ['诉讼与管辖',202,214,[282,283,327,328,329,330,331]],['司法协助与外国判决',216,228,[284,285,332,333]],['仲裁协议与程序',230,246,[286,334,335,337]],['裁决与公约',248,256,[287,336,389]],['贸易补充术语',258,258,[296]]]
  for(const [s,a,b,related] of topics){
   groups[2].push([s,range(a,b+1)])
   for(let i=a;i<=b;i+=2){pair(i,i+1);link(i,related);link(i+1,related)}
  }
  const high=[0,2,4,6,8,10,12,22,24,26,30,44,50,52,54,56,58,60,62,64,66,68,70,86,88,90,92,94,100,102,104,106,108,110,114,116,122,124,126,142,144,148,150,160,188,192,204,214,232,238,252]
  const extra=[18,20,28,46,48,74,84,98,118,120,138,140,158,174,180,182,186,222,234,244,254,256,258]
  const tier=n=>high.includes(n)?0:extra.includes(n)?2:1
  extras[2]=['优先回忆','理解辨析','拓展回查'].map((t,j)=>[t,range(0,259).filter(i=>tier(i-i%2)===j)])
  const match=[[290,291,292,293,294,295],[296,297,338,339,340,341],[342,343,344,345,346],[298,296],[299,300],[302],[303,304,350,351,352,353],[305,306,348,349],[307,354,355,356,357],[308,309],[310,311],[312,358,359,360,361],[301,362,363,364,365],[369,370,371,372],[373,374,375],[313,376,377,378,379],[314,315,318,319],[316,317],[320,322,323],[321,349],[324,380,381,382,383,384],[325,326],[327,328],[329,330,331],[333],[332,326],[334,335,337,367],[336,337],[290,305,314,320],[309,313,371,376]]
  match.forEach((a,j)=>link(260+j,a))
  ;[[289,275,309,313,371,376],[288,297,314,320],[270,278,310,320],[280,299,324],[287,332,336]].forEach((a,j)=>link(385+j,a))
  link(390,283,278,320,330);link(391,272,301,363,364);link(318,186);link(323,84)
 }
 const areas=groups.map(g=>g.flatMap(x=>x[1]))
 const scopes=[]
 info.names.forEach((name,k)=>{
  const definitions=[[name,areas[k]],...groups[k],...extras[k]]
  const directions=c===4&&k===2?['双向','中译英','英译中']:['']
  directions.forEach((dir,d)=>definitions.forEach(([label,all],j)=>{
   const subset=d?all.filter(n=>n%2===d-1):dir?[...all.filter(n=>!(n%2)),...all.filter(n=>n%2)]:all
   scopes.push({c,k,d,j,key:-c*10000-k*1000-d*100-j,name:[name,j?label:'',dir].filter(Boolean).join(' · '),label,ids:subset,extra:j>groups[k].length})
  }))
 })
 return {...info,alias,links,areas,scopes,main:areas.slice(0,c===4?2:3).flat().map(i=>rows[i])}
}
function tracks(c){
 if(!trackInfo[c])return null
 if(!trackMemo.has(c))trackMemo.set(c,buildTracks(c))
 return trackMemo.get(c)
}
function courseScope(c,ch){return c===1?evScope(ch):tracks(c)?.scopes.find(s=>s.name===ch||s.key===ch)}
function folded(c){return c===1?evAliases:tracks(c)?.alias||new Map()}
function trackKeyFor(c,k,d=0,j=0){return -c*10000-k*1000-d*100-j}
function trackAt(c,i){return courses[c].rows[i]}
function trackPriority(r){return r.i===4&&evIndex(r)<260?tracks(4).scopes.find(s=>s.k===2&&s.extra&&!s.d).ids.includes(evIndex(r)):r.focus}


function enterTrack(key){
 const s=courseScope(subject,key)
 if(!s)return
 chapter=s.name;priority=shuffle=strict=false;go('course')
}
function trackDesk(){
 const c=subject,t=tracks(c),rows=courses[c].rows,score=courseProgress(c)
 const cards=t.names.map((name,k)=>{
  const terms=c===4&&k===2,rs=t.areas[k].map(i=>rows[i]),n=rs.filter(r=>evAny(r,practiced)).length
  const key=trackKeyFor(c,k)
  return '<section class="box evBlock">'+spread('<h2>'+icon([1,2,3][k])+name+'</h2>','<b>'+(terms?'130 词':rs.length+' 张')+'</b>')+'<p>'+t.notes[k]+'</p>'+bar(n,rs.length)+'<small>已练 '+n+' / '+rs.length+(terms?' 方向卡':'')+'　分区汇总 '+courseProgress(c,rs).score+'</small><p></p>'+row(B(terms?'打开词典':'进入练习','enterTrack('+key+')','primary')+B('整区五关','enterTrack('+key+');go(\'path\')'))+'</section>'
 }).join('')
 const details=c===2?'保留全部 79 张。总论里另有五组跨职业对照，同题只计一次。':c===3?'两组同题合并，主线 144 张。历史题保留题设年份、税率及校勘。':'讲义与大题主线 130 张，另有 130 个双向词条。互译独立统计，不占主线毕业进度。'
 const contrasts=c===2?[[34,35],[26,72],[43,44],[73,76]]:t.aliases
 return box(spread(heading(courses[c].key+'自习室'),B('全部课程',"go('list')"))+'<p><b>主线闯关 '+score.score+'</b> · '+score.done+' / '+score.total+' 题次</p>'+details+'<p></p>'+row(B('搜题与笔记','openFinder(subject)')+B('全部进度',"go('bench')")+(c===4?B('练十个词','wordRound()') :'')))+
 '<div class="evGrid">'+cards+'</div>'+(ongoing(c).length?box(heading('接着上次练')+continuePanel()):'')+
 box('<details><summary>'+(c===2?'为什么保留相似题？':'合并题与原稿对照')+'</summary><p>'+(c===2?'这些题涉及的角色、条件或要求不同，可展开对照。':'每组第一张保留作对照，第二张计入主线。两张均可单独练习。')+'</p>'+contrasts.map(([a,b])=>trackEntry(c,a,true)+trackEntry(c,b,true)+'<hr>').join('')+'</details><details><summary>原始题序与旧闯关 · '+rows.length+' 张</summary><p>新范围首次闯关沿用原范围中同题各关的最佳成绩。整区、分组和互译方向分别解锁，汇总去重。</p>'+B('按原顺序练',"chapter='';priority=false;go('course')")+coursePaths(c)+'</details>')
}
function wordRound(){
 subject=4;chapter=courseScope(4,trackKeyFor(4,2)).name;priority=shuffle=strict=false
 const words=evRange(0,129).map(j=>{
  const a=trackAt(4,2*j),b=trackAt(4,2*j+1)
  const rank=r=>stat(r).wrong?0:due(r)?1:!practiced(r)?2:3
  const count=r=>(stat(r).count||0)+(stat(r).stageTries||0)
  const r=rank(a)===rank(b)?(count(a)<=count(b)?a:b):rank(a)<rank(b)?a:b
  return {r,rank:rank(r),count:count(r),focus:+trackPriority(r)}
 })
 words.sort((a,b)=>a.rank-b.rank||a.count-b.count||b.focus-a.focus)
 begin(words.slice(0,10).map(o=>o.r),0,'words')
}
function trackNote(c,i){
 let s=''
 if(c===2){
  if(i===60)s='提纲只列部分示例，请勿当成完整列举。'
  if([3,28,78].includes(i))s='注意提纲中的版本、历史演变与补充来源，按课程指定版本核对。'
  if([18,34,35,36].includes(i))s='对照时先看身份、是否同案及时间条件，分开记忆。'
 }
 if(c===3){
  if([45,46,57,58,71,72,82,145].includes(i))s='历史题按原题时间和假设复习，请对照原答及校勘。'
  if([123,124,125].includes(i))s='对照时逐项核对数量、单价与题设门槛。'
  if([142,143,40,70].includes(i))s='注意相似题的选项内容不同，不能只背答案字母。'
  if([126,141].includes(i))s='本题有资料局限，请先阅读原答中的核对说明。'
 }
 if(c===4&&(i>=282&&i<=287||i>=327&&i<=337||i===389))s='程序论资料含较早课件和补充内容，留意题设时间及版本。'
 return s?'<p class="evNotice">'+s+'</p>':''
}
function trackButtons(c,i){
 const t=tracks(c),groups=[[],[],[]],other=[]
 for(const j of t.links[i]){
  const k=t.areas.findIndex(a=>a.includes(j))
  if(k<0||t.alias.has(i))other.push(j)
  else if(c===4&&k===2&&i>=260&&j%2)continue
  else groups[k].push(j)
 }
 return {groups:[...groups,other],names:[...t.names,'同题对照']}
}
function trackLinks(r){
 const c=r.i,i=evIndex(r),{groups,names}=trackButtons(c,i)
 return '<div class="evLinks">'+groups.map((a,k)=>a.length?B((c===4&&i<260&&k===2?'反向互译':names[k])+' '+a.length,'trackPopup('+c+','+i+','+k+')','flat'):'').join('')+'</div>'
}
function trackPopup(c,i,k){
 const {groups,names}=trackButtons(c,i)
 const dlg=document.createElement('dialog'),reading=route==='quiz'&&!checked&&!stagePreview&&session.stage!==1&&!(session.m===1&&level===1&&!choiceKey(current()))
 dlg.className='evDialog';dlg.setAttribute('aria-label',names[k])
 dlg.innerHTML=spread('<b>'+names[k]+'</b>',B('关闭',"this.closest('dialog').close()"))+(reading?'<small>展开资料会记作使用提示。</small>':'')+groups[k].map(j=>trackEntry(c,j,false,reading&&c===4&&i<260&&k===2)).join('')
 if(reading)for(const e of dlg.querySelectorAll('details'))e.addEventListener('toggle',()=>{
  if(e.open&&route==='quiz'&&!checked&&current()===trackAt(c,i)){hint=true;persist()}
 })
 dlg.addEventListener('close',()=>dlg.remove());document.body.append(dlg);dlg.showModal()
}
function trackSingle(c,i){
 const r=trackAt(c,i)
 return B(c===4&&i<260?(i%2?'练英译中':'练中译英'):'单独练习',"begin([db['"+r.id+"']],"+(r.big?2:0)+",'single:"+r.id+"')",'primary')
}
function trackEntry(c,i,practice=false,hide=false){
 const r=trackAt(c,i),term=c===4&&i<260
 const title=term?r.q.split('「')[1]?.split('」')[0]||r.q:r.q
 return '<details class="evEntry"><summary>'+(hide?'查看反向互译':esc(title))+'</summary><small>'+esc(r.chapter)+'</small>'+trackNote(c,i)+'<div class="text">'+esc(r.a)+'</div><small>'+esc(r.source)+'</small>'+(practice?trackLinks(r)+row(trackSingle(c,i)+(term?trackSingle(c,i^1):'')):'')+'</details>'
}
function trackResults(rs,q=''){
 const seen=new Set(),needle=q.trim().toLowerCase()
 const list=rs.filter(r=>{
  const i=evIndex(r),term=r.i===4&&i<260
  if(needle&&![r.q,r.a,r.chapter].some(s=>s.toLowerCase().includes(needle)))return false
  if(!term)return true
  if(seen.has(i>>1))return false
  seen.add(i>>1);return true
 })
 return list.map(r=>trackEntry(r.i,evIndex(r),true)).join('')||'当前范围没有匹配内容。'
}
function trackOptions(s){
 return tracks(s.c).scopes.filter(g=>g.k===s.k&&g.d===s.d).map(g=>'<option value="'+esc(g.name)+'" '+(g===s?'selected':'')+'>'+esc(g.label)+' · '+g.ids.length+'</option>').join('')
}
function trackTools(s,rs){
 const {c,k,d,j}=s,t=tracks(c),term=c===4&&k===2
 const list=t.scopes.filter(g=>g.k===k&&g.d===d&&g.j)
 const entry=g=>B(esc(g.label)+'<small>已练 '+g.ids.filter(i=>evAny(trackAt(c,i),practiced)).length+' / '+g.ids.length+'</small>','enterTrack('+g.key+')',s===g?'sel':'')
 const extra=list.filter(g=>g.extra)
 return '<section class="evTools">'+(term?row(['双向','中译英','英译中'].map((name,n)=>B(name,'enterTrack('+trackKeyFor(c,k,n,j)+')',n===d?'sel':'')).join(''))+'<small>每词两张方向卡。双向练习先中译英，再英译中。优先级参考讲义星号索引与大题关联，用于安排先后，所有词均可练。</small>':'')+
 (extra.length?'<div class="evDirectory"><div>'+extra.map(entry).join('')+'</div></div>':'')+
 '<details class="evDirectory"><summary>按'+(term?'主题':c===4&&k===1?'题型':c===3?'章节与税种':'专题')+'选练 · '+(list.length-extra.length)+' 组</summary><div>'+list.filter(g=>!g.extra).map(entry).join('')+'</div></details>'+
 (rs.some(r=>r.big)?row(B('练分点大题 · '+rs.filter(r=>r.big).length,'begin(subset(pool(),2),2)','primary')):'')+
 '<details><summary>'+(term?'中英词典':'查看题目与关联')+'</summary><input type="search" placeholder="搜索当前范围" aria-label="搜索当前范围" oninput="this.nextElementSibling.innerHTML=trackResults(pool(),this.value)"><div id="evResults">'+trackResults(rs)+'</div></details></section>'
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
  if(id!==['path',p.c,scopeNumber(p.c,p.chapter),+p.priority,1].join(':'))return false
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
const pathData=()=>st.paths?.[trackKey()]||(courseScope(subject,chapter)?evPath(chapter,priority,subject):{marks:{},unlocked:1})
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
 return scopeRows(p.c,p.chapter,p.priority)
}
function shortName(ch,pri){return (ch||'全部章节')+(pri?' · 重点':'')}
function phasePercent(done,total){
 if(!done)return '0%'
 if(done===total)return '100%'
 return Math.max(0.1,Math.min(99.9,Math.round(1000*done/total)/10))+'%'
}
function pathScore(p,rs){
 const units=phaseIds.reduce((s,n)=>s+phaseInfo(p,n,rs).pass,0)
 return phasePercent(units,rs.length*phaseIds.length)
}
// A card can appear in the full course, a chapter and a focus set.
// Merge by canonical card and phase only for summaries, never for unlocking.
function courseProgress(i,rs=mainRows(courses[i])){
 const ids=new Set(rs.map(r=>r.id)),passes=new Set()
 let started=false
 for(const path of Object.values(st.paths||{})){
  if(path.c!==i)continue
  for(const [raw,marks] of Object.entries(path.marks)){
   const alias=folded(i).get(Number(raw.slice(2)))
   const id=alias===undefined?raw:courses[i].rows[alias].id
   if(!ids.has(id))continue
   started=true
   for(const phase of phaseIds)if(marks[phase-1]===3)passes.add(id+':'+phase)
  }
 }
 const done=passes.size,total=rs.length*phaseIds.length
 const score=phasePercent(done,total)
 return {done,total,started,score}
}
function mapProgress(i){
 const rs=mainRows(courses[i]),progress=courseProgress(i,rs)
 if(progress.started)return '<span class="isle-count">闯关 '+progress.score+'</span>'
 const n=rs.filter(r=>evAny(r,practiced)).length
 return n?'<span class="isle-count">已练 '+n+'/'+rs.length+'</span>':''
}
function coursePaths(i){
 const paths=Object.values(st.paths||{}).filter(p=>p.c===i).sort((a,b)=>b.time-a.time)
 const p=courseProgress(i)
 return '<small><b>'+(i===1||i>=3?'主线':'整科')+'闯关 '+p.score+'</b> · '+p.done+' / '+p.total+' 题次</small>'+
 (paths.length?'<small>最近练习范围 · '+esc(shortName(paths[0].chapter,paths[0].priority))+' · '+pathScore(paths[0],pathRows(paths[0]))+'</small>':'')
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
 st.paths[trackKey()]??={c:subject,chapter,priority,marks:structuredClone(p.marks),unlocked:p.unlocked,time:Date.now()}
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
 session.reaction='joy';markStage(r,true,earned);award21();session.ok++;session.pos++;next()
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
 (r.i>=1?field(2,'第二步 · 各点关键词','每个标题下补全条件、例外和后果'):'')+field(1,r.i>=1?'第三步 · 独立复述全文':'第二步 · 展开作答',session.strict?'逐字核对只看这里的完整答案':'补充条件、例外和结论，或口述后自评')+'</div>'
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
 const a=normText([answer[0],r.i>=1?answer[2]:''].join(' ')),b=normText(answer[1]),source=normText(r.a)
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
 if(!answer[0]?.trim()&&!answer[1]?.trim()&&!answer[2]?.trim())return '口述练习 · 请对照原文自评'
 const terms=essayTerms(r)
 return '<b>关键词查漏</b>'+terms.map((keys,i)=>keys.length?'<div class="termGroup"><b>'+['正文已写',r.i>=1?'仅在提纲或要点':'仅在提纲','未匹配'][i]+' · '+keys.length+'</b><br>'+keys.map(k=>'<span>'+esc(k)+'</span>').join('')+'</div>':'').join('')+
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
  const slot=ongoing(courses.indexOf(c)).find(v=>v.slot.startsWith('plan'+today()+(c===courses[1]||courses.indexOf(c)>=3?'-main':'')+':'))
  if(slot){
   const list=slot.ids.slice(slot.pos).map(id=>db[id])
   remaining=Math.max(0,remaining-list.length)
   return {c,slot,list,choices:[],limit:0}
  }
  const days=Math.max(1,Math.ceil((exam(c)-now)/86400000))
  const choices=mainRows(c).filter(r=>planKind(r)>=0&&(due(r)||!evAny(r,answered)))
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
 begin(rs,0,'plan'+today()+(i===1||i>=3?'-main':''))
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
 return box(spread(heading('今日计划'),B('学习足迹与图表',"go('insights')",'primary'),B('章节查漏','gapOpen(Math.max(0,courses.indexOf(nearestExam())))'),B('到期错题 '+all.filter(r=>stat(r).wrong&&due(r)).length,"filter='';reviewTab=1;go('wrong')"),B('课程列表',"go('list')"))+'今日练习 '+n+' / '+st.goal+' 次 · 连续学习 '+streak+' 天'+bar(n,st.goal)+'<small>'+status+' 分科次数从本版开始记录，旧记录仍计入总数。</small>'+grid(plan)+(plans.some(o=>o.c===courses[4])?row('<small>国际私法互译单独练 · 已练 '+tracks(4).areas[2].filter(i=>practiced(trackAt(4,i))).length+' / 260 方向卡</small>'+B('练十个词','wordRound()')):''))+
 box(heading('学习记录')+'近 28 天 · 每格为练习次数<div class="calendar">'+timeline+'</div><p>近七天自评通过率（从更新日起统计）</p>'+days.slice(-7).map(day=>day.slice(-5)+' '+rate(day)).join('　')+'<p>今日有效学习 '+Math.floor((history[today()]?.seconds||0)/60)+' 分钟 · 仅计活跃答题页</p>'+
 grid(courses.map((c,i)=>B('<b>'+c.key+'</b>'+(i===1||i>=3?' · 主线':'')+tally(mainRows(c))+'<small>剩余未练 '+mainRows(c).filter(r=>!evAny(r,practiced)).length+'</small>','openCourse('+i+')','card')).join('')))+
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
function go(n){closeDock();fitting=null;if(n==='quiz'&&route!=='quiz')quizFocus=false;if(n==='course'&&chapter&&!(courseScope(subject,chapter))&&!courses[subject].rows.some(r=>r.chapter===chapter))chapter='';route=n;nav();window.scrollTo(0,0);page.innerHTML=n==='home'?home():'<main>'+({evidence:evDesk,tracks:trackDesk,room:roomPage,topics:topicDesk,bench:workbench,gaps:gapDesk,paperMenu:paperMenu,paper:paperPage,decks:deckList,finder:finderPanel,sprint:sprintDesk,repair:repair,path:pathPage,insights:insightsPage,stats:dashboard,security:()=>securityPage(),admin:()=>adminPage(),list:catalog,course:course,quiz:quiz,wrong:reviewDesk,fav:library,shop:shop,set:settings,read:read,sheet:sheet,done:done}[n])()+'</main>'}
const exam=c=>new Date(c.date+'T'+c.start), due=r=>stat(r).due<=Date.now(), mastered=r=>stat(r).lv>=5
function gameShortcut21(){
 return B(actor21(st.pet,'walk')+'<span><b>'+esc(palName())+'的自习室</b><small>布置 · 换装 · 成长 · 贴纸</small></span>'+icon(6),"roomGo()",'door21')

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
 for(const r of mainRows(courses[i])){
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
  const c=courses[m[1]],ch=(courseScope(+m[1],+m[2])?.name)||c.rows[m[2]]?.chapter||'',important=m[3]==='1'
  const rows=scopeRows(+m[1],ch,important)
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
const growth=scores21();let map=[[12,6,32,29],[51,5,37,33],[6,39,39,26],[56,40,38,28],[24,65,41,25]].map(([x,y,w,h],i)=>{let c=courses[i];return B(mapExtra21(i,growth[i])+mapProgress(i),'openCourse('+i+')','zone','aria-label="'+c.key+'" style="--ax:'+[69,72,88,70,65][i]+'%;--ay:'+[31,34,23,28,14][i]+'%;left:'+x+'%;top:'+y+'%;width:'+w+'%;height:'+h+'%"')}).join('')
return '<div class="home"><div class="map"><i class="wave"></i><i class="wave two"></i>'+seasons21()+map+'</div><aside class="side"><div class="cat"></div>'+gameShortcut21()+'<div>'+spread('<b>'+esc(st.name||'今日复习')+'</b><b>'+count+' / '+st.goal+'</b>')+bar(count,st.goal)+'</div>'+studyTile(next)+
B('今日计划与统计',"go('stats')",'flat')+B('考前冲刺'+(next?'<br><b>'+next.date.slice(5).replace('-','.')+' '+next.key+' '+next.start+'</b>':''),'enterSprint()','next')+'</aside></div>'
}
function catalog(){return box(spread(heading('我的课程'),B('进行中 '+resumeList().length,"go('bench')"),B('随身笔记本','openFinder()'),B('考前冲刺','enterSprint()'),B('今日计划与统计',"go('stats')",'primary'))+'<p class="sub">整科闯关按五关汇总，同一题同一关只计一次。第一关计已读，后四关计独立通过。下方进度条表示已练题数。</p>'+spread('已练 '+all.filter(practiced).length+' · 自由练习满级 '+all.filter(mastered).length+' / '+all.length+'　到期 '+all.filter(due).length,B('复习到期题',"begin(all.filter(due),5,'allDue')"))+grid(courses.map((c,i)=>{return B('<h2>'+c.key+'</h2>'+c.date+'　'+c.start+'–'+c.end+coursePaths(i)+(i===1?'<small>主线 · 概念另计</small>':i===4?'<small>主线 · 互译另计</small>':i===3?'<small>主线 · 同题合并</small>':'')+tally(mainRows(c))+'<br>'+resumeList().filter(v=>v.i===i).length+' 组进行中'+'　错题 '+c.rows.filter(r=>stat(r).wrong).length,'openCourse('+i+')','card')}).join('')))}
function openCourse(i){if(i>=1){subject=i;chapter='';priority=false;return go(i===1?'evidence':'tracks')}let last=recentPath(i);subject=i;chapter=last?.chapter||'';priority=!!last?.priority;go('course')}
const pool=()=>scopeRows(subject,chapter,priority)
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
function course(){let c=courses[subject],rs=pool(),scope=courseScope(subject,chapter)
return box(spread(heading(scope?(subject===1?evNames:tracks(subject).names)[scope.k]:c.key),subject>=1?B(c.key+'自习室','openCourse(subject)','primary'):'',B(subject>=1?'原资料查漏':'章节查漏','gapOpen(subject)'),B('搜题与笔记','openFinder(subject)'),B('课程列表',"go('list')"))+tally(rs)+'　<small>自由练习和闯关分开统计</small><div class="continues">'+continuePanel()+'</div>'+row('<select aria-label="章节" onchange="chapter=this.value;if(subject>=2||courseScope(subject,chapter)?.k===2)priority=false;go(\'course\')">'+evOptions()+'</select>'+[['只练重点',priority,'priority'],['随机顺序',shuffle,'shuffle'],['逐字核对',strict,'strict']].filter(a=>scope?.k!==2||![1,4].includes(subject)||a[2]!=='priority').map(([t,v,k])=>'<label><input type=checkbox '+(v?'checked':'')+' onchange="'+k+'=this.checked;go(\'course\')">'+t+'</label>').join(''))+'<p class="sub">共 '+rs.length+' 题 · 默认按要点自评 · 重点为复习建议</p>'+evTools(rs)+portal(rs)+row(B('易混专项',"go('topics')",'primary')+B(paperNow()?(paperNow().done?'小测结果':'继续小测'):'闭卷小测',"go('paperMenu')")+B('口袋卡',"go('decks')",'primary')+B('连篇填空'+(st.sheets?.[runID(6)]?' · 第'+(st.sheets[runID(6)].order/6+1)+'页':''),"sheetStart()")+B('按讲义顺序阅读',"go('read')")+B('到期复习 '+rs.filter(due).length,"begin(pool().filter(due),5,'due')"))+grid(modes.map((m,i)=>B('<h2>'+m+'</h2><small>'+desc[i]+'</small>'+'本模式已练 '+subset(rs,i).filter(r=>stat(r).modes?.includes(i)).length+' / '+subset(rs,i).length+(slotMap()[runID(i)]?' · 继续':''),'begin(subset(pool(),'+i+'),'+i+')','card',subset(rs,i).length?'':'disabled')).join('')))}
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
return '<section class="item">'+(entry.rated?'<small>已自评 · </small>':'')+'<b>'+esc(r.q)+'</b><div class="text">'+s+(ch&&(!entry.values||entry.updated)?'':maskedText(r.a.slice(pos),words))+'</div>'+B('核对本题','sheetCheck(this)')+'<div hidden><div class="text">'+esc(r.a)+'</div><small>'+esc(r.source)+'</small>'+evLinksBar(r)+(entry.rated?row(B('重新作答','resetSheetItem('+j+')')):row(B('再练','sheetRate(this,'+j+',0)')+B('已会','sheetRate(this,'+j+',2)')))+reportBox(r)+'</div></section>'}).join('')+row((order?B('上一页',"order-=6;go('sheet')"):'')+(order+6<rs.length?B('下一页',"order+=6;go('sheet')",'primary'):B('完成阅读',"go('course')",'primary'))))}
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
function read(){return box(spread(heading(courses[subject].key),B('返回选题',"go('course')"))+pool().map(r=>'<details class="item"><summary>'+esc(r.q)+'</summary><div class="text">'+esc(r.a)+'</div>'+(r.i===1?evNote(evIndex(r)):trackNote(r.i,evIndex(r)))+evLinksBar(r)+esc(r.source)+B('练这题',"begin([db['"+r.id+"']],0,'single:"+r.id+"')")+'</details>').join(''))}
const subset=(rs,m)=>rs.filter(r=>m===2?r.big:m===5?stat(r).wrong:true)
function mix(a){for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const practiced=r=>!!(stat(r).count||stat(r).stageTries||stat(r).read)
function tally(rs){
 const countBy=rs.some(r=>folded(r.i).has(evIndex(r)))?(r,f)=>f(r):evAny
 let n=rs.filter(r=>countBy(r,practiced)).length
 return bar(n,rs.length)+'已练 '+n+' / '+rs.length+' · 其中仅初读 '+(n-rs.filter(r=>countBy(r,answered)).length)+ '　自由练习满级 '+rs.filter(r=>countBy(r,mastered)).length
}
function runID(m,kind='course'){
 return [kind,subject,scopeNumber(subject,chapter),+priority,m].join(':')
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
 return ongoing(subject).map((v,j)=>route==='course'&&courseScope(subject,chapter)&&v.chapter!==chapter?'':spread('<div><b>'+titleRun(v)+'</b> · '+esc(v.label)+'<br><small>已完成 '+v.pos+' / '+v.ids.length+(v.draft?' · 有草稿':'')+(v.shuffle?' · 随机':'')+(v.strict?' · 逐字':'')+'</small></div>',row(B('接着练','resume(ongoing(subject)['+j+'])','primary')+(v.stage?'':B('重开','restart('+j+')','flat'))))).join('')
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
 let label=kind==='words'?'互译十词':kind==='course'?(chapter||'全部章节')+(priority?' · 重点':''):kind.startsWith('plan')?'今日计划':kind.startsWith('single')?'单题':kind.startsWith('fav')?'收藏':kind.startsWith('review')||kind.startsWith('wrong')?'错题本':'到期复习'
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
let t=spread(buddy()+B(session.topic!=null?'易混专项':session.gap?'章节查漏':session.sprint?'冲刺清单':session.stage?'关卡':'返回课程',session.topic!=null?"go('topics')":session.gap?"go('gaps')":session.sprint?'enterSprint('+session.c+')':session.stage?"go('path')":"go('course')",'flat')+'<b>'+titleRun(session)+'　'+n+' / '+session.ids.length+'</b>',row(B(quizFocus?'退出专注':'专注',"quizFocus=!quizFocus;go('quiz')")+B(icon(3)+(s.fav?'已收藏':'收藏'),"toggleFav(this)")))+bar(n-1,session.ids.length)+'<p class="sub">'+courses[r.i].key+' · '+esc(r.chapter)+(r.i===1&&evIndex(r)<116?' · '+evTiers[evTier(evIndex(r))]:r.focus?' · 重点':'')+(stagePreview?' · 原文复习':session.stage===1?' · 阅读':session.strict?' · 逐字':' · 自评')+(session.stage?'':' · Lv.'+level)+'</p>'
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
return box(t+(checked||intro?(r.i===1?evNote(evIndex(r)):trackNote(r.i,evIndex(r))):'')+evLinksBar(r)+reportBox(r)+'<details class="extra"><summary>笔记与出处</summary>'+esc(r.source)+'<textarea oninput="get(current()).note=this.value;save()">'+esc(s.note)+'</textarea></details>')}
function toggleFav(el){let x=get(current());x.fav=!x.fav;el.innerHTML=icon(3)+(x.fav?'已收藏':'收藏');save()}
function grade(g,sheetMode=false){
if(!checked)return;checked=false
let r=current(),x=get(r),pass=g>=2
if(!st.isle?.seeded){trackGrowth21();award21(true);gameData().seeded=true}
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
track21(pass&&!hint);if(session.stage)markStage(r,pass,earned);trackGrowth21();award21();st.coins+=earned;session.pos++;if(sheetMode){save();nav();sheetPal21()}else next();if(!st.quiet&&!session.cards)say((cleared?'巩固成功，已移出错题本':!pass?'留给下一轮再练':x.wrong?(hint?'用过提示，下次试试独立答':'待巩固，到期后再答一次'):'已记录')+(earned?'　贝壳 +'+earned:''))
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

return box(gameShortcut21()+row(Object.entries(tabs21).map(([k,t])=>B(t,"roomGo('"+k+"')")).join('')))+petRoom()+box(heading('贝壳商店')+'<div id="fitting" class="tint" hidden></div>'+'<p>首次练习 +2，独立答对 +3，错题巩固移出 +5，首次掌握 +10，完成每日目标 +30。贝壳只用来换装饰。</p>'+'<p>换肤会改变导航、卡片、按钮、填空和进度条。岛屿原画仍随昼夜变化。</p>'+grid(['随昼夜变化',...colors.slice(1)].map((t,i)=>{
 let owned=!i||st.bag.includes(i)
 return '<div class="sample" data-sample="'+i+'"><b>'+t+'</b><div class="swatch"><i></i><i></i><i></i></div>'+row(B('试穿','fittingRoom('+i+')')+B(st.style===i?'已穿戴':owned?'换上':i*20+' 贝壳兑换','buy('+i+')','primary')+(i&&owned?B('退回 '+i*20+' 贝壳','refund('+i+')','flat'):''))+'</div>'
}).join('')))+medals()}
function buy(i){if(i&&!st.bag.includes(i)){if(st.coins<i*20)return say('贝壳还不够');if(!confirm('花 '+i*20+' 个贝壳兑换「'+colors[i]+'」？可随时退回。'))return;st.coins-=i*20;st.bag.push(i)}st.style=i;save();go('shop')}
function settings(){
return (typeof securityPage==='function'?box(spread(heading('账号与权限'),B('账号安全与管理',"go('security')",'primary'))+'修改密码、找回码、登录设备与岛务管理。'):'')+box(heading('小岛设置')+'<p>日间 06:00–18:00，其他时间为夜景。</p>'+row(['自动','日间','夜景'].map((s,i)=>B(s,'st.theme='+i+';save();go(\'set\')',st.theme===i?'sel':'')).join(''))+'<p></p><label>昵称 <input maxlength=12 value="'+esc(st.name)+'" onchange="st.name=this.value;save()"></label><label>每日目标 <input type=number min=1 max=999 value="'+st.goal+'" onchange="st.goal=Math.max(1,Math.min(999,Math.round(+this.value)));save()"></label><p>陪读岛民</p>'+row(pets.map((p,i)=>B(petArt(i)+p,'st.pet='+i+';save();go(\'set\')',st.pet===i?'sel':'')).join(''))+'<p></p><label>字号 <input type=range min=15 max=26 value="'+(st.size||19)+'" oninput="st.size=+this.value;theme();save()"></label><label>行距 <input type=range min=1.5 max=2.6 step=.1 value="'+(st.line||2)+'" oninput="st.line=+this.value;theme();save()"></label><div class="text">阅读预览　从证明的终点倒推起点。</div><label><input type=checkbox '+(st.quiet?'checked':'')+' onchange="st.quiet=this.checked;save()">关闭鼓励语</label><label><input type=checkbox '+(st.still?'checked':'')+' onchange="st.still=this.checked;theme();save()">关闭动效</label>')+box(heading('学习记录')+'<p>自动同步到当前账号。点击顶部同步状态可检查云端进度。导入会替换本账号的进度。</p>'+row(B('导出记录','backup()','primary')+B('导入记录', "document.getElementById('importer').click()")+'<input hidden id=importer type=file accept=".json" onchange="restore(this.files[0])">')+'<p></p>累计练习 '+Object.values(st.days).reduce((a,b)=>a+b,0)+' 次，学习 '+Object.keys(st.days).length+' 天。')+box(heading('关于题库')+'依据五科课程整理稿制作。易混辨析采用同章或同科原文配对。练习以自评为准，内容未独立核对现行法条。')}
function backup(record=st,label='背背岛记录'){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(record)],{type:'application/json'}));a.download=label+'-'+today()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1500)}
async function restore(file){if(!file)return;try{
let x=JSON.parse(await file.text());if(['line','size','theme','style','pet'].some(k=>x[k]!=null&&!Number.isFinite(x[k]))||x.last&&(!Number.isInteger(x.last.ok)||!Array.isArray(x.last.ids)||x.last.m<0||x.last.m>5||x.last.draft&&(!Number.isInteger(x.last.draft.level)||!Array.isArray(x.last.draft.answer)))||x.version!==1||!x.log||!x.days||!Array.isArray(x.bag)||!Number.isInteger(x.goal)||!Number.isInteger(x.coins)||Object.values(x.days).some(v=>!Number.isInteger(v))||Object.entries(x.log).some(([k,s])=>!Object.hasOwn(db,k)||!s||typeof s!=='object'||['lv','errors','count'].some(f=>s[f]!=null&&!Number.isInteger(s[f])))||x.last&&(!Number.isInteger(x.last.pos)||!Number.isInteger(x.last.m)||!x.last.ids[x.last.pos]||!x.last.ids.every(k=>Object.hasOwn(db,k))))throw Error()
if(!validPaths(x)||x.pet!=null&&(!Number.isInteger(x.pet)||!pets[x.pet]))throw Error()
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
 art+='<g class="eyes21">'
 for(let x of [7,15]){
  if(mood==='joy'){rect(x,13,2,1);rect(x-1,14,1,1);rect(x+2,14,1,1)}
  else if(mood==='rest')rect(x,14,2,1)
  else{rect(x,12,2,3);rect(x,12,1,1,'white')}
 }
 art+='</g>'
 for(let x of [6,16])rect(x,15,2,1,pink)
 if(i===4){rect(10,15,4,1,gold);rect(11,16,2,1,'#f68c36')}
 else{rect(11,15,2,1);rect(10,16,1,1);rect(13,16,1,1)}
 if(hat===1){tile(14,5,7,5,pink);tile(15,4,5,7,pink);rect(15,6,5,3,pink);rect(17,7,1,1,gold)}
 if(hat===2){rect(7,4,10,4);for(let x of [7,11,15])rect(x,2,2,3);rect(8,5,8,2,gold);for(let x of [8,11,14])rect(x,3,2,3,gold);rect(11,5,2,1,pink)}
 return '<svg class="pixelPal" viewBox="0 0 24 22" aria-hidden="true">'+art+'</svg>'
}
function buddy(){
 const state=checked?'read':session?.reaction||'read'
 return B(actor21(st.pet,state),'greet21(this)','extra pal '+(['joy','flag','grad'].includes(state)?'happy':''),'aria-label="'+esc(palName())+'，点一下互动"')
}
function equipPal(i,h){
 if(!pets[i]||!hats[h]||lifetime()<needs[h])return
 st.pet=i;delete suit21(i).head;st.hat=h;save();refreshStall()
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
 '<div class="palRow">'+pets.map((t,i)=>B(petArt(i,i===st.pet?'joy':'',hat)+'<br>'+t,'st.pet='+i+';save();refreshStall()',i===st.pet?'sel':'','aria-pressed="'+(i===st.pet)+'"')).join('')+'</div>'+
 '<p>'+pets[st.pet]+'陪你读书 · 全岛累计练习 '+n+' 次</p>'+row(hats.map((t,h)=>B(t+(n<needs[h]?' · 还差 '+(needs[h]-n)+' 次':''),'equipPal('+st.pet+','+h+')',h===hat?'sel':'',n<needs[h]?'disabled':'')).join(''))+
 '<small>配饰随练习解锁，所有伙伴都能戴。答题时点头像可以互动。</small>')
}
function medals(){return album21()}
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