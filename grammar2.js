// 文法加強 20 課。題目格式和 grammar.js 相同；s 是階段，載入後依階段排序。
window.GRAMMAR.push(
{id:'g31',s:1,t:'There is 與 There are',k:'說「有」某個東西在某處，用 There is / are，不用 have。',f:['There is ＋ 單數或不可數名詞','There are ＋ 複數名詞','問句：Is there …? / Are there …?'],d:'中文說「桌上有一本書」，英文不是桌子擁有書，所以不用 has。be 動詞看後面第一個名詞是單數還是複數來決定。',ex:[['There is a printer on the desk.','桌上有一台印表機。'],['There are two banks near here.','這附近有兩家銀行。'],['Is there any milk left?','還有牛奶嗎？']],bad:['There have many people in the shop.','There are many people in the shop.','「某處有」用 there are，there have 是中文直翻。'],q:`
C|There ___ a meeting room on the second floor.|is;are;has;have|二樓有一間會議室。|後面是單數 a meeting room，用 is。
C|There ___ many customers this morning.|were;was;had;have|今天早上有很多顧客。|customers 是複數，而且是過去的事，用 were。
C|___ there any seats left?|Are;Is;Have;Do|還有座位嗎？|seats 是複數，問句把 are 移到前面。
C|There is some ___ in the glass.|water;waters;bottles;cups|杯子裡有一些水。|There is 後面接單數或不可數名詞，water 不可數。
C|There ___ be a sale next week.|will;is;are;has|下星期會有特賣。|未來式是 There will be。
C|There isn't ___ paper in the printer.|any;some;many;a|印表機裡沒有紙了。|否定句用 any。paper 不可數，不能用 many。
O|There are / three new students / in our class.|我們班有三位新同學。|先說 There are，再說人，最後說地點。
O|Is there / a post office / near the station?|車站附近有郵局嗎？|問句用 Is there 開頭。`},
{id:'g32',s:1,t:'冠詞 a、an、the',k:'第一次提到用 a / an；雙方都知道是哪一個，用 the。',f:['a ＋ 子音開頭的發音','an ＋ 母音開頭的發音','the ＋ 說過的、唯一的、最高級'],d:'a 和 an 看的是「發音」，不是字母。hour 的 h 不發音，所以是 an hour。university 開頭發 ju，所以是 a university。',ex:[['I bought a bag. The bag is blue.','我買了一個包包。那個包包是藍色的。'],['It takes an hour.','要花一個小時。'],['The sun is very strong today.','今天太陽很大。']],bad:['She is engineer.','She is an engineer.','說職業時，單數名詞前面要有 a 或 an。'],q:`
C|He waited for ___ hour.|an;a;the one;one of|他等了一個小時。|hour 的 h 不發音，開頭是母音，用 an。
C|She studies at ___ university in Taipei.|a;an;some;any|她在台北的一所大學念書。|university 開頭發 ju，是子音，用 a。
C|I saw a cat. ___ cat was black.|The;A;An;Some|我看到一隻貓。那隻貓是黑色的。|第二次提到，已經知道是哪一隻，用 The。
C|This is ___ best restaurant in town.|the;a;an;some|這是鎮上最好的餐廳。|最高級前面用 the。
C|My father is ___ engineer.|an;a;the;some|我爸爸是工程師。|職業前面要冠詞，engineer 是母音開頭。
C|Could you open ___ window, please?|the;a;an;some of|可以請你打開窗戶嗎？|雙方都知道是房間裡的那扇窗，用 the。
O|I need / an umbrella / because it is raining.|我需要一把雨傘，因為正在下雨。|umbrella 是母音開頭，用 an。
O|The moon / goes around / the earth.|月亮繞著地球轉。|世界上唯一的東西，前面用 the。`},
{id:'g33',s:1,t:'疑問詞問句',k:'疑問詞放最前面，後面照一般問句的順序。',f:['疑問詞 ＋ be 動詞 ＋ 主詞?','疑問詞 ＋ do / does / did ＋ 主詞 ＋ 原形?','Who / What 當主詞：直接接動詞'],d:'who 問人、what 問事物、when 問時間、where 問地點、why 問原因、which 問哪一個、whose 問誰的、how 問方法或程度。這也是多益聽力 Part 2 的關鍵。',ex:[['Where do you live?','你住在哪裡？'],['How often do you exercise?','你多久運動一次？'],['Who called me?','誰打電話給我？']],bad:['Where you work?','Where do you work?','一般動詞的問句需要 do 或 does 幫忙。'],q:`
C|___ does the store open? At nine.|When;Where;Who;Which|這家店幾點開門？九點。|回答是時間，用 When。
C|___ bag is this? It is mine.|Whose;Who;Which one;Where|這是誰的包包？是我的。|回答 mine 是「我的」，問句用 Whose。
C|How ___ does it take to get there?|long;often;far;many|到那裡要多久？|問花多少時間用 How long。How often 問頻率。
C|___ did you go to the doctor? Because I was sick.|Why;When;Where;How|你為什麼去看醫生？因為我生病了。|回答是 Because，用 Why。
C|What time ___ your brother get up?|does;is;do;has|你哥哥幾點起床？|get up 是一般動詞，主詞是單數，用 does。
C|Who ___ this cake?|made;did make;make did;did made|誰做了這個蛋糕？|Who 就是主詞，直接接動詞，不加 did。
O|How much / does / this jacket / cost?|這件外套多少錢？|How much 後面是一般問句的順序。
O|Where / did you buy / those shoes?|你在哪裡買了那雙鞋？|用了 did，後面的 buy 就用原形。`},
{id:'g34',s:1,t:'祈使句與提議',k:'叫別人做事，直接用原形動詞開頭。',f:['原形動詞 ＋ …','Don\'t ＋ 原形動詞','Let\'s ＋ 原形 / Why don\'t we ＋ 原形?'],d:'祈使句省略了主詞 you。加上 please 比較客氣。提議一起做某事，用 Let\'s 開頭。',ex:[['Turn left at the bank.','在銀行左轉。'],['Don\'t touch the screen.','不要碰螢幕。'],['Let\'s take a break.','我們休息一下吧。']],bad:['Let\'s to go home.','Let\'s go home.','Let\'s 後面直接接原形，不加 to。'],q:`
C|___ quiet in the library, please.|Be;Is;Are;Being|在圖書館請保持安靜。|祈使句用原形，be 動詞的原形就是 Be。
C|___ forget to lock the door.|Don't;Not;No;Doesn't|別忘了鎖門。|否定的祈使句用 Don't 開頭。
C|Let's ___ a taxi.|take;to take;taking;took|我們搭計程車吧。|Let's 後面接原形動詞。
C|Why don't we ___ a movie tonight?|watch;watching;to watch;watched|我們今晚何不看場電影？|Why don't we 後面接原形。
C|Please ___ your name at the bottom.|sign;signs;signing;to sign|請在最下面簽名。|Please 後面接原形動詞。
C|Let's ___ late.|not be;don't be;not to be;aren't|我們不要遲到。|Let's 的否定是 Let's not 加原形。
O|Turn off / the lights / before you leave.|離開之前請關燈。|動詞片語開頭，時間放後面。
O|Don't / leave your bag / on the seat.|不要把包包留在座位上。|Don't 加原形，再接受詞和地點。`},
{id:'g35',s:1,t:'some、any、every 與 another',k:'先看是肯定、否定還是疑問，再看後面是單數還是複數。',f:['some 肯定句；any 否定句、疑問句','every / each ＋ 單數名詞','another ＋ 單數；other ＋ 複數；the other 剩下的那一個'],d:'someone、anything、nobody 這類字一律當單數。兩個東西時，一個是 one，剩下的是 the other。',ex:[['I don\'t have any questions.','我沒有任何問題。'],['Everyone is here.','大家都到了。'],['One is red, and the other is blue.','一個是紅色，另一個是藍色。']],bad:['Everybody are happy.','Everybody is happy.','everybody 雖然指很多人，文法上是單數。'],q:`
C|Would you like ___ cup of tea?|another;other;others;the others|你要再來一杯茶嗎？|後面是單數 cup，「再一個」用 another。
C|Someone ___ waiting for you.|is;are;were;be|有人在等你。|someone 當單數，用 is。
C|We don't have ___ eggs.|any;some;no;every|我們沒有蛋了。|否定句用 any。no 會變成雙重否定。
C|Every ___ must wear a badge.|visitor;visitors;of visitors;visitor's|每位訪客都必須戴名牌。|every 後面接單數名詞。
C|I have two sisters. One is a nurse, and ___ is a teacher.|the other;another;other;others|我有兩個姊姊，一個是護理師，另一個是老師。|兩個之中剩下的那一個，用 the other。
C|There is ___ wrong with my phone.|something;someone;anyone;some|我的手機有點問題。|指事物用 something。
O|Nobody / knows / the answer.|沒有人知道答案。|nobody 當單數，know 要加 s。
O|Do you have / any other / colors?|你們有其他顏色嗎？|疑問句用 any，other 後面接複數。`},
{id:'g36',s:2,t:'used to 與 be used to',k:'used to ＋ 原形是「以前常」；be used to ＋ V-ing 是「習慣於」。',f:['used to ＋ 原形：以前常做，現在不做','be used to ＋ 名詞 / V-ing：習慣','get used to ＋ 名詞 / V-ing：變得習慣'],d:'差別在前面有沒有 be 動詞。有 be 或 get 時，to 是介系詞，後面要接名詞或 V-ing。',ex:[['I used to live in Tainan.','我以前住在台南。'],['She is used to getting up early.','她習慣早起。'],['You will get used to it.','你會習慣的。']],bad:['I am used to work at night.','I am used to working at night.','be used to 的 to 是介系詞，後面接 V-ing。'],q:`
C|He used to ___ a lot of coffee.|drink;drinking;drank;drinks|他以前常喝很多咖啡。|used to 後面接原形，表示以前的習慣。
C|She is used to ___ in a noisy office.|working;work;worked;works|她習慣在吵鬧的辦公室工作。|is used to 後面接 V-ing。
C|There ___ to be a park here.|used;is used;uses;using|這裡以前有一座公園。|There used to be 是「以前有」。
C|It took me a month to get used to ___ on the right.|driving;drive;drove;driven|我花了一個月才習慣靠右開車。|get used to 後面接 V-ing。
C|Did you ___ to play the piano?|use;used;using;be used|你以前常彈鋼琴嗎？|前面有 Did，used 要變回 use。
C|I am not used to ___ weather.|cold;coldly;be cold;the coldest of|我不習慣寒冷的天氣。|be used to 後面接名詞 cold weather。
O|My grandfather / used to be / a taxi driver.|我爺爺以前是計程車司機。|used to 加原形 be。
O|I am used to / eating lunch / alone.|我習慣一個人吃午餐。|am used to 後面接 eating。`},
{id:'g37',s:2,t:'現在完成進行式',k:'從過去開始，一直做到現在還在做。',f:['have / has been ＋ V-ing','for ＋ 一段時間；since ＋ 起點','How long have you been V-ing?'],d:'現在完成式重點在「做完了」或「有過經驗」，完成進行式重點在「一直做，還沒停」。know、like、own 這類狀態動詞不用進行式。',ex:[['I have been waiting for an hour.','我已經等了一個小時。'],['It has been raining since Monday.','從星期一起一直在下雨。'],['How long have you been learning English?','你學英文多久了？']],bad:['I am waiting here for two hours.','I have been waiting here for two hours.','有 for two hours 表示持續到現在，要用完成進行式。'],q:`
C|She has been ___ on the phone for an hour.|talking;talked;talk;talks|她已經講了一個小時的電話。|has been 後面接 V-ing，表示一直持續。
C|They have been working here ___ 2020.|since;for;from;in|他們從 2020 年起在這裡工作。|2020 是起點，用 since。
C|We have been driving ___ three hours.|for;since;during;at|我們已經開了三小時的車。|三小時是一段時間，用 for。
C|How long ___ you been learning English?|have;are;do;did|你學英文多久了？|been 前面要有 have。
C|I have ___ him for ten years.|known;been knowing;know;been known|我認識他十年了。|know 是狀態動詞，不用進行式，用 have known。
C|It ___ raining since this morning.|has been;is;was;has|從今天早上就一直在下雨。|since 表示從過去到現在，用 has been 加 V-ing。
O|He has been / looking for a job / since May.|他從五月起一直在找工作。|has been 加 V-ing，時間放最後。
O|How long / have you been / waiting here?|你在這裡等多久了？|How long 開頭，have 移到主詞前。`},
{id:'g38',s:2,t:'給誰什麼：授與動詞',k:'give 人 物，或 give 物 to 人；buy 物 for 人。',f:['give / send / show / tell ＋ 人 ＋ 物','give / send / show ＋ 物 ＋ to ＋ 人','buy / make / get ＋ 物 ＋ for ＋ 人'],d:'兩種說法意思一樣，只是順序不同。人放後面時才需要介系詞。東西是代名詞 it 或 them 時，只能用第二種：give it to me。',ex:[['Please send me the file.','請把檔案寄給我。'],['Please send the file to me.','請把檔案寄給我。'],['He bought a cake for us.','他買了蛋糕給我們。']],bad:['Please explain me the rule.','Please explain the rule to me.','explain 不能直接接人，要用 explain 事 to 人。'],q:`
C|Can you show ___ your ticket?|me;to me;I;for me|可以給我看你的票嗎？|show 人 物，人直接放動詞後面。
C|I sent an email ___ the manager.|to;for;at;with|我寄了一封電子郵件給經理。|send 物 to 人。
C|My mother made a cake ___ me.|for;to;at;of|我媽媽做了一個蛋糕給我。|make 物 for 人。
C|Please give ___.|it to me;me it to;to me it;it me for|請把它給我。|東西是 it 時，只能用 give it to me。
C|She explained the problem ___ us.|to;for;at;on|她向我們說明了問題。|explain 事 to 人。
C|He told ___ a funny story.|us;to us;for us;we|他跟我們講了一個有趣的故事。|tell 後面直接接人，用受格 us。
O|The waiter / brought us / some water.|服務生拿了一些水給我們。|bring 人 物。
O|I bought / a gift / for my friend.|我買了禮物給朋友。|buy 物 for 人。`},
{id:'g39',s:2,t:'to V 與 V-ing 意思不同',k:'to V 多半是「還沒做、要去做」；V-ing 多半是「做過、正在做」。',f:['remember / forget to V：記得、忘記去做','remember / forget V-ing：記得、忘記做過','stop to V 停下來去做；stop V-ing 停止做'],d:'try to V 是「努力去做」，try V-ing 是「試試看」。把 to 想成箭頭，指向還沒發生的事。',ex:[['Remember to call me.','記得打電話給我。'],['I remember meeting her.','我記得見過她。'],['He stopped smoking.','他戒菸了。']],bad:['Don\'t forget locking the door.','Don\'t forget to lock the door.','提醒對方還沒做的事，用 to V。'],q:`
C|Don't forget ___ the lights when you leave.|to turn off;turning off;turn off;turned off|離開時別忘了關燈。|還沒做的事，用 to V。
C|I remember ___ this movie before.|seeing;to see;see;saw|我記得以前看過這部電影。|已經做過的事，用 V-ing。
C|The doctor told him to stop ___.|smoking;to smoke;smoke;smoked|醫生叫他戒菸。|停止某個動作，用 stop V-ing。
C|We stopped ___ some coffee on the way.|to buy;buying;buy;bought|我們在路上停下來買咖啡。|停下來「去做」另一件事，用 stop to V。
C|Please remember ___ your ID card tomorrow.|to bring;bringing;bring;brought|明天請記得帶身分證。|還沒發生，用 to bring。
C|If the door won't open, try ___ it harder.|pushing;push;pushed;to pushing|如果門打不開，試試用力推。|「試試看某方法」用 try V-ing。
O|She forgot / to send / the invitation.|她忘了寄邀請函。|忘記去做，用 to V。
O|I will never forget / visiting / that island.|我永遠不會忘記去過那座島。|做過的事，用 V-ing。`},
{id:'g40',s:2,t:'片語動詞的位置',k:'可以分開的片語動詞，代名詞一定要放中間。',f:['turn off the light ＝ turn the light off','turn it off，不能說 turn off it','不可分開：look for it、look after it'],d:'常考的可分開片語：turn on / off、pick up、put on、take off、fill out、call off、throw away。不可分開的多半是「動詞 ＋ 介系詞」，例如 look for、wait for、get on。',ex:[['Please fill it out.','請把它填好。'],['I am looking for my keys.','我在找我的鑰匙。'],['They called off the game.','他們取消了比賽。']],bad:['The music is loud. Turn down it.','The music is loud. Turn it down.','受詞是代名詞時，要放在動詞和副詞中間。'],q:`
C|Your shoes are dirty. Please ___.|take them off;take off them;them take off;take them of|你的鞋子髒了，請脫掉。|代名詞 them 要放中間。
C|I am looking ___ a new apartment.|for;after;up;off|我在找新公寓。|look for 是「尋找」，look after 是「照顧」。
C|Please fill ___ this form.|out;off;up on;down to|請填寫這張表格。|fill out 是「填寫」。
C|The meeting was called ___ because of the storm.|off;up;out;on|會議因暴風雨取消。|call off 是「取消」。
C|Can you pick ___ at the airport?|me up;up me;me on;on me|你可以到機場接我嗎？|代名詞 me 放中間，pick me up。
C|Who looks ___ your dog when you travel?|after;for;at;up|你旅行時誰照顧你的狗？|look after 是「照顧」。
O|Don't / throw away / these boxes.|不要丟掉這些箱子。|名詞可以放在片語動詞後面。
O|It is cold, / so / put your coat on.|天氣冷，所以把外套穿上。|名詞也可以放中間，put your coat on。`},
{id:'g41',s:3,t:'太…以致於、夠…可以',k:'so ＋ 形容詞 ＋ that；such ＋ 名詞 ＋ that；too … to；enough to。',f:['so ＋ 形容詞 / 副詞 ＋ that ＋ 句子','such ＋ (a / an) 形容詞 ＋ 名詞 ＋ that ＋ 句子','too ＋ 形容詞 ＋ to V；形容詞 ＋ enough to V'],d:'so 後面是形容詞，such 後面一定有名詞。too … to 本身就有否定意思，不用再加 not。enough 要放在形容詞後面。',ex:[['It was so hot that we stayed inside.','天氣熱到我們都待在室內。'],['He is too young to drive.','他年紀太小，不能開車。'],['She is old enough to vote.','她年紀夠大，可以投票了。']],bad:['He is enough tall to reach it.','He is tall enough to reach it.','enough 放在形容詞後面。'],q:`
C|The box was ___ heavy that I couldn't lift it.|so;such;too;very|箱子重到我抬不起來。|heavy 是形容詞，後面有 that，用 so。
C|It was ___ a cold day that we stayed home.|such;so;too;very|那天冷到我們都待在家。|後面有名詞 day，用 such。
C|I am ___ tired to go out.|too;so;enough;very|我太累了，沒辦法出門。|後面是 to V，表示「太…而不能」，用 too。
C|This room is ___ for fifty people.|big enough;enough big;so big;too big that|這個房間大到可以容納五十人。|enough 放在形容詞後面。
C|He spoke so ___ that nobody understood him.|quickly;quick;quicker;quickness|他說得太快，沒有人聽懂。|修飾動詞 spoke，用副詞。
C|The coffee is too hot ___.|to drink;drinking;that drink;not to drink|咖啡太燙，沒辦法喝。|too … to 已經有否定意思，不加 not。
O|She was / so nervous / that she forgot her name.|她緊張到忘了自己的名字。|so 加形容詞，再接 that 子句。
O|He isn't / old enough / to buy beer.|他年紀不夠大，不能買啤酒。|形容詞放在 enough 前面。`},
{id:'g42',s:3,t:'時間連接詞',k:'while、until、since、as soon as、by the time 後面接完整的句子。',f:['while ＋ 進行式：當…的時候','not … until：直到…才','as soon as：一…就；by the time：到…的時候已經'],d:'during 也是「在…期間」，但它是介系詞，後面接名詞。while 是連接詞，後面接句子。until 是「一直到」，by 是「在…之前」。',ex:[['I listen to music while I am cooking.','我煮飯時會聽音樂。'],['He didn\'t leave until it stopped raining.','他直到雨停才離開。'],['Call me as soon as you arrive.','你一到就打給我。']],bad:['During I was sleeping, the phone rang.','While I was sleeping, the phone rang.','後面是句子，要用連接詞 while。'],q:`
C|The phone rang ___ I was taking a shower.|while;during;until;for|我洗澡的時候電話響了。|後面是句子，而且是進行式，用 while。
C|He didn't go home ___ he finished the work.|until;since;while;by|他直到做完工作才回家。|not … until 是「直到…才」。
C|I will text you ___ I get the results.|as soon as;until;during;by|我一拿到結果就傳訊息給你。|「一…就」用 as soon as。
C|Three years have passed ___ we met.|since;until;while;when|我們認識已經三年了。|前面是完成式，從那時起，用 since。
C|By the time we arrived, the show ___.|had started;starts;has started;will start|我們到的時候，表演已經開始了。|比較早發生的事用過去完成式。
C|We talked about the plan ___ lunch.|during;while;until that;as soon as|我們午餐時討論了計畫。|lunch 是名詞，用介系詞 during。
O|Please wait here / until / the manager comes.|請在這裡等到經理來。|until 後面用現在式代替未來。
O|As soon as / the rain stopped, / they went outside.|雨一停，他們就出去了。|As soon as 加句子，後面接主要子句。`},
{id:'g45',s:5,t:'看位置選詞性',k:'先不要翻譯，看空格前後缺哪一種詞。',f:['冠詞 / 所有格 / 形容詞 ＋ 名詞','be 動詞 ＋ 副詞 ＋ 形容詞','動詞 ＋ 受詞 ＋ 副詞'],d:'多益 Part 5 常考同一個字的四種樣子。名詞字尾：-tion、-ment、-ness、-ity。形容詞字尾：-ful、-able、-ive、-al。副詞多半是 -ly。',ex:[['We need your approval.','我們需要你的核准。'],['The report is extremely useful.','這份報告非常有用。'],['Please read the form carefully.','請仔細閱讀表格。']],bad:['She works very efficient.','She works very efficiently.','修飾動詞 works 要用副詞。'],q:`
C|The company announced the ___ of a new store.|opening;open;opens;openly|公司宣布新店開幕。|the 和 of 中間要放名詞。
C|Our staff are highly ___.|experienced;experience;experiencing;experiences|我們的員工經驗豐富。|副詞 highly 後面接形容詞。
C|Sales increased ___ last quarter.|significantly;significant;significance;signify|上一季業績大幅成長。|修飾動詞 increased 用副詞。
C|Ms. Lee made a very ___ suggestion.|helpful;help;helpfully;helping|李女士提出很有幫助的建議。|名詞 suggestion 前面用形容詞。
C|Thank you for your ___ in this matter.|assistance;assist;assistant;assisted|謝謝您在這件事上的協助。|your 後面接名詞。assistant 是「助理」，意思不對。
C|All employees must follow the safety ___.|regulations;regulate;regulatory;regulated|所有員工都必須遵守安全規定。|safety 和名詞組成複合名詞，用 regulations。
O|The new system / is remarkably / easy to use.|新系統非常容易使用。|副詞 remarkably 修飾形容詞 easy。
O|We appreciate / your continued / support.|感謝您持續的支持。|所有格、形容詞、名詞的順序。`},
{id:'g46',s:5,t:'時態看線索詞',k:'先圈出時間詞，再選動詞時態。',f:['yesterday、last、ago → 過去式','since、for、so far、recently → 現在完成式','next、by the end of、soon → 未來式'],d:'usually、every、currently 是現在的線索。by ＋ 未來時間常配 will have p.p.。同時記得檢查主動或被動。',ex:[['Prices have risen since May.','價格從五月起上漲。'],['The store will reopen next week.','這家店下週重新開幕。'],['He is currently on leave.','他目前休假中。']],bad:['We have moved here last year.','We moved here last year.','last year 是明確的過去時間，用過去式。'],q:`
C|The CEO ___ the factory last Tuesday.|visited;visits;has visited;will visit|執行長上週二參觀了工廠。|last Tuesday 用過去式。
C|Sales ___ steadily since the campaign began.|have grown;grew;grow;will grow|活動開始後，業績穩定成長。|since 搭配現在完成式。
C|The new policy ___ into effect next month.|will go;went;has gone;going|新政策下個月生效。|next month 用未來式。
C|Mr. Kim is currently ___ a client.|meeting;met;meets;meet|金先生目前正在見客戶。|currently 搭配現在進行式。
C|By the end of this year, we ___ ten new shops.|will have opened;opened;have opened;open|到今年底，我們將已開設十家新店。|By 加未來時間，用未來完成式。
C|The invoice ___ two days ago.|was sent;is sent;sent;has been sent|發票兩天前寄出了。|ago 用過去式，發票是「被寄出」，要被動。
O|We have received / many applications / so far.|到目前為止，我們收到許多申請。|so far 搭配現在完成式。
O|The manager / usually arrives / at eight.|經理通常八點到。|usually 搭配現在簡單式。`},
{id:'g47',s:5,t:'商務介系詞片語',k:'due to、prior to、regardless of 後面都接名詞或 V-ing。',f:['due to / because of 因為；despite / in spite of 儘管','in addition to 除了…還有；instead of 代替','prior to 在…之前；regardless of 不論'],d:'這些片語的最後一個字是介系詞，所以不能接完整的句子。選項裡同時有 because 和 because of 時，就看後面是句子還是名詞。',ex:[['The flight was delayed due to fog.','班機因為有霧而延誤。'],['In addition to English, she speaks French.','除了英文，她還會說法文。'],['Please check in prior to 3 p.m.','請在下午三點前報到。']],bad:['Due to it rained, the event was canceled.','Due to rain, the event was canceled.','due to 後面接名詞，不接句子。'],q:`
C|The store is closed ___ a power failure.|due to;because;although;while|商店因停電而休息。|a power failure 是名詞，用 due to。
C|___ to his salary, he receives a yearly bonus.|In addition;Addition;Besides;Additional|除了薪水，他還領年終獎金。|In addition to 後面接名詞。
C|All visitors must sign in, ___ of age.|regardless;despite;although;instead|不論年齡，所有訪客都要登記。|regardless of 是「不論」。
C|Please review the contract prior to ___ it.|signing;sign;signed;to sign|簽約前請先審閱合約。|prior to 的 to 是介系詞，接 V-ing。
C|She took the train ___ driving.|instead of;instead;in spite;because of|她搭火車而不開車。|instead of 後面接 V-ing。
C|___ the high price, the product sold well.|Despite;Although;Because;However|儘管價格高，產品還是賣得很好。|後面是名詞，用 Despite。
O|In spite of / the bad weather, / many people came.|儘管天氣不好，還是來了很多人。|In spite of 加名詞。
O|The office will close early / because of / the holiday.|辦公室因為假日會提早關門。|because of 加名詞。`},
{id:'g48',s:5,t:'分詞當形容詞',k:'東西「被處理過」用 p.p.；「正在、會造成」用 V-ing。',f:['the attached file 附上的檔案','a leading company 領先的公司','名詞 ＋ p.p. ＋ 介系詞片語：the items listed below'],d:'多益常見的固定說法：attached document、revised plan、limited time、damaged goods、rising costs、outstanding work、remaining tickets。',ex:[['Please see the attached file.','請看附檔。'],['The remaining seats are in the back.','剩下的座位在後面。'],['The items listed below are on sale.','下列商品特價中。']],bad:['Please read the attaching document.','Please read the attached document.','文件是「被附上」的，用過去分詞。'],q:`
C|Please review the ___ schedule.|revised;revising;revise;revises|請查看修訂後的時程表。|時程表是「被修訂」的，用過去分詞。
C|We are a ___ provider of office furniture.|leading;led;lead;leads|我們是辦公家具的領導供應商。|leading 是「領先的」，固定用法。
C|The company is worried about ___ costs.|rising;risen;rise;raised by|公司擔心不斷上漲的成本。|正在上漲，用 V-ing。
C|Customers may return ___ items within seven days.|damaged;damaging;damage;damages|顧客可在七天內退回損壞的商品。|商品是「被損壞」的，用過去分詞。
C|The products ___ in this catalog are new.|shown;showing;show;showed|這本型錄中展示的產品都是新的。|產品「被展示」，放在名詞後面修飾。
C|This offer is for a ___ time only.|limited;limiting;limit;limits|此優惠僅限短期。|limited time 是「限時」。
O|Employees working overtime / will receive / a free meal.|加班的員工會得到免費餐點。|working overtime 修飾前面的 employees。
O|The report / written by Ms. Wang / is excellent.|王女士寫的報告非常好。|written by 表示「由…寫的」。`},
{id:'g49',s:5,t:'whoever、whatever 與 however',k:'疑問詞 ＋ ever 是「任何…都」或「無論…」。',f:['whoever ＝ anyone who 任何人','whatever 無論什麼；whichever 無論哪一個','whenever / wherever 無論何時、何地；however ＋ 形容詞 無論多麼'],d:'whoever 後面直接接動詞，因為它自己就是主詞。however 當「無論多麼」時，後面緊接形容詞或副詞。',ex:[['Whoever comes first gets a gift.','先到的人可以得到禮物。'],['Call me whenever you need help.','需要幫忙時隨時打給我。'],['However hard it is, keep trying.','無論多難，都要繼續嘗試。']],bad:['Who finishes first can leave.','Whoever finishes first can leave.','表示「任何…的人」要用 whoever。'],q:`
C|___ finds the wallet should call this number.|Whoever;Who;Whom;Whose|撿到錢包的人請撥這個號碼。|「任何…的人」當主詞，用 Whoever。
C|You can sit ___ you like.|wherever;whatever;whoever;which|你想坐哪裡都可以。|指地點，用 wherever。
C|___ happens, stay calm.|Whatever;However;Whenever;Whichever one|無論發生什麼事，都要保持冷靜。|指事情，用 Whatever。
C|___ busy she is, she always replies to emails.|However;Whatever;Whenever;Whoever|不論多忙，她總會回信。|後面緊接形容詞 busy，用 However。
C|Choose ___ color you prefer, red or blue.|whichever;whoever;however;whenever|紅色或藍色，選你喜歡的顏色。|在有限的選項裡選，用 whichever。
C|Visit our website ___ you have a question.|whenever;whatever;whoever;however|有問題時隨時到我們的網站。|「任何時候」用 whenever。
O|Whoever wants to join / must sign up / by Friday.|想參加的人必須在星期五前報名。|Whoever 帶的子句當主詞。
O|However late it is, / he always / calls his mother.|不管多晚，他都會打電話給媽媽。|However 加形容詞，放在句首。`},
{id:'g50',s:5,t:'容易搞混的動詞與名詞',k:'看後面有沒有受詞，再看是動詞還是名詞的位置。',f:['rise 上升（不接受詞）；raise 提高（接受詞）','lend 借出；borrow 借入','affect 影響（動詞）；effect 影響（名詞）'],d:'lie 是「躺、位於」，不接受詞；lay 是「放置」，要接受詞。say 接說的內容，tell 接人。advice 是名詞，advise 是動詞。',ex:[['Prices rose last month.','上個月價格上漲了。'],['They raised the price.','他們調高了價格。'],['The change had no effect.','這項改變沒有效果。']],bad:['Can you borrow me a pen?','Can you lend me a pen?','對方借出去，用 lend。'],q:`
C|The company plans to ___ its prices in May.|raise;rise;arise;rose|公司打算在五月調高價格。|後面有受詞 its prices，用 raise。
C|Unemployment ___ sharply last year.|rose;raised;rise;was risen|去年失業率急升。|沒有受詞，用 rise 的過去式 rose。
C|May I ___ your calculator for a minute?|borrow;lend;rent out;loan to|我可以借一下你的計算機嗎？|我向你借入，用 borrow。
C|The weather can ___ our sales.|affect;effect;effective;affection|天氣會影響我們的業績。|助動詞後面要動詞，用 affect。
C|The new law will have a big ___ on small shops.|effect;affect;effective;effectively|新法律會對小商店有很大的影響。|a big 後面要名詞，用 effect。
C|She gave me some good ___.|advice;advise;advices;advised|她給了我一些好建議。|需要名詞，而且 advice 不可數，不加 s。
O|He told me / that the train / was late.|他告訴我火車誤點了。|tell 後面直接接人。
O|The manager / raised an important question / at the meeting.|經理在會議上提出一個重要的問題。|raise a question 是「提出問題」。`},
{id:'g51',s:5,t:'數量與主詞',k:'a number of 是「許多」，當複數；the number of 是「…的數量」，當單數。',f:['a number of ＋ 複數名詞 ＋ 複數動詞','the number of ＋ 複數名詞 ＋ 單數動詞','most / some / all of the ＋ 名詞：動詞看名詞'],d:'分數和百分比也看 of 後面的名詞。one of the 後面接複數名詞，但動詞用單數，因為主詞是「其中一個」。',ex:[['A number of people are waiting.','很多人在等。'],['The number of visitors is growing.','訪客人數正在增加。'],['One of the printers is broken.','其中一台印表機壞了。']],bad:['One of my friend are a chef.','One of my friends is a chef.','one of 後面接複數名詞，動詞用單數。'],q:`
C|The number of customers ___ increasing.|is;are;were;have been|顧客人數正在增加。|主詞是「數量」，用單數。
C|A number of employees ___ absent today.|are;is;was;has been|今天有不少員工缺席。|a number of 是「許多」，用複數。
C|One of the ___ is missing.|files;file;file's;filing|其中一份檔案不見了。|one of the 後面接複數名詞。
C|Most of the work ___ been completed.|has;have;are;were|大部分的工作已經完成。|of 後面的 work 不可數，用單數。
C|Half of the apples ___ bad.|were;was;is;has|一半的蘋果壞了。|of 後面的 apples 是複數，用 were。
C|Neither of the answers ___ correct.|is;are;were being;have|兩個答案都不正確。|neither of 正式用法當單數。
O|One of the managers / speaks / Japanese.|其中一位經理會說日文。|主詞是 one，speak 要加 s。
O|All of the rooms / have / a sea view.|所有房間都有海景。|rooms 是複數，用 have。`},
{id:'g52',s:5,t:'連接詞、介系詞還是副詞',k:'看空格後面：句子用連接詞，名詞用介系詞，逗號用副詞。',f:['句子：although、while、because、once、unless','名詞：despite、during、due to、without','句號後加逗號：however、therefore、meanwhile'],d:'這是多益 Part 5 和 Part 6 最常考的一組。先看文法位置就能刪掉一半選項，再用意思選。',ex:[['Once you sign, we can begin.','你一簽名，我們就可以開始。'],['During the meeting, phones must be off.','會議期間手機必須關機。'],['It was late. However, nobody left.','時間很晚了。然而沒有人離開。']],bad:['Despite it was expensive, he bought it.','Although it was expensive, he bought it.','後面是句子，要用連接詞 although。'],q:`
C|___ the presentation, please turn off your phones.|During;While;When;Meanwhile|簡報期間請關閉手機。|後面是名詞，用介系詞 During。
C|You cannot enter ___ you have a ticket.|unless;without;despite;however|除非你有票，否則不能進入。|後面是句子，意思是「除非」。
C|The hotel was full. ___, we had to find another one.|Therefore;Because;Although;Due to|飯店客滿。因此我們得找另一家。|句號後接逗號，表示結果，用副詞 Therefore。
C|___ the order is confirmed, we will ship it.|Once;Upon;During;Therefore|訂單一經確認，我們就出貨。|後面是句子，用連接詞 Once。
C|He finished the project ___ any help.|without;unless;although;instead|他在沒有任何幫助下完成專案。|後面是名詞，用介系詞 without。
C|Tom is setting up the room. ___, Amy is printing the handouts.|Meanwhile;While;During;Despite|Tom 正在布置房間。同時，Amy 在印講義。|獨立一句、後面有逗號，用副詞 Meanwhile。
O|Although / the hotel was old, / it was very clean.|雖然飯店很舊，但非常乾淨。|Although 加句子，後面不用 but。
O|The price is high. / However, / the quality is excellent.|價格很高。然而品質非常好。|However 用句號隔開，後面加逗號。`}
);
window.GRAMMAR.sort((a,b)=>a.s-b.s);
