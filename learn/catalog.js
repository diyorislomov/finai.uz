/* FinAI Learn catalogue.
   Add a lesson: copy one object in LESSONS, give it a unique id, set status:"live".
   Text can be "plain" or {en:"...", uz:"..."}.
   Slides: {theme:"sage|cream|ink", k:"kicker", h:"Title with <em>accent</em>", p:"text", items:[...], big:"84%"}
           Optional on text slides: src:"stat.uz, 2026" -> small "Source: ..." footnote at the bottom.
           or {media:"image", src:"slides/my-deck/1.png"} or {media:"embed", src:"https://docs.google.com/presentation/d/.../embed"}
   Whole deck from Google Slides / Canva / PDF: deck:"https://...embed-url" (shown full size).
   tool: id of an interactive registered in tools.js (window.FINAI_TOOLS, e.g. "inflation"), or leave out.
   quiz: [{q, o:[options], a:index of right option, why}] */
window.FINAI_FEATURED="inflation-100k"; /* Lesson of the week: id of a live lesson (falls back to the first live lesson) */
window.FINAI_TRACKS=[
 {id:"finance",icon:"💰",color:"#1E3324",bg:"#e6eee3",name:{en:"Finance & Accounting",uz:"Moliya va buxgalteriya"},desc:{en:"Money, markets, ACCA-level accounting, explained with real Uzbek numbers.",uz:"Pul, bozorlar va ACCA darajasidagi buxgalteriya: O'zbekistonning real raqamlari bilan."},
  modules:[{id:"money",name:{en:"How money works",uz:"Pul qanday ishlaydi"}},{id:"acc",name:{en:"Accounting foundations",uz:"Buxgalteriya asoslari"}},{id:"invest",name:{en:"Investing basics",uz:"Investitsiya asoslari"}}]},
 {id:"data",icon:"📊",color:"#8A6A1E",bg:"#f3e7c7",name:{en:"Data Science",uz:"Data Science"},desc:{en:"Statistics and Python thinking that reveal what numbers hide.",uz:"Raqamlar ortida nima yashiringanini ko'rsatadigan statistika va Python fikrlashi."},
  modules:[{id:"stats",name:{en:"Statistics that bite",uz:"Hayotiy statistika"}},{id:"py",name:{en:"Python for data",uz:"Data uchun Python"}}]},
 {id:"ml",icon:"🤖",color:"#4f7359",bg:"#dfe9e1",name:{en:"Machine Learning & AI",uz:"Machine Learning va AI"},desc:{en:"How models learn, how ChatGPT reads, and where AI fails.",uz:"Modellar qanday o'rganadi, ChatGPT qanday o'qiydi va AI qayerda adashadi."},
  modules:[{id:"llm",name:{en:"How language models work",uz:"Til modellari qanday ishlaydi"}},{id:"core",name:{en:"Core ML ideas",uz:"ML asosiy g'oyalari"}}]}
];
window.FINAI_LESSONS=[
 {id:"inflation-100k",track:"finance",module:"money",status:"live",mins:8,xp:50,
  title:{en:"Why your cash shrinks",uz:"Naqd pulingiz nega kichrayadi"},
  desc:{en:"100,000 so'm in 2020 vs today, and why switching to dollars wasn't enough.",uz:"2020-yildagi 100 000 so'm va bugun: dollarga o'tish nega yetarli bo'lmadi."},
  slides:[
   {theme:"ink",k:{en:"Lesson 1 · How money works",uz:"1-dars · Pul qanday ishlaydi"},h:{en:"Your money is <em>shrinking</em>",uz:"Pulingiz <em>kichraymoqda</em>"},p:{en:"Not the number on the note, but what it buys.",uz:"Pul ustidagi raqam emas, u bilan sotib oladigan narsalar."}},
   {k:"January 2020",h:{en:"You hide <em>100,000</em> so'm",uz:"Siz <em>100 000</em> so'm yashirasiz"},p:{en:"Under the mattress. Safe, right?",uz:"Matras ostiga. Xavfsiz, shundaymi?"}},
   {theme:"cream",k:"stat.uz · CPI",big:"+84%",p:{en:"Official prices, Dec 2019 to Oct 2026.",uz:"Rasmiy narxlar, 2019-yil dekabr – 2026-yil oktabr."}},
   {k:{en:"Same shopping today",uz:"Bugun xuddi shu xaridlar"},big:"184,176",p:{en:"so'm. Your 100,000 now buys only 54,296 worth.",uz:"so'm. 100 000 so'mingiz endi faqat 54 296 so'mlik narsa oladi."}},
   {theme:"cream",k:{en:"The dollar plan",uz:"Dollar rejasi"},h:{en:"$10.52 in 2020 = <em>127,491</em> so'm today",uz:"2020-yilda $10.52 = bugun <em>127 491</em> so'm"},p:{en:"Better, but still 56,685 short of 184,176.",uz:"Yaxshiroq, lekin 184 176 ga hali 56 685 yetmaydi."}},
   {theme:"ink",k:{en:"The lesson",uz:"Xulosa"},h:{en:"Cash that sits, <em>shrinks</em>",uz:"Turib qolgan pul <em>kichrayadi</em>"},items:[{en:"Inflation is a quiet tax on idle cash.",uz:"Inflyatsiya ishlamay turgan pulga yashirin soliq."},{en:"Compare any return with inflation, not with zero.",uz:"Har qanday daromadni noldan emas, inflyatsiyadan solishtiring."},{en:"Currency swaps protect only part of the value.",uz:"Valyutaga o'tish qiymatning faqat bir qismini saqlaydi."}]}
  ],
  tool:"inflation",
  quiz:[
   {q:{en:"Prices rose 84% since 2020. What does 100,000 so'm from 2020 buy today?",uz:"2020-yildan beri narxlar 84% oshdi. 2020-yildagi 100 000 so'm bugun qancha narsa oladi?"},o:["100,000","84,000","54,296","16,000"],a:2,why:{en:"100,000 ÷ 1.84 ≈ 54,296. Divide by the price index, don't subtract the percent.",uz:"100 000 ÷ 1,84 ≈ 54 296. Foizni ayirmang, narx indeksiga bo'ling."}},
   {q:{en:"Your deposit pays 14% a year and inflation is 6.5%. Your real return is about…",uz:"Depozit yiliga 14% beradi, inflyatsiya 6,5%. Real daromad taxminan…"},o:["14%","7%","20.5%","6.5%"],a:1,why:{en:"Real return ≈ (1.14 ÷ 1.065) − 1 ≈ 7%.",uz:"Real daromad ≈ (1,14 ÷ 1,065) − 1 ≈ 7%."}},
   {q:{en:"Why did dollars only partly protect the savings?",uz:"Nega dollar jamg'armani faqat qisman himoya qildi?"},o:[{en:"The dollar fell against the so'm",uz:"Dollar so'mga nisbatan tushdi"},{en:"The so'm weakened less than local prices rose",uz:"So'm mahalliy narxlar o'sishidan kamroq zaiflashdi"},{en:"Banks charged fees",uz:"Banklar komissiya oldi"},{en:"Dollars earn interest",uz:"Dollar foiz beradi"}],a:1,why:{en:"The rate went from 9,507.56 to 12,121.40 (+27%), while prices rose 84%.",uz:"Kurs 9 507,56 dan 12 121,40 ga chiqdi (+27%), narxlar esa 84% oshdi."}}
  ],
  recap:[{en:"Inflation measures how much more the same basket costs.",uz:"Inflyatsiya bir xil savat qanchaga qimmatlashganini o'lchaydi."},{en:"Purchasing power = amount ÷ price index.",uz:"Xarid qobiliyati = summa ÷ narx indeksi."},{en:"Real return = (1 + rate) ÷ (1 + inflation) − 1.",uz:"Real daromad = (1 + stavka) ÷ (1 + inflyatsiya) − 1."}],
  sources:"stat.uz CPI (Dec-to-Dec 2020–2025), CBU monthly CPI 2026, CBU USD rates 31.12.2019 and 10.12.2026."},
 {id:"benford",track:"data",module:"stats",status:"live",mins:6,xp:40,
  title:{en:"Benford's Law: how auditors catch fake numbers",uz:"Benford qonuni: auditorlar soxta raqamlarni qanday ushlaydi"},
  desc:{en:"Why 1 starts 30% of real-world numbers, and 9 only 4.6%.",uz:"Nega real raqamlarning 30% i 1 bilan, atigi 4,6% i 9 bilan boshlanadi."},
  slides:[
   {theme:"ink",k:"Data Science · Statistics",h:{en:"Real numbers start with <em>1</em>",uz:"Real raqamlar <em>1</em> bilan boshlanadi"},p:{en:"Much more often than you'd guess.",uz:"Siz o'ylagandan ancha ko'p."}},
   {theme:"cream",big:"30.1%",p:{en:"of leading digits are 1 in many real datasets: populations, prices, invoices.",uz:"ko'plab real ma'lumotlarda birinchi raqam 1: aholi soni, narxlar, hisob-fakturalar."}},
   {k:{en:"The formula",uz:"Formula"},h:"P(d) = log₁₀(1 + 1/d)",items:[{en:"1 → 30.1%",uz:"1 → 30,1%"},{en:"5 → 7.9%",uz:"5 → 7,9%"},{en:"9 → 4.6%",uz:"9 → 4,6%"}]},
   {theme:"cream",k:{en:"Why auditors care",uz:"Auditorlar uchun nega muhim"},h:{en:"Made-up numbers look <em>too even</em>",uz:"To'qib chiqarilgan raqamlar <em>juda tekis</em>"},p:{en:"People pick digits evenly. Data that breaks Benford gets a closer look.",uz:"Odamlar raqamlarni teng tanlaydi. Benfordga mos kelmagan ma'lumot qo'shimcha tekshiriladi."}}
  ],
  quiz:[
   {q:{en:"Which leading digit is most common in real invoice amounts?",uz:"Real hisob-faktura summalarida qaysi birinchi raqam eng ko'p uchraydi?"},o:["1","5","9",{en:"All equal",uz:"Hammasi teng"}],a:0,why:{en:"Benford: about 30.1% start with 1.",uz:"Benford: taxminan 30,1% i 1 bilan boshlanadi."}},
   {q:{en:"Benford's Law works worst on…",uz:"Benford qonuni eng yomon ishlaydi…"},o:[{en:"City populations",uz:"Shahar aholisi"},{en:"Phone numbers",uz:"Telefon raqamlari"},{en:"Company revenues",uz:"Kompaniya daromadlari"},{en:"River lengths",uz:"Daryo uzunliklari"}],a:1,why:{en:"Assigned numbers with fixed formats don't follow it; naturally growing quantities do.",uz:"Belgilangan formatdagi raqamlar unga bo'ysunmaydi; tabiiy o'sadigan kattaliklar bo'ysunadi."}}
  ],
  recap:[{en:"Leading digits of natural data are not uniform.",uz:"Tabiiy ma'lumotlarning birinchi raqamlari teng taqsimlanmagan."},{en:"Auditors use Benford as a red-flag test, not as proof.",uz:"Auditorlar Benforddan dalil emas, ogohlantiruvchi test sifatida foydalanadi."}]},
 {id:"tokens",track:"ml",module:"llm",status:"live",mins:6,xp:40,
  title:{en:"ChatGPT never reads your words",uz:"ChatGPT so'zlaringizni o'qimaydi"},
  desc:{en:"Tokens: the hidden units every language model thinks in.",uz:"Tokenlar: har bir til modeli fikrlaydigan yashirin birliklar."},
  slides:[
   {theme:"ink",k:"AI · NLP",h:{en:"It reads <em>tokens</em>",uz:"U <em>tokenlarni</em> o'qiydi"},p:{en:"Chunks of text, each turned into a number.",uz:"Matn bo'laklari, har biri raqamga aylanadi."}},
   {theme:"cream",k:{en:"Rule of thumb",uz:"Taxminiy qoida"},big:"1 ≈ ¾",p:{en:"One English token is about three quarters of a word.",uz:"Bitta inglizcha token taxminan so'zning to'rtdan uch qismi."}},
   {k:{en:"Why it matters",uz:"Nega muhim"},items:[{en:"Pricing is per token.",uz:"Narx token bo'yicha hisoblanadi."},{en:"Context limits are in tokens.",uz:"Kontekst chegarasi tokenlarda."},{en:"Less common languages like Uzbek often need more tokens per word.",uz:"O'zbek kabi kamroq tarqalgan tillar so'z boshiga ko'proq token talab qiladi."}]}
  ],
  quiz:[
   {q:{en:"What does a language model actually process?",uz:"Til modeli aslida nimani qayta ishlaydi?"},o:[{en:"Letters",uz:"Harflar"},{en:"Whole sentences",uz:"To'liq gaplar"},{en:"Tokens turned into numbers",uz:"Raqamga aylangan tokenlar"},{en:"Images of text",uz:"Matn rasmlari"}],a:2,why:{en:"Text is split into tokens, each mapped to an ID and a vector.",uz:"Matn tokenlarga bo'linadi, har biri ID va vektorga aylanadi."}}
  ],
  recap:[{en:"Models see tokens, not words.",uz:"Modellar so'zlarni emas, tokenlarni ko'radi."},{en:"Token count drives cost and context size.",uz:"Tokenlar soni narx va kontekst hajmini belgilaydi."}]},
 {id:"real-return",track:"finance",module:"money",status:"soon",mins:8,title:{en:"Nominal vs real returns",uz:"Nominal va real daromad"},desc:{en:"Is your deposit really winning?",uz:"Depozitingiz rostdan yutyaptimi?"}},
 {id:"double-entry",track:"finance",module:"acc",status:"soon",mins:10,title:{en:"Double entry in 10 minutes",uz:"Ikki tomonlama yozuv 10 daqiqada"},desc:{en:"Debits, credits and why they always balance.",uz:"Debet, kredit va ular nega doim teng."}},
 {id:"rule-72",track:"finance",module:"invest",status:"soon",mins:6,title:{en:"The Rule of 72",uz:"72 qoidasi"},desc:{en:"How fast money doubles, in your head.",uz:"Pul qanchalik tez ikki baravar bo'lishini yoddan hisoblang."}},
 {id:"survivorship",track:"data",module:"stats",status:"soon",mins:7,title:{en:"Survivorship bias",uz:"Omon qolganlar xatosi"},desc:{en:"The data you never see.",uz:"Siz hech qachon ko'rmaydigan ma'lumotlar."}},
 {id:"pandas-first",track:"data",module:"py",status:"soon",mins:12,title:{en:"Your first pandas table",uz:"Birinchi pandas jadvalingiz"},desc:{en:"Load, clean and summarise data.",uz:"Ma'lumotni yuklash, tozalash va xulosalash."}},
 {id:"overfitting",track:"ml",module:"core",status:"soon",mins:7,title:{en:"Overfitting",uz:"Overfitting"},desc:{en:"When a model memorises instead of learning.",uz:"Model o'rganish o'rniga yodlab olsa."}},
 {id:"neural-net",track:"ml",module:"core",status:"soon",mins:9,title:{en:"A neural network, step by step",uz:"Neyron tarmoq, qadamma-qadam"},desc:{en:"Neurons, weights and learning from mistakes.",uz:"Neyronlar, vaznlar va xatolardan o'rganish."}}
];
