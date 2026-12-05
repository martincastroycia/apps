/* Service worker: es lo que hace que la aplicación abra sin internet.
   Guarda el programa (que casi nunca cambia) y la última copia de los datos.
   VER lo pone el programa de Mariano al publicar: cuando cambia, el teléfono
   se baja el programa nuevo solo. */
var VER = "218829dc11f0";
var C_PROG = "rutas-prog-" + VER;
var C_DATOS = "rutas-datos";

var SHELL = ["./", "index.html", "estilo.css", "app.js", "runtime.js", "manifest.json", "icono-192.png", "icono-512.png", "icono-mask.png"];

self.addEventListener("install", function(e){
  /* cache:"reload" a proposito: con addAll pelado el navegador puede servir el
     archivo viejo de su propio cache http y el telefono se queda con el programa
     de antes aunque el service worker sea nuevo. */
  e.waitUntil(caches.open(C_PROG).then(function(c){
    return Promise.all(SHELL.map(function(u){
      return fetch(u, {cache:"reload"}).then(function(r){
        if(r && r.ok) return c.put(u, r);
      }).catch(function(){});
    }));
  }).then(function(){ return self.skipWaiting(); }));
});

self.addEventListener("activate", function(e){
  e.waitUntil(caches.keys().then(function(ks){
    return Promise.all(ks.map(function(k){
      if(k !== C_PROG && k !== C_DATOS) return caches.delete(k);
    }));
  }).then(function(){ return self.clients.claim(); }));
});

function esDatos(url){ return /\/d\/[^/]+\.enc$/.test(url); }

self.addEventListener("fetch", function(e){
  var req = e.request;
  if(req.method !== "GET") return;
  var url = new URL(req.url);
  if(url.origin !== location.origin) return;

  /* v.json queda afuera a propósito: es la señal de si hay internet.
     Si lo guardáramos, el teléfono creería que hay señal cuando no la hay. */
  if(/\/v\.json$/.test(url.pathname)) return;
  /* v319: las fotos del catalogo las guarda la pagina en «cat-fotos» (no se borran al cambiar el programa) */
  if(/\/cat\/fotos\//.test(url.pathname)) return;

  /* Los datos: primero internet (para tener lo del día), y si no hay señal
     sale la última copia guardada. */
  if(esDatos(url.pathname)){
    e.respondWith(
      fetch(req).then(function(r){
        if(r && r.ok){
          var copia = r.clone();
          caches.open(C_DATOS).then(function(c){ c.put(req.url, copia); });
        }
        return r;
      }).catch(function(){
        return caches.match(req.url);
      })
    );
    return;
  }

  /* El programa: primero lo guardado (abre al toque) y se actualiza atrás. */
  /* [stated] 17/9/2026: index.html era el UNICO archivo que se servia de la copia
     guardada y NUNCA se refrescaba solo. Los demas (runtime.js, app.js, estilo.css)
     si, por el camino de abajo. Resultado: al telefono le llego el programa nuevo
     con la pagina vieja, y las etiquetas que agregamos en la pagina no estaban.
     Ahora se sirve lo guardado -sigue abriendo al toque y sin senal- y se pide la
     version nueva por atras, para la proxima vez. */
  if(req.mode === "navigate"){
    e.respondWith(caches.match("index.html").then(function(c){
      if(c){
        fetch("index.html", {cache:"reload"}).then(function(r){
          if(r && r.ok) caches.open(C_PROG).then(function(k){ k.put("index.html", r); });
        }).catch(function(){});
        return c;
      }
      return fetch(req);
    }));
    return;
  }
  /* 3.24: «no-cache» = preguntarle al servidor si cambio. Sin esto, si el telefono habia pedido el programa
     hasta 10 minutos antes de publicar, el navegador le devolvia su copia y lo nuevo no se veia. */
  e.respondWith(caches.match(req).then(function(c){
    if(c){
      fetch(req, {cache:"no-cache"}).then(function(r){
        if(r && r.ok) caches.open(C_PROG).then(function(k){ k.put(req, r); });
      }).catch(function(){});
      return c;
    }
    return fetch(req);
  }));
});
