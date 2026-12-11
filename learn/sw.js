/* FinAI Learn service worker.
   Bump VERSION whenever you deploy changed files, so phones pick up the new shell. */
var VERSION="finai-learn-v1";
var SHELL_CACHE=VERSION+"-shell",RUNTIME_CACHE=VERSION+"-runtime",FONT_CACHE="finai-learn-fonts";
var SHELL=["./","index.html","track.html","lesson.html","learn.css","learn.js","catalog.js","tools.js","config.js","analytics.js","manifest.webmanifest",
 "../games/finai-logo.jpg","icons/icon-192.png","icons/icon-512.png","icons/icon-maskable-512.png","icons/apple-touch-icon.png"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(SHELL_CACHE).then(function(c){return c.addAll(SHELL)}).then(function(){return self.skipWaiting()}))});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(keys){return Promise.all(keys.filter(function(k){return k.indexOf("finai-learn-")===0&&k!==SHELL_CACHE&&k!==RUNTIME_CACHE&&k!==FONT_CACHE}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}))});
function put(name,req,res){var copy=res.clone();return caches.open(name).then(function(c){return c.put(req,copy)}).catch(function(){})}
function fromCache(req,opts){return caches.match(req,opts)}
self.addEventListener("fetch",function(e){var req=e.request;if(req.method!=="GET")return;var url=new URL(req.url);
 /* cross-origin: only Google Fonts may be cached; everything else (analytics, embeds) goes straight to the network */
 if(url.origin!==self.location.origin){
  if(url.hostname==="fonts.googleapis.com"||url.hostname==="fonts.gstatic.com"){
   e.respondWith(caches.open(FONT_CACHE).then(function(c){return c.match(req).then(function(hit){var net=fetch(req).then(function(res){if(res.ok||res.type==="opaque")c.put(req,res.clone());return res}).catch(function(){return hit});return hit||net})}))}
  return}
 /* pages: network first, cache fallback. ?id= is ignored so any lesson opens offline from the cached player */
 if(req.mode==="navigate"){
  e.respondWith(fetch(req).then(function(res){if(res.ok)put(RUNTIME_CACHE,req,res);return res}).catch(function(){
   return fromCache(req,{ignoreSearch:true}).then(function(hit){if(hit)return hit;var p=url.pathname;var f=/\/$/.test(p)?"index.html":p.split("/").pop();
    return fromCache(new URL(f,self.registration.scope).href,{ignoreSearch:true}).then(function(h2){return h2||fromCache(new URL("index.html",self.registration.scope).href)})})}));return}
 /* same-origin static files: stale-while-revalidate */
 e.respondWith(fromCache(req,{ignoreSearch:false}).then(function(hit){var net=fetch(req).then(function(res){if(res.ok&&res.type==="basic")put(RUNTIME_CACHE,req,res);return res});
  if(hit){e.waitUntil(net.catch(function(){}));return hit}return net}))});
