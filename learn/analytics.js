/* FinAI cookie-free analytics (GoatCounter). Does nothing unless FINAI_CONFIG.goatcounter is set.
   FA.ev(name,title) records an event, e.g. FA.ev("lesson_start/benford").
   Events are queued until count.js has loaded. No cookies, no personal data. */
(function(){
var C=window.FINAI_CONFIG||{},code=String(C.goatcounter||"").replace(/[^a-z0-9-]/gi,"").toLowerCase(),q=[];
var FA={enabled:!!code,queue:q,ev:function(){}};window.FA=FA;
if(!code)return;
function flush(){var gc=window.goatcounter;if(!gc||typeof gc.count!=="function")return false;
 while(q.length){var e=q.shift();try{gc.count({path:e[0],title:e[1]||e[0],event:true})}catch(x){}}return true}
FA.ev=function(name,title){if(!name)return;q.push([String(name),title?String(title):""]);flush()};
FA.flush=flush;
var s=document.createElement("script");s.async=true;s.src="https://gc.zgo.at/count.js";
s.setAttribute("data-goatcounter","https://"+code+".goatcounter.com/count");
s.onload=function(){flush();var n=0,iv=setInterval(function(){if(flush()||++n>20)clearInterval(iv)},250)};
(document.head||document.documentElement).appendChild(s);
})();
