const $=id=>document.getElementById(id), names=['英语','德语','粤语'], langs=['en-US','de-DE','zh-HK'],key='yayu1'
const paths={leaf:'M12 21v-6Q2 16 2 6q10 0 10 9Q12 3 22 3q0 11-10 12',home:'M3 10L12 3l9 7v11h-6v-7H9v7H3Z',book:'M12 6Q8 3 2 5v15q6-2 10 1 4-3 10-1V5Q16 3 12 6v15',repeat:'M20 10A8 8 0 1 0 19 17M20 4v6h-6M12 8v5l3 2',chart:'M5 20v-6m7 6V4m7 16V9',sound:'M3 9h4l5-5v16l-5-5H3ZM16 8q4 4 0 8m3-11q7 7 0 14',arrow:'M4 12h16m-6-6 6 6-6 6',check:'M4 12l5 5L20 6',mic:'M9 6a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0ZM5 11a7 7 0 0 0 14 0M12 18v4'}
function icon(k,n=21){return '<svg aria-hidden="true" width="'+n+'" height="'+n+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[k]+'"/></svg>'}
function scene(title,sub){return `<div class="scene"><svg aria-hidden="true" viewBox="0 0 340 180">
<path fill="#c4b4fa" d="M-400 132Q-80 113 48 146T340 112V200H-400Z"/><path fill="#b3a0ec" d="M-400 180Q-100 210 115 161T340 143V200H-400Z"/>
<g fill="#fff9ec"><path d="M85 33q5-11 15-8 12-21 27 0 10-2 15 8Z"/><path d="M298 83q3-9 13-9 10-21 26-3 10-5 20 12Z"/></g>
<g fill="#ffe675"><path id="star" d="M164 23q3 12 12 13-10 2-12 13-2-11-12-13 10-2 12-13"/><use href="#star" x="142" y="-4"/><use href="#star" x="-14" y="99"/></g>
<g stroke="#493762" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"><path fill="#fff8ef" d="M197 179q-9-44 36-48 49-8 51 48"/><path fill="none" stroke-width="10" d="M180 105Q170 31 235 31T290 110"/><path fill="#fff8ef" d="M182 87Q174 19 198 46l17 16q20-5 39 0l20-19q19-17 13 46c32 80-133 82-105-2Z"/>
<path fill="#ffb8ba" stroke="none" d="M190 72l-1-20 15 15M266 67l14-15-2 21"/><g fill="#9472ef"><rect x="166" y="87" width="23" height="42" rx="10"/><rect x="282" y="87" width="23" height="42" rx="10"/></g>
<path fill="none" d="M202 99q5 7 11 0m44 0q5 7 11 0m-41 10q4 8 8 0 5 8 9 0"/><path d="M233 103h4l-2 2Z"/><path stroke="#ffb4b6" stroke-width="7" d="M201 111h8m52 0h8"/>
<path fill="#ffdf69" d="M235 155q-24-16-57-16l9 43h96l9-43q-34 0-57 16v25Z"/><g fill="#fff8ef"><ellipse cx="187" cy="163" rx="12" ry="10"/><ellipse cx="284" cy="163" rx="12" ry="10"/></g><path fill="#93d8a6" d="M235 31q-24-4-21-22 21 1 21 22 1-20 20-21 2 18-20 21Z"/></g></svg><section><span>${sub}</span><h2>${title}</h2></section></div>`}
let db={lang:0,log:{},cards:{},extra:[]},storageOK=true
try{Object.assign(db,JSON.parse(localStorage.getItem(key))||{})}catch{storageOK=false}
register(db.packs||[])
for(let id of new Set(db.unlocked||[])){let x=pool.flat().find(v=>v.id===id);if(x)courses[x.l].push(x)}
const modes=['轻松','日常','专注','随机'],targets=[1,5,12,1]
let mode=db.mode||0,step=0,seen=[],draft='',listen=false,started=Date.now()
function resetRound(){step=0;seen=[];started=Date.now()}
function setMode(i){mode=i;db.mode=i;resetRound();save();go(0)}
function choose(){
 let d=deck(),free=d.filter(x=>!seen.includes(x.id)&&x.id!==last),q=queue().filter(x=>free.includes(x)),newOnes=free.filter(x=>!statusOf(x))
 let next=newOnes.find(x=>x.id===db.next?.[db.lang])
 if(mode===3){let choices=q.concat(newOnes);if(!choices.length)choices=free.length?free:d;return choices[Math.floor(Math.random()*choices.length)]}
 let turn=(db.turns?.[db.lang]||0)%3;if(turn!==2&&q.length)return q[0]
 return (turn===2&&next?next:null)||(step%3===2?newOnes.find(x=>!x.variant):null)||next||newOnes[0]||q[0]||free.sort((a,b)=>statusOf(a).due.localeCompare(statusOf(b).due))[0]||d[0]
}
function modeBar(){
 return '<div class="modes">'+modes.map((n,i)=>'<button aria-pressed="'+(i===mode)+'" onclick="setMode('+i+')">'+n+'<small>'+['约 30 秒','约 5 分钟','约 15 分钟','抽一句'][i]+'</small></button>').join('')+'</div>'
}
function plan(){
 return modes[mode]+' · 第 '+(step+1)+' / '+targets[mode]+' 句'
}
function reveal(){draft=$('attempt')?.value.trim()||'';stage=1;render();speak(1)}
function promptBox(c){
 let input=mode===2?'<textarea id="attempt" aria-label="试写答案" placeholder="试着写下来，也可以直接开口" rows="2" maxlength="500" autocomplete="off" spellcheck="false"></textarea>':''
 if(listen&&!stage)return '<div class="prompt">听一遍，试着复述</div><div class="row audio">'+btn(icon('sound')+' 听原句','speak(1)','soft')+btn('慢速','speak(.72)','soft')+'</div><details><summary>提示 · 看中文</summary>'+esc(c.q)+'</details>'+input
 return '<div class="prompt">'+esc(c.q)+'</div>'+(!stage?input:'')
}
function compareDraft(c){
 if(!draft)return ''
 return '<div class="note">'+(norm(c.a)===norm(draft)?'写对了！':'你的写法 · '+esc(draft)+'<br>对照参考句，留意用词和语序。其他表达也可能正确。')+'</div>'
}
function sessionNext(){
 if(step>=targets[mode])resetRound()
 go(0)
}
function finish(c){
 let complete=step>=targets[mode],x=added&&all().find(v=>v.id===added)
 let elapsed=Math.floor((Date.now()-started)/60000)
 return '<div class="panel">'+scene(complete?'这轮完成啦！':'今天已达标',modes[mode]+' · '+step+' / '+targets[mode]+' 句'+(elapsed?' · '+elapsed+' 分钟':''))+'<div class="pad"><h3>'+esc(c.a)+'</h3><p>'+esc(c.q)+'</p><p class="small">'+(due(c)?'已加入复习，稍后再试。':'下次复习 · '+statusOf(c).due)+'</p>'+(x?'<div class="added"><b>新句已加入 · '+esc(x.topic)+'</b><p>'+esc(x.q)+'</p>'+btn('练这句 '+icon('arrow'),'openCard('+all().indexOf(x)+')','purple')+'</div>':'')+btn((complete?'再开一轮':'继续练习')+' '+icon('arrow'),'sessionNext()','primary')+'<div class="center">'+btn('今天就到这里','resetRound();go(3)','purple')+'</div></div></div>'+week()
}
function shelf(){
 const d=deck(),more=d.filter(x=>x.variant).length
 return '<p class="small">已扩充 '+more+' 句 · 可用课程包例句 '+pool[db.lang].filter(x=>x.pack).length+' 句</p><details><summary>新句是怎么选的？</summary>每天首次评价每句时，结合这门语言最近 16 次记录选一句。卡住时优先练短句，顺利时增加难度或换个场景。打开应用时联网检查新课程包。素材用完后仍可复习。</details><input type="search" aria-label="搜索句库" placeholder="搜索中文、原句、场景或粤拼" oninput="filterList(this.value)">'
}
function filterList(query){
 let q=query.trim().toLowerCase()
 $('list').innerHTML=rows(deck().slice().reverse().filter(c=>[c.q,c.a,c.topic,c.jy].join(' ').toLowerCase().includes(q)))||'<p>没找到，可以添加自己的句子。</p>'
}

let added=''
function save(){try{localStorage.setItem(key,JSON.stringify(db))}catch{storageOK=false}}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
function date(n=0){let d=new Date();d.setDate(d.getDate()+n);return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}
let page=0,card,stage=0,last='',timer,recording,stream,url,request=0
const all=()=>courses.flat().concat(db.extra),deck=()=>all().filter(c=>c.l===db.lang),statusOf=c=>db.cards[c.id],due=c=>statusOf(c)?.due<=date(),queue=()=>deck().filter(due).sort((a,b)=>statusOf(a).due.localeCompare(statusOf(b).due))
function btn(label,action,cls=''){return `<button class="${cls}" onclick="${action}">${label}</button>`}
function msg(t){clearTimeout(timer);$('toast').hidden=false;$('toast').textContent=t;timer=setTimeout(()=>$('toast').hidden=true,4500)}
function go(i){if(step>=targets[mode])resetRound();page=i;stage=0;draft="";listen=(mode===2&&step%3===1)||(mode===1&&step===3);card=choose();render();window.scrollTo(0,0)}
function change(l){resetRound();db.lang=l;save();go(page)}
function tabs(){return '<div class="tabs">'+names.map((n,i)=>btn(n,'change('+i+')',db.lang===i?'on':'')).join('')+'</div>'}
function week(){return '<div class="panel pad"><div class="row"><h3>最近 7 天</h3><h3 class="purple" style="text-align:right">'+Array.from({length:7},(_,i)=>!!db.log[date(-i)]).filter(Boolean).length+' 天练习</h3></div><div class="days">'+Array.from({length:7},(_,i)=>{let k=date(i-6),ok=db.log[k];return '<div><div class="day '+(i===6?'today ':'')+(ok?'done':'')+'">'+(ok?icon('check',17):Number(k.slice(-2)))+'</div>'+(i===6?'今天':'日一二三四五六'[(new Date().getDay()+i+1)%7])+'</div>'}).join('')+'</div></div>'}
function lesson(){
let c=card,done=db.log[date()]||0
if(stage===2)return finish(c)
return (!stage?modeBar():'')+'<div class="panel">'+(!stage?scene(done?'再说一句吧':'先说一句吧',plan()):'')+'<div class="pad"><div class="row"><span class="tag">'+esc(c.topic)+'</span>'+btn(stage?'← 遮住答案':'换一句 ↻',stage?'stage=0;render()':'swap()','small')+'</div><div class="small">'+(stage?'试着跟读，再遮住答案说一遍':(due(c)?'到期复习 · ':'')+(listen?'听力 · '+names[c.l]:'用'+names[c.l]+'怎么说？'))+'</div>'+promptBox(c)+(stage?'<div class="answer" lang="'+langs[c.l]+'">'+esc(c.a)+'</div><p class="purple">'+esc(c.jy)+'</p>'+compareDraft(c)+'<div class="row audio">'+btn(icon('sound')+' 听原句','speak(1)','soft')+btn('慢速','speak(.72)','soft')+btn(icon('mic')+' 录音','recordVoice()','soft')+'</div><div id="playback"></div><div class="note">'+esc(c.tip)+'</div><div class="row">'+btn('还要练','rate(false)','soft')+btn('能说了 '+icon('check'),'rate(true)','primary')+'</div>':btn('看答案，跟着说 '+icon('arrow'),'reveal()','primary')+'<div class="center">'+(listen?btn('改看中文','listen=false;render()','purple'):btn(icon('sound',18)+' 先听一下','speak(1)','purple'))+'</div>')+'</div></div>'+(!stage?week():'')
}
function swap(){let d=deck();draft='';card=mode===3?d.filter(x=>x.id!==card.id)[Math.floor(Math.random()*(d.length-1))]:d[(d.indexOf(card)+1)%d.length];render()}
function rate(ok){if(stage!==1)return;let prev=statusOf(card),n=ok?Math.min(5,(prev?.n||0)+(prev?.pass===date()?0:1)):0;added=(!prev||prev.rated!==date())?grow(card,ok):''
if(added){db.next??={};db.next[card.l]=added}
db.cards[card.id]={rated:date(),n,due:date([0,1,3,7,14,30][n]),pass:ok?date():''};db.log[date()]=(db.log[date()]||0)+1;db.turns??=[0,0,0];db.turns[card.l]++;step++;seen.push(card.id);last=card.id;save();stage=2;render();window.scrollTo(0,0)}
function openCard(i){if(step>=targets[mode])resetRound();listen=false;draft='';card=all()[i];page=0;stage=0;render();window.scrollTo(0,0)}
function rows(d){let index=new Map(all().map((c,i)=>[c.id,i]));return d.map(c=>btn('<span>'+esc(c.q)+'<br><span class="small">'+esc(c.topic)+' · '+(!statusOf(c)?'未练习':due(c)?'待复习':'下次 '+statusOf(c).due)+'</span></span>'+icon('arrow',18),'openCard('+index.get(c.id)+')','line')).join('')}
function library(){return '<div class="panel pad"><h2>我的句库 · '+deck().length+'</h2>'+shelf()+'<details><summary>＋ 添加自己的句子</summary><form onsubmit="add(event)"><input name="q" required maxlength="160" placeholder="中文意思"><textarea name="a" required maxlength="300" placeholder="'+names[db.lang]+'原句"></textarea><input name="tip" maxlength="180" placeholder="用法或粤拼（选填）"><button class="primary">保存并练习</button></form></details><div id="list">'+rows(deck().slice().reverse().filter(c=>c.custom).concat(courses[db.lang].slice(20).reverse(),courses[db.lang].slice(0,20)))+'</div></div>'}
function add(e){e.preventDefault();let f=new FormData(e.target),q=f.get('q').trim(),a=f.get('a').trim();if(!q||!a)return msg('请填好中文和原句');db.extra.push({l:db.lang,id:'x'+db.extra.length,custom:true,topic:'我的句子',q,a,tip:f.get('tip')||'换一个关键词，再说一次。',jy:''});save();openCard(all().length-1)}
function review(){return '<div class="panel pad"><h2>待复习 · '+queue().length+'</h2><p class="small">能说出来的句子，隔 1、3、7、14、30 天再练。选「还要练」的句子会留在这里。</p>'+(rows(queue())||'<p>这门语言今天没有到期的句子。</p>'+btn('练一句','go(0)','primary'))+'</div>'}
function stats(){return week()+'<div class="panel pad"><h2>累计练习 '+Object.keys(db.log).length+' 天</h2><p class="small">每天任意一种语言练一句就达标。中断后随时可以继续。</p>'+names.map((n,i)=>{let d=all().filter(c=>c.l===i),num=d.filter(statusOf).length;return '<div class="row"><b>'+n+'</b><span class="small">已练 '+num+' / '+d.length+' 句 · 待复习 '+d.filter(due).length+'</span></div><progress value="'+num+'" max="'+d.length+'"></progress><p></p>'}).join('')+'<details><summary>使用与隐私</summary>芽语 2.0 · 记录和自加句子只保存在当前浏览器或主屏幕应用中，清除网站数据会丢失。录音仅供本次回听。朗读使用系统语音服务，可能需要联网。粤语需设备提供香港粤语语音。</details></div>'}
function render(){stopAudio();$('app').innerHTML='<header><div class="purple">'+icon('leaf',30)+' 芽语</div>'+btn(icon(db.log[date()]?'check':'chart',17)+(db.log[date()]?' 今日已达标':' 今日 0 / 1'),'go(3)')+'</header>'+(!storageOK?'<p>无法保存进度，请允许本地存储。</p>':'')+(page===3?'':tabs())+[lesson,review,library,stats][page]();$('nav').innerHTML=['今日','复习','句库','足迹'].map((n,i)=>btn(icon(['home','repeat','book','chart'][i])+n,'go('+i+')',page===i?'on':'')).join('')}
function speak(rate){if(!window.speechSynthesis)return msg('设备暂不支持朗读');let s=speechSynthesis;s.cancel();let u=new SpeechSynthesisUtterance(card.a),l=card.l,v=s.getVoices(),lang=langs[l],voice=v.find(x=>x.lang.replace('_','-').toLowerCase()===lang.toLowerCase())||v.find(x=>l===2?/^yue/i.test(x.lang):x.lang.startsWith(lang.slice(0,2)));if(l===2&&!voice)return msg('未找到粤语语音，请在设备中添加香港粤语后重试');u.lang=lang;if(voice)u.voice=voice;u.rate=rate;u.onerror=e=>{if(!['interrupted','canceled'].includes(e.error))msg('朗读不可用，请检查设备语音和音量')};s.speak(u)}
function stopAudio(){request++;window.speechSynthesis?.cancel();if(recording?.state==='recording')recording.stop();stream?.getTracks().forEach(t=>t.stop());if(url)URL.revokeObjectURL(url);recording=stream=url=null}
async function recordVoice(){if(recording?.state==='recording'){recording.stop();return}stopAudio();let r=request,box=$('playback');box.innerHTML='正在请求麦克风…';try{let mic=await navigator.mediaDevices.getUserMedia({audio:true});if(r!==request){mic.getTracks().forEach(t=>t.stop());return}stream=mic;let m=recording=new MediaRecorder(mic),chunks=[];m.ondataavailable=e=>chunks.push(e.data);m.onstop=()=>{mic.getTracks().forEach(t=>t.stop());if(request!==r)return;url=URL.createObjectURL(new Blob(chunks,{type:m.mimeType}));box.innerHTML='<p class="small">听听自己的声音</p><audio controls src="'+url+'"></audio>'};m.start();box.innerHTML=btn('● 停止并回听（最长 30 秒）','recordVoice()','soft');setTimeout(()=>{if(m.state==='recording')m.stop()},30000)}catch{if(r===request){stopAudio();box.textContent='无法录音，请允许麦克风访问，或直接开口跟读。'}}}
let activeDate=date();document.addEventListener('visibilitychange',()=>{if(!document.hidden&&activeDate!==date()){activeDate=date();resetRound();refresh();go(0)}});window.addEventListener('pagehide',stopAudio);window.speechSynthesis?.getVoices();go(0);refresh();if(typeof navigator!=='undefined'&&navigator.serviceWorker)navigator.serviceWorker.register('./sw.js').catch(()=>{})
