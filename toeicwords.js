// 多益補充單字。選字依據：TOEIC Service List 1.2 與 New General Service List 1.2
// 作者 Browne, C., Culligan, B., Phillips, J.，CC BY-SA 4.0，https://www.newgeneralservicelist.com/
// 只取用選字與詞頻順序；分級、中文和這個檔案裡的例句為自編，本檔以 CC BY-SA 4.0 釋出。不是 ETS 官方字表。
// 開頭是 = 的字，中文和例句沿用其他街道已有的內容
{const to=window.TRACKS.find(t=>t.id==='to'),L=new Map;
for(const k of['tc','ds','web','ch','hs'])for(const u of window.TRACKS.find(t=>t.id===k)?.units||[])for(const l of u.words.trim().split('\n'))L.set(l.slice(0,l.indexOf('|')).toLowerCase(),l);
for(const u of to.units){let n=+u.name.slice(0,3),s=u.name.slice(4);if(n===650)n=/生產與品管|房地產|環保與能源|職場動詞/.test(s)?700:600;u.lv=n;u.name=n+'｜'+s}
const add=(id,lv,n,ws)=>to.units.push({id,lv,name:lv+'｜'+n,words:ws.trim().split('\n').map(l=>l[0]==='='?L.get(l.slice(1)):l).join('\n')});
add('to52',400,'居家與廚房',`
=sofa
=bench
=bathroom
=towel
=bowl
=knife
=stair
=yard
=garden
=apartment
=closet
=refrigerator
=garbage
=trash
=blanket
=pillow
=oven
=microwave
=pan
=pool`);
add('to53',400,'食物與飲料',`
=salad
=soup
=juice
=tomato
=apple
=pie
=cookie
=popcorn
=bean
=butter
=sandwich
=pizza
=hamburger
=steak
=pepper
=tuna
=vanilla
=pasta
=flour
=flavor`);
add('to54',400,'衣物與配件',`
=pants
=jeans
=glove
=jacket
=uniform
=belt
=pocket
=tie
=pair
=sweater
=sock
=raincoat
=necklace
=wallet
=umbrella
=purse
=scarf
=backpack
=cloth
=sleeve`);
add('to55',400,'休閒與運動',`
=baseball
=basketball
=soccer
=volleyball
=gymnasium
=hobby
=zoo
=violin
=drum
=festival
=club
=photograph
=exercise
=hike
=jog
=surf
=skate
=runner
=puzzle
=jazz`);
add('to56',400,'身體與健康',`
=headache
=medicine
=health
=healthy
=vitamin
=pill
=flu
=sleepy
=thirsty
=asleep
=habit
=hurt
=skin
=stomach
=nap
=disease
=pain
=drug
=massage
=allergy`);
add('to57',400,'科技與媒體',`
=media
=cellphone
laptop|n.|筆記型電腦|She takes her *laptop* to every meeting.|她每次開會都帶筆記型電腦。
e-book|n.|電子書|I read an *e-book* on the train.|我在火車上看電子書。
=program
=telephone
=newspaper
=television
=radio
=video
=internet
=text
=mail
=online
=news
=movie
=tape
=magazine
webpage|n.|網頁|The *webpage* takes a long time to open.|這個網頁要很久才打得開。
=smartphone`);
add('to58',400,'街道與車輛',`
=airplane
=truck
=motorcycle
=automobile
=boat
=ship
=road
=square
=block
=area
=town
=market
=shop
=center
=sidewalk
=lane
=tunnel
=downstairs
=upstairs
=exit`);
add('to59',400,'數字與時間',`
=o'clock
=hour
=minute
=quarter
=century
=season
=twice
=once
=dozen
=hundred
=thousand
=million
=cent
=several
=enough
=period
=lately
=seldom
=sometime
=anytime`);
add('to60',400,'天氣與自然',`
=snowy
=windy
=icy
=chilly
=fog
=warm
=dry
=cool
=heat
=nature
=mountain
=river
=lake
=forest
=flood
=earthquake
=tropical
=hurricane
=rainfall
=humidity`);
add('to61',400,'基本形容詞',`
=polite
=noisy
=tidy
=dull
=lovely
=strange
=serious
=special
=certain
=common
=main
=sharp
=straight
=dirty
=sweet
=excellent
=sure
=funny
=proud
=honest`);
add('to62',400,'基本動詞三',`
=allow
=appear
=become
=believe
=borrow
=collect
=cover
=define
=drive
=enjoy
=enter
=fill
=guess
=hate
=knock
=notice
=pass
=repeat
=throw
=treat`);
add('to63',400,'基本動詞四',`
=fry
=bake
=clap
=cheer
=dial
=quit
=add
=begin
=break
=catch
=follow
=grow
=happen
=keep
=remember
=understand
=wash
=smile
=win
=forget`);
add('to64',400,'基本名詞',`
=ability
=chance
=choice
=reason
=matter
=rule
=level
=case
=fact
=group
=interest
=knowledge
=lesson
=subject
=language
=sentence
=topic
=error
=example
=piece`);
add('to65',400,'位置與程度',`
=probably
=perhaps
=finally
=either
=except
=across
=below
=beside
=outside
=inside
=especially
=quite
=almost
=maybe
=somewhere
=anywhere
=instead
=together
=rather
=within`);
add('to66',400,'身邊的人',`
=neighbor
=relative
=classmate
=gardener
=beginner
=businessman
=officer
=adult
=lady
=gentleman
=guy
=cleaner
=traveler
=captain
=carpenter
=player
mister|n.|先生（稱呼男性）|Excuse me, *mister*, is this your umbrella?|先生，不好意思，這是您的雨傘嗎？
actress|n.|女演員|The *actress* won a prize for the movie.|那位女演員以這部電影得獎。
baker|n.|麵包師傅|The *baker* starts work at four in the morning.|麵包師傅凌晨四點開始工作。
=librarian`);
add('to67',400,'吃喝與購物',`
=bookstore
=grocery
=cafeteria
=buffet
=barbecue
=mall
café|n.|咖啡館|Let's meet at the *café* across the street.|我們在對街的咖啡館見面吧。
gym|n.|健身房|The hotel has a *gym* on the second floor.|飯店二樓有健身房。
ice cream|n.|冰淇淋|Would you like some *ice cream* for dessert?|甜點想吃冰淇淋嗎？
birthday|n.|生日|We bought a cake for her *birthday*.|我們為她的生日買了蛋糕。
candy|n.|糖果|There is a bowl of *candy* on the counter.|櫃台上有一碗糖果。
donut|n.|甜甜圈|He had coffee and a *donut* for breakfast.|他早餐喝咖啡配甜甜圈。
cheeseburger|n.|起司漢堡|I'll have a *cheeseburger* and a cola.|我要一個起司漢堡和一杯可樂。
=dine
=cinema
shopper|n.|購物的人|The mall was full of *shoppers*.|購物中心裡擠滿了購物的人。
seller|n.|賣家|The *seller* will ship the item tomorrow.|賣家明天會寄出商品。
cab|n.|計程車（口語）|We took a *cab* to the airport.|我們搭計程車去機場。
=tasty
=outdoor`);
add('to68',500,'學校與學習',`
=homework
=textbook
=workbook
=semester
=scholarship
=campus
=student
=education
=university
=college
=examination
=essay
=pupil
=science
=history
=educate
=scholar
=chemistry
=physics
=biology`);
add('to69',500,'家中物品',`
=ink
=nail
=soap
=rug
=vase
=heater
=plug
=bulb
=basement
=balcony
=laundry
=lawn
=bookcase
=fork
=comb
=cage
=mask
=rubber
=wool
=plastic`);
add('to70',500,'度量單位',`
=gram
=kilogram
=centimeter
=kilometer
=gallon
=ton
=inch
=pound
=weight
=height
=depth
=length
=distance
=amount
=figure
=sum
=average
=subtract
=scale
=speed`);
add('to71',500,'旅途風景',`
=cabin
=jet
=deck
=dock
=aboard
=tow
=brake
=gasoline
=suburb
=countryside
=statue
=coast
=ocean
=port
=harbor
=tourism
=adventure
=tent
=overseas
=crane`);
add('to72',500,'表演與活動',`
=poster
=parade
=firework
=circus
=balloon
=pottery
=microphone
=artist
=stage
=drama
=musician
=band
=leisure
=pet
=elephant
=whale
=jewelry
=diamond
=photography
=sculpture`);
add('to73',500,'各行各業',`
=banker
=housekeeper
=inspector
=tailor
=ambassador
=lawyer
=farmer
=singer
=actor
=writer
=scientist
=dealer
=adviser
=producer
=designer
=judge
=director
=leader
=junior
=lifeguard`);
add('to74',500,'形容人',`
=generous
=optimistic
=eager
=energetic
=casual
=superior
=nervous
=calm
=gentle
=curious
=brilliant
=mature
=sensitive
=absent
=anxious
=friendly
=smart
=lazy
=neat
=careless`);
add('to75',500,'形容事物',`
=electrical
=colorful
=costly
=indoor
=handy
=harmful
=desirable
=enjoyable
=meaningful
=satisfactory
=ongoing
=vacant
=probable
=terrific
=smooth
=solid
=tight
=rough
=loose
=raw`);
add('to76',500,'時間與頻率二',`
=shortly
=yearly
=hourly
=afterward
=someday
=anyhow
=lifetime
=recent
=current
=final
=sudden
=rapid
=immediate
=constant
=frequent
=routine
=decade
=rare
=meanwhile
=forever`);
add('to77',500,'實用動詞一',`
=interrupt
=decorate
=omit
=leak
=shorten
=spill
=erase
=dislike
=spray
=pollute
=dive
=clip
=gossip
=exist
=suppose
=imagine
=argue
=avoid
=prove
=seek`);
add('to78',500,'實用動詞二',`
=accept
=consider
=continue
=realize
=affect
=contain
=supply
=select
=reject
=greet
=recognize
=announce
=release
=explore
=complain
=afford
=attract
=observe
=prevent
=vary`);
add('to79',500,'實用動詞三',`
=advise
=assume
=warn
=relax
=rush
=rely
=investigate
=detect
=confuse
=communicate
=compete
=connect
=represent
=reveal
=freeze
=unite
=hesitate
=pretend
=admire
=capture`);
add('to80',500,'想法與條件',`
=clue
=spite
=necessity
=excellence
=guidance
=similarity
=patience
=rumor
=effort
=effect
=factor
=condition
=detail
=difference
=purpose
=influence
=method
=opportunity
=situation
=variety`);
add('to81',500,'產業與社會',`
=industry
=government
=system
=society
=production
=tax
=income
=wage
=capital
=fund
=credit
=trade
=quality
=value
=organization
=population
=region
=private
=commercial
=official`);
add('to82',500,'工作流程',`
=responsibility
=relationship
=discussion
=process
=product
=material
=operation
=preparation
=database
=technology
=response
=emergency
=safety
=instruction
=description
=summary
=outline
=comparison
=expectation
=definition`);
add('to83',500,'工作人員（-er）',`
receptionist|n.|櫃台接待員|The *receptionist* asked me to sign in.|接待員請我簽到。
coworker|n.|同事|I often have lunch with my *coworkers*.|我常和同事一起吃午餐。
trainer|n.|訓練員；教練|The *trainer* showed us how to use the machine.|訓練員示範怎麼使用這台機器。
advisor|n.|顧問|Talk to a financial *advisor* before you invest.|投資前先和財務顧問談談。
developer|n.|開發者；開發商|The *developer* fixed the bug in one day.|開發者一天就修好了那個錯誤。
provider|n.|供應商；提供者|Please contact your Internet *provider*.|請聯絡你的網路供應商。
announcer|n.|播報員|The *announcer* read out the names of the winners.|播報員念出得獎者的名字。
presenter|n.|主講人；簡報者|The next *presenter* will talk about marketing.|下一位主講人會談行銷。
programmer|n.|程式設計師|We need two more *programmers* for this project.|這個專案還需要兩名程式設計師。
salesman|n.|男推銷員；業務員|The *salesman* gave me a discount.|業務員給了我折扣。
salespeople|n.|業務人員（複數）|Our *salespeople* visit customers every week.|我們的業務人員每週拜訪客戶。
businessperson|n.|商務人士|She is a successful *businessperson*.|她是成功的商務人士。
firefighter|n.|消防員|The *firefighters* arrived in five minutes.|消防員五分鐘就到了。
rider|n.|騎士；乘客|All bus *riders* must buy a ticket.|所有公車乘客都必須買票。
hiker|n.|健行者|The *hikers* stopped to rest by the river.|健行者在河邊停下來休息。
explorer|n.|探險家|The museum has old maps made by *explorers*.|博物館收藏了探險家製作的古地圖。
planner|n.|規劃人員|The event *planner* booked a large hall.|活動規劃人員訂了一間大會場。
reviewer|n.|評論者；審查者|The *reviewer* gave the restaurant four stars.|評論者給那家餐廳四顆星。
recruiter|n.|招募人員|A *recruiter* called me about the job.|招募人員打電話跟我談那份工作。
subscriber|n.|訂閱者|*Subscribers* can read every article for free.|訂閱者可以免費閱讀所有文章。`);
add('to84',500,'副詞（-ly）',`
correctly|adv.|正確地|Please make sure your name is spelled *correctly*.|請確認您的名字拼寫正確。
accurately|adv.|準確地|The machine measures weight *accurately*.|這台機器能準確測量重量。
commonly|adv.|普遍地；通常|This tool is *commonly* used in kitchens.|這種工具在廚房裡很常用。
efficiently|adv.|有效率地|The new system helps us work more *efficiently*.|新系統讓我們工作更有效率。
strictly|adv.|嚴格地|Smoking is *strictly* forbidden here.|這裡嚴格禁止吸菸。
temporarily|adv.|暫時地|The elevator is *temporarily* out of service.|電梯暫時停止使用。
annually|adv.|每年一次地|The conference is held *annually*.|這場會議每年舉辦一次。
safely|adv.|安全地|The package arrived *safely*.|包裹安全送達了。
steadily|adv.|穩定地|Sales have grown *steadily* this year.|今年業績穩定成長。
separately|adv.|分開地|We would like to pay *separately*.|我們想要分開付款。
locally|adv.|在當地|All our vegetables are grown *locally*.|我們的蔬菜都在當地種植。
smoothly|adv.|順利地|The meeting went *smoothly*.|會議進行得很順利。
repeatedly|adv.|反覆地|He *repeatedly* asked for a refund.|他一再要求退款。
silently|adv.|安靜無聲地|She read the letter *silently*.|她默默地讀了那封信。
loudly|adv.|大聲地|Please do not talk *loudly* in the library.|請不要在圖書館大聲說話。
unusually|adv.|異常地|It is *unusually* warm for December.|以十二月來說，天氣異常溫暖。
wisely|adv.|明智地|Spend your money *wisely*.|要明智地花錢。
officially|adv.|正式地|The new store *officially* opens on Monday.|新店星期一正式開幕。
poorly|adv.|差勁地|The product sold *poorly* last year.|這項產品去年賣得很差。
fortunately|adv.|幸運地|*Fortunately*, nobody was hurt.|幸運的是，沒有人受傷。`);
add('to85',500,'實用小物',`
=tag
=kit
=pole
=gum
=pad
=ray
=junk
=jam
=postcard
=tablet
=alike
=whoever
=bacteria
=restroom
=mosquito
=bug
=badge
=broom
=cord
=helmet`);
add('to86',600,'文書處理',`
=fax
=enclose
=manual
=cabinet
=bulletin
=signature
=graph
=diagram
=identification
=revision
=translation
=statistics
=timetable
=classify
=insert
=sketch
=portable
=calculation
=usage
=logical`);
add('to87',600,'專長與個性',`
=instructor
=mechanic
=conductor
=translator
=economist
=founder
=messenger
=lecturer
=merchant
=amateur
=needy
=vegetarian
=influential
=ambitious
=loyal
=fluent
=artistic
=athletic
=creativity
=occupation`);
add('to88',600,'旅行與文化',`
=depart
=ferry
=overnight
=embassy
=monument
=satellite
=convenience
=retreat
=recreation
=relaxation
=costume
=elegant
=authentic
=mineral
=mild
=stripe
=cushion
=stereo
=sew
=oval`);
add('to89',600,'商務形容詞',`
=outstanding
=thorough
=productive
=definite
=economical
=profitable
=realistic
=mechanical
=informative
=favorable
=dynamic
=delicate
=evident
=reluctant
=tremendous
=partial
=prominent
=suspicious
=desperate
=contrary`);
add('to90',600,'商業運作',`
=goods
=workplace
=distribution
=commerce
=publicity
=circulation
=authority
=popularity
=prediction
=assembly
=bankrupt
=violation
=acceptance
=resignation
=assurance
=accuracy
=aspect
=merit
=drill
=invention`);
add('to91',600,'中階動詞',`
=annoy
=frustrate
=instruct
=cooperate
=furnish
=assemble
=equip
=congratulate
=mislead
=alert
=fasten
=polish
=amuse
=overlook
=relieve
=absorb
=await
=convey
=memorize
=forbid`);
add('to92',600,'感謝與回憶',`
=appreciation
=apology
=graduation
=diploma
=courtesy
=accent
=enthusiasm
=farewell
=reunion
=biography
=decoration
=hesitation
=inspiration
=disgust
=repetition
=microscope
=habitual
=interfere
=circulate
=resemble`);
add('to93',600,'相反字首（un- in-）',`
unhappy|adj.|不滿意的；不開心的|The customer was *unhappy* with the service.|顧客對服務不滿意。
incomplete|adj.|不完整的|Your application form is *incomplete*.|您的申請表不完整。
inexpensive|adj.|不貴的|We stayed at an *inexpensive* hotel.|我們住在一家不貴的飯店。
informal|adj.|非正式的|It was an *informal* meeting over coffee.|那是一場喝咖啡聊聊的非正式會議。
unlimited|adj.|無限制的|The plan includes *unlimited* calls.|這個方案包含無限通話。
irregular|adj.|不規則的；不定時的|Nurses often work *irregular* hours.|護理師的工作時間常常不固定。
unsure|adj.|不確定的|I am *unsure* which form to use.|我不確定該用哪張表格。
inappropriate|adj.|不恰當的|Jeans are *inappropriate* for the interview.|面試穿牛仔褲並不恰當。
unexpected|adj.|意外的|We had an *unexpected* visitor today.|今天我們有一位意外的訪客。
unnecessary|adj.|不必要的|Let's cut *unnecessary* costs.|我們來刪減不必要的開銷。
unavailable|adj.|無法使用的；沒空的|The manager is *unavailable* this afternoon.|經理今天下午沒空。
insufficient|adj.|不足的|The payment failed because of *insufficient* funds.|因為餘額不足，付款失敗。
unfamiliar|adj.|不熟悉的|I am *unfamiliar* with this software.|我不熟悉這套軟體。
uncomfortable|adj.|不舒服的|These seats are *uncomfortable*.|這些座位很不舒服。
unused|adj.|未使用的|You can return *unused* items within ten days.|未使用的商品可在十天內退回。
unpleasant|adj.|令人不快的|There is an *unpleasant* smell in the kitchen.|廚房裡有一股難聞的味道。
unpaid|adj.|未付款的；無薪的|She has two *unpaid* bills.|她有兩張帳單還沒付。
impatient|adj.|不耐煩的|The passengers became *impatient* after an hour.|一小時後，乘客開始不耐煩。
indirect|adj.|間接的|We took an *indirect* flight through Tokyo.|我們搭了經東京轉機的班機。
unreliable|adj.|不可靠的|The old printer is slow and *unreliable*.|那台舊印表機又慢又不可靠。`);
add('to94',600,'再一次（re-）',`
reschedule|v.|重新安排時間|Can we *reschedule* the meeting for Friday?|我們可以把會議改到星期五嗎？
rearrange|v.|重新排列|We *rearranged* the chairs for the party.|我們為了派對重新排了椅子。
reopen|v.|重新開放|The museum will *reopen* next month.|博物館下個月重新開放。
remodel|v.|改建；裝修|They plan to *remodel* the lobby.|他們打算裝修大廳。
redecorate|v.|重新裝潢|We *redecorated* the office last summer.|我們去年夏天重新裝潢了辦公室。
reconsider|v.|重新考慮|Please *reconsider* our offer.|請重新考慮我們的提議。
redesign|v.|重新設計|The company *redesigned* its website.|公司重新設計了網站。
rewrite|v.|改寫；重寫|I had to *rewrite* the whole report.|我得重寫整份報告。
renewal|n.|更新；續約|Your membership is due for *renewal*.|您的會員資格該續約了。
recur|v.|再次發生|If the problem *recurs*, call us right away.|如果問題再次發生，請立刻打給我們。
relocation|n.|搬遷；調職|The company will pay for your *relocation*.|公司會支付你的搬遷費用。
=reproduce
=resume
=refresh
=retrieve
=reinforce
=reassure
rebate|n.|部分退款|You will get a ten-dollar *rebate* by mail.|你會收到寄來的十美元退款。
refundable|adj.|可退款的|The deposit is not *refundable*.|訂金不能退款。
reimbursement|n.|費用報銷|Keep your receipts for *reimbursement*.|請保留收據以便報銷。`);
add('to95',600,'辦公用品與空間',`
stapler|n.|釘書機|May I borrow your *stapler*?|可以借一下你的釘書機嗎？
toner|n.|碳粉|The copier is out of *toner*.|影印機沒有碳粉了。
sticker|n.|貼紙|Put a *sticker* on each box.|在每個箱子貼上貼紙。
handbook|n.|手冊|The rules are in the employee *handbook*.|規定寫在員工手冊裡。
pamphlet|n.|小冊子|The *pamphlet* lists all the tours.|這本小冊子列出所有行程。
boardroom|n.|董事會會議室|The directors are waiting in the *boardroom*.|董事們正在會議室裡等。
storeroom|n.|儲藏室|Extra paper is kept in the *storeroom*.|多的紙放在儲藏室。
headphone|n.|耳機|Please use *headphones* in the library.|在圖書館請使用耳機。
adapter|n.|轉接頭|You need an *adapter* to charge your phone there.|你在那裡充電需要轉接頭。
cordless|adj.|無線的（不用電線）|He bought a *cordless* vacuum.|他買了一台無線吸塵器。
wireless|adj.|無線的（網路、訊號）|The café offers free *wireless* Internet.|這家咖啡館提供免費無線網路。
timer|n.|計時器|Set the *timer* for ten minutes.|把計時器設定為十分鐘。
mini|adj.|迷你的|Each room has a *mini* refrigerator.|每個房間都有一台迷你冰箱。
walkway|n.|走道；人行通道|A covered *walkway* connects the two buildings.|有遮棚的通道連接兩棟大樓。
lunchtime|n.|午餐時間|The bank is busiest at *lunchtime*.|銀行在午餐時間最忙。
memorandum|n.|備忘錄（memo 的全寫）|A *memorandum* was sent to all staff.|公司發了一份備忘錄給全體員工。
photocopy|n.|影本|Please attach a *photocopy* of your ID.|請附上身分證影本。
lab|n.|實驗室|The samples were sent to the *lab*.|樣品已送到實驗室。
modem|n.|數據機|Turn the *modem* off and on again.|把數據機關掉再打開。
tech|n.|科技；技術（口語）|She works for a *tech* company.|她在一家科技公司工作。`);
add('to96',600,'旅館與度假',`
airfare|n.|機票費用|*Airfare* is higher in the summer.|夏天機票比較貴。
sightsee|v.|觀光|We had one free day to *sightsee*.|我們有一天空檔可以觀光。
excursion|n.|短程旅行|The *excursion* includes lunch and a guide.|這趟短程旅行包含午餐和導遊。
getaway|n.|短暫的度假|The island is perfect for a weekend *getaway*.|這座島很適合週末度假。
concierge|n.|飯店禮賓人員|The *concierge* booked us a table.|禮賓人員幫我們訂了位子。
doorman|n.|門房|The *doorman* opened the taxi door for us.|門房幫我們打開計程車門。
sauna|n.|三溫暖；蒸氣浴|Guests can use the *sauna* for free.|房客可以免費使用三溫暖。
spa|n.|水療中心|She spent the afternoon at the *spa*.|她整個下午都在水療中心。
seaside|n.|海邊|They rented a house at the *seaside*.|他們在海邊租了一間房子。
underground|adj.|地下的|The building has an *underground* parking lot.|這棟大樓有地下停車場。
railway|n.|鐵路|The *railway* connects the two cities.|這條鐵路連接兩座城市。
mileage|n.|行駛里程|This car has low *mileage*.|這輛車的里程數很低。
amenity|n.|便利設施|The hotel's *amenities* include a pool and a gym.|飯店設施包括泳池和健身房。
vacate|v.|騰出；搬離|Guests must *vacate* their rooms by eleven.|房客必須在十一點前退出房間。
occupancy|n.|入住率；使用|Hotel *occupancy* is high in July.|飯店七月的入住率很高。
checkout|n.|結帳處；退房|There was a long line at the *checkout*.|結帳處排了很長的隊伍。
toiletry|n.|盥洗用品|Free *toiletries* are in the bathroom.|浴室裡有免費的盥洗用品。
deluxe|adj.|豪華的|We upgraded to a *deluxe* room.|我們升級到豪華客房。
sunscreen|n.|防曬乳|Don't forget to bring *sunscreen*.|別忘了帶防曬乳。
sunshine|n.|陽光|The garden gets plenty of *sunshine*.|花園的陽光很充足。`);
add('to97',600,'宴客與居家',`
refreshment|n.|茶點|*Refreshments* will be served after the talk.|演講後會供應茶點。
appetizer|n.|開胃菜|We ordered two *appetizers* to share.|我們點了兩道開胃菜一起吃。
entrée|n.|主菜|Each *entrée* comes with a salad.|每份主菜都附沙拉。
luncheon|n.|（正式的）午宴|The *luncheon* will honor retired staff.|這場午宴將向退休員工致敬。
caterer|n.|外燴業者|The *caterer* will bring food for sixty people.|外燴業者會帶六十人份的食物來。
cookbook|n.|食譜書|This *cookbook* has a hundred easy recipes.|這本食譜書有一百道簡單的菜。
homemade|adj.|自製的|The shop sells *homemade* jam.|這家店賣自製果醬。
culinary|adj.|烹飪的|He studied at a *culinary* school in Paris.|他在巴黎的烹飪學校念書。
tablecloth|n.|桌巾|The waiter put a clean *tablecloth* on the table.|服務生在桌上鋪了乾淨的桌巾。
dishwasher|n.|洗碗機|Put the plates in the *dishwasher*.|把盤子放進洗碗機。
cooler|n.|冷藏箱|The drinks are in the *cooler*.|飲料在冷藏箱裡。
conditioner|n.|潤髮乳；調節器|The air *conditioner* is broken again.|冷氣機又壞了。
condominium|n.|獨立產權公寓|They bought a *condominium* near the park.|他們在公園附近買了一間公寓。
homeowner|n.|屋主|*Homeowners* should check their roofs once a year.|屋主每年應該檢查一次屋頂。
renter|n.|承租人|*Renters* must give one month's notice.|承租人必須提前一個月通知。
mower|n.|割草機|He is pushing a lawn *mower*.|他正推著割草機。
fixture|n.|固定設備（如燈具）|The light *fixtures* need to be replaced.|這些燈具需要更換。
lighter|n.|打火機|*Lighters* are not allowed in checked bags.|託運行李不能放打火機。
housekeeping|n.|客房清潔；家務|Call *housekeeping* if you need more towels.|需要更多毛巾請打給客房清潔部。
sewer|n.|下水道|Workers are repairing the *sewer* pipes.|工人正在修理下水道管線。`);
add('to98',600,'消費與生活',`
retailer|n.|零售商|The toy is sold by major *retailers*.|這款玩具在各大零售商販售。
showroom|n.|展示間|You can see the new cars in our *showroom*.|您可以在展示間看到新車。
purchaser|n.|購買者|The *purchaser* must sign the contract.|購買者必須簽署合約。
newsstand|n.|書報攤|He bought a magazine at the *newsstand*.|他在書報攤買了一本雜誌。
footwear|n.|鞋類|Safety *footwear* must be worn on site.|在工地必須穿安全鞋。
attire|n.|服裝（正式用語）|Business *attire* is required.|必須穿著商務服裝。
wristwatch|n.|手錶|He looked at his *wristwatch*.|他看了一下手錶。
skateboard|n.|滑板|*Skateboards* are not allowed in the plaza.|廣場上禁止使用滑板。
sedan|n.|轎車|We rented a four-door *sedan*.|我們租了一輛四門轎車。
auto|n.|汽車（口語）|She works at an *auto* repair shop.|她在汽車修理廠工作。
automotive|adj.|汽車的|He has ten years of experience in the *automotive* industry.|他在汽車業有十年經驗。
dealership|n.|（汽車）經銷商|The *dealership* offers free repairs for a year.|這家經銷商提供一年免費維修。
vend|v.|販售（用機器或攤位）|This machine *vends* hot and cold drinks.|這台機器販售冷熱飲。
yen|n.|日圓|The ticket costs five thousand *yen*.|這張票要五千日圓。
euro|n.|歐元|Can I pay in *euros*?|我可以用歐元付款嗎？
spam|n.|垃圾郵件|Your email went into my *spam* folder.|你的信跑到我的垃圾郵件匣了。
teen|n.|青少年|The program is for *teens* aged thirteen to eighteen.|這個課程適合十三到十八歲的青少年。
daytime|n.|白天|The park is only open in the *daytime*.|公園只在白天開放。
lifestyle|n.|生活方式|Exercise is part of a healthy *lifestyle*.|運動是健康生活方式的一部分。
debit|n.|扣款；借方|You can pay with a *debit* card.|你可以用簽帳金融卡付款。`);
add('to99',600,'職場角色',`
sender|n.|寄件人|The package was returned to the *sender*.|包裹被退回給寄件人。
caller|n.|來電者|The *caller* did not leave a name.|來電者沒有留下姓名。
advertiser|n.|廣告主|The magazine lost two major *advertisers*.|這本雜誌失去了兩個大廣告主。
intern|n.|實習生|The *intern* will work here for the summer.|實習生整個夏天都會在這裡工作。
coordinator|n.|協調人員|Contact the event *coordinator* for details.|詳情請洽活動協調人員。
broker|n.|經紀人；仲介|An insurance *broker* helped us choose a plan.|保險經紀人幫我們選方案。
realtor|n.|房地產仲介|The *realtor* showed us three houses.|房地產仲介帶我們看了三間房子。
foreman|n.|工頭；領班|The *foreman* checks the site every morning.|工頭每天早上巡視工地。
auditor|n.|稽核員；審計人員|The *auditor* found a mistake in the accounts.|稽核員在帳目中發現一個錯誤。
repairperson|n.|維修人員|The *repairperson* will come at two.|維修人員兩點會來。
purser|n.|座艙長；事務長|The *purser* welcomed us on board.|座艙長歡迎我們登機。
occupant|n.|住戶；使用者|The *occupants* left the building safely.|住戶安全離開了大樓。
enthusiast|n.|愛好者|The shop is popular with camera *enthusiasts*.|這家店很受相機愛好者歡迎。
stockbroker|n.|股票經紀人|Her *stockbroker* advised her to wait.|她的股票經紀人建議她先等等。
paralegal|n.|律師助理|The law firm is hiring a *paralegal*.|這家律師事務所正在招聘律師助理。
stockholder|n.|股東|*Stockholders* will vote on the plan.|股東將對這項計畫投票。
seeker|n.|尋求者|The website is useful for job *seekers*.|這個網站對求職者很有用。
ma'am|n.|女士（禮貌稱呼）|May I help you, *ma'am*?|女士，需要幫忙嗎？
=administrator
=vendor`);
add('to100',700,'會議與展覽',`
=workshop
=seminar
=forum
=preview
overview|n.|概述|She gave an *overview* of the project.|她概述了這個專案。
brainstorm|v.|腦力激盪|Let's *brainstorm* some ideas for the ad.|我們來為廣告腦力激盪一些點子。
videoconference|n.|視訊會議|The *videoconference* starts at nine, New York time.|視訊會議在紐約時間九點開始。
timeline|n.|時程表|The *timeline* for the project is tight.|這個專案的時程很緊。
=organizer
=chairperson
=spokesperson
=booklet
=directory
=letterhead
=correspondence
=layout
=logo
=booth
=portfolio
submission|n.|提交；投稿|The deadline for *submission* is May 1.|提交期限是五月一日。`);
add('to101',700,'招募與職涯',`
recruitment|n.|招募|*Recruitment* of new staff begins in March.|新員工招募三月開始。
internship|n.|實習|He got a job after his *internship*.|他實習結束後就得到了工作。
=apprentice
=assignment
=placement
certification|n.|證照；認證|This job requires a teaching *certification*.|這份工作需要教學證照。
=certify
=proficiency
=knowledgeable
inexperience|n.|缺乏經驗|He made mistakes because of his *inexperience*.|他因為經驗不足而犯錯。
layoff|n.|裁員|The *layoffs* affected two hundred workers.|這波裁員影響了兩百名員工。
freelance|adj.|自由接案的|She is a *freelance* writer.|她是自由接案的作家。
flextime|n.|彈性工時|Our company offers *flextime* to parents.|我們公司提供家長彈性工時。
paycheck|n.|薪資（支票）|He gets his *paycheck* on the fifth of each month.|他每月五號領薪水。
unemployed|adj.|失業的|The program trains *unemployed* workers.|這項計畫訓練失業的勞工。
advancement|n.|升遷；進步|There are many chances for *advancement* here.|這裡有很多升遷機會。
induction|n.|就職；入職儀式|New staff attend an *induction* on the first day.|新員工第一天要參加入職說明。
=prospective
referral|n.|推薦；轉介|You need a *referral* to see this doctor.|你需要轉介才能看這位醫生。
enrollment|n.|註冊（人數）|*Enrollment* in the course is limited to twenty.|這門課限二十人報名。`);
add('to102',700,'財務進階',`
=dividend
deduction|n.|扣除額|There is a *deduction* for insurance on your pay slip.|你的薪資單上有一筆保險扣款。
exemption|n.|免除；免稅額|Students may apply for a tax *exemption*.|學生可以申請免稅。
payable|adj.|應付的|Please make the check *payable* to our company.|支票抬頭請寫本公司。
withdrawal|n.|提款；撤回|You can make a *withdrawal* at any ATM.|你可以在任何提款機提款。
overpay|v.|多付（錢）|I think we *overpaid* for this table.|我覺得這張桌子我們買貴了。
=recession
downturn|n.|（經濟）衰退|Many stores closed during the *downturn*.|景氣衰退期間，許多商店關門了。
=auction
=franchise
=merge
takeover|n.|收購；接管|The *takeover* will create a larger company.|這起收購將產生一家更大的公司。
=subsidize
=incur
=cumulative
=accumulate
economize|v.|節省開支|We must *economize* on electricity.|我們必須節省用電。
discrepancy|n.|不一致；差異|There is a *discrepancy* between the two reports.|兩份報告的內容不一致。
=overhead
=shortage`);
add('to103',700,'法律與規範',`
=sue
=attorney
=consent
=copyright
=trademark
=patent
=petition
=theft
=compliance
=abide
by-law|n.|章程；地方法規|The *by-laws* were changed at the annual meeting.|章程在年度會議上修改了。
penalize|v.|處罰|Drivers will be *penalized* for parking here.|在這裡停車的駕駛會受罰。
obligate|v.|使負有義務|The contract *obligates* us to deliver by June.|合約規定我們必須在六月前交貨。
=oblige
=authorization
unauthorized|adj.|未經授權的|*Unauthorized* persons may not enter.|未經授權者不得進入。
=ethics
=imperative
hereby|adv.|特此（正式文件用語）|I *hereby* accept the terms of this contract.|本人特此接受本合約條款。
=conform`);
add('to104',700,'電腦與通訊',`
=login
=delete
=automate
=desktop
=embed
=query
=validate
=duplicate
=hacker
=disable
activate|v.|啟用|Call this number to *activate* your card.|請撥這個號碼啟用您的卡片。
unplug|v.|拔掉插頭|*Unplug* the machine before you clean it.|清潔機器前先拔掉插頭。
electronically|adv.|以電子方式|You can sign the form *electronically*.|您可以用電子方式簽署表格。
interactive|adj.|互動式的|The museum has *interactive* displays for children.|博物館有給兒童的互動展示。
graphics|n.|圖像|The *graphics* in this game are amazing.|這款遊戲的畫面很驚人。
telecommunication|n.|電信|He works in the *telecommunications* industry.|他在電信業工作。
=generator
=circuit
=transmit
=transmission`);
add('to105',700,'建築與設施',`
=auditorium
ballroom|n.|宴會廳；舞廳|The dinner will be held in the hotel *ballroom*.|晚宴將在飯店宴會廳舉行。
=lounge
=salon
=escalator
=intersection
compartment|n.|隔間；置物櫃|Put your bag in the overhead *compartment*.|請把包包放進上方置物櫃。
=locker
=rack
=tile
=vacuum
extinguisher|n.|滅火器|There is a fire *extinguisher* by the door.|門邊有一個滅火器。
blueprint|n.|藍圖|The architect showed us the *blueprint*.|建築師給我們看了藍圖。
architectural|adj.|建築的|The city is known for its *architectural* beauty.|這座城市以建築之美聞名。
=installation
=utility
=residential
=outlet
demolish|v.|拆除|The old theater will be *demolished* next year.|舊戲院明年將拆除。
refinery|n.|煉油廠；精煉廠|The oil *refinery* employs five hundred people.|這座煉油廠雇用五百人。`);
add('to106',700,'醫藥與衛生',`
=medication
=dental
=pharmacy
pharmaceutical|adj.|製藥的|She works for a *pharmaceutical* company.|她在製藥公司上班。
=checkup
=wheelchair
=ward
=hygiene
cleanliness|n.|清潔；整潔|Guests praised the *cleanliness* of the rooms.|客人稱讚房間很乾淨。
=healthful
healthcare|n.|醫療保健|The company pays for our *healthcare*.|公司支付我們的醫療保健費用。
=prescribe
diagnostic|adj.|診斷的|The mechanic ran a *diagnostic* test on the car.|技師替車子做了診斷測試。
=chronic
=fatigue
=complication
=caution
=yoga
=liter
=cosmetic`);
add('to107',700,'旅運與精品',`
=cruise
=suitcase
=attendant
=escort
=hospitality
=pedestrian
=commuter
=toll
freighter|n.|貨船；貨機|The *freighter* is carrying steel.|那艘貨船載著鋼鐵。
=fleet
=continental
=exotic
=pastry
=grill
=steer
=briefcase
=carton
=garment
=outfit
=accessory`);
add('to108',700,'藝文與媒體',`
=documentary
=journalism
=editorial
=genre
=celebrity
=performer
=rehearse
=rehearsal
audition|n.|試鏡；試演|*Auditions* for the play are on Saturday.|這齣戲的試演在星期六。
=subscription
periodical|n.|期刊|The library has over two hundred *periodicals*.|圖書館有兩百多種期刊。
=paperback
=archive
=antique
=collector
=graphic
=flyer
=acclaim
=referee
=contestant`);
add('to109',700,'公益與校園',`
=donate
=donation
=charitable
fundraise|v.|募款|The school is *fundraising* for a new library.|學校正在為新圖書館募款。
=institute
=faculty
=tuition
=counselor
=spouse
=nominate
=nomination
=engagement
=dedication
=enroll
homeless|adj.|無家可歸的|The group serves meals to *homeless* people.|這個團體為無家可歸的人供餐。
postal|adj.|郵政的|*Postal* rates will go up in January.|郵資一月將調漲。
nationwide|adv.|全國地|The product is sold *nationwide*.|這項產品在全國販售。
congratulation|n.|恭喜；祝賀|*Congratulations* on your promotion!|恭喜你升職！
accomplishment|n.|成就|Opening the new office was a great *accomplishment*.|開設新辦公室是一大成就。
=drought`);
add('to110',700,'進階動詞一',`
=minimize
maximize|v.|使最大化|We want to *maximize* our profits.|我們想讓利潤最大化。
terminate|v.|終止|Either side may *terminate* the contract.|任一方都可以終止合約。
designate|v.|指定|Please park only in *designated* areas.|請只停在指定區域。
discontinue|v.|停止（生產、提供）|This model was *discontinued* last year.|這個型號去年停產了。
customize|v.|客製化|You can *customize* the color of your bike.|你可以自訂腳踏車的顏色。
personalize|v.|個人化|We can *personalize* the gift with your name.|我們可以在禮物上加上你的名字。
=simplify
expedite|v.|加快處理|We paid extra to *expedite* the shipment.|我們多付錢加快出貨。
adhere|v.|遵守；黏附|All staff must *adhere* to the safety rules.|所有員工都必須遵守安全規定。
familiarize|v.|使熟悉|Please *familiarize* yourself with the manual.|請先熟悉使用手冊。
proofread|v.|校對|Could you *proofread* this letter for me?|你可以幫我校對這封信嗎？
=underline
=detach
=dispose
=discard
=broaden
=elevate
=attain
=foster`);
add('to111',700,'進階動詞二',`
=infer
=contradict
=precede
=skim
=distract
=disrupt
=irritate
=tempt
=accustom
=browse
=opt
=administer
=publicize
=soar
=thrill
inflate|v.|充氣；抬高|He *inflated* the tires before the trip.|他出發前替輪胎充氣。
revolutionize|v.|徹底改變|Smartphones *revolutionized* the way we shop.|智慧型手機徹底改變了我們購物的方式。
signify|v.|表示；意味著|The red light *signifies* an error.|紅燈表示發生錯誤。
deteriorate|v.|惡化|The road conditions *deteriorated* after the storm.|暴風雨後路況惡化了。
devastate|v.|嚴重破壞|The storm *devastated* the small town.|暴風雨重創了這座小鎮。`);
add('to112',700,'進階形容詞二',`
=compact
=optional
=administrative
=descriptive
=exceptional
=excessive
=compatible
=ample
=strategic
=cautious
=superb
=worthwhile
=operational
=considerate
=lengthy
=applicable
=inclusive
=punctual
=recreational
=invaluable`);
add('to113',700,'進階形容詞三',`
promotional|adj.|促銷的|We sent *promotional* emails to all members.|我們寄了促銷郵件給所有會員。
managerial|adj.|管理的|She has five years of *managerial* experience.|她有五年的管理經驗。
seasonal|adj.|季節性的|The menu uses *seasonal* vegetables.|這份菜單使用當季蔬菜。
generic|adj.|一般的；無品牌的|*Generic* drugs are usually cheaper.|學名藥通常比較便宜。
plausible|adj.|似乎合理的|He gave a *plausible* reason for the delay.|他給了一個聽起來合理的延誤原因。
introductory|adj.|入門的；介紹的|New members get a special *introductory* price.|新會員享有特別優惠價。
timely|adj.|及時的|Thank you for your *timely* reply.|謝謝您及時回覆。
dependable|adj.|可靠的|He is a *dependable* worker.|他是可靠的員工。
prestigious|adj.|有聲望的|She won a *prestigious* design award.|她贏得了一項知名的設計獎。
lightweight|adj.|輕量的|This *lightweight* jacket is easy to pack.|這件輕量外套很好收納。
hardworking|adj.|勤奮的|Our team is friendly and *hardworking*.|我們的團隊友善又勤奮。
irrelevant|adj.|不相關的|Please leave out *irrelevant* details.|請刪去不相關的細節。
integral|adj.|不可或缺的|Training is an *integral* part of the job.|訓練是這份工作不可或缺的一部分。
factual|adj.|根據事實的|The article contains several *factual* errors.|這篇文章有幾處事實錯誤。
inefficient|adj.|沒有效率的|The old heating system is *inefficient*.|舊的暖氣系統效率很差。
organizational|adj.|組織的|The job requires good *organizational* skills.|這份工作需要良好的組織能力。
hesitant|adj.|猶豫的|Customers are *hesitant* to buy online.|顧客對網路購物有些猶豫。
apprehensive|adj.|擔憂的|She felt *apprehensive* about the interview.|她對面試感到不安。
advisable|adj.|明智的；可取的|It is *advisable* to book in advance.|建議提前預訂。
incoming|adj.|進來的；即將到來的|The secretary answers all *incoming* calls.|祕書接聽所有來電。`);
add('to114',700,'進階副詞',`
considerably|adv.|相當大地|Prices have risen *considerably*.|價格漲了不少。
periodically|adv.|定期地|The filters should be changed *periodically*.|濾網應定期更換。
consistently|adv.|始終如一地|The hotel *consistently* gets high ratings.|這家飯店一直獲得高評價。
alternatively|adv.|或者（另一選擇）|*Alternatively*, you can apply by mail.|或者，您也可以郵寄申請。
ideally|adv.|理想上|*Ideally*, you should arrive an hour early.|理想情況下，您應該提早一小時到。
specially|adv.|特別地；專門|The chairs were *specially* made for children.|這些椅子是專為兒童製作的。
conveniently|adv.|便利地|The hotel is *conveniently* located near the station.|飯店位在車站附近，非常便利。
substantially|adv.|大幅地|The new plan is *substantially* cheaper.|新方案便宜很多。
urgently|adv.|緊急地|We *urgently* need more volunteers.|我們急需更多志工。
individually|adv.|個別地|Each cookie is *individually* wrapped.|每片餅乾都是個別包裝。
environmentally|adv.|在環境方面|We use *environmentally* friendly paper.|我們使用對環境友善的紙。
enthusiastically|adv.|熱情地|The audience clapped *enthusiastically*.|觀眾熱烈鼓掌。
internationally|adv.|在國際上|He is an *internationally* known chef.|他是國際知名的主廚。
professionally|adv.|專業地|The photos were *professionally* taken.|這些照片是專業拍攝的。
additionally|adv.|此外|*Additionally*, members receive free parking.|此外，會員還可免費停車。
economically|adv.|在經濟上；節省地|The area has grown *economically*.|這個地區的經濟有所成長。
evenly|adv.|平均地|Spread the butter *evenly* on the bread.|把奶油平均塗在麵包上。
formally|adv.|正式地（按規定）|She *formally* accepted the job offer.|她正式接受了工作邀約。
traditionally|adv.|傳統上|*Traditionally*, the shop closes in August.|這家店傳統上八月休息。
comfortably|adv.|舒適地|The room *comfortably* seats thirty people.|這個房間可以舒適地坐三十個人。`);
add('to115',700,'語氣與連接',`
sincerely|adv.|真誠地|We *sincerely* apologize for the mistake.|我們為這個錯誤誠摯道歉。
honestly|adv.|老實地|Please answer the questions *honestly*.|請誠實回答問題。
sharply|adv.|急遽地|Oil prices fell *sharply* last week.|上週油價急跌。
partially|adv.|部分地|The road is *partially* blocked.|道路部分受阻。
permanently|adv.|永久地|The store has closed *permanently*.|這家店已經永久歇業。
actively|adv.|積極地|She is *actively* looking for a job.|她正在積極找工作。
drastically|adv.|大幅度地；激烈地|The company *drastically* cut its budget.|公司大砍預算。
intently|adv.|專注地|They listened *intently* to the speaker.|他們專注地聽講者說話。
=likewise
=meantime
=beforehand
=behalf
=underway
worldwide|adv.|在全世界|The company has fifty offices *worldwide*.|這家公司在全球有五十個辦公室。
=approximate
=verbal
=alternate
=bound
=remainder
departmental|adj.|部門的|The *departmental* meeting is on Tuesday.|部門會議在星期二。`);
add('to116',700,'抽象名詞一',`
=comprehension
=flexibility
=familiarity
reliability|n.|可靠性|This brand is known for its *reliability*.|這個品牌以可靠聞名。
availability|n.|可得性；空檔|Please check the *availability* of the room.|請確認這個房間能不能使用。
effectiveness|n.|成效|We measured the *effectiveness* of the ad.|我們評估了廣告的成效。
willingness|n.|意願|Your *willingness* to help is appreciated.|感謝您願意幫忙。
dependence|n.|依賴|We must reduce our *dependence* on oil.|我們必須減少對石油的依賴。
=distraction
disruption|n.|中斷；干擾|The storm caused *disruptions* to train service.|暴風雨造成火車服務中斷。
disappointment|n.|失望|The low sales were a *disappointment*.|業績低迷令人失望。
disagreement|n.|意見不合|There was a *disagreement* about the price.|雙方對價格意見不合。
correction|n.|更正|I made two *corrections* to the document.|我在文件上做了兩處更正。
completion|n.|完成|The bridge is near *completion*.|這座橋即將完工。
confirmation|n.|確認（通知）|You will receive a *confirmation* by email.|您會收到電子郵件確認信。
modification|n.|修改|We made a few *modifications* to the design.|我們對設計做了一些修改。
termination|n.|終止|The letter explains the *termination* of the contract.|這封信說明了合約的終止。
=consumption
=removal
=expiration`);
add('to117',700,'抽象名詞二',`
=stimulus
=hazard
=flaw
=wrinkle
drawback|n.|缺點|The only *drawback* is the high price.|唯一的缺點是價格高。
=morale
=outlook
=occurrence
indicator|n.|指標|Sales are a good *indicator* of success.|銷售額是衡量成功的好指標。
inference|n.|推論|What *inference* can we make from this passage?|從這篇短文可以得出什麼推論？
=contradiction
=compliment
=consultation
=documentation
=specialty
=intonation
outage|n.|停電；服務中斷|The power *outage* lasted three hours.|停電持續了三個小時。
congestion|n.|壅塞|The new road will reduce traffic *congestion*.|新道路將減少交通壅塞。
thunderstorm|n.|雷雨|The flight was delayed by a *thunderstorm*.|班機因雷雨延誤。
overcrowd|v.|使過度擁擠|The trains are *overcrowded* in the morning.|早上的火車過度擁擠。`);
add('to118',700,'商務往來',`
=recipient
=respondent
=contractor
=entrepreneur
=interpreter
=teller
headquarter|v.|設立總部於（常用被動）|The bank is *headquartered* in London.|這家銀行的總部設在倫敦。
=staple
=slot
=packet
=calculator
=serial
appendix|n.|附錄|The full list is in the *appendix*.|完整清單在附錄裡。
=advisory
=preliminary
downsize|v.|縮編|The company had to *downsize* to save money.|公司為了省錢不得不縮編。
dissatisfy|v.|使不滿意|*Dissatisfied* customers may ask for a refund.|不滿意的顧客可以要求退款。
unattended|adj.|無人看管的|Do not leave your bags *unattended*.|請勿讓行李無人看管。
=patron
consignment|n.|託運的貨物；寄賣|A *consignment* of books arrived this morning.|今天早上到了一批書。`);
add('to119',700,'完整收尾',`
tactic|n.|策略；戰術|Offering free gifts is a common sales *tactic*.|送贈品是常見的銷售策略。
explanatory|adj.|說明的|Read the *explanatory* notes at the end.|請閱讀最後的說明附註。
illogical|adj.|不合邏輯的|His argument was *illogical*.|他的論點不合邏輯。
thoroughly|adv.|徹底地|Wash your hands *thoroughly*.|請徹底洗手。
=enthusiastic
unspecified|adj.|未具體說明的|The event was canceled for *unspecified* reasons.|活動因未說明的原因取消。
renown|n.|名望|She is a designer of international *renown*.|她是享譽國際的設計師。
paraphrase|v.|換句話說；改述|Try to *paraphrase* the sentence in your own words.|試著用自己的話改述這個句子。
generalization|n.|概括；歸納|It is a *generalization* based on one survey.|那是根據單一調查得出的概括說法。
=disconnect
affirmative|adj.|肯定的|We received an *affirmative* answer.|我們得到了肯定的答覆。
contraction|n.|縮寫；收縮|"Don't" is a *contraction* of "do not."|Don't 是 do not 的縮寫。
=dose
=plow
arc|n.|弧形|The ball moved in a high *arc*.|球以高高的弧線飛過。
anew|adv.|重新（正式用語）|After the fire, they started *anew*.|火災後，他們重新開始。
restatement|n.|重述|The last paragraph is a *restatement* of the main idea.|最後一段是主旨的重述。
unreal|adj.|不真實的|The view was so beautiful that it seemed *unreal*.|景色美得不像真的。
misidentify|v.|認錯|The guard *misidentified* the visitor.|警衛認錯了訪客。
reflexive|adj.|反身的（文法）|"Myself" is a *reflexive* pronoun.|Myself 是反身代名詞。`);
// 100–300 與 800–900 分：補齊 New General Service List 與 Business Service List（同作者，CC BY-SA 4.0）
add('to120',100,'數字',`
one|num.|一；一個|I have *one* question.|我有一個問題。
two|num.|二|We need *two* tickets.|我們需要兩張票。
three|num.|三|The store has *three* floors.|這家店有三層樓。
four|num.|四|A table has *four* legs.|桌子有四隻腳。
five|num.|五|I get up at *five* o'clock.|我五點起床。
six|num.|六|There are *six* people in my family.|我家有六個人。
seven|num.|七|A week has *seven* days.|一週有七天。
eight|num.|八|I sleep *eight* hours a day.|我一天睡八小時。
nine|num.|九|The bank opens at *nine*.|銀行九點開門。
ten|num.|十|Please wait *ten* minutes.|請等十分鐘。
eleven|num.|十一|He is *eleven* years old.|他十一歲。
twelve|num.|十二|A year has *twelve* months.|一年有十二個月。
thirteen|num.|十三|My sister is *thirteen* years old.|我妹妹十三歲。
fourteen|num.|十四|Two weeks is *fourteen* days.|兩週是十四天。
fifteen|num.|十五|The break is *fifteen* minutes long.|休息時間有十五分鐘。
sixteen|num.|十六|There are *sixteen* chairs in the room.|房間裡有十六張椅子。
seventeen|num.|十七|She was *seventeen* when we met.|我們認識時她十七歲。
eighteen|num.|十八|You can vote when you are *eighteen* in many countries.|在許多國家，十八歲就能投票。
nineteen|num.|十九|The bus has *nineteen* seats.|這輛巴士有十九個座位。
twenty|num.|二十|Each unit has *twenty* words.|每個單元有二十個字。
thirty|num.|三十|The train leaves in *thirty* minutes.|火車三十分鐘後開。
forty|num.|四十|He works *forty* hours a week.|他一週工作四十小時。
fifty|num.|五十|The shirt is *fifty* percent off.|這件襯衫打五折。
sixty|num.|六十|An hour has *sixty* minutes.|一小時有六十分鐘。
seventy|num.|七十|My grandfather is *seventy* years old.|我爺爺七十歲。
eighty|num.|八十|The car was going *eighty* kilometers an hour.|那輛車時速八十公里。
ninety|num.|九十|The movie is *ninety* minutes long.|這部電影片長九十分鐘。`);
add('to121',100,'星期、月份與季節',`
monday|n.|星期一|The meeting is on *Monday*.|會議在星期一。
tuesday|n.|星期二|The museum is closed on *Tuesday*.|博物館星期二休館。
wednesday|n.|星期三|I have a math class on *Wednesday*.|我星期三有數學課。
thursday|n.|星期四|Your order will arrive on *Thursday*.|您訂的貨星期四會到。
friday|n.|星期五|We finish early on *Friday*.|我們星期五提早下班。
saturday|n.|星期六|The shop is busy on *Saturday*.|這家店星期六很忙。
sunday|n.|星期日|We visit my grandmother every *Sunday*.|我們每個星期日都去看奶奶。
january|n.|一月|The new year starts in *January*.|新的一年從一月開始。
february|n.|二月|*February* is the shortest month.|二月是最短的月份。
=march
april|n.|四月|It often rains in *April*.|四月常下雨。
june|n.|六月|Many students graduate in *June*.|很多學生在六月畢業。
july|n.|七月|Summer vacation begins in *July*.|暑假從七月開始。
august|n.|八月|*August* is very hot in Taiwan.|台灣的八月很熱。
september|n.|九月|School starts in *September*.|學校九月開學。
october|n.|十月|The weather gets cooler in *October*.|十月天氣變涼。
november|n.|十一月|The store has a big sale in *November*.|這家店十一月有大特價。
december|n.|十二月|We have a party every *December*.|我們每年十二月都辦派對。
summer|n.|夏天|I like to swim in *summer*.|我喜歡在夏天游泳。
autumn|n.|秋天|Leaves turn red in *autumn*.|樹葉在秋天變紅。|美式也說 fall
winter|n.|冬天|It is cold in *winter*.|冬天很冷。`);
add('to122',100,'代名詞與助動詞',`
would|aux.|會；願意|*Would* you like some tea?|你想喝點茶嗎？
could|aux.|能夠；可以|*Could* you help me?|你可以幫我嗎？
should|aux.|應該|You *should* see a doctor.|你應該去看醫生。
might|aux.|可能|It *might* rain tonight.|今晚可能會下雨。
ought|aux.|應該（接 to）|You *ought* to apologize to her.|你應該向她道歉。
me|pron.|我（受格）|Please call *me* tomorrow.|請明天打給我。
him|pron.|他（受格）|I gave *him* my phone number.|我把電話號碼給了他。
them|pron.|他們（受格）|I met *them* at the station.|我在車站遇到他們。
us|pron.|我們（受格）|Please join *us* for dinner.|請和我們一起吃晚餐。
my|pron.|我的|This is *my* desk.|這是我的桌子。
your|pron.|你的；你們的|Is this *your* bag?|這是你的包包嗎？
his|pron.|他的|*His* office is on the third floor.|他的辦公室在三樓。
her|pron.|她的；她（受格）|*Her* phone is new.|她的手機是新的。
its|pron.|它的|The company changed *its* name.|這家公司改了名字。
our|pron.|我們的|*Our* store opens at ten.|我們的店十點開門。
their|pron.|他們的|*Their* house has a big garden.|他們的房子有個大花園。
myself|pron.|我自己|I made this cake *myself*.|這個蛋糕是我自己做的。
yourself|pron.|你自己|Please introduce *yourself*.|請介紹一下你自己。
himself|pron.|他自己|He hurt *himself* at work.|他工作時弄傷了自己。
herself|pron.|她自己|She taught *herself* to cook.|她自學做菜。
itself|pron.|它自己|The door closes by *itself*.|這扇門會自己關上。
ourselves|pron.|我們自己|We painted the room *ourselves*.|我們自己粉刷了房間。
themselves|pron.|他們自己|They built the house *themselves*.|他們自己蓋了房子。
anyone|pron.|任何人|Does *anyone* have a pen?|有人有筆嗎？
everybody|pron.|每個人|*Everybody* likes the new menu.|每個人都喜歡新菜單。
somebody|pron.|某人|*Somebody* left an umbrella here.|有人把雨傘留在這裡。`);
add('to123',100,'動詞',`
=be
=say
=go
=know
=get
=think
=make
=see
=take
=come
=use
=look
=want
=give
=find
=mean
=tell
=show
=feel
=try
=talk
=put
=live
=play
=let
=hear
=set
=run
=turn
=thank
=hope
=watch
=walk
=stay
=stop
=bear
=eat
=draw
=wish
=pick
=fight
=laugh
=drop
=miss
=worry
=drink
=sing
=fly
=welcome
=feed
=cry
=hide
=jump
=blow`);
add('to124',100,'名詞1',`
=time
=people
=year
=work
=first
=way
=day
=thing
=child
=life
=man
=place
=lot
=number
=school
=end
=world
=week
=home
=course
=house
=woman
=book
=family
=question
=study
=hand
=money
=name
=friend
=month
=word
=love
=room
=head
=car
=person
=city
=night
=line
=side
=age`);
add('to125',100,'名詞2',`
=parent
=party
=story
=care
=test
=mind
=light
=class
=food
=future
=top
=eye
=music
=game
=moment
=body
=morning
=father
=girl
=action
=date
=door
=teacher
=picture
=boy
=kid
=ground
=animal
=wife
=fire
=arm
=heart
=surprise
=art
=page
=paint
=evening
=son
=bed
=wall
=window
=tree
=holiday`);
add('to126',100,'名詞3',`
=church
=card
=husband
=brother
=sleep
=fish
=touch
=star
=baby
=dog
=dress
=fun
=hair
=daughter
=clock
=mine
=song
=ring
=afternoon
=clothes
=dance
=sister
=dream
=sea
=glass
=chair
=farm
=leg
=horse
=camp
=ball
=smoke
=rain
=bottom
=bird
=pleasure
=flower
=fan
=spring
=sun
=egg
=coffee
=mother`);
add('to127',100,'形容詞',`
=all
=more
=some
=other
=good
=no
=new
=much
=many
=long
=same
=great
=own
=little
=another
=old
=high
=kind
=every
=big
=small
=large
=second
=young
=bad
=present
=hard
=past
=real
=easy
=black
=short
=strong
=white
=front
=nice
=happy
=fine
=poor
=sorry
=beautiful
=red
=middle
=blue
=cold
=hot
=dark
=okay
=green
=rich
=famous
=wonderful
=slow
=left
=afraid
=glad
=dear`);
add('to128',100,'副詞與其他1',`
=and
=of
=to
=a
=in
=have
=it
=you
=he
=for
=they
=not
=that
=we
=on
=with
=this
=do
=as
=at
=she
=but
=from
=by
=will
=or
=so
=if
=about
=can
=which
=there
=who
=like
=when
=up
=out
=well
=because
=very
=just
=than
=now
=then
=also`);
add('to129',100,'副詞與其他2',`
=into
=only
=over
=any
=after
=where
=most
=right
=how
=back
=may
=here
=really
=before
=through
=down
=between
=too
=still
=both
=something
=each
=off
=must
=around
=again
=under
=yes
=away
=today
=until
=anything
=nothing
=along
=everything
=near
=someone
=above
=else
=behind
=fast
=pretty
=everyone
=yesterday
=tomorrow
=why`);
add('to130',200,'動詞',`
=seem
=state
=control
=lose
=produce
=die
=mention
=attack
=wonder
=hit
=fit
=fail
=depend
=marry
=promise
=doubt
=search
=earn
=discover
=shoot
=roll
=solve
=swim
=shake
=wake
=shout
=kick
=breathe
=excuse
=spell
=dig
=pray
=hurry
=please
=saw`);
add('to131',200,'名詞1',`
=last
=part
=country
=information
=concern
=cause
=fall
=deal
=base
=power
=force
=bit
=sound
=sense
=law
=activity
film|n.|電影；底片|We watched a *film* last night.|我們昨晚看了一部電影。
=war
=account
=event
=role
=step
=model
=site
=land
=death
=couple
=act
=range
=field
=air
=vote
=focus
=space
=culture
=sport
=voice
=court
=police
=source
=section
=plant
=attempt`);
add('to132',200,'名詞2',`
=character
=function
=image
=addition
=lack
=mark
=challenge
=nation
=strike
=unit
=fear
=target
=degree
=pressure
=village
=trouble
=bar
=match
=style
=speech
=oil
=post
=debate
=memory
=track
=rock
=conversation
=shape
=difficulty
=blood
=scene
=collection
=peace
=spot
reader|n.|讀者|The magazine has many young *readers*.|這本雜誌有很多年輕讀者。
=south
gas|n.|汽油；瓦斯|The car is almost out of *gas*.|車子快沒油了。
=net
=north
photo|n.|照片|She took a *photo* of the food.|她拍了食物的照片。
=football
=brain
=plane`);
add('to133',200,'名詞3',`
=earth
=pop
=coach
=stone
=pack
=sight
=bedroom
=mouth
=noise
=gold
=shoe
=hall
=cup
=hole
=birth
=root
=west
=ice
=grade
=tea
=row
=shoulder
=fruit
=fat
=ear
=hill
=cat
=kiss
=plate
=circle
=joke
=sky
=east
=hat
=milk
=smell
=seed
=self
=bone
=coat
=meat
=king
=reporter`);
add('to134',200,'名詞4',`
winner|n.|贏家；得獎者|The *winner* will get a free trip.|得獎者可以免費旅行。
=tennis
=mouse
=luck
=neck
bike|n.|腳踏車|He goes to work by *bike*.|他騎腳踏車上班。
=wheel
=toy
=tooth
=string
=cloud
=nose
=sir
=cake
=album
=grass
=poem
=planet
=knee
=sugar
exam|n.|考試|I have an English *exam* tomorrow.|我明天有英文考試。
=bread
=bath
=pen
=tube
=chicken
=cap
=cream
=skirt
=brush
=pig
=cow
=cheese
=guitar
=flag
=piano
=moon
=chocolate
=potato
=bell
=rice
happiness|n.|快樂；幸福|Money cannot buy *happiness*.|錢買不到幸福。
=sheep`);
add('to135',200,'名詞5',`
=rat
=hello
e-mail|n.|電子郵件|I will send you an *e-mail*.|我會寄電子郵件給你。
=doctor
=grandmother
=cousin
=grandfather
=uncle
=couch
=temple
=doll
=toilet
=aunt
=bee
=lion
=rabbit
=pencil
=banana
=butterfly
=frog
=tiger
=kite
=rose
=mr.
=mrs.
=t-shirt
=glasses
=building
=feeling
=painting
=cartoon
=notebook
=grape
=prince
=sailor
=cafe
=biscuit
=haircut
=palace
=ribbon
=hometown
=fairy
=lily
=apron`);
add('to136',200,'形容詞1',`
=such
=next
=few
=low
=whole
=clear
=social
=human
=major
=forward
=true
=round
=likely
=national
=single
=due
=personal
=whatever
=direct
=wide
=military
=natural
=deep
=basic
=male
=dead
=female
=traditional
=favorite
=flat
=fair
=bright
=terrible
=ideal
=weak`);
add('to137',200,'形容詞2',`
=thin
=sad
=sick
=mobile
=tall
=angry
=yellow
=gray
=lucky
=brown
=thick
=wet
=false
everyday|adj.|日常的|These are my *everyday* shoes.|這是我平常穿的鞋子。
=pink
=orange
=strict
=ugly
=best
=interesting
=interested
=tired
=exciting
=excited
=lonely
=cute
=boring
=better
=following
=handsome
=purple
=shy
=rude
=awake
=merry
=foggy`);
add('to138',200,'副詞與其他',`
=even
=while
=during
=since
=without
=against
=though
=far
=least
=ever
=among
=further
=toward
=upon
=simply
=indeed
=alone
=nearly
quickly|adv.|很快地|She *quickly* answered the phone.|她很快接起電話。
=shall
=beyond
=anyway
easily|adv.|容易地|You can *easily* find the station.|你可以輕鬆找到車站。
=ahead
=nobody
carefully|adv.|小心地|Read the instructions *carefully*.|請仔細閱讀說明。
=anybody
slowly|adv.|慢慢地|Please speak more *slowly*.|請說慢一點。
everywhere|adv.|到處|I looked *everywhere* for my keys.|我到處找我的鑰匙。
hi|int.|嗨|*Hi*, my name is Amy.|嗨，我叫 Amy。
=whose
=those
=these
=a.m.
=p.m.
=the
=what
=i`);
add('to139',300,'動詞',`
=remain
=approach
=charge
=measure
=relate
=respect
=occur
=gain
=refer
=protect
=damage
=reflect
=perform
=stick
=admit
=beat
=trust
=lay
=satisfy
=spread
=refuse
=survive
=combine
=appreciate
=burn
=settle
=divide
=tire
=conclude
=destroy
=escape
=graduate
=succeed
=blame
=disappear
=steal
=shut
=bother
=scream
=frighten
=impress
=tap
=lend
=regret
=bury
=float
=weigh
=disagree
=shine`);
add('to140',300,'名詞1',`
=service
=term
=rate
=sort
=rise
=regard
=rest
=limit
=foot
=evidence
=president
=firm
=cell
=structure
=press
=growth
=behavior
=race
=stuff
=link
=mile
=aim
=loss
=score
=relation
=advance
=instance
=competition
=argument
=pattern
=basis
=object
=possibility
=agency
=communication
=agent
=generation
=mix
=committee
=advice
=stress
=context`);
add('to141',300,'名詞2',`
=title
=principle
=flow
=attitude
=truth
=reply
=suit
=crime
=favor
=importance
=labor
=surface
=edge
=struggle
=contrast
=reality
=conflict
=introduction
=background
=consequence
=mass
=failure
=speaker
=marriage
=expression
=strength
=chapter
=novel
=path
=crisis
=spirit
=tradition
=consideration
=code
=accident
=cancer
=shock
=wine
=freedom
=taste
=fashion
=danger
=manner`);
add('to142',300,'名詞3',`
=affair
=citizen
=wood
=tear
=fee
=finger
=chain
=principal
=rent
=shot
=appearance
=instrument
=youth
=honor
=personality
chairman|n.|主席；董事長|The *chairman* opened the meeting.|董事長宣布會議開始。
=tone
=column
=chart
=talent
=childhood
=metal
=diet
=passage
=slide
=beauty
=mathematics
=advertisement
=silence
=fault
=silver
=entertainment
=zone
=beer
=mood
=sink
=hero
=meter
=symbol
=trap
=wealth
=tune
=mirror`);
add('to143',300,'名詞4',`
=web
=independence
=harm
=shadow
=alarm
=desert
=lip
=tower
=teenager
=cigarette
=custom
=permission
=valley
=slave
=dust
=salt
=opera
=contest
=chest
=celebration
=golf
=friendship
=imagination
=joy
=fortune
=pile
=creature
=chat
=sake
=pot
=pride
=shell
=coin
=trick
=paragraph
=stamp
=bite
=castle
=grammar
=stranger
=shore
=fool
=nationality`);
add('to144',300,'形容詞1',`
=able
=political
=general
=individual
=former
=medium
=worth
=normal
=positive
=huge
=central
=original
=legal
=independent
=appropriate
=effective
=responsible
=negative
=double
=perfect
=regular
=physical
=chief
=senior
=equal
=cultural
=brief
=secret
=powerful
=obvious
=broad
impossible|adj.|不可能的|It is *impossible* to finish today.|今天不可能做完。
=active
=environmental
=opposite
=usual
=proper
=wild`);
add('to145',300,'形容詞2',`
=soft
=musical
=suitable
=native
=chemical
=latter
=attractive
=ancient
=ill
=scientific
=alive
unusual|adj.|不尋常的|It is *unusual* for him to be late.|他遲到很不尋常。
=classic
=educational
=upset
unknown|adj.|未知的|The cause of the fire is still *unknown*.|起火原因仍然不明。
=elderly
=awful
=creative
=giant
=inner
=blind
=crazy
=pleasant
illegal|adj.|違法的|It is *illegal* to park here.|在這裡停車是違法的。
=stupid
=mad
=electric
=violent
=acceptable
=remote
=fancy
=wooden
=wise
=magic
=golden
=silly
=royal`);
add('to146',300,'副詞與其他',`
=whether
=actually
=per
certainly|adv.|當然；一定|This is *certainly* the best plan.|這無疑是最好的計畫。
exactly|adv.|確切地；正是|The box weighs *exactly* one kilogram.|這個箱子剛好一公斤重。
=thus
clearly|adv.|清楚地|Please write your name *clearly*.|請把名字寫清楚。
=throughout
=nor
=none
=highly
=apart
fully|adv.|完全地|The hotel is *fully* booked.|飯店全部訂滿了。
=plus
extremely|adv.|極度地|It is *extremely* hot today.|今天非常熱。
=unfortunately
apparently|adv.|看來；據說|*Apparently*, the store has moved.|看來那家店已經搬走了。
=mostly
=hardly
possibly|adv.|可能|This is *possibly* the last bus.|這可能是最後一班公車。
basically|adv.|基本上|The two models are *basically* the same.|這兩個型號基本上一樣。
mainly|adv.|主要地|Our customers are *mainly* students.|我們的客人主要是學生。
=fairly
=plenty
strongly|adv.|強烈地|I *strongly* recommend this restaurant.|我強力推薦這家餐廳。
=till
seriously|adv.|認真地；嚴重地|She takes her job *seriously*.|她認真看待工作。
=besides
unlike|prep.|不像|*Unlike* her brother, she loves sports.|不像她哥哥，她熱愛運動。
widely|adv.|廣泛地|English is *widely* used in business.|英文在商業上使用廣泛。
truly|adv.|真正地|I am *truly* grateful for your help.|我真心感謝你的幫忙。
perfectly|adv.|完美地；完全地|The jacket fits you *perfectly*.|這件外套你穿剛剛好。
deeply|adv.|深深地|We are *deeply* sorry for the delay.|我們對延誤深感抱歉。
anymore|adv.|不再（用於否定句）|He doesn't work here *anymore*.|他已經不在這裡工作了。
heavily|adv.|大量地；沉重地|It rained *heavily* last night.|昨晚下大雨。
=badly
=gradually
=loud
regularly|adv.|定期地|Exercise *regularly* to stay healthy.|定期運動才能保持健康。
greatly|adv.|大大地|The new system has *greatly* reduced our costs.|新系統大大降低了我們的成本。
successfully|adv.|成功地|The team *successfully* finished the project.|團隊成功完成了專案。
=roughly
automatically|adv.|自動地|The lights turn off *automatically*.|燈會自動關閉。
=whom`);
add('to147',400,'常用動詞',`
=oppose
=deny
=ignore
=concentrate
=consist
=insist
=predict
=pursue
=slip
=split
=invent
=wander`);
add('to148',400,'常用名詞',`
=development
=risk
=pause
management|n.|管理；管理階層|The hotel is under new *management*.|這家飯店換人經營了。
=election
=cycle
=belief
=prison
=border
=leadership
=frame
=channel
=judgment
=license
=identity
=association
=sheet
=engine
=explanation
=stretch
=fellow
=intelligence
=folk
=justice
=religion
=command
=victory
=emotion
=phrase
=existence
=soul
=climate
=pipe
=mystery
=ski
maker|n.|製造商；製作者|The company is a leading *maker* of furniture.|這家公司是領先的家具製造商。
pro|n.|專家；職業選手|She plays tennis like a *pro*.|她網球打得像職業選手。
=panic
verb|n.|動詞|Every sentence needs a *verb*.|每個句子都需要動詞。
=lover
=portrait
=leather
=slice
=athlete
=cheek
noun|n.|名詞|"Table" is a *noun*.|Table 是名詞。
=yogurt`);
add('to149',400,'常用形容詞',`
=historical
=internal
=typical
=narrow
=tiny
=ordinary
=joint
=formal
=northern
=enormous
=valuable
=southern
=upper
=plain
=romantic
alright|adj.|沒問題的；還可以的|Are you *alright*?|你還好嗎？
particularly|adv.|特別；尤其|I *particularly* like the soup here.|我特別喜歡這裡的湯。
=elsewhere
=forth
differently|adv.|不同地|Everyone learns *differently*.|每個人的學習方式不同。
quietly|adv.|安靜地|The baby is sleeping *quietly*.|寶寶正安靜地睡著。`);
add('to150',500,'常用動詞',`
=suffer
=tend
=inform
=excite
=surround
=engage
=enable
=decrease
=locate
=suspect
=hunt
=scare
=behave
=disturb
=criticize
=cancel
=ruin
=govern
=injure`);
add('to151',500,'常用名詞',`
=movement
=theory
=conclusion
=majority
=element
=appeal
=politics
=presence
=transport
=technique
improvement|n.|改善；進步|I can see a big *improvement* in your English.|我看得出你的英文進步很多。
=union
=trend
=desire
=experiment
=threat
=location
=violence
arrangement|n.|安排|We made *arrangements* for the trip.|我們為這趟旅行做了安排。
ad|n.|廣告|I saw your *ad* in the newspaper.|我在報紙上看到你們的廣告。|advertisement 的簡稱
=studio
=arrest
=minority
=origin
=prize
=wing
=soil
=wire
=prisoner
=anger
=stream
=steel
=wound
=iron
=membership
=gender
=burden
=discovery
=angle
=sand
=survival
=journal
=coal
=burst
=praise
=poet
=poetry
=tale
=whisper
=tissue
=championship
=fiction
=liquid`);
add('to152',500,'常用形容詞',`
unclear|adj.|不清楚的|The instructions are *unclear*.|這份說明不清楚。
=aware
=global
=religious
=civil
=industrial
=minor
=exact
=eastern
=silent
=classical
=fantastic`);
add('to153',500,'副詞與其他',`
generally|adv.|一般來說|Prices are *generally* lower online.|網路上的價格一般比較低。
obviously|adv.|顯然|He was *obviously* tired.|他顯然累了。
=completely
=suddenly
directly|adv.|直接地|Please contact the manager *directly*.|請直接聯絡經理。
absolutely|adv.|絕對；完全|You are *absolutely* right.|你說得完全正確。
slightly|adv.|稍微|The price went up *slightly*.|價格稍微上漲。
=eventually
relatively|adv.|相對地|The rent here is *relatively* low.|這裡的租金相對便宜。
totally|adv.|完全地|I *totally* forgot about the meeting.|我完全忘了那場會議。
=onto
normally|adv.|通常；正常地|I *normally* take the bus to work.|我通常搭公車上班。
=whenever
=nowadays
=wherever
=altogether`);
add('to154',600,'常用動詞',`
=involve
=extend
=intend
=ensure
=emerge
=adopt
=demonstrate
=employ
=approve
=bore
=bet
=restrict
=owe
=persuade
=stare
=grab
=drag
=wrap
=react
=resist`);
add('to155',600,'常用名詞1',`
=percent
=data
=economy
=environment
=comment
=analysis
=energy
=option
=application
=content
=trial
=user
=status
=consumer
=extent
=category
=defense
=concept
=signal
=victim
=rank
=protection
employment|n.|就業；雇用|He is looking for full-time *employment*.|他在找全職工作。
=breath
=vision
=entry
=mission
=county
settlement|n.|和解；協議|The two companies reached a *settlement*.|兩家公司達成和解。
=gap
=politician
=disk
=democracy
=crash
illness|n.|疾病|He missed work because of *illness*.|他因病沒去上班。
=comfort
=crop
=achievement
=laughter`);
add('to156',600,'常用名詞2',`
=proof
=trace
=governor
=episode
supporter|n.|支持者|The team thanked its *supporters*.|球隊感謝支持者。
=pub
=muscle
=tank
=van
=log
=god
=strip
=poverty
=boot
establishment|n.|建立；機構|This restaurant is a family-run *establishment*.|這家餐廳是家族經營的店家。
=historian
=twin
=charm
=mess
=dialog
=motor
awareness|n.|意識；認知|The campaign raised *awareness* of food safety.|這個活動提高了大家對食品安全的認知。
=architecture
measurement|n.|測量；尺寸|The tailor took my *measurements*.|裁縫師幫我量了尺寸。
buyer|n.|買家|The *buyer* paid in cash.|買家付了現金。
=passion
=champion
weakness|n.|弱點|What is your greatest *weakness*?|你最大的弱點是什麼？
=glance
=pump
=flash
=gesture
=twist
=chase
=universe
=shade
=tongue
=curtain
=zero`);
add('to157',600,'常用形容詞',`
=particular
=economic
=financial
=associate
=primary
=nuclear
=neither
=critical
=moral
=unique
=practical
=mental
unable|adj.|無法的|I am *unable* to attend the meeting.|我無法出席會議。
=criminal
=stable
=regional
=emotional
=extreme
=capable
=dramatic
unlikely|adj.|不太可能的|It is *unlikely* that the plane will leave on time.|飛機不太可能準時起飛。
=steady
=pure
=rid
=visible
=historic
=precise
=distant
=pale`);
add('to158',600,'副詞與其他',`
entirely|adv.|完全地|The decision is *entirely* up to you.|決定權完全在你。
definitely|adv.|肯定地|I will *definitely* come back again.|我一定會再來。
increasingly|adv.|越來越|Online shopping is *increasingly* popular.|網路購物越來越受歡迎。
surely|adv.|想必；一定|You will *surely* pass the test.|你一定會通過考試。
=somehow
properly|adv.|適當地；正確地|The printer is not working *properly*.|印表機運作不正常。
closely|adv.|密切地；仔細地|We work *closely* with our partners.|我們和合作夥伴密切合作。
equally|adv.|同樣地；平均地|Both ideas are *equally* good.|兩個點子一樣好。
merely|adv.|僅僅|This is *merely* a suggestion.|這只是一個建議。
personally|adv.|親自；就個人而言|The owner *personally* greets every guest.|老闆親自招呼每位客人。
=partly
=aside
primarily|adv.|主要地|The shop *primarily* sells used books.|這家店主要賣二手書。
typically|adv.|通常；一般|Delivery *typically* takes three days.|送貨通常要三天。
naturally|adv.|自然地；當然|Her hair is *naturally* curly.|她的頭髮是自然捲。
initially|adv.|起初|The plan *initially* seemed too expensive.|這個計畫起初看起來太貴。
rarely|adv.|很少|He *rarely* eats out.|他很少外食。
constantly|adv.|不斷地|The phone rang *constantly* all morning.|電話整個早上響個不停。
similarly|adv.|同樣地|The two products are *similarly* priced.|這兩項產品的價格差不多。
briefly|adv.|簡短地|She *briefly* explained the plan.|她簡短說明了計畫。
newly|adv.|最近；新近|The *newly* opened café is very popular.|新開的咖啡館很受歡迎。
=beneath
=dare`);
add('to159',700,'常用動詞',`
=conduct
=commit
=convince
=invest
=proceed
=recall
=register
=secure
=arise
=declare
=analyze
=accuse
=construct
=expose
=appoint
=accompany
=complicate
=disappoint
=deserve
=defend
=defeat
=distinguish
=calculate
=occupy
=preserve
=abandon
=differ
=eliminate
=inspire
=restore
=sail
=transform
=pose
=overcome
=translate
=bless
=swear
=stir
=fade
=cough`);
add('to160',700,'常用名詞1',`
=series
=administration
=investigation
=district
=finance
=council
=confidence
=bond
=literature
=division
=combination
=master
=atmosphere
=characteristic
=witness
=researcher
=peak
=poll
=reduction
=employer
=protest
=impression
=household
=reward
=remark
=intention
=urge
=incident
=aircraft
=motion
=reputation
=observation
=concentration
=interaction
=collapse
=encounter
=swing
=gene
=delight`);
add('to161',700,'常用名詞2',`
=assistance
=emphasis
=ease
=era
=tension
=phenomenon
=formula
=disaster
=pace
=depression
=satisfaction
=demonstration
=foundation
=evil
=breed
=stem
=alcohol
=curve
=infection
=mate
=frequency
=philosophy
=recovery
=throat
=tail
=humor
=jail
=airline
=bunch
=slope
=leap
probability|n.|機率|The *probability* of rain is very low.|下雨的機率很低。
uncertainty|n.|不確定性|There is some *uncertainty* about the opening date.|開幕日期還不太確定。
excitement|n.|興奮|The children shouted with *excitement*.|孩子們興奮地大叫。
=sigh
=mayor
darkness|n.|黑暗|The room was in complete *darkness*.|房間一片漆黑。
attachment|n.|附件|Please open the *attachment* in my e-mail.|請打開我信裡的附件。
=hunger
=thirst`);
add('to162',700,'常用形容詞',`
=actual
=domestic
=conservative
=academic
=minimum
=permanent
=vast
=liberal
=maximum
=severe
=slight
=numerous
=secondary
=grand
=guilty
=apparent
=western
=remarkable
=dependent
=democratic
=horrible
=innocent
=organic
=moreover
=largely
=somewhat
respectively|adv.|分別地|Tom and Amy are 20 and 25 *respectively*.|Tom 和 Amy 分別是 20 歲和 25 歲。
hopefully|adv.|但願；希望|*Hopefully*, the weather will be better tomorrow.|希望明天天氣會變好。
=barely
firmly|adv.|堅定地；牢固地|Press the button *firmly*.|用力按下按鈕。
surprisingly|adv.|令人驚訝地|The test was *surprisingly* easy.|考試出乎意料地簡單。`);
add('to163',800,'動詞1',`
=identify
=bind
=quote
=threaten
=amaze
=wed
=elect
=cast
=impose
=yield
=acknowledge
=illustrate
=imply
=qualify
=cope
=highlight
=integrate
=derive
=dominate
=undertake
=assure
=isolate
=exclude
=alter
=perceive
=convert
=devote
=fascinate
underlie|v.|構成…的基礎|Trust *underlies* every good partnership.|信任是每段良好合作關係的基礎。
=reverse
=interpret
=consult
=sustain
=cite
=attribute
=entitle
=edit
=characterize
=specify
=constitute
=adapt
=rescue
=correspond
=possess
=depress
=motivate
=fulfill
=dedicate
=accomplish
=embarrass
=embrace
=entertain
=strengthen
=compose
=regulate`);
add('to164',800,'動詞2',`
=consume
situate|v.|使位於（常用被動）|The hotel is *situated* near the beach.|飯店位於海灘附近。
=snap
=comprise
insure|v.|為…投保|You should *insure* the package.|你應該為包裹投保。
=found
=pronounce
=punish
=tighten
=dump
=scatter
=swell
=cheat
=seize
=boast
=discourage
=interact
=endure
=optimize
=blend
=tumble
=bounce
=shrink
=multiply
=weaken
=squeeze
=widen
=dip
=grasp
=drain
=explode
=repay
bust|v.|弄壞；破產（go bust）|Several small shops went *bust* last year.|去年有幾家小店破產。
=devise
rebuild|v.|重建|They *rebuilt* the warehouse after the fire.|火災後他們重建了倉庫。
safeguard|v.|保護|We *safeguard* our customers' personal data.|我們保護顧客的個人資料。
=overwhelm
=dissolve
=trim
=portray
=drift
=uncover
=enlarge
regain|v.|重新獲得|The company *regained* its customers' trust.|公司重新贏得顧客信任。
outweigh|v.|勝過；重於|The benefits *outweigh* the costs.|好處大於成本。
=proclaim
impair|v.|損害|Lack of sleep can *impair* your memory.|睡眠不足會損害記憶力。
=flee
=cease
=strive
=exaggerate
=tolerate
=prosper
=disguise
=misunderstand`);
add('to165',800,'名詞1',`
=accord
=stock
=version
=executive
=percentage
=institution
=grant
=sector
=reform
=reaction
=scheme
payment|n.|付款；款項|We accept *payment* by credit card.|我們接受信用卡付款。
=manufacture
assessment|n.|評估|The report includes a risk *assessment*.|報告包含一份風險評估。
=recommendation
=provision
=abuse
=theme
=commission
investor|n.|投資人|The company is looking for new *investors*.|公司正在尋找新的投資人。
=notion
=opposition
=relief
=proportion
=faith
=phase
=ban
=index
=legislation
=hell
=voter
=estate
=variable
=resolution
=draft
=core
=panel
=discipline
=assumption
=negotiation
=mechanism
=implication
=exception
=corporation
=chip
=creation
=prospect
=plot`);
add('to166',800,'名詞2',`
=criticism
=convention
=sequence
=revolution
=premise
=protein
=unemployment
=interpretation
=peer
=acquisition
=recognition
retirement|n.|退休|He is saving money for *retirement*.|他在為退休存錢。
=variation
=layer
=representation
=dispute
=framework
=equivalent
=enterprise
=pitch
=specialist
=profile
=crack
=coverage
=input
=welfare
=crew
=distinction
=obligation
=perception
=territory
=expansion
=boundary
=ratio
=disorder
=analyst
=restriction
=strain
=innovation
=bid
=mode
=portion
=substance
=intervention
=vice
=dimension
statistic|n.|統計數據|The latest *statistics* show strong growth.|最新的統計數據顯示強勁成長。
=resort
=ally`);
add('to167',800,'名詞3',`
=sponsor
=resistance
involvement|n.|參與|Thank you for your *involvement* in the event.|感謝您參與這次活動。
=exposure
=formation
=advocate
=seal
=spin
=infant
=mount
=anxiety
=virus
=offense
=significance
=charity
=consultant
=segment
=lecture
=venture
=compound
=preference
=league
=margin
=opponent
=stroke
=barrier
=divorce
=counsel
=tendency
=evolution
=illustration
=privilege
=rail
=promotion
=province
=evaluation
=compromise
=format
=publisher
=profession
=inflation
=gear
=mixture
=partnership
=participation
=chamber
=clothing
=possession
=abortion`);
add('to168',800,'名詞4',`
=boom
=constraint
=bin
=scope
=diversity
=craft
=limitation
=indication
=neglect
=shelter
=trigger
=destruction
=species
amendment|n.|修正；修訂|We need to make an *amendment* to the contract.|我們需要修訂合約。
=cooperation
=composition
=scan
sanction|n.|制裁；批准|The country faced trade *sanctions*.|該國面臨貿易制裁。
=narrative
=motivation
=servant
=immigrant
=liability
implementation|n.|實施；執行|The *implementation* of the plan took a year.|這項計畫花了一年執行。
=bias
catalog|n.|型錄；目錄|You can order from our online *catalog*.|您可以從我們的線上型錄訂購。
=luxury
=exhaust
=attraction
=reflection
=nerve
=determination
=cluster
=confusion
=logic
=hint
=hook
=vessel
=transportation
=comedy
=storage
=substitute
adjustment|n.|調整|We made a small *adjustment* to the schedule.|我們對時程做了小調整。
=filter
=grain
=refugee
=pregnancy
=ownership
=gaze`);
add('to169',800,'名詞5',`
=hypothesis
=fragment
=listener
=density
=module
=holder
=grin
=billion
=foreigner
=beef
=ruler
=spy
=policeman
=diary
=robot
=pin
=ambition
=fighter
=continent
=harvest
=wisdom
=liberty
classroom|n.|教室|The *classroom* has thirty desks.|教室有三十張桌子。
=cure
=appetite
=dot
=poison
=organ
=disadvantage
=globe
=atom
=bubble
=summit
=barrel
=headline
=agriculture
=suspicion
=queue
=tobacco
=collar
=separation
=brick
=cotton
=steam
=greenhouse
=cattle
=deed
=thumb
=geography`);
add('to170',800,'名詞6',`
=tide
cheque|n.|支票（英式拼法）|You can pay by *cheque*.|您可以用支票付款。|美式拼法 check
=batch
=script
=fate
=constitution
=stakeholder
=parameter
=remedy
=horizon
=gamble
=bundle
=privacy
=handful
=grid
=interface
=objection
=unity
=prosperity
=vest
=controller
=disability
=receiver
=equality
=refusal
=loser
=consistency
=retention
=triumph
=explosion
=slogan
=echo
=baseline
=crush
=dependency
=isolation
=frustration
=diligence
=rage
=scratch
=configuration
=grave
=sympathy
=timber
=decimal
=petrol
=trader
=metric
=sack`);
add('to171',800,'名詞7',`
=gang
=follower
=rocket
=wheat
=bracket
=beam
=dash
=mold
=maturity
=interval
=discrimination
=pioneer
=lag
=transformation
=tolerance
=certainty
=essence
=halt
=motive
=chaos
punishment|n.|懲罰|A fine is the usual *punishment* for speeding.|超速通常的處罰是罰款。
=sacrifice
=molecule
=stall
=exploration
builder|n.|建築商；建造者|The *builder* finished the house on time.|建商準時蓋好了房子。
=declaration
=intensity
=breakthrough
newcomer|n.|新來的人|We held a lunch for *newcomers* to the team.|我們為團隊新成員辦了午餐聚會。
deficiency|n.|不足；缺陷|The inspector found several *deficiencies*.|檢查員發現了幾項缺失。
=conservation
=citizenship
=prejudice
=tick
blog|n.|部落格|She writes a food *blog*.|她寫美食部落格。
=classification
=virtue
=pursuit
=acid
=mill
=spark
=copper
=rejection
=prevention
=helicopter
=psychology
=instinct
=quotation`);
add('to172',800,'形容詞1',`
=overall
=federal
=technical
=corporate
=tough
=odd
=multiple
=prior
=prime
=fundamental
=presidential
=urban
=massive
=consistent
=rural
=intellectual
=crucial
=contemporary
=vital
=external
=spare
=extraordinary
=agricultural
=radical
=subsequent
=bloody
=parallel
=conventional
=rival
=moderate
=universal
=visual
=keen
=ethnic
=clinical
=absolute
=wealthy
=random
=mutual
=genetic
=aggressive
=literary`);
add('to173',800,'形容詞2',`
=pregnant
=psychological
=intense
=concrete
=distinct
=mere
=excess
=continuous
=controversial
=genuine
=abstract
=experimental
institutional|adj.|機構的|The bank serves *institutional* clients.|這家銀行服務機構客戶。
=functional
=voluntary
=structural
=weird
=theoretical
=tender
=fortunate
=ashamed
=blank
=clever
=super
=brave
=slim
=instant
=peaceful
=intelligent
=painful
=artificial
=audio
=bold
=steep
=conscious
=bitter
=awkward
=oral
=precious
uncertain|adj.|不確定的|The future of the project is *uncertain*.|這個專案的未來還不確定。
unfair|adj.|不公平的|It is *unfair* to blame one person.|只怪一個人不公平。
=progressive`);
add('to174',800,'形容詞3',`
=backward
=technological
=systematic
=intensive
=passive
=scarce
=intermediate
=occasional
=offensive
=prosperous
=relational
=comparative
=sensible
=mathematical
=tricky
=doubtful
=rational
=widespread
=dominant
=virtual
=neutral
=inevitable
=harsh
=spectacular
=elastic
unpredictable|adj.|無法預測的|Mountain weather is *unpredictable*.|山上的天氣難以預測。
=defensive
=eventual
=vague
=constructive
=sheer
incorrect|adj.|不正確的|The address on the package is *incorrect*.|包裹上的地址不正確。
unrelated|adj.|無關的|The two problems are *unrelated*.|這兩個問題無關。
endless|adj.|無止盡的|The line at the store seemed *endless*.|店裡的隊伍看起來沒有盡頭。
=worthy
=magnetic
=modest
=identical
=fierce
=revolutionary
=idle
=explosive
=cooperative`);
add('to175',800,'副詞與其他',`
necessarily|adv.|必然地（常用於否定）|Expensive does not *necessarily* mean better.|貴不一定代表比較好。
specifically|adv.|特別地；明確地|This course is *specifically* for beginners.|這門課是專為初學者設計的。
significantly|adv.|顯著地|Sales have *significantly* improved this year.|今年的業績顯著改善。
=via
effectively|adv.|有效地|She manages her time *effectively*.|她有效管理時間。
originally|adv.|原本|The meeting was *originally* planned for May.|會議原本預定在五月。
secondly|adv.|其次|*Secondly*, the location is not convenient.|其次，地點不方便。
ultimately|adv.|最終|*Ultimately*, the customer makes the choice.|最終由顧客做選擇。
virtually|adv.|幾乎；透過網路|The hall was *virtually* empty.|大廳幾乎空無一人。
=hence
precisely|adv.|精確地；正是|The show starts at *precisely* eight o'clock.|表演八點整開始。
=versus
literally|adv.|確實地；照字面地|The office is *literally* next to my house.|辦公室真的就在我家隔壁。
dramatically|adv.|急遽地；大幅地|Prices have risen *dramatically*.|價格大幅上漲。
whilst|conj.|當…時；雖然（英式）|Please do not talk *whilst* driving.|開車時請不要講話。
potentially|adv.|潛在地；可能|This is a *potentially* dangerous machine.|這台機器可能有危險。
=nowhere
firstly|adv.|首先|*Firstly*, let's look at the cost.|首先，我們來看成本。
reasonably|adv.|合理地；相當地|The meals are *reasonably* priced.|餐點價格合理。
subsequently|adv.|隨後|He joined as a clerk and *subsequently* became manager.|他進公司時是辦事員，後來當上經理。
gently|adv.|溫和地；輕輕地|Wash the fruit *gently*.|輕輕清洗水果。
faithfully|adv.|忠實地|He has *faithfully* served the company for years.|他多年來忠心為公司服務。
=minus
importantly|adv.|重要地|More *importantly*, the food is healthy.|更重要的是，食物很健康。
physically|adv.|身體上；實際上|The job is *physically* demanding.|這份工作很耗體力。
publicly|adv.|公開地|The results will be announced *publicly* on Friday.|結果將在星期五公開宣布。
simultaneously|adv.|同時地|The show was broadcast *simultaneously* in five countries.|這個節目在五個國家同步播出。
nonetheless|adv.|儘管如此|It was raining; *nonetheless*, many people came.|下著雨，儘管如此，還是來了很多人。
legally|adv.|法律上；合法地|The contract is *legally* binding.|這份合約具有法律約束力。
=supposedly
continuously|adv.|連續不斷地|The machine runs *continuously* for ten hours.|這台機器連續運轉十小時。
freely|adv.|自由地|Employees can speak *freely* at the meeting.|員工可以在會議上暢所欲言。
indirectly|adv.|間接地|The change will affect us *indirectly*.|這項改變會間接影響我們。
=namely
positively|adv.|正面地；肯定地|Customers responded *positively* to the change.|顧客對這項改變反應正面。
continually|adv.|一再地；持續地|We are *continually* improving our service.|我們持續改善服務。
unexpectedly|adv.|意外地|The meeting ended *unexpectedly* early.|會議意外地提早結束。
severely|adv.|嚴重地|The storm *severely* damaged the road.|暴風雨嚴重損壞了道路。`);
add('to176',900,'動詞1',`
=tackle
=evolve
=boost
=allege
=stimulate
=reckon
=suspend
=compute
=swap
=disclose
offset|v.|抵銷|Higher sales *offset* the increase in costs.|銷售增加抵銷了成本上升。
defer|v.|延後|You may *defer* the payment until June.|您可以延到六月再付款。
=undermine
charter|v.|包租（車、船、飛機）|We *chartered* a bus for the company trip.|我們為員工旅遊包了一輛巴士。
accrue|v.|累積；孳生（利息）|Interest will *accrue* on unpaid balances.|未付餘額會累積利息。
=diminish
=amend
=initiate
=render
capitalize|v.|利用（接 on）；大寫|The shop *capitalized* on the holiday season.|這家店善用了節慶旺季。
standardize|v.|標準化|We *standardized* the forms in every branch.|我們統一了每家分店的表格。
=deploy
repurchase|v.|買回|The company plans to *repurchase* some of its shares.|公司打算買回部分股票。
denote|v.|表示；代表|Red dots *denote* store locations.|紅點代表店面位置。
underwrite|v.|承保；資助|A local bank *underwrote* the festival.|一家當地銀行資助了這場節慶活動。
correlate|v.|相關聯|Good sleep *correlates* with better work.|良好的睡眠和較佳的工作表現有關聯。
=compel
=depict
depreciate|v.|貶值|A new car *depreciates* quickly.|新車貶值得很快。
=thrive
constrain|v.|限制；約束|Our plans are *constrained* by the budget.|我們的計畫受到預算限制。
levy|v.|徵收|The city *levies* a tax on hotel rooms.|市府對旅館房間課稅。
distort|v.|扭曲|The chart *distorts* the real numbers.|這張圖表扭曲了真實數字。
reinvest|v.|再投資|The company *reinvests* its profits in research.|公司把利潤再投入研發。
centralize|v.|集中管理|We *centralized* all customer records.|我們把所有顧客資料集中管理。
enact|v.|制定（法律）|The government *enacted* a new labor law.|政府制定了新的勞動法。
redeem|v.|兌換；贖回|You can *redeem* your points for a free drink.|您可以用點數兌換免費飲料。
=forge
=contemplate
liquidate|v.|清算；變現|They *liquidated* the stock at low prices.|他們以低價出清庫存。`);
add('to177',900,'動詞2',`
outperform|v.|表現優於|The new model *outperforms* the old one.|新型號的表現優於舊型號。
entail|v.|需要；牽涉|The job *entails* a lot of travel.|這份工作需要經常出差。
=contend
=haul
encompass|v.|包含；涵蓋|The course *encompasses* design and marketing.|這門課涵蓋設計與行銷。
=complement
erode|v.|侵蝕；削弱|High costs *eroded* our profits.|高成本侵蝕了我們的利潤。
empower|v.|授權；使有能力|Managers should *empower* their staff to make decisions.|主管應該授權員工做決定。
overhaul|v.|徹底檢修；全面改革|We need to *overhaul* the old system.|我們需要全面翻修舊系統。
downgrade|v.|降級|The airline *downgraded* my ticket by mistake.|航空公司誤把我的機票降等。
=prolong
simulate|v.|模擬|The software *simulates* real traffic.|這套軟體模擬真實的交通狀況。
overstate|v.|誇大|Do not *overstate* your experience on your résumé.|履歷上不要誇大你的經驗。
=deprive
undervalue|v.|低估|Many employees feel *undervalued*.|很多員工覺得自己沒受到重視。
bolster|v.|加強；支持|The award *bolstered* her confidence.|這個獎增強了她的信心。
=enrich
=presume
embody|v.|體現|The logo *embodies* the spirit of the brand.|這個標誌體現了品牌精神。
=speculate
rebound|v.|回升；反彈|Sales *rebounded* in the second half of the year.|下半年銷售回升。
converge|v.|匯集；趨於一致|Three roads *converge* at the station.|三條路在車站匯合。
dismantle|v.|拆除；拆解|Workers *dismantled* the stage after the concert.|演唱會後工人拆除了舞台。
maneuver|v.|靈巧地移動；操縱|It is hard to *maneuver* a truck in this alley.|在這條巷子裡很難操控卡車。
=unify
=intensify
=execute
=exploit
=prevail
=endorse
=assert
=shed
=confront
=manipulate
=concede
=confine
quantify|v.|量化|It is hard to *quantify* customer trust.|顧客的信任很難量化。
=persist
=abolish
=inherit`);
add('to178',900,'動詞3',`
=infect
worsen|v.|惡化|Traffic *worsens* on rainy days.|雨天交通會變得更糟。
coincide|v.|同時發生（接 with）|The sale *coincides* with the holiday.|特賣剛好和假期同時。
=discriminate
=plead
=conceal
=testify
generalize|v.|概括；以偏概全|It is not fair to *generalize* from one case.|用一個案例以偏概全並不公平。
=defy
=diversify
=induce
=differentiate
=withhold
=unveil
=intervene
=deter
=privatize
=refine
=align
=stabilize
=dictate
=reconcile
=formulate
=computerize
=flourish
=incline
=salvage
=reap
=ratify
=exert
=mar
=restrain
=equate
=deem
=suppress
=revive
=slash
=spur
=divert
=originate
=underestimate`);
add('to179',900,'名詞1',`
=equation
=therapy
=expenditure
=stake
=stability
=carbon
=jury
=complexity
=extract
=veteran
=supplement
=attendance
=stain
=sponsorship
variance|n.|差異；變異數|There is a large *variance* between the budget and the actual cost.|預算和實際成本有很大的差異。
depreciation|n.|折舊；貶值|The accountant calculated the *depreciation* of the equipment.|會計師計算了設備的折舊。
=entity
=commodity
valuation|n.|估價|We asked an expert for a *valuation* of the building.|我們請專家為這棟大樓估價。
allocation|n.|分配|The *allocation* of funds will be decided next week.|資金分配下週決定。
volatility|n.|波動性|Investors worry about the *volatility* of oil prices.|投資人擔心油價波動。
deviation|n.|偏差|Any *deviation* from the plan must be approved.|任何偏離計畫的做法都必須經過核准。
equilibrium|n.|平衡；均衡|The market has reached a new *equilibrium*.|市場達到了新的均衡。
creditor|n.|債權人|The company owes money to several *creditors*.|這家公司欠好幾位債權人錢。
derivative|n.|衍生性商品；衍生物|The bank reduced its trading in *derivatives*.|銀行減少了衍生性商品的交易。
annuity|n.|年金|She receives an *annuity* every month.|她每個月領取年金。
leverage|n.|槓桿；影響力|A large order gives us more *leverage* in price talks.|大訂單讓我們在議價時更有籌碼。
lender|n.|貸方；放款機構|The *lender* approved our loan.|放款機構核准了我們的貸款。
liquidity|n.|流動性；變現能力|The firm keeps enough cash to maintain *liquidity*.|公司保留足夠現金以維持流動性。
regulator|n.|監管機構|The *regulator* fined the company for false advertising.|監管機構因不實廣告對公司開罰。
=monopoly
=correlation
breach|n.|違反；破壞|Sharing the file is a *breach* of contract.|分享這個檔案違反合約。
=subsidy
issuer|n.|發行者|Contact the card *issuer* if your card is stolen.|卡片被偷時請聯絡發卡機構。
borrower|n.|借款人|The *borrower* must repay the loan within five years.|借款人必須在五年內還清貸款。
insurer|n.|保險公司|The *insurer* paid for the damage.|保險公司賠償了損失。
profitability|n.|獲利能力|The new product improved the firm's *profitability*.|新產品提升了公司的獲利能力。
=scenario
=infrastructure
taxpayer|n.|納稅人|The bridge was built with *taxpayers'* money.|這座橋是用納稅人的錢蓋的。
debtor|n.|債務人|The *debtor* agreed to pay in installments.|債務人同意分期償還。
=integration
payoff|n.|回報；成果|The *payoff* for our hard work was a big contract.|我們努力的回報是一份大合約。`);
add('to180',900,'名詞2',`
governance|n.|治理；管理|The firm hired an expert in corporate *governance*.|公司聘請了一位公司治理專家。
marketer|n.|行銷人員|Good *marketers* understand their customers.|好的行銷人員了解顧客。
benchmark|n.|基準；標竿|This hotel sets the *benchmark* for good service.|這家飯店為優質服務立下標竿。
matrix|n.|矩陣；表格|Use this *matrix* to compare the options.|用這張表格比較各個選項。
telecom|n.|電信|He works for a large *telecom* company.|他在一家大型電信公司工作。
taxation|n.|課稅；稅制|The seminar covers international *taxation*.|研討會涵蓋國際稅制。
tariff|n.|關稅|The government lowered the *tariff* on imported cars.|政府降低了進口車的關稅。
inflow|n.|流入|The *inflow* of tourists helped local shops.|觀光客湧入幫助了當地商店。
=pledge
collateral|n.|擔保品|He used his house as *collateral* for the loan.|他用房子當貸款的擔保品。
convertible|n.|敞篷車；可轉換的東西|They rented a red *convertible* for the trip.|他們租了一輛紅色敞篷車去旅行。
ledger|n.|總帳；分類帳|Record every payment in the *ledger*.|把每筆付款記在總帳裡。
fluctuation|n.|波動|Currency *fluctuations* affect our profits.|匯率波動影響我們的利潤。
diversification|n.|多元化|*Diversification* helped the company survive.|多元化經營幫助公司存活下來。
=likelihood
insider|n.|內部人士|An *insider* gave the reporter the news.|一位內部人士把消息告訴記者。
privatization|n.|民營化|The *privatization* of the airline took two years.|這家航空公司花了兩年民營化。
=activist
consultancy|n.|顧問公司；諮詢|She runs a small design *consultancy*.|她經營一家小型設計顧問公司。
methodology|n.|方法論|The report explains the survey *methodology*.|報告說明了調查方法。
citation|n.|引用；引文|Please add a *citation* for this figure.|請為這個數字加上引用出處。
=sensitivity
=successor
globalization|n.|全球化|*Globalization* has changed the way we do business.|全球化改變了我們做生意的方式。
elasticity|n.|彈性|This fabric is known for its *elasticity*.|這種布料以彈性聞名。
payout|n.|支出；發放的款項|Shareholders will receive a larger *payout* this year.|股東今年會拿到更多股利。
jurisdiction|n.|管轄權|The case is outside the court's *jurisdiction*.|這個案件不在該法院的管轄範圍內。
algorithm|n.|演算法|The site uses an *algorithm* to suggest products.|這個網站用演算法推薦商品。
repayment|n.|償還|The loan *repayment* is due on the first.|貸款還款日是每月一號。
marketplace|n.|市場|The company is competing in a global *marketplace*.|這家公司在全球市場中競爭。
proxy|n.|代理人；委託書|She voted by *proxy* at the shareholders' meeting.|她在股東大會上委託他人投票。
tonne|n.|公噸|The ship carries ten thousand *tonnes* of rice.|這艘船載運一萬公噸的米。
=mandate
=donor
=norm
=scrap
=pipeline
=quota
=domain
beneficiary|n.|受益人|He named his daughter as the *beneficiary*.|他指定女兒為受益人。
capitalism|n.|資本主義|The book explains the history of *capitalism*.|這本書說明資本主義的歷史。
=fraction
exporter|n.|出口商|Taiwan is a major *exporter* of computer parts.|台灣是電腦零件的主要出口國。
enforcement|n.|執行；執法|The *enforcement* of parking rules has become stricter.|停車規定的執行變得更嚴格。`);
add('to181',900,'名詞3',`
issuance|n.|發行；核發|The *issuance* of your new card takes a week.|核發新卡需要一週。
demographic|n.|族群；人口特徵|The ad targets a younger *demographic*.|這則廣告鎖定較年輕的族群。
conglomerate|n.|企業集團|The *conglomerate* owns hotels and airlines.|這個企業集團擁有飯店和航空公司。
=credibility
simulation|n.|模擬|The pilots trained with a flight *simulation*.|機師用飛行模擬訓練。
consolidation|n.|合併；鞏固|The *consolidation* of the two offices will save money.|合併兩間辦公室可以省錢。
inequality|n.|不平等|The study looks at income *inequality*.|這項研究探討所得不平等。
=plunge
installment|n.|分期付款|You can pay in twelve monthly *installments*.|您可以分十二個月付款。
=array
intermediary|n.|中間人；仲介|The agent acts as an *intermediary* between buyers and sellers.|仲介在買賣雙方之間擔任中間人。
brokerage|n.|經紀業務；證券公司|She opened an account with a *brokerage* firm.|她在一家證券公司開了戶。
speculation|n.|推測；投機|There is *speculation* that the store will close.|有人推測這家店會關門。
slowdown|n.|減緩；衰退|The factory cut jobs because of the *slowdown*.|工廠因景氣趨緩而裁員。
=threshold
incumbent|n.|現任者|The *incumbent* will leave the position in May.|現任者五月會離職。
outflow|n.|流出|The firm is trying to reduce cash *outflow*.|公司正設法減少現金流出。
contingency|n.|應變；意外事件|We need a *contingency* plan in case it rains.|我們需要應變計畫，以防下雨。
=mainstream
=integrity
proposition|n.|提議；主張|Your *proposition* sounds interesting.|你的提議聽起來很有意思。
litigation|n.|訴訟|The company settled to avoid *litigation*.|公司選擇和解以避免訴訟。
bidder|n.|投標者；出價者|The painting went to the highest *bidder*.|這幅畫由出價最高的人得標。
deliverable|n.|交付項目|Please list the *deliverables* for this project.|請列出這個專案的交付項目。
=odds
redemption|n.|兌換；贖回|This coupon is good for *redemption* until June.|這張優惠券可兌換到六月。
digit|n.|數字；位數|Enter the last four *digits* of your card.|請輸入卡號末四碼。
info|n.|資訊（口語）|For more *info*, visit our website.|更多資訊請上我們的網站。|information 的簡稱
sterling|n.|英鎊；標準純銀|The price is listed in pounds *sterling*.|價格以英鎊標示。
=autonomy
accountability|n.|負責；問責|Clear goals improve *accountability*.|明確的目標能讓大家更負責。
incorporation|n.|成立公司；納入|The date of *incorporation* is on the certificate.|公司成立日期寫在證書上。
computation|n.|計算|The *computation* takes only a few seconds.|計算只要幾秒鐘。
optimization|n.|最佳化|Website *optimization* makes pages load faster.|網站最佳化讓頁面載入更快。
=spectrum
magnitude|n.|規模；重要性|We did not realize the *magnitude* of the problem.|我們沒有意識到問題的嚴重程度。
validity|n.|有效性|Please check the *validity* of your passport.|請確認護照的有效期限。
niche|n.|利基市場；專屬領域|The shop found its *niche* in handmade soap.|這家店在手工皂找到自己的利基。
median|n.|中位數|The *median* age of our customers is thirty.|我們顧客的年齡中位數是三十歲。
commissioner|n.|委員；局長|The health *commissioner* visited the hospital.|衛生局長視察了醫院。
protocol|n.|規程；協定|Staff must follow the safety *protocol*.|員工必須遵守安全規程。
liquidation|n.|清算；清倉|The store is holding a *liquidation* sale.|這家店正在清倉拍賣。
impairment|n.|損傷；減損|The device helps people with hearing *impairments*.|這個裝置幫助聽力受損的人。
tier|n.|層級|Our membership has three *tiers*.|我們的會員分三個等級。`);
add('to182',900,'名詞4',`
transparency|n.|透明度|Customers want more *transparency* about fees.|顧客希望收費更透明。
procurement|n.|採購|The *procurement* team compares suppliers.|採購團隊會比較供應商。
=practitioner
handset|n.|手機；話筒|The new *handset* has a larger screen.|新款手機螢幕更大。
=sentiment
estimation|n.|估計；評價|In my *estimation*, the job will take a week.|依我估計，這份工作要一週。
variability|n.|變動性|There is great *variability* in the quality of the fruit.|這些水果的品質差異很大。
discretion|n.|斟酌決定權；謹慎|Tips are at your *discretion*.|小費由您自行決定。
substitution|n.|替換|The menu says no *substitutions*.|菜單上寫著不可替換餐點。
crunch|n.|緊縮；關鍵時刻|The firm survived the cash *crunch*.|公司撐過了現金短缺。
=encyclopedia
=lump
negligence|n.|疏忽；過失|The accident was caused by *negligence*.|這場意外是疏忽造成的。
determinant|n.|決定因素|Price is a key *determinant* of sales.|價格是銷售的關鍵決定因素。
reconciliation|n.|對帳；和解|The bank *reconciliation* is done every month.|銀行對帳每個月做一次。
consortium|n.|財團；聯盟|A *consortium* of five companies built the railway.|五家公司組成的聯盟建造了這條鐵路。
prospectus|n.|公開說明書；簡介|Read the *prospectus* before you invest.|投資前請先閱讀公開說明書。
buffer|n.|緩衝|Leave a ten-minute *buffer* between meetings.|會議之間留十分鐘的緩衝。
rationale|n.|理由；根據|Please explain the *rationale* behind the decision.|請說明這項決定背後的理由。
processor|n.|處理器|This laptop has a fast *processor*.|這台筆電有快速的處理器。
=delegation
competitiveness|n.|競爭力|Training improves the *competitiveness* of our staff.|培訓能提升員工的競爭力。
inclusion|n.|包含；納入|The *inclusion* of lunch makes the tour a good deal.|行程包含午餐，相當划算。
justification|n.|正當理由|There is no *justification* for the delay.|這次延誤沒有正當理由。
=stance
enlargement|n.|擴大；放大|The *enlargement* of the airport begins next year.|機場擴建明年開始。
hub|n.|樞紐；中心|Singapore is a major shipping *hub*.|新加坡是重要的航運樞紐。
competency|n.|能力；職能|The test measures basic computer *competency*.|這項測驗評量基本電腦能力。
coordination|n.|協調|The event needs close *coordination* between teams.|這場活動需要各團隊密切協調。
=interference
reorganization|n.|重組|The *reorganization* created two new departments.|重組後新增了兩個部門。
relevance|n.|關聯性|This question has no *relevance* to the topic.|這個問題和主題無關。
setup|n.|設置；安裝|The *setup* of the booth takes an hour.|攤位布置要一個小時。
utilization|n.|利用|The software tracks the *utilization* of meeting rooms.|這套軟體追蹤會議室的使用情況。
instability|n.|不穩定|Economic *instability* worries investors.|經濟不穩定讓投資人擔心。
shortfall|n.|不足；短缺|The company faces a budget *shortfall*.|公司面臨預算短缺。
oversight|n.|監督；疏忽|The error was a simple *oversight*.|這個錯誤只是一時疏忽。
dominance|n.|優勢；支配地位|The brand lost its *dominance* in the market.|這個品牌失去了市場主導地位。
wholesaler|n.|批發商|We buy our coffee from a *wholesaler*.|我們向批發商買咖啡。
downside|n.|缺點；不利之處|The *downside* of the job is the long hours.|這份工作的缺點是工時長。
=sensor
=commentator
fairness|n.|公平|Employees value *fairness* at work.|員工重視工作上的公平。
inability|n.|無能力|His *inability* to drive limited his job choices.|他不會開車，因此工作選擇有限。
inefficiency|n.|效率低落|The report points out *inefficiencies* in the process.|報告指出流程中效率不佳的地方。`);
add('to183',900,'名詞5',`
outlay|n.|支出；費用|The initial *outlay* for the shop was high.|開店的初期支出很高。
arbitration|n.|仲裁|The dispute was settled through *arbitration*.|這場爭議透過仲裁解決。
imbalance|n.|不平衡|There is an *imbalance* between supply and demand.|供需之間不平衡。
=loop
endorsement|n.|背書；代言|The athlete signed an *endorsement* deal.|這位運動員簽了代言合約。
=milestone
expectancy|n.|期望；預期|Life *expectancy* has increased.|平均壽命增加了。
policyholder|n.|保戶|Every *policyholder* received a letter.|每位保戶都收到一封信。
sustainability|n.|永續性|Our hotel is committed to *sustainability*.|我們飯店致力於永續經營。
annum|n.|年（用於 per annum）|The interest rate is three percent per *annum*.|年利率是百分之三。
negotiator|n.|談判者|She is a skilled *negotiator*.|她是很有技巧的談判者。
detection|n.|偵測；發現|Early *detection* of problems saves money.|及早發現問題能省錢。
synergy|n.|綜效|The merger created *synergy* between the two teams.|合併讓兩個團隊產生綜效。
contributor|n.|貢獻者；投稿人|She is a regular *contributor* to the magazine.|她是這本雜誌的固定投稿人。
reconstruction|n.|重建|The *reconstruction* of the bridge will take a year.|橋梁重建需要一年。
=clarity
approximation|n.|近似值；估算|This figure is only an *approximation*.|這個數字只是估算值。
resale|n.|轉售|These tickets are not for *resale*.|這些票不得轉售。
worksheet|n.|工作表；學習單|Fill in the *worksheet* before class.|上課前請填好學習單。
dent|n.|凹痕|There is a small *dent* in the car door.|車門上有個小凹痕。
importer|n.|進口商|The *importer* checks every shipment.|進口商檢查每一批貨。
=confrontation
reversal|n.|逆轉；撤銷|The sudden *reversal* of the decision surprised everyone.|決定突然逆轉，讓大家都很驚訝。
reluctance|n.|不情願|He accepted the job with some *reluctance*.|他有點勉強地接下工作。
=equity
=fraud
=corruption
=conversion
=alliance
=scandal
=deputy
=lawsuit
=rally
=outsider
=observer
axis|n.|軸|The horizontal *axis* shows the year.|橫軸顯示年份。
=frontier
=intent
elite|n.|菁英|The program trains the *elite* of the industry.|這項計畫培訓業界菁英。
adoption|n.|採用；領養|The *adoption* of new technology takes time.|採用新科技需要時間。
=ballot
=grip
=bureaucracy
spokesman|n.|發言人|A company *spokesman* confirmed the news.|公司發言人證實了這則消息。`);
add('to184',900,'名詞6',`
=dilemma
=controversy
=shield
=supervision
=competence
=chunk
=icon
=assault
=optimism
=fiber
broadband|n.|寬頻|The hotel offers free *broadband*.|飯店提供免費寬頻網路。
=viewer
=migration
=trait
=particle
emergence|n.|出現；興起|The *emergence* of online stores changed shopping.|網路商店的興起改變了購物方式。
obituary|n.|訃聞|The newspaper printed the artist's *obituary*.|報紙刊登了那位藝術家的訃聞。
mobility|n.|流動性；行動能力|This chair helps people with limited *mobility*.|這張椅子幫助行動不便的人。
reinforcement|n.|加強；強化|The old bridge needs *reinforcement*.|這座舊橋需要補強。
=injection
=investigator
=correspondent
=laser
=patch
=blast
=surveillance
=default
=disclosure
=warrant
=predecessor
=orient
=accordance
=counterpart
=trustee
=affiliate
=slump
=treasury
=hierarchy
=curb
=distress
=migrant
=scrutiny
=acre
=reliance`);
add('to185',900,'名詞7',`
=textile
=bribe
=endowment
=restraint
=momentum
=gauge
=lure
=directive
=mainland
=bureaucrat
=indifference
=simplicity
=succession
=redundancy
=precedent
=turmoil
=hurdle
=boycott
=accumulation
=prototype
=census
=dissent
=intrigue
=precision
=continuity
=aviation
=hedge
=surge
=goodwill
=concession
=discharge
=breakdown
=span
=overlap
=probe
=exclusion
=vaccine
=outrage
=doom
=outbreak
=aluminum
=realization
=ounce
=revival
=catastrophe`);
add('to186',900,'形容詞1',`
=rear
=regardless
=interior
=biological
aggregate|adj.|總計的|The *aggregate* cost of the project was two million dollars.|這個專案的總成本是兩百萬元。
receivable|adj.|應收的|She is in charge of accounts *receivable*.|她負責應收帳款。
regulatory|adj.|監管的|The product still needs *regulatory* approval.|這項產品還需要監管核准。
optimal|adj.|最佳的|Store the medicine at the *optimal* temperature.|請將藥品存放在最佳溫度。
nominal|adj.|名義上的；極少的|Members can use the pool for a *nominal* fee.|會員只要付少許費用就能使用游泳池。
=ethical
residual|adj.|剩餘的|Wipe off any *residual* oil with a cloth.|用布擦掉殘留的油。
=statistical
multi|adj.|多個的（常作字首）|The city built a *multi*-level parking garage.|市府蓋了一座多層停車場。
multinational|adj.|跨國的|She works for a *multinational* corporation.|她在一家跨國公司工作。
taxable|adj.|應課稅的|Your *taxable* income is listed on this form.|您的應稅所得列在這張表格上。
linear|adj.|線性的；直線的|Learning a language is not a *linear* process.|學語言不是直線前進的過程。
=sole
=constitutional
=vertical
=upward
=vulnerable
intangible|adj.|無形的|A good reputation is an *intangible* asset.|好名聲是無形資產。
interim|adj.|暫時的；期中的|She was named *interim* director.|她被任命為代理主任。
quantitative|adj.|量化的|The team collected *quantitative* data.|團隊蒐集了量化資料。
=collective
=comparable
=municipal
periodic|adj.|定期的|The machine needs *periodic* maintenance.|這台機器需要定期保養。
statutory|adj.|法定的|Monday is a *statutory* holiday.|星期一是法定假日。
volatile|adj.|不穩定的；易變的|The stock market is *volatile* this month.|這個月股市起伏很大。
contractual|adj.|合約的|We must meet our *contractual* obligations.|我們必須履行合約義務。
contingent|adj.|視…而定的（接 on）|The offer is *contingent* on a background check.|這份錄取通知須視背景調查結果而定。
=horizontal
empirical|adj.|以經驗或實驗為依據的|There is no *empirical* evidence for this claim.|這個說法沒有實證依據。
qualitative|adj.|質性的|Interviews provide *qualitative* information.|訪談提供質性資訊。
incremental|adj.|逐步增加的|We saw *incremental* improvements each month.|我們每個月都看到逐步的改善。
behavioral|adj.|行為的|The interviewer asked *behavioral* questions.|面試官問了行為面試題。
tangible|adj.|有形的；具體的|The training produced *tangible* results.|培訓帶來了具體成果。
=explicit
=judicial
=downward
intrinsic|adj.|內在的；固有的|The ring has little *intrinsic* value.|這枚戒指本身沒什麼價值。
=crude
conditional|adj.|有條件的|We received *conditional* approval for the loan.|我們的貸款獲得有條件核准。
=inherent
=triple
=minimal`);
add('to187',900,'形容詞2',`
proprietary|adj.|專有的；專利的|The company uses *proprietary* software.|這家公司使用專有軟體。
deductible|adj.|可扣除的|Business travel is tax *deductible*.|商務差旅可以抵稅。
conceptual|adj.|概念的|The architect showed us a *conceptual* drawing.|建築師給我們看了概念圖。
null|adj.|無效的|The agreement was declared *null* and void.|這份協議被宣告無效。
attributable|adj.|可歸因於…的（接 to）|The delay was *attributable* to bad weather.|延誤可歸因於天氣不佳。
discretionary|adj.|可自由支配的|Families cut *discretionary* spending on travel.|家庭減少了旅遊等非必要開支。
=viable
speculative|adj.|投機的；推測的|He lost money on *speculative* investments.|他在投機性投資上賠了錢。
=unprecedented
cyclical|adj.|週期性的|Tourism is a *cyclical* business.|觀光業是週期性的行業。
=distinctive
lesser|adj.|較少的；較小的|The deal was signed for a *lesser* amount.|這筆交易以較低的金額簽訂。
slack|adj.|鬆弛的；蕭條的|Business is *slack* in February.|二月生意清淡。
=geographical
proportional|adj.|成比例的|Your bonus is *proportional* to your sales.|你的獎金與業績成比例。
static|adj.|靜止的；不變的|Prices have stayed *static* this year.|今年價格維持不變。
arbitrary|adj.|任意的|The deadline seems *arbitrary*.|這個截止日期似乎是隨便定的。
=immune
=obscure
=elaborate
=wary
marketable|adj.|有銷路的|He turned his hobby into a *marketable* skill.|他把興趣變成有市場的技能。
=premier
perpetual|adj.|永久的；不斷的|The town is known for its *perpetual* sunshine.|這個小鎮以長年陽光聞名。
=prone
restrictive|adj.|限制性的|The visa rules are very *restrictive*.|簽證規定限制很多。
hypothetical|adj.|假設的|Let me ask you a *hypothetical* question.|我問你一個假設性的問題。
tactical|adj.|戰術的；策略性的|Lowering the price was a *tactical* move.|降價是策略性的一步。
=disastrous
composite|adj.|合成的|The boat is made of *composite* materials.|這艘船用複合材料製成。
prudent|adj.|謹慎的|It is *prudent* to save some money each month.|每個月存點錢是明智的。
=rigid
optimum|adj.|最適宜的|Keep the wine at the *optimum* temperature.|讓葡萄酒保持在最適溫度。
unfavorable|adj.|不利的|The outdoor event was canceled due to *unfavorable* weather.|戶外活動因天候不佳取消。
supervisory|adj.|監督的；主管的|She was promoted to a *supervisory* role.|她升任主管職。
fraudulent|adj.|詐欺的|The bank stopped a *fraudulent* payment.|銀行攔下了一筆詐騙付款。
=cognitive
negotiable|adj.|可協商的|The salary is *negotiable*.|薪水可以協商。
void|adj.|無效的|The ticket is *void* after today.|這張票過了今天就無效。
inconsistent|adj.|不一致的|The service here is *inconsistent*.|這裡的服務時好時壞。
=risky
=gross
=ultimate
=adverse
=legitimate
=corrupt
=straightforward`);
add('to188',900,'形容詞3',`
unchanged|adj.|未改變的|The price has remained *unchanged* for years.|價格多年來都沒變。
predictable|adj.|可預測的|Sales follow a *predictable* pattern.|銷售有可預測的規律。
inadequate|adj.|不足的|The parking space is *inadequate* for this event.|停車位不夠這場活動使用。
governmental|adj.|政府的|Several *governmental* agencies joined the project.|幾個政府機關加入了這項計畫。
=decent
unpopular|adj.|不受歡迎的|The new policy is *unpopular* with staff.|新政策不受員工歡迎。
geographic|adj.|地理的|Sales are divided by *geographic* region.|銷售按地理區域劃分。
=petty
=transparent
=subtle
=competent
=gloomy
unwilling|adj.|不願意的|The seller was *unwilling* to lower the price.|賣家不願意降價。
ineffective|adj.|無效的|The old advertising plan was *ineffective*.|舊的廣告計畫沒有效果。
=compulsory
=deliberate
=marginal
=monetary
=subordinate
=exempt
=robust
=respective
=feasible
=operative
=implicit
=provincial
=skeptical
=accountable
=analytical
=subjective
=outright
=notable
=dual
=bilateral
=credible
=disposable
=synthetic
=pending
=selective
=imminent
=rigorous
=outgoing
=offshore
=hybrid
=lucrative
=forthcoming
=successive
=persistent`);
add('to189',900,'副詞與其他',`
=presumably
=alongside
=thereby
notably|adv.|尤其；顯著地|Several items, *notably* shoes, sold out.|有幾樣商品賣完了，尤其是鞋子。
solely|adv.|僅僅；唯一地|The fee is based *solely* on weight.|費用只依重量計算。
albeit|conj.|雖然；儘管|The work was finished, *albeit* two days late.|工作完成了，雖然晚了兩天。
inevitably|adv.|不可避免地|Mistakes will *inevitably* happen.|錯誤難免會發生。
whereby|adv.|藉以；憑此|They have a system *whereby* members share cars.|他們有一套讓會員共用車輛的制度。
wholly|adv.|完全地|The store is *wholly* owned by local farmers.|這家店完全由當地農民擁有。
explicitly|adv.|明確地|The contract *explicitly* states the deadline.|合約明確寫出截止日期。
materially|adv.|實質上；重大地|The new terms are not *materially* different.|新條款沒有實質差異。
purely|adv.|純粹地|We met *purely* by chance.|我們純粹是巧遇。
mutually|adv.|互相地|We agreed on a *mutually* convenient time.|我們約了雙方都方便的時間。
historically|adv.|歷史上；一直以來|Sales have *historically* been strong in December.|十二月的銷售一直以來都很好。
jointly|adv.|共同地|The two companies *jointly* developed the app.|兩家公司共同開發了這個應用程式。
arguably|adv.|可以說|It is *arguably* the best hotel in town.|這可以說是鎮上最好的飯店。
internally|adv.|內部地|The job was first advertised *internally*.|這個職缺先在公司內部公告。
seemingly|adv.|表面上；看似|She solved a *seemingly* impossible problem.|她解決了看似不可能的問題。
routinely|adv.|例行地|The kitchen is *routinely* inspected.|廚房會定期接受檢查。
cheaply|adv.|便宜地|You can eat *cheaply* at the night market.|在夜市可以吃得很便宜。
collectively|adv.|共同地；全體地|The staff *collectively* raised ten thousand dollars.|全體員工共同募得一萬元。
reportedly|adv.|據報導|The company is *reportedly* opening ten new stores.|據報導，這家公司要開十家新店。
duly|adv.|按時地；適當地|Your request has been *duly* noted.|您的要求我們已妥善記錄。
swiftly|adv.|迅速地|The staff *swiftly* solved the problem.|員工迅速解決了問題。
randomly|adv.|隨機地|The winners were *randomly* chosen.|得獎者是隨機選出的。
essentially|adv.|本質上|The two contracts are *essentially* the same.|這兩份合約本質上相同。
readily|adv.|容易地；樂意地|The parts are *readily* available online.|這些零件在網路上很容易買到。
broadly|adv.|大致上；廣泛地|The two groups *broadly* agree on the plan.|兩組人大致同意這項計畫。
privately|adv.|私下地|May I speak with you *privately*?|我可以私下和你談談嗎？
formerly|adv.|以前|The hotel was *formerly* a bank.|這家飯店以前是銀行。
sufficiently|adv.|充分地|The room is *sufficiently* large for fifty guests.|這個房間夠大，容得下五十位客人。
independently|adv.|獨立地|She can work *independently*.|她能獨立工作。
deliberately|adv.|故意地；從容地|The sign was *deliberately* made large.|這個招牌是刻意做大的。
remarkably|adv.|非常；引人注目地|The repair was *remarkably* quick.|修理的速度非常快。
financially|adv.|財務上|She is *financially* independent.|她在經濟上獨立。
technically|adv.|技術上；嚴格來說|The plan is *technically* possible.|這個計畫在技術上可行。
openly|adv.|公開地；坦率地|They *openly* discussed the problem.|他們坦率討論這個問題。
appropriately|adv.|適當地|Please dress *appropriately* for the interview.|面試請穿著得體。
=undoubtedly
adequately|adv.|足夠地；適當地|Make sure the room is *adequately* heated.|請確定房間暖氣充足。
rightly|adv.|正確地；理所當然地|She was *rightly* proud of her work.|她理所當然為自己的作品感到驕傲。
globally|adv.|全球地|The brand is known *globally*.|這個品牌全球知名。
genuinely|adv.|真誠地；真正地|He was *genuinely* happy for her.|他真心為她高興。
=amid
=thereafter`);
to.units.sort((a,b)=>a.lv-b.lv);to.lvs=[[100,'啟蒙'],[200,'入門'],[300,'暖身'],[400,'起步'],[500,'基礎'],[600,'進階'],[700,'衝刺'],[800,'高手'],[900,'滿分']];to.name='多益 100–990'}
