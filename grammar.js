// 文法 30 課。題目格式：
//   C|句子（___ 是空格）|正解;錯;錯;錯|中文|解說
//   O|用 / 切好的句子|中文|解說
window.GRAMMAR=[
{id:'g01',s:1,t:'be 動詞與一般動詞',k:'一個句子只能有一個主要動詞：不是 be 動詞，就是一般動詞。',f:['I am / You are / He is ＋ 名詞或形容詞','I play / He plays ＋ 其他','否定與疑問：be 動詞自己來，一般動詞找 do / does 幫忙'],d:'be 動詞（am, is, are）用來說「是什麼、怎麼樣、在哪裡」。一般動詞用來說「做什麼」。兩種不能同時當主要動詞，所以沒有 I am play 這種句子。',ex:[['She is a nurse.','她是護理師。'],['She works at night.','她在晚上工作。'],['Do you like coffee?','你喜歡咖啡嗎？']],bad:['I am agree with you.','I agree with you.','agree 已經是動詞，不需要再加 am。'],q:`
C|My brother ___ in a bank.|works;is work;working;work|我哥哥在銀行上班。|主詞是單數第三人稱，一般動詞 work 加 s，前面不加 is。
C|___ you like spicy food?|Do;Are;Is;Does|你喜歡吃辣嗎？|like 是一般動詞，主詞是 you，問句用 Do 開頭。
C|The students ___ very tired today.|are;do;is;be|學生們今天很累。|tired 是形容詞，前面要 be 動詞，複數主詞用 are。
C|He ___ have a car.|doesn't;isn't;don't;not|他沒有車。|have 是一般動詞，he 的否定用 doesn't，後面接原形。
C|___ your sister at home now?|Is;Does;Do;Are|你姊姊現在在家嗎？|at home 表示地點，用 be 動詞。your sister 是單數，用 Is。
C|I ___ agree with your idea.|don't;am not;not;doesn't|我不同意你的想法。|agree 是一般動詞，否定用 don't。
O|Does / your father / drive / to work?|你爸爸開車上班嗎？|Does 開頭，後面的動詞用原形 drive。
O|My classmates / are not / in the library.|我的同學不在圖書館。|be 動詞的否定直接在後面加 not。`},
{id:'g02',s:1,t:'主詞和動詞要一致',k:'先找出真正的主詞，再決定動詞要不要加 s。',f:['單數主詞 ＋ 動詞加 s','Each / Every ＋ 單數名詞 ＋ 單數動詞','動名詞當主詞，視為單數'],d:'主詞和動詞中間常夾著一串介系詞片語，那是用來混淆你的。把 of、with、in 開頭的部分先遮住，剩下的就是真正的主詞。',ex:[['The box of apples is heavy.','那箱蘋果很重。'],['Every student has a locker.','每個學生都有置物櫃。'],['Reading books helps me relax.','看書幫助我放鬆。']],bad:['The color of these shoes are nice.','The color of these shoes is nice.','主詞是 color，不是 shoes。'],q:`
C|The price of these tickets ___ too high.|is;are;were;have|這些票的價格太高了。|主詞是 price，單數，所以用 is。
C|Every student ___ a school ID card.|has;have;are having;having|每個學生都有學生證。|every 後面視為單數，用 has。
C|Swimming in the sea ___ dangerous at night.|is;are;were;be|晚上在海裡游泳很危險。|動名詞當主詞視為單數。
C|One of my friends ___ in Japan.|lives;live;living;are living|我有一個朋友住在日本。|主詞是 One，單數，所以用 lives。
C|There ___ some milk in the fridge.|is;are;have;has|冰箱裡有一些牛奶。|milk 不可數，視為單數，there 後面用 is。
C|The news about the storm ___ true.|is;are;were;have been|關於暴風雨的消息是真的。|news 看起來有 s，但是不可數名詞，用單數動詞。
O|Each of / the rooms / has / its own bathroom.|每一個房間都有自己的浴室。|each of 後面接複數名詞，但動詞用單數。
O|The girl / with two dogs / lives / next door.|帶著兩隻狗的女孩住在隔壁。|with two dogs 只是補充，主詞是 The girl。`},
{id:'g03',s:1,t:'現在簡單式與現在進行式',k:'習慣和事實用簡單式，正在發生用進行式。',f:['簡單式：動詞原形或加 s','進行式：am / is / are ＋ V-ing'],d:'看時間副詞最快。usually、often、every day 用簡單式；now、right now、Look! 用進行式。know、like、want、need、believe 這類「心裡的狀態」通常不用進行式。',ex:[['I usually walk to school.','我通常走路上學。'],['Look! It is raining.','你看！正在下雨。'],['I know the answer.','我知道答案。']],bad:['I am knowing him.','I know him.','know 是狀態，不用進行式。'],q:`
C|Be quiet! The baby ___.|is sleeping;sleeps;sleep;slept|安靜！寶寶正在睡覺。|Be quiet 提示事情正在發生，用現在進行式。
C|Water ___ at 100 degrees Celsius.|boils;is boiling;boil;boiled|水在攝氏 100 度沸騰。|科學事實用現在簡單式。
C|Tom usually ___ breakfast at seven.|has;is having;have;having|湯姆通常七點吃早餐。|usually 表示習慣，用簡單式。
C|I ___ what you mean now.|understand;am understanding;understands;understanding|我現在懂你的意思了。|understand 是狀態動詞，有 now 也不用進行式。
C|Listen! Someone ___ the piano.|is playing;plays;play;played|你聽！有人在彈鋼琴。|Listen! 提示正在發生。
C|How often ___ you exercise?|do;are;is;does|你多久運動一次？|How often 問習慣，用簡單式的 do。
O|She / is talking / on the phone / right now.|她現在正在講電話。|right now 放句尾，動詞用進行式。
O|My grandparents / never / drink / coffee.|我的祖父母從不喝咖啡。|頻率副詞 never 放在一般動詞前面。`},
{id:'g04',s:1,t:'過去簡單式與過去進行式',k:'過去發生完的用簡單式，當時正在進行的用進行式。',f:['簡單式：V-ed 或不規則變化','進行式：was / were ＋ V-ing','When ＋ 簡單式, 進行式'],d:'常考組合是「長動作被短動作打斷」：我正在洗澡（長，進行式），電話響了（短，簡單式）。when 後面常接短動作，while 後面常接長動作。',ex:[['I saw him yesterday.','我昨天看到他。'],['I was taking a shower when the phone rang.','電話響的時候，我正在洗澡。'],['Did you finish it?','你完成了嗎？']],bad:['Did you went there?','Did you go there?','Did 已經表示過去，後面的動詞回到原形。'],q:`
C|We ___ to Tainan last weekend.|went;go;have gone;were go|我們上週末去了臺南。|last weekend 是明確的過去時間，用過去式。
C|I ___ dinner when you called.|was cooking;cook;am cooking;have cooked|你打來的時候，我正在煮晚餐。|被打斷的長動作用過去進行式。
C|Did she ___ the bus this morning?|miss;missed;misses;missing|她今天早上錯過公車了嗎？|Did 後面接動詞原形。
C|While we ___ in the park, it started to rain.|were walking;walk;are walking;have walked|我們在公園散步時，開始下雨了。|while 後面接長動作，用過去進行式。
C|He ___ his leg two days ago.|broke;breaks;has broken;broken|他兩天前摔斷了腿。|ago 要搭配過去簡單式，break 的過去式是 broke。
C|They ___ at home last night.|weren't;didn't;aren't;don't|他們昨晚不在家。|at home 前面用 be 動詞，複數過去式否定是 weren't。
O|What / were / you doing / at nine / last night?|你昨晚九點在做什麼？|疑問句把 were 放到主詞前面。
O|The lights / went out / while / I was studying.|我在讀書的時候停電了。|短動作用簡單式，while 後面用進行式。`},
{id:'g05',s:1,t:'未來式與時間子句',k:'when、if、before、after、until 後面，用現在式代替未來式。',f:['will ＋ 原形：臨時決定、預測','be going to ＋ 原形：早就計畫好','主要子句 will, 時間或條件子句用現在式'],d:'「明天如果下雨，我就待在家」：if 後面雖然是未來的事，也要用現在式 rains。這是統測很愛考的陷阱。',ex:[['I will help you.','我來幫你。'],['We are going to move next month.','我們下個月要搬家。'],['Call me when you arrive.','你到了就打給我。']],bad:['If it will rain, I will stay home.','If it rains, I will stay home.','if 條件子句用現在式代替未來式。'],q:`
C|I will tell him when he ___ back.|comes;will come;came;coming|他回來的時候，我會告訴他。|when 時間子句用現在式代替未來。
C|If it ___ tomorrow, we will cancel the trip.|rains;will rain;rained;is rain|如果明天下雨，我們會取消旅行。|if 條件子句用現在式。
C|Look at those clouds! It ___ rain.|is going to;goes to;was going to;has gone to|看那些雲！要下雨了。|有眼前的跡象，用 be going to。
C|Please wait here until the doctor ___ you.|calls;will call;called;calling|請在這裡等，直到醫生叫你。|until 時間子句用現在式。
C|The phone is ringing. I ___ it.|will answer;answered;have answered;was answering|電話在響，我來接。|當下臨時決定，用 will。
C|___ you be free this Friday?|Will;Are;Do;Have|你這週五有空嗎？|後面是原形 be，所以用 Will。
O|We / will leave / as soon as / the rain stops.|雨一停，我們就出發。|as soon as 後面用現在式 stops。
O|She / is going to / study design / next year.|她明年要讀設計。|be going to 後面接動詞原形。`},
{id:'g06',s:1,t:'代名詞不要用錯',k:'看它在句子裡的位置：當主詞、受詞，還是表示「誰的」。',f:['主格 I / he / they：當主詞','受格 me / him / them：動詞或介系詞後面','my ＋ 名詞；mine 後面不接名詞','反身 myself：動作回到自己身上'],d:'考題最常問三件事：介系詞後面用受格、mine 和 my 的差別、以及 one / it / that 要代替誰。同類但不是同一個用 one，就是那一個用 it。',ex:[['This gift is for her.','這份禮物是給她的。'],['That bag is mine.','那個包包是我的。'],['I need a pen. Do you have one?','我需要一支筆，你有嗎？']],bad:['Between you and I, he is wrong.','Between you and me, he is wrong.','介系詞 between 後面用受格。'],q:`
C|My phone is old, but ___ is new.|yours;your;you;yourself|我的手機很舊，但你的是新的。|yours 等於 your phone，後面不再接名詞。
C|The teacher gave Amy and ___ some advice.|me;I;my;mine|老師給了艾咪和我一些建議。|give 後面是受詞，用受格 me。
C|I lost my umbrella, so I need to buy a new ___.|one;it;that;them|我的傘不見了，所以要買一把新的。|同類但不是同一把，用 one。
C|She taught ___ to play the guitar.|herself;her;hers;she|她自學彈吉他。|自己教自己，用反身代名詞 herself。
C|The weather in Taipei is wetter than ___ in Tainan.|that;it;one;those|臺北的天氣比臺南的潮濕。|代替前面單數不可數的 the weather，用 that。
C|I have two brothers. One is a cook, and ___ is a driver.|the other;another;others;other|我有兩個兄弟，一個是廚師，另一個是司機。|只有兩個時，剩下的那個用 the other。
O|Please / make yourself / at home.|請把這裡當自己家。|make yourself at home 是固定說法。
O|A friend / of mine / works / at the airport.|我有一個朋友在機場工作。|「我的一個朋友」用 a friend of mine。`},
{id:'g07',s:1,t:'名詞與數量詞',k:'先分可數不可數，再選 many 或 much、few 或 little。',f:['可數：many / a few / few ＋ 複數','不可數：much / a little / little ＋ 單數','a few、a little 是「有一些」；few、little 是「幾乎沒有」'],d:'常考的不可數名詞：information、advice、furniture、homework、news、money、equipment。它們不加 s，也不接 a 或 an，要說 a piece of advice。',ex:[['I have a few questions.','我有幾個問題。'],['There is little time left.','幾乎沒有時間了。'],['He gave me some advice.','他給了我一些建議。']],bad:['many informations','much information','information 不可數，不加 s，也不搭配 many。'],q:`
C|How ___ money do you need?|much;many;few;long|你需要多少錢？|money 不可數，用 much。
C|There are only ___ tickets left, so hurry up.|a few;a little;much;little|只剩幾張票了，快一點。|tickets 可數，表示還有一些，用 a few。
C|He gave me a useful ___ of advice.|piece;pair;cup;number|他給了我一個有用的建議。|advice 不可數，計算時用 a piece of。
C|She has ___ friends here, so she feels lonely.|few;little;a little;much|她在這裡幾乎沒有朋友，所以覺得孤單。|friends 可數，表示幾乎沒有，用 few。
C|We bought some new ___ for the office.|furniture;furnitures;a furniture;furnishes|我們替辦公室買了一些新家具。|furniture 不可數，不加 s。
C|A large number of tourists ___ the night market every year.|visit;visits;visiting;is visiting|每年有很多觀光客造訪那個夜市。|a number of 後面接複數名詞，動詞用複數。
O|There is / a little water / in the bottle.|瓶子裡有一點水。|water 不可數，用 a little 和 is。
O|How many / countries / have you / visited?|你去過幾個國家？|how many 後面接複數名詞。`},
{id:'g08',s:2,t:'現在完成式',k:'從過去到現在：做過、已經做完、一直持續。',f:['have / has ＋ 過去分詞','since ＋ 起點；for ＋ 一段時間','ever, never, already, yet, just'],d:'有明確的過去時間（yesterday, last year, ago）就不能用完成式，要用過去式。看到 since 和 for 就先想到完成式。',ex:[['I have lived here for ten years.','我住在這裡十年了。'],['She has just left.','她剛剛離開。'],['Have you ever been to Japan?','你去過日本嗎？']],bad:['I have seen him yesterday.','I saw him yesterday.','yesterday 是明確的過去時間，用過去式。'],q:`
C|I ___ him since we were children.|have known;know;knew;am knowing|我從小就認識他。|since 表示從過去持續到現在，用完成式。
C|She has worked here ___ five years.|for;since;in;during|她在這裡工作五年了。|five years 是一段時間，用 for。
C|Have you finished your report ___?|yet;ago;since;ever|你的報告完成了嗎？|疑問句句尾用 yet，表示「已經…了嗎」。
C|We ___ that movie last Sunday.|saw;have seen;see;have been seen|我們上週日看了那部電影。|last Sunday 是明確的過去時間，用過去式。
C|Mr. Lin isn't here. He has ___ to Hong Kong.|gone;been;went;going|林先生不在，他去香港了。|has gone to 表示去了還沒回來；has been to 是去過。
C|This is the best cake I have ever ___.|eaten;ate;eat;eating|這是我吃過最好吃的蛋糕。|完成式要用過去分詞 eaten。
O|He / has already / done / his homework.|他已經做完功課了。|already 放在 has 和過去分詞中間。
O|It / has rained / since / last night.|從昨晚就一直下雨到現在。|since 後面接起點 last night。`},
{id:'g09',s:2,t:'過去完成式',k:'兩件過去的事，比較早發生的用 had ＋ 過去分詞。',f:['had ＋ 過去分詞','By the time ＋ 過去式, had ＋ p.p.','before / after / when'],d:'過去完成式不會單獨出現，一定有另一件過去的事當比較。找到兩件事，先發生的那件用 had p.p.，後發生的用過去式。',ex:[['The train had left when I arrived.','我到的時候，火車已經開走了。'],['She had never seen snow before that trip.','那次旅行之前，她從沒看過雪。']],bad:['When I got there, the shop has closed.','When I got there, the shop had closed.','got 是過去，更早發生的關門用 had closed。'],q:`
C|When we arrived at the theater, the movie ___.|had started;has started;starts;will start|我們到戲院時，電影已經開始了。|電影開始比我們到達更早，用過去完成式。
C|By the time he was ten, he ___ three languages.|had learned;has learned;learns;will learn|他十歲以前，就已經學了三種語言。|by the time 加過去式，主要子句用 had p.p.。
C|She was sad because she ___ her wallet.|had lost;has lost;loses;will lose|她很難過，因為她弄丟了錢包。|先弄丟、後難過，較早的用過去完成式。
C|I didn't go to see the film because I ___ it before.|had seen;have seen;see;was seeing|我沒去看那部電影，因為我之前看過了。|看過發生在「沒去」之前，用 had seen。
C|After he had finished his work, he ___ home.|went;goes;has gone;had been going|他完成工作之後，就回家了。|後發生的動作用過去式。
C|They ___ never met before the party.|had;have;has;were|派對之前，他們從沒見過面。|以過去的派對為基準，更早的經驗用 had。
O|The bus / had left / before / I got to the station.|我到車站之前，公車就開走了。|公車先離開，用 had left。
O|By the time / we got home, / the children / had fallen asleep.|我們到家時，孩子們已經睡著了。|by the time 開頭，逗號後面接主要子句。`},
{id:'g10',s:2,t:'助動詞',k:'助動詞後面一律接原形；語氣強弱決定用哪一個。',f:['can 能力、may 可能、should 應該、must 必須','must not 禁止；don\'t have to 不必','must have p.p. 當時一定；should have p.p. 當時應該'],d:'最容易搞混的是 must not（不准）和 don\'t have to（不用）。對過去的推測用「助動詞＋have＋過去分詞」。',ex:[['You must not smoke here.','你不准在這裡抽菸。'],['You don\'t have to come.','你不必來。'],['I should have studied harder.','我當時應該更用功的。']],bad:['He can speaks French.','He can speak French.','助動詞後面接原形。'],q:`
C|You ___ wear a helmet when you ride a scooter. It's the law.|must;may;might;would|騎機車必須戴安全帽，這是法律規定。|法律規定語氣最強，用 must。
C|Tomorrow is a holiday, so you ___ get up early.|don't have to;must not;can't;shouldn't have|明天放假，所以你不必早起。|「不必」是 don't have to；must not 是「不准」。
C|The ground is wet. It ___ last night.|must have rained;must rain;should rain;can rain|地是濕的，昨晚一定下過雨。|對過去的肯定推測用 must have p.p.。
C|You should ___ me earlier. Now it's too late.|have told;tell;told;be telling|你應該早點告訴我的，現在太遲了。|過去該做而沒做，用 should have p.p.。
C|You ___ better see a doctor.|had;have;would;should|你最好去看醫生。|had better 是固定用法，後面接原形。
C|My grandfather ___ to smoke, but he quit last year.|used;is used;uses;was used|我爺爺以前抽菸，但去年戒了。|used to 加原形，表示過去的習慣。
O|You / must not / use your phone / during the test.|考試時不准使用手機。|must not 表示禁止。
O|She / may be / at the library / now.|她現在可能在圖書館。|may 後面接原形 be。`},
{id:'g11',s:2,t:'被動語態',k:'主詞「被」做某件事時，用 be ＋ 過去分詞。',f:['現在 am / is / are ＋ p.p.','過去 was / were ＋ p.p.','完成 have been ＋ p.p.；助動詞 ＋ be ＋ p.p.'],d:'先問自己：主詞是做動作的人，還是承受動作的東西？橋不會自己蓋，所以橋是「被蓋」。happen、occur、appear 沒有被動。',ex:[['The bridge was built in 1990.','這座橋建於 1990 年。'],['English is spoken here.','這裡說英語。'],['The work must be finished today.','這份工作今天必須完成。']],bad:['The accident was happened yesterday.','The accident happened yesterday.','happen 是不及物動詞，沒有被動。'],q:`
C|This temple ___ two hundred years ago.|was built;built;is built;has built|這座廟建於兩百年前。|廟是被蓋的，ago 用過去式，所以是 was built。
C|Dinner ___ by my father every day.|is cooked;cooks;cooked;is cooking|每天的晚餐都是爸爸煮的。|every day 用現在式，晚餐是被煮的。
C|The meeting has ___ until next Monday.|been put off;put off;be put off;being put off|會議被延到下週一了。|完成式的被動是 has been p.p.。
C|The problem must ___ as soon as possible.|be solved;solve;solved;been solved|這個問題必須盡快被解決。|助動詞後面的被動是 be p.p.。
C|What ___ to your arm?|happened;was happened;is happened;has been happened|你的手臂怎麼了？|happen 沒有被動。
C|The road is ___ repaired now.|being;been;be;to|這條路正在維修中。|進行式的被動是 is being p.p.。
O|The window / was broken / by a ball / yesterday.|窗戶昨天被球打破了。|被動語態用 by 帶出造成動作的人或物。
O|These cookies / were made / by my sister.|這些餅乾是我姊姊做的。|主詞複數、過去式，用 were made。`},
{id:'g12',s:2,t:'不定詞 to V',k:'want、decide、hope、plan 這類「想要去做」的動詞，後面接 to V。',f:['want / decide / hope / plan / agree / refuse ＋ to V','ask / tell / want ＋ 人 ＋ to V','to V 表示目的；疑問詞 ＋ to V'],d:'to V 帶有「還沒發生、想去做」的感覺。否定時 not 放在 to 前面：not to be late。',ex:[['I decided to change my job.','我決定換工作。'],['He told me to wait.','他叫我等。'],['I don\'t know what to do.','我不知道該做什麼。']],bad:['He told me to not go.','He told me not to go.','考試的標準寫法是 not 放在 to 前面。'],q:`
C|She decided ___ a new computer.|to buy;buying;buy;bought|她決定買一台新電腦。|decide 後面接 to V。
C|The doctor told him ___ too much sugar.|not to eat;not eating;don't eat;to eating not|醫生叫他不要吃太多糖。|tell 人 to V，否定是 not to V。
C|I got up early ___ the first train.|to catch;catching;caught;for catch|我早起是為了趕第一班火車。|表示目的用 to V。
C|Could you show me how ___ this machine?|to use;using;use;used|你可以教我怎麼用這台機器嗎？|疑問詞 how 後面接 to V。
C|It is important ___ enough sleep.|to get;get;got;to getting|有足夠的睡眠很重要。|It is 形容詞 to V，It 是虛主詞。
C|They can't afford ___ in the city.|to live;living;live;lived|他們負擔不起住在城市裡。|afford 後面接 to V。
O|My parents / want me / to become / a teacher.|我父母希望我成為老師。|want 人 to V。
O|He / promised / not to / be late again.|他答應不再遲到。|否定的不定詞是 not to V。`},
{id:'g13',s:2,t:'動名詞 V-ing',k:'enjoy、finish、avoid、mind 和所有介系詞後面，接 V-ing。',f:['enjoy / finish / avoid / mind / keep / practice / suggest ＋ V-ing','介系詞 ＋ V-ing','look forward to / be used to ＋ V-ing'],d:'look forward to 的 to 是介系詞，所以後面是 V-ing，不是原形。stop V-ing 是「不再做」，stop to V 是「停下來去做另一件事」。',ex:[['I enjoy listening to music.','我喜歡聽音樂。'],['She left without saying goodbye.','她沒說再見就離開了。'],['I look forward to seeing you.','我期待見到你。']],bad:['I look forward to see you.','I look forward to seeing you.','這裡的 to 是介系詞，後面接 V-ing。'],q:`
C|Would you mind ___ the window?|opening;to open;open;opened|你介意開窗嗎？|mind 後面接 V-ing。
C|I am looking forward to ___ from you.|hearing;hear;heard;be heard|我期待收到你的消息。|look forward to 後面接 V-ing。
C|He is good at ___ pictures.|drawing;draw;to draw;drew|他很會畫畫。|介系詞 at 後面接 V-ing。
C|My father stopped ___ because of his health.|smoking;to smoke;smoke;smoked|我爸爸因為健康因素戒了菸。|不再做某事，用 stop V-ing。
C|She is used to ___ up early.|getting;get;got;gets|她習慣早起。|be used to 是「習慣於」，後面接 V-ing。
C|This book is worth ___.|reading;to read;read;being read it|這本書值得一讀。|be worth 後面接 V-ing。
O|We / spent two hours / cleaning / the classroom.|我們花了兩小時打掃教室。|spend 時間 V-ing。
O|I / couldn't help / laughing / at his joke.|他的笑話讓我忍不住笑出來。|can't help V-ing 表示忍不住。`},
{id:'g14',s:2,t:'使役動詞與感官動詞',k:'make、let、have ＋ 人 ＋ 原形；get ＋ 人 ＋ to V。',f:['make / let / have ＋ 人 ＋ V 原形','get ＋ 人 ＋ to V','have / get ＋ 物 ＋ p.p.','see / hear / feel ＋ 人 ＋ V 或 V-ing'],d:'受詞是人，看是哪個動詞；受詞是東西，通常是「被」處理，用過去分詞：have my hair cut（剪頭髮）。',ex:[['My mom made me clean my room.','媽媽要我打掃房間。'],['I had my bike repaired.','我把腳踏車送修了。'],['I saw him crossing the street.','我看到他正在過馬路。']],bad:['She made me to wait.','She made me wait.','make 後面接原形，不加 to。'],q:`
C|The movie made her ___.|cry;to cry;crying;cried|那部電影讓她哭了。|make 人 後面接原形。
C|I need to have my computer ___.|fixed;fix;fixing;to fix|我需要把電腦送修。|電腦是被修的，用過去分詞。
C|My parents won't let me ___ out late.|stay;to stay;staying;stayed|我父母不讓我在外面待到很晚。|let 人 後面接原形。
C|I got my brother ___ me with my homework.|to help;help;helped;helps|我請哥哥幫我做功課。|get 人 後面接 to V。
C|Did you hear someone ___ your name just now?|calling;to call;called to;calls|你剛剛有聽到有人叫你的名字嗎？|感官動詞 hear 後面接原形或 V-ing。
C|She had her hair ___ yesterday.|cut;to cut;cutting;cuts|她昨天去剪了頭髮。|頭髮是被剪的，用過去分詞 cut。
O|The teacher / made us / write / a report.|老師要我們寫報告。|make 人 V 原形。
O|I / saw a cat / sleeping / on the roof.|我看到一隻貓在屋頂上睡覺。|感官動詞加 V-ing，強調正在進行。`},
{id:'g15',s:2,t:'情緒動詞 -ing 與 -ed',k:'-ing 是「令人…的」，-ed 是「感到…的」。',f:['事物 ＋ is ＋ V-ing','人 ＋ is ＋ V-ed ＋ 介系詞','interested in / excited about / tired of / satisfied with'],d:'問一句：是它讓別人有感覺，還是它自己有感覺？人也可以用 -ing，例如 He is boring 是「他很無趣」。',ex:[['The game is exciting.','這場比賽很刺激。'],['We are excited about the game.','我們對比賽感到興奮。']],bad:['I am very boring today.','I am very bored today.','覺得無聊是自己的感受，用 bored。'],q:`
C|The news was ___. Everyone was shocked.|shocking;shocked;shock;shocks|那個消息很令人震驚，大家都嚇到了。|消息令人震驚，用 shocking。
C|Are you interested ___ photography?|in;at;on;with|你對攝影有興趣嗎？|interested 固定搭配 in。
C|She was ___ with her test scores.|disappointed;disappointing;disappoint;disappoints|她對考試成績感到失望。|人感到失望，用 -ed。
C|The long meeting was so ___ that he fell asleep.|boring;bored;bore;bores|那場長會議無聊到他睡著了。|會議令人無聊，用 boring。
C|I'm ___ of eating the same lunch every day.|tired;tiring;tire;tires|我厭倦每天吃一樣的午餐。|be tired of 表示厭倦。
C|The instructions are very ___. I can't understand them.|confusing;confused;confuse;confuses|這份說明很令人困惑，我看不懂。|說明令人困惑，用 confusing。
O|The children / were excited / about / the school trip.|孩子們對校外教學感到興奮。|excited 搭配 about。
O|It was / a surprising end / to an / interesting story.|那是一個有趣故事的驚人結局。|事物令人驚訝、有趣，都用 -ing。`},
{id:'g16',s:2,t:'附加問句與回答',k:'前面肯定，後面否定；前面否定，後面肯定。',f:['肯定句, 否定附加問句?','否定句, 肯定附加問句?','Let\'s…, shall we?　祈使句, will you?','So do I. / Neither do I.'],d:'附加問句的動詞要和前句同類、同時態，主詞用代名詞。句子裡有 never、hardly、seldom、few、little 就算否定句。',ex:[['You are a student, aren\'t you?','你是學生，對吧？'],['He can\'t swim, can he?','他不會游泳，對吧？'],['I like tea. So do I.','我喜歡茶。我也是。']],bad:['She never eats meat, doesn\'t she?','She never eats meat, does she?','never 已經是否定，後面用肯定。'],q:`
C|You live near here, ___?|don't you;aren't you;do you;doesn't you|你住在這附近，對吧？|live 是一般動詞，肯定句後面用 don't you。
C|She has never been to Korea, ___?|has she;hasn't she;does she;is she|她從沒去過韓國，對吧？|never 是否定，完成式用 has she。
C|Let's take a break, ___?|shall we;will you;don't we;do you|我們休息一下，好嗎？|Let's 固定搭配 shall we。
C|A: I don't like horror movies. B: ___|Neither do I.;So do I.;Neither am I.;I do, too.|甲：我不喜歡恐怖片。乙：我也不喜歡。|附和否定句用 Neither，加助動詞再加主詞。
C|He won the game, ___?|didn't he;doesn't he;hasn't he;wasn't he|他贏了比賽，對吧？|won 是過去式，用 didn't he。
C|A: I'm tired. B: ___|So am I.;So do I.;Neither am I.;So I do.|甲：我累了。乙：我也是。|前句用 am，附和也用 am。
O|Your sister / can drive, / can't she?|你姊姊會開車，對吧？|can 的附加問句用 can't。
O|Turn off / the lights, / will you?|把燈關掉，好嗎？|祈使句後面用 will you。`},
{id:'g17',s:3,t:'對等連接詞',k:'連接的兩邊要長得一樣；動詞看離它最近的主詞。',f:['both A and B ＋ 複數動詞','either A or B / neither A nor B：動詞看 B','not only A but also B：動詞看 B','祈使句, and / or …'],d:'and、but、or 兩邊的詞性要相同：名詞對名詞，V-ing 對 V-ing。「否則」用 or，「就會」用 and。',ex:[['He is both smart and kind.','他又聰明又善良。'],['Neither he nor I am wrong.','他和我都沒錯。'],['Hurry up, or you will be late.','快點，不然你會遲到。']],bad:['She likes singing and to dance.','She likes singing and dancing.','and 兩邊形式要一致。'],q:`
C|Hurry up, ___ you will miss the train.|or;and;but;so|快點，否則你會錯過火車。|「否則」用 or。
C|Neither my parents nor my brother ___ coffee.|drinks;drink;drinking;are drinking|我父母和我弟都不喝咖啡。|動詞看離它最近的 my brother，單數。
C|She is not only a singer ___ an actress.|but also;and also;or;nor|她不只是歌手，也是演員。|not only 搭配 but also。
C|You can ___ stay here or come with us.|either;both;neither;not only|你可以留在這裡，或跟我們一起走。|either 搭配 or。
C|He enjoys hiking, swimming, and ___.|cycling;to cycle;cycle;cycled|他喜歡健行、游泳和騎車。|and 連接的三項形式要一致，都用 V-ing。
C|Both Amy and her sister ___ good at math.|are;is;was;be|艾咪和她妹妹數學都很好。|both A and B 用複數動詞。
O|Study hard, / and / you will pass / the exam.|用功讀書，你就會通過考試。|祈使句加 and，表示「就會」。
O|Neither / the food / nor / the service / was good.|食物和服務都不好。|neither A nor B，動詞看 B。`},
{id:'g18',s:3,t:'因果與讓步',k:'because、although 後面接句子；because of、despite 後面接名詞。',f:['because ＋ 句子；because of ＋ 名詞','although ＋ 句子；despite / in spite of ＋ 名詞','一個句子只用一個連接詞'],d:'中文說「因為…所以…」「雖然…但是…」，英文只能選一個。看到 although 就不能再寫 but，看到 because 就不能再寫 so。',ex:[['Although it was late, he kept working.','雖然很晚了，他還是繼續工作。'],['We stayed in because of the rain.','因為下雨，我們待在室內。']],bad:['Although he is old, but he is strong.','Although he is old, he is strong.','although 和 but 只能留一個。'],q:`
C|___ he was sick, he went to work.|Although;Because;Despite;So|雖然他生病了，還是去上班。|後面是完整句子，意思是「雖然」，用 Although。
C|The flight was canceled ___ the typhoon.|because of;because;although;since that|航班因為颱風取消。|the typhoon 是名詞，用 because of。
C|___ the heavy traffic, we arrived on time.|Despite;Although;Because;Even|儘管交通很塞，我們還是準時到了。|後面是名詞，用 Despite。
C|She practiced every day ___ she could win the contest.|so that;because of;in spite of;although|她每天練習，為的是贏得比賽。|so that 加句子，表示目的。
C|I won't go ___ you come with me.|unless;if;because;so|除非你跟我去，不然我不去。|unless 等於 if not。
C|He was tired, ___ he went to bed early.|so;because;although;but|他累了，所以早早上床睡覺。|前因後果用 so。
O|In spite of / the rain, / they / went hiking.|儘管下雨，他們還是去健行。|in spite of 後面接名詞。
O|She / didn't come / because / she had a cold.|她沒來，因為她感冒了。|because 後面接句子。`},
{id:'g19',s:3,t:'關係代名詞',k:'用 who、which、that 把第二句黏到名詞後面。',f:['人 ＋ who / that','物 ＋ which / that','當受詞時可以省略','the only、最高級、all ＋ that'],d:'關係代名詞已經代替了那個名詞，後面不能再出現 he 或 it。動詞要跟前面的名詞一致。',ex:[['The man who lives upstairs is a doctor.','住樓上的那個男人是醫生。'],['The book that I bought is great.','我買的那本書很棒。']],bad:['The girl who she sings well is my sister.','The girl who sings well is my sister.','who 已經代替 the girl，不能再寫 she。'],q:`
C|The woman ___ is talking to Tom is my aunt.|who;which;whose;where|正在和湯姆說話的女人是我阿姨。|前面是人，後面缺主詞，用 who。
C|This is the camera ___ I bought last week.|which;who;whose;where|這是我上週買的相機。|前面是物，後面缺受詞，用 which。
C|He is the only person ___ knows the password.|that;which;whose;what|他是唯一知道密碼的人。|前面有 the only，常用 that。
C|I like stories that ___ happy endings.|have;has;having;is|我喜歡有快樂結局的故事。|動詞要跟 stories 一致，用複數 have。
C|The boy I ___ at the party is from Canada.|met;met him;who met;meet him|我在派對上認識的男孩來自加拿大。|省略了受格 whom，後面不能再加 him。
C|People ___ exercise regularly are healthier.|who;which;whose;they|規律運動的人比較健康。|前面是人，後面缺主詞，用 who。
O|The bus / that goes / to the zoo / has just left.|開往動物園的公車剛走。|that goes to the zoo 修飾 the bus。
O|I know / a girl / who / speaks four languages.|我認識一個會說四種語言的女孩。|who 引導的子句放在 a girl 後面。`},
{id:'g20',s:3,t:'whose、where 與 what',k:'看關係詞後面缺什麼，就知道選哪一個。',f:['whose ＋ 名詞：某人的','where / when：後面句子完整','what ＝ the thing that：前面沒有名詞','逗號後面不用 that'],d:'同樣是地點，後面句子完整用 where（I live there），缺主詞或受詞用 which（I visited it）。逗號後的 which 還能代替前面整件事。',ex:[['This is the school where I study.','這是我就讀的學校。'],['What he said is true.','他說的是真的。'],['He passed, which surprised us.','他通過了，這讓我們很驚訝。']],bad:['The house where I bought is old.','The house which I bought is old.','bought 缺受詞，用 which。'],q:`
C|I have a friend ___ father is a pilot.|whose;who;which;that|我有一個朋友，他爸爸是機師。|後面接名詞 father，表示「他的」，用 whose。
C|This is the restaurant ___ we first met.|where;which;what;who|這是我們第一次見面的餐廳。|we first met 是完整句子，用 where。
C|___ you need is a good rest.|What;That;Which;Who|你需要的是好好休息。|前面沒有名詞，用 What。
C|Taipei 101, ___ is in Xinyi District, attracts many visitors.|which;that;where;what|位於信義區的臺北 101 吸引很多遊客。|逗號後面不用 that，缺主詞用 which。
C|He was late again, ___ made the boss angry.|which;that;what;who|他又遲到了，這讓老闆很生氣。|which 代替前面整件事。
C|I still remember the day ___ we moved here.|when;which;where;what|我還記得我們搬來這裡的那一天。|前面是時間，後面句子完整，用 when。
O|I don't / believe / what / he said.|我不相信他說的話。|what 等於 the thing that。
O|The town / where I grew up / has changed / a lot.|我長大的小鎮變了很多。|where 子句修飾 the town。`},
{id:'g21',s:3,t:'名詞子句與間接問句',k:'問句放進另一個句子裡，就要變回直述句的順序。',f:['疑問詞 ＋ 主詞 ＋ 動詞','沒有疑問詞用 whether / if','that 子句當受詞，that 可省略'],d:'Where is he? 放進句子變成 I don\'t know where he is。助動詞 do、does、did 要拿掉，把時態還給動詞。',ex:[['Do you know what time it is?','你知道現在幾點嗎？'],['I wonder if she will come.','我想知道她會不會來。']],bad:['I don\'t know where does he live.','I don\'t know where he lives.','間接問句拿掉 does，動詞加 s。'],q:`
C|Can you tell me where ___?|the station is;is the station;the station;does the station|你可以告訴我車站在哪裡嗎？|間接問句用主詞加動詞的順序。
C|I don't know what time ___.|the shop opens;does the shop open;opens the shop;the shop open|我不知道那家店幾點開。|拿掉 does，動詞改成 opens。
C|She asked me ___ I was hungry.|if;that;what;which|她問我餓不餓。|沒有疑問詞的問句，用 if 或 whether。
C|The fact ___ he lied surprised everyone.|that;which;what;whether|他說謊這件事讓大家很驚訝。|that 子句說明 the fact 的內容。
C|Do you remember why ___ angry?|she was;was she;did she;she did|你記得她為什麼生氣嗎？|間接問句用 she was。
C|It depends on ___ the weather is good.|whether;if;that;what|這要看天氣好不好。|介系詞後面用 whether，不用 if。
O|I wonder / how much / this jacket / costs.|我想知道這件外套多少錢。|間接問句用主詞加動詞。
O|Nobody / knows / where / he went.|沒有人知道他去了哪裡。|拿掉 did，動詞用過去式 went。`},
{id:'g22',s:3,t:'比較級與最高級',k:'兩個比用比較級，三個以上比用最高級。',f:['-er / more ＋ than','the -est / the most ＋ in / of','as ＋ 原級 ＋ as','the 比較級, the 比較級：越…越…'],d:'比較級前面可以加 much、far、even、a lot 來加強，不能加 very。倍數放在前面：twice as big as。',ex:[['This box is heavier than that one.','這個箱子比那個重。'],['The more you read, the more you learn.','讀得越多，學得越多。']],bad:['She is more taller than me.','She is taller than me.','taller 已經是比較級，不再加 more。'],q:`
C|This exam was ___ easier than the last one.|much;very;more;most|這次考試比上次簡單多了。|修飾比較級用 much，不用 very。
C|He is ___ student in our class.|the most diligent;more diligent;most diligent;the more diligent|他是我們班最用功的學生。|班上全部比較，用 the 加最高級。
C|The ___ you practice, the better you will be.|more;most;much;many|你練習得越多，就會越好。|the 比較級，the 比較級。
C|My room is not as ___ as yours.|big;bigger;biggest;more big|我的房間沒有你的大。|as 和 as 中間用原級。
C|This bag costs twice ___ that one.|as much as;more than as;as many as;much than|這個包包的價錢是那個的兩倍。|倍數加 as much as，價錢用 much。
C|Of the two shirts, the blue one is ___.|the cheaper;the cheapest;cheapest;more cheap|兩件襯衫中，藍色那件比較便宜。|兩者之中較…的，用 the 加比較級。
O|Health / is / more important / than money.|健康比金錢重要。|多音節形容詞用 more。
O|Taipei / is one of / the busiest cities / in Asia.|臺北是亞洲最繁忙的城市之一。|one of the 最高級，後面接複數名詞。`},
{id:'g23',s:3,t:'介系詞',k:'時間和地點：in 大、on 中、at 小。',f:['in 年月、城市；on 日期、星期、表面；at 時刻、定點','by 在期限前；until 一直到','by ＋ 交通工具；with ＋ 工具'],d:'in 2025、on Monday、at seven。早上是 in the morning，但「星期一早上」有指定哪一天，要用 on Monday morning。',ex:[['The shop opens at nine.','那家店九點開。'],['Finish it by Friday.','在星期五之前完成。'],['I go to school by bus.','我搭公車上學。']],bad:['on 2025','in 2025','年份用 in。'],q:`
C|My birthday is ___ May 5.|on;in;at;by|我的生日是五月五日。|有指定日期，用 on。
C|Please hand in your paper ___ Friday.|by;until;in;since|請在星期五之前交報告。|期限之前用 by。
C|She was born ___ a small village.|in;on;at the;by|她出生在一個小村莊。|在範圍裡面用 in。
C|He cut the paper ___ a pair of scissors.|with;by;in;on|他用剪刀剪紙。|使用工具用 with。
C|We have a meeting ___ Monday morning.|on;in;at;for|我們星期一早上有會議。|指定某天的早上，用 on。
C|The bank is ___ the post office and the bakery.|between;among;through;across|銀行在郵局和麵包店之間。|兩者之間用 between。
O|I will / wait for you / until / six o'clock.|我會等你到六點。|動作持續到某時間，用 until。
O|There is / a picture / on the wall / behind you.|你後面的牆上有一幅畫。|在牆面上用 on。`},
{id:'g24',s:3,t:'形容詞、副詞與程度',k:'形容詞修飾名詞，副詞修飾動詞；連綴動詞後面接形容詞。',f:['look / sound / smell / taste / feel ＋ 形容詞','too ＋ 形容詞 ＋ to V：太…而不能','形容詞 ＋ enough ＋ to V','so ＋ 形容詞 ＋ that；such ＋ 名詞 ＋ that'],d:'hard 是「努力地」，hardly 是「幾乎不」；late 是「晚」，lately 是「最近」。enough 放在形容詞後面、名詞前面。',ex:[['The soup smells good.','這湯聞起來很香。'],['He is old enough to drive.','他年紀夠大，可以開車了。'],['She was so tired that she fell asleep.','她累到睡著了。']],bad:['The music sounds beautifully.','The music sounds beautiful.','sound 是連綴動詞，後面接形容詞。'],q:`
C|The cake tastes ___.|delicious;deliciously;more deliciously;taste|這蛋糕嚐起來很美味。|taste 是連綴動詞，後面接形容詞。
C|The box is ___ heavy for her to carry.|too;so;very;enough|這箱子太重，她搬不動。|too 形容詞 for 人 to V，表示太…而不能。
C|He drives very ___.|carefully;careful;care;carefulness|他開車很小心。|修飾動詞 drives，用副詞。
C|It was ___ a good book that I read it twice.|such;so;very;too|那本書好到我讀了兩遍。|後面是「a 形容詞 名詞」，用 such。
C|I could ___ hear you because of the noise.|hardly;hard;harder;hardest|因為噪音，我幾乎聽不到你說話。|hardly 是「幾乎不」。
C|She isn't ___ to reach the shelf.|tall enough;enough tall;too tall;so tall|她不夠高，拿不到架子上的東西。|enough 放在形容詞後面。
O|The coffee / was so hot / that / I couldn't drink it.|咖啡燙到我沒辦法喝。|so 形容詞 that 句子。
O|He / is too young / to / see this movie.|他年紀太小，不能看這部電影。|too 形容詞 to V。`},
{id:'g25',s:4,t:'假設語氣：與現在相反',k:'說不可能或不是真的事，時態往過去退一步。',f:['If ＋ 過去式 (be 用 were), 主詞 ＋ would / could ＋ 原形','真的可能發生：If ＋ 現在式, will ＋ 原形'],d:'「如果我是你」不可能成真，所以用 If I were you。先判斷這件事有沒有可能，有可能用現在式，沒可能才用過去式。',ex:[['If I were you, I would say sorry.','如果我是你，我會道歉。'],['If I had wings, I could fly.','如果我有翅膀，就能飛了。']],bad:['If I am a bird, I would fly.','If I were a bird, I would fly.','與現在事實相反，be 動詞用 were。'],q:`
C|If I ___ you, I would take the job.|were;am;will be;had been|如果我是你，我會接下這份工作。|與現在事實相反，用 were。
C|If he had more time, he ___ learn to cook.|would;will;did;had|如果他有更多時間，他會學煮飯。|if 子句用過去式，主要子句用 would。
C|If I ___ her phone number, I would call her now.|knew;know;had known;will know|如果我知道她的電話，現在就會打給她。|其實不知道，與現在相反，用過去式 knew。
C|If you ___ this button, the machine will start.|press;pressed;had pressed;would press|如果你按這個按鈕，機器就會啟動。|主要子句是 will，表示真的會發生，用現在式。
C|What would you do if you ___ the lottery?|won;win;will win;have won|如果你中了樂透，你會做什麼？|假想的情況，主要子句是 would，if 用過去式。
C|If it weren't raining, we ___ play outside.|could;can;will;are able to|如果沒在下雨，我們就能在外面玩。|與現在相反，用 could。
O|If I / had a car, / I would / drive you home.|如果我有車，就會載你回家。|與現在相反：if 過去式，would 原形。
O|I would / buy that house / if I / were rich.|如果我很有錢，就會買那棟房子。|if 子句放後面時不用逗號。`},
{id:'g26',s:4,t:'假設語氣：過去、wish 與建議',k:'與過去相反：if 用 had p.p.，主要子句用 would have p.p.。',f:['If ＋ had p.p., would / could have p.p.','wish ＋ 過去式（現在做不到）','wish ＋ had p.p.（後悔過去）','suggest / insist / demand that ＋ 主詞 ＋ 原形'],d:'後悔的事都用這一組。建議、要求類動詞後面的 that 子句，動詞一律用原形，因為省略了 should。',ex:[['If I had studied, I would have passed.','如果我當時有讀書，就會及格了。'],['I wish I were taller.','真希望我高一點。'],['She suggested that he see a doctor.','她建議他去看醫生。']],bad:['If I knew it yesterday, I would have told you.','If I had known it yesterday, I would have told you.','與過去相反，if 子句用 had p.p.。'],q:`
C|If you ___ earlier, you would have caught the bus.|had left;left;have left;leave|如果你早點出門，就趕上公車了。|與過去相反，if 用 had p.p.。
C|I would have helped you if you ___ me.|had asked;asked;have asked;would ask|如果你當時有找我，我就會幫你。|主要子句是 would have p.p.，if 用 had p.p.。
C|I wish I ___ speak French.|could;can;will;may|真希望我會說法語。|wish 表示現在做不到，用過去式 could。
C|I wish I ___ harder when I was in school.|had studied;study;have studied;would study|真希望我在學時更用功。|後悔過去的事，用 had p.p.。
C|The doctor suggested that she ___ more water.|drink;drinks;drank;drinking|醫生建議她多喝水。|suggest that 後面省略 should，用原形。
C|Without your help, I ___ the project last month.|couldn't have finished;can't finish;couldn't finish it;won't have finished|沒有你的幫忙，我上個月就無法完成專案。|without 代替 if 子句，與過去相反，用 could have p.p.。
O|If he / had driven carefully, / the accident / wouldn't have happened.|如果他當時小心開車，意外就不會發生。|與過去相反的完整句型。
O|I wish / I had / more time / to travel.|真希望我有更多時間旅行。|與現在相反，wish 後面用過去式 had。`},
{id:'g27',s:4,t:'分詞構句',k:'兩句主詞相同時，刪掉連接詞和主詞，動詞變成分詞。',f:['主動：V-ing …, 主詞 ＋ 動詞','被動：p.p. …, 主詞 ＋ 動詞','更早發生：Having p.p. …','with ＋ 受詞 ＋ V-ing / p.p.'],d:'關鍵是看逗號後面的主詞：主詞自己做動作用 V-ing，主詞被做用過去分詞。',ex:[['Seeing the police, he ran away.','看到警察，他就跑了。'],['Seen from above, the city is beautiful.','從上面看，這座城市很美。']],bad:['Walking home, the rain started.','Walking home, I got caught in the rain.','走路的是我，所以逗號後面的主詞要是 I。'],q:`
C|___ tired, she went to bed early.|Feeling;Felt;Feel;To feeling|覺得累了，她早早上床睡覺。|主詞 she 自己覺得，用 V-ing。
C|___ in simple English, the book is easy to read.|Written;Writing;Write;Wrote|這本書用簡單的英文寫成，很好讀。|書是被寫的，用過去分詞。
C|___ his homework, he went out to play.|Having finished;Finished;Finish;Being finished|做完功課後，他出去玩了。|先完成功課，用 Having p.p.。
C|She listened to the music with her eyes ___.|closed;closing;close;to close|她閉著眼睛聽音樂。|眼睛是被閉上的，with 受詞 p.p.。
C|Not ___ what to say, he kept silent.|knowing;known;know;knew|不知道該說什麼，他保持沉默。|否定的分詞構句是 Not 加 V-ing。
C|The girl ___ next to me is my cousin.|sitting;sat;sits;is sitting|坐在我旁邊的女孩是我表妹。|由 who is sitting 省略而來，主動用 V-ing。
O|Walking / down the street, / I met / an old friend.|走在街上時，我遇到一位老朋友。|走路的人和遇到朋友的人都是 I。
O|The languages / spoken here / are Chinese / and Taiwanese.|這裡說的語言是中文和臺語。|語言是被說的，用過去分詞 spoken。`},
{id:'g28',s:4,t:'倒裝句',k:'否定詞或 Only 放句首，後面要像問句一樣倒裝。',f:['Never / Seldom / Hardly ＋ 助動詞 ＋ 主詞 ＋ 動詞','Only ＋ 時間或方法 ＋ 助動詞 ＋ 主詞','Not only … but also；Not until …','Here / There ＋ 動詞 ＋ 名詞'],d:'把句子想成問句的順序就對了：I have never seen it 變成 Never have I seen it。沒有助動詞時，請 do、does、did 來幫忙。',ex:[['Never have I seen such a big fish.','我從沒看過這麼大的魚。'],['Only then did I understand.','直到那時我才明白。']],bad:['Never I have been there.','Never have I been there.','Never 放句首，have 要移到主詞前面。'],q:`
C|Never ___ such a beautiful sunset.|have I seen;I have seen;I saw;have seen I|我從沒看過這麼美的夕陽。|Never 放句首要倒裝。
C|Only after the exam ___ relax.|did he;he did;he;does he can|考完試後，他才放鬆下來。|Only 加時間放句首，主要子句倒裝。
C|Not until midnight ___ home.|did she get;she got;she did get;got she did|直到半夜她才到家。|Not until 放句首，後面倒裝。
C|Seldom ___ late for school.|is Mary;Mary is;does Mary;Mary does|瑪莉很少上學遲到。|Seldom 是否定詞，be 動詞移到主詞前。
C|Not only ___ English, but he also speaks Thai.|does he speak;he speaks;he does speak;speaks he does|他不只會說英語，也會說泰語。|Not only 放句首，那一句要倒裝。
C|Here ___ the bus!|comes;come;is come;does come|公車來了！|Here 放句首，動詞在名詞主詞前，單數用 comes。
O|Little / did I know / that / he was a singer.|我一點都不知道他是歌手。|Little 是否定意思，放句首要倒裝。
O|Only by / working hard / can you / succeed.|只有努力，你才能成功。|Only 加方法放句首，can 移到主詞前。`},
{id:'g29',s:4,t:'It 的用法與花費動詞',k:'It 可以先占住主詞位置，真正的主詞放在後面。',f:['It is ＋ 形容詞 ＋ for 人 ＋ to V','It is ＋ 強調的部分 ＋ that …','It takes 人 時間 to V','人 spend 時間或錢 V-ing；人 pay 錢 for；物 cost 人 錢'],d:'四個「花費」看主詞：It takes、人 spend、人 pay、物 cost。形容詞在稱讚或批評「人」時，用 of：It is kind of you。',ex:[['It took me an hour to get here.','我花了一小時才到這裡。'],['It was Tom that broke the cup.','打破杯子的是湯姆。']],bad:['I spent two hours to finish it.','I spent two hours finishing it.','spend 後面接 V-ing。'],q:`
C|It ___ me three days to read the book.|took;spent;cost;paid|我花了三天讀完那本書。|It 開頭加 to V，用 take。
C|She ___ NT$500 on this shirt.|spent;cost;took;paid|她花了五百元買這件襯衫。|人當主詞，後面有 on，用 spend。
C|How much did the ticket ___ you?|cost;spend;pay;take|這張票花了你多少錢？|物當主詞，用 cost。
C|It is kind ___ you to help me.|of;for;to;with|你人真好，願意幫我。|kind 形容人的特質，用 of。
C|It was in this park ___ I first met her.|that;which;what;where that|我第一次遇見她就是在這座公園。|強調句型 It was 某部分 that。
C|I ___ NT$200 for the taxi.|paid;spent;cost;took|我付了兩百元計程車費。|人當主詞，後面有 for，用 pay。
O|It is / difficult for him / to wake up / early.|早起對他來說很困難。|It is 形容詞 for 人 to V。
O|She / spends / an hour / walking her dog / every day.|她每天花一小時遛狗。|spend 時間 V-ing。`},
{id:'g30',s:4,t:'轉折副詞與標點',k:'however、therefore 不是連接詞，不能只用逗號連接兩句。',f:['句子. However, 句子.　句子; however, 句子.','therefore 因此；otherwise 否則；moreover 而且','for example / in addition / as a result / on the other hand'],d:'克漏字最愛考這些字。做法是先判斷前後兩句的關係：相反選 however，因果選 therefore，加強選 moreover，再選答案。',ex:[['It was cold. However, we went swimming.','天氣很冷，不過我們還是去游泳。'],['He was sick; therefore, he stayed home.','他生病了，因此待在家。']],bad:['He is rich, however, he is not happy.','He is rich; however, he is not happy.','however 前面要用句號或分號。'],q:`
C|The hotel was cheap. ___, it was very clean.|Moreover;Instead;Otherwise;For example|這家旅館很便宜，而且非常乾淨。|兩個優點相加，用 Moreover。
C|You should save money now. ___, you will be in trouble later.|Otherwise;Therefore;Moreover;However|你現在該存錢，否則之後會有麻煩。|「否則」用 Otherwise。
C|He studied hard. ___, he didn't pass the exam.|However;Therefore;As a result;In addition|他很用功，然而沒有通過考試。|前後相反，用 However。
C|The road was closed; ___, we had to take another way.|therefore;however;otherwise;for example|道路封閉，因此我們得走另一條路。|前因後果，用 therefore。
C|Many fruits are rich in vitamin C. ___, oranges and kiwis are good choices.|For example;However;Otherwise;Instead|很多水果富含維生素 C，例如柳橙和奇異果都是好選擇。|後面舉例，用 For example。
C|She didn't take the bus. ___, she walked home.|Instead;Therefore;Otherwise;Moreover|她沒有搭公車，而是走路回家。|用另一件事取代，用 Instead。
O|It rained heavily. / As a result, / the game / was canceled.|雨下得很大，結果比賽取消了。|As a result 後面加逗號。
O|I like this coat; / however, / it is / too expensive.|我喜歡這件外套，不過它太貴了。|分號加 however 加逗號。`}
];
