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
