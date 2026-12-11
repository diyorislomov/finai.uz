/* FinAI Learn interactive tools.
   Register: window.FINAI_TOOLS["id"]={html:function(F){return "..."}, init:function(F,root){...}}
   A lesson uses one with tool:"id". F is the FL helper (T, t, lang, fmt ...). root is the stage element. */
(function(){
var R=window.FINAI_TOOLS=window.FINAI_TOOLS||{};
function rng(id,lab,v,mn,mx,st,suf){return '<div><label for="'+id+'">'+lab+' · <span class="val" id="'+id+'v"></span></label><input type="range" id="'+id+'" min="'+mn+'" max="'+mx+'" step="'+st+'" value="'+v+'" data-suf="'+(suf||"")+'"></div>'}
R.inflation={
 html:function(F){return '<h2>'+F.t("calcH")+'</h2><p class="lead">'+F.t("calcP")+'</p><div class="calc">'+
  rng("amt",F.t("amount"),1e6,1e5,1e8,1e5)+rng("yrs",F.t("years"),5,1,20,1)+rng("inf",F.t("infl"),6.5,0,30,0.5,"%")+rng("rt",F.t("rate"),0,0,30,0.5,"%")+
  '<div class="shrink" aria-hidden="true"><div class="note" id="nt">100K</div></div><div class="out"><div><small>'+F.t("nominal")+'</small><b id="o1"></b></div><div><small>'+F.t("real")+'</small><b id="o2"></b></div><div class="neg" id="o3w"><small id="o3l"></small><b id="o3"></b></div><div><small>stat.uz · '+(F.lang()==="uz"?"2026-yil oktabr":"Oct 2026")+'</small><b style="font-size:18px">6.5% y/y</b></div></div></div>'},
 init:function(F,root){var g=function(k){return root.querySelector("#"+k)};
  function calc(){var a=+g("amt").value,y=+g("yrs").value,i=+g("inf").value/100,r=+g("rt").value/100;
   ["amt","yrs","inf","rt"].forEach(function(k){var e=g(k);g(k+"v").textContent=(k==="amt"?F.fmt(e.value):e.value)+(e.getAttribute("data-suf")||"")});
   var nom=a*Math.pow(1+r,y),real=nom/Math.pow(1+i,y),d=real-a;g("o1").textContent=F.fmt(nom);g("o2").textContent=F.fmt(real);g("o3l").textContent=d<0?F.t("lost"):F.t("gain");g("o3").textContent=(d<0?"−":"+")+F.fmt(Math.abs(d));g("o3w").className=d<0?"neg":"";
   var s=Math.max(0.25,Math.min(1.4,real/a)),nt=g("nt");nt.style.transform="scale("+s+")";nt.textContent=F.fmt(real/1000)+"K"}
  ["amt","yrs","inf","rt"].forEach(function(k){g(k).oninput=calc});calc()}
};
})();

/* ---- real-return-tool ---- */
window.FINAI_TOOLS=window.FINAI_TOOLS||{};
FINAI_TOOLS["real-return-tool"]=(function(){
function N(F,n,d){var u=F.lang()==="uz",m=Math.pow(10,d||0),a=Math.round(Math.abs(n)*m)/m,i=Math.floor(a),s=F.fmt(i);if(u)s=s.replace(/,/g," ");if(d){var f=(a-i).toFixed(d).slice(2);s+=(u?",":".")+f}return(n<0?"−":"")+s}
function S(F,id,lab,mn,mx,st,v){return'<label for="'+id+'">'+F.T(lab)+' · <span class="val" id="'+id+'v"></span></label><input type="range" id="'+id+'" min="'+mn+'" max="'+mx+'" step="'+st+'" value="'+v+'">'}
var P=[["Agrobank 18%",18],["Ipoteka 17%",17],["NBU 13%",13],[{en:"Cash 0%",uz:"Naqd 0%"},0]];
return{
html:function(F){var h='<h2>'+F.T({en:"What does your deposit really earn?",uz:"Depozitingiz aslida qancha topadi?"})+'</h2><p class="lead">'+F.T({en:"Set the rate and inflation. See the result in today's prices.",uz:"Stavka va inflyatsiyani belgilang. Natijani bugungi narxlarda ko'ring."})+'</p><div class="calc"><div style="display:flex;flex-wrap:wrap;gap:6px">';
for(var i=0;i<P.length;i++)h+='<button type="button" class="btn ghost" data-r="'+P[i][1]+'">'+(typeof P[i][0]==="string"?P[i][0]:F.T(P[i][0]))+'</button>';
h+='</div>'+S(F,"rr-amt",{en:"Amount, so'm",uz:"Summa, so'm"},1e6,200e6,1e6,10e6)+S(F,"rr-rate",{en:"Deposit rate, % a year",uz:"Depozit stavkasi, yiliga %"},0,30,0.5,17)+S(F,"rr-inf",{en:"Inflation, % a year",uz:"Inflyatsiya, yiliga %"},0,30,0.5,7)+S(F,"rr-yrs",{en:"Years",uz:"Yillar"},1,10,1,3)+
/* TODO-UZ */
S(F,"rr-tax",{en:"Tax on interest, %",uz:"Foiz solig'i, %"},0,20,1,0)+'<p style="font-size:13px;margin:0;opacity:.75">'+F.T({en:"Deposit interest is tax-free for individuals today (0%). A 5% tax was proposed for 2027 but dropped.",uz:"Hozir jismoniy shaxslar depozit foizi soliqdan ozod (0%). 2027-yil uchun 5% soliq taklif qilingan, lekin olib tashlangan."})+'</p>'+
'<div aria-live="polite"><div class="out"><div><small>'+F.T({en:"Real rate / yr",uz:"Real stavka / yil"})+'</small><b data-o="rr"></b></div><div><small>'+F.T({en:"End value, so'm",uz:"Yakuniy summa, so'm"})+'</small><b data-o="nom"></b></div><div><small>'+F.T({en:"In today's prices",uz:"Bugungi narxlarda"})+'</small><b data-o="real"></b></div><div><small>'+F.T({en:"Real gain",uz:"Real foyda"})+'</small><b data-o="gain"></b></div><div><small>'+F.T({en:"“Rate − inflation” error",uz:"“Stavka − inflyatsiya” xatosi"})+'</small><b data-o="err"></b></div></div>'+
'<p style="font-size:13px;margin:8px 0 0;opacity:.75">'+F.T({en:"Assumes the rate and inflation stay constant every year.",uz:"Stavka va inflyatsiya har yili o'zgarmaydi deb olingan."})+'</p></div></div>';
return h},
init:function(F,root){
function g(id){return root.querySelector("#"+id)}
function o(k){return root.querySelector('[data-o="'+k+'"]')}
function run(){var A=+g("rr-amt").value,r=+g("rr-rate").value/100,p=+g("rr-inf").value/100,y=+g("rr-yrs").value,t=+g("rr-tax").value/100;
g("rr-amtv").textContent=N(F,A);g("rr-ratev").textContent=N(F,r*100,1)+"%";g("rr-infv").textContent=N(F,p*100,1)+"%";g("rr-yrsv").textContent=y;g("rr-taxv").textContent=N(F,t*100)+"%";
var rn=r*(1-t),rr=(1+rn)/(1+p)-1,E=A*Math.pow(1+rn,y),R=E/Math.pow(1+p,y),G=R-A,err=(rn-p)-rr;
o("rr").textContent=N(F,rr*100,2)+"%";o("nom").textContent=N(F,E);o("real").textContent=N(F,R);o("gain").textContent=(G>0?"+":"")+N(F,G);o("err").textContent=(err>0?"+":"")+N(F,err*100,2)+" "+F.T({en:"pts",uz:"punkt"});
o("rr").parentNode.className=rr<0?"neg":"";o("gain").parentNode.className=G<0?"neg":""}
var ins=root.querySelectorAll("input[type=range]"),bs=root.querySelectorAll("[data-r]"),i;
for(i=0;i<ins.length;i++)ins[i].addEventListener("input",run);
for(i=0;i<bs.length;i++)bs[i].addEventListener("click",function(){g("rr-rate").value=this.getAttribute("data-r");run()});
run()}
}})();

/* ---- double-entry-tool ---- */
window.FINAI_TOOLS=window.FINAI_TOOLS||{};
FINAI_TOOLS["double-entry-tool"]=(function(){
/* TODO-UZ: account names (Kassa, Kreditorlar, Sotuv tushumi) */
var AC=[["cash","A","Cash","Kassa"],["eq","A","Equipment","Asbob-uskuna"],["pur","E","Purchases (flour)","Xaridlar (un)"],["rent","E","Rent expense","Ijara xarajati"],["pay","L","Payables","Kreditorlar"],["loan","L","Bank loan","Bank krediti"],["cap","C","Capital","Kapital"],["sal","I","Sales","Sotuv tushumi"]];
var TX=[[{en:"Owner puts cash into the bakery",uz:"Egasi novvoyxonaga naqd pul qo'yadi"},50e6,"cash","cap"],[{en:"Buys an oven on credit from a supplier",uz:"Yetkazib beruvchidan pechni nasiyaga oladi"},20e6,"eq","pay"],[{en:"Pays cash for flour",uz:"Un uchun naqd to'laydi"},8e6,"pur","cash"],[{en:"Sells bread for cash",uz:"Nonni naqdga sotadi"},15e6,"cash","sal"],[{en:"Pays this month's rent in cash",uz:"Shu oylik ijarani naqd to'laydi"},4e6,"rent","cash"]];
function N(F,n){var s=F.fmt(Math.abs(n));if(F.lang()==="uz")s=s.replace(/,/g," ");return(n<0?"−":"")+s}
function opts(F){var h='<option value="">—</option>';for(var i=0;i<AC.length;i++)h+='<option value="'+AC[i][0]+'">'+(F.lang()==="uz"?AC[i][3]:AC[i][2])+'</option>';return h}
return{
html:function(F){var o=opts(F),h='<h2>'+F.T({en:"Post the bakery's first month",uz:"Novvoyxonaning birinchi oyini yozing"})+'</h2><p class="lead">'+F.T({en:"Pick a debit and a credit account for each transaction. Watch the equation.",uz:"Har bir operatsiya uchun debet va kredit hisobini tanlang. Tenglamani kuzating."})+'</p><div class="calc">';
for(var i=0;i<TX.length;i++)h+='<div style="border:1.5px solid #e2ded2;border-radius:14px;padding:12px"><p style="margin:0 0 8px;font-weight:700">'+(i+1)+'. '+F.T(TX[i][0])+' · <span class="val" style="font-size:16px">'+N(F,TX[i][1])+'</span> so\'m <span data-m="'+i+'"></span></p><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px"><div><label for="de-d'+i+'">'+F.T({en:"Debit",uz:"Debet"})+'</label><select id="de-d'+i+'" style="width:100%;padding:8px;border-radius:10px">'+o+'</select></div><div><label for="de-c'+i+'">'+F.T({en:"Credit",uz:"Kredit"})+'</label><select id="de-c'+i+'" style="width:100%;padding:8px;border-radius:10px">'+o+'</select></div></div></div>';
return h+'<div aria-live="polite"><div class="out"><div><small>'+F.T({en:"Assets",uz:"Aktivlar"})+'</small><b data-o="a"></b></div><div><small>'+F.T({en:"Liabilities",uz:"Majburiyatlar"})+'</small><b data-o="l"></b></div><div><small>'+F.T({en:"Equity",uz:"Xususiy kapital"})+'</small><b data-o="e"></b></div><div data-o="dw"><small>A − (L + E)</small><b data-o="d"></b></div></div><p class="lead" data-o="msg" style="margin-top:12px"></p></div><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn ink" type="button" data-b="chk">'+F.T({en:"Check my entries",uz:"Yozuvlarni tekshirish"})+'</button><button class="btn ghost" type="button" data-b="ans">'+F.T({en:"Show answer",uz:"Javobni ko'rsatish"})+'</button><button class="btn ghost" type="button" data-b="rst">'+F.T({en:"Reset",uz:"Qaytadan"})+'</button></div></div>'},
init:function(F,root){var shown=false;
function q(s){return root.querySelector(s)}
function sel(k,i){return q("#de-"+k+i)}
function calc(){var b={},i,t,a=0,l=0,e=0,ok=0,open=0;for(i=0;i<AC.length;i++)b[AC[i][0]]=0;
 for(i=0;i<TX.length;i++){var d=sel("d",i).value,c=sel("c",i).value,m=q('[data-m="'+i+'"]');if(d)b[d]+=TX[i][1];if(c)b[c]-=TX[i][1];if(!!d!==!!c)open++;var right=d===TX[i][2]&&c===TX[i][3];if(right)ok++;
  m.textContent=shown&&(d||c)?(right?" ✓":" ✗"):"";m.style.color=right?"#2e6b3f":"#b5452f"}
 for(i=0;i<AC.length;i++){t=AC[i][1];var v=b[AC[i][0]];if(t==="A")a+=v;else if(t==="L")l-=v;else e-=v}
 var df=a-l-e;q('[data-o="a"]').textContent=N(F,a);q('[data-o="l"]').textContent=N(F,l);q('[data-o="e"]').textContent=N(F,e);q('[data-o="d"]').textContent=N(F,df);q('[data-o="dw"]').className=df?"neg":"";
 var msg;if(open)msg=F.T({en:open+" entry(ies) have only one side. The equation is off by "+N(F,df)+" so'm.",uz:open+" ta yozuvning faqat bitta tomoni bor. Tenglama "+N(F,df)+" so'mga farq qilyapti."});
 else if(ok===TX.length)msg=F.T({en:"All 5 correct and balanced. Profit this month: "+N(F,3e6)+" so'm (sales − flour − rent).",uz:"5 tasi ham to'g'ri va teng. Shu oylik foyda: "+N(F,3e6)+" so'm (sotuv − un − ijara)."});
 else if(shown)msg=F.T({en:"Balanced, but "+(TX.length-ok)+" entry(ies) use the wrong accounts. A trial balance would not catch that.",uz:"Teng, lekin "+(TX.length-ok)+" ta yozuvda hisob noto'g'ri. Sinov balansi buni sezmaydi."});
 else msg=F.T({en:"Debits equal credits, so the equation balances. Press Check to see if the accounts are right.",uz:"Debet kreditga teng, shuning uchun tenglama to'g'ri. Hisoblar to'g'rimi, bilish uchun Tekshirishni bosing."});
 q('[data-o="msg"]').textContent=msg}
for(var i=0;i<TX.length;i++){sel("d",i).onchange=calc;sel("c",i).onchange=calc}
q('[data-b="chk"]').onclick=function(){shown=true;calc()};
q('[data-b="ans"]').onclick=function(){for(var j=0;j<TX.length;j++){sel("d",j).value=TX[j][2];sel("c",j).value=TX[j][3]}shown=true;calc()};
q('[data-b="rst"]').onclick=function(){for(var j=0;j<TX.length;j++){sel("d",j).value="";sel("c",j).value=""}shown=false;calc()};
calc()}
}})();

/* ---- rule-72-tool ---- */
window.FINAI_TOOLS=window.FINAI_TOOLS||{};
FINAI_TOOLS["rule-72-tool"]=(function(){
function rng(id,lab,v,mn,mx,st){return '<label for="r72-'+id+'">'+lab+' <span class="val" id="r72-'+id+'v"></span></label><input type="range" id="r72-'+id+'" min="'+mn+'" max="'+mx+'" step="'+st+'" value="'+v+'">'}
function tile(lab,id){return '<div id="r72-'+id+'w"><small>'+lab+'</small><b id="r72-'+id+'"></b></div>'}
return{
html:function(F){return '<h2>'+F.T({en:"Rule of 72 vs the exact answer",uz:"72 qoidasi va aniq javob"})+'</h2><p class="lead">'+F.T({en:"Move the rate. See where the shortcut drifts, and what inflation leaves you.",uz:"Stavkani o'zgartiring. Qisqa yo'l qayerda adashishini va inflyatsiyadan keyin nima qolishini ko'ring."})+'</p><div class="calc">'+
'<div style="display:flex;flex-wrap:wrap;gap:6px"><button type="button" class="btn ghost" data-p="7">'+F.T({en:"Inflation 7%",uz:"Inflyatsiya 7%"})+'</button><button type="button" class="btn ghost" data-p="17">'+F.T({en:"Ipoteka 17%",uz:"Ipoteka 17%"})+'</button></div>'+
rng("r",F.T({en:"Yearly rate",uz:"Yillik stavka"}),17,0.5,50,0.5)+rng("i",F.T({en:"Inflation",uz:"Inflyatsiya"}),7,0,30,0.5)+
'<div class="out" aria-live="polite">'+tile(F.T({en:"Rule of 72",uz:"72 qoidasi"}),"a")+tile(F.T({en:"Exact: ln 2 ÷ ln(1+r)",uz:"Aniq: ln 2 ÷ ln(1+r)"}),"b")+
tile(F.T(/* TODO-UZ */{en:"Rule's error",uz:"Qoidaning xatosi"}),"c")+
tile(F.T(/* TODO-UZ */{en:"Real doubling (after inflation)",uz:"Real ikki baravar (inflyatsiyadan keyin)"}),"d")+'</div></div>'},
init:function(F,root){function g(id){return root.querySelector("#r72-"+id)}
var uz=F.lang()==="uz",Y=F.T({en:" yrs",uz:" yil"});
function n(x,d){var s=x.toFixed(d);return uz?s.replace(".",","):s}
function up(){var R=+g("r").value,I=+g("i").value,r=R/100,i=I/100;
g("rv").textContent=n(R,1)+"%";g("iv").textContent=n(I,1)+"%";
var a=72/R,b=Math.LN2/Math.log(1+r),e=a-b,p=Math.abs(e)/b*100;
g("a").textContent=n(a,1)+Y;g("b").textContent=n(b,1)+Y;
g("c").textContent=(e<0?"−":"+")+n(Math.abs(e),2)+Y+" ("+n(p,1)+"%)";g("cw").className=p>5?"neg":"";
var q=(1+r)/(1+i)-1;
if(q<=0){g("d").textContent=F.T({en:"never",uz:"hech qachon"});g("dw").className="neg"}
else{g("d").textContent=n(Math.LN2/Math.log(1+q),1)+Y+" · "+n(q*100,1)+"%";g("dw").className=""}}
g("r").oninput=up;g("i").oninput=up;
var ps=root.querySelectorAll("[data-p]");
ps[0].onclick=function(){g("r").value=7;up()};ps[1].onclick=function(){g("r").value=17;up()};
up()}
}})();

/* ---- survivorship-tool ---- */
window.FINAI_TOOLS=window.FINAI_TOOLS||{};
FINAI_TOOLS["survivorship-tool"]={
html:function(F){var T=F.T;return '<h2>'+T({en:"Hide the failures, fool the average",uz:"Muvaffaqiyatsizlarni yashirsangiz, o'rtacha aldaydi"})+'</h2><p class="lead">'+T({en:"Simulated data, for illustration only. Compare the average with and without the ones that failed.",uz:"Simulyatsiya qilingan ma'lumot, faqat tushuntirish uchun. O'rtachani muvaffaqiyatsizlar bilan va ularsiz solishtiring."})+'</p><div class="calc">'+
'<div><label for="sv-set">'+T({en:"Dataset (simulated)",uz:"Ma'lumotlar to'plami (simulyatsiya)"})+'</label> <select id="sv-set"><option value="f">'+T({en:"10 investment funds, yearly return",uz:"10 ta investitsiya fondi, yillik daromad"})+'</option><option value="s">'+T({en:"10 startups, total return",uz:"10 ta startap, umumiy daromad"})+'</option></select></div>'+
'<div><input type="checkbox" id="sv-show"> <label for="sv-show">'+T({en:"Show failed ones",uz:"Muvaffaqiyatsizlarni ko'rsatish"})+'</label></div>'+
'<div class="sv-bars" style="display:grid;gap:4px"></div>'+
'<div class="out" aria-live="polite"><div><small>'+T({en:"Survivors-only average",uz:"Faqat omon qolganlar o'rtachasi"})+'</small><b class="sv-a"></b></div><div><small>'+T({en:"Average of all",uz:"Hammasining o'rtachasi"})+'</small><b class="sv-b"></b></div><div class="sv-gt"><small>'+T({en:"Gap (bias)",uz:"Farq (xato)"})+'</small><b class="sv-g"></b></div></div>'+
'<p class="sv-n" style="margin:0;font-size:13px;color:#6b6b6b"></p></div>';},
init:function(F,root){
var D={f:{s:[8,9,10,10,11,12],x:[-10,-6,-2,1]},s:{s:[40,80,150,300],x:[-100,-100,-100,-100,-100,-100]}},q=function(c){return root.querySelector(c)};
function avg(a){var t=0,i;for(i=0;i<a.length;i++)t+=a[i];return t/a.length}
function p(v){var r=Math.round(v*10)/10,s=(r>0?"+":"")+r+"%";return F.lang()=="uz"?s.replace(".",","):s}
function draw(){var d=D[q("#sv-set").value],sh=q("#sv-show").checked,all=d.s.concat(d.x),m=0,h="",i,v,f,w;
 for(i=0;i<all.length;i++)m=Math.max(m,Math.abs(all[i]));
 for(i=0;i<all.length;i++){v=all[i];f=i>=d.s.length;w=Math.max(2,Math.round(Math.abs(v)/m*100));
  h+='<div style="display:flex;align-items:center;gap:8px;font-size:13px'+(f&&!sh?';color:#55665b':'')+'"><span style="width:62px;flex:none">'+(f?(f&&!sh?'?':'✕ '):'✓ ')+(i+1)+'</span><span style="flex:1;background:#eee;border-radius:6px;height:14px'+(f&&!sh?';opacity:.25':'')+'"><span style="display:block;height:14px;border-radius:6px;width:'+(f&&!sh?100:w)+'%;background:'+(f&&!sh?'#ccc':(v<0?'#c0392b':'#4f7359'))+'"></span></span><span style="width:56px;text-align:right">'+(f&&!sh?'—':p(v))+'</span></div>'}
 q(".sv-bars").innerHTML=h;
 var a=avg(d.s),b=avg(all),g=a-b;
 q(".sv-a").innerHTML=p(a);q(".sv-b").innerHTML=sh?p(b):T2({en:"hidden",uz:"yashirin"});
 q(".sv-g").innerHTML=sh?p(g):"?";q(".sv-gt").className=sh&&g>0?"neg sv-gt":"sv-gt";
 q(".sv-n").innerHTML=sh?F.T({en:"The survivors-only average overstates the real result by "+p(g).replace("+","").replace("%","")+" percentage points.",uz:"Faqat omon qolganlar o'rtachasi haqiqiy natijani "+p(g).replace("+","").replace("%","")+" foiz punktga oshirib ko'rsatadi."}):F.T({en:"You only see "+d.s.length+" of 10. Tick the box to reveal the rest.",uz:"Siz 10 tadan faqat "+d.s.length+" tasini ko'ryapsiz. Qolganini ko'rish uchun belgilang."})}
function T2(o){return F.T(o)}
q("#sv-set").onchange=draw;q("#sv-show").onchange=draw;draw()}
};

/* ---- pandas-first-tool ---- */
window.FINAI_TOOLS=window.FINAI_TOOLS||{};
FINAI_TOOLS["pandas-first-tool"]=(function(){
var D=[["2026-09","food",1250000],["2026-09","transport",180000],["2026-09","phone",90000],["2026-10","food",1310000],["2026-10","transport",null],["2026-10","phone",95000],["2026-11","food",1180000],["2026-11","transport",210000]];
var B=[["df","df"],["head","df.head()"],["dropna","df.dropna()"],["gb","df.groupby('category')['amount'].sum()"],["sort","df.sort_values('amount', ascending=False)"]];
function rows(){var r=[];for(var i=0;i<D.length;i++)r.push({i:i,m:D[i][0],c:D[i][1],a:D[i][2]});return r}
// dtype is float64 whenever the source column holds a NaN (pandas keeps it after dropna)
var FL=(function(){for(var i=0;i<D.length;i++)if(D[i][2]===null)return true;return false})();
function num(v){return v===null?"NaN":(FL?v+".0":""+v)}
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;")}
function tbl(head,body,foot){var h='<table style="border-collapse:collapse;font:13px/1.4 ui-monospace,Menlo,monospace;white-space:nowrap"><tr>';
for(var i=0;i<head.length;i++)h+='<th style="padding:3px 10px;text-align:'+(i?'right':'left')+';border-bottom:1px solid #ccc">'+(head[i]?esc(head[i]):'<span class="sr-only">index</span>')+'</th>';h+='</tr>';
for(var r=0;r<body.length;r++){h+='<tr>';for(var c=0;c<body[r].length;c++){var v=body[r][c];h+='<td style="padding:3px 10px;text-align:'+(c?'right':'left')+(c?'':';font-weight:700')+(v==="NaN"?';color:#b3261e':'')+'">'+esc(v)+'</td>'}h+='</tr>'}
return h+'</table>'+(foot?'<div style="font:13px ui-monospace,Menlo,monospace;margin-top:4px">'+esc(foot)+'</div>':'')}
function df(r){var b=[];for(var i=0;i<r.length;i++)b.push([r[i].i,r[i].m,r[i].c,num(r[i].a)]);return tbl(["","month","category","amount"],b)}
function run(k){var r=rows(),i;
if(k==="head")return df(r.slice(0,5));
if(k==="dropna"){var o=[];for(i=0;i<r.length;i++)if(r[i].a!==null)o.push(r[i]);return df(o)}
if(k==="sort"){var n=[],z=[];for(i=0;i<r.length;i++)(r[i].a===null?z:n).push(r[i]);n.sort(function(x,y){return y.a-x.a||x.i-y.i});return df(n.concat(z))}
if(k==="gb"){var s={},ks=[];for(i=0;i<r.length;i++){var c=r[i].c;if(!(c in s)){s[c]=0;ks.push(c)}if(r[i].a!==null)s[c]+=r[i].a}
ks.sort();var b=[["category",""]];for(i=0;i<ks.length;i++)b.push([ks[i],num(s[ks[i]])]);return tbl(["","amount"],b,"Name: amount, dtype: "+(FL?"float64":"int64"))}
return df(r)}
/* TODO-UZ */
var NOTE={df:{en:"8 rows. The missing transport amount shows as NaN, so the whole column becomes float (1250000.0).",uz:"8 qator. Yo'q transport summasi NaN bo'lib ko'rinadi, shuning uchun butun ustun float bo'ladi (1250000.0)."},
head:{en:"First 5 rows (head's default).",uz:"Birinchi 5 qator (head standarti)."},
dropna:{en:"Row 4 is gone, and the index keeps its old labels: 3 jumps to 5. df itself is unchanged unless you assign it.",uz:"4-qator o'chdi, indeks eski belgilarini saqlaydi: 3 dan keyin 5. Natijani saqlamasangiz, df o'zgarmaydi."},
gb:/* TODO-UZ */{en:"Totals per category; NaN is skipped, so transport = 180000 + 210000. ['amount'] picks one column, so pandas doesn't try to sum the text columns.",uz:"Toifa bo'yicha jami; NaN tashlab ketiladi: transport = 180000 + 210000. ['amount'] bitta ustunni tanlaydi, shunda pandas matnli ustunlarni qo'shishga urinmaydi."},
sort:{en:"Largest first. NaN goes last by default (na_position='last').",uz:"Eng kattasi birinchi. NaN odatda oxiriga tushadi (na_position='last')."}};
return{
html:function(F){var h='<h2>'+F.T({en:"Run pandas on the spending table",uz:"Xarajatlar jadvalida pandas ishlating"})+'</h2><p class="lead">'+F.T({en:"Tap a line of code and see what pandas would print.",uz:"Kod qatorini bosing va pandas nima chiqarishini ko'ring."})+'</p><div class="calc"><div role="group" aria-label="pandas" style="display:flex;flex-wrap:wrap;gap:6px">';
for(var i=0;i<B.length;i++)h+='<button type="button" class="btn'+(i?' ghost':' ink')+'" data-k="'+B[i][0]+'" style="font:13px ui-monospace,Menlo,monospace;text-transform:none">'+esc(B[i][1])+'</button>';
return h+'</div><div aria-live="polite"><pre data-o="code" style="margin:12px 0 6px;font-size:13px;white-space:pre-wrap"></pre><div data-o="tbl" style="overflow-x:auto;-webkit-overflow-scrolling:touch;max-width:100%"></div><p data-o="note" style="font-size:14px;margin:10px 0 0"></p></div></div>'},
init:function(F,root){var bs=root.querySelectorAll("[data-k]");
function q(n){return root.querySelector('[data-o="'+n+'"]')}
function show(k){for(var i=0;i<bs.length;i++){var on=bs[i].getAttribute("data-k")===k;bs[i].className="btn"+(on?" ink":" ghost");bs[i].setAttribute("aria-pressed",on?"true":"false")}
for(i=0;i<B.length;i++)if(B[i][0]===k)q("code").textContent=">>> "+B[i][1];
q("tbl").innerHTML=run(k);q("note").innerHTML=F.T(NOTE[k])}
for(var i=0;i<bs.length;i++)bs[i].onclick=function(){show(this.getAttribute("data-k"))};
show("df")}
}})();

/* ---- overfitting-tool ---- */
window.FINAI_TOOLS=window.FINAI_TOOLS||{};
FINAI_TOOLS["overfitting-tool"]={
html:function(F){var T=F.T;return '<h2>'+T({en:"Fit the dots, then test",uz:"Nuqtalarni moslang, keyin tekshiring"})+'</h2><p class="lead">'+T({en:"Green dots train the model. Gold dots stay hidden until testing. Raise the degree and watch both errors.",uz:"Yashil nuqtalar modelni o'qitadi. Oltin nuqtalar test uchun yashirilgan. Darajani oshirib, ikkala xatoni kuzating."})+'</p><div class="calc">'+
'<svg class="of-p" viewBox="0 0 320 200" style="width:100%;background:#f6f3ea;border-radius:16px" role="img" aria-label="'+T({en:"Polynomial fit chart",uz:"Polinom moslash grafigi"})+'"></svg>'+
'<div><label for="of-d">'+T({en:"Polynomial degree",uz:"Polinom darajasi"})+'</label><input type="range" id="of-d" min="1" max="9" step="1" value="1"> <span class="val of-dv">1</span></div>'+
'<div class="out" aria-live="polite"><div><small>'+T(/* TODO-UZ */{en:"Train error",uz:"O'qitish xatosi"})+'</small><b class="of-tr"></b></div><div class="of-tb"><small>'+T({en:"Test error (hidden dots)",uz:"Test xatosi (yashirin nuqtalar)"})+'</small><b class="of-te"></b></div></div>'+
'<p class="of-v" style="margin:0;font-weight:700"></p>'+
'<svg class="of-m" viewBox="0 0 320 96" style="width:100%" role="img" aria-label="'+T({en:"Error by degree",uz:"Daraja bo'yicha xato"})+'"></svg>'+
'<p style="margin:0;font-size:13px;color:#6b6b6b">'+T({en:"Bottom chart: train error (green) and test error (gold) for degrees 1–9.",uz:"Pastki grafik: 1–9 darajalar uchun o'qitish xatosi (yashil) va test xatosi (oltin)."})+'</p>'+
'<div><button type="button" class="btn ghost of-n">'+T({en:"New noisy data",uz:"Yangi shovqinli ma'lumot"})+'</button></div></div>';},
init:function(F,root){
var SEEDS=[19,46,1,72,27,64],si=0,D,W,G="#4f7359",Y="#C9A24A",q=function(c){return root.querySelector(c)};
function rng(s){return function(){s=(s*16807)%2147483647;return (s-1)/2147483646}}
function gs(r){var u=r()||1e-9,v=r();return Math.sqrt(-2*Math.log(u))*Math.cos(6.2832*v)}
function f(x){return 0.4+0.8*Math.sin(3*x)}
function data(seed){var r=rng(seed),tr=[],te=[],i,x;
 for(i=0;i<10;i++){x=-0.95+i*1.9/9+(r()-.5)*0.17;tr.push([x,f(x)+0.3*gs(r)])}
 for(i=0;i<12;i++){x=-0.98+1.96*r();te.push([x,f(x)+0.3*gs(r)])}return [tr,te]}
function fit(p,d){var n=d+1,A=[],i,j,k,c,w=[];for(i=0;i<n;i++){A[i]=[];for(j=0;j<=n;j++)A[i][j]=0}
 p.forEach(function(o){var pw=[],t=1;for(i=0;i<n;i++){pw[i]=t;t*=o[0]}for(i=0;i<n;i++){for(j=0;j<n;j++)A[i][j]+=pw[i]*pw[j];A[i][n]+=pw[i]*o[1]}});
 for(i=0;i<n;i++){k=i;for(j=i+1;j<n;j++)if(Math.abs(A[j][i])>Math.abs(A[k][i]))k=j;c=A[i];A[i]=A[k];A[k]=c;
  for(j=i+1;j<n;j++){c=A[j][i]/A[i][i];for(k=i;k<=n;k++)A[j][k]-=c*A[i][k]}}
 for(i=n-1;i>=0;i--){c=A[i][n];for(j=i+1;j<n;j++)c-=A[i][j]*w[j];w[i]=c/A[i][i]}return w}
function ev(w,x){var y=0;for(var i=w.length-1;i>=0;i--)y=y*x+w[i];return y}
function er(w,p){var s=0;p.forEach(function(o){var e=ev(w,o[0])-o[1];s+=e*e});return Math.sqrt(s/p.length)}
function X(x){return 10+(x+1)*150}function Yp(y){return 180-(y+1.1)*55}
function num(v){var s=v.toFixed(2);return F.lang()==="uz"?s.replace(".",","):s}
function load(){D=data(SEEDS[si]);W=[];for(var d=1;d<=9;d++){var w=fit(D[0],d);W.push([w,er(w,D[0]),er(w,D[1])])}}
function draw(){var d=+q("#of-d").value,w=W[d-1],i,x,y,pts=[],s="",m="",best=0;
 for(i=0;i<=160;i++){x=-1+i/80;y=Math.max(-1.6,Math.min(2.4,ev(w[0],x)));pts.push(X(x).toFixed(1)+","+Yp(y).toFixed(1))}
 s+='<polyline points="'+pts.join(" ")+'" fill="none" stroke="#1E3324" stroke-width="2.5"/>';
 D[1].forEach(function(p){s+='<circle cx="'+X(p[0])+'" cy="'+Yp(p[1])+'" r="5" fill="none" stroke="'+Y+'" stroke-width="2.5"/>'});
 D[0].forEach(function(p){s+='<circle cx="'+X(p[0])+'" cy="'+Yp(p[1])+'" r="5" fill="'+G+'"/>'});
 q(".of-p").innerHTML=s;q(".of-dv").textContent=d;
 q(".of-tr").textContent=num(w[1]);q(".of-te").textContent=num(w[2]);
 for(i=1;i<9;i++)if(W[i][2]<W[best][2])best=i;
 q(".of-tb").className="of-tb"+(w[2]>1.5*W[best][2]?" neg":"");
 var r=w[2]/W[best][2],v=d-1<best?/* TODO-UZ */{en:"Underfitting: too simple, misses the pattern.",uz:"Underfitting: juda sodda, qonuniyatni ilg'amaydi."}:d-1===best?/* TODO-UZ */{en:"Sweet spot: lowest test error.",uz:"Eng yaxshi nuqta: test xatosi eng past."}:/* TODO-UZ */{en:"Overfitting: chasing noise. Test error is "+r.toFixed(1)+"× the best.",uz:"Overfitting: shovqin ortidan quvyapti. Test xatosi eng yaxshisidan "+r.toFixed(1).replace(".",",")+" baravar katta."};
 q(".of-v").textContent=F.T(v);
 function ln(k,c){var p=[];for(var j=0;j<9;j++)p.push((20+j*35)+","+(86-Math.min(W[j][k],1.6)*48).toFixed(1));return '<polyline points="'+p.join(" ")+'" fill="none" stroke="'+c+'" stroke-width="2.5"/>'}
 m+='<line x1="'+(20+(d-1)*35)+'" y1="4" x2="'+(20+(d-1)*35)+'" y2="88" stroke="#1E3324" stroke-dasharray="3 3"/>'+ln(1,G)+ln(2,Y);
 for(i=0;i<9;i++)m+='<text x="'+(20+i*35)+'" y="96" font-size="9" text-anchor="middle" fill="#6b6b6b">'+(i+1)+'</text>';
 q(".of-m").innerHTML=m}
q("#of-d").oninput=draw;q(".of-n").onclick=function(){si=(si+1)%SEEDS.length;load();draw()};
load();draw()}};

/* ---- neural-net-tool ---- */
window.FINAI_TOOLS=window.FINAI_TOOLS||{};
FINAI_TOOLS["neural-net-tool"]={
 html:function(F){
  var T=F.T;
  function r(id,lab,v,mn,mx,st){return '<div><label for="'+id+'">'+lab+' · <span class="val" id="'+id+'v"></span></label><input type="range" id="'+id+'" min="'+mn+'" max="'+mx+'" step="'+st+'" value="'+v+'"></div>'}
  return '<h2>'+T({en:"Play with <em>one neuron</em>",uz:"<em>Bitta neyron</em> bilan o'ynang"})+'</h2>'+
  '<p class="lead">'+T({en:"Toy loan check: move inputs, weights and bias, and watch the output change.",uz:"O'yinchoq kredit tekshiruvi: kirish, vazn va siljishni o'zgartiring, natijani kuzating."})+'</p>'+
  '<div class="calc">'+
  '<svg id="nnsvg" viewBox="0 0 320 150" role="img" aria-label="'+T({en:"Neuron diagram",uz:"Neyron sxemasi"})+'" style="width:100%;max-width:420px;display:block;margin:0 auto 12px;font:11px Inter,sans-serif"></svg>'+
  r("nnx1",T({en:"x₁ income score",uz:"x₁ daromad bahosi"}),0.8,0,1,0.05)+
  r("nnx2",T({en:"x₂ debt ratio",uz:"x₂ qarz ulushi"}),0.3,0,1,0.05)+
  r("nnw1",T({en:"w₁ weight",uz:"w₁ vazn"}),3,-5,5,0.1)+
  r("nnw2",T({en:"w₂ weight",uz:"w₂ vazn"}),-4,-5,5,0.1)+
  r("nnb",T({en:"b bias",uz:"b siljish"}),-0.5,-5,5,0.1)+
  '<div><label for="nnact">'+T({en:"Activation",uz:"Aktivatsiya"})+'</label> <select id="nnact" style="padding:6px 10px;border-radius:10px;border:1px solid #d9e2da;font:inherit"><option value="s">Sigmoid</option><option value="r">ReLU</option></select></div>'+
  '<p id="nnf" style="font-family:JetBrains Mono,monospace;font-size:13px;margin:12px 0;overflow-wrap:anywhere"></p>'+
  '<div class="out" aria-live="polite"><div><small>'+T({en:"Weighted sum z",uz:"Vaznli yig'indi z"})+'</small><b id="nnz"></b></div><div><small>'+T({en:"Output",uz:"Natija"})+'</small><b id="nny"></b></div><div id="nndw"><small>'+T({en:"Toy decision (≥ 0.5)",uz:"O'yinchoq qaror (≥ 0,5)"})+'</small><b id="nnd"></b></div></div>'+
  '<p class="lead" style="font-size:13px;margin-top:12px">'+T({en:"Made-up model for learning only, not a real credit rule.",uz:"Faqat o'rganish uchun to'qima model, haqiqiy kredit qoidasi emas."})+'</p></div>';
 },
 init:function(F,root){
  function $(id){return root.querySelector("#"+id)}
  var uz=F.lang()==="uz";
  function n(v,d){var s=Math.abs(v).toFixed(d);if(uz)s=s.replace(".",",");return (v<0?"−":"")+s}
  function line(x1,y1,x2,y2,w){return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+(w<0?"#A8432F":"#4f7359")+'" stroke-width="'+(1+Math.abs(w)*1.4).toFixed(1)+'" stroke-linecap="round"/>'}
  function circ(x,y,rr,fill,txt,col){return '<circle cx="'+x+'" cy="'+y+'" r="'+rr+'" fill="'+fill+'" stroke="#1E3324" stroke-width="1.5"/><text x="'+x+'" y="'+(y+4)+'" text-anchor="middle" fill="'+(col||"#1E3324")+'" font-weight="700">'+txt+'</text>'}
  function txt(x,y,t,c){return '<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+(c||"#5d6f64")+'">'+t+'</text>'}
  function calc(){
   var x1=+$("nnx1").value,x2=+$("nnx2").value,w1=+$("nnw1").value,w2=+$("nnw2").value,b=+$("nnb").value,a=$("nnact").value;
   $("nnx1v").textContent=n(x1,2);$("nnx2v").textContent=n(x2,2);$("nnw1v").textContent=n(w1,1);$("nnw2v").textContent=n(w2,1);$("nnbv").textContent=n(b,1);
   var z=w1*x1+w2*x2+b,y=a==="s"?1/(1+Math.exp(-z)):Math.max(0,z);
   $("nnf").textContent="z = "+n(w1,1)+"×"+n(x1,2)+" + ("+n(w2,1)+")×"+n(x2,2)+" + ("+n(b,1)+") = "+n(z,2)+"  →  "+(a==="s"?"sigmoid":"ReLU")+"(z) = "+n(y,2);
   $("nnz").textContent=n(z,2);$("nny").textContent=n(y,2);
   var ok=y>=0.5;$("nnd").textContent=ok?F.T({en:"Approve",uz:"Tasdiqlash"}):F.T({en:"Decline",uz:"Rad etish"});$("nndw").className=ok?"":"neg";
   var g=Math.max(0,Math.min(1,a==="s"?y:y/5)),fill="rgba(201,162,74,"+(0.15+0.85*g).toFixed(2)+")";
   $("nnsvg").innerHTML=line(40,40,160,75,w1)+line(40,110,160,75,w2)+line(190,75,270,75,1)+
    txt(100,46,"w₁ "+n(w1,1),w1<0?"#A8432F":"#4f7359")+txt(100,112,"w₂ "+n(w2,1),w2<0?"#A8432F":"#4f7359")+
    circ(40,40,20,"#e6eee3",n(x1,2))+circ(40,110,20,"#e6eee3",n(x2,2))+
    circ(175,75,28,"#1E3324","Σ",'#fff')+txt(175,122,"z "+n(z,2)+" · b "+n(b,1))+
    circ(280,75,24,fill,n(y,2))+txt(280,122,a==="s"?"sigmoid":"ReLU")+
    txt(40,145,"x")+txt(280,22,"y");
  }
  ["nnx1","nnx2","nnw1","nnw2","nnb"].forEach(function(k){$(k).oninput=calc});$("nnact").onchange=calc;calc();
 }
};
