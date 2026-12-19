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
function expand(c,ok){
 let l=c.l,ids=db.unlocked??=[],used=new Set(ids),target=ok?Math.min(3,(c.level??0)+1):Math.max(0,(c.level??1)-1)
 let available=pool[l].filter(x=>!used.has(x.id)&&!courses[l].some(y=>y.a===x.a))
 if(!available.length)return ''
 const score=x=>(x.topics.includes(c.topic)?0:10)+Math.abs(x.level-target)
 let next=available.sort((a,b)=>score(a)-score(b))[0]
 ids.push(next.id);courses[l].push(next);db.unlocked=ids
 return next.id
}

