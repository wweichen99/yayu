const courses=[`面试沟通|我能先确认一下你说的“成功”指什么吗？|Could I clarify what you mean by success?|clarify 用来确认含义。把 success 换成 impact。
项目介绍|我的研究关注人们在压力下如何做决定。|My research focused on how people make decisions under pressure.|用 focused on 介绍你研究的另一个问题。
数据分析|结果显示出一种趋势，但样本太小，还无法下定论。|The results suggest a trend, but the sample is too small to draw firm conclusions.|suggest 比 prove 更谨慎。试着说出另一项局限。
职场沟通|我想先权衡一下利弊，再给出建议。|I'd like to weigh the trade-offs before making a recommendation.|说说速度和准确率之间的取舍。
面试沟通|我没有现成的答案，但可以讲讲我的思路。|I don't have an answer off the top of my head, but I can walk you through my reasoning.|off the top of my head 指不查资料、当场回答。
项目介绍|最难的部分是把模糊的需求变成可测试的东西。|The hardest part was turning vague requirements into something we could test.|用 The hardest part was + 动词 ing 讲一个真实难点。
数据分析|第一步，我会检查有没有缺失值或重复记录。|I'd start by checking for missing values or duplicate records.|用 I'd start by 说出排查问题的第一步。
职场沟通|我们能先就范围达成一致，再确定截止日期吗？|Can we agree on the scope before committing to a deadline?|commit to 表示作出承诺。试着换成具体日期。
面试沟通|入职头三个月，怎样才算表现出色？|What would success look like in the first three months?|把时间改为第一年。
职场沟通|如果我理解得没错，当前优先考虑的是准确率。|If I understand you correctly, accuracy is the priority right now.|把 accuracy 换成 reliability。
数据分析|我会按地区细分结果，看看这种规律是否还成立。|I'd break the results down by region to see if the pattern holds.|把 region 换成 age group。
日常交流|我最近一直想找你聊聊。|I've been meaning to catch up with you.|用 I've been meaning to 说一件一直想做的事。
面试沟通|能举例说说这个团队最近应对的一个挑战吗？|Could you give me an example of a challenge the team has faced recently?|试着追问团队是怎么解决的。
职场沟通|方便的话，我们能把会议推迟半小时吗？|Would it be possible to push the meeting back by half an hour?|push back 是推迟，提前可以用 bring forward。
项目介绍|回头看，我会更早让用户参与进来。|In hindsight, I would have involved users earlier.|用 would have + 过去分词复盘一次选择。
数据分析|我们怎么排除季节性因素的影响？|How can we rule out the effects of seasonality?|把 seasonality 换成 selection bias。
日常交流|我这周时间很灵活，你定个方便的时间吧。|I'm pretty flexible this week, so feel free to pick a time that works for you.|把 this week 换成一个具体的下午。
职场沟通|我会查清楚，明天下班前回复你。|I'll look into it and get back to you by the end of the day tomorrow.|用 by 表示最晚回复时间。
面试沟通|这个岗位最吸引我的是能直接接触用户。|What draws me to this role is the chance to work directly with users.|用 What draws me to this role is 说自己的动机。
职场沟通|我理解你的观点，不过我担心时间安排。|I see your point, but I'm concerned about the timeline.|把 timeline 换成你真正担心的问题。`,
`咖啡馆|我想要一杯燕麦奶咖啡。|Ich hätte gern einen Kaffee mit Hafermilch.|Ich hätte gern … 是礼貌点单的说法。换成 einen Tee。
日常交流|您能说慢一点吗？|Könnten Sie bitte etwas langsamer sprechen?|对朋友说 Kannst du bitte etwas langsamer sprechen?
超市购物|我可以刷卡吗？|Kann ich mit Karte zahlen?|mit Karte 表示刷卡，现金是 bar。
预约办事|我想约个时间。|Ich möchte einen Termin vereinbaren.|补上时间，比如 für nächste Woche。
公共交通|这趟车到中央火车站吗？|Fährt diese Bahn zum Hauptbahnhof?|换成 zum Marienplatz 试试。
租房生活|我家的暖气坏了。|Meine Heizung funktioniert nicht.|把 Meine Heizung 换成 Mein Internet。
预约办事|我需要带哪些材料？|Welche Unterlagen muss ich mitbringen?|情态动词 muss 搭配句末的 mitbringen。
日常交流|您可以再说一遍吗？|Könnten Sie das bitte wiederholen?|把重复改成写下来，用 aufschreiben。
咖啡馆|请打包带走。|Zum Mitnehmen, bitte.|在这里吃可以说 Zum Hieressen, bitte.
超市购物|请问，燕麦奶在哪儿？|Entschuldigung, wo finde ich Hafermilch?|把 Hafermilch 换成 Reis 或 Eier。
公共交通|我在哪儿换车？|Wo muss ich umsteigen?|加上目的地，比如 zum Flughafen。
租房生活|您什么时候能过来？|Wann können Sie vorbeikommen?|试着改问您明天能过来吗。
预约办事|我可以改一下预约时间吗？|Kann ich meinen Termin verschieben?|改到星期五可以加 auf Freitag。
日常交流|我只会说一点德语。|Ich spreche nur ein bisschen Deutsch.|加一句 Sprechen Sie Englisch?
餐厅点单|我们想分开结账。|Wir möchten getrennt zahlen.|一起付款用 zusammen。
超市购物|不用袋子，谢谢。|Nein danke, ich brauche keine Tüte.|Tüte 是阴性名词，否定用 keine。
预约办事|我十点有预约。|Ich habe um zehn Uhr einen Termin.|把十点改成下午两点 vierzehn Uhr。
日常交流|我住在慕尼黑，正在找工作。|Ich wohne in München und suche eine Stelle.|换成你的职业方向，比如 eine Stelle im IT-Bereich。
公共交通|下一班地铁什么时候来？|Wann kommt die nächste U-Bahn?|换成下一班公交车 der nächste Bus。
餐厅点单|请给我看一下菜单好吗？|Kann ich bitte die Speisekarte haben?|把菜单换成账单 die Rechnung。`,
`日常问候|你吃饭了吗？|你食咗飯未呀？|nei5 sik6 zo2 faan6 mei6 aa3|咗表示动作完成，未用来问做了没有。
一起吃饭|你想吃什么？|你想食咩呀？|nei5 soeng2 sik6 me1 aa3|把食换成飲 jam2，问想喝什么。
约时间|你今天有空吗？|你今日得唔得閒呀？|nei5 gam1 jat6 dak1 m4 dak1 haan4 aa3|把今日换成聽日 ting1 jat6。
日常交流|麻烦你再说一遍。|唔該你再講一次。|m4 goi1 nei5 zoi3 gong2 jat1 ci3|唔該可以用来请人帮忙。
交通出行|我快到了。|我就快到喇。|ngo5 zau6 faai3 dou3 laa3|就快表示快要。注意句末的喇。
一起吃饭|我想喝奶茶。|我想飲奶茶。|ngo5 soeng2 jam2 naai5 caa4|把奶茶换成水 seoi2。
日常交流|我听不懂。|我聽唔明。|ngo5 teng1 m4 ming4|看不懂可以说睇唔明 tai2 m4 ming4。
在家|我回来了。|我返嚟喇。|ngo5 faan1 lai4 laa3|返嚟是回来。试着不看粤拼说一次。
约时间|我们几点见？|我哋幾點見呀？|ngo5 dei6 gei2 dim2 gin3 aa3|我哋是我们。回答可以说三點見 saam1 dim2 gin3。
一起吃饭|这个很好吃！|呢個好好食呀！|ni1 go3 hou2 hou2 sik6 aa3|好食是好吃，第一个好表示很。
购物|这个多少钱？|呢個幾多錢呀？|ni1 go3 gei2 do1 cin2 aa3|换成嗰個 go2 go3，问那个多少钱。
交通出行|你现在在哪儿？|你而家喺邊度呀？|nei5 ji4 gaa1 hai2 bin1 dou6 aa3|而家是现在，喺表示在。
在家|我今天有点累。|我今日有啲攰。|ngo5 gam1 jat6 jau5 di1 gui6|把攰换成肚餓 tou5 ngo6。
日常交流|没关系，慢慢来。|唔緊要，慢慢嚟。|m4 gan2 jiu3 maan6 maan6 lai4|把两小句分开各说一次。
约时间|等我一下。|等我一陣。|dang2 ngo5 jat1 zan6|一陣是一会儿。
在家|早点休息吧。|早啲唞啦。|zou2 di1 tau2 laa1|唞表示休息。试着说晚安再加这一句。
一起吃饭|麻烦结账。|唔該，埋單。|m4 goi1 maai4 daan1|埋單就是结账。
日常交流|你能说慢一点吗？|你可唔可以講慢啲呀？|nei5 ho2 m4 ho2 ji5 gong2 maan6 di1 aa3|可唔可以用来提出请求。
约时间|我们一起去吧！|我哋一齊去啦！|ngo5 dei6 jat1 cai4 heoi3 laa1|一齊表示一起。把去换成食飯。
日常问候|明天见！|聽日見！|ting1 jat6 gin3|把聽日换成一陣 jat1 zan6，表示一会儿见。`].map((s,l)=>s.split('\n').map((r,i)=>{let [topic,q,a,...rest]=r.split('|');return {id:l+'-'+i,l,topic,q,a,tip:rest.pop(),jy:rest[0]||''}}))
