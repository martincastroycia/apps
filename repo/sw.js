/* v230: [stated] 5/11/2026 Jorge no podia entrar: «Se ha interrumpido la conexion · ERR_NETWORK_CHANGED» -> «y no se puede solucionar?».
   La app del repositor se bajaba entera cada vez que se abria: si la senal cambiaba en ese momento, no abria.
   Ahora primero prueba internet (8 s) para tener lo del dia y, si no hay o falla, abre la ultima copia guardada. */
var C = "repo-app";
var SHELL = ["./", "index.html", "manifest.json", "icono-192.png", "icono-512.png", "icono-mask.png"];
self.addEventListener("install", function(e){
  e.waitUntil(caches.open(C).then(function(c){
    return Promise.all(SHELL.map(function(u){ return fetch(u, {cache:"reload"}).then(function(r){ if(r && r.ok) return c.put(u, r); }).catch(function(){}); }));
  }).then(function(){ return self.skipWaiting(); }));
});
self.addEventListener("activate", function(e){ e.waitUntil(self.clients.claim()); });
self.addEventListener("fetch", function(e){
  var q = e.request;
  if(q.method !== "GET") return;
  var u = new URL(q.url);
  if(u.origin !== location.origin || q.url.indexOf(self.registration.scope) !== 0) return;
  var clave = (q.mode === "navigate" || /\/(index\.html)?$/.test(u.pathname)) ? "index.html" : u.pathname.split("/").pop();
  e.respondWith(
    Promise.race([
      fetch(q, {cache:"no-store"}).then(function(r){
        if(r && r.ok){ var cp = r.clone(); caches.open(C).then(function(c){ c.put(clave, cp); }); }
        return r;
      }),
      new Promise(function(res, rej){ setTimeout(function(){ rej(new Error("lento")); }, 8000); })
    ])['catch'](function(){
      return caches.open(C).then(function(c){ return c.match(clave).then(function(m){ return m || c.match("index.html"); }); });
    })
  );
});

/* 3.40: aviso de mensaje nuevo con la app cerrada. Lo manda el «cartero» de Firebase (avisoChat) y dice solo que hay un mensaje:
   el contenido va cifrado. Al tocarlo abre la app en Mensajes. */
self.addEventListener("push", function(e){
  var d = {}; try{ d = e.data ? e.data.json() : {}; }catch(x){ d = {}; }
  var x = d.data || d || {};
  var t = x.titulo || "Ventas Castro", b = x.texto || "Tenés un mensaje nuevo";
  e.waitUntil(self.registration.showNotification(t, {body:b, icon:"icono-192.png", badge:"icono-192.png", tag:"chat", renotify:true,
    data:{u:self.registration.scope + "index.html#chat"}}));
});
self.addEventListener("notificationclick", function(e){
  e.notification.close();
  var u = (e.notification.data && e.notification.data.u) || self.registration.scope;
  e.waitUntil(self.clients.matchAll({type:"window", includeUncontrolled:true}).then(function(L){
    for(var i = 0; i < L.length; i++){
      if(L[i].url.indexOf(self.registration.scope) === 0 && "focus" in L[i]){
        try{ L[i].postMessage({chAbrir:1}); }catch(x){}
        return L[i].focus();
      }
    }
    return self.clients.openWindow(u);
  }));
});
