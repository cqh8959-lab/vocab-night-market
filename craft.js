// 每樣商品的做法：答對一題，就多做一步
// 材料：代號|英文|中文|圖（40×44，寫法同 goods.js）
window.INGS=`
tomato|tomatoes|番茄|o 14 28 11 R;o 28 30 10 R;s M14,18l-4,-3M14,18l4,-3M28,21l-4,-3M28,21l4,-3 G 2.5
sugar|sugar|糖|p M9,12H31L35,42H5z W;r 12 7 16 7 2 I;t 20 32 11 R 糖
stick|bamboo sticks|竹籤|s M10,4L16,42M20,3V42M30,4L24,42 n 3
flour|flour|麵粉|p M8,10H32L35,42H5z T;r 11 5 18 7 2 n;t 20 32 11 N 麵粉
egg|eggs|雞蛋|e 13 28 9 12 T;e 28 30 9 11 W
milk|milk|牛奶|p M10,14L20,4,30,14V42H10z W;r 10 22 20 10 0 B;t 20 30 8 W MILK
water|water|水|p M20,3Q35,22,33,30A13,13,0,0,1,7,30Q5,22,20,3z C;s M12,29Q13,36,20,37 W 2
butter|butter|奶油塊|p M4,24L12,16H37V34L30,40H4z Y;s M4,24H30L37,16M30,24V40 y 1.5
cheese|cheese|起司|p M3,26L32,10L37,22V38H3z Y;o 13 31 3 y;o 26 28 4 y;o 24 18 2 y
meat|meat|肉|e 19 26 16 13 R;e 17 25 9 7 I;o 30 34 4 W;o 34 37 4 W
chicken|chicken|雞肉|e 16 20 13 14 n;p M24,28L34,38 N;s M25,29L34,38 W 5;o 36 38 3 W;o 33 41 3 W
fish|fish|魚|p M4,24Q15,8,29,22L38,13V36L29,27Q15,40,4,24z B;o 12 22 2 K;s M18,17Q22,24,18,31 b 1.5
shrimp|shrimp|蝦子|s M8,12Q34,6,32,24T14,36 O 9;s M14,36l-8,3M14,36l-3,7 O 3;o 10 11 1.5 K
squid|squid|花枝|p M20,2L30,16V26H10V16z I;s M12,27V41M17,27V43M23,27V43M28,27V41 I 3;o 16 21 1.5 K;o 24 21 1.5 K
octopus|octopus|章魚|o 20 16 12 R;s M10,24Q4,32,8,40M16,27V41M24,27V41M30,24Q36,32,32,40 R 4;o 16 15 1.5 K;o 24 15 1.5 K
oyster|oysters|牡蠣|p M4,28Q8,8,22,8T37,26Q30,40,18,38T4,28z S;e 21 25 10 7 W;o 24 25 2.5 w
rice|rice|米|p M7,14H33L35,42H5z W;r 9 9 22 6 2 G;t 20 33 13 g 米
noodles|noodles|麵條|s M6,12Q20,22,34,12M6,18Q20,28,34,18M6,24Q20,34,34,24M6,30Q20,40,34,30 Y 3.5;r 16 9 8 32 1 R
tofu|tofu|豆腐|p M4,18L14,10H37V32L28,40H4z W;s M4,18H28L37,10M28,18V40 w 1.5
vegetable|vegetables|蔬菜|p M20,42Q4,34,6,16Q14,2,20,8Q28,2,34,16Q36,34,20,42z G;s M20,40V14M20,28L11,20M20,28L29,20 W 2
onion|green onions|青蔥|s M14,42V18M20,42V16M26,42V18 W 4;s M14,22L8,3M20,20V2M26,22L33,3 G 4
garlic|garlic|大蒜|p M20,5Q22,16,32,22Q37,40,20,41Q3,40,8,22Q18,16,20,5z W;s M20,18V39M14,22Q10,32,15,39M26,22Q30,32,25,39 I 1.2
mushroom|mushrooms|香菇|p M4,22Q6,5,20,5T36,22z N;r 14 21 12 18 4 T;o 14 14 2 T;o 25 13 2 T
potato|potatoes|馬鈴薯|e 15 26 12 14 n;e 29 32 9 9 n;o 12 20 1 N;o 18 29 1 N;o 30 31 1 N
yam|sweet potatoes|地瓜|p M3,32Q8,10,28,10Q42,12,34,24Q22,42,3,32z P;s M12,26l5,-2M22,20l5,-2 I 1.5
corn|corn|玉米|e 20 19 9 17 Y;s M15,8V30M20,4V34M25,8V30M12,14H28M12,21H28 y 1.2;p M9,20Q8,42,20,43Q32,42,31,20Q26,32,20,36Q14,32,9,20z G
bean|red beans|紅豆|e 12 30 7 5 r;e 26 32 7 5 r;e 19 22 7 5 r;e 30 22 6 5 r;e 11 20 5 4 r
soybean|soybeans|黃豆|o 12 32 6 Y;o 26 33 6 Y;o 19 23 6 Y;o 31 23 5 Y;o 9 21 5 Y
peanut|peanuts|花生|p M8,8Q18,4,19,14Q20,20,28,24Q38,32,28,40Q18,44,14,32Q13,26,8,22Q0,14,8,8z n;s M10,13l5,3M22,31l5,3 N 1.5
sesame|sesame seeds|芝麻|r 9 14 22 28 4 C;r 9 8 22 7 2 K;e 15 24 1.5 2.5 T;e 22 21 1.5 2.5 T;e 26 28 1.5 2.5 T;e 18 32 1.5 2.5 T;e 24 36 1.5 2.5 T
lemon|lemons|檸檬|p M3,24Q8,10,21,12Q34,12,37,24Q32,38,20,37Q8,38,3,24z Y;s M12,20q3,-3,7,-3 W 2
mango|mangoes|芒果|p M10,38Q0,18,20,8Q38,4,35,22Q32,42,10,38z O;s M14,28Q14,18,22,14 Y 3;p M24,8Q30,1,37,3Q34,10,24,8z G
strawberry|strawberries|草莓|p M20,42Q3,28,8,15Q20,9,32,15Q37,28,20,42z R;p M8,15L14,6,20,12,26,6,32,15,20,19z G;o 15 25 1 Y;o 25 25 1 Y;o 20 32 1 Y
apple|apples|蘋果|p M20,14Q36,7,36,24T24,42Q20,40,16,42T4,24T20,14z R;s M20,14Q19,7,23,3 N 3;p M23,9Q29,3,35,6Q30,13,23,9z G
banana|bananas|香蕉|s M6,12Q8,36,34,35 Y 8;s M6,12L5,7 N 3
pineapple|pineapples|鳳梨|e 20 29 11 14 y;s M12,22L28,36M28,22L12,36M10,29H30 N 1.2;p M20,16L10,5,17,8,20,1,23,8,30,5z G
papaya|papayas|木瓜|p M20,3Q36,20,33,32Q28,44,20,43Q12,44,7,32Q4,20,20,3z O;e 20 29 6 9 T;o 18 26 1.5 K;o 22 29 1.5 K;o 19 33 1.5 K
orange|oranges|柳橙|o 20 25 16 O;p M20,10Q25,2,33,5Q30,12,20,10z G;s M11,22q2,-5,7,-6 T 2
grape|grapes|葡萄|o 12 17 6 P;o 22 16 6 P;o 30 20 5 P;o 16 26 6 P;o 26 27 6 P;o 21 35 6 P;s M20,11V3 N 2.5
fruit|fresh fruit|新鮮水果|o 12 28 9 R;o 28 29 9 O;p M10,14Q22,18,34,8Q32,22,18,21z Y;s M12,19V14 N 2
chocolate|chocolate|巧克力|r 6 6 28 34 2 N;s M20,6V40M6,17H34M6,29H34 n 2;p M6,24H34V40H6z R
cream|cream|鮮奶油|p M6,40H34Q36,30,29,29Q32,20,25,19Q26,10,18,4Q18,13,14,19Q8,20,11,29Q4,31,6,40z W
honey|honey|蜂蜜|r 7 12 26 30 6 O;r 10 6 20 7 2 N;r 11 22 18 11 1 T;o 20 27 3 y
salt|salt|鹽|r 10 14 20 28 3 C;p M10,14Q12,4,20,4T30,14z S;o 16 9 1 K;o 20 8 1 K;o 24 9 1 K;t 20 33 11 b 鹽
pepper|pepper|胡椒|r 10 14 20 28 3 k;p M10,14Q12,4,20,4T30,14z S;o 16 9 1 K;o 20 8 1 K;o 24 9 1 K;t 20 33 9 W 胡椒
chili|chili peppers|辣椒|p M10,10Q26,10,28,26Q30,36,38,40Q18,44,14,28Q12,18,10,10z R;s M11,11Q9,5,14,3 G 3
oil|oil|油|r 10 16 20 26 5 Y;r 16 4 8 13 2 T;r 10 25 20 10 0 W;t 20 33 8 g 油
sauce|sauce|醬料|r 11 14 18 28 4 r;p M16,14L18,3H22L24,14z R;r 11 24 18 10 0 W;t 20 32 8 r 醬
spice|spices|香料|e 20 34 16 7 n;p M8,32Q12,16,20,14T32,32z O;s M16,24l3,2M23,21l3,3M20,28l3,1 r 2
tea|tea leaves|茶葉|r 8 12 24 30 3 g;r 10 6 20 7 2 G;p M12,32Q14,18,28,20Q27,34,12,32z G;s M13,32L24,23 W 1.2
coffeebean|coffee beans|咖啡豆|e 13 28 8 11 N;s M13,18Q9,28,13,38 T 1.5;e 28 22 8 11 N;s M28,12Q24,22,28,32 T 1.5
cocoa|cocoa powder|可可粉|r 8 10 24 32 3 N;r 8 5 24 7 2 y;t 20 31 9 T 可可
ice|ice|冰塊|p M5,16L14,9H27V29L18,36H5z C;s M5,16H18L27,9M18,16V36 W 1.5;p M20,26L26,21H37V36L31,42H20z C
tapioca|tapioca pearls|珍珠粉圓|o 11 31 5 K;o 22 33 5 K;o 32 30 5 K;o 16 22 5 K;o 27 21 5 K;o 10 29 1 W;o 21 31 1 W;o 26 19 1 W
syrup|syrup|糖漿|p M4,18H36Q36,40,20,40T4,18z S;e 20 19 16 5 O;s M20,21Q28,28,24,34 Y 2.5
dough|dough|麵團|p M4,36Q2,16,20,14T36,36Q20,42,4,36z T;s M12,26q6,-5,13,-2 n 1.5
batter|batter|麵糊|@bowl B;e 20 24 17 4 T
bread|bread|麵包|p M5,40V20Q1,8,13,8H28Q39,8,35,20V40z n;p M9,37V20Q6,12,14,12H26Q34,12,31,20V37z T
jelly|jelly|果凍|p M8,40L11,14H29L32,40z K;s M14,18L12,34 W 1.5
nori|seaweed|海苔|r 7 7 26 34 1 g;s M12,10V38M20,10V38M28,10V38 G 1.2
wood|wood|木頭|r 3 24 34 9 2 n;r 3 34 34 9 2 N;r 6 14 28 9 2 n;s M8,28H26M10,38H30M10,18H26 N 1.2
bamboo|bamboo|竹子|s M12,43V4M22,43V2M32,43V6 G 5;s M9,16H15M9,30H15M19,13H25M19,28H25M29,18H35M29,32H35 g 2
metal|metal|金屬|p M4,30L10,20H36L30,30zM4,30H30V40H4zM30,30L36,20V31L30,40z S;s M8,35H24 W 2
gold|gold|黃金|p M8,40L12,28H28L32,40z Y;p M2,28L6,17H19L22,28zM20,28L23,17H34L38,28z Y;s M8,20H16M25,20H31 W 1.5
glass|glass|玻璃|r 7 5 26 36 1 C;s M12,20L24,8M12,30L29,13 W 2.5
plastic|plastic|塑膠|o 12 31 6 B;o 24 33 6 R;o 32 24 5 Y;o 18 21 6 G;o 29 13 5 P;o 10 16 5 O
rubber|rubber|橡膠|o 20 24 17 K;o 20 24 9 k;s M20,7v5M20,36v5M3,24h5M32,24h5 k 3
leather|leather|皮革|p M8,5Q12,10,20,7Q28,10,33,5L36,16Q30,24,35,39Q20,34,6,40Q10,24,4,16z N;s M10,14Q20,17,31,14 n 1.5
cloth|cloth|布料|r 4 10 32 13 5 I;p M10,18H36V42L31,38,26,42,21,38,16,42,10,38z I;s M10,26H36M10,33H36 W 1.5
thread|thread|線|r 9 5 22 6 1 n;r 9 36 22 6 1 n;r 12 11 16 25 0 R;s M12,16H28M12,21H28M12,26H28M12,31H28 r 1.5
wool|wool|毛線|o 19 25 15 P;s M7,20Q19,14,31,20M6,28Q19,20,33,28M12,37Q18,24,14,12M26,38Q24,24,25,12 I 1.5;s M31,35Q38,36,37,43 P 2
cotton|cotton|棉花|o 13 24 9 W;o 27 24 9 W;o 20 16 9 W;o 20 29 9 W;s M20,37V43 N 3
feather|feathers|羽毛|p M8,38Q4,16,34,4Q36,26,14,33z W;s M5,43L28,12 S 2
paper|paper|紙|p M7,4H26L34,12V42H7z W;p M26,4V12H34z S;s M12,20H28M12,27H28M12,34H22 S 1.5
cardboard|cardboard|厚紙板|p M4,14L30,6L36,32L10,40z n;s M8,18L31,11M10,26L33,19 N 1.2
ink|ink|墨水|p M8,20H32V40H8z b;r 14 12 12 8 1 K;r 12 26 16 9 1 W;o 20 30 3 b
paint|paint|顏料|r 6 14 28 27 2 S;e 20 14 14 5 R;s M12,17V28M18,18V24 R 4;s M6,14Q20,-6,34,14 k 1.5
glue|glue|膠水|r 10 18 20 24 4 W;p M14,18L18,4H22L26,18z O;r 10 26 20 9 0 G
nail|nails|釘子|s M10,8V38M20,5V40M30,8V38 S 3;s M6,8H14M16,5H24M26,8H34 k 3
screw|screws|螺絲|e 13 9 8 4 S;p M10,12H16V36L13,42,10,36z S;s M9,18l8,3M9,24l8,3M9,30l8,3 k 1.5;e 29 15 7 4 S;p M26,18H32V37L29,42,26,37z S;s M25,23l8,3M25,29l8,3 k 1.5
spring|springs|彈簧|s M10,40H30M10,34L30,39M10,28L30,33M10,22L30,27M10,16L30,21M10,10L30,15M10,6H30 S 2.5
wire|wires|電線|s M4,36Q8,6,20,20T36,8 R 3;s M4,42Q14,16,24,28T37,16 B 3;o 36 8 2.5 y;o 37 16 2.5 y
battery|batteries|電池|r 5 12 13 30 2 K;r 5 12 13 9 1 y;r 9 8 5 5 1 S;r 22 12 13 30 2 K;r 22 12 13 9 1 y;r 26 8 5 5 1 S
screen|a screen|螢幕|r 3 7 34 26 3 K;r 6 10 28 20 1 C;s M10,26L18,16 W 2;r 16 33 8 6 0 k;r 11 38 18 4 1 k
bulb|a bulb|燈泡|p M12,28Q2,18,8,8Q20,-3,32,8Q38,18,28,28z Y;r 14 28 12 11 2 S;s M14,32H26M14,36H26 k 1.2
motor|a motor|馬達|r 6 12 23 24 4 B;r 29 21 9 6 1 S;s M11,14V34M17,14V34M23,14V34 b 2;r 9 36 17 5 1 k
wheel|wheels|輪子|o 12 28 11 K;o 12 28 5 S;o 30 30 9 K;o 30 30 4 S
lens|lenses|鏡片|o 14 22 12 C;o 29 28 10 C;s M8,18Q10,13,15,13M23,26q1,-4,5,-5 W 2
clay|clay|陶土|p M3,40Q2,26,12,24Q10,12,22,11T31,24Q39,28,37,40z n;s M13,26q6,-3,11,0 N 1.5
stone|stone|石頭|p M3,38L8,18L20,9L33,15L38,38z S;p M20,9L24,24L38,38L33,15z k;s M8,18L24,24 W 1
crystal|crystals|水晶|p M14,42L8,20L15,4L22,20L20,42z C;p M22,42L25,18L31,11L35,22L31,42z P;s M15,6V40M30,14L28,40 W 1.2
gem|gems|寶石|p M11,12H29L37,22L20,40L3,22z R;s M3,22H37M11,12L15,22L20,40L25,22L29,12 W 1.2
rope|rope|繩子|o 20 24 16 n;o 20 24 9 T;s M7,16l6,5M20,8v7M33,16l-6,5M36,28l-7,-1M4,28l7,-1M20,40v-7 N 1.5
string|strings|弦線|s M8,4V42M16,4V42M24,4V42M32,4V42 y 1.5;r 4 3 32 4 1 N;r 4 39 32 4 1 N
button|buttons|鈕扣|o 13 18 9 B;o 27 30 10 Y;o 11 16 1.3 K;o 15 16 1.3 K;o 11 20 1.3 K;o 15 20 1.3 K;o 25 28 1.3 K;o 29 28 1.3 K;o 25 32 1.3 K;o 29 32 1.3 K
zipper|a zipper|拉鍊|r 12 3 16 40 1 b;s M20,4V42 Y 5 1;r 15 16 10 8 2 S;r 18 24 4 8 1 S
ribbon|ribbon|緞帶|p M20,18Q4,4,4,18T20,20zM20,18Q36,4,36,18T20,20z R;p M18,20L8,42L15,38L20,24L25,38L32,42L22,20z R;o 20 19 4 r
wax|wax|蠟|p M5,18L14,11H36V31L27,40H5z T;s M5,18H27L36,11M27,18V40 y 1.5
graphite|graphite|石墨筆芯|s M10,40L16,4M20,41V3M30,40L25,4 K 3
flower|flowers|花|s M13,43V22M27,43V26 G 3;o 13 13 9 I;o 13 13 3.5 Y;o 27 21 8 R;o 27 21 3 Y
plant|a seedling|樹苗|s M20,42V20 G 3;p M20,24Q6,24,6,11Q20,11,20,24zM20,20Q22,6,35,7Q35,21,20,20z G
soil|soil|泥土|p M2,40Q6,24,20,22T38,40z N;o 12 34 1.5 n;o 21 29 1.5 n;o 28 35 1.5 n
foam|foam|泡棉|p M4,16L13,8H37V31L28,40H4z Y;o 10 23 1.5 y;o 18 31 1.5 y;o 23 22 1.5 y;o 11 34 1.5 y
bottle|bottles|瓶子|p M8,42V20Q8,16,11,13V4H18V13Q21,16,21,20V42zM24,42V24Q24,20,26,18V11H32V18Q35,20,35,24V42z C;s M11,22V36M27,27V37 W 1.5
label|labels|標籤|p M4,14H26L37,24L26,34H4z Y;o 28 24 2.5 K;s M9,21H21M9,27H18 N 1.5
soap|soap|肥皂|r 4 18 32 20 7 I;r 10 23 20 10 4 W;o 10 11 4 C;o 20 7 3 C;o 29 11 4 C
perfumeoil|flower oil|花香精油|p M12,42Q4,34,14,22V10H26V22Q36,34,28,42z P;r 14 4 12 7 1 y;o 20 32 4 I
chip|a chip|晶片|s M12,4V42M20,4V42M28,4V42M2,15H38M2,23H38M2,31H38 y 2;r 8 10 24 26 2 g;r 14 16 12 14 1 K
code|code|程式碼|r 3 6 34 32 3 K;s M13,16L7,22L13,28M27,16L33,22L27,28M22,14L18,30 G 2.5
picture|a picture|圖案|r 4 7 32 30 2 W;r 7 10 26 24 1 C;p M7,34L16,20L23,28L27,23L33,34z G;o 27 16 3.5 Y
magic|magic powder|魔法粉|p M13,42Q2,30,15,18V8H25V18Q38,30,27,42z P;r 14 3 12 6 1 N;p M20,24L22,30L28,31L23,34L24,40L20,36L16,40L17,34L12,31L18,30z Y
flame|a flame|火焰|p M20,2Q38,22,33,32Q28,44,20,43Q10,44,7,32Q6,22,14,16Q15,22,18,22Q22,14,20,2z O;p M20,20Q30,32,26,38Q20,43,14,38Q11,32,20,20z Y
star|stars|星星|p M20,3L25,16L38,17L28,26L31,40L20,32L9,40L12,26L2,17L15,16z Y
scale|dragon scales|龍鱗|p M11,8Q22,10,20,24Q11,30,3,24Q1,12,11,8zM29,8Q40,12,37,24Q29,30,21,24Q20,10,29,8zM20,22Q31,26,29,38Q20,44,11,38Q9,26,20,22z G
bone|bones|大骨|s M12,30L28,14 T 6;o 9 29 4.5 T;o 13 34 4.5 T;o 27 10 4.5 T;o 31 15 4.5 T
helium|helium|氦氣|r 10 12 20 31 7 B;r 16 5 8 8 1 k;s M12,6H28 k 3;t 20 32 10 W He
powder|gunpowder|火藥|p M7,14H33L35,42H5z K;r 11 8 18 7 2 R;p M20,20L27,34H13z O
gluten|curry blocks|咖哩塊|p M4,18L14,10H37V30L28,39H4z y;s M4,18H28L37,10M28,18V39M12,18V39M20,18V39 N 1.5
air|air|空氣|s M4,14H26q8,0,8,-6T26,3M4,23H34M4,32H22q7,0,7,6T21,42 C 3
magnet|a magnet|磁鐵|s M9,8V24Q9,38,20,38T31,24V8 R 9;s M9,5V11M31,5V11 S 9
`;
// 動作：代號|英文|中文|底圖|材料位置 x,y,大小,動畫（可多個，用分號隔開）|前景|工具|工具動畫。畫在 150×90 的格子裡
window.ACTS=`
buy|Buy {}|買{}||55,8,1,drop|p M45,46H105L98,84H52z n;s M48,56H102M50,66H100M62,46V84M75,46V84M88,46V84 N 1.5;s M52,46Q75,14,98,46 N 3|
wash|Wash the {}|洗{}|r 66 0 6 16 1 k;r 66 0 24 6 2 k|56,30,.95,wig|p M35,56H115L106,84H44z C;s M42,62H108 W 2|s M69,18V54M75,22V52M63,24V50 C 2.5;o 48 52 4 W;o 102 50 5 W;o 95 56 3 W|fallw
trim|Trim the {}|把{}的蒂頭去掉|r 30 74 90 8 3 n|54,28,1|s M96,14L74,32M96,34L74,20 S 4;o 101 12 5 R;o 101 36 5 R|snipa
cut|Cut the {}|切{}|r 25 72 100 10 4 n|44,30,1|r 82 18 9 20 2 N;p M82,38H91V72Q82,68,82,60z S|chop
peel|Peel the {}|把{}去皮|r 25 74 100 8 3 n|54,28,1|s M98,14L82,34 N 6;s M78,30L88,40 S 4;s M80,40Q74,56,82,66 T 3|slide
skewer|Skewer the {}|把{}串起來||28,24,.85;58,24,.85;88,24,.85|s M4,46H132 n 4;p M132,42L144,46L132,50z n|slide
mix|Mix the {}|攪拌{}||54,20,.9|p M30,46H120Q118,82,75,84T30,46z B;s M40,54Q44,74,66,78 C 2|s M92,6L78,48 k 4;s M78,44Q64,50,72,64Q84,62,78,44M78,44Q92,52,72,64 S 2.5|stir
knead|Knead the {}|揉{}|r 20 74 110 8 3 n|50,26,1.15,sq|r 40 34 70 15 7 N;r 26 38 14 7 3 n;r 110 38 14 7 3 n|slide
shape|Shape the {}|把{}捏成形|r 20 76 110 7 3 n|53,28,1.05,sq|p M20,64Q22,34,40,36T48,60Q40,74,20,72zM130,64Q128,34,110,36T102,60Q110,74,130,72z T|press
boil|Boil the {}|煮{}|p M58,88Q60,78,68,84Q74,72,82,84Q90,78,92,88z O|55,18,.95,wig|r 34 42 82 38 5 S;r 24 48 10 7 2 k;r 116 48 10 7 2 k;s M40,50V70 W 3|s M55,20q-6,-8,0,-16M75,14q-6,-7,0,-13M96,20q-6,-8,0,-16 W 3|steama
melt|Melt the {}|融化{}|p M55,88Q57,76,66,83Q75,68,84,83Q93,76,95,88z O|56,22,.9,sq|p M32,46H112L106,74H40z k;r 112 48 34 7 3 N;e 72 47 38 6 O|o 54 42 5 Y;o 72 38 4 Y;o 90 43 5 Y|bub
fry|Fry the {}|煎{}|p M50,88Q52,78,62,84Q70,72,78,84Q88,78,90,88z O|52,16,1.05,toss|p M26,54H114L106,72H34z K;r 112 56 34 7 3 N|s M45,44l-6,-8M70,40v-10M95,44l6,-8 Y 2.5|steama
deepfry|Deep-fry the {}|炸{}|p M55,88Q57,78,66,84Q75,72,84,84Q93,78,95,88z O|55,14,1,wig|r 32 42 86 40 6 K;e 75 43 43 7 Y|o 46 40 4 T;o 60 36 3 T;o 92 37 4 T;o 104 41 3 T|bub
bake|Bake the {}|烤{}|r 24 4 102 80 6 R;r 34 24 82 50 4 K;r 38 28 74 42 2 O|56,27,.95|s M40,14H60 W 3;o 82 14 4 W;o 98 14 4 W|s M42,66H108 Y 3|glow
grill|Grill the {}|炭烤{}|r 24 56 102 14 3 K;o 45 62 4 R;o 64 63 4 O;o 84 62 4 R;o 104 63 4 O|52,10,1.1,toss|s M22,55H128M34,50V58M52,50V58M70,50V58M88,50V58M106,50V58 k 2.5;s M36,70L28,88M114,70L122,88 k 3|s M44,28q-6,-8,0,-16M106,28q-6,-8,0,-16 W 3|steama
steam|Steam the {}|蒸{}|r 34 64 82 20 3 S|56,20,.95|r 30 44 90 22 4 n;s M30,52H120M30,59H120 N 1.5|s M46,34q-7,-9,0,-18M104,34q-7,-9,0,-18M75,16q-6,-7,0,-13 W 3.5|steama
pour|Pour on the {}|淋上{}|p M30,80H120L112,86H38z S|56,38,1|p M96,2H130V26H104L94,14z T|s M97,18Q82,24,80,46 O 6|fallw
sprinkle|Sprinkle the {}|撒上{}|e 75 80 44 6 S|56,36,1|r 84 2 22 26 4 S|o 80 34 2 Y;o 88 38 2 W;o 72 40 2 Y;o 94 44 2 W;o 82 46 2 Y|fallw
fill|Put in the {}|包入{}|p M22,66Q75,100,128,66L118,56Q75,74,32,56z T|56,16,.95,drop|p M22,66Q75,92,128,66L122,80Q75,98,28,80z T||
roll|Roll up the {}|捲起{}|r 20 76 110 6 2 n|54,26,1.05,spin|s M108,46Q116,66,96,72 W 3;p M92,66L98,78L88,76z W||
add|Add the {}|加入{}||56,6,.95,drop|p M30,48H120Q118,82,75,84T30,48z W;s M40,56Q44,74,66,78 S 2||
freeze|Freeze the {}|冷凍{}|r 28 4 94 80 5 C;r 36 12 78 64 3 b|56,24,1|s M44,20V34M37,27H51M39,22L49,32M49,22L39,32M104,52V66M97,59H111M99,54L109,64M109,54L99,64 W 2|s M36,70H114 W 5|glow
grind|Grind the {}|磨{}||60,2,.8,wig|p M46,32H104L92,50H58z N;r 58 50 34 32 3 n;o 75 64 4 Y|s M104,40H124V26 k 3;o 124 24 5 R|crank
squeeze|Squeeze the {}|榨{}||56,10,.95,sq|p M36,56H114L104,84H46z C;e 75 57 39 6 O|s M66,48v8M75,50v10M84,48v8 O 3|fallw
brew|Brew the {}|沖泡{}|r 88 56 34 26 4 W;s M122,62Q134,68,122,76 W 4|22,40,.85|p M52,10H88V38H56z S;s M56,14Q42,24,56,34 k 3;p M88,14L102,22L98,28L88,24z S|s M101,26Q106,38,104,56 N 4|fallw
saw|Saw the {}|鋸{}|r 20 74 110 8 2 N|46,30,1.1|p M50,20L128,30V44L50,30z S;s M52,31L126,45 k 2;r 118 22 22 24 5 O|slide
sand|Smooth the {}|把{}磨平滑|r 20 74 110 8 2 N|53,30,1.05|r 42 24 40 14 3 R;r 42 36 40 4 0 y;o 100 46 2 n;o 108 54 2 n;o 34 50 2 n|slide
nail|Nail the {}|把{}釘牢|r 20 74 110 8 2 N|50,32,1|s M112,8L84,30 N 6;p M72,20L88,38L80,44L64,28z k|chop
hammer|Hammer the {}|敲打{}|p M40,70H110V76L96,80V88H54V80L40,76z k|54,28,1,sq|s M118,6L90,26 N 6;p M76,14L94,34L84,42L66,24z S|chop
screw|Screw in the {}|鎖上{}|r 20 74 110 8 2 S|46,30,1|r 86 0 12 24 4 R;s M92,24V54 S 4|turn
glue|Glue the {}|把{}黏好|r 20 76 110 7 2 n|48,32,1|p M94,4H112V28L104,40L96,28z W;r 94 10 18 8 0 O;o 100 48 3 W|chop
paint|Paint the {}|替{}上色|r 20 76 110 7 2 n|50,30,1.05|s M124,6L96,38 N 6;p M100,32L104,40Q92,52,82,50Q86,38,96,30z R;s M52,60Q66,54,80,58 R 4|slide
draw|Draw the {}|畫上{}|r 24 70 102 14 2 W|50,24,1|s M118,6L88,50 Y 7;p M92,44L84,58L84,46z K;s M50,72Q66,66,84,72 B 2.5|slide
sew|Sew the {}|縫{}|r 20 74 110 8 3 I|48,28,1|s M100,4V62 S 3;s M100,8Q120,20,106,40T122,66 R 2;s M34,72h8M48,72h8M62,72h8M76,72h8M90,72h8 R 2.5|chop
snip|Cut out the {}|剪{}|r 20 74 110 8 3 T|46,28,1.05|s M116,18L84,48M116,46L84,30 S 4.5;o 122 14 6 B;o 122 50 6 B|snipa
fold|Fold the {}|摺{}|r 20 76 110 7 2 n|52,28,1.1,sq|p M96,24L118,62L92,66z W;s M100,24Q116,34,114,52 k 2|press
print|Print the {}|印{}|r 28 26 94 40 5 k;r 38 8 74 20 2 W|57,46,.9,out|r 34 44 82 7 2 K;o 108 36 3 G||
weld|Weld the {}|焊接{}|r 20 74 110 8 2 k|48,30,1|s M122,8L92,42 k 6|p M88,36L92,44L101,42L95,50L100,58L90,54L82,60L84,50L76,44L86,44z Y|glow
carve|Carve the {}|雕刻{}|r 20 74 110 8 2 N|50,28,1.1|s M122,8L104,28 N 7;s M104,28L90,44 S 4;o 84 58 2 n;o 92 64 2 n;o 100 60 2 n|chop
stuff|Stuff in the {}|塞進{}|r 20 78 110 5 2 n|55,0,.9,drop|p M38,40H112Q122,76,106,82H44Q28,76,38,40z I;s M46,48V70M104,48V70 W 2 1||
polish|Polish the {}|把{}擦亮|r 20 76 110 7 2 n|53,30,1.05|p M82,26L108,20L114,38L92,46z B|p M46,20L49,28L57,30L49,33L46,41L43,33L35,30L43,28z Y;p M112,52L114,57L119,59L114,61L112,66L110,61L105,59L110,57z Y|glow
mold|Pour the {} into a mold|把{}倒進模具|p M28,54H122V82H28z k;p M44,54H106L98,72H52z O|14,4,.75|p M88,2H122V22H96L86,12z k|s M89,16Q78,22,76,54 O 6|fallw
test|Test the {}|測試{}|r 20 76 110 7 2 S|54,28,1.05,wig|r 100 8 34 24 3 K;s M104,20H111L115,12L120,28L124,20H130 G 2.5||
connect|Connect the {}|接上{}|r 20 76 110 7 2 k|26,30,.95|p M106,36H122V52H106z k;s M122,44H140 K 4;s M106,40H96M106,48H96 S 3|p M84,18L74,38H82L76,54L94,32H85L92,18z Y|glow
dry|Dry the {}|晾乾{}|s M6,14Q75,24,144,14 N 2.5|54,20,1.05,wig|r 62 12 5 14 1 n;r 84 12 5 14 1 n|s M12,40q8,-6,16,0t16,0M108,56q8,-6,16,0t16,0 C 2.5|slide
tie|Tie the {}|綁上{}|r 20 76 110 7 2 n|53,28,1.05|s M30,62Q75,46,120,62 R 3;p M75,54Q58,40,60,56T75,56zM75,54Q92,40,90,56T75,56z R||
attach|Put on the {}|裝上{}|r 20 76 110 7 2 n|53,14,1.05,drop|s M34,20V44M27,37L34,46L41,37M116,20V44M109,37L116,46L123,37 G 4||
blow|Blow the {}|吹{}|p M100,88Q102,74,112,82Q118,66,126,82Q136,76,138,88z O|74,26,1.1,sq|s M4,18L78,50 k 5;s M12,8q-6,4,-8,10 W 2||
write|Write the {}|寫{}|r 14 8 122 74 5 K;r 20 14 110 60 2 b|24,24,.8|s M66,28H112M66,38H100M66,48H118M66,58H92 G 3 1|s M98,54V64 W 4|glow
magic|Enchant the {}|對{}施魔法|e 75 78 48 8 P|54,28,1.05,wig|s M134,8L104,30 K 5|p M98,16L101,26L111,28L102,33L104,43L96,36L88,42L91,32L83,26L94,25z Y;o 42 26 3 I;o 34 48 2.5 C;o 112 56 3 I|glow
plant|Plant the {}|種下{}||53,18,1.05,drop|p M16,62Q75,50,134,62L126,86H24z N;o 46 72 2 n;o 90 70 2 n;o 110 76 2 n||
pack|Pack the {}|包裝{}||54,2,1,drop|p M34,46H116V84H34z n;p M34,46L22,34H62L75,46zM116,46L128,34H88L75,46z T;r 68 46 14 38 0 y||
inflate|Fill it with {}|灌入{}|r 18 26 26 58 9 B;r 26 16 10 12 2 k|78,22,1.2,sq|s M36,20Q62,12,72,56T92,66 k 3.5||
light|Light the {}|點燃{}|r 20 78 110 5 2 k|54,32,1|s M124,54L96,34 n 4;p M94,16Q106,28,100,36Q94,42,88,36Q84,28,94,16z O||glow
taste|Taste the {}|嚐嚐{}的味道|e 60 78 40 6 W|40,28,1.1,wig|e 118 18 9 12 S;s M116,28L104,74 S 5|s M24,34l-8,-4M22,46h-9M24,58l-8,4 Y 3|glow
`;
// 做法：商品英文:要買的材料:步驟。步驟是「動作 對象」，* 代表商品本身
window.RECIPES=`
octopus balls:flour,egg,octopus:mix batter;cut octopus;add octopus;fry *;pour sauce
candied fruit:sugar,tomato,stick:wash tomato;trim tomato;skewer tomato;melt sugar;pour syrup
fish ball soup:fish,onion,water:grind fish;shape fish;boil water;boil *;sprinkle onion
bubble tea:tea,milk,tapioca:boil tapioca;brew tea;add milk;add tapioca;add ice
oden:tofu,fish,stick:cut tofu;skewer tofu;boil water;boil *;pour sauce
grilled squid:squid,stick,sauce:wash squid;skewer squid;grill squid;pour sauce
cotton candy:sugar,stick:melt sugar;pour syrup;roll *
twisted doughnut:flour,sugar,oil:mix flour;knead dough;roll dough;deepfry *;sprinkle sugar
suitcase:leather,wheel,zipper:snip leather;sew leather;attach zipper;attach wheel;test *
salad:vegetable,tomato,lemon:wash vegetable;cut tomato;mix *;squeeze lemon
necktie:cloth,thread:draw picture;snip cloth;sew cloth;fold *
solar lamp:bulb,battery,wire:screw bulb;connect wire;attach battery;test *
hand puppet:wood,cloth,paint:carve wood;paint *;snip cloth;sew cloth;test *
heart cookies:flour,butter,egg:mix flour;add butter;knead dough;shape dough;bake *
club sandwich:bread,egg,vegetable:fry egg;wash vegetable;fill vegetable;cut *
dumbbell:metal,rubber:melt metal;mold metal;polish metal;attach rubber
energy drink:sugar,lemon,water:squeeze lemon;mix sugar;mold water;attach label;taste *
chili sauce:chili,garlic,salt:wash chili;trim chili;grind chili;add garlic;boil sauce
dream catcher:rope,feather,stick:roll rope;tie rope;tie feather;test *
piggy bank:clay,paint:knead clay;shape clay;bake clay;paint *
teapot:clay,paint:knead clay;shape clay;bake clay;paint *;test *
backpack:cloth,zipper,thread:snip cloth;sew cloth;attach zipper;test *
umbrella:cloth,metal,thread:snip cloth;sew cloth;attach metal;test *
headphones:plastic,foam,wire:mold plastic;attach foam;connect wire;test *
puzzle:cardboard,picture,glue:print picture;glue picture;snip cardboard;pack *
paint tubes:paint,oil,label:grind paint;mix oil;fill paint;attach label
building blocks:wood,paint:saw wood;sand wood;paint *;pack *
designer chair:wood,screw,cloth:draw picture;saw wood;sand wood;screw screw;attach cloth
drawing compass:metal,screw,graphite:carve metal;polish metal;screw screw;attach graphite;test *
poster:paper,ink,picture:draw picture;print picture;dry *;roll *
color swatches:paper,ink:mix ink;print *;snip paper;pack *
paper crane:paper:draw picture;snip paper;fold paper;fold *
framed painting:cloth,paint,wood:draw picture;paint picture;saw wood;nail wood;attach picture
set square:plastic,ink:melt plastic;mold plastic;sand plastic;print *
paint palette:wood,paint:saw wood;sand wood;polish wood;add paint
clay vase:clay,flower,paint:knead clay;shape clay;bake clay;paint *;add flower
tote bag:cloth,thread,ink:print picture;snip cloth;sew cloth;fold *
letter blocks:metal,ink:melt metal;mold metal;polish metal;add ink;test *
camera:lens,chip,plastic:polish lens;connect chip;mold plastic;attach lens;test *
desk lamp:metal,bulb,wire:weld metal;connect wire;screw bulb;test *
layer cake:flour,egg,cream:mix batter;bake *;sprinkle sugar;pour cream;add strawberry
coffee:coffeebean,water,milk:grind coffeebean;boil water;brew coffeebean;add milk
smartphone:screen,chip,battery:connect chip;attach battery;attach screen;test *
toolbox:metal,screw,paint:hammer metal;weld metal;screw screw;paint *
gingerbread house:flour,honey,cream:mix honey;knead dough;bake dough;glue dough;pour cream
lunch box:rice,egg,vegetable:boil rice;fry egg;cut vegetable;pack *
lava lamp:glass,wax,bulb:blow glass;melt wax;add wax;screw bulb;test *
toy robot:metal,gears,battery:snip metal;attach gears;screw screw;attach battery;test *
cookie jar:clay,paint,chocolate:knead clay;bake clay;paint *;bake dough;add chocolate
game controller:plastic,button,chip:mold plastic;connect chip;attach button;test *
magnifying glass:lens,metal,wood:polish lens;carve wood;attach lens;test *
bug jar:glass,rope,plant:blow glass;wash glass;add plant;tie rope
mini server:chip,wire,metal:weld metal;attach chip;connect wire;write code;test *
barrel:wood,metal,nail:saw wood;sand wood;hammer metal;nail wood
padlock:metal,spring,gears:melt metal;mold metal;attach spring;attach gears;test *
stapler:metal,spring,plastic:mold metal;attach spring;screw screw;test *
cardboard box:cardboard,glue,ink:snip cardboard;print label;fold cardboard;glue cardboard
birthday cake:flour,egg,cream:mix batter;bake *;pour cream;add strawberry;light candle
passport:paper,ink,picture:print picture;fold paper;sew paper;print label
instant photo:paper,ink,picture:draw picture;print picture;dry *;snip paper
telephone:plastic,wire,chip:mold plastic;connect wire;attach chip;test *
shopping bag:paper,rope,ink:print label;fold paper;glue paper;tie rope
megaphone:plastic,battery,wire:mold plastic;connect wire;attach battery;test *
running shoes:cloth,rubber,rope:snip cloth;sew cloth;glue rubber;tie rope;test *
name badge:plastic,paper,metal:write label;print label;attach label;attach metal
briefcase:leather,metal,thread:snip leather;sew leather;attach metal;polish *
microphone:metal,wire,foam:weld metal;connect wire;attach foam;test *
gears:metal,oil:melt metal;mold metal;sand metal;pour oil;test *
house keys:metal:carve metal;sand metal;polish *;tie *;test *
first-aid kit:plastic,cotton,cloth:mold plastic;roll cloth;add cotton;pack *
laptop:screen,chip,battery:connect chip;attach battery;attach screen;write code;test *
magazine:paper,ink,picture:write label;print picture;fold paper;pack *
desk calendar:paper,ink,wire:draw picture;print paper;snip paper;attach wire
fountain pen:metal,ink,gold:carve metal;polish metal;attach gold;add ink;test *
calculator:plastic,button,chip:mold plastic;connect chip;attach button;test *
balance scale:metal,rope,stone:hammer metal;polish metal;tie rope;test *
reading glasses:lens,plastic,screw:polish lens;mold plastic;attach lens;screw screw
perfume:flower,water,bottle:wash flower;boil flower;mix perfumeoil;fill perfumeoil;tie ribbon
paper clips:wire,metal:snip wire;fold wire;polish *;pack *
gift box:cardboard,ribbon,paper:fold cardboard;snip paper;glue paper;tie ribbon
printer:plastic,ink,motor:mold plastic;attach motor;add ink;test *
concert tickets:paper,ink:draw picture;print *;snip paper;pack *
box of chocolates:chocolate,milk,peanut:melt chocolate;add milk;mold chocolate;freeze chocolate;pack *
delivery truck:metal,wheel,motor:weld metal;attach motor;attach wheel;paint *;test *
service bell:metal,spring,wood:hammer metal;polish metal;attach spring;test *
wind turbine:metal,motor,wire:weld metal;attach motor;connect wire;test *
encyclopedia:paper,ink,leather:write label;print paper;sew paper;attach leather
rocket:metal,chip,paint:weld metal;connect chip;paint *;fill oil;light *
beach chair:wood,cloth,screw:saw wood;sand wood;screw screw;sew cloth;attach cloth
fortune cookies:flour,egg,paper:write label;mix batter;bake batter;stuff paper;fold *
apron:cloth,thread,rope:snip cloth;sew cloth;print picture;tie rope
sticky notes:paper,glue,ink:mix ink;print paper;glue paper;snip paper
street sign:metal,paint,screw:snip metal;paint metal;draw label;screw screw
wristwatch:gears,leather,glass:attach gears;attach glass;sew leather;test *
cupcake:flour,egg,cream:mix batter;add egg;bake *;pour cream
broom set:stick,plastic,rope:snip stick;tie stick;mold plastic;test *
wallet:leather,thread,button:snip leather;sew leather;attach button;polish *
toy train:wood,wheel,paint:saw wood;sand wood;attach wheel;paint *;test *
trophy:metal,gold,wood:mold metal;melt gold;pour gold;polish *;carve wood
typewriter:metal,button,ink:weld metal;attach button;add ink;test *
fruit basket:bamboo,fruit,ribbon:fold bamboo;wash fruit;add fruit;tie ribbon
sunglasses:lens,plastic,screw:polish lens;paint lens;mold plastic;attach lens
ladder:wood,screw,rubber:saw wood;sand wood;screw screw;attach rubber;test *
light bulb:glass,metal,wire:blow glass;connect wire;attach metal;test *
sofa:wood,foam,cloth:saw wood;nail wood;stuff foam;sew cloth;test *
magnet:metal,paint:melt metal;mold metal;paint *;test *
toaster:metal,wire,spring:hammer metal;connect wire;attach spring;test *
jar of honey:honey,glass,label:wash glass;melt honey;fill honey;attach label
beanie:wool,thread:roll wool;sew wool;tie wool;test *
soccer ball:leather,thread,rubber:snip leather;sew leather;stuff rubber;inflate air
thermometer:glass,ink,label:blow glass;add ink;print label;test *
radio:wood,wire,button:saw wood;connect wire;attach button;test *
scooter:metal,wheel,motor:weld metal;attach motor;attach wheel;paint *;test *
abacus:wood,stick,paint:saw wood;sand wood;skewer wood;paint *
rain boots:rubber,paint,cloth:melt rubber;mold rubber;stuff cloth;paint *;test *
teddy bear:cloth,cotton,button:snip cloth;sew cloth;stuff cotton;attach button;tie ribbon
boomerang:wood,paint:saw wood;sand wood;paint *;test *
frying pan:metal,wood,screw:hammer metal;sand metal;screw screw;test *
puzzle cube:plastic,spring,paint:mold plastic;attach spring;paint *;test *
flag:cloth,ink,stick:print picture;snip cloth;sew cloth;attach stick
nesting doll:wood,paint:carve wood;sand wood;paint *;polish *;pack *
milkshake:milk,ice,strawberry:wash strawberry;trim strawberry;grind ice;mix milk;pour cream
eraser:rubber,paint,paper:melt rubber;mold rubber;snip rubber;fold paper
candle:wax,rope,perfumeoil:melt wax;add perfumeoil;mold wax;attach rope;light *
ruler:wood,ink:saw wood;sand wood;print label;test *
postcard:paper,ink,picture:draw picture;print picture;dry paper;snip paper
theater mask:clay,paint,ribbon:shape clay;dry clay;paint *;attach ribbon
chef hat:cloth,thread:wash cloth;snip cloth;sew cloth;fold *
hand mirror:glass,metal,wood:polish glass;carve wood;attach glass;test *
bouquet:flower,paper,ribbon:wash flower;snip flower;fold paper;tie ribbon
cuckoo clock:wood,gears,paint:carve wood;attach gears;paint *;test *
whistle:metal,rope:mold metal;sand metal;polish *;tie rope;test *
slingshot:wood,rubber,rope:carve wood;sand wood;tie rubber;test *
skateboard:wood,wheel,screw:saw wood;paint *;attach wheel;screw screw;test *
chess piece:wood,paint:saw wood;carve wood;sand wood;polish *
gold bar:gold:wash gold;melt gold;mold gold;polish *;pack *
clipboard:wood,metal,screw:saw wood;sand wood;attach metal;screw screw
walkie-talkie:plastic,battery,chip:mold plastic;connect chip;attach battery;test *
feather pen:feather,ink:wash feather;dry feather;snip feather;add ink;test *
safety pin:wire,metal:snip wire;fold wire;attach metal;test *
envelope:paper,glue:snip paper;fold paper;glue paper;print label
guitar:wood,string,glue:saw wood;sand wood;glue wood;attach string;test *
folding fan:bamboo,paper,paint:cut bamboo;fold paper;paint picture;glue paper
bow tie:cloth,thread,button:snip cloth;fold cloth;sew cloth;attach button
cash register:metal,button,chip:weld metal;attach button;connect chip;test *
hammer:metal,wood:melt metal;mold metal;carve wood;attach metal;test *
greeting card:paper,ink,flower:draw flower;print paper;fold paper;glue flower
playing card:paper,ink:draw picture;print paper;snip paper;pack *
recycling bin:plastic,label:wash plastic;melt plastic;mold plastic;attach label
scissors:metal,plastic,screw:hammer metal;sand metal;mold plastic;screw screw;test *
hammock:rope,cloth:snip cloth;sew cloth;tie rope;test *
cheese board:cheese,bread,grape:saw wood;cut cheese;cut bread;wash grape
shopping cart:metal,wheel,plastic:weld metal;attach plastic;attach wheel;test *
thermos:metal,glass,plastic:mold metal;stuff glass;attach plastic;test *
projector:lens,bulb,chip:polish lens;screw bulb;connect chip;test *
rosette:ribbon,paper,thread:fold ribbon;sew ribbon;print label;glue paper
safe:metal,gears,gold:weld metal;attach gears;test *;stuff gold
gavel:wood:saw wood;carve wood;sand wood;polish *;test *
keyboard:plastic,button,chip:mold plastic;connect chip;print label;attach button;test *
bricks:clay,soil,water:mix clay;mold clay;dry clay;bake clay
pill bottle:plastic,label:mold plastic;test plastic;pack bottle;attach label
model ship:wood,cloth,glue:carve wood;glue wood;snip cloth;attach cloth;paint *
film reel:metal,plastic,picture:snip metal;polish metal;print picture;roll picture
donation box:wood,label,nail:saw wood;nail wood;paint *;attach label
screwdriver:metal,plastic:hammer metal;sand metal;mold plastic;attach metal;test *
dartboard:wood,paint,wire:saw wood;paint *;attach wire;test *
diamond ring:gold,gem:melt gold;mold gold;carve gem;attach gem;polish *
top hat:cloth,ribbon,cardboard:snip cardboard;sew cloth;glue cloth;tie ribbon
metronome:wood,spring,gears:saw wood;attach spring;attach gears;test *
bell:metal,wood:melt metal;mold metal;polish metal;attach wood;test *
prism:glass:melt glass;mold glass;cut glass;polish *;test *
maze board:wood,paint,nail:draw picture;saw wood;nail wood;paint *;test *
rubber stamp:rubber,wood,ink:draw picture;carve rubber;glue rubber;add ink;test *
sparkling cider:apple,water,bottle:wash apple;squeeze apple;mix sugar;pack bottle;attach label
steamed bun:flour,meat,onion:knead dough;cut onion;mix meat;fill meat;steam *
rice ball:rice,nori,fish:wash rice;boil rice;fill fish;shape *;fold nori
grilled corn:corn,sauce,stick:peel corn;wash corn;skewer corn;grill corn;pour sauce
scallion pancake:flour,onion,oil:knead dough;cut onion;sprinkle onion;roll dough;fry *
fried chicken cutlet:chicken,flour,egg:hammer chicken;add egg;sprinkle flour;deepfry chicken;sprinkle pepper
sausage in rice:meat,rice,garlic:stuff meat;stuff rice;grill *;cut *;add garlic
oyster omelet:oyster,egg,vegetable:wash oyster;fry oyster;add egg;add vegetable;pour sauce
beef noodles:meat,noodles,onion:cut meat;boil meat;boil noodles;sprinkle onion
soup dumplings:flour,meat,onion:knead dough;roll dough;mix meat;fill meat;steam *
stinky tofu:tofu,vegetable,oil:cut tofu;deepfry tofu;add vegetable;pour sauce
braised pork rice:meat,rice,sauce:cut meat;fry meat;add sauce;boil meat;pour meat
rice cake on a stick:rice,peanut,stick:wash rice;steam rice;skewer *;pour sauce;sprinkle peanut
tea egg:egg,tea,spice:wash egg;boil egg;add tea;add spice;boil *
sweet potato balls:yam,sugar,oil:peel yam;steam yam;mix sugar;shape *;deepfry *
red bean cake:flour,egg,bean:boil bean;mix batter;mold batter;fill bean;bake *
spring rolls:flour,vegetable,peanut:fry batter;cut vegetable;fill vegetable;sprinkle peanut;roll *
pot stickers:flour,meat,vegetable:knead dough;cut vegetable;mix meat;fill meat;fry *
roasted sweet potato:yam,stone:wash yam;light flame;add stone;bake yam
pepper bun:flour,meat,pepper:knead dough;mix pepper;fill meat;sprinkle sesame;bake *
fried mushrooms:mushroom,flour,oil:wash mushroom;mix batter;deepfry mushroom;sprinkle pepper
mango shaved ice:mango,ice,milk:peel mango;cut mango;grind ice;pour milk;add mango
soy milk:soybean,water,sugar:wash soybean;grind soybean;boil *;add sugar
tofu pudding:soybean,peanut,syrup:grind soybean;boil soybean;mold tofu;add peanut;pour syrup
papaya milk:papaya,milk,ice:wash papaya;peel papaya;cut papaya;add milk;mix *
pineapple cake:pineapple,flour,butter:peel pineapple;boil pineapple;mix butter;fill pineapple;bake *
mochi:rice,peanut,sugar:steam rice;hammer rice;shape *;sprinkle peanut
grass jelly:tea,water,sugar:wash tea;boil tea;mold jelly;freeze jelly;cut jelly
egg tart:egg,flour,milk:knead dough;mold dough;mix egg;pour egg;bake *
ice cream:milk,egg,sugar:mix milk;boil milk;add cream;freeze *;taste *
watermelon:plant,water,soil:plant plant;pour water;taste *;wash *;cut *
bananas:plant,water,soil:plant plant;pour water;tie *;wash *;pack *
guava:plant,water,soil:plant plant;pour water;fold paper;wash *;cut *
dragon fruit:plant,water,bulb:plant plant;pour water;light bulb;wash *;cut *
sun cake:flour,butter,sugar:knead dough;roll dough;fill syrup;shape *;bake *
lemon aiyu jelly:lemon,honey,ice:knead jelly;freeze jelly;squeeze lemon;pour honey;add ice
popsicle:fruit,sugar,stick:wash fruit;squeeze fruit;mix sugar;attach stick;freeze *
pudding:egg,milk,sugar:melt sugar;mix egg;add milk;steam *;freeze *
waffle:flour,egg,honey:mix batter;mold batter;bake *;pour honey
popcorn:corn,butter,salt:dry corn;melt butter;add corn;fry corn;sprinkle salt
hot cocoa:cocoa,milk,sugar:melt chocolate;boil milk;mix cocoa;pour cream
notebook:paper,cardboard,thread:snip paper;fold paper;sew paper;glue cardboard
colored pencils:wood,graphite,paint:saw wood;stuff graphite;glue wood;paint *;pack *
spinning top:wood,nail,rope:carve wood;sand wood;nail nail;paint *;test *
yo-yo:wood,string,paint:saw wood;sand wood;paint *;tie string;test *
marbles:glass,paint:melt glass;add paint;shape glass;polish *
kite:bamboo,paper,string:cut bamboo;tie bamboo;paint paper;glue paper;test *
pinwheel:paper,stick,nail:paint paper;snip paper;fold paper;nail paper;test *
rubber duck:rubber,paint:melt rubber;mold rubber;paint *;test *
toy car:metal,wheel,paint:hammer metal;paint metal;attach wheel;test *
basketball:rubber,leather,thread:mold rubber;snip leather;glue leather;inflate air;test *
shuttlecock:feather,wood,thread:wash feather;snip feather;attach feather;sew feather;test *
ukulele:wood,string,glue:saw wood;glue wood;polish wood;attach string;test *
harmonica:metal,wood,screw:snip metal;carve wood;screw screw;test *
dice:plastic,paint:mold plastic;sand plastic;paint *;test *
globe:cardboard,ink,metal:print picture;glue picture;polish *;attach metal;test *
alarm clock:gears,metal,spring:attach gears;attach spring;attach metal;test *
water bottle:plastic,rubber,label:melt plastic;mold plastic;attach rubber;attach label
medal:gold,ribbon:melt gold;mold gold;carve gold;tie ribbon
snow globe:glass,clay,water:shape clay;paint clay;blow glass;add water;test *
graduation cap:cloth,cardboard,thread:snip cardboard;sew cloth;glue cloth;tie thread
pizza:flour,tomato,cheese:knead dough;roll dough;pour tomato;sprinkle cheese;bake *
hamburger:bread,meat,vegetable:shape meat;grill meat;cut bread;fill vegetable;pour sauce
taco:corn,meat,vegetable:grind corn;fry dough;fry meat;fill meat;add vegetable
sushi:rice,fish,nori:boil rice;cut fish;shape rice;fold nori
kebab:meat,onion,stick:cut meat;sprinkle spice;skewer meat;grill *
croissant:flour,butter,egg:knead dough;fold butter;cut dough;roll dough;bake *
pretzel:flour,salt,butter:knead dough;roll dough;fold *;sprinkle salt;bake *
paella:rice,shrimp,spice:fry shrimp;add rice;add spice;boil *;squeeze lemon
curry:potato,meat,gluten:peel potato;cut potato;fry meat;add gluten;boil *
macarons:egg,sugar,cream:mix egg;add sugar;bake *;fill cream
spaghetti:noodles,tomato,cheese:boil noodles;cut tomato;boil tomato;mix *;sprinkle cheese
French fries:potato,oil,salt:wash potato;peel potato;cut potato;deepfry *;sprinkle salt
hot dog:bread,meat,sauce:cut bread;grill meat;fill meat;pour sauce
pancakes:flour,egg,honey:mix batter;fry batter;add butter;pour honey
kimchi:vegetable,chili,salt:wash vegetable;sprinkle salt;mix chili;stuff vegetable;pack *
bagel:flour,sesame,cheese:knead dough;shape *;boil *;sprinkle sesame;bake *
churros:flour,sugar,chocolate:mix batter;deepfry *;sprinkle sugar;melt chocolate
doughnut:flour,chocolate,sugar:knead dough;shape *;deepfry *;pour chocolate;sprinkle sugar
tiramisu:coffeebean,cream,cocoa:brew coffeebean;mix cream;pour cream;sprinkle cocoa;freeze *
roast lobster:shrimp,butter,garlic:wash *;cut *;melt butter;add garlic;bake *
tent:cloth,rope,metal:snip cloth;sew cloth;attach metal;tie rope;test *
compass:metal,glass,magnet:mold metal;attach magnet;attach glass;test *
climbing rope:thread,cloth:wash thread;roll thread;tie rope;test *
camping lantern:metal,glass,battery:blow glass;weld metal;attach battery;test *
telescope:lens,metal,screw:polish lens;roll metal;attach lens;screw screw;test *
treasure map:paper,ink,tea:draw picture;brew tea;pour tea;dry paper;roll *
hiking boots:leather,rubber,rope:snip leather;sew leather;glue rubber;tie rope;test *
canteen:metal,cloth,rope:hammer metal;weld metal;sew cloth;tie rope;test *
pocketknife:metal,wood,screw:hammer metal;sand metal;carve wood;screw screw
flashlight:metal,bulb,battery:roll metal;screw bulb;attach battery;test *
binoculars:lens,plastic,leather:polish lens;mold plastic;attach lens;glue leather;test *
sleeping bag:cloth,feather,zipper:snip cloth;stuff feather;sew cloth;attach zipper;roll *
fishing rod:bamboo,string,metal:cut bamboo;sand bamboo;attach metal;tie string;test *
safety helmet:plastic,foam,rope:mold plastic;stuff foam;attach rope;test *
anchor:metal,rope:melt metal;mold metal;hammer metal;tie rope
hourglass:glass,wood,stone:blow glass;grind stone;fill stone;attach wood;test *
roasted marshmallow:sugar,egg,stick:mix sugar;mold cream;skewer *;light flame;grill *
surfboard:foam,paint,wax:saw foam;sand foam;paint *;polish wax;test *
parachute:cloth,rope,thread:snip cloth;sew cloth;tie rope;fold *;test *
hot spring eggs:egg,water,salt:wash egg;boil water;add egg;boil egg;sprinkle salt
magic potion:water,flower,crystal:boil water;grind crystal;add flower;mix *;magic *
crystal ball:crystal,wood,magic:carve crystal;polish crystal;carve wood;magic *
dragon egg:scale,stone,flame:carve stone;glue scale;light flame;bake *;magic *
hero sword:metal,leather,gem:melt metal;hammer metal;sand metal;attach gem;magic *
shield:metal,wood,paint:hammer metal;polish metal;nail wood;paint *;test *
king's crown:gold,gem,cloth:melt gold;hammer gold;attach gem;polish *
treasure chest:wood,metal,gold:saw wood;nail wood;attach metal;stuff gold
magic wand:wood,star,magic:carve wood;polish wood;attach star;magic *;test *
witch hat:cloth,thread,ribbon:snip cloth;sew cloth;tie ribbon;magic *
spell book:paper,leather,ink:write label;sew paper;glue leather;magic *
phoenix feather:feather,flame,magic:wash feather;paint feather;light feather;magic *
diamond:crystal,water:wash crystal;cut crystal;sand crystal;polish *
genie lamp:gold,magic,cloth:hammer gold;mold gold;polish *;magic *
power ring:gold,gem,magic:melt gold;mold gold;attach gem;magic *
golden mask:gold,gem,paint:hammer gold;carve gold;attach gem;polish *
golden apple:apple,gold,magic:wash apple;melt gold;pour gold;dry *;magic *
star in a jar:star,glass,ribbon:wash star;blow glass;stuff star;tie ribbon;magic *
trident:metal,crystal,water:melt metal;hammer metal;attach crystal;polish *;magic *
ancient scroll:paper,wood,ink:carve wood;write label;dry paper;glue paper;roll *
dragon throne:wood,gold,cloth:carve wood;pour gold;attach gem;sew cloth;polish *
number balloons:rubber,paint,helium:melt rubber;mold rubber;paint *;inflate helium;tie rope
sundial:stone,metal:carve stone;draw label;attach metal;test *
sock puppet:cloth,button,thread:wash cloth;sew cloth;attach button;test *
jump rope:rope,wood,paint:cut rope;carve wood;paint wood;tie rope;test *
baby bottle:plastic,rubber,milk:mold plastic;attach rubber;boil *;add milk
alphabet soup:noodles,tomato,water:cut noodles;boil tomato;add noodles;mix *
picture book:paper,paint,thread:write label;paint picture;print paper;sew paper
bubble wand:soap,water,plastic:mold plastic;grind soap;mix soap;blow *
sticker sheet:paper,ink,glue:draw star;print *;glue paper;snip *
gummy bears:fruit,sugar,jelly:squeeze fruit;melt sugar;mold jelly;freeze *;pack *
tambourine:wood,leather,metal:fold wood;attach leather;attach metal;test *
fish tank:glass,stone,fish:glue glass;wash stone;add water;add plant;add fish
apple pie:apple,flour,butter:wash apple;peel apple;cut apple;knead dough;bake *
paper lamp:bamboo,paper,bulb:cut bamboo;fold bamboo;glue paper;screw bulb;test *
wool gloves:wool,thread,button:wash wool;roll wool;sew *;test *
tennis racket:metal,string,leather:fold metal;attach string;glue leather;test *
jam jar:strawberry,sugar,glass:wash strawberry;trim strawberry;boil strawberry;add sugar;fill syrup
picnic basket:bamboo,cloth,bread:fold bamboo;sew cloth;add bread;pack *
paint roller:foam,metal,plastic:mold plastic;fold metal;attach foam;test *
glass slipper:glass,gem,cloth:melt glass;blow glass;polish *;attach gem
wall clock:gears,wood,battery:saw wood;print label;attach gears;attach battery;test *
snorkel mask:glass,rubber,plastic:mold rubber;attach glass;attach plastic;test *
wind chime:glass,string,paper:blow glass;paint glass;tie string;test *
bird cage:metal,wire,wood:snip wire;weld wire;attach metal;attach wood
flower pot:clay,soil,flower:shape clay;bake clay;add soil;plant flower;pour water
sewing kit:thread,button,cloth:sew cloth;add thread;add button;pack *
pepper mill:wood,metal,pepper:carve wood;attach metal;add pepper;grind pepper
bird house:wood,nail,paint:saw wood;sand wood;nail nail;paint *
paper boat:paper,wax:snip paper;fold paper;fold *;polish wax;test *
tape measure:metal,spring,plastic:snip metal;print label;attach spring;mold plastic;test *
knight helmet:metal,leather,feather:hammer metal;weld metal;polish *;attach feather
electric fan:motor,metal,wire:mold metal;attach motor;connect wire;test *
ice skates:leather,metal,rope:sew leather;sand metal;attach metal;tie rope;test *
bread basket:flour,butter,bamboo:knead dough;shape dough;bake bread;fold bamboo;pack *
measuring cup:glass,ink:melt glass;mold glass;print label;test *
ID card:plastic,ink,picture:print picture;glue plastic;snip *;tie ribbon
magnetic board:metal,paint,wood:snip metal;paint metal;attach wood;test *
coin purse:cloth,button,thread:snip cloth;sew cloth;attach button;test *
tool belt:leather,metal,thread:snip leather;sew leather;attach metal;test *
hard drive:chip,metal,wire:polish metal;connect chip;attach wire;write code;test *
popcorn machine:metal,glass,motor:weld metal;attach glass;attach motor;add corn;test *
paper airplane:paper,paint:draw picture;fold paper;fold *;test *
fire extinguisher:metal,rubber,label:weld metal;attach rubber;fill foam;attach label;test *
bonsai tree:plant,soil,clay:shape clay;bake clay;plant plant;trim plant;pour water
label maker:plastic,button,ink:mold plastic;attach button;add ink;print label
coffee grinder:wood,metal,gears:saw wood;attach gears;attach metal;grind coffeebean
soup ladle:metal:snip metal;hammer metal;sand metal;polish *;test *
lunch tray:metal,rice,vegetable:hammer metal;boil rice;cut vegetable;add rice;add vegetable
suit hanger:cloth,thread,button:snip cloth;sew cloth;attach button;test *
stopwatch:gears,metal,glass:attach gears;attach glass;attach button;test *
price gun:plastic,ink,label:mold plastic;add ink;attach label;print label
swim ring:plastic,paint,glue:snip plastic;glue plastic;paint *;inflate air;test *
air horn:metal,plastic:weld metal;mold plastic;inflate air;test *
vending machine:metal,glass,chip:weld metal;connect chip;attach glass;add bottle;test *
credit card:plastic,chip,ink:mold plastic;attach chip;print label;test *
bar chart:paper,ink:write code;print *;test *;pack *
business suitcase:leather,metal,gold:sew leather;attach metal;stuff gold;test *
satellite dish:metal,wire,chip:hammer metal;weld metal;connect wire;test *
robot vacuum:motor,wheel,chip:attach motor;attach wheel;connect chip;write code;test *
microchip:crystal,gold,metal:cut crystal;print picture;weld gold;write code;test *
spaceship:metal,crystal,chip:weld metal;connect chip;attach crystal;paint *;test *
time capsule:metal,paper,ribbon:write label;stuff paper;weld metal;polish *
crystal chandelier:crystal,gold,bulb:carve crystal;hammer gold;attach crystal;screw bulb;test *
violin:wood,string,glue:carve wood;glue wood;polish wood;attach string;test *
grand piano:wood,string,button:saw wood;attach string;attach button;polish *;test *
hologram:chip,lens,crystal:polish lens;connect chip;write code;test *
gold statue:clay,gold,wood:carve clay;melt gold;mold gold;polish *
royal seal:gem,ink,cloth:carve gem;polish gem;add ink;test *
champion belt:leather,gold,gem:sew leather;hammer gold;attach gold;attach gem;polish *
fireworks box:powder,paper,rope:roll paper;stuff powder;attach rope;pack *;light *
`;
// 客人的台詞：[表情, 英文, 中文]
window.TALK={
any:[[1,'Hi, boss!','老闆好！'],[7,"Let's go!",'走吧！'],[6,"I'm hungry.",'肚子餓了。'],[3,'Wow!','哇！'],[1,'What a nice night!','今晚真舒服！'],[8,'So sleepy...','好想睡喔。'],[5,'I love this place.','我好喜歡這裡。'],[6,'Which one?','要選哪一個呢？'],
[1,'Long time no see!','好久不見！'],[3,'It smells amazing!','聞起來好香！'],[6,'What should I eat first?','先吃哪一攤好呢？'],[7,'My treat tonight!','今晚我請客！'],[2,'I forgot my wallet...','我忘記帶錢包了……'],[1,'Business is good today.','今天生意真好。'],[6,'Is it cash only?','只收現金嗎？'],[3,'Look at that line!','你看那個隊伍！'],[8,'I worked late today.','我今天加班到好晚。'],[1,'I finished my homework!','我作業寫完了！'],[5,'This is my favorite street.','這是我最愛的一條街。'],[6,'Where is the restroom?','廁所在哪裡？'],[2,'My feet hurt.','我的腳好痛。'],[7,'Take a picture of me!','幫我拍張照！'],[1,'See you tomorrow!','明天見！'],[6,'Did I turn off the light?','我有關燈嗎？'],[3,'I almost got lost!','我差點迷路！'],[4,'Just one more bite.','再吃一口就好。'],[2,"I'm too full.",'我吃太飽了。'],[1,'The music is great.','音樂真好聽。'],[7,"It's a secret.",'這是祕密。'],[6,'How much was it?','那個多少錢？'],[1,'Take your time.','慢慢來。'],[5,'I could stay here all night.','我可以待一整晚。'],[3,'Is that a new stall?','那是新攤位嗎？'],[8,'Five more minutes...','再五分鐘就好……'],[1,"I'm on a diet. Just kidding!",'我在減肥。開玩笑的！'],[6,'What time do you close?','你們幾點打烊？'],[2,'Oh no, I missed the bus.','糟了，我錯過公車了。'],[7,'Follow me!','跟我來！'],[1,'You look busy!','你看起來好忙！'],[5,'Everyone is so friendly.','大家都好親切。']],
bear:[[1,'Extra spicy, please.','請給我大辣。'],[1,'Try again. You can do it.','再試一次，你可以的。'],[0,"I'm not scary, am I?",'我不可怕吧？'],[5,'Honey makes everything better.','有蜂蜜什麼都好。'],[6,'Did you review yesterday?','你昨天複習了嗎？'],[7,"I'll guard the gate.",'大門交給我顧。']],
cat:[[6,'That red is perfect.','那個紅色太完美了。'],[2,'The spacing is off.','字距沒對齊。'],[3,'What a lovely sign!','好漂亮的招牌！'],[1,'I need new ideas.','我需要新的靈感。'],[8,'The client changed it again.','客戶又改稿了。'],[5,'Less is more.','少即是多。']],
monkey:[[3,"Race you to the corner!",'比誰先到轉角！'],[1,'Six octopus balls, please!','我要六顆章魚燒！'],[2,'The exam is coming...','考試快到了……'],[7,'Just one more round.','再玩一輪就好。'],[6,'Can I play first?','我可以先玩嗎？'],[1,'I learned five new words!','我背了五個新單字！']],
bird:[[1,'Welcome aboard!','歡迎登機！'],[6,'Window or aisle?','靠窗還是走道？'],[7,'Fasten your seat belt.','請繫好安全帶。'],[2,'My flight is delayed.','我的班機延誤了。'],[3,'I passed the interview!','我通過面試了！'],[5,'Next stop, the night market!','下一站，夜市！']],
deer:[[1,'Ten words a day.','一天十個字。'],[0,'Please keep your voice down.','請小聲一點。'],[5,'Tea and a good book.','一杯茶配一本好書。'],[6,'Have you read this one?','你讀過這本嗎？'],[7,'You can borrow my notes.','我的筆記可以借你。'],[8,"I'm in bed by ten.",'我十點就上床了。']],
pango:[[6,'Have you tried restarting it?','你試過重新開機嗎？'],[3,'I found the bug!','我找到錯誤了！'],[2,'It worked yesterday...','昨天明明可以的……'],[1,'Half sugar, no ice.','半糖去冰。'],[7,'Save your work often.','要常常存檔。'],[8,'Coffee first, code later.','先喝咖啡，再寫程式。']],
shut:[[2,'Not open yet?','還沒開嗎？'],[6,'What will it sell?','這攤會賣什麼呢？'],[6,"Who's the owner?",'老闆是誰啊？'],[7,"I'll come back later.",'我晚點再來。'],[3,'I heard something inside!','我聽到裡面有聲音！'],[2,'I really want to see it.','好想看看喔。'],[1,"I'll be the first customer.",'我要當第一個客人。'],[6,'Opening soon?','快開了嗎？']],
buy:[[5,'I want this!','我要這個！'],[4,'Yummy!','真不錯！'],[3,'It looks great!','看起來好棒！'],[1,"I'll take two.",'我要兩份。'],[6,'How is it made?','這是怎麼做的？'],[5,"I've wanted this for ages.",'我想要這個好久了。'],[1,'Can you wrap it up?','可以幫我包起來嗎？'],[3,'Last one? Lucky me!','最後一個？我真幸運！'],[7,'My friend told me about it.','朋友推薦我來的。'],[1,'Keep the change.','不用找了。'],[6,'Do you have a bigger one?','有大一點的嗎？'],[5,"It's worth the wait.",'等再久都值得。'],[1,'One for my mom, too.','也幫我媽媽買一份。'],[3,'You made this yourself?','這是你自己做的？']],
sky:{rainy:[[1,'I love the sound of rain.','我喜歡下雨的聲音。'],[7,'Share my umbrella!','一起撐傘吧！'],[2,'My shoes are wet.','我的鞋子濕了。']],snow:[[3,'It\'s snowing!','下雪了！'],[2,'My hands are freezing.','我的手好冰。'],[1,"Let's make a snowman!",'來堆雪人吧！']],sakura:[[5,'The flowers are beautiful.','花好美。'],[7,'A petal on your head!','你頭上有花瓣！']],maple:[[5,'I love fall colors.','我喜歡秋天的顏色。']],moon:[[3,'Look, a rabbit!','你看，有兔子！'],[1,'Happy Moon Festival!','中秋快樂！']],newyear:[[3,'Three, two, one!','三、二、一！'],[1,'Happy New Year!','新年快樂！']],meteor:[[3,'A shooting star!','流星！'],[8,'Shh, make a wish.','噓，快許願。']],sea:[[3,'Was that a whale?','剛剛那是鯨魚嗎？'],[6,'How am I breathing?','我怎麼還能呼吸？']],firefly:[[5,'So many fireflies!','好多螢火蟲！']],aurora:[[3,'The sky is dancing!','天空在跳舞！']],galaxy:[[6,'Which star is that?','那是哪顆星星？']],wish:[[1,'I wrote my wish on it.','我把願望寫上去了。']],fiesta:[[7,'I want to fly, too!','我也想飛！']],dusk:[[5,'What a sunset!','好美的夕陽！']]},
// 點餐：答題時客人怎麼問
mean:['這是什麼意思？','招牌上這個字，是什麼意思？','我看不懂這個，教我一下？','老闆，這個字怎麼翻？','外國客人剛說了這個，是什麼？','菜單上寫這個，是指什麼？','朋友傳這個字給我，什麼意思？','你一定知道這個吧？'],
rev:['我要點這個，英文怎麼說？','這個的英文是哪一個？','幫我用英文寫在牌子上！','外國客人在問，英文怎麼講？','我忘了英文怎麼說……','想跟新朋友介紹這個，英文是？','考考你，英文是哪個？'],
listen:['仔細聽，我說的是哪一個？','人好多，你聽得到我說什麼嗎？','我只說一次喔，開玩笑的！','廣播剛剛說了什麼？','我點的是哪一個？'],
spell:['請幫我拼出來','收據上要怎麼拼？','招牌掉字了，幫我補上！','寫給我看看好嗎？','我想記下來，怎麼拼？'],
cloze:['空格要填哪個字？','這張紙條少了一個字！','哪個字放進去最順？','幫我把這句話補完整。','字被醬汁沾到了，是哪個字？'],
yes:[['Perfect!','太完美了！'],['Exactly!','沒錯！'],['You got it!','答對了！'],['Nice work!','做得好！'],['That was fast!','好快！'],['Just what I wanted!','就是我要的！'],['Impressive!','厲害喔！'],['Thank you, boss!','謝謝老闆！'],['Well done!','很棒！'],["You're on fire!",'手感正好！'],['Bravo!','好耶！'],["I'll tell my friends!",'我要跟朋友推薦！']],
no:[['No worries.','沒關係。'],['Almost!','差一點！'],['Take your time.','慢慢來。'],["Let's try again later.",'等等再試一次。'],['It happens.','難免的。'],["You'll get it next time.",'下次就會了。'],['That one is tricky.','這個字比較難。'],["Don't give up!",'別放棄！']],
order:[['Hi, boss!','老闆，我要 # 份新單字！'],['Good evening!','晚安！今天來 # 份新單字。'],["I'm starving!",'餓死了，先上 # 份新單字！'],['The usual, please.','老樣子，# 份新單字。'],['Table for one!','一位，請給我 # 份新單字。'],['What do you recommend?','有推薦的嗎？那就 # 份新單字！'],['I brought a friend!','帶朋友來了，要 # 份新單字！']],
done:[['Thank you!','都好好吃，謝謝老闆！'],['Best stall in town!','全鎮最棒的攤位！'],['See you tomorrow!','吃飽了，明天見！'],["I'm so full!",'好滿足，今天辛苦了！'],['Five stars!','給你五顆星！']]};
