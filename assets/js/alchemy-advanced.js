/* 煉金工房・進階版（/alchemy/advanced/）。頁面：alchemy-advanced.html；樣式：assets/css/alchemy-advanced.css */
{
const HB={T:['邏輯','T',0,-1,'判斷客體「是什麼」的功能，負責建立概念和結構。','/post-1537.html',[['邏輯功能','/post-1537.html'],['榮格原文：邏輯/思考功能','/post-1820.html'],['理性類型','/post-1508.html']]],
F:['情感','F',0,1,'判斷客體價值好壞的理性功能，不等於情緒。','/post-1545.html',[['情感功能','/post-1545.html'],['榮格原文：情感功能','/post-1827.html'],['理性類型','/post-1508.html']]],
N:['直覺','N',-1,0,'感知客體背後的可能性和意味的功能。','/post-1557.html',[['直覺功能','/post-1557.html'],['榮格原文：直覺功能','/post-1839.html'],['非理性類型','/post-1522.html']]],
S:['感覺','S',1,0,'接收客體的存在和體感細節的功能。','/post-1551.html',[['感覺功能','/post-1551.html'],['榮格原文：感覺/感知功能','/post-1833.html'],['非理性類型','/post-1522.html']]],
I:['內傾','I',-.8,.76,'重視內在客體，關心事物在自己心中留下了什麼。不等於社交內向。','/post-1487.html',[['內傾類型','/post-1487.html'],['榮格原文：內傾類型','/post-1495.html'],['主體與客體是什麼？','/post-1464.html']]],
E:['外傾','E',.8,-.76,'重視外在客體，關心事物本身是怎樣的。不等於社交外向。','/post-1471.html',[['外傾類型','/post-1471.html'],['榮格原文：外傾類型','/post-1477.html'],['主體與客體是什麼？','/post-1464.html']]]};
const D=[{id:'ganjue',w:'感覺',mis:'中文用同一個詞說好幾件不同的事，所以「我很有感覺」幾乎無法直接對應任何功能。',
hid:['常被當成「沒有根據」的說法，等著別人用理由推翻。','把可說明的理由看得比評價和察覺更可信的人。'],
s:[
{t:'身體的感覺',e:'我感覺有點冷。',is:['S','感覺功能 S'],rel:[['F','舒不舒服是另外加上的情感色調']],r:'中 489'},
{t:'好惡或對錯的評價',e:'我感覺這樣對他不公平。',is:['F','情感 F'],rel:[['T','若能說出前後矛盾在哪裡，就摻入了邏輯（編者詮釋）']],r:'中 493'},
{t:'說不出理由的預感',e:'我感覺有事要發生。',is:['N','直覺 N'],rel:[],r:'中 505'},
{t:'還沒把握的猜測',e:'我感覺他在說謊。',is:['X','還不能判斷'],rel:[['T','由線索推斷'],['N','念頭直接浮現'],['F','其實是不喜歡他']],r:'編者詮釋'},
{t:'強烈的情緒',e:'我感覺快崩潰了。',is:['X','情緒'],rel:[['F','情感增強到某種程度就變成情緒'],['S','帶有明顯的身體反應']],r:'中 475–476'}]},
{id:'qingxuhua',w:'情緒化',mis:'常被直接當成 F。榮格卻把情感和情緒分開：情感可以由人支配，情緒通常不行。',
hid:['人應該控制自己，冷靜的時候說的話才值得聽。','往往是說這句話的人；聽的人還沒開口，就先失去說服力。'],
s:[
{t:'情緒強到影響思緒和身體',e:'他一激動就說不下去。',is:['X','情緒'],rel:[['F','情感增強後會變成情緒'],['S','榮格把這種強烈情緒歸到感覺功能的領域']],r:'中 475–476'},
{t:'憑一時好惡做決定',e:'她選工作很情緒化，喜歡就去。',is:['F','情感 F（未分化）'],rel:[['S','和身體感受混在一起'],['X','容易滑向情緒']],r:'中 494；例句歸類為編者詮釋'},
{t:'用來否定對方的話',e:'你不要這麼情緒化。',is:['X','一種指責'],rel:[['F','說話者自己正在評價對方']],r:'編者詮釋'}]},
{id:'lixing',w:'理性',mis:'常被當成 T 或「不帶感情」。在榮格那裡，邏輯和情感都是理性功能。',
hid:['成熟的人不該受感情影響。','把「冷靜」和「正確」畫上等號的社會。'],
s:[
{t:'冷靜、不激動',e:'吵架時他很理性。',is:['X','情緒平穩'],rel:[['T','不激動不代表在用邏輯'],['F','平靜時仍然可以在評價']],r:'編者詮釋'},
{t:'講邏輯、講依據',e:'請理性分析利弊。',is:['T','邏輯 T'],rel:[['F','什麼算「利」，仍要靠價值判斷（編者詮釋）']],r:'中 483–484'},
{t:'做事合情合理',e:'這個要求很合理。',is:['F','情感 F 與邏輯 T'],rel:[['T','同樣依客觀價值作判斷']],r:'中 494、524'},
{t:'榮格說的「理性」',e:'情感型也是理性類型。',is:['X','一種態度'],rel:[['T','受考量決定時，是理性功能'],['F','受考量決定時，也是理性功能']],r:'中 524'}]},
{id:'chuantong',w:'傳統',mis:'常被當成 S，尤其是 Si。榮格描述類型時談到傳統，卻是在外傾情感和外傾邏輯的段落。',
hid:['流傳下來的比較可靠，不照做的人要先解釋自己。','長輩、群體，或任何能說「一向如此」的人。'],
s:[
{t:'流傳下來的做法或價值',e:'這是我們家的傳統。',is:['X','外在的標準'],rel:[['F','可以拿來當評價標準'],['T','可以拿來當推論依據']],r:'中 403、417'},
{t:'覺得這樣才得體',e:'過年不回家，不太好吧。',is:['F','外傾情感 Fe'],rel:[['E','以大家接受的價值為準']],r:'中 417；例句歸類為編者詮釋'},
{t:'拿老觀念當理由',e:'自古都這樣，所以這樣才對。',is:['T','外傾邏輯 Te'],rel:[['E','觀念來自傳統與教養'],['F','「才對」也可能是在評價']],r:'中 403–404；例句歸類為編者詮釋'},
{t:'習慣了就照做',e:'沒想過為什麼，就這樣做。',is:['X','習慣'],rel:[['S','常被誤認為 Si；榮格的 Si 講的是主觀感受']],r:'編者詮釋'},
{t:'懷念從前的味道',e:'還是以前的年味好。',is:['F','情感 F'],rel:[['S','由感官印象引起']],r:'編者詮釋'}]},
{id:'zhijue',w:'直覺',mis:'日常用語把「很快」都叫直覺。榮格看的不是快慢，而是內容怎麼來的。',
hid:['直覺準的人有天分，不必解釋也值得相信。','事後只記得猜中那幾次的人。'],
s:[
{t:'念頭或畫面突然完整浮現',e:'我腦中忽然出現整個故事。',is:['N','直覺 N'],rel:[],r:'中 505'},
{t:'熟練之後一看就懂',e:'老醫師一看就覺得不對勁。',is:['X','還不能判斷'],rel:[['T','判斷自動形成，榮格稱為直覺性思考'],['S','先察覺到細微的差別'],['N','內容直接浮現，說不出來源']],r:'中 483–484；例句歸類為編者詮釋'},
{t:'第一眼的喜歡或討厭',e:'我直覺不喜歡他。',is:['F','情感 F'],rel:[['N','也可能先有某種預感']],r:'中 493；例句歸類為編者詮釋'},
{t:'身體搶先反應',e:'碰到熱鍋，直覺縮手。',is:['X','反射動作'],rel:[['S','由身體刺激引起']],r:'編者詮釋'},
{t:'沒有把握，隨便選',e:'不會寫，憑直覺選 C。',is:['X','猜測'],rel:[['N','不一定真的有內容浮現']],r:'編者詮釋'}]},
{id:'qinggan',w:'情感',mis:'常被當成多愁善感。榮格說情感是一種判斷：接受或拒絕，並賦予價值。',hid:['重感情的人比較不可靠，或比較不聰明。','把「判斷」只留給邏輯的人。'],s:[
{t:'覺得重要、值得',e:'這件事對我很重要。',is:['F','情感 F'],rel:[],r:'中 493'},
{t:'容易激動或落淚',e:'他情感很豐富，常常哭。',is:['X','情緒'],rel:[['F','增強到某種程度就變成情緒'],['S','帶有明顯的身體反應']],r:'中 475–476'},
{t:'人與人的感情',e:'他們感情很好。',is:['X','一種關係'],rel:[['F','彼此看重，含有評價']],r:'編者詮釋'}]},
{id:'sikao',w:'思考',mis:'常被當成「腦子有在動」。榮格說，用概念把內容連起來才算思考，單純聯想不算。',hid:['會思考的人比較高級。','把其他功能都看成「沒在想」的人。'],s:[
{t:'推理、歸納',e:'照這些例子看，應該有個規則。',is:['T','邏輯 T'],rel:[],r:'中 483–484'},
{t:'東想西想',e:'看到海，就想起小時候。',is:['X','聯想'],rel:[['T','常被誤認；榮格稱為純粹的設想']],r:'中 484'},
{t:'突然想通了',e:'洗澡時，答案自己跑出來。',is:['X','直覺性思考'],rel:[['T','仍然是用概念在判斷'],['N','不是有意推出來的']],r:'中 483–484；例句為編者所加'}]},
{id:'feilixing',w:'非理性',mis:'常被當成不講理。榮格說，它不是違反理性，而是超出理性能解釋的範圍。',hid:['說不出理由，就應該閉嘴。','要求每件事都有解釋的人。'],s:[
{t:'不講理',e:'他根本無理取鬧。',is:['X','一種指責'],rel:[['F','說話者正在評價對方']],r:'編者詮釋'},
{t:'理性解釋不了',e:'水為什麼在攝氏四度密度最大？',is:['X','超出理性'],rel:[],r:'中 507'},
{t:'只管察覺，不先判斷',e:'先看發生了什麼。',is:['X','非理性功能'],rel:[['S','有意識的察覺'],['N','經由無意識的察覺']],r:'中 490、524'}]},
{id:'neixiang',w:'內向',mis:'常被當成害羞。榮格看的是：什麼在決定你，是主體還是客體。',hid:['安靜的人需要改進。','把會說話當成有能力的環境。'],s:[
{t:'安靜、怕生',e:'他在聚會上不太說話。',is:['X','社交表現'],rel:[['I','可能有關，但不等於']],r:'編者詮釋'},
{t:'以自己這邊為準',e:'我先看這對我有什麼意義。',is:['I','內傾'],rel:[],r:'中 436、505'},
{t:'要獨處才能充電',e:'見完人好累。',is:['X','精力狀態'],rel:[['I','流行的說法，不是榮格的定義']],r:'編者詮釋'}]},
{id:'waixiang',w:'外向',mis:'常被當成愛熱鬧。榮格說的是關注流向客體，並由客體來決定。',hid:['活潑的人比較健康、好相處。','需要大家都很投入的團體。'],s:[
{t:'愛社交、健談',e:'她跟誰都能聊。',is:['X','社交表現'],rel:[['E','可能有關，但不等於']],r:'編者詮釋'},
{t:'以外在情況為準',e:'先看現場情況再決定。',is:['E','外傾'],rel:[],r:'中 492'}]},
{id:'zhuguan',w:'主觀',mis:'榮格抱怨過，「主觀」聽起來幾乎就是一種責備，而這正反映了外傾的價值觀。',hid:['沒有個人成分的說法才可信。','偏重外傾價值的時代（參見中 437）。'],s:[
{t:'有偏見、不公正',e:'你這樣太主觀了。',is:['X','一種指責'],rel:[['E','以外在標準否定對方'],['I','常被誤當成內傾的缺點']],r:'中 437；例句為編者所加'},
{t:'看的人也參與其中',e:'同一片風景，每個人看到的不同。',is:['I','主觀因素'],rel:[],r:'中 436–437'},
{t:'個人好惡',e:'我就是比較喜歡藍色。',is:['F','情感 F'],rel:[],r:'中 493；例句歸類為編者詮釋'}]},
{id:'yixiang',w:'意象',mis:'常被當成記憶裡的畫面。榮格說的不是外物的映象，而是從無意識浮現的幻想意象。',hid:['看得到畫面，就代表很有想像力。','把畫面感當成天分的人。'],s:[
{t:'記得的樣子',e:'我記得那間房子的樣子。',is:['X','記憶圖像'],rel:[['S','來自感官經驗']],r:'中 478；例句歸類為編者詮釋'},
{t:'自己浮現的內在畫面',e:'一個沒見過的畫面突然出現。',is:['N','直覺 N'],rel:[['I','停留在內在所引發的東西']],r:'中 461–462、478'},
{t:'詩裡的意象',e:'月亮是鄉愁的意象。',is:['X','文學用語'],rel:[['N','榮格的用法源自詩意的語言']],r:'中 478'}]},
{id:'xiangzheng',w:'象徵',mis:'榮格嚴格區分象徵和符號：能說清楚代表什麼的，是符號。',hid:['凡事背後都有固定的答案。','解夢辭典和占卜速查表。'],s:[
{t:'代表某個已知的東西',e:'鴿子象徵和平。',is:['X','符號'],rel:[['T','靠約定好的概念連結（編者詮釋）']],r:'中 536；例句為編者所加'},
{t:'對未知最好的表達',e:'這個夢說不清楚，卻很重要。',is:['X','象徵'],rel:[['N','常以意象浮現（編者詮釋）']],r:'中 536'}]},
{id:'chouxiang',w:'抽象',mis:'常被當成 N 或 T 的專長。榮格說，四種功能都可以抽象。',hid:['抽象比具體聰明。','把學問等同於理論的人。'],s:[
{t:'聽不懂、太空泛',e:'你講得太抽象了。',is:['X','一種評語'],rel:[],r:'編者詮釋'},
{t:'抽出共同的概念',e:'蘋果和梨都是水果。',is:['T','邏輯 T'],rel:[],r:'中 473；例句為編者所加'},
{t:'抽出主要的成分',e:'只看見花瓣那一片紅。',is:['S','抽象的感覺功能 S'],rel:[],r:'中 473、490'},
{t:'把重要的分離出來',e:'每種功能都做得到。',is:['X','分化的活動'],rel:[['T','抽象的邏輯'],['F','抽象情感'],['N','抽象直覺'],['S','抽象的感覺']],r:'中 473'}]},
{id:'wuyishi',w:'無意識',mis:'常被當成什麼都知道的神祕力量。榮格說它是心理學概念，不是形上學概念。',hid:['心裡早有正確答案，只要去聽。','承諾能替你解讀潛意識的人。'],s:[
{t:'沒留意就做了',e:'我又無意識地抖腳。',is:['X','習慣動作'],rel:[],r:'編者詮釋'},
{t:'藏著答案的潛意識',e:'潛意識早就告訴你了。',is:['X','流行說法'],rel:[['N','常被拿來替直覺背書']],r:'編者詮釋'},
{t:'沒有連上自我的內容',e:'忘了的事，在催眠中又想起來。',is:['X','心理學概念'],rel:[['N','直覺經由無意識傳達察覺']],r:'中 505、546'}]},
{id:'ziwo',w:'自我',mis:'常被當成整個人，或當成自私。榮格說，自我只是意識的中心，不是整個心理。',hid:['顧自己就是不顧別人。','期待你先配合的人。'],s:[
{t:'只顧自己',e:'他這個人很自我。',is:['X','一種指責'],rel:[['I','常被誤當成內傾']],r:'編者詮釋'},
{t:'意識的中心',e:'「我」知道這件事。',is:['X','自我'],rel:[],r:'中 496'},
{t:'包含無意識的整個人',e:'我不只是我以為的那樣。',is:['X','本質我'],rel:[],r:'中 496、534'}]},
{id:'getihua',w:'個體化',mis:'常被當成特立獨行。榮格說，它不會讓人孤立，反而讓人和集體有更密切的連繫。',hid:['做自己，就是不管別人。','把「做自己」當成商品賣的人。'],s:[
{t:'跟別人不一樣就好',e:'我就是要跟大家相反。',is:['X','特立獨行'],rel:[],r:'編者詮釋'},
{t:'成為獨特又能連結的人',e:'越清楚自己，越能和人相處。',is:['X','發展過程'],rel:[],r:'中 502；例句為編者所加'}]},
{id:'jingyan',w:'經驗',mis:'常被當成 S 或過去的累積。榮格說，感覺型和直覺型都以經驗為根據。',hid:['做得久就比較對。','資歷較深的人。'],s:[
{t:'過去累積的經歷',e:'我做這行十年了。',is:['X','經歷'],rel:[['S','常被誤認為感覺功能'],['T','整理成規則後就摻入邏輯']],r:'編者詮釋'},
{t:'直接碰到的事',e:'先不解釋，看看發生什麼。',is:['X','知覺的根據'],rel:[['S','感官察覺到的'],['N','無意識傳達的']],r:'中 433'},
{t:'從中找出規律',e:'每次下雨他都遲到。',is:['T','邏輯 T'],rel:[],r:'中 433；例句歸類為編者詮釋'}]},
{id:'toushe',w:'投射',mis:'常被當成看穿別人的證據。榮格說的是：把自己的內容移到別人身上。',hid:['我看得出你，你看不出自己。','自認很會看人的人。'],s:[
{t:'把自己的內容放到別人身上',e:'明明是我在氣，卻覺得他在氣。',is:['X','投射'],rel:[],r:'中 522；例句為編者所加'},
{t:'一眼看穿別人',e:'我一看就知道他居心不良。',is:['X','未必是看穿'],rel:[['N','被壓抑的直覺會以投射出現'],['E','對象是外在的人']],r:'德 507；例句歸類為編者詮釋'}]}];
// 每個詞在兩套意思裡的位置。g 短釋義, t 說明, p 靠近哪一端
const V={
ganjue:[['說不清的感受','憑心情，說不出理由，和「講道理」相對。',{F:2,N:2}],['要先拆開','不是一個概念。要先分清是感覺功能、情感，還是直覺。',{S:1,F:1,N:1}]],
qingxuhua:[['感情用事','容易激動，因此不理性。',{F:1}],['不是功能','情緒帶有明顯的身體反應，和情感功能不同。',{F:1,S:1}]],
lixing:[['不帶感情','冷靜、講邏輯，和情感相反。',{T:1}],['含邏輯與情感','一種態度。邏輯和情感都是理性功能。',{T:1,F:1}]],
chuantong:[['老規矩','流傳下來的做法，常和保守連在一起。',{S:1}],['理性的常理','代代相傳的規條，屬於理性功能（邏輯、情感）的範疇，不是內傾感覺。（本站詮釋）',{E:1,F:2,T:2}]],
zhijue:[['第六感','很快、很準，說不出理由。',{N:1}],['非理性功能','經由無意識察覺，內容完整浮現。快不快、準不準不是重點。',{N:1}]],
qinggan:[['感情豐富','柔軟、易感，常被看成非理性，和理性相反。',{F:1}],['理性功能','一種判斷：接受或拒絕，並賦予價值。',{F:1}]],
sikao:[['動腦','只要腦子在想，就算思考。',{T:1}],['理性功能','用概念把內容連起來；單純的聯想不算。',{T:1}]],
feilixing:[['不講理','衝動，帶有貶意，常拿來說情緒激動的人。',{F:1}],['超出理性','不是違反理性。直覺和感覺都是非理性功能。',{N:1,S:1}]],
neixiang:[['安靜、怕生','不愛社交。',{I:1}],['以主體為準','關注流回主體，由主體來決定。',{I:1}]],
waixiang:[['愛社交','活潑、健談。',{E:1}],['以客體為準','關注流向客體，受客體決定。',{E:1}]],
zhuguan:[['有偏見','不客觀，因此不可信。',{F:1}],['主體的參與','認識一定有主體參與。這和外在客體一樣真實。',{I:1}]],
yixiang:[['腦中的畫面','記得的樣子，或詩裡的比喻。',{N:1}],['從無意識浮現','不是外物的映象，而是幻想意象。',{N:2,I:1}]],
xiangzheng:[['代表某樣東西','例如鴿子代表和平。',{N:1,T:1}],['指向未知','對相對未知的事物，目前最好的表達。能說清楚的是符號。',{N:1}]],
chouxiang:[['很難懂','不具體、太空泛。',{N:1,T:2}],['四功能都有','把需要的內容分離出來。邏輯、情感、直覺、感覺都做得到。',{T:1,F:1,N:1,S:1}]],
wuyishi:[['沒發現','或是藏著答案的神祕潛意識。',{N:1}],['沒連上自我','心理學概念，指沒有和自我連上的心理內容。',{N:1}]],
ziwo:[['自己','或是只顧自己。',{I:1,F:1}],['意識的中心','不是整個心理。包含無意識的整體叫本質我。',{}]],
getihua:[['與眾不同','做自己，不管別人。',{E:1}],['獨特又有連繫','成為獨特的人，同時和集體有更密切的連繫。',{}]],
jingyan:[['資歷','做過很多次的累積。',{S:1}],['察覺到的事','直覺型和感覺型都以經驗為根據。',{N:1,S:1}]],
toushe:[['以己度人','把自己的想法套在別人身上。',{F:1,E:1}],['移往客體','把主觀的內容移到客體裡，自己通常沒發現。',{E:1}]]};
const JS={qingxuhua:[0],lixing:[3],zhijue:[0],qinggan:[0],sikao:[0,2],feilixing:[1,2],neixiang:[1],waixiang:[1],zhuguan:[1],yixiang:[1],xiangzheng:[1],chouxiang:[1,2,3],wuyishi:[2],ziwo:[1,2],getihua:[1],jingyan:[1],toushe:[0]};

const AS={"ganjue":[47,[["不好",8.5],["知覺",8.5],["很好",6.4],["感想",6.4],["觸覺",6.4],["feeling",4.3]]],"lixing":[79,[["感性",35.4],["理智",13.9],["思考",8.9],["思維",6.3],["數學",5.1],["邏輯",5.1]]],"chuantong":[72,[["文化",26.4],["習俗",8.3],["春節",8.3],["思想",6.9],["傳承",5.6],["現代",5.6]]],"zhijue":[90,[["第六感",32.2],["女人",15.6],["感覺",10.0],["準確",6.7],["女性",4.4],["準",3.3]]],"qinggan":[70,[["感情",11.4],["愛情",11.4],["豐富",8.6],["專家",4.3],["親情",4.3],["愛",4.3]]],"sikao":[66,[["問題",13.6],["考慮",12.1],["人生",10.6],["想",6.1],["想法",6.1],["大腦",4.5]]],"neixiang":[94,[["外向",23.4],["害羞",11.7],["性格",11.7],["內斂",7.4],["安靜",5.3],["我",5.3]]],"waixiang":[93,[["內向",26.9],["活潑",19.4],["開朗",18.3],["性格",12.9],["笑",4.3],["話多",4.3]]],"zhuguan":[80,[["客觀",36.3],["意識",8.8],["臆斷",7.5],["偏見",5.0],["思想",5.0],["能動性",5.0]]],"xiangzheng":[79,[["意義",21.5],["圖騰",7.6],["比喻",7.6],["符號",6.3],["代表",5.1],["大象",5.1]]],"chouxiang":[98,[["具體",16.3],["畢卡索",11.2],["藝術",10.2],["梵谷",7.1],["畫",7.1],["具象",6.1]]],"wuyishi":[87,[["潛意識",21.8],["有意識",11.5],["下意識",10.3],["佛洛伊德",8.0],["昏迷",6.9],["動作",5.7]]],"ziwo":[50,[["本我",20.0],["中心",8.0],["意識",8.0],["自己",8.0],["自私",8.0],["實現",6.0]]],"jingyan":[66,[["豐富",18.2],["經歷",12.1],["工作",7.6],["積累",7.6],["人生",4.5],["實踐",4.5]]]};
const OB={"ganjue":"痛、觸覺、好不好、直覺都有人想到。同一個詞裝了好幾件不同的事。","lixing":"對面是「感性」，不是「情感」。也常和思考、數學、邏輯連在一起，所以容易被當成 T。","chuantong":"多半是文化和過節。「糟粕、古板、守舊、封建」加起來約 13%，只占少數。","zhijue":"有兩成是「女人」或「女性」，另有約 14% 是「準確、準、很準、正確」。大眾的直覺帶著性別印象，還被期待要準。","qinggan":"多半想到感情和愛情。榮格說的「賦予價值」，沒有出現在公開的回答裡。","sikao":"多半是遇到問題，或想人生。公開的回答裡沒有提到「概念」。","neixiang":"性格、害羞、自卑都有，多半是社交上的印象。","waixiang":"活潑、開朗、話多，也是社交上的印象。","zhuguan":"「臆斷、偏見、臆測」加起來有 15%。榮格也抱怨過，這個詞聽起來像責備。","xiangzheng":"「符號」也在裡面。榮格則把象徵和符號分開。","chouxiang":"畫、畫家和藝術加起來約四成。先想到的是一種畫風，不是心理功能。","wuyishi":"約 18% 是昏迷、夢遊或睡覺，也就是「沒有知覺」。","ziwo":"最先想到的「本我」是佛洛伊德的用語；「自私、任性、膨脹」加起來有 16%。","jingyan":"多半是做過、累積下來的東西，和工作有關。"};
const LK=[[["ganjue","zhijue",10.0],["ganjue","zhuguan",4.3],["lixing","qinggan",2.9],["lixing","sikao",8.9],["sikao","zhuguan",2.5],["sikao","wuyishi",2.3],["xiangzheng","chouxiang",5.1]],
[['lixing','qinggan'],['lixing','sikao'],['lixing','chuantong'],['feilixing','zhijue'],['feilixing','jingyan'],['qinggan','qingxuhua'],['yixiang','zhijue'],['yixiang','wuyishi'],['yixiang','xiangzheng'],['wuyishi','zhijue'],['neixiang','zhuguan'],['ziwo','wuyishi'],['ziwo','getihua'],['ganjue','qinggan'],['ganjue','zhijue']]];
const RD={qinggan:[['F人/情感主導更情緒化嗎？','/post-2157.html'],['情感功能','/post-1545.html'],['榮格原文：情感功能','/post-1827.html']],
qingxuhua:[['F人/情感主導更情緒化嗎？','/post-2157.html'],['榮格原文：詞條-情緒','/post-1863.html']],
lixing:[['理性類型','/post-1508.html'],['榮格原文：理性類型','/post-1515.html']],
feilixing:[['非理性類型','/post-1522.html'],['既然Se很衝動，那Ni就應該很理性？','/post-2208.html'],['榮格原文：非理性類型','/post-1530.html']],
sikao:[['邏輯功能','/post-1537.html'],['榮格原文：邏輯/思考功能','/post-1820.html']],
ganjue:[['感覺功能','/post-1551.html'],['榮格原文：感覺/感知功能','/post-1833.html']],
zhijue:[['直覺功能','/post-1557.html'],['N人的想象力比較強？','/post-3368.html'],['榮格原文：直覺功能','/post-1839.html']],
chuantong:[['Si是遵循傳統或習慣的意思嗎？','/post-3361.html']],
neixiang:[['I和E與社交內外向有關嗎？','/post-2164.html'],['雙內傾會變得「自閉」嗎？','/post-3870.html'],['內傾類型','/post-1487.html']],
waixiang:[['I和E與社交內外向有關嗎？','/post-2164.html'],['外傾主導代表沒主見、從眾嗎？','/post-2186.html'],['外傾類型','/post-1471.html']],
zhuguan:[['主體與客體是什麼？','/post-1464.html'],['榮格原文：內傾類型','/post-1495.html']],
yixiang:[['榮格原文：詞條-意象','/post-1881.html'],['榮格原文：內傾直覺類型','/post-1735.html']],
xiangzheng:[['榮格原文：詞條-象徵','/post-1962.html']],chouxiang:[['N人比較「抽象」嗎？','/post-3890.html']],
wuyishi:[['簡單比喻：意識與無意識','/metaphor-consciousness-unconscious/'],['榮格原文：詞條-無意識','/post-1980.html']],
ziwo:[['榮格原文：詞條-自我','/post-1917.html'],['榮格原文：詞條-自性/本質我','/post-1953.html']],getihua:[['榮格原文：詞條-個體化','/post-1923.html']],
jingyan:[['非理性類型','/post-1522.html']],toushe:[]};
D.forEach(d=>d.s.forEach((s,i)=>s.j=(JS[d.id]||[]).includes(i)));
/* 平常說法 → 榮格座標。沒列出的義項用自己的功能；out＝不在座標上 */
const PS={ganjue:{3:'amb',4:'af'},qingxuhua:{0:'af',2:'out'},lixing:{0:'out',2:'ra',3:'ra'},chuantong:{0:'ob',3:'out'},zhijue:{1:'amb',3:'out',4:'out'},qinggan:{1:'af',2:'out'},sikao:{1:'out',2:'tn'},feilixing:{0:'out',1:'ir',2:'ir'},neixiang:{0:'out',2:'out'},waixiang:{0:'out'},zhuguan:{0:'out'},yixiang:{0:'out',1:'im',2:'out'},xiangzheng:{0:'out',1:'sy'},chouxiang:{0:'out',3:'al'},wuyishi:{0:'out',1:'out',2:'un'},ziwo:{0:'out',1:'eg',2:'se'},getihua:{0:'out',1:'in'},jingyan:{0:'out',1:'ir'},toushe:{0:'pr',1:'out'}};
const WH={af:'情緒：介於情感和感覺之間，不是功能',ra:'理性弧：邏輯和情感都在內',ir:'非理性弧：直覺和感覺都在內',ob:'在外面，屬於客體那一邊',amb:'要看當時的情況，可能是連著的任何一個',tn:'邏輯和直覺之間',im:'從無意識浮上來',sy:'意識和無意識的交界',al:'四種功能都有',un:'無意識',eg:'意識平面的中心',se:'整顆球',in:'螺旋：一段過程',pr:'從無意識移往客體',out:'不在榮格的座標上'};
/* 平常詞 → [詞條, 義項]（編者整理） */
const AL={第六感:['zhijue',0],靈感:['zhijue',0],預感:['ganjue',2],直覺準:['zhijue',0],邏輯:['sikao',0],推理:['sikao',0],歸納:['sikao',0],思維:['sikao',0],分析:['lixing',1],理智:['lixing',0],冷靜:['lixing',0],感性:['qinggan',1],感情:['qinggan',2],喜歡:['qinggan',0],討厭:['zhijue',2],價值觀:['qinggan',0],重要:['qinggan',0],生氣:['qingxuhua',0],激動:['qingxuhua',0],情緒:['qingxuhua',0],習慣:['chuantong',3],懷舊:['chuantong',4],害羞:['neixiang',0],社恐:['neixiang',0],獨處:['neixiang',2],健談:['waixiang',0],內傾:['neixiang',1],外傾:['waixiang',1],偏見:['zhuguan',0],潛意識:['wuyishi',1],畫面:['yixiang',1],想像:['yixiang',1],夢:['xiangzheng',1],符號:['xiangzheng',0],概念:['chouxiang',1],觸覺:['ganjue',0],疼痛:['ganjue',0],五感:['ganjue',0],聯想:['sikao',1],規律:['jingyan',2],資歷:['jingyan',0],自性:['ziwo',2],本質我:['ziwo',2],自私:['ziwo',0],做自己:['getihua',0]};
const SITE='https://jungian16types.com',rd=(L,h)=>L.length?`<div class="hid"><h3>${h}</h3><ul class="rd">${L.map(([t,u])=>`<li><a href="${SITE+u}" target="_blank" rel="noopener">${t}</a></li>`).join('')}</ul></div>`:'';
const $=i=>document.getElementById(i),net=$('net'),cv=$('c'),cx=cv.getContext('2d'),FN=['T','F','N','S'],K=[...FN,'I','E'],still=matchMedia('(prefers-reduced-motion: reduce)'),E=s=>s.replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
const css=getComputedStyle($('dict')),col=Object.fromEntries([...K,'X'].map(k=>[k,css.getPropertyValue('--'+k).trim()])),nm=k=>k=='X'?'情緒':HB[k][0]+' '+k;
let INK='',RED='',BG='';const theme=()=>{const c=getComputedStyle($('dict'));INK=c.getPropertyValue('--ink').trim();RED=c.getPropertyValue('--op').trim();BG=c.getPropertyValue('--bg').trim()};
/* ---- 類型規則：未分化＝混沌，介於意識與無意識之間；主導、輔助在意識且態度相同；次弱勢、弱勢在無意識且態度相反 ---- */
const OPP={T:'F',F:'T',N:'S',S:'N',I:'E',E:'I'},LO={I:'i',E:'e'},TP={Te:1638,Ti:1693,Fe:1657,Fi:1705,Se:1669,Si:1717,Ne:1681,Ni:1729},RN={d:'主導',a:'輔助',t:'次弱勢',i:'弱勢',u:'未分化',m:'未分化'};
let ty=null,pv=null,dg=null,lk=null,sel=null,msg='',hist=[]; // {a:'I',d:'T',x:'S'|null}
const roleOf=(t,f)=>!t||!t.d?'m':f==t.d?'d':f==OPP[t.d]?'i':!t.x?'u':f==t.x?'a':'t',role=f=>roleOf(pv||ty,f),und=f=>'mu'.includes(role(f));
const att=f=>'da'.includes(role(f))?ty.a:OPP[ty.a],code=f=>und(f)?f:f+LO[att(f)],AT={I:'內傾',E:'外傾'},cd=()=>ty.a+(ty.d||'')+(ty.x||''),cn=()=>ty.d?cd():AT[ty.a];
/* ---- 元件 ---- */
const mk=(c,t,f,p=net)=>{const b=document.createElement('button');b.className=c;b.type='button';b.innerHTML=t;b.addEventListener('click',()=>{if(!b.moved)f()});p.append(b);return b};
let W=0,H=0,cur=null,on=-1,hub=null,ly=0,yaw=-.5,pit=.42,yt=-.5,pt=.42,rot=null,touched=false,vis=false,t0=0;
const hubs=Object.fromEntries(K.map(k=>[k,{k,x:0,y:0,p:null,el:mk('hub','',()=>openHub(k))}]));K.forEach(k=>hubs[k].el.style.background=col[k]);
const GW={ziwo:['自我','主體<span>，意識的中心</span>'],wuyishi:['無意識','沒連上自我'],lixing:['理性','邏輯與情感'],feilixing:['非理性','直覺與感覺'],yixiang:['意象','從無意識浮現'],xiangzheng:['象徵','已知與未知之間'],getihua:['個體化','一段過程'],toushe:['投射','移往客體']};
const wo={};for(const i in GW)wo[i]={id:i,x:0,y:0,el:mk('wd off',GW[i][0]+`<small>${GW[i][1]}</small>`,()=>open(i)),bw:Math.max(GW[i][0].length*21,GW[i][1].replace(/<[^>]*>/g,'').length*13)+8};
wo.self={id:'self',x:0,y:0,bw:50,el:mk('wd off','自性<small>整顆球</small>',()=>open('ziwo',2))};wo.obj={id:'obj',x:0,y:0,bw:94,el:mk('wd ob off','客體<small>外在的人和事物</small>',()=>tap('obj'))};
const eh=mk('eh','',()=>tap('ego'));eh.setAttribute('aria-label','自我，也就是主體。拖到客體，或點選');
const rg=document.createElement('span');rg.className='rg off';rg.textContent='意識';net.append(rg);const dk=document.createElement('span');dk.className='rg off';dk.textContent='不在座標上';net.append(dk);
const ses={};D.forEach(d=>ses[d.id]=d.s.map((s,i)=>({s,i,x:0,y:0,w:(PS[d.id]||{})[i]||s.is[0],el:mk('se off',`<i>${s.j?'榮格':'平常'}</i>${s.t}`,()=>pick(i))})));
const LY=[['全部'],['整體',['self','ziwo','wuyishi','rg']],['功能',['T','F','N','S','lixing','feilixing','ziwo']],['方向',['E','I','obj','ziwo']],['無意識',['wuyishi','yixiang','xiangzheng','toushe','obj']],['個體化',['getihua','xiangzheng','ziwo','self']]];
const LT=[0,['自性是整顆球，自我是意識的中心','自性指一個人全部的心理，包含意識和無意識，所以它是整個範圍，不是球裡的一個點。自我只是「意識」這一面的中心，不等於整個人。','中 438、496、534–535'],
['四種功能，兩道弧','四種功能圍著自我。金色的弧表示同類：理性連起邏輯和情感，非理性連起直覺和感覺，弧頂離兩端一樣遠。紅色虛線表示對立：同一類的兩端互相排斥。','中 468、490、496'],
['內傾和外傾是流向','外傾是能量往客體流出去，內傾是流回主體。它們是方向，不是一個位置，所以畫成箭頭。任何一種功能都可以外傾或內傾。','中 492、505'],
['意識底下的東西','意象從無意識浮上來。象徵連著已知和未知，所以放在交界。投射是自己沒發現，就把內容移到客體上。','中 478、522、536–539、546'],
['個體化是一段過程','個體化不是部位，而是人成為獨特個體的發展過程。榮格說它和「先驗功能」密切相關，並請讀者參照「象徵」，所以螺旋經過象徵。螺旋的路線是示意。','中 502']];
const OUTW=[['chouxiang','四種功能都做得到的動作'],['zhuguan','說的是主體有參與，不是一個部位'],['qingxuhua','是一種狀態，不是功能'],['jingyan','兩種非理性功能運作的根據'],['chuantong','屬於集體的規條，不在個人心理的結構裡']];
/* ---- 立體幾何 ---- */
const G={},CY=.3,DR=Math.sqrt(1-CY*CY),FR=.76,DIR={T:[0,-1],F:[0,1],N:[-1,0],S:[1,0]},RY={d:.7,a:.47,t:-.34,i:-.68,u:.2,m:.2},rr=y=>Math.min(W<560?.74:.66,.76*Math.sqrt(1-y*y)),HY=y=>Math.max(-.7,Math.min(.74,y));
const P3=(x,y,z)=>{const c=Math.cos(yaw),s=Math.sin(yaw),X=x*c+z*s,Z=-x*s+z*c,cp=Math.cos(pit),sp=Math.sin(pit);return{x:G.x+X*G.R,y:G.y-(y*cp-Z*sp)*G.R,z:Z*cp+y*sp}};
const goal=f=>{let y=RY[role(f)];if(dg){if(f==dg.f)y=dg.y;else if(f==OPP[dg.f])y=HY(.2-(dg.y-.2)*1.4)}const q=rr(y);return[DIR[f][0]*q,y,DIR[f][1]*q]};
const V3=f=>hubs[f].p,Q=p=>P3(...p),mid=(...a)=>[0,1,2].map(i=>a.reduce((s,p)=>s+p[i],0)/a.length);
const arch=(k,h,t)=>{const a=V3(k?'N':'T'),b=V3(k?'S':'F'),e=Math.sin(Math.PI*t),u=(1-Math.cos(Math.PI*t))/2;return P3(...[0,1,2].map(i=>a[i]+(b[i]-a[i])*u+(i==1?h*e:0)))};
const hel=t=>{const a=t*Math.PI*3.6-1.2,r=.6*(1-t)+.1;return P3(r*Math.cos(a),-.66+(CY+.6)*t,r*Math.sin(a))};
const qb=(a,c,b,t)=>({x:(1-t)**2*a.x+2*t*(1-t)*c.x+t*t*b.x,y:(1-t)**2*a.y+2*t*(1-t)*c.y+t*t*b.y});
const S0=()=>W<560||G.R<225,SC=()=>S0()?.82:1;
const geo=()=>{const n=W<560;G.R=n?Math.min(W*.425,H*.3):Math.min(W*.33,H*.425);G.x=n?W*.46:G.R<W*.27?W*.5:W*.44;G.y=n?H*.56:H*.515;G.obj={x:n?W-50:W-74,y:n?G.y-G.R-62:G.y-G.R*.66};
 const e=P3(0,CY,0),o=G.obj,dx=o.x-e.x,dy=o.y-e.y,L=Math.hypot(dx,dy),ux=dx/L,uy=dy/L,nx=-uy,ny=ux,b=n?48:60;G.ego=e;
 const up=[{x:e.x-nx*5,y:e.y-ny*5},{x:e.x+dx*.55-nx*b*1.5,y:e.y+dy*.55-ny*b*1.5},{x:o.x-ux*34-nx*12,y:o.y-uy*34-ny*12}],dn=[{x:o.x-ux*34+nx*14,y:o.y-uy*34+ny*14},{x:e.x+dx*.55+nx*b,y:e.y+dy*.55+ny*b},{x:e.x+ux*16+nx*6,y:e.y+uy*16+ny*6}];
 const u=P3(.3,-.5,.3),c={x:Math.min(W-22,G.x+G.R*1.34),y:G.y+G.R*.35},far={x:o.x+6,y:o.y+36};G.pro=[u,c,far];G.E=up;G.I=dn;
 if(ty){const q=ty.d?Q(V3(OPP[ty.d])):P3(.25,-.55,.3),low=[q,{x:Math.min(W-22,G.x+G.R*1.36),y:q.y-10},far];if(ty.a=='I'){G.I=[up[2],up[1],{x:e.x+ux*16,y:e.y+uy*16}];G.E=low}else G.I=[far,low[1],q]}};
/* 義項的位置 */
const at=(o)=>{const f=o.w,n=W<560;if(FN.includes(f)){const p=V3(f);return Q(p)}
 switch(f){case'I':case'E':return qb(...G[f],f=='E'?.36:.72);case'af':return Q(mid(V3('F'),V3('S')).map((v,i)=>i==1?v-.2:v));case'ra':return arch(0,.6,.42);case'ir':return arch(1,.34,.42);
 case'ob':return{x:G.obj.x-(n?16:0),y:G.obj.y+(n?34:52)};case'tn':return Q(mid(V3('T'),V3('N')));case'im':return P3(-.5,-.3,.2);case'sy':return hel(.7);case'al':case'eg':return G.ego;case'amb':return P3(.1,CY+.32,.1);case'un':return P3(0,-.7,0);case'se':return{x:G.x-G.R*.74,y:G.y+G.R*.68};case'in':return hel(.3);case'pr':return qb(...G.pro,.45)}};
const tar=()=>{geo();const n=W<560,A=[],f=(o,p,dy,a,b,m)=>{o.tx=p.x;o.ty=p.y+(dy||0);if(m!==undefined&&!o.hid)A.push({o,a,b,m})},s0=S0(),hr=s0?26:31;$('dict').classList.toggle('sm',s0);
 FN.forEach(k=>f(hubs[k],Q(V3(k)),0,hr,ty?hr+8:hr,0));
 f(hubs.E,qb(...G.E,ty?.5:.62),0,hr,ty?hr+8:hr,0);f(hubs.I,qb(...G.I,ty?.5:.4),0,hr,ty?hr+8:hr,0);
 const tight=n&&pit>.95&&!ly&&!hub&&!cur,mini='lixing feilixing yixiang xiangzheng getihua toushe',ww=(i,p,dy,m=1)=>{const s=s0&&mini.includes(i);f(wo[i],p,dy,s?GW[i][0].length*8.5+2:i=='ziwo'&&s0?22:tight?22:wo[i].bw/2,s?12:tight?14:22,m)};$('dict').classList.toggle('tight',tight);
 ww('lixing',arch(0,.6,.5),n?-26:-20);ww('feilixing',arch(1,.34,.5),-4);ww('ziwo',G.ego,30);ww('wuyishi',P3(0,-.84,0),0);ww('yixiang',P3(-.5,-.3,.2));ww('xiangzheng',hel(.7));ww('getihua',hel(.24));ww('toushe',qb(...G.pro,.42));ww('obj',G.obj,0,0);ww('self',n?{x:G.x-G.R*.86,y:G.y+G.R*.86+14}:{x:G.x-G.R*.98,y:G.y+G.R*.58});
 const c=P3(-.6,CY,.52),d0=P3(0,CY,0);f(rg,{x:d0.x-DR*G.R*.58,y:d0.y-DR*G.R*Math.sin(pit)*.7});let j=0;
 if(cur)ses[cur].forEach((o,i)=>{const mw=n?102:120,lw=Math.min(mw,Math.max(32,o.s.t.length*14.5+4)),two=o.s.t.length*14.5>mw-2;if(o.w=='out'){o.d={x:n?22:26,y:46+j*50};o.tx=n?(o.d.x+lw/2+14):(o.d.x+lw/2+16);o.ty=o.d.y;j++;return}
  o.d=at(o);const same=ses[cur].filter(q=>q.w==o.w).indexOf(o);if(same)o.d=o.w=='ra'?arch(0,.6,.74):{x:o.d.x+same*(n?22:30),y:o.d.y+same*16}
  const isH=K.includes(o.w),b=two?31:21,off=(isH?hr+(ty?14:0):6)+b+3,cost=([cxx,cy])=>{const x=Math.max(lw/2+3,Math.min(W-lw/2-3,o.d.x+cxx)),y=o.d.y+cy;return A.reduce((s,q)=>s+Math.max(0,q.a+lw/2+2-Math.abs(q.o.tx-x))*Math.max(0,q.b+b+2-Math.abs(q.o.ty-y)),0)},sx=lw/2+(isH?hr:10)+4,C=[[0,off],[0,-off],[-sx,0],[sx,0],[-lw/2,off],[lw/2,off],[-lw/2,-off],[lw/2,-off],[0,off+44],[0,-off-44]],cs=C.map((c,i)=>cost(c)+i*25);
  if(!rot){const best=cs.indexOf(Math.min(...cs));if(o.pk===undefined||cs[o.pk]>cs[best]+200)o.pk=best}const ch=C[o.pk||0];f(o,{x:o.d.x+ch[0],y:o.d.y},ch[1],lw/2,b,1)});
 f(dk,{x:n?52:58,y:18});
 for(let q=0;q<36;q++)A.forEach((p,i)=>A.slice(i+1).forEach(r=>{const dx=r.o.tx-p.o.tx,dy=r.o.ty-p.o.ty,ox=p.a+r.a+3-Math.abs(dx),oy=p.b+r.b+1-Math.abs(dy);if(ox<=0||oy<=0)return;const pm=p.m||!r.m,rm=r.m||!p.m,w=pm&&rm?.5:1,hz=ox<oy,k=(hz?ox*(dx<0?-1:1):oy*(dy<0?-1:1))*w*.6,z=hz?'tx':'ty';if(pm)p.o[z]-=k;if(rm)r.o[z]+=k}));
 A.forEach(p=>{p.o.tx=Math.max(p.a+3,Math.min(W-p.a-3,p.o.tx));p.o.ty=Math.max(p.b+2,Math.min(H-p.b-(n&&p.o.pk!==undefined?58:2),p.o.ty))})};
/* ---- 繪圖 ---- */
const lit=(...ids)=>cur?.16:hub?(ids.includes(hub)?1:.18):!ly||ids.some(i=>LY[ly][1].includes(i))?1:.13;
const draw=()=>{const r=devicePixelRatio||1;cx.setTransform(r,0,0,r,0,0);cx.clearRect(0,0,W,H);cx.lineCap='round';
 const R=G.R,I=INK,GO='#d9b566',GR='#a8dcc0';
 const pl=(F,n,c,w,o)=>{cx.strokeStyle=c;cx.lineWidth=w;for(let i=0;i<n;i++){const a=F(i/n),b=F((i+1)/n);cx.globalAlpha=o*((a.z??1)<0?.38:1);cx.beginPath();cx.moveTo(a.x,a.y);cx.lineTo(b.x,b.y);cx.stroke()}},
 path=(p,c,w,o,d)=>{cx.globalAlpha=o;cx.strokeStyle=c;cx.lineWidth=w;cx.setLineDash(d||[]);cx.beginPath();p.forEach((q,i)=>i?cx.lineTo(q.x,q.y):cx.moveTo(q.x,q.y));cx.stroke();cx.setLineDash([])},
 head=(a,b,c,o,z=10)=>{const L=Math.hypot(b.x-a.x,b.y-a.y)||1,u=(b.x-a.x)/L,v=(b.y-a.y)/L;cx.globalAlpha=o;cx.fillStyle=c;cx.beginPath();cx.moveTo(b.x+u*z*.6,b.y+v*z*.6);cx.lineTo(b.x-u*z*.6-v*z*.6,b.y-v*z*.6+u*z*.6);cx.lineTo(b.x-u*z*.6+v*z*.6,b.y-v*z*.6-u*z*.6);cx.fill()},
 sm=(q,n=40)=>Array.from({length:n+1},(_,i)=>qb(...q,i/n));
 const d=P3(0,CY,0),ea=DR*R,eb=Math.max(1,DR*R*Math.sin(pit));
 cx.save();cx.beginPath();cx.arc(G.x,G.y,R,0,7);cx.clip();let g=cx.createLinearGradient(0,d.y,0,G.y+R);g.addColorStop(0,'rgba(0,0,0,.10)');g.addColorStop(1,'rgba(0,0,0,.46)');cx.globalAlpha=1;cx.fillStyle=g;cx.fillRect(G.x-R,G.y-R,2*R,2*R);
 cx.fillStyle=I;cx.globalAlpha=.09;cx.beginPath();cx.moveTo(G.x-R,G.y-R);cx.lineTo(G.x+R,G.y-R);cx.lineTo(G.x+R,d.y);cx.lineTo(d.x+ea,d.y);cx.ellipse(d.x,d.y,ea,eb,0,0,Math.PI);cx.lineTo(G.x-R,d.y);cx.fill();cx.restore();
 cx.globalAlpha=.1;cx.fillStyle=I;cx.beginPath();cx.ellipse(d.x,d.y,ea,eb,0,0,7);cx.fill();
 [-.35,-.7,.72].forEach(y=>pl(t=>{const r=Math.sqrt(1-y*y),a=t*2*Math.PI;return P3(r*Math.cos(a),y,r*Math.sin(a))},56,I,1,.13));
 [0,1,2].forEach(j=>pl(t=>{const a=t*2*Math.PI,b=j*Math.PI/3+.5;return P3(Math.cos(a)*Math.cos(b),Math.sin(a),Math.cos(a)*Math.sin(b))},72,I,1,.10));
 pl(t=>{const a=t*2*Math.PI;return P3(DR*Math.cos(a),CY,DR*Math.sin(a))},72,I,1.4,.5);
 cx.globalAlpha=.35+.5*lit('self');cx.strokeStyle=GO;cx.lineWidth=ly==1||ly==5?3:1.8;cx.beginPath();cx.arc(G.x,G.y,R,0,7);cx.stroke();
 const ax=(a,b,o,one,w=2)=>{const L=Math.hypot(b.x-a.x,b.y-a.y)||1,u=(b.x-a.x)/L,v=(b.y-a.y)/L,q=Math.min(34,L*.3),p={x:a.x+u*q,y:a.y+v*q},s={x:b.x-u*q,y:b.y-v*q};path([p,s],RED,w,o,[7,6]);head(p,s,RED,o,9);if(!one)head(s,p,RED,o,9)};
 {const un=ly||hub||cur?1:Math.max(.12,Math.min(1,(1.02-pit)/.25)),k=ty&&ty.d?.7:1,gl=lit('getihua')*un*k,yl=lit('yixiang')*un*k,has=w=>cur&&ses[cur].some(o=>o.w==w);
  pl(t=>hel(t),80,GR,ly==5?3.4:2,.8*gl);head(hel(.965),hel(1),GR,.9*gl);
  [[-.5,-.12],[-.62,-.2],[-.38,-.18]].forEach(([x,y])=>{const a=P3(x,y,.2),b=P3(x,y+.3,.2);path([a,b],col.N,1.6,.65*yl,[2,5]);head(a,b,col.N,.75*yl,7)});
  const ro=ly==2?1:ty&&ty.d?.5:.7;pl(t=>arch(0,.6,t),40,GO,ly==2?3.4:2.4,.95*(has('ra')?.9:lit('T','F')*ro));pl(t=>arch(1,.34,t),40,GO,ly==2?3.4:2.4,.95*(has('ir')?.9:lit('N','S')*ro));
  const p=sm(G.pro),o=.8*(has('pr')?.9:lit('toushe')*k)*un;path(p,col.N,2,o,[3,6]);head(p[38],p[40],col.N,o,10)}
 const T0=pv||ty,q=k=>Q(V3(k)),fo=cur?.3:1,mixed=FN.filter(und);
 if(mixed.length){cx.save();cx.filter='blur(9px)';mixed.forEach((a,i)=>mixed.slice(i+1).forEach(b=>path([q(a),q(b)],I,W<560?38:54,.13*fo)));cx.restore()}
 if(T0&&T0.d){FN.forEach(k=>{const p=V3(k);if(und(k))return;const a=P3(p[0],CY,p[2]);path([a,Q(p)],I,1.2,.4*fo,[2,4]);cx.globalAlpha=.5*fo;cx.fillStyle=I;cx.beginPath();cx.arc(a.x,a.y,2.4,0,7);cx.fill()});
  const D0=T0.d,U=OPP[D0];ax(q(D0),q(U),.9*fo*(hub&&hub!=D0&&hub!=U?.25:1)*(ly&&ly!=2?.25:1),1,3);if(T0.x)ax(q(T0.x),q(OPP[T0.x]),.7*fo*(hub&&hub!=T0.x&&hub!=OPP[T0.x]?.25:1)*(ly&&ly!=2?.25:1),1,2)}
 else if(ly==2){ax(q('T'),q('F'),.85);ax(q('N'),q('S'),.85)}
 if(!ty&&!cur&&!ly&&!hub){const e=G.ego,o=G.obj,w=(t0/900)%1;path([e,o],I,1.6,.35,[2,8]);[e,o].forEach((c,i)=>{cx.globalAlpha=(1-w)*.8;cx.strokeStyle=GO;cx.lineWidth=2;cx.beginPath();cx.arc(c.x,c.y,(i?34:20)+w*14,0,7);cx.stroke()})}
 if(ty&&!done()&&!cur&&!ly&&!hub&&!dg){const w=still.matches?.4:(t0/1100)%1,gl=still.matches?.5:.45+.25*Math.sin(t0/350);FN.filter(und).forEach(k=>{const h=hubs[k],r0=29*SC();const g2=cx.createRadialGradient(h.x,h.y,r0*.6,h.x,h.y,r0*1.9);g2.addColorStop(0,GO);g2.addColorStop(1,'rgba(217,181,102,0)');cx.globalAlpha=gl;cx.fillStyle=g2;cx.beginPath();cx.arc(h.x,h.y,r0*1.9,0,7);cx.fill();cx.globalAlpha=(1-w)*.9;cx.strokeStyle=GO;cx.lineWidth=2.4;cx.beginPath();cx.arc(h.x,h.y,r0+4+w*14,0,7);cx.stroke();
  const y=h.y-r0-9-(still.matches?3:w*7);cx.globalAlpha=.95*(1-w*.6);cx.lineWidth=2.6;cx.beginPath();cx.moveTo(h.x-6,y);cx.lineTo(h.x,y-6);cx.lineTo(h.x+6,y);cx.stroke()})}
 if(lk){const c=lk.from=='ego'?col.E:col.I,a=lk.from=='ego'?G.ego:G.obj,b=lk.p;path([a,b],c,5,.95);head(a,b,c,1,17)}
 if(sel){const c=sel=='ego'?G.ego:G.obj;cx.globalAlpha=.9;cx.strokeStyle=GO;cx.lineWidth=3;cx.beginPath();cx.arc(c.x,c.y,sel=='ego'?26:42,0,7);cx.stroke()}
 if(dg){[[.7,'主導'],[.47,'輔助'],[.2,'混沌'],[-.68,'壓下去']].forEach(([y,n])=>{if(ty&&ty.d?n!='輔助'&&n!='混沌':n=='輔助')return;const p=P3(DIR[dg.f][0]*rr(y),y,DIR[dg.f][1]*rr(y)),me=Math.abs(dg.y-y)<.13;cx.globalAlpha=me?.95:.45;cx.strokeStyle=I;cx.lineWidth=me?2.4:1.4;cx.setLineDash([4,4]);cx.beginPath();cx.arc(p.x,p.y,W<560?27:34,0,7);cx.stroke();cx.setLineDash([]);cx.fillStyle=I;cx.font=`600 14px "Noto Serif TC",serif`;const rt=p.x<W/2;cx.textAlign=rt?'left':'right';cx.fillText(n,p.x+(rt?1:-1)*(W<560?33:42),p.y+5)})}
 cx.globalAlpha=cur?.7:lit('ziwo');g=cx.createRadialGradient(G.ego.x,G.ego.y,1,G.ego.x,G.ego.y,22);g.addColorStop(0,'#fff6d8');g.addColorStop(.35,GO);g.addColorStop(1,'rgba(217,181,102,0)');cx.fillStyle=g;cx.beginPath();cx.arc(G.ego.x,G.ego.y,22,0,7);cx.fill();
 ['E','I'].forEach(k=>{if(!ty&&!cur&&ly!=3&&!hub)return;const p=sm(G[k]),c=!ty||k==ty.a,o=(c?.92:.85)*(ty?(cur?.35:hub&&hub!=k?.3:ly&&ly!=3?.3:1):Math.max(lit(k),cur&&ses[cur].some(o=>o.w==k)?.9:0));path(p,col[k],ty?(c?4.5:2.6):ly==3?4:2.6,o,c?0:[4,7]);head(p[38],p[40],col[k],o,c&&ty?15:13)});
 if(cur)ses[cur].forEach((o,i)=>{const f=on<0||on==i?1:.25,k=o.w,c=FN.includes(k)||k=='I'||k=='E'?col[k]:k=='out'?null:GO;
  if(k!='out'||on==i)o.s.rel.forEach(q=>{if(!FN.includes(q[0]))return;const h=hubs[q[0]];path(sm([o.d,{x:(o.d.x+h.x)/2+14,y:(o.d.y+h.y)/2-14},h],20),col[q[0]],2,.8*f,[1,6])});
  if(on==i){cx.globalAlpha=.9;cx.strokeStyle=c||I;cx.lineWidth=2;cx.beginPath();cx.arc(o.d.x,o.d.y,K.includes(k)?(W<560?30:36):14,0,7);cx.stroke()}
  if(K.includes(k))return;cx.globalAlpha=f;cx.beginPath();cx.arc(o.d.x,o.d.y,6.5,0,7);cx.fillStyle=c||BG;cx.fill();cx.strokeStyle=c?BG:I;cx.lineWidth=1.8;cx.stroke()});
 cx.globalAlpha=1};
const all=()=>[...K.map(k=>hubs[k]),...Object.values(wo),...(cur?ses[cur]:[])];
const step=t=>{const dt=Math.min(50,t-t0);t0=t;const e=still.matches?1:1-Math.exp(-dt/150),e2=still.matches?1:1-Math.exp(-dt/70);
 if(!rot&&!touched&&!ty&&!lk&&!cur&&!still.matches)yt=-.5+Math.sin(t/4200)*.16;yaw+=(yt-yaw)*(rot?1:e);pit+=(pt-pit)*(rot?1:e);
 FN.forEach(k=>{const g=goal(k),p=hubs[k].p;g.forEach((v,i)=>p[i]+=(v-p[i])*e)});
 tar();all().forEach(o=>{if(o.nw||o.x===undefined){o.x=o.tx;o.y=o.ty;o.nw=0}else{o.x+=(o.tx-o.x)*e2;o.y+=(o.ty-o.y)*e2}});
 const sc=SC(),un=ly||hub||cur?1:Math.max(0,Math.min(1,(1.02-pit)/.25));
 K.forEach(k=>{const h=hubs[k],z=sc*(FN.includes(k)?{d:1.16,a:1,t:.92,i:.92}[role(k)]||.96:1);h.el.style.transform=`translate(${h.x-29}px,${h.y-29}px) scale(${z})`;h.el.style.setProperty('--k',1/z)});
 for(const i in wo){const w=wo[i];w.el.style.transform=`translate(${w.x}px,${w.y}px) translate(-50%,-50%)`;if('wuyishi yixiang xiangzheng getihua toushe'.includes(i)){w.el.style.opacity=un<1?un:'';w.el.style.pointerEvents=un<.5?'none':''}}
 eh.style.transform=`translate(${G.ego.x-27}px,${G.ego.y-27}px)`;
 if(cur)ses[cur].forEach(o=>o.el.style.transform=o.w=='out'?`translate(${o.x}px,${o.y}px) translate(-50%,-50%)`:`translate(${o.x}px,${o.y}px) translate(-50%,-50%)`);
 [rg,dk].forEach(o=>o.style.transform=`translate(${o.tx}px,${o.ty}px) translate(-50%,-50%)`);draw();if(vis)requestAnimationFrame(step)};
/* ---- 狀態 ---- */
const cd2=()=>`${AT[ty.a]}${HB[ty.d][0]}・${HB[ty.x][0]}輔助（${cd()}）`;
const klass=()=>{FN.forEach(k=>hubs[k].el.classList.toggle('fx',FX(k)));theme();$('dict').classList.toggle('ty',!!ty);$('dict').classList.toggle('lkd',done());const T0=pv||ty;
 K.forEach(k=>{const h=hubs[k],r=role(k),fn=FN.includes(k);h.el.innerHTML=fn?HB[k][0]+'<br>'+code(k)+(und(k)?'':`<span>${RN[r]}</span>`):HB[k][0]+(ty?`<span>${k==ty.a?'意識':'無意識'}</span>`:'<br>'+k);
  const low=ty&&(fn?'ti'.includes(r):k!=ty.a),gone=!fn&&!ty&&!cur&&ly!=3&&hub!=k,rel=cur?ses[cur].some((o,i)=>(on<0||on==i)&&(o.w==k||(o.w!='out'||on==i)&&o.s.rel.some(q=>q[0]==k))):hub?hub==k:!ly||LY[ly][1].includes(k);h.hid=gone;h.el.className='hub'+(fn?' fn':'')+(low?' low':'')+(gone?' off':rel?'':' dim')});
 for(const i in wo){const w=wo[i],hide=cur&&!['self','obj'].includes(i),rel=cur?0:hub?['lixing','feilixing'].includes(i)&&V[i][1][2][hub]:!ly||LY[ly][1].includes(i);w.hid=hide;w.el.className='wd'+(i=='obj'?' ob':'')+(i=='ziwo'?' zw':'lixing feilixing yixiang xiangzheng getihua toushe'.includes(i)?' mi':'')+(hide?' off':rel?'':' dim')}
 for(const i in ses)ses[i].forEach((o,j)=>{const s=i==cur;if(s&&o.el.classList.contains('off'))o.nw=1;o.el.className='se'+(o.s.j?' j':'')+(o.w=='out'?' ou':'')+(s?on<0||on==j?'':' dim':' off')});
 rg.className='rg'+(cur||hub||ly>1?' dim':'');dk.className='rg'+(cur&&ses[cur].some(o=>o.w=='out')?'':' off');
 $('lay').hidden=!!cur;$('lay').innerHTML=LY.map((l,i)=>`<button type="button" data-l="${i}" aria-pressed="${ly==i&&!hub}">${l[0]}</button>`).join('');
 $('vw').innerHTML=[['側看',.06],['斜看',.42],['俯看',1.35]].map(([n,p])=>`<button type="button" data-p="${p}" aria-pressed="${Math.abs(pt-p)<.15}">${n}</button>`).join('');
 $('un').disabled=!hist.length;$('rs').disabled=!ty;$('tp').value=ty?cd():'';
 const St=ty?ty.d?ty.x?3:2:1:0;$('hint').hidden=!!cur||!!hub||!!ly;$('hint').innerHTML=msg||[sel?(sel=='ego'?'已選自我。再點<b>客體</b>，連成外傾。':'已選客體。再點<b>自我</b>，連成內傾。'):'<b>第 1 步</b>從<b>自我</b>拖到<b>客體</b>是外傾；反過來拖是內傾。',`<b>第 2 步</b>抓住一種功能往上拉，讓它分化成主導。`,`<b>第 3 步</b>主導已固定。再拉起旁邊一種，當作輔助，也可以停在這裡。`,St==3&&`<b>${cd2()}</b>位置已固定，可以隨便轉動。想調整就按<b>重來</b>。`][St];$('hint').className=msg?'wa':'';
 $('back').hidden=!cur&&!hub;$('back').textContent=ty?'回到'+cn():'回到全圖';
 $('key').innerHTML=cur?'圓圈：這個意思的位置。<br>點線：有關，但不等於。':ty?(ty.d?(ty.x?'拖哪裡都能轉動。<br>':'')+'高：有意識。低：無意識。<br>紅線：壓住對立的功能。':'四種功能一片混沌，<br>介於意識和無意識之間。'):'拖曳空白處可以轉動。<br>功能圓球可以上下拉。'};
const assoc=id=>{const a=AS[id];if(!a)return'';return`<div class="as"><h3>大眾看到這個詞，想到什麼</h3><ul>${a[1].map(([w,p])=>`<li><span>${w}</span><i style="--p:${p/40*100}%"></i><b>${Math.round(p)}%</b></li>`).join('')}</ul><p>${OB[id]}</p><p class="ref">只列前六名。依公開的 ${a[0]} 筆回答計算（SWOW-ZH）；解讀是編者寫的。</p></div>`};
const where=o=>{const k=o.w;if(FN.includes(k))return nm(k)+(ty?und(k)?'（還沒分化，介於意識和無意識之間）':`（${cd()} 的${RN[role(k)]}功能，在${'da'.includes(role(k))?'意識':'無意識'}）`:'');if(k=='I'||k=='E')return nm(k)+'：'+(k=='I'?'流回主體':'流向客體');return WH[k]};
const TX=()=>{if(!ty.d)return TA();const {a,d,x}=ty,u=OPP[d],o=OPP[a],m=FN.filter(k=>k!=d&&k!=u),row=(r,f,t)=>`<li><b>${r}</b><span><i class="dot" style="background:${col[f]}"></i>${AT[att(f)]}${HB[f][0]} ${code(f)}<small>${t}</small></span></li>`;
 return`<h2>${AT[a]}${HB[d][0]}類型<small class="cd">${cd()}</small></h2><p class="mis">${x?`主導和輔助都已經分化，在意識這一面。`:'主導已經分化，旁邊兩種功能還是混沌的。'}</p><ul class="lg ro">${row('主導',d,'分化程度最高，最有意識')}${x?row('輔助',x,'重要性次於主導，為主導服務')+row('次弱勢',OPP[x],'在無意識裡，離意識較近'):`<li><b>未分化</b><span>${m.map(f=>`<i class="dot" style="background:${col[f]}"></i>${HB[f][0]}`).join('、')}<small>一片混沌，介於意識和無意識之間，還不能單獨運作</small></span></li>`}${row('弱勢',u,'被主導壓得最深')}</ul>
 <h3>${AT[o]}從無意識${o=='E'?'冒出去':'流回來'}</h3><p class="mis">意識是${AT[a]}，無意識就以${AT[o]}來補償。所以圖上${AT[a]}的實線連著自我，${AT[o]}的虛線連著最深處的${HB[u][0]}。</p>${x?'':`<p class="mis">這兩種功能較不分化，所以偏向${AT[o]}，和主導相反。冒出來的可能不固定，有時是${HB[m[0]][0]}，有時是${HB[m[1]][0]}。</p><p class="mis">想看輔助分化之後的樣子，把${HB[m[0]][0]}或${HB[m[1]][0]}往上拉到輔助的高度。</p>`}
 <p class="ref">依據：無意識的態度與意識相反（${a=='I'?'中 440、465':'中 399–400'}）；主導、輔助與對立（德 570–572；中 468–469）；${x?'':`較不分化的功能態度與主導相反（${a=='I'?'德 540；中 449，談的是內傾思考型':'德 469；中 402'}）；`}未分化的功能會混在一起（中 484–485）；劣勢功能（中 514）。</p>
 <p class="ref">「次弱勢」這個名稱和「輔助與主導態度相同」是本站的整理，不是榮格的原句。${x?'榮格描述過類似次弱勢的情形：意識是思考配感覺時，無意識是直覺配情感，情感被壓得比直覺深（德 572；中 469）。':''}${x?'輔助功能在德文原文是「相對有意識」（德 572），1923 年的英譯本誤作「相對無意識」。中譯本另外把它寫成「劣勢功能」，德文只說「次要」。':'榮格談輔助功能時，說的是已經成形的類型（德 570、572）；後來他也說，主導旁邊有一種或兩種只有部分分化的輔助功能（全集 9 卷上，§431）。把「輔助還沒分化」當成一個階段，並說兩種可能輪流出現，是本站的推論。'}高低只表示順序，不是測量值。</p>`+rd([[`${AT[a]}${HB[d][0]}類型`,`/post-${TP[code(d)]}.html`],['意識與功能的分化過程','/post-1568.html'],['關於輔助功能的內外傾態度','/post-3290.html'],...(x?[['次弱勢功能是什麼？','/post-3298.html']]:[]),['功能對軸與弱勢功能','/post-3253.html']],'站內文章')};
const TA=()=>{const a=ty.a,o=OPP[a];return`<h2>${AT[a]}態度<small class="cd">還沒有形成類型</small></h2><p class="mis">有${AT[a]}的傾向，但還沒有一種功能長期占主導，所以不能叫「類型」。</p><ul class="lg ro"><li><b>態度</b><span>${AT[a]}<small>無意識以${AT[o]}補償</small></span></li><li><b>功能</b><span>都還沒分化<small>一片混沌，介於意識和無意識之間</small></span></li></ul><p class="mis">抓住一種功能往上拉，看它升到意識、把對面壓下去。往下壓也行，對面會自己升起來。</p>
 <p class="ref">依據：某種功能要習慣性地占優勢，才形成類型（德 19、605、670；中 545）。兩種功能發展程度相同時，榮格說那不是已分化的類型；功能同樣有意識也同樣無意識，是原始心智狀態的特徵（德 571；中 468）。</p><p class="ref">把這個狀態單獨畫成一張圖，是本站依以上兩處整理的。</p>`+rd([[AT[a]+'類型',HB[a][5]],['意識與功能的分化過程','/post-1568.html'],['榮格原文：詞條-類型','/post-1974.html'],['榮格原文：詞條-分化','/post-1896.html']],'站內文章')};
const chips=()=>`<div class="hid"><h3>查一個詞在哪裡</h3><div class="lk">${D.map(d=>`<button data-w="${d.id}">${d.w}</button>`).join('')}</div></div>`;
const side=()=>{let h='';
 if(cur){const d=D.find(d=>d.id==cur),L=ses[cur],c=LK[1].filter(p=>p.includes(cur)).map(p=>D.find(x=>x.id==(p[0]==cur?p[1]:p[0]))),v=V[cur];
  const card=o=>`<div class="card${on==o.i?' on':''}" id="s${o.i}"><h3>${o.s.t}</h3><p class="eg">「${o.s.e}」</p><p class="wh"><span class="is${K.includes(o.w)?'':' x'}" style="background:${K.includes(o.w)?col[o.w]:''}">位置</span>${where(o)}</p><ul>${o.s.rel.filter(r=>r[0]!='X').map(r=>`<li><b style="color:${col[r[0]]}">${nm(r[0])}</b>${r[1]}</li>`).join('')}</ul><p class="ref">依據：${o.s.r}</p></div>`,part=(j,t)=>{const q=L.filter(o=>!!o.s.j==j).map(card).join('');return q?`<h3 class="sec">${t}</h3>`+q:''};
  h=`<h2>${d.w}</h2><dl class="cmp"><dt>平常</dt><dd>${AS[cur]?'最先想到'+AS[cur][1].slice(0,3).map(x=>'「'+x[0]+'」').join('')+'。':v[0][0]+'。'+v[0][1]+'（編者草稿）'}</dd><dt>榮格</dt><dd>${v[1][0]}。${v[1][1]}</dd></dl>`+part(false,'平常的說法，在榮格座標的哪裡')+part(true,'榮格自己的定義')+assoc(cur)+`<div class="hid"><h3>這個詞藏著什麼期許？</h3><p>${d.hid[0]}</p><h3>這是誰的標準？</h3><p>${d.hid[1]}</p><p class="ref">以上兩題是編者詮釋。</p></div>`+rd(RD[cur],'站內文章')+(c.length?`<div class="hid"><h3>在榮格那裡，和這些詞有關</h3><div class="lk">${c.map(x=>`<button data-w="${x.id}">${x.w}</button>`).join('')}</div></div>`:'')}
 else if(hub){const fn=FN.includes(hub),L=D.flatMap(d=>ses[d.id].filter(o=>o.w==hub).map(o=>({d,o}))),c=ty&&fn&&!und(hub)?code(hub):'';
  h=`<h2 style="color:${col[hub]}">${ty&&fn&&!und(hub)?AT[att(hub)]+HB[hub][0]+' '+c:nm(hub)}</h2><p class="mis">${HB[hub][4]}</p>${ty?`<p class="mis">在${ty.d?' '+cd()+' ':cn()}裡，${fn?und(hub)?'它還沒分化，混在一起，介於意識和無意識之間。':`它是${RN[role(hub)]}功能，位於${'da'.includes(role(hub))?'意識':'無意識'}。`:hub==ty.a?'這是意識的態度。':'這是無意識的態度，用來補償意識。'}</p>`:''}${rd(c?[[AT[att(hub)]+HB[hub][0]+'類型',`/post-${TP[c]}.html`],...HB[hub][6]]:HB[hub][6],'站內文章')}<h3 style="margin-top:18px">落在這裡的平常說法</h3>`+L.map(({d,o})=>`<button class="row" data-w="${d.id}" data-s="${o.i}"><b>${d.w}</b>${o.s.t}</button>`).join('')}
 else if(ty&&!ly)h=TX()+chips();
 else h=(ly?`<h2>${LT[ly][0]}</h2><p class="mis">${LT[ly][1]}</p><p class="ref">依據：${LT[ly][2]}</p>`+(ly==1||ly==5?rd([['榮格原文：詞條-自性/本質我','/post-1953.html'],['榮格原文：詞條-自我','/post-1917.html'],...(ly==5?[['榮格原文：詞條-個體化','/post-1923.html']]:[])],'站內文章'):''):`<h2>煉一顆自己的球</h2><ol class="st"><li><b>連接自我和客體</b>從自我拖到客體，能量往外流，是外傾。從客體拖到自我，能量往內流，是內傾。</li><li><b>拉起一種功能</b>四種功能本來混沌一片。拉上去的分化成主導，對面的會被壓下去。</li><li><b>再拉起旁邊一種</b>成為輔助。完成後位置會固定，可以隨便轉角度；按「重來」才能再調整。</li></ol><p class="ref">不方便拖曳的話，也可以點自我和客體連線，選住功能後按上下鍵，或從選單直接挑類型。這不是人格測驗。</p><h3 style="margin-top:16px">怎麼看這張圖</h3><ul class="lg"><li><b>整顆球</b>自性，全部的心理</li><li><b>平面以上</b>意識，自我在中心</li><li><b>平面以下</b>無意識</li><li><b>金色弧線</b>理性、非理性</li><li><b>螺旋</b>個體化，經過象徵</li></ul>`)+chips()+(ly?'':`<div class="hid"><h3>沒放進模型的詞</h3><p class="ref">它們不是心理的部位，硬放會誤導。點開仍可以看各種意思落在哪裡。</p>${OUTW.map(([i,t])=>`<button class="row" data-w="${i}"><b>${D.find(d=>d.id==i).w}</b>${t}</button>`).join('')}</div>`)+`<p class="ref" style="margin-top:14px">模型是本站依《心理類型》的定義畫的示意圖，不是榮格畫的。</p>`;
 $('body').innerHTML=h};
const upd=()=>{klass();side();kick()},setH=h=>history.replaceState(null,'',h?'#'+h:location.pathname+location.search);
const clear=()=>{cur=hub=null;on=-1};
const toCard=()=>{const p=$('pan'),c=on>=0&&$('s'+on);if(!c)return;if(p.scrollHeight>p.clientHeight+4)p.scrollTop=c.offsetTop-20};
const open=(id,s=-1)=>{if(!ses[id])return;cur=id;on=s;hub=null;ly=0;upd();setH(id);$('pan').scrollTop=0;toCard()};
const openHub=k=>{const same=hub==k;cur=null;on=-1;hub=same?null:k;upd();setH(ty?cd():'');$('pan').scrollTop=0};
const pick=i=>{on=on==i?-1:i;klass();side();toCard();kick()};
const same=(a,b)=>(a?a.a+a.d+a.x:'')==(b?b.a+b.d+b.x:'');
const setT=(n,nh)=>{if(!nh&&!same(n,ty))hist.push(ty&&{...ty});ty=n;pv=null;sel=null;msg='';ly=0;clear();if(!ty)touched=false;upd();setH(ty?cd():'');$('pan').scrollTop=0};
let mt=0;const say=t=>{msg=t;klass();clearTimeout(mt);mt=setTimeout(()=>{msg='';klass()},2600)};
const join=a=>setT({a,d:ty?ty.d:null,x:ty?ty.x:null});
const LK_='已經分化完成，位置固定了。想調整就按<b>重來</b>。',tap=k=>{if(done()){if(k=='ego')return open('ziwo');return say(LK_)}if(cur||hub||ly){clear();ly=0;upd()}if(sel&&sel!=k)return join(sel=='ego'?'E':'I');sel=sel==k?null:k;klass();kick()};
/* 拉到高度 y 放手，會變成什麼 */
const FX=f=>!!(ty&&ty.d&&(f==ty.d||f==OPP[ty.d])),FX_='主導已經分化，位置固定了。現在只能拉旁邊兩種，想換主導就按<b>重來</b>。'; // 第 3 步：主導和弱勢不再移動
const res=(f,y)=>{if(!ty)return null;const {a,d,x}=ty;if(!d)return y>.42?{a,d:f,x:null}:y<-.1?{a,d:OPP[f],x:null}:{...ty};
 return !FX(f)&&y>.33?{a,d,x:f}:{...ty}}; // 只能成為輔助，或維持未分化
const key=(f,up)=>{if(done())return say(LK_);if(!ty)return say('先連接<b>自我</b>和<b>客體</b>。');if(FX(f))return say(FX_);const r=role(f),y=up?{m:.7,u:.47}[r]:{m:-.5}[r];if(y!==undefined){const had=document.activeElement;setT(res(f,y));had&&had.focus()}};
FN.forEach(k=>hubs[k].el.addEventListener('keydown',e=>{if(e.key=='ArrowUp'||e.key=='ArrowDown'){e.preventDefault();key(k,e.key=='ArrowUp')}}));
const on2=(id,f)=>$(id).addEventListener('click',e=>{const b=e.target.closest('button');if(b)f(b.dataset)});
$('un').addEventListener('click',()=>{if(hist.length)setT(hist.pop(),1)});$('rs').addEventListener('click',()=>setT(null));
$('tp').innerHTML='<option value="">直接選類型</option>'+['I','E'].map(a=>`<optgroup label="${AT[a]}"><option value="${a}">${AT[a]}，未形成類型</option>`+FN.map(d=>[null,...FN.filter(k=>k!=d&&k!=OPP[d])].map(x=>`<option value="${a+d+(x||'')}">${AT[a]}${HB[d][0]}${x?'・'+HB[x][0]+'輔助':'，輔助未分化'}</option>`).join('')).join('')+'</optgroup>').join('');
$('tp').addEventListener('change',()=>{const v=$('tp').value;setT(v?{a:v[0],d:v[1]||null,x:v[2]||null}:null)});
on2('lay',d=>{ly=+d.l;clear();pt=ly==2?(W<560?.46:.62):ly?.36:.42;upd();$('pan').scrollTop=0});on2('vw',d=>{pt=+d.p;touched=true;klass();kick()});
$('back').addEventListener('click',()=>{clear();$('q').value='';upd();setH(ty?cd():'')});
$('pan').addEventListener('click',e=>{const b=e.target.closest('[data-w]');if(b){open(b.dataset.w,b.dataset.s===undefined?-1:+b.dataset.s);if(innerWidth<960)net.scrollIntoView({block:'start'})}});
$('ql').innerHTML=[...D.map(d=>d.w),...Object.keys(AL)].map(w=>`<option value="${w}">`).join('');
$('q').addEventListener('input',()=>{const v=$('q').value.trim();if(!v){clear();return upd()}
 const d=D.find(d=>d.w==v);if(d)return open(d.id);if(AL[v])return open(...AL[v]);const p=D.find(d=>d.w.includes(v));if(p)return open(p.id);
 const a=Object.keys(AL).find(k=>v.includes(k)||v.length>1&&k.includes(v));if(a)return open(...AL[a]);
 for(const x of D){const i=x.s.findIndex(s=>(s.t+s.e).includes(v));if(i>=0)return open(x.id,i)}
 const q=D.find(d=>v.includes(d.w));if(q)return open(q.id);clear();upd();$('body').insertAdjacentHTML('afterbegin',`<p class="mis"><b>「${E(v)}」尚未收錄。</b></p>`)});
net.addEventListener('pointerdown',e=>{if(e.target.closest('#vw,#back')||e.button)return;const el=e.target.closest('button'),bx=net.getBoundingClientRect(),pt0={x:e.clientX-bx.left,y:e.clientY-bx.top},sx=e.clientX,sy=e.clientY,y0=yaw,p0=pit,ms=e.pointerType=='mouse';if(el)el.moved=false;
 const L=done(),f0=!L&&el&&FN.find(k=>hubs[k].el==el),hold=f0&&FX(f0),f=hold?null:f0,lf=L?null:el==eh?'ego':el==wo.obj.el?'obj':null,fy=f?V3(f)[1]:0,near=(p,q,r)=>Math.hypot(p.x-q.x,p.y-q.y)<r;let go1=0;
 const mv=v=>{const dx=v.clientX-sx,dy=v.clientY-sy;if(!go1&&Math.hypot(dx,ms||f||lf?dy:0)<6)return;if(!go1){go1=1;touched=true;if(el)el.moved=true;if(hold)say(FX_);if(f||lf){if(cur||hub||ly){clear();ly=0;upd()}sel=null}}
  if(lf){lk={from:lf,p:{x:pt0.x+dx,y:pt0.y+dy}};return kick()}
  if(f){if(!ty){if(!msg)say('先連接<b>自我</b>和<b>客體</b>，功能才能分化。');return}const hy=HY(fy-dy/(G.R*Math.max(.55,Math.cos(pit))));dg={f,y:ty.d?Math.max(RY.u,Math.min(RY.a,hy)):hy};const n=res(f,dg.y);if(!same(n,pv||ty)){pv=n;klass()}return kick()}
  rot=1;yt=y0+dx/170;if(ms)pt=Math.max(.02,Math.min(1.5,p0+dy/220));kick()},
 up=v=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up);removeEventListener('pointercancel',up);if(lk){const a=lk.from=='ego'?near(lk.p,G.obj,64):near(lk.p,G.ego,58);const k=lk.from;lk=null;if(a&&v.type=='pointerup')join(k=='ego'?'E':'I');else say(k=='ego'?'要拖到<b>客體</b>才會連上。':'要拖到<b>自我</b>才會連上。')}
  if(dg){const n=pv;dg=null;pv=null;if(n&&v.type=='pointerup'&&!same(n,ty))setT(n);else klass()}if(rot){rot=null;klass()}kick()};
 addEventListener('pointermove',mv);addEventListener('pointerup',up);addEventListener('pointercancel',up)});
const done=()=>!!(ty&&ty.d&&ty.x);
const kick=()=>{if(!vis){vis=true;requestAnimationFrame(step)}};
new IntersectionObserver(e=>{if(e[0].isIntersecting)kick();else vis=false}).observe(net);
const size=()=>{const w=net.clientWidth,h=net.clientHeight;if(!w||w==W&&h==H)return;W=w;H=h;const r=devicePixelRatio||1;cv.width=W*r;cv.height=H*r;all().forEach(o=>o.nw=1)};new ResizeObserver(()=>{size();kick()}).observe(net);
const go=()=>{const h=decodeURIComponent(location.hash.slice(1)),m=/^([IE])(?:([TFNS])([TFNS])?)?$/.exec(h);if(m&&(!m[3]||m[3]!=m[2]&&OPP[m[2]]!=m[3]))setT({a:m[1],d:m[2]||null,x:m[3]||null});else if(ses[h])open(h);else upd()};
addEventListener('hashchange',go);FN.forEach(k=>hubs[k].p=goal(k));size();
new MutationObserver(()=>{klass();kick()}).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});go();
}
