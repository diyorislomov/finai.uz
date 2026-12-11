(function(){
var LK="finai-games-language-v1",PK="finai-learn-v1";
var S={
 en:{learn:"Learn",games:"Games",tracks:"Tracks",home:"Home",lessons:"lessons",lesson:"lesson",min:"min",soon:"Coming soon",done:"Done",start:"Start",cont:"Continue",
  heroK:"FinAI Learn · Free · No sign-up",heroH:"Finance, data & AI, <em>one lesson</em> at a time.",heroP:"Short visual lessons with slides, hands-on tools and quizzes. Built from FinAI reels, made for future CFOs and data people.",
  startFirst:"Start the first lesson",browse:"Browse tracks",xp:"XP",streak:"Day streak",completed:"Completed",
  contK:"Continue where you left off",tracksH:"Pick a <em>track</em>",tracksP:"Three paths, one brand of thinking.",newH:"Newest <em>lessons</em>",newP:"Fresh from the reels.",
  gamesH:"Want a quick break?",gamesP:"Play Spot the Scam, Budget Battle or AI or Not? in 2 minutes.",play:"Play games →",
  footer:"FINAI.UZ · Finance, data science and AI made simple.",privacy:"Progress is saved only in this browser. No account, no tracking.",
  steps:{watch:"Watch",slides:"Slides",try:"Try it",quiz:"Quiz",recap:"Recap"},back:"Back",next:"Next",prev:"Previous",
  fs:"Full screen",check:"Check",nextQ:"Next question",seeScore:"See score",score:"Your score",retry:"Try again",
  complete:"Mark lesson complete",completedL:"Lesson complete",nextLesson:"Next lesson →",keyIdeas:"Key ideas",sources:"Sources",
  noSlides:"Slides for this lesson are on the way.",soonL:"This lesson is being prepared. Follow @finai.uz to hear when it drops.",trackProg:"of lessons done",
  calcH:"Your money vs inflation",calcP:"Move the sliders to see what your savings are really worth.",amount:"Amount saved (so'm)",years:"Years",infl:"Inflation a year",rate:"Interest you earn a year",
  nominal:"What you'll have",real:"What it buys in today's prices",lost:"Power lost to inflation",gain:"Real gain",modules:"modules",all:"All lessons",xpGot:"+{x} XP",srcL:"Source",
  reelStrip:"From the reel? Here's the full lesson",reelStripP:"Slides, a hands-on tool and a quick quiz.",dismiss:"Dismiss",
  weekK:"Lesson of the week",weekGo:"Start lesson",weekDone:"Review lesson",upNext:"Up next",allDoneH:"You've finished every live lesson",allDoneP:"New lessons drop with the reels. Head home to see your progress.",follow:"Follow @finai.uz",followP:"New lessons arrive with each reel."},
 uz:{learn:"O'rganish",games:"O'yinlar",tracks:"Yo'nalishlar",home:"Bosh sahifa",lessons:"dars",lesson:"dars",min:"daq",soon:"Tez kunda",done:"Tugadi",start:"Boshlash",cont:"Davom etish",
  heroK:"FinAI Learn · Bepul · Ro'yxatdan o'tmasdan",heroH:"Moliya, data va AI: <em>har kuni bir dars</em>.",heroP:"Slaydlar, amaliy vositalar va testlardan iborat qisqa vizual darslar. FinAI reelslari asosida, kelajak CFO va data mutaxassislari uchun.",
  startFirst:"Birinchi darsni boshlash",browse:"Yo'nalishlarni ko'rish",xp:"XP",streak:"Kunlik seriya",completed:"Tugatilgan",
  contK:"To'xtagan joyingizdan davom eting",tracksH:"<em>Yo'nalish</em> tanlang",tracksP:"Uch yo'l, bitta fikrlash uslubi.",newH:"Eng yangi <em>darslar</em>",newP:"Reelslardan yangi.",
  gamesH:"Qisqa tanaffus kerakmi?",gamesP:"Firibgarlikni top, Budget Battle yoki AI or Not? ni 2 daqiqada o'ynang.",play:"O'yinlar →",
  footer:"FINAI.UZ · Moliya, data science va AI'ni sodda qilib o'rgan.",privacy:"Natijalar faqat shu brauzerda saqlanadi. Hisob ham, kuzatuv ham yo'q.",
  steps:{watch:"Ko'rish",slides:"Slaydlar",try:"Sinab ko'r",quiz:"Test",recap:"Xulosa"},back:"Orqaga",next:"Keyingi",prev:"Oldingi",
  fs:"To'liq ekran",check:"Tekshirish",nextQ:"Keyingi savol",seeScore:"Natijani ko'rish",score:"Natijangiz",retry:"Qayta urinish",
  complete:"Darsni tugatdim",completedL:"Dars tugatildi",nextLesson:"Keyingi dars →",keyIdeas:"Asosiy g'oyalar",sources:"Manbalar",
  noSlides:"Bu dars slaydlari tayyorlanmoqda.",soonL:"Bu dars tayyorlanmoqda. Chiqqanini bilish uchun @finai.uz ga obuna bo'ling.",trackProg:"dars tugatildi",
  calcH:"Pulingiz va inflyatsiya",calcP:"Jamg'armangiz aslida qancha turishini ko'rish uchun slayderlarni suring.",amount:"Jamg'arma (so'm)",years:"Yillar",infl:"Yillik inflyatsiya",rate:"Yillik foiz daromadi",
  nominal:"Qo'lingizda bo'ladi",real:"Bugungi narxlarda qiymati",lost:"Inflyatsiyaga yo'qotilgan",gain:"Real foyda",modules:"modul",all:"Barcha darslar",xpGot:"+{x} XP",srcL:"Manba",
  reelStrip:"Reelsdan keldingizmi? Mana to'liq dars",reelStripP:"Slaydlar, amaliy vosita va qisqa test.",dismiss:"Yopish",
  weekK:"Hafta darsi",weekGo:"Darsni boshlash",weekDone:"Darsni takrorlash",upNext:"Keyingisi",allDoneH:"Barcha mavjud darslarni tugatdingiz",allDoneP:"Yangi darslar reelslar bilan chiqadi. Natijangizni ko'rish uchun bosh sahifaga qayting.",follow:"@finai.uz ga obuna bo'lish",followP:"Har bir reel bilan yangi dars chiqadi."}
};
var lang="uz";try{var s=localStorage.getItem(LK);if(s==="uz"||s==="en")lang=s}catch(e){}
function T(x){if(x==null)return"";if(typeof x==="string")return x;return x[lang]||x.en||""}
function t(k){return S[lang][k]}
function load(){try{return JSON.parse(localStorage.getItem(PK))||{}}catch(e){return{}}}
function save(p){try{localStorage.setItem(PK,JSON.stringify(p))}catch(e){}}
function P(){var p=load();p.done=p.done||{};p.quiz=p.quiz||{};p.xp=p.xp||0;p.streak=p.streak||{n:0,d:""};return p}
function today(){var d=new Date();return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate()}
function touch(p){var td=today();if(p.streak.d!==td){var y=new Date();y.setDate(y.getDate()-1);var yd=y.getFullYear()+"-"+(y.getMonth()+1)+"-"+y.getDate();p.streak.n=p.streak.d===yd?p.streak.n+1:1;p.streak.d=td}}
function lessons(){return window.FINAI_LESSONS||[]}
function tracks(){return window.FINAI_TRACKS||[]}
function track(id){return tracks().filter(function(x){return x.id===id})[0]}
function lesson(id){return lessons().filter(function(x){return x.id===id})[0]}
function trackProg(id,p){var L=lessons().filter(function(l){return l.track===id&&l.status==="live"}),n=L.filter(function(l){return p.done[l.id]}).length;return{done:n,live:L.length,total:lessons().filter(function(l){return l.track===id}).length}}
function header(active){var h=document.getElementById("top");if(!h)return;
 h.innerHTML='<a class="brand" href="./"><img src="../games/finai-logo.jpg" alt=""><span>FINAI.UZ<small>LEARN</small></span></a><nav class="nav"><a href="./" class="'+(active==="learn"?"on":"")+'">'+t("learn")+'</a><a class="hide-m" href="../games/">'+t("games")+'</a><div class="lang" role="group" aria-label="Language"><button data-l="uz" aria-pressed="'+(lang==="uz")+'">UZ</button><button data-l="en" aria-pressed="'+(lang==="en")+'">EN</button></div></nav>';
 h.querySelectorAll("[data-l]").forEach(function(b){b.onclick=function(){lang=b.getAttribute("data-l");try{localStorage.setItem(LK,lang)}catch(e){}document.documentElement.lang=lang;window.dispatchEvent(new Event("langchange"));header(active)}})}
function footer(){var f=document.getElementById("foot");if(f)f.innerHTML='<span>'+t("footer")+'<br><small>'+t("privacy")+'</small></span><a href="https://www.instagram.com/finai.uz" target="_blank" rel="noopener">Instagram @finai.uz ↗</a>'}
function ring(pct,size,col){size=size||54;var r=size/2-5,c=2*Math.PI*r;return '<svg class="ring" width="'+size+'" height="'+size+'" viewBox="0 0 '+size+' '+size+'"><circle cx="'+size/2+'" cy="'+size/2+'" r="'+r+'" fill="none" stroke="#e6eee3" stroke-width="6"/><circle cx="'+size/2+'" cy="'+size/2+'" r="'+r+'" fill="none" stroke="'+(col||"#1E3324")+'" stroke-width="6" stroke-linecap="round" stroke-dasharray="'+c+'" stroke-dashoffset="'+c*(1-pct)+'" transform="rotate(-90 '+size/2+' '+size/2+')"/><text x="50%" y="54%" text-anchor="middle" dominant-baseline="middle" font-family="JetBrains Mono,monospace" font-weight="800" font-size="'+size*0.24+'" fill="#1E3324">'+Math.round(pct*100)+'%</text></svg>'}
function fmt(n){return Math.round(n).toLocaleString("en-US")}
function toast(msg){var el=document.querySelector(".toast");if(!el){el=document.createElement("div");el.className="toast";document.body.appendChild(el)}el.textContent=msg;el.classList.add("on");setTimeout(function(){el.classList.remove("on")},1800)}
function lcard(l,p){var tr=track(l.track),live=l.status==="live",d=p.done[l.id];
 var f=[];if(live){if(l.slides||l.deck)f.push("▤ "+t("steps").slides);if(l.tool)f.push("◐ "+t("steps").try);if(l.quiz)f.push("✓ "+t("steps").quiz+" · "+l.quiz.length)}
 return '<a class="lcard'+(live?"":" locked")+'" href="'+(live?"lesson.html?id="+l.id:"lesson.html?id="+l.id)+'"><div class="thumb" style="background:'+tr.color+'">'+tr.icon+'</div><div><span class="pill '+(d?"done":live?"":"soon")+'">'+(d?"✓ "+t("done"):live?T(tr.name):t("soon"))+'</span><h3>'+T(l.title)+'</h3><p>'+T(l.desc)+' · '+l.mins+' '+t("min")+'</p><div class="fmt">'+f.map(function(x){return"<span>"+x+"</span>"}).join("")+'</div></div></a>'}
function live(){return lessons().filter(function(l){return l.status==="live"})}
function featured(){var f=lesson(window.FINAI_FEATURED);return f&&f.status==="live"?f:live()[0]}
function nextFor(L,p){var c=live().filter(function(x){return x.id!==L.id&&!p.done[x.id]});return c.filter(function(x){return x.track===L.track})[0]||c[0]||null}
function esc(x){return String(x).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
document.documentElement.lang=lang;
window.FL={featured:featured,nextFor:nextFor,live:live,esc:esc,T:T,t:t,P:P,save:save,touch:touch,lessons:lessons,tracks:tracks,track:track,lesson:lesson,trackProg:trackProg,header:header,footer:footer,ring:ring,fmt:fmt,toast:toast,lcard:lcard,lang:function(){return lang}};
})();
