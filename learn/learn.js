(function(){
var LK="finai-games-language-v1",PK="finai-learn-v1";
var S={
 en:{skip:"Skip to content",langL:"Language",mainNav:"Main",slideOf:"Slide {n} of {m}",deckL:"Lesson slides",stepsL:"Lesson steps",correctL:"Correct.",wrongL:"Not quite.",rightAns:"correct answer",yourAns:"your answer",qOf:"Question {n} of {m}",
  findH:"Find a <em>lesson</em>",findP:"Search in English or Uzbek.",searchL:"Search lessons",searchPh:"e.g. inflation, Python, AI",fTrack:"Track",fStatus:"Status",trackAll:"All tracks",fAll:"All",fNew:"Not started",fDone:"Done",resN:"{n} lessons",res1:"1 lesson",res0:"No lessons match",noRes:"No lessons match. Try another word or clear the filters.",clearF:"Clear filters",
  learn:"Learn",games:"Games",tracks:"Tracks",home:"Home",lessons:"lessons",lesson:"lesson",min:"min",soon:"Coming soon",done:"Done",start:"Start",cont:"Continue",
  heroK:"FinAI Learn · Free · No sign-up",heroH:"Finance, data & AI, <em>one lesson</em> at a time.",heroP:"Short visual lessons with slides, hands-on tools and quizzes. Built from FinAI reels, made for future CFOs and data people.",
  startFirst:"Start the first lesson",browse:"Browse tracks",xp:"XP",streak:"Day streak",completed:"Completed",
  contK:"Continue where you left off",tracksH:"Pick a <em>track</em>",tracksP:"Three paths, one brand of thinking.",newH:"Newest <em>lessons</em>",newP:"Fresh from the reels.",
  gamesH:"Want a quick break?",gamesP:"Play Spot the Scam, Budget Battle or AI or Not? in 2 minutes.",play:"Play games →",
  footer:"FINAI.UZ · Finance, data science and AI made simple.",privacy:"Progress is saved only in this browser. No account, no tracking.",privacyA:"No account. Anonymous, cookie-free stats only.",
  steps:{watch:"Watch",slides:"Slides",try:"Try it",quiz:"Quiz",recap:"Recap"},back:"Back",next:"Next",prev:"Previous",
  fs:"Full screen",check:"Check",nextQ:"Next question",seeScore:"See score",score:"Your score",retry:"Try again",
  complete:"Mark lesson complete",completedL:"Lesson complete",nextLesson:"Next lesson →",keyIdeas:"Key ideas",sources:"Sources",
  noSlides:"Slides for this lesson are on the way.",soonL:"This lesson is being prepared. Follow @finai.uz to hear when it drops.",trackProg:"of lessons done",
  calcH:"Your money vs inflation",calcP:"Move the sliders to see what your savings are really worth.",amount:"Amount saved (so'm)",years:"Years",infl:"Inflation a year",rate:"Interest you earn a year",
  nominal:"What you'll have",real:"What it buys in today's prices",lost:"Power lost to inflation",gain:"Real gain",modules:"modules",all:"All lessons",xpGot:"+{x} XP",srcL:"Source",
  reelStrip:"From the reel? Here's the full lesson",reelStripP:"Slides, a hands-on tool and a quick quiz.",dismiss:"Dismiss",
  weekK:"Lesson of the week",weekGo:"Start lesson",weekDone:"Review lesson",upNext:"Up next",allDoneH:"You've finished every live lesson",allDoneP:"New lessons drop with the reels. Head home to see your progress.",follow:"Follow @finai.uz",followP:"New lessons arrive with each reel.",
  share:"Share my result",shareQuiz:"Quiz score",shareSaved:"Saved as finai-result.png",
  badgesH:"Badges",badgeGot:"Badge unlocked: {b}",earned:"earned {d}",locked:"locked",badgeL:"Badge",
  progH:"Your progress",progP:"Saved only in this browser. Back it up to move it to another phone or browser.",exportB:"Export",importB:"Import",
  codeL:"Your backup code",copy:"Copy",copied:"Copied",dlJson:"Download .json",pasteL:"Paste a backup code, or choose a .json file",chooseFile:"Choose .json file",
  restore:"Restore progress",confirmImp:"This replaces your current progress in this browser. Continue?",restored:"Progress restored",badCode:"That doesn't look like a FinAI Learn backup."},
 uz:{skip:"Asosiy qismga o'tish",langL:"Til",mainNav:"Asosiy menyu",slideOf:"{m} tadan {n}-slayd",deckL:"Dars slaydlari",stepsL:"Dars bosqichlari",correctL:"To'g'ri.",wrongL:"Noto'g'ri.",rightAns:"to'g'ri javob",yourAns:"sizning javobingiz",qOf:"{m} tadan {n}-savol",
  findH:"<em>Dars</em> qidirish",findP:"O'zbek yoki ingliz tilida qidiring.",searchL:"Darslarni qidirish",searchPh:"masalan: inflyatsiya, Python, AI",fTrack:"Yo'nalish",fStatus:"Holat",trackAll:"Barcha yo'nalishlar",fAll:"Barchasi",fNew:"Boshlanmagan",fDone:"Tugatilgan",resN:"{n} ta dars",res1:"1 ta dars",res0:"Mos dars yo'q",noRes:"Mos dars topilmadi. Boshqa so'z bilan urinib ko'ring yoki filtrlarni tozalang.",clearF:"Filtrlarni tozalash",
  learn:"O'rganish",games:"O'yinlar",tracks:"Yo'nalishlar",home:"Bosh sahifa",lessons:"dars",lesson:"dars",min:"daq",soon:"Tez kunda",done:"Tugadi",start:"Boshlash",cont:"Davom etish",
  heroK:"FinAI Learn · Bepul · Ro'yxatdan o'tmasdan",heroH:"Moliya, data va AI: <em>har kuni bir dars</em>.",heroP:"Slaydlar, amaliy vositalar va testlardan iborat qisqa vizual darslar. FinAI reelslari asosida, kelajak CFO va data mutaxassislari uchun.",
  startFirst:"Birinchi darsni boshlash",browse:"Yo'nalishlarni ko'rish",xp:"XP",streak:"Kunlik seriya",completed:"Tugatilgan",
  contK:"To'xtagan joyingizdan davom eting",tracksH:"<em>Yo'nalish</em> tanlang",tracksP:"Uch yo'l, bitta fikrlash uslubi.",newH:"Eng yangi <em>darslar</em>",newP:"Reelslardan yangi.",
  gamesH:"Qisqa tanaffus kerakmi?",gamesP:"Firibgarlikni top, Budget Battle yoki AI or Not? ni 2 daqiqada o'ynang.",play:"O'yinlar →",
  footer:"FINAI.UZ · Moliya, data science va AI'ni sodda qilib o'rgan.",privacy:"Natijalar faqat shu brauzerda saqlanadi. Hisob ham, kuzatuv ham yo'q.",privacyA:"Hisob yo'q. Faqat anonim, cookie'siz statistika.",
  steps:{watch:"Ko'rish",slides:"Slaydlar",try:"Sinab ko'r",quiz:"Test",recap:"Xulosa"},back:"Orqaga",next:"Keyingi",prev:"Oldingi",
  fs:"To'liq ekran",check:"Tekshirish",nextQ:"Keyingi savol",seeScore:"Natijani ko'rish",score:"Natijangiz",retry:"Qayta urinish",
  complete:"Darsni tugatdim",completedL:"Dars tugatildi",nextLesson:"Keyingi dars →",keyIdeas:"Asosiy g'oyalar",sources:"Manbalar",
  noSlides:"Bu dars slaydlari tayyorlanmoqda.",soonL:"Bu dars tayyorlanmoqda. Chiqqanini bilish uchun @finai.uz ga obuna bo'ling.",trackProg:"dars tugatildi",
  calcH:"Pulingiz va inflyatsiya",calcP:"Jamg'armangiz aslida qancha turishini ko'rish uchun slayderlarni suring.",amount:"Jamg'arma (so'm)",years:"Yillar",infl:"Yillik inflyatsiya",rate:"Yillik foiz daromadi",
  nominal:"Qo'lingizda bo'ladi",real:"Bugungi narxlarda qiymati",lost:"Inflyatsiyaga yo'qotilgan",gain:"Real foyda",modules:"modul",all:"Barcha darslar",xpGot:"+{x} XP",srcL:"Manba",
  reelStrip:"Reelsdan keldingizmi? Mana to'liq dars",reelStripP:"Slaydlar, amaliy vosita va qisqa test.",dismiss:"Yopish",
  weekK:"Hafta darsi",weekGo:"Darsni boshlash",weekDone:"Darsni takrorlash",upNext:"Keyingisi",allDoneH:"Barcha mavjud darslarni tugatdingiz",allDoneP:"Yangi darslar reelslar bilan chiqadi. Natijangizni ko'rish uchun bosh sahifaga qayting.",follow:"@finai.uz ga obuna bo'lish",followP:"Har bir reel bilan yangi dars chiqadi.",
  share:"Natijamni ulashish",shareQuiz:"Test natijasi",shareSaved:"finai-result.png sifatida saqlandi",
  badgesH:"Nishonlar",badgeGot:"Yangi nishon: {b}",earned:"{d} da olingan",locked:"qulflangan",badgeL:"Nishon",
  progH:"Sizning natijalaringiz",progP:"Faqat shu brauzerda saqlanadi. Boshqa telefon yoki brauzerga o'tkazish uchun zaxira nusxa oling.",exportB:"Eksport",importB:"Import",
  codeL:"Zaxira kodingiz",copy:"Nusxalash",copied:"Nusxalandi",dlJson:".json yuklab olish",pasteL:"Zaxira kodini joylang yoki .json faylni tanlang",chooseFile:".json faylni tanlash",
  restore:"Natijani tiklash",confirmImp:"Bu shu brauzerdagi joriy natijangizni almashtiradi. Davom etasizmi?",restored:"Natija tiklandi",badCode:"Bu FinAI Learn zaxira nusxasiga o'xshamaydi."}
};
var lang="uz";try{var s=localStorage.getItem(LK);if(s==="uz"||s==="en")lang=s}catch(e){}
function T(x){if(x==null)return"";if(typeof x==="string")return x;return x[lang]||x.en||""}
function t(k){return S[lang][k]}
function load(){try{return JSON.parse(localStorage.getItem(PK))||{}}catch(e){return{}}}
function save(p){try{localStorage.setItem(PK,JSON.stringify(p))}catch(e){}}
function P(){var p=load();p.done=p.done||{};p.quiz=p.quiz||{};p.xp=p.xp||0;p.streak=p.streak||{n:0,d:""};p.badges=p.badges||{};return p}
function today(){var d=new Date();return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate()}
function touch(p){var td=today();if(p.streak.d!==td){var y=new Date();y.setDate(y.getDate()-1);var yd=y.getFullYear()+"-"+(y.getMonth()+1)+"-"+y.getDate();p.streak.n=p.streak.d===yd?p.streak.n+1:1;p.streak.d=td}}
function lessons(){return window.FINAI_LESSONS||[]}
function tracks(){return window.FINAI_TRACKS||[]}
function track(id){return tracks().filter(function(x){return x.id===id})[0]}
function lesson(id){return lessons().filter(function(x){return x.id===id})[0]}
function trackProg(id,p){var L=lessons().filter(function(l){return l.track===id&&l.status==="live"}),n=L.filter(function(l){return p.done[l.id]}).length;return{done:n,live:L.length,total:lessons().filter(function(l){return l.track===id}).length}}
function header(active){var h=document.getElementById("top");if(!h)return;
 h.innerHTML='<a class="brand" href="./"><img src="../games/finai-logo.jpg" alt="" width="34" height="34"><span>FINAI.UZ<small>LEARN</small></span></a><nav class="nav" aria-label="'+t("mainNav")+'"><a href="./" class="'+(active==="learn"?"on":"")+'">'+t("learn")+'</a><a class="hide-m" href="../games/">'+t("games")+'</a><div class="lang" role="group" aria-label="'+t("langL")+'"><button data-l="uz" lang="uz" title="O\'zbekcha" aria-pressed="'+(lang==="uz")+'">UZ</button><button data-l="en" lang="en" title="English" aria-pressed="'+(lang==="en")+'">EN</button></div></nav>';
 h.querySelectorAll("[data-l]").forEach(function(b){b.onclick=function(){lang=b.getAttribute("data-l");try{localStorage.setItem(LK,lang)}catch(e){}document.documentElement.lang=lang;window.dispatchEvent(new Event("langchange"));header(active)}})}
function skip(){var m=document.querySelector("main");if(!m)return;if(!m.id)m.id="main";m.setAttribute("tabindex","-1");var a=document.getElementById("skip");
 if(!a){a=document.createElement("a");a.id="skip";a.className="skip";document.body.insertBefore(a,document.body.firstChild);a.onclick=function(e){e.preventDefault();var mm=document.querySelector("main");if(mm){mm.focus();mm.scrollIntoView()}}}
 a.href="#"+m.id;a.textContent=t("skip")}
function announce(msg){var el=document.getElementById("sr-live");if(!el){el=document.createElement("div");el.id="sr-live";el.className="sr-only";el.setAttribute("role","status");el.setAttribute("aria-live","polite");el.setAttribute("aria-atomic","true");document.body.appendChild(el)}
 el.textContent="";setTimeout(function(){el.textContent=msg},60)}
function setMeta(o){if(o.title)document.title=o.title;function m(attr,key,val){if(val==null)return;var e=document.head.querySelector("meta["+attr+'="'+key+'"]');if(!e){e=document.createElement("meta");e.setAttribute(attr,key);document.head.appendChild(e)}e.setAttribute("content",val)}
 m("name","description",o.desc);m("property","og:title",o.ogTitle||o.title);m("property","og:description",o.desc);m("property","og:url",o.url);m("name","twitter:title",o.ogTitle||o.title);m("name","twitter:description",o.desc)}
var SITE="https://diyorislomov.github.io/finai.uz/learn/";
function plain(x){return String(x||"").replace(/<[^>]+>/g,"")}
function reduced(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch(e){return false}}
function footer(){skip();var f=document.getElementById("foot");if(f)f.innerHTML='<span>'+t("footer")+'<br><small>'+t(window.FA&&window.FA.enabled?"privacyA":"privacy")+'</small></span><a href="https://www.instagram.com/finai.uz" target="_blank" rel="noopener">Instagram @finai.uz ↗</a>'}
function ring(pct,size,col){size=size||54;var r=size/2-5,c=2*Math.PI*r;return '<svg class="ring" width="'+size+'" height="'+size+'" viewBox="0 0 '+size+' '+size+'"><circle cx="'+size/2+'" cy="'+size/2+'" r="'+r+'" fill="none" stroke="#e6eee3" stroke-width="6"/><circle cx="'+size/2+'" cy="'+size/2+'" r="'+r+'" fill="none" stroke="'+(col||"#1E3324")+'" stroke-width="6" stroke-linecap="round" stroke-dasharray="'+c+'" stroke-dashoffset="'+c*(1-pct)+'" transform="rotate(-90 '+size/2+' '+size/2+')"/><text x="50%" y="54%" text-anchor="middle" dominant-baseline="middle" font-family="JetBrains Mono,monospace" font-weight="800" font-size="'+size*0.24+'" fill="#1E3324">'+Math.round(pct*100)+'%</text></svg>'}
function fmt(n){return Math.round(n).toLocaleString("en-US")}
var tq=[],tbusy=false;
function toast(msg){tq.push(msg);if(!tbusy)tnext()}
function tnext(){var msg=tq.shift();if(msg==null){tbusy=false;return}tbusy=true;var el=document.querySelector(".toast");if(!el){el=document.createElement("div");el.className="toast";el.setAttribute("role","status");el.setAttribute("aria-live","polite");document.body.appendChild(el)}el.textContent=msg;el.classList.add("on");setTimeout(function(){el.classList.remove("on");setTimeout(tnext,320)},2000)}
function lcard(l,p){var tr=track(l.track),live=l.status==="live",d=p.done[l.id];
 var f=[];if(live){if(l.slides||l.deck)f.push("▤ "+t("steps").slides);if(l.tool)f.push("◐ "+t("steps").try);if(l.quiz)f.push("✓ "+t("steps").quiz+" · "+l.quiz.length)}
 return '<a class="lcard'+(live?"":" locked")+'" href="'+(live?"lesson.html?id="+l.id:"lesson.html?id="+l.id)+'"><div class="thumb" aria-hidden="true" style="background:'+tr.color+'">'+tr.icon+'</div><div><span class="pill '+(d?"done":live?"":"soon")+'">'+(d?"✓ "+t("done"):live?T(tr.name):t("soon"))+'</span><h3>'+T(l.title)+'</h3><p>'+T(l.desc)+' · '+l.mins+' '+t("min")+'</p><div class="fmt">'+f.map(function(x){return"<span>"+x+"</span>"}).join("")+'</div></div></a>'}
function live(){return lessons().filter(function(l){return l.status==="live"})}
function featured(){var f=lesson(window.FINAI_FEATURED);return f&&f.status==="live"?f:live()[0]}
function nextFor(L,p){var c=live().filter(function(x){return x.id!==L.id&&!p.done[x.id]});return c.filter(function(x){return x.track===L.track})[0]||c[0]||null}
function esc(x){return String(x).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}

/* ---- badges ---- */
var BADGES=[
 {id:"first-lesson",icon:"🌱",name:{en:"First lesson",uz:"Birinchi dars"},desc:{en:"Complete any lesson",uz:"Istalgan darsni tugating"}},
 {id:"streak-3",icon:"🔥",name:{en:"3-day streak",uz:"3 kunlik seriya"},desc:{en:"Learn 3 days in a row",uz:"3 kun ketma-ket o'rganing"}},
 {id:"track-complete",icon:"🧭",name:{en:"Track complete",uz:"Yo'nalish tugadi"},desc:{en:"Finish every live lesson in a track",uz:"Yo'nalishdagi barcha mavjud darslarni tugating"}},
 {id:"perfect-quiz",icon:"🎯",name:{en:"Perfect quiz",uz:"Mukammal test"},desc:{en:"Answer every quiz question right",uz:"Testdagi barcha savollarga to'g'ri javob bering"}}];
function iso(){var d=new Date();return d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2)+"-"+("0"+d.getDate()).slice(-2)}
function badgeMet(id,p){
 if(id==="first-lesson")return Object.keys(p.done).some(function(k){return p.done[k]});
 if(id==="streak-3")return (p.streak.n||0)>=3;
 if(id==="track-complete")return tracks().some(function(tr){var g=trackProg(tr.id,p);return g.live>0&&g.done>=g.live});
 if(id==="perfect-quiz")return lessons().some(function(l){return l.quiz&&l.quiz.length&&(p.quiz[l.id]||0)>=l.quiz.length});return false}
function checkBadges(p){var got=[];BADGES.forEach(function(b){if(!p.badges[b.id]&&badgeMet(b.id,p)){p.badges[b.id]=iso();got.push(b)}});
 if(got.length){save(p);got.forEach(function(b){toast("🏅 "+t("badgeGot").replace("{b}",T(b.name)))})}return got}
function badgesRow(p){return '<ul class="badges" aria-label="'+t("badgesH")+'">'+BADGES.map(function(b){var d=p.badges[b.id];
 return '<li class="badge'+(d?" on":"")+'" aria-label="'+esc(t("badgeL")+": "+T(b.name)+", "+(d?t("earned").replace("{d}",d):t("locked")+". "+T(b.desc)))+'"><span class="bi" aria-hidden="true">'+(d?b.icon:"🔒")+'</span><b>'+T(b.name)+'</b><small>'+(d?t("earned").replace("{d}",d):T(b.desc))+'</small></li>'}).join("")+'</ul>'}
/* ---- backup ---- */
function b64e(str){return btoa(unescape(encodeURIComponent(str))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}
function b64d(c){c=c.replace(/\s+/g,"").replace(/-/g,"+").replace(/_/g,"/");while(c.length%4)c+="=";return decodeURIComponent(escape(atob(c)))}
function exportCode(){return b64e(JSON.stringify(P()))}
function isObj(x){return x&&typeof x==="object"&&!Array.isArray(x)}
function validP(o){if(!isObj(o)||!isObj(o.done)||!isObj(o.quiz)||typeof o.xp!=="number"||!(o.xp>=0))return false;
 if(o.streak!=null&&(!isObj(o.streak)||typeof o.streak.n!=="number"))return false;if(o.badges!=null&&!isObj(o.badges))return false;
 for(var k in o.quiz)if(typeof o.quiz[k]!=="number")return false;return true}
function parseBackup(text){text=String(text||"").trim();if(!text)return null;var o=null;try{o=JSON.parse(text.charAt(0)==="{"?text:b64d(text))}catch(e){return null}return validP(o)?o:null}
/* ---- share image ---- */
function wrap(c,txt,maxW){var w=String(txt).split(/\s+/),lines=[],cur="";w.forEach(function(x){var tr=cur?cur+" "+x:x;if(c.measureText(tr).width>maxW&&cur){lines.push(cur);cur=x}else cur=tr});if(cur)lines.push(cur);return lines}
function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}
function loadImg(src){return new Promise(function(res){var i=new Image(),done=false;var f=function(ok){if(!done){done=true;res(ok?i:null)}};i.onload=function(){f(true)};i.onerror=function(){f(false)};setTimeout(function(){f(false)},2500);i.src=src})}
function resultCanvas(o){var fl=Promise.resolve();try{if(document.fonts&&document.fonts.load)fl=Promise.all([document.fonts.load('700 72px Lora'),document.fonts.load('800 60px "JetBrains Mono"')]).catch(function(){})}catch(e){}
 return Promise.all([fl,loadImg(o.logo||"../games/finai-logo.jpg")]).then(function(r){var img=r[1],W=1080,H=1350,cv=document.createElement("canvas");cv.width=W;cv.height=H;var c=cv.getContext("2d");
  var SER='Lora, Georgia, "Times New Roman", serif',MONO='"JetBrains Mono", ui-monospace, Menlo, monospace',SANS='system-ui, -apple-system, "Segoe UI", sans-serif';
  c.fillStyle="#F4EFE3";c.fillRect(0,0,W,H);
  c.fillStyle="#1E3324";c.fillRect(0,0,W,260);c.fillStyle="#C9A24A";c.fillRect(0,260,W,8);
  c.save();c.beginPath();c.rect(0,0,W,260);c.clip();c.globalAlpha=.10;c.fillStyle="#fff";c.font="700 420px "+SER;c.textAlign="right";c.fillText("∑",1100,330);c.restore();c.textAlign="left";
  var lx=80;if(img){try{c.save();c.beginPath();c.arc(140,130,60,0,Math.PI*2);c.closePath();c.clip();c.drawImage(img,80,70,120,120);c.restore();lx=230}catch(e){c.restore()}}
  c.fillStyle="#fff";c.font="800 50px "+MONO;c.fillText("FINAI.UZ",lx,128);c.fillStyle="#C9A24A";c.font="800 28px "+MONO;c.fillText("LEARN",lx+2,172);
  c.fillStyle="#4f7359";c.font="800 30px "+SANS;c.fillText(String(o.kicker||"").toUpperCase(),80,360);
  c.fillStyle="#1E3324";c.font="700 76px "+SER;var ls=wrap(c,o.title,920).slice(0,3),y=450;ls.forEach(function(l){c.fillText(l,80,y);y+=92});
  y+=20;rr(c,80,y,920,330,36);c.fillStyle="#fff";c.fill();c.lineWidth=3;c.strokeStyle="#d9e2da";c.stroke();c.fillStyle="#7A9E83";rr(c,80,y,14,330,7);c.fill();
  c.textAlign="center";if(o.total){c.fillStyle="#1E3324";c.font="800 190px "+MONO;c.fillText(o.score+"/"+o.total,540,y+215);c.fillStyle="#5d6f64";c.font="800 30px "+SANS;c.fillText(String(o.scoreL||"").toUpperCase(),540,y+285)}
  else{c.fillStyle="#1E3324";c.font="700 96px "+SER;c.fillText("✓",540,y+170);c.fillStyle="#5d6f64";c.font="800 34px "+SANS;c.fillText(String(o.doneL||"").toUpperCase(),540,y+250)}
  y+=370;[[o.xp+"",o.xpL,"#C9A24A"],[(o.streak||0)+"",o.streakL,"#7A9E83"]].forEach(function(s,i){var x=80+i*470;rr(c,x,y,450,190,30);c.fillStyle="#fff";c.fill();c.strokeStyle="#d9e2da";c.stroke();c.fillStyle=s[2];c.fillRect(x+40,y+40,60,8);
   c.fillStyle="#1E3324";c.font="800 76px "+MONO;c.fillText(s[0],x+225,y+125);c.fillStyle="#5d6f64";c.font="800 26px "+SANS;c.fillText(String(s[1]).toUpperCase(),x+225,y+165)});
  c.fillStyle="#1E3324";c.fillRect(0,H-110,W,110);c.fillStyle="#C9A24A";c.font="800 40px "+MONO;c.fillText("finai.uz/learn",540,H-42);c.textAlign="left";return cv})}
function shareResult(o){return resultCanvas(o).then(function(cv){return new Promise(function(res){cv.toBlob(function(b){res(b)},"image/png")})}).then(function(blob){if(!blob)return;
 var file=null;try{file=new File([blob],"finai-result.png",{type:"image/png"})}catch(e){}
 if(file&&navigator.canShare&&navigator.share){try{if(navigator.canShare({files:[file]}))return navigator.share({files:[file],title:"FinAI Learn",text:o.title+" · finai.uz/learn"}).catch(function(){})}catch(e){}}
 var u=URL.createObjectURL(blob),a=document.createElement("a");a.href=u;a.download="finai-result.png";document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(u)},4000);toast(t("shareSaved"))})}
function download(name,text,type){var u=URL.createObjectURL(new Blob([text],{type:type})),a=document.createElement("a");a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(u)},4000)}
document.documentElement.lang=lang;
if("serviceWorker" in navigator&&/^https?:$/.test(location.protocol))window.addEventListener("load",function(){navigator.serviceWorker.register("sw.js").catch(function(){})});
window.FL={announce:announce,setMeta:setMeta,SITE:SITE,plain:plain,reduced:reduced,featured:featured,BADGES:BADGES,checkBadges:checkBadges,badgesRow:badgesRow,exportCode:exportCode,parseBackup:parseBackup,validP:validP,resultCanvas:resultCanvas,shareResult:shareResult,download:download,nextFor:nextFor,live:live,esc:esc,T:T,t:t,P:P,save:save,touch:touch,lessons:lessons,tracks:tracks,track:track,lesson:lesson,trackProg:trackProg,header:header,footer:footer,ring:ring,fmt:fmt,toast:toast,lcard:lcard,lang:function(){return lang}};
})();
