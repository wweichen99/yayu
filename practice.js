// Each set pairs a reviewed sentence frame with compatible substitutions.
const pool=[[],[],[]]
function group(l,topics,slots,frames){
 let words=slots.split(';').map(s=>s.split('|'))
 frames.forEach((line,level)=>words.forEach(([zh,w,j],i)=>{
 let [q,a,jy='']=line.split('|')
 pool[l].push({l,id:'p'+l+'-'+pool[l].length,topic:topics.split('/')[0],topics:topics.split('/'),level,q:q.replace('@',zh),a:a.replace('@',w),jy:jy.replace('@',j||''),tip:'试着把「'+zh+'」换成「'+words[(i+1)%words.length][0]+'」，再说一遍。',variant:true})
 }))
}
group(0,'面试沟通/项目介绍','用户反馈|user feedback;数据质量|data quality;项目范围|the project scope;团队协作|teamwork;客户需求|customer needs;产品策略|product strategy;用户研究|user research;风险管理|risk management',[
'能谈谈@吗？|Could we talk about @?',
'你会如何评估@？|How would you assess @?',
'我想举个和@有关的例子。|Let me give you an example related to @.',
'能分享一次@影响你决策的经历吗？|Could you describe a time when @ influenced your decision?'])
group(0,'数据分析','转化率|the conversion rate;留存率|the retention rate;流失率|the churn rate;平均订单金额|the average order value;响应时间|the response time;跳出率|the bounce rate;错误率|the error rate;完成率|the completion rate',[
'我们来看看@。|Let’s look at @.',
'你们怎么计算@？|How do you calculate @?',
'我会比较不同群体的@。|I’d compare @ across segments.',
'在下结论之前，我会确认@是否一直用同一种方式衡量。|Before drawing conclusions, I’d check whether @ was measured consistently.'])
group(0,'职场沟通/日常交流','周一上午|on Monday morning;周二下午|on Tuesday afternoon;周三中午|at noon on Wednesday;周四下班后|after work on Thursday;周五上午|on Friday morning;下周|next week;明天上午|tomorrow morning;今天晚些时候|later today',[
'我们@能聊聊吗？|Can we talk @?',
'我@有空。|I’m available @.',
'我@能再跟你确认一下吗？|Could I check back with you @?',
'如果你方便，我想@再讨论一下这个问题。|If it works for you, I’d like to revisit this issue @.'])
group(1,'咖啡馆/餐厅点单','一杯茶|einen Tee;一杯奶咖|einen Milchkaffee;一杯橙汁|einen Orangensaft;一杯水|ein Glas Wasser;一块蛋糕|ein Stück Kuchen;一个面包卷|ein Brötchen;一份沙拉|einen Salat;一碗汤|eine Suppe',[
'请给我@。|@, bitte.',
'我想点@。|Ich möchte @ bestellen.',
'我还可以要@吗？|Kann ich noch @ haben?',
'我还想要@，请打包。|Ich hätte gern noch @ zum Mitnehmen.'])
group(1,'预约办事/日常交流/租房生活','周一|am Montag;周二|am Dienstag;周三|am Mittwoch;周四|am Donnerstag;周五|am Freitag;明天|morgen;下周|nächste Woche;今天下午|heute Nachmittag',[
'@可以吗？|Geht es @?',
'我@有时间。|Ich habe @ Zeit.',
'您@能给我回电话吗？|Können Sie mich @ zurückrufen?',
'请问我@能亲自过来吗？|Könnte ich @ persönlich vorbeikommen?'])
group(1,'公共交通/超市购物','车站|der Bahnhof|zum Bahnhof;地铁站|die U-Bahn-Station|zur U-Bahn-Station;超市|der Supermarkt|zum Supermarkt;药店|die Apotheke|zur Apotheke;面包店|die Bäckerei|zur Bäckerei;出口|der Ausgang|zum Ausgang;电梯|der Aufzug|zum Aufzug;公交站|die Bushaltestelle|zur Bushaltestelle',[
'@在哪儿？|Wo ist @?',
'@在附近吗？|Ist @ in der Nähe?',
'请问，@离这里远吗？|Ist @ weit von hier entfernt?',
'您能告诉我@在哪儿吗？|Können Sie mir sagen, wo @ ist?'])
group(2,'一起吃饭/购物','可乐|可樂|ho2 lok6;咖啡|咖啡|gaa3 fe1;水|水|seoi2;柠檬茶|檸檬茶|ning4 mung1 caa4;豆浆|豆漿|dau6 zoeng1;橙汁|橙汁|caang2 zap1;热茶|熱茶|jit6 caa4;牛奶|牛奶|ngau4 naai5',[
'我想喝@。|我想飲@。|ngo5 soeng2 jam2 @',
'你喝不喝@呀？|你飲唔飲@呀？|nei5 jam2 m4 jam2 @ aa3',
'我去买@。|我去買@。|ngo5 heoi3 maai5 @',
'要不要我帮你买@？|使唔使我幫你買@呀？|sai2 m4 sai2 ngo5 bong1 nei5 maai5 @ aa3'])
group(2,'约时间/日常问候/日常交流','今天|今日|gam1 jat6;明天|聽日|ting1 jat6;后天|後日|hau6 jat6;今晚|今晚|gam1 maan5;星期一|星期一|sing1 kei4 jat1;星期六|星期六|sing1 kei4 luk6;星期天|星期日|sing1 kei4 jat6;下周|下個禮拜|haa6 go3 lai5 baai3',[
'我@有空。|我@得閒。|ngo5 @ dak1 haan4',
'你@忙吗？|你@忙唔忙呀？|nei5 @ mong4 m4 mong4 aa3',
'我们@一起吃饭吧。|我哋@一齊食飯啦。|ngo5 dei6 @ jat1 cai4 sik6 faan6 laa1',
'你@想不想一起去看电影？|你@想唔想一齊去睇戲呀？|nei5 @ soeng2 m4 soeng2 jat1 cai4 heoi3 tai2 hei3 aa3'])
group(2,'交通出行/在家','家|屋企|uk1 kei2;公司|公司|gung1 si1;学校|學校|hok6 haau6;车站|車站|ce1 zaam6;超市|超市|ciu1 si5;图书馆|圖書館|tou4 syu1 gun2;餐厅|餐廳|caan1 teng1;机场|機場|gei1 coeng4',[
'我在@。|我喺@。|ngo5 hai2 @',
'你还在@吗？|你仲喺@呀？|nei5 zung6 hai2 @ aa3',
'我现在在@。|我而家喺@。|ngo5 ji4 gaa1 hai2 @',
'我到了@就给你打电话。|我一到@就打畀你。|ngo5 jat1 dou3 @ zau6 daa2 bei2 nei5'])
for(const c of pool[1])c.a=c.a[0].toUpperCase()+c.a.slice(1)
// Stable ids: append new families, never renumber existing slots.
function combine(l,slug,topics,left,right,frames,tip){
 const split=s=>s.split(';').map(r=>r.split('|'))
 frames.forEach((line,level)=>split(left).forEach((a,i)=>split(right).forEach((b,j)=>{
 const [q,ans,jy='']=line.split('|').map((s,k)=>s.replace('@',a[k]).replace('#',b[k]))
 pool[l].push({id:'g'+slug+'-'+level+'-'+i+'-'+j,l,level,topic:topics[0],topics,q,a:ans,jy,tip,variant:true})
 })))
}
const time='周一上午|on Monday morning;明天下午|tomorrow afternoon;下周|next week;周五之前|before Friday;午饭后|after lunch;会议结束后|after the meeting;今天晚些时候|later today;周四上午|on Thursday morning'
combine(0,'talk',['职场沟通','日常交流','面试沟通'],'预算|the budget;项目范围|the scope of the project;面试流程|the interview process;时间表|the timeline;下一步|the next steps;测试计划|the test plan;客户反馈|the client’s feedback;报价|the quote',time,[
'我们#聊聊@吧。|Let’s discuss @ #.',
'我们能#一起过一下@吗？|Could we go over @ #?',
'如果你有空，我想#再谈谈@。|If you’re free, I’d like to revisit @ #.',
'你介意#抽出一点时间，和我仔细讨论一下@吗？|Would you mind setting aside some time # to talk through @?'
],'go over 是一起过一遍，talk through 强调仔细讨论。试试用自己的日程重新约时间。')
combine(0,'compare',['数据分析','项目介绍','面试沟通'],'转化率|conversion rates;留存率|retention rates;响应时间|response times;任务完成率|task completion rates;平均订单金额|average order values;退货率|return rates;错误率|error rates;跳出率|bounce rates','地区|region;设备类型|device type;年龄组|age group;月份|month;平台|platform;渠道|channel;客户类型|customer type;国家|country',[
'按#比较一下@。|Compare @ by #.',
'我们能按#细分@吗？|Could we break down @ by #?',
'我会先看看@是否因#而异。|I’d start by checking whether @ vary by #.',
'在解释整体趋势之前，我会先测试@是否因#而显著不同。|Before interpreting the overall trend, I’d test whether @ differ significantly by #.'
],'by 引出分组维度。再解释一句为什么要这样分组。')
const wann='周一|am Montag;周二|am Dienstag;周三|am Mittwoch;周四|am Donnerstag;周五|am Freitag;明天|morgen;后天|übermorgen;下周|nächste Woche'
combine(1,'visit',['预约办事','租房生活','日常交流'],'来取钥匙|den Schlüssel abholen;来取材料|die Unterlagen abholen;来看房|die Wohnung besichtigen;交表格|das Formular abgeben;签合同|den Vertrag unterschreiben;来取包裹|das Paket abholen;补交证明|die Bescheinigung nachreichen;把书还回来|das Buch zurückbringen',wann,[
'我#可以@吗？|Kann ich # @?',
'我想#@。|Ich möchte # @.',
'我能不能#@？|Könnte ich vielleicht # @?',
'请您告诉我，我是否可以#@，好吗？|Könnten Sie mir sagen, ob ich # @ kann?'
],'对比主句里的 Kann ich 和 ob 从句末尾的 kann。把时间换成下周试试。')
combine(1,'shop',['超市购物','咖啡馆','餐厅点单','公共交通'],'一瓶水|eine Flasche Wasser;一杯咖啡|einen Kaffee;一个面包卷|ein Brötchen;一份三明治|ein Sandwich;一块蛋糕|ein Stück Kuchen;一杯茶|einen Tee;一份沙拉|einen Salat;一杯果汁|einen Saft','在这里|hier;在附近|in der Nähe;在车站|am Bahnhof;在市中心|in der Innenstadt;在机场|am Flughafen;在楼下|unten;在那边|da drüben;在拐角附近|um die Ecke',[
'#能买到@吗？|Bekomme ich # @?',
'我#还能买到@吗？|Kann ich # noch @ kaufen?',
'您知道#哪里能买到@吗？|Wissen Sie, wo ich # @ kaufen kann?',
'您能告诉我#哪里还能买到@吗？|Könnten Sie mir sagen, wo ich # noch @ bekommen kann?'
],'注意第四格 einen Kaffee 和 ein Brötchen。另选一种想买的东西问一遍。')
const when='明天|聽日|ting1 jat6;后天|後日|hau6 jat6;今晚|今晚|gam1 maan5;下周|下個禮拜|haa6 go3 lai5 baai3;周六|星期六|sing1 kei4 luk6;周日|星期日|sing1 kei4 jat6;明早|聽朝|ting1 ziu1;周五|星期五|sing1 kei4 ng5'
combine(2,'meet',['约时间','日常交流','交通出行','日常问候'],'喝茶|飲茶|jam2 caa4;看电影|睇戲|tai2 hei3;吃饭|食飯|sik6 faan6;逛街|行街|haang4 gaai1;散步|散步|saan3 bou6;跑步|跑步|paau2 bou6;游泳|游水|jau4 seoi2;爬山|行山|haang4 saan1',when,[
'我#去@。|我#去@。|ngo5 # heoi3 @',
'我们#一起去@吧。|我哋#一齊去@啦。|ngo5 dei6 # jat1 cai4 heoi3 @ laa1',
'你#有没有空和我去@呀？|你#得唔得閒同我去@呀？|nei5 # dak1 m4 dak1 haan4 tung4 ngo5 heoi3 @ aa3',
'如果你#有空，不如我们一起去@吧？|如果你#得閒，不如我哋一齊去@吖？|jyu4 gwo2 nei5 # dak1 haan4 bat1 jyu4 ngo5 dei6 jat1 cai4 heoi3 @ aa1'
],'得閒是有空，不如用来提建议。先单独念时间，再接上活动。')
combine(2,'food',['一起吃饭','在家','购物'],'面包|麵包|min6 baau1;牛奶|牛奶|ngau4 naai5;鸡蛋|雞蛋|gai1 daan6;水果|生果|saang1 gwo2;苹果|蘋果|ping4 gwo2;香蕉|香蕉|hoeng1 ziu1;饼干|餅乾|beng2 gon1;咖啡|咖啡|gaa3 fe1',when,[
'我#买@。|我#買@。|ngo5 # maai5 @',
'你#记得买@呀。|你#記得買@呀。|nei5 # gei3 dak1 maai5 @ aa3',
'你#能帮我买点@吗？|你#可唔可以幫我買啲@呀？|nei5 # ho2 m4 ho2 ji5 bong1 ngo5 maai5 di1 @ aa3',
'如果你#去超市，可以顺便帮我买点@吗？|如果你#去超市，可唔可以順便幫我買啲@呀？|jyu4 gwo2 nei5 # heoi3 ciu1 si5 ho2 m4 ho2 ji5 seon6 bin6 bong1 ngo5 maai5 di1 @ aa3'
],'试着把「幫我」换成「幫佢 bong1 keoi5」，再说一遍。')
const norm=s=>s.toLowerCase().normalize('NFC').replace(/[\p{P}\s]/gu,'')
function valid(x){return x&&[0,1,2].includes(x.l)&&[0,1,2,3].includes(x.level)&&/^w[0-9-]+$/.test(x.id)&&[x.topic,x.q,x.a,x.tip,...(x.l===2?[x.jy]:[])].every(t=>typeof t==='string'&&t.trim()&&t.length<400)}
function register(items){
 const seen=new Set(pool.flat().map(x=>x.id))
 for(const x of items.filter(valid))if(!seen.has(x.id)){seen.add(x.id);pool[x.l].push({...x,topics:[x.topic],variant:true,pack:true})}
}
async function refresh(){
 try{
 const res=await fetch('./packs.json',{cache:'no-store'})
 if(!res.ok)return
 const items=await res.json()
 if(!Array.isArray(items)||!items.every(valid))return
 register(items);db.packs=pool.flat().filter(x=>x.pack);save()
 }catch{}
}
function grow(c,ok){
 const l=c.l,d=deck(),base=c.level??1
 db.history??=[[],[],[]]
 let h=db.history[l];h.push({topic:c.topic,ok});if(h.length>16)h.shift()
 let recent=h.filter(z=>z.topic===c.topic).slice(-4)
 let target=ok?Math.min(3,base+(recent.filter(z=>!z.ok).length>=2?0:1)):Math.max(0,base-1)
 const ids=new Set(db.unlocked||[]),used=new Set(d.map(z=>norm(z.a))),usedQ=new Set(d.map(z=>norm(z.q)))
 let count=d.length-20,weak={}
 for(let z of h)weak[z.topic]=(weak[z.topic]||0)+(z.ok?-1:2)
 let vary=ok&&h.length>=3&&h.slice(-3).every(z=>z.topic===c.topic&&z.ok)
 let best=null,high=-Infinity
 for(let x of pool[l]){
 if(ids.has(x.id)||used.has(norm(x.a))||usedQ.has(norm(x.q)))continue
 let match=x.topics.includes(c.topic)
 let score=(match?(vary?-8:12):0)-4*Math.abs(x.level-target)+Math.min(3,Math.max(0,weak[x.topic]||0))+(x.pack?(count%4===0&&ok?18:1):0)+Math.random()
 if(score>high){best=x;high=score}
 }
 if(!best)return ''
 ;(db.unlocked??=[]).push(best.id);courses[l].push(best)
 return best.id
}
