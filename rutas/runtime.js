var G = JSON.parse(window.__G);
var DIAS = ['lunes','martes','miercoles','jueves','viernes','sabado'];
var DNOM = {lunes:'lunes',martes:'martes',miercoles:'miércoles',jueves:'jueves',viernes:'viernes',sabado:'sábado'};
var MESN = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
function esc(t){ return String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
function fmt(n){ return '$ ' + Math.round(n).toLocaleString('es-AR'); }
function fcorta(iso){ if(!iso) return '-'; return iso.slice(8,10)+'/'+iso.slice(5,7)+'/'+iso.slice(2,4); }
var CB=[],CP={},CF=[],PX=[],PB=[];
function fijarCat(v){ var k=(G.cat&&G.cat[v.g])||null; CB=(k&&k.bc)||G.bc||[]; CP=(k&&k.pc)||G.pc||{}; CF=(k&&k.fc)||G.fc||[]; PX=(k&&k.px)||[]; PB=(k&&k.pb)||[]; }
function rcan(f){ f=String(f||'').toUpperCase().trim(); if(f==='PORTAFOLIO BRANCA')return 'FRATELLI BRANCA'; if(f==='CELUSAL')return 'TIMBO SA (CELUSAL)'; if(f==='5 HISPANOS')return 'CINCO HISPANOS'; return (G.can&&G.can[f])||f; }
function okRg(c,n){ var r=c.rg; if(!r) return true; var f=rcan(n); var i; if(r.sin&&r.sin.length){ for(i=0;i<r.sin.length;i++) if(rcan(r.sin[i])===f) return false; } if(r.solo&&r.solo.length){ for(i=0;i<r.solo.length;i++) if(rcan(r.solo[i])===f) return true; return false; } return true; }
function focohtml(c){ if(!c.rg) return ''; var t=''; if(c.rg.foco) t='Hacé foco en <b>'+esc(c.rg.foco)+'</b>'; else if(c.rg.solo&&c.rg.solo.length) t='Solo comprale <b>'+c.rg.solo.map(esc).join(' · ')+'</b>'; if(c.rg.nota) t+=(t?' · ':'')+esc(c.rg.nota); if(!t) return ''; return '<div class="foco">★ '+t+'</div>'; }
function bnombre(c){ for(var i=0;i<(CB||[]).length;i++) if(String(CB[i].c)===String(c)) return CB[i].n; return 'Artículo '+c; }
/* El portafolio que le corresponde a ESTE cliente segun lo que es (kiosco,
   almacen, autoservicio...). Reemplazo al viejo bloque de 'X de 57', que le
   pedia Macallan a un kiosco y ademas mostraba menos de lo que el cliente
   realmente compra.
   v34: Branca vive SOLO aca arriba, en pfdia(). El recuadro que iba adentro
   de la ficha de cada cliente se saco entero: era la misma informacion en
   dos lugares. Y el cliente que nunca compro una botella de la familia no
   tiene portafolio (viene sin pf) y no figura en ningun lado. */
/* ABRIR EL CLIENTE SIN NAVEGAR.
   Antes cada renglon era un <a href=#cliN>. Adentro de la vista previa del
   panel el documento va por srcdoc, y ahi un salto con almohadilla no se
   resuelve contra la hoja sino contra la direccion del programa: al tocar un
   cliente, el marco del telefono cargaba EL PROGRAMA DE OFICINA adentro.
   Ahora no hay enlace: se busca el cliente, se abre y se lleva a la vista. */
function irCli(n){
  var e=document.getElementById('cli'+n); if(!e) return;
  try{ e.open=true; }catch(x){}
  try{ e.scrollIntoView({behavior:'smooth',block:'center'}); }catch(x){ e.scrollIntoView(); }
}
/* El logo de Branca, el que manda la fabrica. Va embebido en el archivo
   (no es un enlace) porque el vendedor abre la hoja sin internet.
   Va ENTERO, con el aguila: es el logo de la fabrica y no se recorta. Por eso
   va a 60 pixeles de alto y no a 44, para que el aguila se vea. Pesa 18 KB. */
var BOTELLA='<img class="pfimg" alt="Branca" src="data:image/png;base64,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">';
var MESC=['E','F','M','A','M','J','J','A','S','O','N','D'];
var MESL=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
/* La tira de 12 cuadritos. Va CON leyenda: sin ella no se entiende que es
   (lo pregunto el 12/9/2026 mirando la pantalla del telefono). El mes de
   referencia es hi.m1, el ultimo mes de los datos, no el mes de hoy. */
function pfbarra(hi){
  if(!hi || !hi.h) return '';
  var m1 = hi.m1 ? (parseInt(String(hi.m1).slice(5,7),10)-1) : (new Date()).getMonth();
  var h='<div class="pfmes">';
  for(var i=0;i<hi.h.length;i++){
    var mi=(m1-(hi.h.length-1-i)+24)%12;
    h+='<span class="'+(hi.h.charAt(i)==='1'?'pfmy':'pfmn')+'" title="'+MESL[mi]+'">'+MESC[mi]+'</span>';
  }
  return h+'</div><div class="pfnn">Cada cuadrito es un mes: el de la izquierda es el m\u00e1s viejo, el de la derecha el \u00faltimo. En verde los meses en que le vendiste algo de Branca.</div>';
}
function pfniv(c, T){
  var P=c.pf, hi=P.hi||null;
  function lista(tit, ti, fa){
    if(!(ti||[]).length && !(fa||[]).length) return '';
    var h='<div class="pfnt">'+tit+' <i>'+(ti||[]).length+' de '+((ti||[]).length+(fa||[]).length)+'</i></div><div class="pfnl">';
    (fa||[]).forEach(function(i){ h+='<span class="pfnf">'+esc(T.sk[i]||'')+'</span>'; });
    (ti||[]).forEach(function(i){ h+='<span class="pfnt2">'+esc(T.sk[i]||'')+' \u2713</span>'; });
    return h+'</div>';
  }
  var h='<details class="pfniv" onclick="event.stopPropagation()">'
       + '<summary>Todo lo de Branca de este cliente</summary><div class="pfnb">';
  if(hi){
    h+='<div class="pfnt">C\u00f3mo viene</div><div class="pfhi">'
      + '<b>'+hi.n+'</b> de los \u00faltimos 12 meses le vendiste algo de Branca'
      + (hi.u ? ' \u00b7 la \u00faltima vez en <b>'+mesLargo(hi.u)+'</b>' : '')
      + '</div>' + pfbarra(hi);
    if(hi.lt && hi.lt.length){
      var tot=0; hi.lt.forEach(function(p){ tot+=p[1]; });
      h+='<div class="pfnt">Litros que se llev\u00f3</div><div class="pfhi">'
        + hi.lt.map(function(p){ return mesLargo(p[0])+': <b>'+p[1].toLocaleString('es-AR')+' L</b>'; }).join(' \u00b7 ')
        + (hi.lt.length>1 ? ' \u00b7 total <b>'+(Math.round(tot*10)/10).toLocaleString('es-AR')+' L</b>' : '')
        + '</div>';
    }
  }
  h+=lista('Prioritarios', P.s, P.f)
   + lista('Recomendados', P.rs, P.rf)
   + lista('Complementarios', P.xs, P.xf)
   + '<div class="pfnn">En rojo lo que no le vend\u00e9s, con tilde lo que ya trabaja. El porcentaje de arriba se mide solo con los prioritarios, para poder comparar siempre contra lo mismo.</div>'
   + '</div></details>';
  return h;
}
function mesLargo(m){
  var MM=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
  var i=parseInt(String(m).slice(5,7),10)-1;
  return (MM[i]||m)+' '+String(m).slice(0,4);
}
function pfdia(D, v){
  if(!D||!D.c||!D.c.length) return '';
  var T=(G&&G.pf)||null; if(!T||!T.sk||!T.sk.length) return '';
  var l=D.c.filter(function(c){ return c.pf && !c.pf.nu && c.pf.f && c.pf.f.length; });
  if(!l.length) return '';
  l=l.slice().sort(function(a,b){ return (b.p||0)-(a.p||0); });
  var pfix=0;
  var h='<details class="pfdia"><summary><span class="pfbot">'+BOTELLA+'</span><span><b>Hoy podés sumar '+l.length+(l.length===1?' cliente':' clientes')+'</b><span class="pfsub">les falta algo del portafolio de Branca</span></span></summary><div class="pfdl">';
  l.forEach(function(c){
   var n=c.pf.s.length, tot=c.pf.s.length+c.pf.f.length;
   var pc=Math.round(100*n/tot), col= pc>=80?'#198754':(pc>=50?'#b8860b':'#c0392b');
   h+='<div class="pfdi" onclick="irCli('+c.n+')">'
     + '<div class="pfdn">'+esc(c.c)+bschip(c)+' <span class="pfchip" style="border-color:'+col+';color:'+col+'"><span class="pfpt" style="background:'+col+'"></span>'+n+'/'+tot+'</span></div>'
     + '<div class="pfdr">' + esc(c.pf.t) + '</div>'
     + '<div class="pfdf">Le falta: '+c.pf.f.slice(0,4).map(function(i){return esc(T.sk[i]||'');}).join(' · ')+(c.pf.f.length>4?' y '+(c.pf.f.length-4)+' más':'')+'</div>'
     + '<div class="pfdm">Compra '+fmt(c.p)+'/mes</div>'
     + pfniv(c, T)
     + (preToca(c, D, v) ? prehtml(c, v, 0) : '')
     + '</div>';
  });
  return h+'</div></details>';
}
/* ===== RELEVAMIENTO DE PRECIOS =====================================
   Solo existe si v.pre vino en los datos, y v.pre solo viaja si en la
   oficina esta PRENDIDO. Con la campana apagada, esta hoja es igual a la
   de siempre. Lo tomado queda en el telefono (funciona sin senal) y se
   manda al final en un texto, igual que el parte de los repositores. */
var PROMOS=[["","sin promo"],["cant","precio por cantidad (2x, 6x…)"],["esc","precio escalonado (x1, x3, x6)"],["combo","combo con otro producto"],["2x1","2x1"],["2da","2ª unidad al %"],["pct","% de descuento"],["pago","descuento con medio de pago"],["otra","promo sin detalle"]];
var PIDEC={"cant":1,"esc":1};
var PIDET={"cant":1,"esc":1,"combo":1};
var AUS=[["","—"],["nf","no lo encontré"],["ss","sin stock"],["nt","no trabaja la marca"]];
var PREGPS='', PREGPSEST='', PREGPSYA=0;
function preGPS(){
  try{ var g=lsGet('rg_gps_'+hoyIso()); if(g){ PREGPS=g; PREGPSEST='ok'; return; } }catch(e){}
  if(!navigator.geolocation){ PREGPSEST='sin'; return; }
  if(PREGPSYA) return;
  PREGPSYA=1; setTimeout(function(){ PREGPSYA=0; }, 60000);
  try{ if(navigator.permissions&&navigator.permissions.query){
    navigator.permissions.query({name:'geolocation'}).then(function(st){
      if(st.state==='denied' && PREGPSEST!=='no'){ PREGPSEST='no'; try{ pintar(); }catch(e){} }
      try{ st.onchange=function(){ if(st.state!=='denied'){ PREGPSEST=''; PREGPSYA=0; preGPS(); } }; }catch(e){}
    })['catch'](function(){});
  } }catch(e){}
  try{
    navigator.geolocation.getCurrentPosition(function(p){
      var c=p.coords||{};
      PREGPS=(Math.round(c.latitude*100000)/100000)+','+(Math.round(c.longitude*100000)/100000)+','+Math.round(c.accuracy||0);
      PREGPSEST='ok';
      lsSet('rg_gps_'+hoyIso(), PREGPS); preCont();
      try{ pintar(); }catch(e){}
    }, function(e){ var nu=(e&&e.code===1)?'no':''; if(nu!==PREGPSEST){ PREGPSEST=nu; try{ pintar(); }catch(e2){} } },
      {enableHighAccuracy:true, timeout:12000, maximumAge:300000});
  }catch(e){}
}
function preGpsAviso(){
  if(PREGPSEST!=='no') return '';
  return '<div class="gpsav"><b>⚠ Falta habilitar la ubicación.</b>'
   +' Queda constancia de la visita, igual que un remito. Tocá el <b>candadito</b> al lado de la dirección, arriba '
   +'de todo &rarr; <b>Permisos</b> &rarr; <b>Ubicación</b> &rarr; <b>Permitir</b>, y volvé a abrir la hoja.'
   +'<div class="gpsav2">Si no la habilitás, el resto funciona igual: se manda todo sin la ubicación.</div></div>';
}
function preGpsTxt(){
  if(!PREGPS) return '';
  var q=PREGPS.split(','), a=Number(q[2])||0;
  return a ? ('ubicaci\u00f3n tomada \u00b7 \u00b1'+a+' m') : 'ubicaci\u00f3n tomada';
}
var PREFET=[['gondola','góndola'],['exhib','exhibición'],['promo','cartel de promo'],['lista','lista de precios']];
var PREFTOPE=3;
function preFotEt(k){ var n=k; PREFET.forEach(function(x){ if(x[0]===k) n=x[1]; }); return n; }
function preLsPoner(k,v){ try{ localStorage.setItem(k,v); return 1; }catch(e){ return 0; } }
function preFotClave(){ return 'rg_pfot_'+quien+'_'+hoyIso(); }
function preFotLee(){ try{ return JSON.parse(lsGet(preFotClave())||'{}'); }catch(e){ return {}; } }
function preFotGuarda(o){ lsSet(preFotClave(), JSON.stringify(o)); }
function preFotDe(cli){ var F=preFotLee(); return F[String(cli)]||[]; }
function preFotPend(){ var F=preFotLee(), n=0;
  Object.keys(F).forEach(function(c){ (F[c]||[]).forEach(function(x){ if(!x.ok) n++; }); }); return n; }
function preFotTotal(){ var F=preFotLee(), n=0;
  Object.keys(F).forEach(function(c){ n+=(F[c]||[]).length; }); return n; }
/* 4.39: la foto se lee de varias maneras antes de darla por perdida (como en la app del repositor desde v287) */
function pfLeerBuf(f){ return new Promise(function(fin){ var en='';
 function prob(k){
  if(k===0){ try{ f.arrayBuffer().then(function(b){ if(b&&b.byteLength) fin({b:b}); else prob(1); },function(e){ en=en||((e&&e.name)||'error'); prob(1); }); }catch(e){ en=en||((e&&e.name)||'error'); prob(1); } return; }
  if(k===1){ try{ var r=new FileReader(); r.onload=function(){ if(r.result&&r.result.byteLength) fin({b:r.result}); else prob(2); }; r.onerror=function(){ en=en||((r.error&&r.error.name)||'error'); prob(2); }; r.readAsArrayBuffer(f); }catch(e){ en=en||((e&&e.name)||'error'); prob(2); } return; }
  if(k<5){ setTimeout(function(){ try{ f.slice(0,f.size).arrayBuffer().then(function(b){ if(b&&b.byteLength) fin({b:b}); else prob(k+1); },function(e){ en=en||((e&&e.name)||'error'); prob(k+1); }); }catch(e){ prob(k+1); } },600*(k-1)); return; }
  fin({b:null,en:en||'vacia'}); }
 prob(0); }); }
/* las elegidas de a varias se leen TODAS apenas se eligen: el permiso de la galeria puede vencerse mientras se procesan las primeras */
function pfLeerTodas(fs){ var cad=Promise.resolve(); return fs.map(function(f){ cad=cad.then(function(){ return pfLeerBuf(f); }); return cad; }); }
function pfErr(e,en,msg){ var x=new Error(msg); x.e=e; x.en=String(en||''); return x; }
function pfImg(src){ return new Promise(function(res){ var im=new Image(); im.onload=function(){ res(im.width>0?im:null); }; im.onerror=function(){ res(null); }; im.src=src; }); }
function pfBitmap(b){ return new Promise(function(res){ try{ if(!b||typeof createImageBitmap!=='function') return res(null); createImageBitmap(b).then(function(bm){ res(bm&&bm.width?bm:null); },function(){ res(null); }); }catch(e){ res(null); } }); }
/* el achique: 1600 px del lado mas largo y la calidad que haga falta. pre = la lectura ya empezada (pfLeerTodas) */
async function preFotAchicar(file,pre){
  var R=null; try{ R=pre?await pre:await pfLeerBuf(file); }catch(e){ R={b:null,en:(e&&e.name)||'error'}; }
  var tipo=String((file&&file.type)||''), heic=/hei[cf]/i.test(tipo), blob=null, url=null, im=null;
  if(R&&R.b){ try{ var u8=new Uint8Array(R.b,0,Math.min(16,R.b.byteLength)), cab=String.fromCharCode.apply(null,Array.prototype.slice.call(u8,4,12)); if(/ftyp(heic|heix|hevc|hevx|heim|heis|mif1|msf1)/.test(cab)) heic=true; }catch(e){}
    blob=new Blob([R.b],{type:tipo||'image/jpeg'}); try{ url=URL.createObjectURL(blob); im=await pfImg(url); }catch(e){ im=null; } }
  if(!im) im=await pfBitmap(blob||file);
  if(!im){ if(url){ try{ URL.revokeObjectURL(url); }catch(e){} }
    if(heic) throw pfErr('heic','','esa foto est\u00e1 en formato HEIF (alta eficiencia)');
    if(!(R&&R.b)) throw pfErr((R&&R.en==='vacia')?'vacia':'leer',(R&&R.en)||'','el tel\u00e9fono no dej\u00f3 leer la foto');
    throw pfErr('abre','','esa foto no se puede abrir'); }
  try{
    var L=1600, w=im.width, h=im.height;
    if(w>h && w>L){ h=Math.round(h*L/w); w=L; } else if(h>=w && h>L){ w=Math.round(w*L/h); h=L; }
    var cv=document.createElement('canvas'); cv.width=w; cv.height=h;
    cv.getContext('2d').drawImage(im,0,0,w,h);
    var q=0.82, d=cv.toDataURL('image/jpeg',q);
    while(d.length>520*1024 && q>0.3){ q-=0.1; d=cv.toDataURL('image/jpeg',q); }
  } finally { if(url){ try{ URL.revokeObjectURL(url); }catch(e){} } try{ if(im&&im.close) im.close(); }catch(e){} }
  if(d.length>520*1024) throw new Error('la foto queda muy grande');
  return d;
}
/* 4.39: el cartel cuando una foto no se pudo leer. Queda hasta que lo cierran (el redibujo lo vuelve a poner).
   re = lo que corre el boton de la camara con el archivo nuevo (ej. "vfElegida(this)") */
var PFMAL=null;
function pfMalHtml(){ var M=PFMAL, heic=M.e==='heic';
  return '<div style="background:#fff;border-radius:14px;max-width:440px;width:100%;padding:16px;border-top:6px solid #b3261e;font-size:15.5px;line-height:1.45;max-height:90vh;overflow:auto;color:#1c2a36">'
   +'<div style="font-size:18px;font-weight:800;color:#b3261e">\u26a0\ufe0f '+(M.n>1?(M.n+' fotos no se pudieron leer'):'No se pudo leer esa foto')+', as\u00ed que no se guard'+(M.n>1?'aron':'\u00f3')+'.</div>'
   +(heic?'<p style="margin:10px 0">Est\u00e1 en formato <b>HEIF (alta eficiencia)</b>. En la <b>C\u00e1mara</b> del tel\u00e9fono: \u2699 \u2192 <b>Formatos de imagen</b> \u2192 apag\u00e1 \u00abalta eficiencia\u00bb, y sacala de nuevo.</p>'
        :'<p style="margin:10px 0"><b>'+(M.n>1?'Sacalas':'Sacala')+' ahora con la c\u00e1mara</b> (con la c\u00e1mara no falla).</p>')
   +(M.re?'<label style="display:block;text-align:center;background:#1d8a5b;color:#fff;border-radius:10px;padding:13px;font-weight:800;font-size:16px;margin:8px 0">\ud83d\udcf7 Sacarla ahora con la c\u00e1mara<input type="file" accept="image/*" capture="environment" style="display:none" onchange="pfMalCerrar();'+M.re+'"></label>':'')
   +(heic?'':'<div style="background:#f4f6f9;border-radius:10px;padding:10px;margin-top:8px;font-size:14.5px"><b>Si te pasa seguido</b>, revis\u00e1 en tu tel\u00e9fono:<br>1. <b>Ajustes \u2192 Aplicaciones \u2192 Chrome \u2192 Permisos \u2192 Fotos y videos \u2192 \u00abPermitir todo\u00bb</b><br>2. <b>Galer\u00eda \u2192 \u2630 \u2192 Ajustes</b>: si dice \u00abLiberar espacio\u00bb u \u00abOptimizar almacenamiento\u00bb, apagalo.</div>')
   +'<p style="font-size:14px;color:#3d5163;margin:10px 0">A la oficina le llega el aviso solo. Si sigue pasando, mandale una captura de este mensaje a la oficina.</p>'
   +'<button onclick="pfMalCerrar()" style="width:100%;border:0;border-radius:10px;padding:12px;font-size:16px;font-weight:800;background:#eef3f9;color:#0e5a9b">Entendido</button></div>'; }
function pfMalPoner(){ if(!PFMAL) return; var d=document.getElementById('pfMalCapa');
  if(!d){ d=document.createElement('div'); d.id='pfMalCapa'; d.style.cssText='position:fixed;left:0;top:0;right:0;bottom:0;background:rgba(0,0,0,.55);z-index:99999;display:flex;align-items:center;justify-content:center;padding:14px'; document.body.appendChild(d); }
  d.innerHTML=pfMalHtml(); }
function pfMalCartel(er,n,re){ n=n||1;
  if(PFMAL){ PFMAL.n+=n; if(er&&er.e==='heic') PFMAL.e='heic'; if(re) PFMAL.re=re; }
  else PFMAL={n:n, e:(er&&er.e)||'abre', re:re||''};
  if(!window._pfMalW && typeof window.pintar==='function'){ window._pfMalW=1; var p0=window.pintar;
    window.pintar=function(){ var r=p0.apply(this,arguments); try{ if(PFMAL) pfMalPoner(); }catch(e){} return r; }; }
  pfMalPoner(); }
function pfMalCerrar(){ PFMAL=null; var d=document.getElementById('pfMalCapa'); if(d&&d.parentNode) d.parentNode.removeChild(d); }
function pfK(k){ return String(k).replace(/[^A-Za-z0-9_.@-]/g,''); }
function preFotId(cli, et){ var P=G0();
  return 'pf-'+(P.vnum||'0')+'-'+quien+'-'+hoyIso()+'-'+String(cli)+'-'+et+'-'+Math.random().toString(36).slice(2,7); }
async function preFotSubir(id, dat){
  if(enVistaPrevia()) throw new Error(AVISO_PREVIA);
  if(!preFB()){ await preSDK(); if(!preFB()) throw new Error('no cargaron los programas de Google'); }
  await preSes();
  await preTope(PREDB.collection('flotafotos').doc(String(id)).set(
    {f:dat, ts:firebase.firestore.FieldValue.serverTimestamp()}), 60000, 'mandar la foto');
}
async function preFotSacar(cli, et, inp){
  var f=inp&&inp.files&&inp.files[0];
  if(!f) return;
  inp.value='';
  var P=G0();
  if(!P.cod){ alert('Esta hoja es vieja y no puede mandar fotos al sistema.\n\nPasalas por WhatsApp como siempre.'); return; }
  if(preFotPend()>=PREFTOPE){ alert('Hay '+preFotPend()+' foto(s) sin mandar.\n\nBuscate un lugar con señal y tocá «Mandar los precios»: cuando salgan, podés sacar otra.'); return; }
  var dat;
  try{ dat=await preFotAchicar(f); }catch(e){ alert('No pude preparar la foto: '+((e&&e.message)||e)); return; }
  var id=preFotId(cli, et), F=preFotLee(), k=String(cli);
  if(!F[k]) F[k]=[];
  F[k].push({id:id, et:et, ok:0, h:(typeof ahora==='function'?ahora():'')});
  preFotGuarda(F);
  if(!preLsPoner('rg_pfb_'+id, dat)){
    F[k].pop(); preFotGuarda(F);
    alert('El teléfono no tiene lugar para guardar la foto.\n\nMandá los precios y las fotos que ya sacaste, y probá de nuevo.');
    return;
  }
  pintar();
  try{
    await preFotSubir(id, dat);
    preFotMarcar(id);
    try{ localStorage.removeItem('rg_pfb_'+id); }catch(e){}
    pintar();
  }catch(e){
    pintar();
    alert('La foto quedó guardada en el teléfono y sale sola cuando haya señal.\n\n('+((e&&e.message)||e)+')');
  }
}
function preFotMarcar(id){ var F=preFotLee();
  Object.keys(F).forEach(function(c){ (F[c]||[]).forEach(function(x){ if(x.id===id) x.ok=1; }); });
  preFotGuarda(F); }
function preFotBorrar(cli, id){
  if(!confirm('¿Borrar esta foto?')) return;
  var F=preFotLee(), k=String(cli);
  F[k]=(F[k]||[]).filter(function(x){ return x.id!==id; });
  if(!F[k].length) delete F[k];
  preFotGuarda(F);
  try{ localStorage.removeItem('rg_pfb_'+id); }catch(e){}
  pintar();
}
async function preFotVaciar(){
  var F=preFotLee(), fal=0, n=0;
  var ids=[];
  Object.keys(F).forEach(function(c){ (F[c]||[]).forEach(function(x){ if(!x.ok) ids.push(x.id); }); });
  for(var i=0;i<ids.length;i++){
    var d=lsGet('rg_pfb_'+ids[i]);
    if(!d){ preFotMarcar(ids[i]); continue; }   /* sin el archivo no se puede: se da por perdida */
    try{ await preFotSubir(ids[i], d); preFotMarcar(ids[i]); n++;
      try{ localStorage.removeItem('rg_pfb_'+ids[i]); }catch(e){} }
    catch(e){ fal++; }
  }
  return {n:n, falta:fal};
}
function preFotHtml(cli){
  var P=G0();
  if(!P.cod) return '';
  var l=preFotDe(cli);
  var h='<div class="preTit">Fotos de la góndola</div><div class="preFot">';
  PREFET.forEach(function(x){
    var ya=l.filter(function(z){ return z.et===x[0]; }).length;
    h+='<label class="preFb'+(ya?' on':'')+'">'+esc(x[1])+(ya?' · '+ya:'')
     + '<input type="file" accept="image/*" capture="environment" style="display:none" onchange="preFotSacar(\''+cli+'\',\''+x[0]+'\',this)"></label>';
  });
  h+='</div>';
  if(l.length){
    h+='<div class="preFol">';
    l.forEach(function(z){
      h+='<span class="preFoi'+(z.ok?' ok':'')+'">'+esc(preFotEt(z.et))
       + (z.ok?' ✓':' ⏳')
       + ' <b onclick="preFotBorrar(\''+cli+'\',\''+z.id+'\')">×</b></span>';
    });
    h+='</div>';
  }
  return h;
}
function preLee(){ try{ return JSON.parse(lsGet('rg_pre_'+quien)||'{}'); }catch(e){ return {}; } }
function preGuarda(o){ lsSet('rg_pre_'+quien, JSON.stringify(o)); }
function preNum(val){ return Number(String(val).replace(/[^0-9,.]/g,'').replace(/\./g,'').replace(',','.'))||0; }
function preRaro(cod, marca, n){
  if(!(n>0)) return '';
  var R=((G0().ref)||{})[cod+'|'+(marca||'')];
  if(!R || !(R>0)) return '';
  if(n < R/3) return 'Anotaste $'+n.toLocaleString('es-AR')+' y lo que se vio siempre ronda $'+Math.round(R).toLocaleString('es-AR')+'.\n\n\u00bfEst\u00e1 bien? Fijate que no te falte un cero.';
  if(n > R*3) return 'Anotaste $'+n.toLocaleString('es-AR')+' y lo que se vio siempre ronda $'+Math.round(R).toLocaleString('es-AR')+'.\n\n\u00bfEst\u00e1 bien? Fijate que no te haya quedado un cero de m\u00e1s.';
  return '';
}
function preHora(){ var d=new Date(); return ('0'+d.getHours()).slice(-2)+':'+('0'+d.getMinutes()).slice(-2); }
function preGpsMapa(){ try{ return JSON.parse(lsGet('rg_pgps_'+quien+'_'+hoyIso())||'{}'); }catch(e){ return {}; } }
var PREGPSCLI={};
function preGpsCli(cli){ cli=String(cli); if(PREGPSCLI[cli] || preGpsMapa()[cli]) return; if(!navigator.geolocation) return; PREGPSCLI[cli]=1;
  try{ navigator.geolocation.getCurrentPosition(function(p){ var c=p.coords||{};
    var g=(Math.round(c.latitude*100000)/100000)+','+(Math.round(c.longitude*100000)/100000)+','+Math.round(c.accuracy||0);
    var M=preGpsMapa(); if(!M[cli]){ M[cli]=g; lsSet('rg_pgps_'+quien+'_'+hoyIso(), JSON.stringify(M)); }
    if(!PREGPS){ PREGPS=g; PREGPSEST='ok'; lsSet('rg_gps_'+hoyIso(), g); }
  }, function(){ PREGPSCLI[cli]=0; }, {enableHighAccuracy:true, timeout:15000, maximumAge:20000}); }catch(e){ PREGPSCLI[cli]=0; } }
function preSet(cli, cod, marca, campo, val){
  var P=preLee(), k=cli+'|'+cod+'|'+(marca||'');
  var z=P[k]||(P[k]={p:0,pr:'',m:marca||''});
  if(!z.ho) z.ho=preHora(); if(!z.d){ var _d=new Date(); _d.setMinutes(_d.getMinutes()-_d.getTimezoneOffset()); z.d=_d.toISOString().slice(0,10); } preGpsCli(cli);
  if(campo==='p'){ var n=preNum(val);
    if(n>0){ var av=preRaro(cod, marca, n); if(av && !confirm(av)){ preCont(); pintar(); return; } }
    z.p=n; if(n>0) z.au=''; }
  else if(campo==='pr') z.pr=String(val||'').slice(0,24);
  else if(campo==='tp'){ z.tp=String(val||''); if(!z.tp){ z.pq=0; z.pt=0; } }
  else if(campo==='pq') z.pq=preNum(val);
  else if(campo==='pt') z.pt=preNum(val);
  else if(campo==='au'){ z.au=String(val||''); if(z.au){ z.p=0; z.tp=''; z.pq=0; z.pt=0; } }
  else if(campo==='m'){ delete P[k]; k=cli+'|'+cod+'|'+String(val||''); P[k]=z; z.m=String(val||''); }
  if(!z.p && !z.pr && !z.m && !z.au && !z.tp) delete P[k];
  preGuarda(P); preCont();
  if(campo==='tp'||campo==='au') pintar();
}
function preLista(D, v){
  if(v && v.pre && v.pre.t) return v.pre.t.map(function(x){ return {n:x[0], c:x[1], i:x[2], p:0}; });
  if(!v || !v.pre || !D || !D.c) return [];
  var l=D.c.slice().sort(function(a,b){ return (b.p||0)-(a.p||0); });
  if(v.pre.l){ var LF={}, B=v.pre.b||{}, BM=v.pre.bm||{}, out=[]; v.pre.l.forEach(function(x){ LF[String(x)]=1; });
    var VI={}; l.forEach(function(c){ if(!LF[String(c.n)] || VI[String(c.n)]) return; VI[String(c.n)]=1; var xs=B[String(c.n)];
      if(!xs){ out.push(c); return; }
      out.push({n:c.n, c:c.c+' \u00b7 '+(BM[String(c.n)]||'sucursal 1'), i:(BM[String(c.n)]||c.i), p:c.p});
      xs.forEach(function(z){ out.push({n:z[0], c:c.c+' \u00b7 '+z[1], i:z[1], p:c.p}); }); });
    return out; }
  var m=Number(v.pre.m)||0;
  return m ? l.slice(0,m) : l;
}
function preToca(c, D, v){
  if(!c || !v || !v.pre) return 0;
  var l=preLista(D, v);
  for(var i=0;i<l.length;i++) if(String(l[i].n)===String(c.n)) return 1;
  return 0;
}
function preEnVentana(c){ return !!(c && c.pf && !c.pf.nu && c.pf.f && c.pf.f.length); }
function preCuantos(){ var P=preLee(), n=0; for(var k in P) if(P[k] && P[k].p>0) n++; return n; }
function preCont(){ var e=document.getElementById('preN'); if(e) e.textContent=preCuantos(); var b=document.getElementById('preBar'); if(b) b.style.display=preCuantos()?'':'none'; }
function preFila(c, cod, nom, marca, i){
  var P=preLee(), z=P[c.n+'|'+cod+'|'+(marca||'')]||{p:0,pr:'',tp:'',pq:0,pt:0,au:''};
  var A=function(cp,v){ return 'preSet(\''+c.n+'\',\''+cod+'\',\''+(marca||'')+'\',\''+cp+'\',this.value)'; };
  var h='<div class="preF">'
   + '<span class="preN">'+esc(nom)+'</span>'
   + '<input class="preI" type="number" inputmode="decimal" placeholder="$" value="'+(z.p||'')+'" onchange="preSet(\''+c.n+'\',\''+cod+'\',\''+(marca||'')+'\',\'p\',this.value)">'
   + '</div>';
  h+='<div class="preF preF2">'   + '<select class="preTp" onchange="preSet(\''+c.n+'\',\''+cod+'\',\''+(marca||'')+'\',\'tp\',this.value)">'   + PROMOS.map(function(x){ return '<option value="'+x[0]+'"'+(String(z.tp||'')===x[0]?' selected':'')+'>'+x[1]+'</option>'; }).join('')   + '</select>';
  if(z.tp && (PIDEC[z.tp]||PIDET[z.tp])){
   if(PIDEC[z.tp]) h+='<input class="prePq" type="number" inputmode="numeric" placeholder="cu\u00e1ntas" value="'+(z.pq||'')+'" onchange="preSet(\''+c.n+'\',\''+cod+'\',\''+(marca||'')+'\',\'pq\',this.value)">';
   if(PIDET[z.tp]) h+='<input class="prePt" type="number" inputmode="decimal" placeholder="total $" value="'+(z.pt||'')+'" onchange="preSet(\''+c.n+'\',\''+cod+'\',\''+(marca||'')+'\',\'pt\',this.value)">';
  }
  if(z.tp==='pct'||z.tp==='2da'||z.tp==='pago'||z.tp==='otra'||z.tp==='combo')
   h+='<input class="prePr" placeholder="detalle" value="'+esc(z.pr||'')+'" onchange="preSet(\''+c.n+'\',\''+cod+'\',\''+(marca||'')+'\',\'pr\',this.value)">';
  h+='</div>';
  var un=(Number(z.pq)>0&&Number(z.pt)>0)?Math.round(Number(z.pt)/Number(z.pq)):0;
  if(un) h+='<div class="preUn">sale <b>$'+un.toLocaleString('es-AR')+'</b> cada una</div>';
  if(!(z.p>0)){
   h+='<div class="preAu">';
   AUS.forEach(function(x){ if(!x[0]) return;
    h+='<button class="preAb'+(String(z.au||'')===x[0]?' on':'')+'" onclick="preSet(\''+c.n+'\',\''+cod+'\',\''+(marca||'')+'\',\'au\',\''+(String(z.au||'')===x[0]?'':x[0])+'\')">'+x[1]+'</button>'; });
   h+='</div>';
  }
  return h;
}
function prehtml(c, v, ix){
  if(!v.pre || !v.pre.p || !v.pre.p.length) return '';
  /* solo a los primeros del dia: la lista ya viene ordenada por lo que
     compra cada uno, asi que son los que mas valen la pena */
  if(v.pre.l){ if(v.pre.l.indexOf(String(c.n))<0) return ''; }
  else if(v.pre.m && ix >= v.pre.m) return '';
  var P=preLee(), hechos=0;
  v.pre.p.forEach(function(x){ if((P[c.n+'|'+x[0]+'|']||{}).p>0) hechos++; });
  var tot=v.pre.p.length;
  var h='<details class="preBox" onclick="event.stopPropagation()"><summary><b>\ud83d\udcb2 Precios</b> <span class="preCh">'+hechos+'/'+tot+'</span>'
   + '<span class="preSub">'+esc(v.pre.n)+'</span></summary><div class="preIn">';
  h += '<div class="preTit">Lo que vale en este comercio</div>';
  var gAnt='';
  v.pre.p.forEach(function(x, i){ if(x[2] && x[2]!==gAnt){ gAnt=x[2]; h += '<div class="preSub2">'+esc(x[2])+'</div>'; } h += preFila(c, x[0], x[1], '', i); });
  var marcas=(v.pre.c||[]);
  if(marcas.length){
   h += '<div class="preTit">La competencia</div>';
   var abiertos={};
   for(var k in P){ var pz=k.split('|'); if(pz[0]==String(c.n) && pz[2]) (abiertos[pz[1]]=abiertos[pz[1]]||[]).push(pz[2]); }
   var gr={}, ord=[];
   marcas.forEach(function(m){ var cd=String(m[1]||''); if(!gr[cd]){ gr[cd]=[]; ord.push(cd); } gr[cd].push(m); });
   Object.keys(abiertos).forEach(function(cd){ if(ord.indexOf(cd)<0){ ord.push(cd); gr[cd]=[]; } });
   ord.forEach(function(cd, gi){
     var nm=''; v.pre.p.forEach(function(x){ if(String(x[0])===cd) nm=x[1]; });
     if(ord.length>1) h += '<div class="preSub2">'+(nm?('contra '+esc(nm)):'otras marcas')+'</div>';
     (abiertos[cd]||[]).forEach(function(mk){ h += preFila(c, cd, mk+(nm?(' \u00b7 '+nm):''), mk); });
     var L=gr[cd]||[];
     h += '<div class="preAdd">'
       + '<select id="preM'+c.n+'_'+gi+'" onchange="preMarcaCambio(\''+c.n+'\','+gi+')">'
       + L.map(function(m){ return '<option data-cod="'+esc(String(m[1]||''))+'">'+esc(String(m[0]||''))+'</option>'; }).join('')
       + '<option value="__otra__" data-cod="'+esc(cd)+'">otra...</option></select>'
       + '<select id="preP'+c.n+'_'+gi+'"'+(cd?' style="display:none"':'')+'>'
       + v.pre.p.map(function(x){ return '<option value="'+x[0]+'"'+(String(x[0])===cd?' selected':'')+'>'+esc(x[1])+'</option>'; }).join('')+'</select>'
       + '<button class="preMas" onclick="preSumar(\''+c.n+'\','+gi+')">+ agregar</button></div>';
   });
  }
  h += preFotHtml(c.n);
  h += '</div></details>';
  return h;
}
function preSfx(gi){ return (gi===undefined||gi===null)?'':('_'+gi); }
function preMarcaCambio(n, gi){
  var sx=preSfx(gi);
  var b=document.getElementById('preM'+n+sx), a=document.getElementById('preP'+n+sx);
  if(!b||!a) return;
  var o=b.options[b.selectedIndex], cod=o?String(o.getAttribute('data-cod')||''):'';
  if(cod){ a.value=cod; a.style.display='none'; } else { a.style.display=''; }
}
function preSumar(n, gi){
  var sx=preSfx(gi);
  var a=document.getElementById('preP'+n+sx), b=document.getElementById('preM'+n+sx);
  if(!a||!b) return;
  var m=b.value;
  if(m==='__otra__'){ m=prompt('\u00bfQu\u00e9 marca?',''); if(!m) return; }
  preSet(n, a.value, m, 'pr', '');
  pintar();
}
function preTexto(){
  var P=preLee(), l=[], hoy=hoyIso();
  var d=hoy.slice(8,10)+'/'+hoy.slice(5,7)+'/'+hoy.slice(2,4);
  var g0=PREGPS||'', GM=preGpsMapa();
  for(var k in P){ var z=P[k]; if(!z) continue;
    if(!(z.p>0) && !z.au) continue;
    var q=k.split('|'), g=GM[q[0]]||g0;
    l.push([q[0], q[1], (z.p||0), (z.pr||''), (q[2]||''), (z.tp||''), (z.pq||''), (z.pt||''), (z.au||''), (z.ho||''), g].join(';')); }
  var F=preFotLee();
  Object.keys(F).forEach(function(cl){ (F[cl]||[]).forEach(function(z){
    if(z.ok) l.push('FOTO;'+cl+';'+z.et+';'+z.id); }); });
  if(!l.length) return '';
  return 'PRECIOS \u00b7 '+((G0().q)||'')+quien+' \u00b7 '+d+'\n'+l.join('\n');
}
/* Mandar los precios AL SISTEMA, por el mismo buzon que el parte de los
   repositores. Si no hay internet queda en el telefono y se reintenta
   solo; si el telefono no puede con esto, sigue estando WhatsApp. */
function enVistaPrevia(){ try{ return window.top !== window.self; }catch(e){ return true; } }
var AVISO_PREVIA = 'Esto es la vista previa de la oficina: desde ac\u00e1 no se manda.\n\nLa hoja est\u00e1 dibujada adentro del programa y comparte la conexi\u00f3n con \u00e9l, as\u00ed que el env\u00edo chocar\u00eda con los buzones.\n\nPara probarlo de verdad, abr\u00ed el link en el tel\u00e9fono o en otra ventana.';
try{ if(enVistaPrevia()){ localStorage.removeItem('rp_pend'); localStorage.removeItem('pre_pend'); } }catch(e){}
var PREDB=null, PREAUTH=null, PRESDK=null;
function preSDK(){
  if(typeof firebase !== 'undefined') return Promise.resolve(1);
  if(PRESDK) return PRESDK;
  var B='https://www.gstatic.com/firebasejs/10.12.2/firebase-';
  function uno(n){ return new Promise(function(res,rej){
    var e=document.createElement('script'); e.src=B+n+'-compat.js';
    e.onload=function(){res(1);}; e.onerror=function(){rej(new Error('no cargaron los programas de Google'));};
    document.head.appendChild(e); }); }
  PRESDK=(async function(){ await uno('app'); await uno('firestore'); await uno('auth'); return 1; })();
  PRESDK['catch'](function(){ PRESDK=null; });
  return PRESDK;
}
function preFB(){
  if(PREDB) return true;
  try{
    if(typeof firebase === 'undefined') return false;
    try{ firebase.app(); }catch(e){ firebase.initializeApp(G0().fb); }
    PREDB = firebase.firestore();
    preSes()['catch'](function(){});
    return true;
  }catch(e){ return false; }
}
function G0(){ var v=null;
  try{ if(typeof elVend==='function') v=elVend(quien); }catch(e){}
  try{ if(!v && typeof elRepo==='function') v=elRepo(quien); }catch(e){}
  return (v&&v.pre)||{}; }
function preSes(){
  if(PREAUTH) return PREAUTH;
  PREAUTH=(async function(){
    try{ if(!firebase.auth().currentUser) await firebase.auth().signInAnonymously(); }
    catch(e){ PREAUTH=null; throw e; }
  })();
  return PREAUTH;
}
async function preGz(txt){
  var cs=new CompressionStream('gzip');
  var stm=new Blob([new TextEncoder().encode(txt)]).stream().pipeThrough(cs);
  return new Uint8Array(await new Response(stm).arrayBuffer());
}
async function preCif(txt,cod,id,sal){
  var mat=await crypto.subtle.importKey('raw',new TextEncoder().encode(cod),'PBKDF2',false,['deriveBits']);
  var bits=await crypto.subtle.deriveBits({name:'PBKDF2',salt:new TextEncoder().encode(sal+id),iterations:200000,hash:'SHA-256'},mat,256);
  var kb=new Uint8Array(bits);
  var key=await crypto.subtle.importKey('raw',kb,{name:'AES-GCM'},false,['encrypt']);
  var gz=await preGz(txt);
  var sem=new Uint8Array(kb.length+gz.length); sem.set(kb,0); sem.set(gz,kb.length);
  var iv=new Uint8Array(await crypto.subtle.digest('SHA-256',sem)).subarray(0,12);
  var ct=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv:iv},key,gz));
  var out=new Uint8Array(1+12+ct.length); out[0]=1; out.set(iv,1); out.set(ct,13);
  var s2=''; for(var i=0;i<out.length;i++) s2+=String.fromCharCode(out[i]);
  return btoa(s2);
}
function preTope(pr,ms,q){ return Promise.race([pr,new Promise(function(_,rj){ setTimeout(function(){ rj(new Error('tard\u00f3 demasiado ('+q+')')); },ms); })]); }
function prePendL(){ try{ return JSON.parse(lsGet('pre_pend')||'[]'); }catch(e){ return []; } }
function prePendSet(l){ lsSet('pre_pend', JSON.stringify(l)); }
async function preMandarUno(o){
  if(enVistaPrevia()) throw new Error(AVISO_PREVIA);
  var P=G0();
  if(!preFB()){ await preSDK(); if(!preFB()) throw new Error('no cargaron los programas de Google'); }
  await preSes();
  var b64=await preCif(JSON.stringify({v:P.vnum, tipo:'precios', vend:o.vend, fecha:o.fecha, txt:o.txt}), P.cod, P.vnum, P.sal);
  var cuerpo={v:P.vnum, b:b64, nf:0, estado:'nuevo',
    ts:firebase.firestore.FieldValue.serverTimestamp(), fecha_carga:new Date().toISOString()};
  try{
    await preTope(PREDB.collection(P.col).doc(o.id).set(cuerpo), 30000, 'mandar');
  }catch(e){
    var m=String((e&&(e.code||e.message))||e);
    if(!/permission|insufficient/i.test(m)) throw e;
    var base=String(o.id).replace(/-[2-9]$/,''), ok=0, ult=e;
    for(var k=2;k<=9 && !ok;k++){
      try{ await preTope(PREDB.collection(P.col).doc(base+'-'+k).set(cuerpo), 30000, 'mandar'); o.id=base+'-'+k; ok=1; }
      catch(e2){ ult=e2; }
    }
    if(!ok) throw ult;
  }
}
async function preVaciar(){
  var l=prePendL();
  if(!l.length) return {n:0, falta:0};
  var q=[], n=0;
  for(var i=0;i<l.length;i++){
    try{ await preMandarUno(l[i]); n++; }catch(e){ l[i].err=String((e&&e.message)||e); q.push(l[i]); }
  }
  prePendSet(q);
  return {n:n, falta:q.length, err:(q[0]&&q[0].err)||''};
}
function preMotivo(err){
  var e=String(err||'');
  if(/vista previa/i.test(e)) return e;
  if(/no cargaron los programas/i.test(e))
    return 'No se pudieron cargar los programas de Google.\n\nCerr\u00e1 la app del todo y volv\u00e9 a abrirla. Si sigue igual, avisale a Mariano: falta publicar la versi\u00f3n nueva.';
  if(/admin-restricted|operation-not-allowed|configuration-not-found/i.test(e))
    return 'El sistema no acepta la conexi\u00f3n del tel\u00e9fono.\n\nPas\u00e1le esto a Mariano: hay que habilitar el ingreso an\u00f3nimo en Firebase (Authentication).\n\n(' + e + ')';
  if(/permission|insufficient|PERMISSION_DENIED/i.test(e))
    return 'El sistema rechaz\u00f3 el env\u00edo por permisos.\n\nPas\u00e1le esto a Mariano: hay que revisar las reglas de Firebase.\n\n(' + e + ')';
  if(/mandar|timeout|tard/i.test(e))
    return 'Qued\u00f3 guardado en el tel\u00e9fono: la conexi\u00f3n tard\u00f3 demasiado. Se manda solo cuando mejore.';
  if(!e) return 'Qued\u00f3 guardado en el tel\u00e9fono: cuando haya se\u00f1al se manda solo.';
  return 'No pudo salir. Qued\u00f3 guardado y se reintenta solo.\n\nMotivo: ' + e;
}
async function preAlSistema(){
  if(enVistaPrevia()){ alert(AVISO_PREVIA); return; }
  var t=preTexto(), P=G0();
  if(!t){ alert('Todav\u00eda no cargaste ning\u00fan precio.'); return; }
  if(!P.cod){ preMandar(); return; }                 /* hoja vieja: sigue por WhatsApp */
  var id=P.vnum+'-'+quien+'-'+hoyIso();
  var l=prePendL().filter(function(x){ return x.id!==id; });
  l.push({id:id, vend:String(quien), fecha:hoyIso(), txt:t});
  prePendSet(l);
  try{
    if(preFotPend()) await preFotVaciar();
    l=prePendL().filter(function(x){ return x.id!==id; });
    l.push({id:id, vend:String(quien), fecha:hoyIso(), txt:preTexto()});
    prePendSet(l);
    var R=await preVaciar();
    if(R.falta) alert(preMotivo(R.err));
    else alert('\u2705 Los precios llegaron al sistema.');
  }catch(e){ alert(preMotivo(String((e&&e.message)||e))); }
  pintar();
}
try{ window.addEventListener('online', function(){ if(prePendL().length) preVaciar().then(function(R){ if(R.n) pintar(); }); }); }catch(e){}
function preMandar(){
  var t=preTexto();
  if(!t){ alert('Todav\u00eda no cargaste ning\u00fan precio.'); return; }
  if(navigator.share){ navigator.share({text:t})['catch'](function(){ copiar(t); }); }
  else copiar(t);
}
function preBorrarTodo(){
  if(!confirm('\u00bfBorrar los precios que cargaste? Hacelo despu\u00e9s de mandarlos.')) return;
  lsSet('rg_pre_'+quien, '{}'); pintar();
}
if(G.rel){
function supRelShims(){
  if(!G.vnum) G.vnum = (G.relc && G.relc.vnum) || 'sup';
  window.elRepo = function(){ var v = null; try{ v = elVend(quien); }catch(e){} return {nom:(v && v.nom) || String(quien || ''), dias:{}}; };
  window.rpPend = function(){ try{ return JSON.parse(lsGet('rg_relq') || '[]'); }catch(e){ return []; } };
  window.rpPendPoner = function(l){ lsSet('rg_relq', JSON.stringify(l)); };
  window.rpMotivo = function(e){ try{ return preMotivo(e); }catch(x){ return String(e || ''); } };
  window.rpVaciarCola = async function(){
    var l = rpPend();
    if(!l.length) return {n:0, falta:0};
    var v = elVend(quien), puse = false;
    if(v && !v.pre && G.relc){ v.pre = G.relc; puse = true; }
    try{
      var hoy = hoyIso(), d = hoy.slice(8,10) + '/' + hoy.slice(5,7) + '/' + hoy.slice(2,4);
      var L = prePendL();
      l.forEach(function(o){
        var b = btoa(unescape(encodeURIComponent(o.txt)));
        L = L.filter(function(x){ return x.id !== o.id; });
        L.push({id:o.id, vend:String(quien), fecha:hoy, txt:'PRECIOS \u00b7 ' + quien + ' \u00b7 ' + d + '\nRELEV;' + b});
      });
      prePendSet(L); rpPendPoner([]);
      var R = await preVaciar();
      return {n:R.n || 0, falta:R.falta || 0, err:R.err || ''};
    } finally { if(puse) delete v.pre; }
  };
}
supRelShims();
}
function padNorm(t){ return String(t||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toUpperCase().replace(/\./g,'').replace(/[^A-Z0-9]+/g,' ').trim(); }
function padDe(n){ for(var i=0;i<(G.pad||[]).length;i++) if(String(G.pad[i][0])===String(n)) return G.pad[i]; return null; }
function padBuscar(q, max){
  var Q=padNorm(q), num=Q.replace(/[^0-9]/g,''), ws=Q.split(' ').filter(function(w){ return w.length>=2 && !/^[0-9]+$/.test(w); }), out=[];
  for(var i=0;i<(G.pad||[]).length&&out.length<(max||12);i++){ var c=G.pad[i];
    if(num&&!ws.length&&String(c[0]).indexOf(num)===0){ out.push(c); continue; }
    if(!ws.length) continue;
    var nm=padNorm(c[1]), ok=true;
    for(var j=0;j<ws.length;j++) if(nm.indexOf(ws[j])<0){ ok=false; break; }
    if(ok) out.push(c); }
  return out;
}
/* parecidos: con AL MENOS UNA palabra (de 3 letras o mas) en comun, los que mas comparten primero */

/* ===== RELEVAMIENTO DE EXHIBICION, EN EL TELEFONO DEL REPOSITOR =========
   Misma idea que PREPANT (la toma de precios): una bandera que desvia
   pintar() y pinta la pantalla entera. [stated] 1/10/2026: «tendra que ser en
   una ventana aparte». Y [stated] 2/10/2026: «en la planilla le calcula los
   frentes y porcentajes asi los repositores saben ya cuando cargan que esta
   mal y tienen que arreglar la gondola»: por eso el semaforo va PEGADO arriba
   y se recalcula con cada tecla. */
var RELPANT = 0, RELEXH = "pri", RELFALTA = 0;
function relPantalla(v){
  RELPANT = v ? 1 : 0;
  /* 4.04: el local que quedó puesto de OTRO día no se usa sin preguntar: primero se elige dónde está (Leandro contó el Cáceres 8 adentro del local de la noche anterior) */
  if(v){ try{ var d = relD(), P = relCalc(); if(d.cad && d.dia !== hoyIso() && !P.nP && !P.nS){ d.cad = ''; d.suc = ''; relGuardar(d); } }catch(e){} }
  pintar(); window.scrollTo(0,0);
}
function relD(){
  var d = null;
  try{ d = JSON.parse(lsGet("rp_relev") || "null"); }catch(e){ d = null; }
  if(!d || typeof d !== "object") d = {cad:"", suc:"", mes:(G.rel && G.rel.mes) || "", pri:{}, sec:{}, pre:{}};
  if(!d.pri) d.pri = {}; if(!d.sec) d.sec = {}; if(!d.pre) d.pre = {};
  return d;
}
function relGuardar(d){ try{ lsSet("rp_relev", JSON.stringify(d)); }catch(e){} }
function relBocas(){ try{ return JSON.parse(lsGet("rp_bocas") || "[]"); }catch(e){ return []; } }
function relBocaPoner(c, s, cli, bk){
  var l = relBocas();
  for(var i=0;i<l.length;i++) if(l[i][0] === c && l[i][1] === s) return;
  l.push([c, s, cli || 0, bk || ""]);
  try{ lsSet("rp_bocas", JSON.stringify(l)); }catch(e){}
}
function relVal(m){ var d = relD(); return Number((RELEXH === "pri" ? d.pri : d.sec)[m]) || 0; }
function relPoner(m, v){
  var d = relD(), T = RELEXH === "pri" ? d.pri : d.sec;
  v = Math.max(0, Math.round(Number(v) || 0));
  if(v > 0) T[m] = v; else delete T[m];
  relGuardar(d);
  relRefrescar(m);
}
function relMas(m, n){ relPoner(m, relVal(m) + n); }
function relCalc(){
  var d = relD(), R = G.rel, o = {cat:{}, combo:{f:0,t:0}, tot:{f:0,t:0}, nP:0, nS:0};
  R.cats.forEach(function(c){ o.cat[c] = {f:0, t:0}; });
  R.mar.forEach(function(x){
    var a = Number(d.pri[x[1]]) || 0, b = Number(d.sec[x[1]]) || 0, v = a + b, mia = x[2] === "FBD";
    o.nP += a; o.nS += b;
    o.cat[x[0]].t += v; if(mia) o.cat[x[0]].f += v;
    o.tot.t += v; if(mia) o.tot.f += v;
    if(R.combo.indexOf(x[0]) > -1){ o.combo.t += v; if(mia) o.combo.f += v; }
  });
  return o;
}
function relParte(P, k){ return k === "COMBO" ? P.combo : (k === "TOTAL" ? P.tot : P.cat[k]); }
function relPc(x){ return (Math.round(x*1000)/10).toLocaleString("es-AR",{maximumFractionDigits:1}) + "%"; }
function relSemHtml(){
  var P = relCalc(), h = "";
  G.rel.obj.forEach(function(o){
    var par = relParte(P, o.k), hay = par.t > 0, p = hay ? par.f/par.t : 0, br = p - o.obj;
    var col = !hay ? "#8a95a0" : (br >= 0 ? "#1a7f4b" : (br > -0.05 ? "#9a6b11" : "#b4342a"));
    var fon = !hay ? "#f4f6f8" : (br >= 0 ? "#e9f6ee" : (br > -0.05 ? "#fff8e6" : "#fdeceb"));
    var sac = 0;
    if(hay && br < 0){
      var comp = par.t - par.f;
      sac = Math.ceil(comp - (par.f * (1 - o.obj)) / o.obj);
      if(!(sac > 0)) sac = 0;
      if(sac > comp) sac = comp;
    }
    h += '<div class="relsc" style="background:' + fon + '"><em>' + esc(o.tit) + '</em>'
       + '<b style="color:' + col + '">' + (hay ? relPc(p) : "—") + '</b>'
       + '<i>obj. ' + relPc(o.obj) + '</i>'
       + (hay ? (br >= 0 ? '<i style="color:#1a7f4b;font-weight:700">cumple</i>'
                         : '<i style="color:#b4342a;font-weight:700">' + (sac ? ('sacar ' + sac + ' de la comp.') : ('falta ' + relPc(-br))) + '</i>') : '')
       + '</div>';
  });
  return h;
}
function relPieHtml(){
  var P = relCalc();
  return '<b>' + P.nP + '</b> en primaria · <b>' + P.nS + '</b> en secundaria';
}
/* al tocar un numero NO se redibuja la pantalla entera: solo ese renglon, el
   semaforo y el pie. Redibujar todo perdia el foco y el scroll, que es lo que
   rompia la hoja del padron en el telefono. */
function relRefrescar(m){
  var e = document.getElementById("relv_" + relId(m));
  if(e) e.value = relVal(m) || "";
  var s = document.getElementById("relSem"); if(s) s.innerHTML = relSemHtml();
  var p = document.getElementById("relPie"); if(p) p.innerHTML = relPieHtml();
}
function relId(m){ return String(m).replace(/[^A-Za-z0-9]/g, "_"); }
function relFilaHtml(x){
  var m = x[1], mia = x[2] === "FBD", v = relVal(m), q = relId(m);
  return '<div class="relfila' + (mia ? ' mia' : '') + '">'
    + '<div class="relnom">' + esc(m) + (mia ? '<small>NUESTRA</small>' : '') + '</div>'
    + '<button class="relbt" onclick="relMas(\'' + relEscJs(m) + '\',-1)">−</button>'
    + '<input class="relnum" id="relv_' + q + '" type="number" inputmode="numeric" value="' + (v || "") + '" placeholder="0" '
    + 'onchange="relPoner(\'' + relEscJs(m) + '\', this.value)">'
    + '<button class="relbt" onclick="relMas(\'' + relEscJs(m) + '\',1)">+</button></div>';
}
function relEscJs(x){ return String(x).replace(/\\/g,"\\\\").replace(/'/g,"\\'"); }
function relExh(e){ RELEXH = e; pintar(); window.scrollTo(0,0); }
function relHojaRepo(r){
  var d = relD(), R = G.rel;
  if(!d.cad || !d.suc) return relBocaHtml(d);
  if(RELFALTA) return relFaltaHtml(d);
  var h = '<div class="relenc"><button class="relcam" onclick="relAbrirBoca()">cambiar</button>'
        + '<h1>' + esc(d.cad) + ' — ' + esc(d.suc) + '</h1>'
        + '<div class="rels">' + esc(relNomMes(d.mes)) + ' · exhibición '
        + (RELEXH === "pri" ? "primaria (góndola)" : "secundaria (puntas e islas)") + '</div></div>'
        + '<div class="reltabs"><button class="' + (RELEXH === "pri" ? "on" : "") + '" onclick="relExh(\'pri\')">PRIMARIA</button>'
        + '<button class="' + (RELEXH === "sec" ? "on" : "") + '" onclick="relExh(\'sec\')">SECUNDARIA</button></div>'
        + '<div class="relsem" id="relSem">' + relSemHtml() + '</div>';
  R.cats.forEach(function(c){
    h += '<div class="relcat" id="relcat_' + relId(c) + '">' + esc(c) + '</div>';
    R.mar.forEach(function(x){ if(x[0] === c) h += relFilaHtml(x); });
  });
  h += '<div class="relnota">Contá <b>frentes</b>: las caras de producto que se ven de frente. '
     + 'Primero la góndola, después las puntas y las islas.</div>'
     + '<div class="relpie"><div class="relpt" id="relPie">' + relPieHtml() + '</div>'
     + '<button class="relvolver" onclick="relPantalla(0)">Volver</button>'
     + '<button class="relok" onclick="relMandar()">Mandar</button></div>';
  return h;
}
function relNomMes(m){
  var ML = ["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];
  if(!m) return "";
  return (ML[+String(m).slice(5,7)-1] || m) + " " + String(m).slice(0,4);
}
/* v175, [stated] 23/10/2026: «relevamiento, tb le tendria que figurar los
   clientes como salen en el sistema y sus sucursales». Antes la cadena y la
   sucursal eran texto libre, y la misma boca podia quedar escrita de dos
   formas. Ahora se busca el CLIENTE del padron y se elige el LOCAL de la lista
   de sus bocas (las direcciones de la facturacion). Escribirlo a mano queda
   como ultimo recurso y pregunta antes. */
var RELLIBRE = 0;
function relBocaHtml(d){
  var prev = relBocas();
  var h = '<div class="relenc"><h1>Relevamiento de exhibición</h1>'
    + '<div class="rels">' + esc(relNomMes(d.mes || (G.rel && G.rel.mes))) + '</div></div>'
    + '<div class="relboca">';
  if(RELLIBRE){
    return h + '<h2>Escribilo a mano</h2>'
      + '<div class="bnota" style="color:#b4342a">Solo si no está en el sistema. Así como lo escribas va a salir en la planilla.</div>'
      + '<div class="rellab">Cliente o cadena</div><input id="relCad" value="' + esc(d.cad || "") + '" placeholder="La Gallega">'
      + '<div class="rellab">Local / sucursal</div><input id="relSuc" value="' + esc(d.suc || "") + '" placeholder="Moreno">'
      + '<button class="relok2" onclick="relEmpezar()">Empezar</button>'
      + '<button class="relvolver2" onclick="RELLIBRE=0;pintar()">Volver a buscar</button></div>';
  }
  h += '<h2>¿Qué cliente estás relevando?</h2>'
    + (prev.length ? ('<div class="rellab">Los que ya cargaste</div><div class="relsug">'
        + prev.map(function(p, i){ return '<button onclick="relElegirBoca(' + i + ')">' + esc(p[0] + " — " + p[1]) + '</button>'; }).join('')
        + '</div>') : '')
    + '<div class="rellab">Buscalo como está en el sistema</div>'
    + '<input id="relQ" placeholder="nombre o número de cliente…" oninput="relBuscaCli(this.value)" autocomplete="off">'
    + '<div id="relRes"></div>'
    + '<button class="relvolver2" onclick="relPantalla(0)">Volver</button>' + relOkHtml() + '</div>';
  return h;
}
function relBuscaCli(q){
  var e = document.getElementById("relRes"); if(!e) return;
  q = String(q || "").trim();
  if(q.length < 2){ e.innerHTML = ''; return; }
  /* v175: [stated] «los clientes que no son nuestros, osea que compran de
     fabrica, pero los atendemos ... figuran en las visitas de los
     repositores». Primero salen las paradas de SUS rutas (todas los dias),
     con el nombre con que las conoce: asi aparecen tambien las que compran
     directo a fabrica y no estan en el padron. Despues, el padron. */
  var rp = relParadasBusca(q), l = padBuscar(q, 10);
  var yaNum = {}; rp.forEach(function(x){ if(x.num) yaNum[String(x.num)] = 1; });
  l = l.filter(function(c){ return !yaNum[String(c[0])]; });
  e.innerHTML = (rp.length ? ('<div class="rellab">De tus rutas</div>' + rp.map(function(x, j){
      var c = x.num ? padDe(x.num) : null, nb = (c && c[2] && c[2].length > 1) ? c[2].length : 0;
      return '<button class="bres" onclick="relParadaElegir(' + j + ')">' + esc(x.rot || x.c) + ' <span>'
        + (x.num ? ((c ? esc(c[1]) + ' ' : '') + '#' + x.num + (nb ? (' \u00b7 ' + nb + ' locales') : '')) : 'compra directo a f\u00e1brica') + '</span></button>';
    }).join('') + (l.length ? '<div class="rellab">Del sistema</div>' : '')) : '')
    + (l.length ? l.map(function(c){
      var nb = (c[2] && c[2].length > 1) ? c[2].length : 0;
      return '<button class="bres" onclick="relCliElegir(' + c[0] + ')">' + esc(c[1]) + ' <span>#' + c[0] + (nb ? (' · ' + nb + ' locales') : '') + '</span></button>';
    }).join('') : (rp.length ? '' : '<div class="bnota">No encontré ninguno. Probá con otra palabra del nombre o con el número.</div>'))
    + '<button class="tgb" style="margin-top:10px;width:100%" onclick="relCliLibre()">No está en el sistema</button>';
}
var RELPAR = [];
function relParadasBusca(q){
  var r = elRepo(quien), ws = padNorm(q).split(' ').filter(function(w){ return w.length >= 2; }), vis = {}, out = [];
  if(!r || !ws.length) return [];
  Object.keys(r.dias || {}).forEach(function(d){ (r.dias[d] || []).forEach(function(x){
    if(vis[x.n]) return;
    var t = padNorm((x.rot || '') + ' ' + (x.c || '') + ' ' + (x.num || ''));
    for(var j = 0; j < ws.length; j++) if(t.indexOf(ws[j]) < 0) return;
    vis[x.n] = 1; out.push(x);
  }); });
  RELPAR = out.slice(0, 10);
  return RELPAR;
}
function relParadaElegir(j){
  var x = RELPAR[j]; if(!x) return;
  /* la parada de la ruta YA dice que local es (El arriero - Ensanche, Zorzon
     25 mayo...): el cliente sale como esta en el sistema y el local con el
     nombre de la parada. No se vuelve a preguntar la direccion. Si compra
     directo a fabrica no esta en el padron: va el nombre de la parada. */
  var nom = x.rot || x.c || '', c = x.num ? padDe(x.num) : null;
  relEmpezarCon(c ? c[1] : nom, nom, x.num || 0, '');
}
function relCliElegir(n){
  var c = padDe(n); if(!c) return;
  var e = document.getElementById("relRes"); if(!e) return;
  var bs = c[2] || [];
  if(bs.length < 2){
    /* una sola boca conocida: se arranca derecho; el local se puede escribir si hace falta */
    relEmpezarCon(c[1], bs[0] || "Local único", c[0], bs[0] ? padNorm(bs[0]).replace(/ /g,'') : "");
    return;
  }
  e.innerHTML = '<div class="bnota" style="color:#0d1f3a;font-weight:700;font-size:15px">' + esc(c[1]) + ' tiene ' + bs.length + ' locales. ¿En cuál estás?</div>'
    + bs.map(function(d, i){ return '<button class="bres" onclick="relLocalElegir(' + c[0] + ',' + i + ')">📍 ' + esc(d) + '</button>'; }).join('')
    + '<button class="tgb" style="margin-top:8px;width:100%" onclick="relLocalOtro(' + c[0] + ')">Es otro local, no está en la lista</button>';
  e.scrollIntoView();
}
function relLocalElegir(n, i){
  var c = padDe(n); if(!c || !c[2] || !c[2][i]) return;
  relEmpezarCon(c[1], c[2][i], c[0], padNorm(c[2][i]).replace(/ /g,''));
}
function relLocalOtro(n){
  var c = padDe(n); if(!c) return;
  var s = prompt("¿Qué local de " + c[1] + " es? (la dirección o cómo lo llaman)", "");
  if(!s || !String(s).trim()) return;
  if(!confirm("Ese local no está en la lista de " + c[1] + ".\n\n¿Seguro que no es ninguno de los de la lista? Si es uno nuevo, cargalo así.")) return;
  relEmpezarCon(c[1], String(s).trim(), c[0], "");
}
function relCliLibre(){
  if(!confirm("¿Seguro que no está en el sistema?\n\nSi lo escribís a mano puede quedar con otro nombre y no juntarse con el resto de sus locales en la planilla.\n\nTocá Cancelar para buscarlo otra vez.")) return;
  RELLIBRE = 1; pintar(); window.scrollTo(0,0);
}
function relEmpezarCon(cad, suc, cli, bk){
  var d = relD();
  if(cad !== d.cad || suc !== d.suc){ d.pri = {}; d.sec = {}; d.pre = {}; d.nohay = []; }
  d.cad = cad; d.suc = suc; d.cli = Number(cli) || 0; d.bk = bk || ""; d.dia = hoyIso();
  if(!d.mes || (G.rel && G.rel.mes && String(d.mes) < String(G.rel.mes))) d.mes = (G.rel && G.rel.mes) || d.mes || "";  /* v229: el borrador de octubre ya no arrastra el mes */
  relGuardar(d); relBocaPoner(cad, suc, d.cli, d.bk);
  RELLIBRE = 0; pintar(); window.scrollTo(0,0);
}
function relAbrirBoca(){
  var d = relD(); d.cad = ""; d.suc = ""; relGuardar(d);
  pintar(); window.scrollTo(0,0);
}
function relElegirBoca(i){
  var p = relBocas()[i];
  if(!p) return;
  relEmpezarCon(p[0], p[1], p[2] || 0, p[3] || "");
}
function relEmpezar(){
  var c = (document.getElementById("relCad").value || "").trim();
  var s = (document.getElementById("relSuc").value || "").trim();
  if(!c || !s){ alert("Falta la cadena o la sucursal."); return; }
  var d = relD();
  /* boca distinta: se arranca de cero, sin arrastrar lo de la anterior */
  if(c !== d.cad || s !== d.suc){ d.pri = {}; d.sec = {}; d.pre = {}; d.nohay = []; }
  d.cad = c; d.suc = s; d.cli = 0; d.bk = ""; d.dia = hoyIso();
  RELLIBRE = 0;
  if(!d.mes || (G.rel && G.rel.mes && String(d.mes) < String(G.rel.mes))) d.mes = (G.rel && G.rel.mes) || d.mes || "";  /* v229: el borrador de octubre ya no arrastra el mes */
  relGuardar(d); relBocaPoner(c, s);
  pintar(); window.scrollTo(0,0);
}
/* v174, [stated] 23/10/2026: «el repositor se olvido de tomar la familia
   vodka, un aviso en el telefono antes de cerrar el relevamiento que les diga
   te falto tal y tal familia, estas seguro? no hay productos?».
   Se mira la PRIMARIA categoria por categoria: la gondola es donde estan
   todas, asi que una categoria en cero ahi es casi siempre un olvido. La
   secundaria se mira entera: es normal que no haya puntas de vodka, pero que
   no haya NINGUNA punta ni isla tambien hay que confirmarlo.
   No frena: dice que falta, deja ir a contarlo con un toque, o mandar igual.
   Lo que el confirma que no hay viaja en d.nohay, para que la oficina sepa
   que no fue un olvido. */
function relFaltan(){
  var d = relD(), R = G.rel, out = [];
  R.cats.forEach(function(c){
    var t = 0;
    R.mar.forEach(function(x){ if(x[0] === c) t += Number(d.pri[x[1]]) || 0; });
    if(!t) out.push({k:c, tit:c, exh:"pri"});
  });
  var s = 0; R.mar.forEach(function(x){ s += Number(d.sec[x[1]]) || 0; });
  if(!s) out.push({k:"SEC", tit:"Puntas e islas (secundaria)", exh:"sec"});
  return out;
}
function relFaltaHtml(d){
  var F = relFaltan(), P = relCalc();
  var h = '<div class="relenc"><h1>Antes de mandar</h1><div class="rels">' + esc(d.cad) + ' \u2014 ' + esc(d.suc) + '</div></div>'
    + '<div class="relboca"><h2 style="color:#b4342a">No contaste ning\u00fan frente de:</h2>';
  F.forEach(function(f){
    h += '<div style="display:flex;align-items:center;gap:10px;padding:10px 0;border-bottom:1px solid #e3e8ee">'
       + '<div style="flex:1;font-size:17px;font-weight:700">' + esc(f.tit) + '</div>'
       + '<button class="relok2" style="width:auto;margin:0;padding:10px 14px" onclick="relIrA(\'' + relEscJs(f.k) + '\',\'' + f.exh + '\')">Contar</button></div>';
  });
  h += '<p style="font-size:15px;line-height:1.45;margin:14px 0">\u00bfSeguro que no hay? Si te olvidaste, toc\u00e1 <b>Contar</b> y te lleva ah\u00ed. '
     + 'Si en el local no hay ning\u00fan producto de eso, mand\u00e1 as\u00ed.</p>'
     + '<div style="font-size:14px;color:#3d5163;margin-bottom:10px"><b>' + P.nP + '</b> frentes en primaria \u00b7 <b>' + P.nS + '</b> en secundaria</div>'
     + '<button class="relok2" style="background:#b4342a" onclick="relMandar(1)">No hay, mandar as\u00ed</button>'
     + '<button class="relvolver2" onclick="relFaltaVolver()">Volver</button></div>';
  return h;
}
function relFaltaVolver(){ RELFALTA = 0; pintar(); window.scrollTo(0,0); }
function relIrA(k, exh){
  RELFALTA = 0; RELEXH = exh; pintar();
  var e = k === "SEC" ? null : document.getElementById("relcat_" + relId(k));
  if(e){ try{ e.scrollIntoView(); window.scrollBy(0, -240); }catch(x){} } else window.scrollTo(0,0);
}
function relMandar(yaVisto){
  var d = relD(), P = relCalc();
  if(!d.cad){ relAbrirBoca(); return; }
  if(!P.nP && !P.nS){ alert("Todavía no contaste nada."); return; }
  var F = relFaltan();
  if(F.length && !yaVisto){ RELFALTA = 1; pintar(); window.scrollTo(0,0); return; }
  RELFALTA = 0;
  d.nohay = F.map(function(f){ return f.k === "SEC" ? "secundaria" : f.k; });
  relGuardar(d);
  if(!F.length && !confirm("Mandar el relevamiento de\n\n" + d.cad + " — " + d.suc + "\n" + relNomMes(d.mes)
      + "\n\n" + P.nP + " frentes en primaria\n" + P.nS + " en secundaria\n\n¿Lo mando?")) return;
  var o = {id: G.vnum + "-rel-" + (quien||"") + "-" + d.cad.replace(/[^A-Za-z0-9]/g,"") + "-" + d.suc.replace(/[^A-Za-z0-9]/g,"") + "-" + (d.mes||""),
           repo: (elRepo(quien)||{}).nom || quien || "", fecha: hoyIso(), tipo: "relev",
           txt: JSON.stringify({cad:d.cad, suc:d.suc, mes:d.mes, pri:d.pri, sec:d.sec, pre:d.pre, nohay:(d.nohay||[]), cli:(d.cli||0), bk:(d.bk||"")})};
  var l = rpPend();
  /* si ya hay uno de la MISMA boca y mes sin mandar, se pisa: lo que vale es
     lo ultimo contado, no la suma de los intentos */
  for(var i = l.length - 1; i >= 0; i--) if(l[i].id === o.id) l.splice(i, 1);
  l.push(o); rpPendPoner(l);
  rpVaciarCola().then(function(res){
    if(res.n && !res.falta){
      alert("Listo, llegó a la oficina.\n\n" + d.cad + " — " + d.suc);
      relOkPoner(d.cad, d.suc, P.nP, P.nS);
      var d2 = relD(); d2.pri = {}; d2.sec = {}; d2.pre = {}; d2.nohay = []; relGuardar(d2);
      pintar(); window.scrollTo(0,0);
    } else {
      alert("Quedó guardado en el teléfono.\n\n" + rpMotivo(res.err));
    }
  })["catch"](function(e){ alert("Quedó guardado en el teléfono.\n\n" + rpMotivo(String((e&&e.message)||e))); });
}


/* 4.04: lo que ya llegó a la oficina este mes. G.rel.ok viene de la oficina (hasta la última publicación) y rel_ok guarda en el
   teléfono lo que la oficina contestó «llegó» desde entonces; los que siguen en la cola (rp_pend) están «guardados, sin llegar». */
function relOkLocal(){ try{ return JSON.parse(lsGet("rel_ok") || "[]"); }catch(e){ return []; } }
function relOkPoner(cad, suc, a, b){ var l = relOkLocal().filter(function(x){ return !(x[0] === cad && x[1] === suc); }); l.unshift([cad, suc, hoyIso(), a || 0, b || 0, 1]); try{ lsSet("rel_ok", JSON.stringify(l.slice(0, 80))); }catch(e){} }
function relOkHtml(){
  var mes = (G.rel && G.rel.mes) || "", L = [], vis = {};
  relOkLocal().forEach(function(x){ if(String(x[2]).slice(0, 7) !== mes) return; vis[x[0] + "|" + x[1]] = 1; L.push(x); });
  ((G.rel && G.rel.ok) || []).forEach(function(x){ if(vis[x[0] + "|" + x[1]]) return; vis[x[0] + "|" + x[1]] = 1; L.push(x); });
  var P = []; try{ P = rpPend().filter(function(x){ return x && x.tipo === "relev"; }).map(function(x){ var t = {}; try{ t = JSON.parse(x.txt); }catch(e){} return [t.cad || "", t.suc || "", x.fecha || ""]; }); }catch(e){}
  function fc(f){ f = String(f || ""); return f.length >= 10 ? f.slice(8, 10) + "/" + f.slice(5, 7) : f; }
  var h = '<div style="margin-top:18px;border-top:2px solid #dfe5ea;padding-top:10px">';
  if(P.length) h += '<div class="rellab" style="color:#b4342a">\u23f3 Guardados en el tel\u00e9fono, todav\u00eda sin llegar (' + P.length + ')</div>'
    + P.map(function(x){ return '<div style="padding:6px 0;border-bottom:1px solid #eef1f4;font-size:15px">' + esc(x[0] + " \u2014 " + x[1]) + ' <small style="color:#5b6b7a">' + fc(x[2]) + ' \u00b7 se manda solo cuando hay se\u00f1al</small></div>'; }).join("");
  h += '<div class="rellab" style="color:#1a7f4b">\u2705 Ya llegaron a la oficina este mes (' + L.length + ')</div>';
  if(!L.length) h += '<div class="bnota">Todav\u00eda ninguno este mes.</div>';
  h += L.map(function(x){ return '<div style="padding:6px 0;border-bottom:1px solid #eef1f4;font-size:15px">\u2705 ' + esc(x[0] + " \u2014 " + x[1]) + ' <small style="color:#5b6b7a">' + fc(x[2]) + ' \u00b7 ' + (Number(x[3]) || 0) + ' en primaria, ' + (Number(x[4]) || 0) + ' en secundaria</small></div>'; }).join("");
  h += '<div class="bnota" style="margin-top:6px">Si un local no est\u00e1 ac\u00e1, no lleg\u00f3: relevalo de nuevo. Lo de la oficina est\u00e1 al ' + esc(fc((G.rel && G.rel.okAl) || "")) + '; lo que mand\u00e1s desde este tel\u00e9fono aparece enseguida.</div></div>';
  return h;
}
/* ===== PUNTERAS BRANCA EN EL TELEFONO (v223) =====
   Pantalla aparte, igual que la toma de precios: una bandera (PUNPANT) que
   desvia pintar(). El mismo codigo para el vendedor y para el repositor. */
var PUNPANT=0, PUN_CLI=null, PUN_Q='', PUN_F={}, PUN_NOTA='', PUNSUB=0, PUNSDK=null, PUNDB=null;
var PUN_LADOS=[['fr','1 · De frente'],['iz','2 · Lado izquierdo'],['de','3 · Lado derecho']];
(function(){ try{ var s=document.createElement('style'); s.textContent=
 '.punCaja{background:#fff;border:1px solid #d3dae2;border-radius:12px;padding:12px 13px;margin:10px 0}'
+'.punCaja h2{font-size:19px;margin:0 0 6px;color:#1d6b3f}.punNota{font-size:14px;color:#3d5163;margin:4px 0 8px;line-height:1.4}'
+'.punBusca{width:100%;box-sizing:border-box;font-size:17px;padding:11px 12px;border:1px solid #c4ccd6;border-radius:9px;margin:4px 0 8px}'
+'.punCli{display:block;width:100%;text-align:left;background:#fff;border:1px solid #d3dae2;border-radius:9px;padding:10px 12px;margin:0 0 6px;font-size:16px}'
+'.punCli span{display:block;font-size:13px;color:#65726b}.punSel{font-size:17px;margin:2px 0 10px}.punSel span{color:#65726b;font-size:14px}'
+'.punLado{border-top:1px solid #eef1ee;padding:10px 0}.punLt{font-weight:800;font-size:16px;margin-bottom:6px}'
+'.punImg{display:block;max-width:100%;max-height:260px;border-radius:8px;margin:0 0 8px;border:1px solid #dde3ea}'
+'.punBtn{display:inline-block;background:#1d8a5b;color:#fff;border-radius:9px;padding:12px 16px;font-weight:800;font-size:16px;cursor:pointer}'
+'.punBtn.otra{background:#fff;color:#1d6b3f;border:1.5px solid #1d8a5b}'
+'.punTxt{width:100%;box-sizing:border-box;min-height:58px;font:inherit;font-size:15px;border:1px solid #c4ccd6;border-radius:9px;padding:8px 10px;margin:8px 0}'
+'.punMandar{display:block;width:100%;background:#0e5a9b;color:#fff;border:0;border-radius:10px;padding:15px;font-size:18px;font-weight:800}'
+'.punMandar[disabled]{background:#c4ccd6;color:#fff}.punRow{display:flex;justify-content:space-between;gap:8px;font-size:14px;padding:6px 0;border-top:1px solid #eef1ee}'
+'.punLin{display:block;width:100%;text-align:left;background:#e5f4e4;border:1.5px solid #1d8a5b;color:#1d6b3f;border-radius:10px;padding:11px 13px;margin:8px 0;font-size:16px;font-weight:800}'
+'.punLin span{display:block;font-size:13px;font-weight:600;color:#3d6b52}'
+'.punCaja,.punCaja *,.punLin,.punVolver{font-family:-apple-system,Segoe UI,Roboto,Arial,sans-serif}'
+'.chipBarra{display:flex;gap:7px;overflow-x:auto;padding:8px 2px 6px;margin:0 0 4px;-webkit-overflow-scrolling:touch;scrollbar-width:none} @media (hover:hover) and (pointer:fine){.chipBarra{flex-wrap:wrap;overflow-x:visible}}'
+'.chipBarra::-webkit-scrollbar{display:none}'
/* v261: [stated] 10/11/2026 «no pude correr» la barra en la computadora: en pantalla grande baja a dos renglones */
+'@media (min-width:600px){.chipBarra{flex-wrap:wrap;overflow-x:visible;row-gap:7px}}'
+'.chipB{flex:none;display:inline-flex;align-items:center;gap:5px;white-space:nowrap;background:#fff;border:1.5px solid #c4ccd6;color:#0d1f3a;border-radius:999px;padding:8px 12px;font:600 14.5px -apple-system,Segoe UI,Roboto,Arial,sans-serif;cursor:pointer}'
+'.chipB.v{border-color:#1d8a5b;color:#1d6b3f;background:#f1f9f1}.chipB.a{border-color:#0e5a9b;color:#0e5a9b;background:#eef5fc}'
+'.chipB.r{border-color:#c0392b;color:#a5281b;background:#fdeeec}'
+'.chipB b{font-weight:800}.chipBar{display:inline-block;width:42px;height:6px;border-radius:3px;background:#d6e2d9;overflow:hidden;font-style:normal}'
+'.chipBar i{display:block;height:100%;background:#1d8a5b}'
+'.punVolver{display:block;width:100%;background:#fff;border:1.5px solid #0e5a9b;color:#0e5a9b;border-radius:10px;padding:12px;font-size:16px;font-weight:800;margin:4px 0 8px}';
 document.head.appendChild(s); }catch(e){} })();
/* 3.76: [stated] 18/12/2026 «como hacemos para estos entiendan pone alguna flecha o busquemos otra cosa para que todas entiendan que sigue algo ahi».
   La barra de botones se corre de costado y nadie se daba cuenta (al 303 no le aparecia el Catalogo). Si quedan botones
   afuera, a la derecha sale una pastilla azul que se mueve «+3 más ›»: tocandola corre la barra; al llegar al final se va. */
(function(){ try{ var s=document.createElement('style'); s.textContent=
 '.chipWrap{position:relative}'
+'.chipMas{position:absolute;right:0;top:8px;bottom:6px;display:flex;align-items:center;padding:0 4px 0 30px;border:0;background:none;cursor:pointer;-webkit-tap-highlight-color:transparent}'
+'.chipMas span{background:#0e5a9b;color:#fff;border-radius:999px;padding:7px 12px;font:800 14.5px -apple-system,Segoe UI,Roboto,Arial,sans-serif;white-space:nowrap;box-shadow:0 1px 5px rgba(0,0,0,.3);animation:chipLat 1.3s ease-in-out infinite}'
+'@keyframes chipLat{0%,100%{transform:translateX(0)}50%{transform:translateX(5px)}}';
 document.head.appendChild(s); }catch(e){} })();
function chipMasUno(b){
 var w=b.parentNode; if(!w) return;
 var m=w.querySelector('.chipMas');
 var resto=b.scrollWidth-b.clientWidth-b.scrollLeft;
 if(resto<=6){ if(m) m.parentNode.removeChild(m); return; }
 var r=b.getBoundingClientRect(), n=0, ch=b.children;
 for(var k=0;k<ch.length;k++){ if(ch[k].getBoundingClientRect().right>r.right-40) n++; }
 if(!m){ m=document.createElement('button'); m.className='chipMas'; m.type='button';
  m.onclick=function(){ var bb=this.parentNode&&this.parentNode.querySelector('.chipBarra'); if(!bb) return; try{ bb.scrollBy({left:Math.max(140,bb.clientWidth*0.7),behavior:'smooth'}); }catch(e){ bb.scrollLeft+=200; } };
  w.appendChild(m); }
 var t=(n?'+'+n+' ':'')+'más ›';
 if(m.textContent!==t) m.innerHTML='<span>'+t+'</span>';
}
function chipMasArmar(){
 try{ var L=document.querySelectorAll('.chipBarra');
 for(var i=0;i<L.length;i++){ var b=L[i], p=b.parentNode; if(!p) continue;
  if(!(p.classList && p.classList.contains('chipWrap'))){ var w=document.createElement('div'); w.className='chipWrap'; p.insertBefore(w,b); w.appendChild(b); }
  if(!b.__chipMas){ b.__chipMas=1; b.addEventListener('scroll',function(){ chipMasUno(this); },{passive:true}); }
  chipMasUno(b); } }catch(e){}
}
try{ new MutationObserver(function(){ if(window.__chipMasT) return; window.__chipMasT=setTimeout(function(){ window.__chipMasT=0; chipMasArmar(); },80); }).observe(document.documentElement,{childList:true,subtree:true}); }catch(e){}
try{ window.addEventListener('resize',function(){ chipMasArmar(); }); }catch(e){}
function punYo(){ var v=null,t='';
 try{ if(typeof elVend==='function'){ v=elVend(quien); if(v) t='v'; } }catch(e){}
 try{ if(!v && typeof elRepo==='function'){ v=elRepo(quien); if(v) t='r'; } }catch(e){}
 if(!v || !G.pu) return null;
 var l=(v.pul||[]).slice();
 /* v261: [stated] 10/11/2026 a los supervisores (206 y 308) «agregales por las dudas algun dia necesitan cargar por algun motivo»:
    pueden cargar la puntera de CUALQUIER cliente. Los de los demas vendedores salen de G.su.vs (ya viajan para el coaching). */
 try{ if(typeof svYo==='function' && svYo() && G.su && G.su.vs){ var ya={};
   l.forEach(function(c){ ya[String(c[0]).split('.')[0]]=1; });
   G.su.vs.forEach(function(x){ (x.cl||[]).forEach(function(c){ var n=String(c[0]); if(!n || ya[n]) return; ya[n]=1; l.push([n, c[1], 'de '+String(x.nom||x.id)]); }); }); } }catch(e){}
 if(!l.length) return null;
 return {id:String(v.id||quien), nom:String(v.nom||''), t:t, l:l}; }
function punPantalla(x){ PUNPANT=x?x:0; if(!x){ PUN_CLI=null; PUN_F={}; PUN_NOTA=''; } pintar(); window.scrollTo(0,0); }
function punLs(k,d){ try{ var v=JSON.parse(localStorage.getItem(k)); return v==null?d:v; }catch(e){ return d; } }
function punLsSet(k,v){ try{ localStorage.setItem(k, JSON.stringify(v)); }catch(e){} }
function punPend(){ return punLs('pun_pend_'+quien, []); }
function punHist(){ return punLs('pun_hist_'+quien, []); }
function punHoy(){ var d=new Date(); d.setMinutes(d.getMinutes()-d.getTimezoneOffset()); return d.toISOString().slice(0,10); }
function punEsc(t){ return String(t==null?'':t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
function punAviso(t){ try{ if(typeof avisar==='function'){ avisar(t); return; } }catch(e){} try{ alert(t); }catch(e){} }
function punPrevia(){ try{ return window.top !== window.self; }catch(e){ return true; } }
/* las fotos esperan en IndexedDB hasta que suben: sin senal no se pierden */
/* 4.02: [stated] 22/12/2026 «lo mismo para vendedores etc punteras, no puedo perder las fotos»: si el teléfono corta la
   conexión con la base (la app quedó atrás), se vuelve a abrir; antes la puntera quedaba trabada hasta cerrar la app. */
function punDB(){ if(PUNDB) return PUNDB; PUNDB=new Promise(function(res,rej){ var r=indexedDB.open('pun_fotos',1);
 r.onupgradeneeded=function(){ r.result.createObjectStore('f'); }; r.onsuccess=function(){ var d=r.result; try{ d.onclose=function(){ PUNDB=null; }; d.onversionchange=function(){ try{ d.close(); }catch(e){} PUNDB=null; }; }catch(e){} res(d); }; r.onerror=function(){ PUNDB=null; rej(r.error); }; }); return PUNDB; }
function punOlvidar(){ var p=PUNDB; PUNDB=null; try{ if(p) p.then(function(d){ try{ d.close(); }catch(e){} }, function(){}); }catch(e){} }
try{ document.addEventListener('visibilitychange', function(){ if(document.visibilityState==='visible') punOlvidar(); }); window.addEventListener('pageshow', function(){ punOlvidar(); }); }catch(e){}
async function punPut1(k,b){ var db=await punDB(); return new Promise(function(res,rej){ var t=db.transaction('f','readwrite'); t.objectStore('f').put(b,k); t.oncomplete=function(){ res(1); }; t.onerror=function(){ rej(t.error); }; t.onabort=function(){ rej(t.error); }; }); }
async function punPut(k,b){ try{ return await punPut1(k,b); }catch(e){ punOlvidar(); return await punPut1(k,b); } }
async function punGet1(k){ var db=await punDB(); return new Promise(function(res,rej){ var q=db.transaction('f').objectStore('f').get(k); q.onsuccess=function(){ res(q.result||null); }; q.onerror=function(){ rej(q.error); }; }); }
/* «no está» = null; si no se pudo leer (3 veces, reconectando) tira error y la puntera queda para el próximo intento */
async function punGet(k){ var ult=null; for(var i=0;i<3;i++){ try{ return await punGet1(k); }catch(e){ ult=e; punOlvidar(); await new Promise(function(r){ setTimeout(r, 300*(i+1)); }); } } throw new Error('no se pudo leer la foto del teléfono'); }
async function punDel(k){ try{ var db=await punDB(); db.transaction('f','readwrite').objectStore('f').delete(k); }catch(e){} }
/* la foto se achica a menos de 1 MB (es el tope de Storage) */
function punAchicar(file){ return new Promise(function(res,rej){ var u=URL.createObjectURL(file), im=new Image();
 im.onload=function(){ var M=1600, w=im.naturalWidth, h=im.naturalHeight, k=Math.min(1, M/Math.max(w,h));
  var c=document.createElement('canvas'); c.width=Math.round(w*k); c.height=Math.round(h*k);
  c.getContext('2d').drawImage(im,0,0,c.width,c.height); URL.revokeObjectURL(u); var q=0.82;
  (function go(){ c.toBlob(function(b){ if(!b){ rej(new Error('no pude leer la foto')); return; } if(b.size>950000 && q>0.4){ q-=0.12; go(); } else res(b); },'image/jpeg',q); })(); };
 im.onerror=function(){ URL.revokeObjectURL(u); rej(new Error('no pude leer la foto')); }; im.src=u; }); }
async function punFoto(lado, inp){ var f=inp.files && inp.files[0]; if(!f) return;
 try{ PUN_F[lado]=await punAchicar(f); }catch(e){ punAviso(String((e&&e.message)||e)); } pintar(); }
function punElegir(i){ var y=punYo(); if(!y) return; PUN_CLI=y.l[i]; PUN_F={}; PUN_NOTA=''; pintar(); window.scrollTo(0,0); }
function punNumVer(k){ var n=String(k||'').split('.')[0]; return /^\d+$/.test(n) ? punEsc(n) : 'de f\u00e1brica (sin n\u00famero)'; }
function punNorm(t){ return String(t||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toUpperCase(); }
function punBuscar(v){ PUN_Q=v; var e=document.getElementById('punLista'); if(e) e.innerHTML=punListaHtml(); }
function punListaHtml(){ var y=punYo(); if(!y) return ''; var q=punNorm(PUN_Q).trim(), h='', n=0;
 y.l.forEach(function(c,i){ if(n>=40) return; if(q && punNorm(c[1]+' '+c[0]+' '+(c[2]||'')).indexOf(q)<0) return; n++;
  h+='<button class="punCli" onclick="punElegir('+i+')"><b>'+punEsc(c[1])+'</b><span>'+punNumVer(c[0])+(c[2]?' · '+punEsc(c[2]):'')+'</span></button>'; });
 if(!n) h='<div class="punNota">No encontré ese cliente.</div>';
 return h; }
function punChip(){ var y=punYo(); if(!y) return ''; var P=punPend().length;
 return '<button class="chipB'+(P?' r':'')+'" onclick="punPantalla(1)">\ud83d\udfe9 Puntera'+(P?' <b>\u26a0 '+P+'</b>':'')+'</button>'; }
function punLinea(){ var y=punYo(); if(!y) return ''; var P=punPend().length;
 return '<button class="punLin" onclick="punPantalla(1)">🟩 Puntera Branca<span>'+(P?('⚠ '+P+(P===1?' sin mandar':' sin mandar')+' — '):'')+'3 fotos: de frente y de cada lado — tocá para cargar</span></button>'; }
/* 3.39: lo que dice la oficina de cada puntera (pu.est: 'mal' le faltan fotos, 'borr' la saco la oficina) manda sobre el «llego» */
function punEstOfi(id){ try{ return ((G.pu && G.pu.est) || {})[id] || ''; }catch(e){ return ''; } }
function punEstTxt(x){
 if(!x.ok) return 'esperando señal';
 var e=punEstOfi(x.id);
 if(e==='borr') return '<span style="color:#6b7686">la sacó la oficina</span>';
 if(x.perd || e==='mal') return '<b style="color:#a1443a">'+(x.perd?'llegó sin la foto de '+punEsc(x.perd):'llegó sin fotos')+': volvé a sacarla</b>';
 return 'llegó ✓';
}
function punHoja(){ var y=punYo(); if(!y) return '';
 var h='<button class="punVolver" onclick="punPantalla(0)">← Volver a la ruta</button><div class="punCaja"><h2>🟩 Puntera Branca</h2>';
 if(!PUN_CLI){
  h+='<div class="punNota">Elegí el cliente. Después sacás 3 fotos: de frente y una de cada lado.</div>'
   +'<input class="punBusca" type="search" placeholder="buscar por nombre o número" value="'+punEsc(PUN_Q)+'" oninput="punBuscar(this.value)">'
   +'<div id="punLista">'+punListaHtml()+'</div>';
 } else {
  h+='<div class="punSel"><b>'+punEsc(PUN_CLI[1])+'</b> <span>'+punNumVer(PUN_CLI[0])+'</span> <button class="linkch" onclick="PUN_CLI=null;pintar()">cambiar</button></div>';
  PUN_LADOS.forEach(function(L){ var b=PUN_F[L[0]];
   h+='<div class="punLado"><div class="punLt">'+L[1]+'</div>'+(b?'<img class="punImg" src="'+URL.createObjectURL(b)+'">':'')
    +'<label class="punBtn'+(b?' otra':'')+'">'+(b?'📷 Sacar otra':'📷 Sacar la foto')
    +'<input type="file" accept="image/*" capture="environment" style="display:none" onchange="punFoto(\''+L[0]+'\',this)"></label> <label class="punBtn otra" style="margin-top:6px">🖼 De la galería<input type="file" accept="image/*" style="display:none" onchange="punFoto(\''+L[0]+'\',this)"></label></div>'; });
  var n=PUN_LADOS.filter(function(L){ return PUN_F[L[0]]; }).length;
  h+='<textarea class="punTxt" placeholder="Nota (si querés): armado nuevo, mantenimiento…" oninput="PUN_NOTA=this.value">'+punEsc(PUN_NOTA)+'</textarea>'
   +'<button class="punMandar" '+(n===3?'':'disabled')+' onclick="punMandar()">'+(n===3?'📤 Mandar la puntera':'Faltan fotos ('+n+' de 3)')+'</button>';
 }
 h+='</div>';
 var P=punPend();
 if(P.length) h+='<div class="avisoRota">⚠ '+P.length+(P.length===1?' puntera todavía no salió':' punteras todavía no salieron')+'. Quedan guardadas y salen solas cuando haya señal. <button class="linkch" onclick="punVaciar(1)">Reintentar ahora</button></div>';
 var mes=punHoy().slice(0,7), H=punHist().filter(function(x){ return String(x.f).slice(0,7)===mes; });
 if(H.length){ h+='<div class="punCaja"><h2>Tus punteras del mes ('+H.length+')</h2>';
  H.slice().reverse().forEach(function(x){ h+='<div class="punRow"><span>'+punEsc(x.cn)+'</span><span>'+punEsc(String(x.f).slice(8,10)+'/'+String(x.f).slice(5,7))+' · '+punEstTxt(x)+'</span></div>'; });
  h+='</div>'; }
 return h; }
async function punMandar(){
 if(punPrevia()){ punAviso('Esto es la vista previa de la oficina: desde acá no se manda.'); return; }
 var y=punYo(); if(!y || !PUN_CLI) return;
 if(PUN_LADOS.some(function(L){ return !PUN_F[L[0]]; })){ punAviso('Faltan fotos.'); return; }
 var id=String(G.pu.vnum)+'-'+y.id+'-'+punHoy()+'-'+Date.now().toString(36);
 var it={id:id, q:y.id, qn:y.nom, t:y.t, cli:String(PUN_CLI[0]), cn:String(PUN_CLI[1]), f:punHoy(), nota:String(PUN_NOTA||'').slice(0,300), k:{}, r:{}};
 try{ for(var i=0;i<PUN_LADOS.length;i++){ var L=PUN_LADOS[i][0], k='pun_'+id+'_'+L; await punPut(k, PUN_F[L]); it.k[L]=k; }
  for(var i2=0;i2<PUN_LADOS.length;i2++){ if(!(await punGet(it.k[PUN_LADOS[i2][0]]))) throw new Error('la foto no quedó guardada'); } }
 catch(e){ punAviso('No pude guardar las fotos en el teléfono: '+((e&&e.message)||e)+'. Volvé a sacarlas.'); return; }
 try{ if(navigator.storage && navigator.storage.persist) navigator.storage.persist(); }catch(e){}
 var P=punPend(); P.push(it); punLsSet('pun_pend_'+quien, P);
 var H=punHist(); H.push({id:id, cli:it.cli, cn:it.cn, f:it.f, ts:new Date().toISOString(), ok:0}); punLsSet('pun_hist_'+quien, H.slice(-80));
 PUN_CLI=null; PUN_F={}; PUN_NOTA=''; pintar(); window.scrollTo(0,0);
 await punVaciar(1); }
function punSDK(){
 if(typeof firebase!=='undefined' && firebase.storage && firebase.firestore && firebase.auth) return Promise.resolve(1);
 if(PUNSDK) return PUNSDK; var B='https://www.gstatic.com/firebasejs/10.12.2/firebase-';
 function uno(n){ if(typeof firebase!=='undefined' && (n==='app' || firebase[n])) return Promise.resolve(1);
  return new Promise(function(res,rej){ var e=document.createElement('script'); e.src=B+n+'-compat.js'; e.onload=function(){ res(1); }; e.onerror=function(){ rej(new Error('no cargaron los programas de Google')); }; document.head.appendChild(e); }); }
 PUNSDK=(async function(){ await uno('app'); await uno('auth'); await uno('firestore'); await uno('storage'); return 1; })();
 PUNSDK['catch'](function(){ PUNSDK=null; }); return PUNSDK; }
async function punVaciar(manual){
 if(PUNSUB) return; var P=punPend();
 if(!P.length){ if(manual) punAviso('No hay punteras sin mandar.'); return; }
 if(punPrevia() || !G.pu) return;
 PUNSUB=1; var hechas=0, err='';
 try{
  await punSDK();
  try{ firebase.app(); }catch(e){ firebase.initializeApp(G.pu.fb); }
  if(!firebase.auth().currentUser) await firebase.auth().signInAnonymously();
  var st=firebase.storage();
  for(var i=0;i<P.length;i++){ var it=P[i]; try{
   for(var j=0;j<PUN_LADOS.length;j++){ var L=PUN_LADOS[j][0]; if(it.r[L]) continue;
    var b=await punGet(it.k[L]); if(!b){ it.perd=it.perd||{}; it.perd[L]=1; punLsSet('pun_pend_'+quien, P); continue; }
    var ruta='lam/PUNTERA/'+String(it.cli).replace(/[^A-Za-z0-9_.-]+/g,'_')+'/'+it.f+'-'+String(it.q).replace(/[^A-Za-z0-9]+/g,'')+'-'+it.id.slice(-6)+'-'+L+'.jpg';
    await st.ref(ruta).put(b,{contentType:'image/jpeg'}); it.r[L]=ruta; punLsSet('pun_pend_'+quien, P); }
   var _pn=it.perd?PUN_LADOS.filter(function(LL){ return it.perd[LL[0]]; }).map(function(LL){ return String(LL[1]).replace(/^\d · /,'').toLowerCase(); }):[];
   var o={tipo:'puntera', id:it.id, q:it.q, qn:it.qn, t:it.t, cli:it.cli, cn:it.cn, f:it.f, nota:String(it.nota||'')+(_pn.length?' [El teléfono perdió la foto: '+_pn.join(', ')+']':''), fotos:it.r, perd:_pn};
   var by=new TextEncoder().encode(JSON.stringify(o)), s2=''; for(var z=0;z<by.length;z++) s2+=String.fromCharCode(by[z]);
   await firebase.firestore().collection(G.pu.col).doc(it.id).set({v:String(G.pu.vnum), b:btoa(s2), nf:0, estado:'nuevo',
     ts:firebase.firestore.FieldValue.serverTimestamp(), fecha_carga:new Date().toISOString()});
   it.listo=1; hechas++;
   PUN_LADOS.forEach(function(LL){ punDel(it.k[LL[0]]); });
   var H=punHist(); H.forEach(function(x){ if(x.id===it.id){ x.ok=1; if(_pn.length) x.perd=_pn.join(', '); } }); punLsSet('pun_hist_'+quien, H);
  }catch(e1){ err=String((e1&&(e1.code||e1.message))||e1); } }
 }catch(e){ err=String((e&&(e.code||e.message))||e); }
 var F=punPend().map(function(x){ for(var q=0;q<P.length;q++) if(P[q].id===x.id) return P[q]; return x; }).filter(function(x){ return !x.listo; });
 punLsSet('pun_pend_'+quien, F);
 PUNSUB=0; try{ pintar(); }catch(e){}
 if(manual) punAviso(hechas ? ('✅ '+(hechas===1?'La puntera llegó':'Llegaron '+hechas+' punteras')+' a la oficina.') : ('⚠ Todavía no salió'+(err?(': '+err):'')+'. Queda guardada y sale sola cuando haya señal.'));
}
try{ window.addEventListener('online', function(){ setTimeout(function(){ punVaciar(0); }, 2000); }); }catch(e){}
try{ setTimeout(function(){ if(punPend().length) punVaciar(0); }, 9000); }catch(e){}
try{ setInterval(function(){ if(document.visibilityState==='visible' && punPend().length) punVaciar(0); }, 120000); }catch(e){}
/* v234/v284: punteras pagadas (sin cargo por puntera): 30 dias desde la factura (las fotos van por mes, en la oficina). Viajan en v.ppg = [[cli, nombre, desde, hasta]] */
function ppgYo(){ var v=null; try{ if(typeof elVend==='function') v=elVend(quien); }catch(e){} try{ if(!v && typeof elRepo==='function') v=elRepo(quien); }catch(e){}
 return (v && v.ppg && v.ppg.length) ? v.ppg : null; }
function ppgVig(){ var L=ppgYo()||[], hoy=punHoy(); return L.filter(function(x){ return String(x[3])>=hoy; }); }
function ppgQuedan(h){ return Math.round((new Date(h+'T12:00:00')-new Date(punHoy()+'T12:00:00'))/86400000); }
function ppgFc(f){ f=String(f||''); return f.slice(8,10)+'/'+f.slice(5,7); }
function ppgChip(){ var L=ppgVig(); if(!L.length) return '';
 return '<button class="chipB a" onclick="punPantalla(2)">💰 Punteras pagadas <b>'+L.length+'</b></button>'; }
function ppgHoja(){ var L=ppgVig();
 var h='<button class="punVolver" onclick="punPantalla(0)">← Volver</button><div class="punCaja"><h2>💰 Punteras pagadas</h2>'
  +'<div class="punNota">A estos clientes se les pagó la puntera (sin cargo): tiene que estar armada con Branca hasta la fecha que dice. Son 30 días desde la primera factura sin cargo. La foto de cada local se manda dentro del mes de la factura.'+(L.some(function(x){ return x[6]; })?' Están todas las vigentes, de todos los vendedores.':'')+'</div>';
 if(!L.length) h+='<div class="punNota">No hay ninguna vigente.</div>';
 L.forEach(function(x){ var q=ppgQuedan(x[3]);
  h+='<div class="punRow" style="display:block;padding:9px 0"><b style="font-size:16px">'+punEsc(x[1])+'</b> <span style="color:#65726b">#'+punEsc(x[0])+'</span>'
   +((x[4]||1)>1?'<div style="font-size:14px;font-weight:700;color:#0e5a9b;margin-top:2px">'+x[4]+' punteras \u00b7 una en cada local</div>':'')
   +(x[6]?'<div style="font-size:14px;color:#3d5163;margin-top:2px">Vendedor: <b>'+punEsc(x[6])+'</b></div>':'')
   +'<div style="font-size:14px;color:#3d5163;margin-top:2px">Desde el '+ppgFc(x[2])+' hasta el <b>'+ppgFc(x[3])+'</b> · '
   +'<span style="'+(q<=5?'color:#a5281b;font-weight:700':'')+'">'+(q<=0?'último día':('quedan '+q+(q===1?' día':' días')))+'</span></div></div>'; });
 return h+'</div>'; }

/* ===== v276 AVISO DE FIN DE MES (punteras y precios) =====
   [stated] 17/11/2026 «si falta alguna puntera le salte un aviso al repositor al supervisor 206-308 y al vendedor
   de quien falta antes de esa fecha, necesito recordatorios, el relevamiento de precios lo mismo».
   La oficina manda v.av = {m, l:limite, i:desde cuando avisar, e:fin de mes, ts:cuando se armo,
   pu:[[cli, nombre, faltan, pagadas, desde, vendedor]], pr:[[clave, nombre, vendedor]]}.
   Lo que este telefono mando DESPUES de ts se descuenta aca mismo (fotos de puntera) o se marca (precios cargados). */
function avYo(){ var v=null; try{ if(typeof elVend==='function') v=elVend(quien); }catch(e){} try{ if(!v && typeof elRepo==='function') v=elRepo(quien); }catch(e){}
 return (v && v.av) ? v.av : null; }
var AV_DS=['dom','lun','mar','mié','jue','vie','sáb'];
function avFd(f){ var d=new Date(String(f)+'T12:00:00'); return AV_DS[d.getDay()]+' '+String(f).slice(8,10)+'/'+String(f).slice(5,7); }
function avPuLocal(cli, desde, ts){ var n=0;
 punHist().forEach(function(e){ if(String(e.cli||'')===String(cli) && String(e.ts||'')>String(ts||'') && String(e.f||'')>=String(desde||'')) n++; });
 return n; }
function avPrLocal(k, mes){ try{ if(typeof preLee!=='function') return 0; var P=preLee(), s=String(k)+'|';
 for(var x in P){ if(x.indexOf(s)===0 && P[x] && (P[x].p>0 || P[x].au) && String(P[x].d||'')>=String(mes)+'-01') return 1; } }catch(e){} return 0; }
function avIrPun(){ try{ punPantalla(1); }catch(e){} }
function avIrPre(){ try{ prePantalla(1); }catch(e){ try{ punAviso('Abrí «Precios» en la barra de arriba.'); }catch(x){} } }
var AV_ABR=null; /* abierto la primera vez del dia; despues como lo deje el usuario */
function avBanner(){
 var A=avYo(); if(!A) return ''; var hoy=punHoy(); if(hoy<String(A.i) || hoy>String(A.e)) return '';
 var pu=(A.pu||[]).map(function(x){ var loc=avPuLocal(x[0], x[4], A.ts); return {x:x, f:Math.max(0,(+x[2]||0)-loc), loc:loc}; });
 var pr=(A.pr||[]).map(function(x){ return {x:x, loc:avPrLocal(x[0], A.m)}; });
 var nPu=0; pu.forEach(function(z){ nPu+=z.f; }); var nPr=pr.filter(function(z){ return !z.loc; }).length;
 if(!nPu && !nPr) return '';
 var q=Math.round((new Date(String(A.l)+'T12:00:00')-new Date(hoy+'T12:00:00'))/86400000), venc=q<0, urg=q<=3;
 var bg=venc?'#fdeceb':(urg?'#fff1e0':'#fff8e1'), bc=venc?'#b4342a':(urg?'#c77700':'#d9a400'), tc=venc?'#8f1f15':'#5c3d00';
 var kv='av_vis_'+quien; if(AV_ABR===null){ AV_ABR=punLs(kv,'')!==hoy; if(AV_ABR) punLsSet(kv, hoy); } var abr=AV_ABR;
 var cuando=venc?('VENCIÓ el '+avFd(A.l)):(q===0?'vence HOY':(q===1?'vence MAÑANA':'vence el '+avFd(A.l)+' · quedan '+q+' días'));
 var partes=[]; if(nPu) partes.push(nPu+(nPu===1?' foto de puntera':' fotos de punteras')); if(nPr) partes.push(nPr+(nPr===1?' comercio sin precios':' comercios sin precios'));
 var h='<details class="avCaja"'+(abr?' open':'')+' ontoggle="AV_ABR=this.open" style="margin:8px 10px;border:2px solid '+bc+';background:'+bg+';border-radius:12px;padding:8px 10px;color:'+tc+'">'
  +'<summary style="font-size:15px;font-weight:800;cursor:pointer">⏰ Falta: '+punEsc(partes.join(' y '))+' — '+punEsc(cuando)+'</summary>';
 if(pu.length){ h+='<div style="margin-top:8px;font-weight:800">🟩 Fotos de punteras pagadas</div>';
  pu.forEach(function(z){ var x=z.x;
   h+='<div style="padding:6px 0;border-bottom:1px solid rgba(0,0,0,.08)'+(z.f?'':';opacity:.55')+'"><b>'+punEsc(x[1])+'</b> <span style="opacity:.7">#'+punEsc(x[0])+'</span>'
    +'<div style="font-size:13.5px">'+(z.f?('Faltan <b>'+z.f+'</b>'+((+x[3]||1)>1?' de '+x[3]+' (una por local)':'')):'✓ ya mandaste la foto desde este teléfono')
    +(z.loc&&z.f?' · mandaste '+z.loc:'')+(x[5]?' · vendedor '+punEsc(x[5]):'')+' · pagada el '+punEsc(String(x[4]).slice(8,10)+'/'+String(x[4]).slice(5,7))+'</div></div>'; });
  if(nPu) h+='<button class="chipB a" style="margin-top:8px" onclick="avIrPun()">🟩 Cargar la foto de la puntera</button>'; }
 if(pr.length){ h+='<div style="margin-top:10px;font-weight:800">💲 Relevamiento de precios de Branca</div>';
  pr.forEach(function(z){ var x=z.x;
   h+='<div style="padding:5px 0;border-bottom:1px solid rgba(0,0,0,.08)'+(z.loc?';opacity:.55':'')+'"><b>'+punEsc(x[1])+'</b>'+(x[2]?' <span style="font-size:13px">· '+punEsc(x[2])+'</span>':'')
    +(z.loc?' <span style="font-size:13px">· ✓ cargado acá, acordate de mandarlo</span>':'')+'</div>'; });
  if(nPr) h+='<button class="chipB a" style="margin-top:8px" onclick="avIrPre()">💲 Ir a Precios</button>'; }
 h+='<div style="font-size:12.5px;margin-top:8px;opacity:.85">La fecha límite es el '+punEsc(avFd(A.l))+'. Esta lista se actualiza cada vez que la oficina publica; lo que mandes desde acá se descuenta enseguida.</div></details>';
 return h; }

/* ===== v278 GPS EN LA APP DEL VENDEDOR =====
   - «🧭 Cómo llegar» en cada cliente que tiene GPS (c.g): abre Google Maps con el destino.
   - «📍 Guardar ubicación de este cliente»: se usa ESTANDO en el local; toma la posicion con su precision y si es
     peor que 50 m pide que lo intente de nuevo. Llega a la oficina por el mismo buzon de las punteras como un AVISO
     ({tipo:'gps'}): nunca cambia el GPS solo, el GPS lo manejan en Icronsoft.
   - «🗺 Mi ruta de hoy»: la ruta del dia en el orden que manda la oficina (v.oo), lo visitado en verde. La lista anda
     sin senal; el mapa (Leaflet, de unpkg) necesita senal. */
function gpsBtns(c){
 var h='';
 if(c && c.g) h+='<a class="chipB" style="text-decoration:none;display:inline-block" target="_blank" href="https://www.google.com/maps/dir/?api=1&destination='+c.g[0]+','+c.g[1]+'">🧭 Cómo llegar</a>';
 if(G.pu && c && c.n) h+='<button class="chipB" onclick="event.stopPropagation();gpsUbic('+punEsc(JSON.stringify(String(c.n)))+','+punEsc(JSON.stringify(String(c.c||'')))+')">📍 Guardar ubicación de este cliente</button>';
 return h?'<div style="display:flex;gap:6px;flex-wrap:wrap;margin:6px 0">'+h+'</div>':'';
}
function gpsUbic(n,cn){
 if(!navigator.geolocation){ punAviso('Este teléfono no da la ubicación.'); return; }
 if(!confirm('¿Estás adentro o en la puerta de '+cn+'? Se guarda la ubicación de donde estás parado ahora.')) return;
 punAviso('📍 Buscando tu ubicación… quedate quieto unos segundos.');
 navigator.geolocation.getCurrentPosition(function(p){
  var a=Math.round(p.coords.accuracy||999);
  if(a>50){ punAviso('⚠ La ubicación es poco precisa ('+a+' m). Salí a la vereda, esperá unos segundos y probá de nuevo.'); return; }
  var it={id:'gps-'+String(quien).replace(/[^A-Za-z0-9]+/g,'')+'-'+Date.now().toString(36), cli:String(n), cn:String(cn||''), la:Math.round(p.coords.latitude*1e6)/1e6, lo:Math.round(p.coords.longitude*1e6)/1e6, ac:a, f:punHoy()};
  var P=punLs('gps_pend_'+quien,[]); P.push(it); punLsSet('gps_pend_'+quien,P);
  punAviso('✅ Ubicación guardada ('+a+' m de precisión). Le llega a la oficina como aviso para corregirla en Icronsoft.');
  gpsUbVaciar();
 }, function(e){ punAviso('No pude tomar la ubicación ('+((e&&e.message)||'sin permiso')+'). Fijate que el teléfono deje usar la ubicación.'); }, {enableHighAccuracy:true, timeout:25000, maximumAge:0});
}
var GPSUSUB=0;
async function gpsUbVaciar(){
 if(GPSUSUB || punPrevia() || !G.pu) return; var P=punLs('gps_pend_'+quien,[]); if(!P.length) return; GPSUSUB=1;
 try{
  await punSDK();
  try{ firebase.app(); }catch(e){ firebase.initializeApp(G.pu.fb); }
  if(!firebase.auth().currentUser) await firebase.auth().signInAnonymously();
  var yo=null; try{ yo=(typeof elVend==='function'&&elVend(quien))||(typeof elRepo==='function'&&elRepo(quien)); }catch(e){}
  for(var i=0;i<P.length;i++){ var it=P[i];
   var o={tipo:'gps', id:it.id, q:String(quien), qn:String((yo&&(yo.nom||yo.nombre))||''), cli:it.cli, cn:it.cn, la:it.la, lo:it.lo, ac:it.ac, f:it.f};
   var by=new TextEncoder().encode(JSON.stringify(o)), s2=''; for(var z=0;z<by.length;z++) s2+=String.fromCharCode(by[z]);
   await firebase.firestore().collection(G.pu.col).doc(it.id).set({v:String(G.pu.vnum), b:btoa(s2), nf:0, estado:'nuevo', ts:firebase.firestore.FieldValue.serverTimestamp(), fecha_carga:new Date().toISOString()});
   it.listo=1; }
 }catch(e){}
 punLsSet('gps_pend_'+quien, P.filter(function(x){ return !x.listo; })); GPSUSUB=0;
}
try{ window.addEventListener('online', function(){ setTimeout(gpsUbVaciar, 3000); }); setTimeout(gpsUbVaciar, 5000); }catch(e){}
/* ---------- Mi ruta de hoy ---------- */
function miRutaDatos(){
 var v=null; try{ v=elVend(quien); }catch(e){} if(!v || !v.dias || !v.oo) return null;
 var d=(typeof diaAct!=='undefined')?diaAct:''; var O=v.oo[d]; if(!O || !O.length) return null;
 var D=v.dias[d]||{c:[],p:[],x:[]}, ix={};
 (D.c||[]).concat(D.p||[], D.x||[]).forEach(function(c){ ix[String(c.n)]=c; });
 var m={}; try{ m=marcas(quien); }catch(e){}
 var L=O.map(function(n){ var c=ix[String(n)]; return c?{n:String(n), c:c.c, i:c.i||'', g:c.g||null, ok:!!(m[n]&&m[n].v)}:null; }).filter(Boolean);
 return {v:v, d:d, L:L};
}
function miRutaChip(v){ if(!v || !v.oo) return ''; var R=miRutaDatos(); if(!R) return '';
 var h=R.L.filter(function(x){ return x.ok; }).length;
 return '<button class="chipB" onclick="miRutaPantalla()">🗺 Mi ruta de hoy <b>'+h+'/'+R.L.length+'</b></button>'; }
var MIRUTA_MAPA=0;
function miRutaPantalla(){
 var R=miRutaDatos(); if(!R) return;
 var ov=document.getElementById('miRuta'); if(!ov){ ov=document.createElement('div'); ov.id='miRuta'; ov.style.cssText='position:fixed;inset:0;z-index:9000;background:#f2f4f6;overflow:auto;padding:10px'; document.body.appendChild(ov); }
 var h=R.L.filter(function(x){ return x.ok; }).length;
 var t='<div style="display:flex;align-items:center;gap:8px;margin-bottom:8px"><b style="font-size:17px;flex:1">🗺 Mi ruta de hoy · '+h+' de '+R.L.length+'</b><button class="chipB" onclick="var e=document.getElementById(\'miRuta\');if(e)e.remove();if(window.MIRUTA_M){try{MIRUTA_M.remove();}catch(x){}MIRUTA_M=null;}">✕ Cerrar</button></div>'
  +'<div style="font-size:13px;color:#555;margin-bottom:6px">En el orden más corto, saliendo de donde arrancan. Verde = ya lo marcaste visitado. La lista anda sin señal; el mapa necesita señal.</div>'
  +'<button class="chipB a" onclick="miRutaMapa()">🗺 Ver en el mapa</button><div id="miRutaMapa" style="height:'+(MIRUTA_MAPA?'320px':'0')+';border-radius:10px;margin:8px 0"></div>';
 R.L.forEach(function(x,i){
  t+='<div style="background:'+(x.ok?'#e7f5ec':'#fff')+';border-radius:10px;padding:9px;margin:6px 0;border-left:5px solid '+(x.ok?'#1c7a44':'#b4342a')+'">'
   +'<b>'+(i+1)+'. '+punEsc(x.c)+'</b> '+(x.ok?'<span style="color:#1c7a44">✓ visitado</span>':'')
   +(x.i?'<div style="font-size:13px;color:#555">'+punEsc(x.i)+'</div>':'')
   +'<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px">'+(x.g?'<a class="chipB" style="text-decoration:none" target="_blank" href="https://www.google.com/maps/dir/?api=1&destination='+x.g[0]+','+x.g[1]+'">🧭 Cómo llegar</a>':'<span style="font-size:12px;color:#888">sin GPS cargado</span>')
   +'<button class="chipB'+(x.ok?' v':'')+'" onclick="try{visita('+punEsc(JSON.stringify(x.n))+','+(x.ok?'false':'true')+');}catch(e){}miRutaPantalla()">'+(x.ok?'desmarcar':'✓ marcar visitado')+'</button></div></div>'; });
 ov.innerHTML=t; if(MIRUTA_MAPA) miRutaMapa();
}
var MIRUTA_M=null;
function miRutaMapa(){
 MIRUTA_MAPA=1; var el=document.getElementById('miRutaMapa'); if(el) el.style.height='320px';
 if(window.L && window.L.map) return miRutaMapaPintar();
 if(!navigator.onLine){ punAviso('Sin señal: el mapa no carga. La lista anda igual.'); return; }
 var cs=document.createElement('link'); cs.rel='stylesheet'; cs.href='https://unpkg.com/leaflet@1.9.4/dist/leaflet.css'; document.head.appendChild(cs);
 var sc=document.createElement('script'); sc.src='https://unpkg.com/leaflet@1.9.4/dist/leaflet.js'; sc.onload=miRutaMapaPintar; sc.onerror=function(){ punAviso('Sin señal: el mapa no carga. La lista anda igual.'); }; document.head.appendChild(sc);
}
function miRutaMapaPintar(){
 var R=miRutaDatos(), el=document.getElementById('miRutaMapa'); if(!R||!el||!window.L) return;
 if(MIRUTA_M){ try{ MIRUTA_M.remove(); }catch(e){} MIRUTA_M=null; }
 var LF=window.L, pts=[]; MIRUTA_M=LF.map(el); (function(){ var F=['https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}','https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'], fi=0, er=0, ok=0, tl=LF.tileLayer(F[0],{maxZoom:19,attribution:'Esri · © OpenStreetMap'}).addTo(MIRUTA_M); tl.on('tileerror',function(){ er++; if(er>8 && !ok && fi<F.length-1){ fi++; er=0; tl.setUrl(F[fi]); } }); tl.on('tileload',function(){ ok++; }); })();
 R.L.forEach(function(x,i){ if(!x.g) return; pts.push(x.g);
  LF.marker(x.g,{icon:LF.divIcon({className:'',html:'<div style="width:22px;height:22px;border-radius:50%;background:'+(x.ok?'#1c7a44':'#b4342a')+';color:#fff;font:700 11px Arial;display:flex;align-items:center;justify-content:center;border:2px solid #fff">'+(i+1)+'</div>',iconSize:[22,22],iconAnchor:[11,11]})}).addTo(MIRUTA_M).bindPopup(punEsc(x.c)); });
 if(pts.length){ LF.polyline(pts,{color:'#5b6b7a',weight:2}).addTo(MIRUTA_M); MIRUTA_M.fitBounds(LF.latLngBounds(pts).pad(0.1)); }
}

/* ===== FOTOS DE GONDOLA EN EL TELEFONO (v229) =====
   El visor (grande, deslizar, bajar, compartir), la pantalla «Mis repositores»
   del que controla (r.sup) y las fotos de los clientes del vendedor (v.gon).
   Un solo codigo para las dos apps. Las fotos bajan recien al tocarlas. */
var FVL=null, FVI=0, SUPPANT=0, SUPTAB='res', SUPDET='', SUPQ='', GONPANT=0, GONF='';
(function(){ try{ var s=document.createElement('style'); s.textContent=
 '.fvVis{position:fixed;inset:0;z-index:9999;background:#0b1320;color:#fff;display:flex;flex-direction:column;font-family:-apple-system,Segoe UI,Roboto,Arial,sans-serif}'
+'.fvH{display:flex;justify-content:space-between;align-items:flex-start;gap:10px;padding:calc(12px + env(safe-area-inset-top)) 14px 12px}.fvH b{font-size:16px}.fvH small{display:block;color:#b8c4d0;font-size:13px;margin-top:2px}'
+'.fvX{flex:0 0 auto;background:rgba(255,255,255,.2);border:0;color:#fff;font-size:22px;line-height:1;padding:9px 14px;border-radius:999px}'
+'.fvW{flex:1;overflow:auto;display:flex;align-items:center;justify-content:center;margin:0 6px;touch-action:pan-x pan-y pinch-zoom}'
+'.fvW img{max-width:100%;max-height:100%;object-fit:contain}.fvW img.z{max-width:none;max-height:none;width:220%}'
+'.fvNo{color:#cfd8e2;text-align:center;padding:30px;font-size:15px;line-height:1.5}'
+'.fvP{text-align:center;color:#9fb1c7;font-size:13px;padding:6px 0 0}'
+'.fvB{display:flex;gap:8px;padding:10px 12px calc(14px + env(safe-area-inset-bottom));flex-wrap:wrap}.fvB button{flex:1;min-width:120px;background:#fff;color:#0e5a9b;border:0;border-radius:10px;padding:13px 6px;font-weight:800;font-size:15px}'
+'.fvB button.s{background:#1f2d3d;color:#fff}.fvB button.c{flex-basis:100%;background:#b3261e;color:#fff}'
+'.spCaja{background:#fff;border:1px solid #d3dae2;border-radius:12px;padding:11px 12px;margin:10px 0}.spCaja h2{font-size:18px;margin:0 0 6px;color:#0e5a9b}'
+'.spTabs{display:flex;gap:6px;margin:8px 0}.spTabs button{flex:1;padding:10px 4px;border-radius:9px;border:1px solid #d3dae2;background:#fff;font-weight:800;font-size:14px}.spTabs button.a{background:#0e5a9b;color:#fff;border-color:#0e5a9b}'
+'.spNom{display:flex;justify-content:space-between;align-items:center;font-size:17px;font-weight:800}.spNom button{background:none;border:0;color:#0e5a9b;font-weight:700;font-size:14px}'
+'.spG{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:7px}.spK{background:#f4f6f8;border-radius:8px;padding:7px 8px;font-size:12.5px;color:#3d5163}.spK b{display:block;font-size:15.5px;color:#0d1f3a}'
+'.spR{color:#c0392b!important}.spV{color:#1d8a5b!important}.spAv{font-size:13px;color:#a5281b;margin-top:6px;font-weight:700}'
+'.spRow{font-size:13.5px;padding:6px 0;border-top:1px solid #eef1f4;line-height:1.4}.spRow:first-of-type{border-top:0}.spRow small{color:#65726b}'
+'.spSec{font-size:13px;font-weight:800;color:#0e5a9b;margin:12px 2px 2px;text-transform:uppercase}'
+'.spF{display:grid;grid-template-columns:1fr 1fr;gap:8px}.spFi{border:1px solid #d3dae2;border-radius:9px;overflow:hidden;background:#fff;text-align:left;padding:0;font:inherit}'
+'.spPh{height:92px;background:#eef1f4;color:#65726b;display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:700;border-bottom:1px dashed #c4ccd6}'
+'.spFp{padding:6px 8px;font-size:12px;line-height:1.35}.spFp b{font-size:12.5px}'
+'.spT{display:inline-block;border-radius:5px;padding:1px 6px;font-size:11px;font-weight:800;margin-top:3px}.spT.ok{background:#e5f4e4;color:#1d6b3f}.spT.pe{background:#fff3cd;color:#6b5200}.spT.no{background:#fdeeec;color:#a5281b}.spT.pu{background:#e4f1e9;color:#1d6b3f}'
+'.spChips{display:flex;gap:6px;overflow-x:auto;padding:2px 0 6px;scrollbar-width:none}.spChips button{flex:none;border:1.5px solid #c4ccd6;border-radius:999px;padding:6px 11px;font-size:13px;font-weight:700;background:#fff}.spChips button.a{border-color:#0e5a9b;color:#0e5a9b;background:#eef5fc}'
+'.gonB{border:1.5px solid #0e5a9b;border-radius:10px;padding:8px 9px;margin:8px 0;background:#f5f9fd}.gonT{font-size:13.5px;font-weight:800;color:#0e5a9b;display:flex;justify-content:space-between;gap:6px}.gonT span{font-weight:600;color:#65726b;font-size:12px}'
+'.gonTh{display:flex;gap:6px;margin-top:7px}.gonTh button{flex:1;height:78px;border-radius:7px;border:0;padding:0;position:relative;overflow:hidden;background:#d6dde5}'
+'.gonTh img{width:100%;height:100%;object-fit:cover;display:block}.gonTh i{position:absolute;left:0;right:0;bottom:0;background:rgba(13,31,58,.75);color:#fff;font-style:normal;font-size:11px;font-weight:700;padding:2px 5px;text-align:left}'
+'.gonFal{background:#fff6d8;border-radius:8px;padding:6px 8px;font-size:12.5px;color:#5a4708;margin-top:7px}'
+'.gonIt{display:flex;gap:9px;padding:8px 0;border-top:1px solid #eef1f4;width:100%;background:none;border-left:0;border-right:0;border-bottom:0;text-align:left;font:inherit}'
+'.gonIt img,.gonIt .ph{width:78px;height:62px;border-radius:7px;flex:none;object-fit:cover;background:#d6dde5}'
+'.fvVis *,.spCaja,.spCaja *,.gonB,.gonB *{font-family:-apple-system,Segoe UI,Roboto,Arial,sans-serif}';
 document.head.appendChild(s); }catch(e){} })();
function fvEsc(t){ return String(t==null?'':t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
function fvFc(f){ f=String(f||''); return f.length>=10 ? f.slice(8,10)+'/'+f.slice(5,7) : f; }
function fvDia(f){ try{ var d=new Date(String(f)+'T12:00:00'); return ['domingo','lunes','martes','miércoles','jueves','viernes','sábado'][d.getDay()]+' '+fvFc(f); }catch(e){ return fvFc(f); } }
function fvSlug(t){ return String(t||'').normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^A-Za-z0-9]+/g,'_').replace(/^_+|_+$/g,'').slice(0,28)||'foto'; }
function fvAviso(t){ try{ if(typeof avisar==='function'){ avisar(t); return; } }catch(e){} try{ alert(t); }catch(e){} }
/* L: [{u, t, s, nom, g}] */
function fvAbrir(L,i){ FVL=L||[]; FVI=i||0; if(!FVL.length) return; fvPintar(); }
function fvPintar(){
 var d=document.getElementById('fvVis'); if(!d){ d=document.createElement('div'); d.id='fvVis'; d.className='fvVis'; document.body.appendChild(d); }
 var x=FVL[FVI]||{}, n=FVL.length, g=FVL.filter(function(y){ return x.g && y.g===x.g; }).length;
 d.innerHTML='<div class="fvH"><span><b>'+fvEsc(x.t)+'</b><small>'+fvEsc(x.s)+'</small></span><button class="fvX" onclick="fvCerrar()">✕</button></div>'
  +'<div class="fvW" id="fvW">'+(x.u?'<img src="'+fvEsc(x.u)+'" onclick="this.classList.toggle(\'z\')" alt="trayendo la foto…">':'<div class="fvNo">📷 Esta foto se ve en la oficina:<br>no vino el enlace con el archivo de la noche.</div>')+'</div>'
  +(n>1?'<div class="fvP">'+(FVI+1)+' de '+n+' · deslizá para la siguiente</div>':'')
  +'<div class="fvB">'+(x.u?'<button onclick="fvBajar(0)">⬇ Bajar</button><button onclick="fvCompartir()">📤 Compartir</button>':'')
  +(x.u&&g>1?'<button class="s" onclick="fvBajar(1)">⬇ Bajar las '+g+'</button>':'')
  +(n>1?'<button class="s" onclick="fvSig(-1)">‹ Anterior</button><button class="s" onclick="fvSig(1)">Siguiente ›</button>':'')+'<button class="c" onclick="fvCerrar()">✕ Cerrar y volver</button></div>';
 var w=document.getElementById('fvW'), x0=null;
 if(w){ w.addEventListener('touchstart',function(e){ if(e.touches.length===1) x0=e.touches[0].clientX; else x0=null; },{passive:true});
  w.addEventListener('touchend',function(e){ if(x0===null) return; var im=w.querySelector('img'); if(im&&im.classList.contains('z')) return; var dx=(e.changedTouches[0].clientX-x0); if(Math.abs(dx)>60) fvSig(dx<0?1:-1); x0=null; },{passive:true}); }
}
function fvSig(k){ if(!FVL||!FVL.length) return; FVI=(FVI+k+FVL.length)%FVL.length; fvPintar(); }
function fvCerrar(){ var d=document.getElementById('fvVis'); if(d) d.parentNode.removeChild(d); }
async function fvBlob(x){ var r=await fetch(x.u); if(!r.ok) throw new Error('no bajó ('+r.status+')'); return await r.blob(); }
async function fvBajar(todas){
 var x=FVL[FVI]; var L=todas?FVL.filter(function(y){ return y.g&&y.g===x.g&&y.u; }):[x], ok=0;
 for(var i=0;i<L.length;i++){ try{ var b=await fvBlob(L[i]); var a=document.createElement('a'); a.href=URL.createObjectURL(b); a.download=(L[i].nom||'foto')+'.jpg';
   document.body.appendChild(a); a.click(); (function(a){ setTimeout(function(){ try{ URL.revokeObjectURL(a.href); a.parentNode.removeChild(a); }catch(e){} },5000); })(a); ok++; }
  catch(e){ fvAviso('No se pudo bajar: '+((e&&e.message)||e)+'. Fijate la señal.'); break; } }
 if(ok) fvAviso('⬇ '+(ok===1?'Bajada':'Bajadas '+ok)+': está'+(ok===1?'':'n')+' en Descargas (y en la Galería).');
}
async function fvCompartir(){
 var x=FVL[FVI]; if(!x||!x.u) return;
 try{ var b=await fvBlob(x), f=null; try{ f=new File([b],(x.nom||'foto')+'.jpg',{type:'image/jpeg'}); }catch(e){}
  if(f&&navigator.canShare&&navigator.canShare({files:[f]})) await navigator.share({files:[f],title:x.t,text:x.t+' · '+x.s});
  else if(navigator.share) await navigator.share({title:x.t,text:x.t+' · '+x.s,url:x.u});
  else fvAviso('Este teléfono no deja compartir desde acá: usá «Bajar».'); }
 catch(e){ if(e&&e.name==='AbortError') return; fvAviso('No se pudo compartir: '+((e&&e.message)||e)); }
}
/* ---------- «👀 Mis repositores» (solo el que controla) ---------- */
function supPantalla(x){ SUPPANT=x?1:0; if(!x){ SUPDET=''; } pintar(); window.scrollTo(0,0); }
function supTab(t){ SUPTAB=t; SUPDET=''; pintar(); window.scrollTo(0,0); }
function supVer(id){ SUPDET=id; pintar(); window.scrollTo(0,0); }
function supQ(q){ SUPQ=q; pintar(); }
function supEstado(e,mo){ return e==='ok'?'repuesto':(e==='no'?(mo||'no atendió'):(e==='cb'?'la cambió por otra':'sin marcar')); }
function supCombo(c){ return c.est==='ok'?'<span class="spT ok">✅ aprobado</span>':(c.est==='no'?'<span class="spT no">❌ no valió'+(c.mot?': '+fvEsc(c.mot):'')+'</span>':(!c.nf?'<span class="spT no">📷 sin foto</span>':'<span class="spT pe">⏳ sin aprobar</span>')); }
function supFotosDe(S){ var L=[]; S.rs.forEach(function(x){ (x.fotos||[]).forEach(function(f,i){ L.push({x:x,f:f,i:i}); }); }); return L; }
var SUPFV=[];
function supAbrirFoto(k){
 var z=SUPFV[k]; if(!z) return; var f=z.f, x=z.x, L=[], i0=0;
 if(f.pu){ ['De frente','Lado izquierdo','Lado derecho'].forEach(function(lado,j){ L.push({u:(f.us||[])[j]||'',t:f.c,s:'Puntera · '+lado+' · '+fvFc(f.f)+' · '+x.nom,nom:fvSlug(f.c)+'_Puntera_'+(j+1)+'_'+fvSlug(x.nom)+'_'+fvFc(f.f).replace('/','-'),g:'p'+k}); }); }
 else { SUPFV.forEach(function(w,j){ if(w.pu||w.f.pu) return; if(j===k) i0=L.length; L.push({u:w.f.u,t:w.f.c,s:w.f.fab+' · '+fvFc(w.f.f)+' · '+w.x.nom+(w.f.n?' · '+w.f.n+' fotos':''),nom:fvSlug(w.f.c)+'_'+fvSlug(w.f.fab)+'_'+fvSlug(w.x.nom)+'_'+fvFc(w.f.f).replace('/','-')}); }); }
 fvAbrir(L,i0);
}

/* ===== 4.35: Jorge ve también las fotos de los vendedores y marca 🛠 correcciones (CR_TEL) ===== */
var SUPVQ='';
function supCrRepo(k){ var z=SUPFV[k]; if(!z || typeof crMarcar!=='function') return; var f=z.f;
 crMarcar({k:f.k||'', t:'r', a:z.x.id, an:z.x.nom, cli:String(f.cl||''), cn:f.c, fab:f.fab, f:f.f, r:''}); }
function supVenAbrir(i){ var S=(crYo()||{}).sup, x=S&&S.vf&&S.vf[i]; if(!x) return; if(x[9]){ window.open(x[8],'_blank'); return; }
 var V=S.vf.filter(function(y){ return !y[9] && (!SUPVQ || y[1]===SUPVQ); }), i0=0, L=V.map(function(y,j){ if(y===x) i0=j; return {u:y[8], t:y[4], s:supVfTipo(y[5])+(y[6]?' · '+y[6]:'')+' · '+fvFc(y[7])+' · '+y[2], nom:fvSlug(y[4])+'_'+fvSlug(y[2])+'_'+fvFc(y[7]).replace('/','-')}; }); fvAbrir(L,i0); }
function supVfTipo(t){ return {g:'Góndola', e:'Exhibidor', fr:'Frente', pr:'Promo', rd:'Redes del cliente', vd:'Video'}[t]||t; }
function supVfFab(f){ return {'FRATELLI BRANCA':'Branca','CELUSAL':'Celusal','5 HISPANOS':'5 Hispanos','GUMA':'Guma','OTRA':'Otra'}[f]||f||''; }
function supCrVen(i){ var S=(crYo()||{}).sup, x=S&&S.vf&&S.vf[i]; if(!x || typeof crMarcar!=='function') return;
 crMarcar({k:'v|'+x[0], t:'v', a:x[1], an:x[2], cli:x[3], cn:x[4], fab:supVfFab(x[6])||supVfTipo(x[5]), f:x[7], r:x[0]}); }
function supVenHtml(S){ var V=S.vf||[], vs={}, h='';
 V.forEach(function(x){ vs[x[1]]=x[2]; });
 h+='<div class="spChips">'+[['','Todos']].concat(Object.keys(vs).sort().map(function(k){ return [k, vs[k]]; })).map(function(t){ return '<button class="'+(SUPVQ===t[0]?'a':'')+'" onclick="SUPVQ=\''+fvEsc(t[0])+'\';pintar()">'+fvEsc(t[1])+'</button>'; }).join('')+'</div>';
 var F=V.map(function(x,i){ return [x,i]; }).filter(function(z){ return !SUPVQ || z[0][1]===SUPVQ; });
 if(!F.length) return h+'<div class="spCaja"><div class="punNota">No hay fotos de vendedores en los últimos 7 días.</div></div>';
 var dia='';
 F.forEach(function(z){ var x=z[0], i=z[1];
  if(x[7]!==dia){ if(dia) h+='</div></div>'; dia=x[7]; h+='<div class="spSec">'+fvEsc(fvDia(dia))+'</div><div class="spCaja"><div class="spF">'; }
  h+='<button class="spFi" onclick="supVenAbrir('+i+')">'+(x[9]?'<div class="spPh">▶ Video</div>':'<div class="spPh" style="padding:0"><img src="'+fvEsc(x[8])+'" loading="lazy" style="width:100%;height:92px;object-fit:cover" onerror="this.outerHTML=\'📷 '+fvEsc(supVfTipo(x[5]))+'\'"></div>')
   +'<div class="spFp"><b>'+fvEsc(x[4])+'</b><br>'+fvEsc(x[2])+' · '+fvEsc(supVfTipo(x[5]))+(x[6]?' · '+fvEsc(supVfFab(x[6])):'')+(x[10]==='no'?'<br><span class="spT no">rechazada</span>':'')
   +'<br><span class="spT pe" onclick="event.stopPropagation();supCrVen('+i+')">🛠 Marcar corrección</span></div></button>'; });
 return h+'</div></div>'; }
function supCorHtml(S){ var M=(S.crm||[]).slice(), L=(typeof crLog==='function')?crLog():{}, ya={}, h='';
 M.forEach(function(c){ ya[c[0]]=1; });
 Object.keys(L.n||{}).forEach(function(k){ if(!ya[k]){ var o=L.n[k]; M.unshift([o.id, o.f, o.cli, o.cn, o.txt, o.an, o.fc, (L.env&&L.env[k])?'ab':'pend', '', o.fab, '', o.t]); } });
 if(!M.length) return '<div class="spCaja"><div class="punNota">Todavía no marcaste ninguna. En «Fotos» o «Vendedores», tocá <b>🛠 Marcar corrección</b> en la foto.</div></div>';
 var ab=M.filter(function(c){ return c[7]==='ab'||c[7]==='pend'; }).length;
 h+='<div class="spCaja"><div class="punNota" style="margin:0">'+ab+' abiertas · '+(M.length-ab)+' solucionadas o cerradas. Le llegan a cada uno en su app y a la oficina.</div></div>';
 M.forEach(function(c){ var est=c[7]==='ok'?'<span class="spT ok">✔ solucionada'+(c[10]?': '+fvEsc(c[10]):'')+'</span>':(c[7]==='cer'?'<span class="spT ok">cerrada por la oficina</span>':(c[7]==='pend'?'<span class="spT pe">⏳ sin mandar</span>':'<span class="spT no">abierta</span>'));
  h+='<div class="spCaja"><div class="spRow" style="border:0"><b>'+fvEsc(c[3]||c[2])+'</b> <small>· '+fvEsc(c[11]==='v'?'vendedor ':'repositor ')+fvEsc(c[5])+' · '+fvEsc(c[9]||'')+' · '+fvFc(c[1])+'</small><br>🛠 '+fvEsc(c[4])+'<br><small>marcada el '+fvFc(c[6])+'</small> '+est
   +(c[8]?' <a href="'+fvEsc(c[8])+'" target="_blank">ver la foto</a>':'')+'</div></div>'; });
 return h; }

function supHoja(r){
 var S=r.sup, h='<button class="punVolver" onclick="supPantalla(0)">← Volver a la ruta</button>';
 h+='<div class="spCaja" style="margin-top:4px"><h2>👀 Mis repositores</h2><div class="punNota" style="margin:0">Lo que mandaron hasta el archivo del '+fvFc(S.hoy)+'. Vos aprobás los combos (✅ Combos) o la oficina: vale lo primero.</div>'
  +'<div class="spTabs">'+[['res','Resumen'],['apr','✅ Combos'+(supAprPend(S).length?' ('+supAprPend(S).length+')':'')],['fot','Fotos ('+supFotosDe(S).length+')'],['ven','Vendedores ('+(S.vf||[]).length+')'],['cor','🛠 Correcciones'],['fal','Faltantes']].map(function(t){ return '<button class="'+(SUPTAB===t[0]?'a':'')+'" onclick="supTab(\''+t[0]+'\')">'+t[1]+'</button>'; }).join('')+'</div></div>';
 if(SUPDET){ var x=null; S.rs.forEach(function(y){ if(y.id===SUPDET) x=y; }); if(x) return h+supDetalle(x); SUPDET=''; }
 if(SUPTAB==='apr') return h+supAprHtml(S);
 if(SUPTAB==='fot') return h+supFotosHtml(S);
 if(SUPTAB==='ven') return h+supVenHtml(S);
 if(SUPTAB==='cor') return h+supCorHtml(S);
 if(SUPTAB==='fal') return h+supFaltHtml(S);
 S.rs.forEach(function(x){
  var ay=x.dias[0], sinF=x.comb.filter(function(c){ return !c.nf; }).length, avs=[];
  if(x.noParte.length) avs.push('⚠ No mandó el parte: '+x.noParte.map(fvDia).join(', '));
  if((x.fsl||[]).length){ var _nf=0; x.fsl.forEach(function(z){ _nf+=z.sac-z.lle; }); avs.push('📷 '+_nf+' foto(s) no llegaron a la oficina'); }
  if(x.tel&&(x.tel.err||(x.tel.bad||[]).length||x.tel.rot)) avs.push('📱 Su teléfono avisa un problema con las fotos (tocá para ver)');
  if(ay&&ay.corto>=0) avs.push('⚠ El '+fvDia(ay.f)+' marcó '+ay.n+' paradas en '+ay.corto+' minutos.');
  if(x.rep.length) avs.push('⚠ '+x.rep.length+(x.rep.length===1?' cliente':' clientes')+' cerrado o no atendió varias veces seguidas.');
  var fl=0; (x.dias||[]).forEach(function(d){ d.par.forEach(function(p){ fl+=p.f.length; }); });
  h+='<div class="spCaja"><div class="spNom">'+fvEsc(x.nom)+' <button onclick="supVer(\''+fvEsc(x.id)+'\')">ver detalle ›</button></div><div class="spG">'
   +'<div class="spK">Visitas de la semana<b'+(x.sem&&x.sem.h>=x.sem.p?' class="spV"':'')+'>'+(x.sem?x.sem.h+' de '+x.sem.p:'—')+'</b></div>'
   +'<div class="spK">Sin hacer todavía<b'+(x.sem&&x.sem.falta.length?' class="spR"':' class="spV"')+'>'+(x.sem?x.sem.falta.length:0)+'</b></div>'
   +'<div class="spK">'+(ay?'El '+fvDia(ay.f)+', 1ª y última':'Último día')+'<b'+(ay&&ay.corto>=0?' class="spR"':'')+'>'+(ay?(ay.hi||'--')+' – '+(ay.hf||'--'):'sin parte')+'</b></div>'
   +'<div class="spK">Combos del mes<b'+(sinF?' class="spR"':'')+'>'+x.comb.length+(sinF?' · '+sinF+' sin foto':'')+'</b></div>'
   +'<div class="spK">Faltantes de la semana<b>'+fl+'</b></div>'
   +'<div class="spK">Frentes del mes<b'+(x.sinRel.length||x.perd.length?' class="spR"':' class="spV"')+'>'+(x.sinRel.length?x.sinRel.length+(x.sinRel.length===1?' boca sin relevar':' bocas sin relevar'):(x.perd.length?x.perd.length+' mínimos perdidos':'al día ✓'))+'</b></div>'
   +'</div>'+(avs.length?'<div class="spAv">'+avs.map(fvEsc).join('<br>')+'</div>':'')
   +(x.ant&&x.sem?'<div class="punNota" style="margin:6px 0 0">La semana anterior: '+x.ant.h+' de '+x.ant.p+(x.sem.h>x.ant.h?' · va mejor ↑':(x.sem.h<x.ant.h&&x.sem.p<=x.ant.p?' · va peor ↓':''))+'</div>':'')
   +'</div>';
 });
 h+='<div class="spCaja"><div class="spRow"><b>Puntos del mes</b><br>'+S.rs.map(function(x){ return fvEsc(x.nom)+' '+x.pts; }).join(' · ')+'</div></div>';
 return h;
}
function supDetalle(x){
 var h='<div class="spCaja"><div class="spNom">'+fvEsc(x.nom)+' <button onclick="supVer(\'\')">‹ todos</button></div>';
 if(x.noParte.length) h+='<div class="spAv">⚠ No mandó el parte: '+x.noParte.map(fvDia).join(', ')+'</div>';
 if((x.fsl||[]).length){ h+='<div class="spSec">📷 Fotos que no llegaron a la oficina</div>'; x.fsl.forEach(function(z){ h+='<div class="spRow">'+fvDia(z.f)+' · '+fvEsc(z.c)+' <small>· sacó '+z.sac+', llegaron '+z.lle+'</small></div>'; }); h+='<div class="punNota">Se mandan solas: que abra la app con señal y la deje abierta unos minutos. Si sigue igual, mirá abajo lo que dice su teléfono.</div>'; }
 if(x.tel){ var _t=x.tel, _p=[]; if(_t.cola) _p.push(_t.cola+' lámina(s) esperando subir'+(_t.desde?' desde el '+fvDia(_t.desde):'')); if(_t.err) _p.push('error: '+fvEsc(_t.err)); if(_t.rot) _p.push(_t.rot+' foto(s) que el teléfono no pudo abrir: hay que sacarlas de nuevo');
   h+='<div class="spSec">📱 Lo que dice su teléfono</div>'+(_p.length?'<div class="spRow">'+_p.join(' · ')+'</div>':'');
   (_t.bad||[]).forEach(function(b){ h+='<div class="spRow">'+(b.est==='vencida'?'❌ ':'⏸ ')+fvDia(b.d)+' · '+fvEsc(b.c||'')+(b.fab?' · '+fvEsc(b.fab):'')+' <small>· '+b.n+' intentos'+(b.e?' · '+fvEsc(b.e):'')+(b.est==='vencida'?' · ya no se reintenta':' · se reintenta una vez por día')+'</small></div>'; }); }
 if(x.sem&&x.sem.falta.length){ h+='<div class="spSec">Le faltan esta semana ('+x.sem.falta.length+')</div>'; x.sem.falta.forEach(function(z){ h+='<div class="spRow">'+fvEsc(z[0])+' <small>· '+fvEsc(z[1])+'</small></div>'; }); }
 if(x.rep.length){ h+='<div class="spSec">Cerrado / no atendió seguido</div>'; x.rep.forEach(function(z){ h+='<div class="spRow">'+fvEsc(z.nom)+' <small>· '+z.n+' veces · '+fvEsc(z.mo)+'</small></div>'; }); }
 if(x.perd.length){ h+='<div class="spSec">Mínimos de Branca perdidos</div>'; x.perd.forEach(function(z){ h+='<div class="spRow">'+fvEsc(z.boca)+' <small>· '+fvEsc(z.cat)+'</small></div>'; }); }
 if(x.sinRel.length){ h+='<div class="spSec">Bocas sin relevar este mes</div>'; x.sinRel.forEach(function(z){ h+='<div class="spRow">'+fvEsc(z)+'</div>'; }); }
 if(x.comb.length){ h+='<div class="spSec">Combos del mes</div>'; x.comb.forEach(function(c){ h+='<div class="spRow">'+fvEsc(c.nom)+' <small>· '+fvFc(c.f)+'</small><br>'+supCombo(c)+'</div>'; }); }
 h+='</div>';
 x.dias.forEach(function(d){
  h+='<div class="spCaja"><div class="spNom" style="font-size:15px">'+fvEsc(fvDia(d.f))+' <span class="punNota" style="margin:0">'+d.n+' paradas · '+(d.hi||'--')+'–'+(d.hf||'--')+'</span></div>'
   +(d.corto>=0?'<div class="spAv">⚠ Marcó '+d.n+' paradas en '+d.corto+' minutos.</div>':'');
  d.par.forEach(function(p){
   h+='<div class="spRow"><b>'+fvEsc(p.hi||'--:--')+(p.hf?'–'+fvEsc(p.hf):'')+'</b> '+fvEsc(p.nom)+' <small>· '+fvEsc(supEstado(p.e,p.mo))+'</small>'
    +(p.gp?' <a href="https://www.google.com/maps?q='+p.gp.la+','+p.gp.lo+'" target="_blank"><small>📍 '+fvEsc(p.gp.h||'')+' ±'+p.gp.a+' m</small></a>':'')
    +(p.hz.length?'<br><small>'+fvEsc(p.hz.join(' · '))+'</small>':'')
    +(p.f.length?'<br><small>🛒 '+fvEsc(p.f.join(', '))+'</small>':'')
    +(p.nt?'<br><small>📝 '+fvEsc(p.nt)+'</small>':'')+(p.px?'<br><small>⏭ próxima: '+fvEsc(p.px)+'</small>':'')+'</div>';
  });
  h+='</div>';
 });
 if(!x.dias.length) h+='<div class="spCaja"><div class="punNota">No hay partes de los últimos 7 días.</div></div>';
 return h;
}
function supFotosHtml(S){
 var L=supFotosDe(S); SUPFV=[];
 var h='<div class="spChips">'+[['','Todos']].concat(S.rs.map(function(x){ return [x.id,x.nom]; })).concat([['cb','Solo combos']]).map(function(t){ return '<button class="'+(SUPQ===t[0]?'a':'')+'" onclick="supQ(\''+fvEsc(t[0])+'\')">'+fvEsc(t[1])+'</button>'; }).join('')+'</div>';
 var V=L.filter(function(z){ if(!SUPQ) return true; if(SUPQ==='cb') return !!z.f.cb; return z.x.id===SUPQ; });
 if(!V.length) return h+'<div class="spCaja"><div class="punNota">No hay fotos con ese filtro en los últimos 7 días.</div></div>';
 V.sort(function(a,b){ return String(b.f.f).localeCompare(String(a.f.f)); });
 var dia='';
 V.forEach(function(z){
  if(z.f.f!==dia){ if(dia) h+='</div></div>'; dia=z.f.f; h+='<div class="spSec">'+fvEsc(fvDia(dia))+'</div><div class="spCaja"><div class="spF">'; }
  var k=SUPFV.length; SUPFV.push(z);
  var tg=z.f.pu?'<span class="spT pu">🟩 puntera · 3 fotos</span>':(z.f.cb==='ok'?'<span class="spT ok">combo · aprobado</span>':(z.f.cb==='no'?'<span class="spT no">combo · no valió</span>':(z.f.cb?'<span class="spT pe">combo · sin aprobar</span>':'')));
  h+='<button class="spFi" onclick="supAbrirFoto('+k+')"><div class="spPh">📷 '+fvEsc(z.f.fab)+(z.f.n?' · '+z.f.n:'')+'</div><div class="spFp"><b>'+fvEsc(z.f.c)+'</b><br>'+fvEsc(z.x.nom)+'<br>'+tg+(z.f.k?'<br><span class="spT pe" onclick="event.stopPropagation();supCrRepo('+k+')">🛠 Marcar corrección</span>':'')+'</div></button>';
 });
 h+='</div></div>';
 var sinF=[]; S.rs.forEach(function(x){ x.comb.forEach(function(c){ if(!c.nf&&c.est!=='ok') sinF.push(x.nom+' · '+c.nom+' · '+fvFc(c.f)); }); });
 if(sinF.length) h+='<div class="spCaja"><div class="spAv" style="margin:0">⚠ Combos sin foto ('+sinF.length+')</div>'+sinF.map(function(t){ return '<div class="spRow">'+fvEsc(t)+'</div>'; }).join('')+'</div>';
 return h;
}
function supFaltHtml(S){
 var h='';
 S.rs.forEach(function(x){
  var L=[]; (x.dias||[]).forEach(function(d){ d.par.forEach(function(p){ if(p.f.length) L.push({f:d.f,nom:p.nom,a:p.f}); }); });
  h+='<div class="spCaja"><div class="spNom" style="font-size:16px">'+fvEsc(x.nom)+'</div>';
  if(!L.length&&!x.fv.length) h+='<div class="punNota">Sin faltantes en los últimos 7 días.</div>';
  L.forEach(function(z){ h+='<div class="spRow">'+fvEsc(z.nom)+' <small>· '+fvFc(z.f)+'</small><br><small>🛒 '+fvEsc(z.a.join(', '))+'</small></div>'; });
  if(x.fv.length){ h+='<div class="spSec">Abiertos hace más de 7 días</div>'; x.fv.forEach(function(z){ h+='<div class="spRow">'+fvEsc(z.nom)+' <small>· '+fvEsc(z.a)+' · '+z.d+' días</small></div>'; }); }
  h+='</div>';
 });
 return h;
}
/* ---------- las fotos de los clientes del vendedor (v.gon) ---------- */
function gonDe(n){ try{ var v=elVend(quien); if(!v||!v.gon||!v.gon.c) return null; return v.gon.c[String(parseInt(String(n),10))]||null; }catch(e){ return null; } }
function gonFotos(n,g){ var c=null; try{ c=g||gonDe(n); }catch(e){} if(!c) return []; var nom=c.nm||'';
 return c.l.map(function(x){ return {u:x[2],t:nom||('Cliente '+n),s:x[0]+' · '+fvFc(c.f)+' · '+c.r+(x[1]?' · '+x[1]+' fotos':''),nom:fvSlug(nom||n)+'_'+fvSlug(x[0])+'_'+fvFc(c.f).replace('/','-')}; }); }
function gonAbrir(n,i){ fvAbrir(gonFotos(n),i||0); }
function gonHtml(c){
 var g=gonDe(c&&c.n); if(!g) return '';
 return '<div class="gonB"><div class="gonT">📷 Góndola · '+fvEsc(fvDia(g.f))+' · '+fvEsc(g.r)+' <span>tocá para ver</span></div><div class="gonTh">'
  +g.l.map(function(x,i){ return '<button onclick="event.stopPropagation();gonAbrir(\''+fvEsc(c.n)+'\','+i+')">'+(x[2]?'<img loading="lazy" src="'+fvEsc(x[2])+'" alt="">':'')+'<i>'+fvEsc(x[0])+(x[1]?' · '+x[1]:'')+'</i></button>'; }).join('')+'</div>'
  +(g.fl&&g.fl.length?'<div class="gonFal">🛒 '+fvEsc(g.r)+' vio faltando: <b>'+fvEsc(g.fl.join(', '))+'</b></div>':'')+'</div>';
}
function gonSemana(v){ var L=[]; if(!v||!v.gon||!v.gon.c) return L; var lim=''; try{ var d=new Date(String(v.gon.hoy)+'T12:00:00'); d.setDate(d.getDate()-7); lim=d.toISOString().slice(0,10); }catch(e){}
 Object.keys(v.gon.c).forEach(function(n){ var g=v.gon.c[n]; if(g.f>=lim) L.push({n:n,g:g}); });
 L.sort(function(a,b){ return String(b.g.f).localeCompare(String(a.g.f)); }); return L; }
function gonChip(v){ var n=gonSemana(v).length; return n?'<button class="chipB" onclick="gonPantalla(1)">📷 Fotos de tus clientes <b>'+n+'</b></button>':''; }
function gonPantalla(x){ GONPANT=x?1:0; pintar(); window.scrollTo(0,0); }
function gonFiltro(f){ GONF=f; pintar(); }
function gonNom(n){ var g=gonDe(n); return (g&&g.nm)||('Cliente '+n); }
function gonHoja(v){
 var L=gonSemana(v), fabs={};
 L.forEach(function(z){ z.g.l.forEach(function(x){ fabs[x[0]]=1; }); });
 var nf=L.filter(function(z){ return z.g.fl&&z.g.fl.length; }).length;
 var h='<button class="punVolver" onclick="gonPantalla(0)">← Volver a la ruta</button><div class="spCaja" style="margin-top:4px"><h2>📷 Fotos de tus clientes</h2><div class="punNota" style="margin:0">Lo que sacaron los repositores · últimos 7 días. Tocá un cliente para ver sus fotos.</div>'
  +'<div class="spChips" style="margin-top:8px">'+[['','Todas ('+L.length+')'],['fal','Con faltantes ('+nf+')']].concat(Object.keys(fabs).map(function(k){ return [k,k]; })).map(function(t){ return '<button class="'+(GONF===t[0]?'a':'')+'" onclick="gonFiltro(\''+fvEsc(t[0])+'\')">'+fvEsc(t[1])+'</button>'; }).join('')+'</div></div>';
 var V=L.filter(function(z){ if(!GONF) return true; if(GONF==='fal') return z.g.fl&&z.g.fl.length; return z.g.l.some(function(x){ return x[0]===GONF; }); });
 if(!V.length) return h+'<div class="spCaja"><div class="punNota">No hay fotos con ese filtro.</div></div>';
 var dia='';
 V.forEach(function(z){
  if(z.g.f!==dia){ if(dia) h+='</div>'; dia=z.g.f; h+='<div class="spSec">'+fvEsc(fvDia(dia))+'</div><div class="spCaja">'; }
  var u=(z.g.l[0]||[])[2];
  h+='<button class="gonIt" onclick="gonAbrir(\''+fvEsc(z.n)+'\',0)">'+(u?'<img loading="lazy" src="'+fvEsc(u)+'" alt="">':'<span class="ph"></span>')
   +'<span style="font-size:13px;line-height:1.35"><b style="font-size:14px">'+fvEsc(gonNom(z.n))+'</b><br>'+fvEsc(z.g.l.map(function(x){ return x[0]; }).join(', '))+' · '+fvEsc(z.g.r)
   +(z.g.fl&&z.g.fl.length?'<br><span class="spT pe">🛒 '+z.g.fl.length+(z.g.fl.length===1?' faltante':' faltantes')+'</span>':'')+'</span></button>';
 });
 return h+'</div>';
}

/* ===== 4.37: Jorge aprueba los combos de los repositores (o la oficina; vale lo primero). [stated] 30/12/2026 «vamos con la 1».
   Cada ✅ / ❌ se guarda en cr_log_<quien>.ap y sale con lo de las correcciones (crVaciar → doc 968, campo ap). Nada se aprueba solo. */
function supAprHecho(){ try{ var L=JSON.parse(localStorage.getItem('cr_log_'+quien)||'{}'); return L.ap||{}; }catch(e){ return {}; } }
function supAprPend(S){ var H=supAprHecho(); return ((S&&S.apr)||[]).filter(function(x){ return !H[x.r]; }); }
function supAprN(r){ try{ return supAprPend(r&&r.sup).length; }catch(e){ return 0; } }
function supAprDias(f){ try{ var a=new Date(String(f).slice(0,10)+'T12:00:00'), d=new Date(), b=new Date(d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')+'T12:00:00'); return Math.round((b-a)/864e5); }catch(e){ return 0; } }
function supAprHtml(S){ var P=supAprPend(S), H=supAprHecho(), n=Object.keys(H).length;
 var h='<div class="spCaja"><h2>✅ Combos para aprobar ('+P.length+')</h2><div class="punNota" style="margin:0">Los combos con fotos de <b>Branca</b> que marcaron los repositores (los demás cuentan directo, sin aprobar). ✅ si está bien armado, ❌ si no (escribí por qué: le llega al repositor). Vale lo que se decida primero, vos o la oficina. <b>Nada se aprueba solo.</b>'+(n?' Ya decidiste '+n+'.':'')+'</div></div>';
 if(!P.length) return h+'<div class="spCaja"><div class="punNota" style="margin:0">✓ No queda ningún combo para aprobar.</div></div>';
 P.slice(0,60).forEach(function(x){ var d=supAprDias(x.f), tg=d>=3?'<b style="color:#a3282f">'+d+' días</b>':(d===2?'<b style="color:#8a5a00">2 días</b>':(d===1?'ayer':'hoy'));
  h+='<div class="spCaja"><div><b>'+fvEsc(x.c||'')+'</b></div><div class="punNota" style="margin:0">'+fvEsc(x.v)+' · '+fvFc(x.f)+' · '+tg+(x.x?' · '+fvEsc(x.x):'')+'</div>'
   +((x.u&&x.u.length)?'<div style="display:flex;gap:6px;overflow-x:auto;margin-top:6px">'+x.u.map(function(u){ return '<a href="'+fvEsc(u)+'" target="_blank"><img src="'+fvEsc(u)+'" loading="lazy" style="height:150px;border-radius:8px;border:1px solid #d8e0e8"></a>'; }).join('')+'</div>':'<div class="punNota">La foto se ve en la oficina (no llegó el enlace).</div>')
   +'<div style="display:flex;gap:8px;margin-top:8px"><button style="flex:1;padding:10px;border-radius:10px;border:0;background:#1660c8;color:#fff;font-size:15px;font-weight:700" onclick="supAprDec('+fvEsc(JSON.stringify(String(x.r))).replace(/"/g,'&quot;')+',1)">✅ Aprobar</button><button style="flex:1;padding:10px;border-radius:10px;border:1px solid #c9d3dc;background:#fff;font-size:15px" onclick="supAprDec('+fvEsc(JSON.stringify(String(x.r))).replace(/"/g,'&quot;')+',0)">❌ No vale</button></div></div>'; });
 return h; }
function supAprDec(ref, ok){ var mo=''; if(!ok){ mo=prompt('¿Por qué no vale? (lo ve el repositor)',''); if(mo===null) return; }
 var L={}; try{ L=JSON.parse(localStorage.getItem('cr_log_'+quien)||'{}'); }catch(e){}
 L.ap=L.ap||{}; var d=new Date(); L.ap[String(ref)]={t:'cmb', ref:String(ref), ok:ok?1:0, mo:String(mo||'').slice(0,120), f:d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
 try{ localStorage.setItem('cr_log_'+quien, JSON.stringify(L)); }catch(e){ alert('No pude guardarlo en el teléfono.'); return; }
 pintar(); setTimeout(function(){ try{ crVaciar(0); }catch(e){} }, 300); }

/* ===== v319 CATALOGO EN EL TELEFONO (vendedores y repositores) =====
   [stated] 3/12/2026 «si todos ven los precios, tiene que tener la opcion de descargar ... a los de ctes le ocultamos el
   fernet en las dos cosas, y los repositores ... el precio aproximado de venta que tenemos en el excel, asi saben cuando
   esta muy fuera de precio un articulo» + «El catálogo en PDF, y en lo posible poder ver las fotos en especial por si
   tienen que mostrar una familia o un producto en particular, hoy se utiliza mas las fotos que los papeles».
   Los datos viajan en G.ktl (adentro del archivo cifrado de cada uno): {u: carpeta de las fotos, vig, rep (1 = repositor:
   solo precio de venta), it:[{c,d,g,e,pu,pc,b,pr,pp,ppa,f}]}. A Corrientes (105/106/107) ya le llega sin las bebidas Branca.
   Las fotos se guardan en el telefono (Cache «cat-fotos») la primera vez que se ven: despues andan sin senal. */
var CATPANT=0, CAT_GR='', CAT_Q='', CAT_GL=null, CAT_GI=0, CAT_URL={}, CAT_OBS=null, CAT_BAJ=0, CAT_PDF=null;
(function(){ try{ var s=document.createElement('style'); s.textContent=
 '.catTop{position:sticky;top:0;z-index:5;background:#0d1f3a;color:#fff;padding:8px 10px 9px}'
+'.catTop h2{font:800 17px -apple-system,Segoe UI,Roboto,Arial,sans-serif;margin:0 0 7px;display:flex;align-items:center;gap:8px}'
+'.catTop h2 span{flex:1}.catTop h2 small{font-weight:600;font-size:12px;opacity:.8}'
+'.catVol{background:#fff;color:#0d1f3a;border:0;border-radius:8px;padding:6px 10px;font:700 14px -apple-system,Segoe UI,Roboto,Arial,sans-serif}'
+'.catPre{background:#fff;color:#0d1f3a;border:0;border-radius:14px;padding:5px 11px;font:800 12.5px -apple-system,Segoe UI,Roboto,Arial,sans-serif}'
+'.catPre.no{background:#f4c542}'
+'.catQ{width:100%;box-sizing:border-box;padding:10px;border-radius:8px;border:0;font-size:16px}'
+'.catGr{display:flex;gap:6px;overflow-x:auto;padding:8px 10px;background:#fff;border-bottom:1px solid #e2e6ec;-webkit-overflow-scrolling:touch;scrollbar-width:none}'
+'.catGr::-webkit-scrollbar{display:none}'
+'.catGr button{flex:none;border:1.5px solid #0d1f3a;background:#fff;color:#0d1f3a;border-radius:14px;padding:6px 11px;font:700 13px -apple-system,Segoe UI,Roboto,Arial,sans-serif}'
+'.catGr button.on{background:#0d1f3a;color:#fff}'
+'.catAcc{display:flex;gap:6px;flex-wrap:wrap;padding:8px 10px;background:#f4f6f9;font:13px -apple-system,Segoe UI,Roboto,Arial,sans-serif;color:#3d5163;align-items:center}'
+'.catAcc button{border:1.5px solid #0e5a9b;background:#fff;color:#0e5a9b;border-radius:9px;padding:8px 11px;font:800 14px -apple-system,Segoe UI,Roboto,Arial,sans-serif}'
+'.catSec{background:#12355b;color:#fff;font:800 13px -apple-system,Segoe UI,Roboto,Arial,sans-serif;padding:5px 10px;margin-top:4px}'
+'.catIt{display:flex;align-items:center;gap:10px;background:#fff;border-bottom:1px solid #e2e6ec;padding:7px 10px;font-family:-apple-system,Segoe UI,Roboto,Arial,sans-serif}'
+'.catIt img,.catNf{width:66px;height:66px;object-fit:contain;flex:none;background:#fff}'
+'.catNf{background:#eef1f5;color:#9aa3b2;font-size:11px;display:flex;align-items:center;justify-content:center;text-align:center}'
+'.catTx{flex:1;min-width:0}.catD{font-weight:800;font-size:14px;color:#1d2433}.catC{color:#5b6678;font-size:12px}'
+'.catP{text-align:right;flex:none}.catPu{color:#c0392b;font-weight:800;font-size:16px}.catPc{font-size:12px;color:#333}'
+'.catPv{color:#1d6b3f;font-weight:800;font-size:15px}.catPv small{display:block;font-size:11px;color:#65726b;font-weight:600}'
+'.catGal{position:fixed;inset:0;z-index:9500;background:#fff;display:flex;flex-direction:column;box-sizing:border-box;padding:max(env(safe-area-inset-top),28px) 0 env(safe-area-inset-bottom);font-family:-apple-system,Segoe UI,Roboto,Arial,sans-serif}'
+'.catGal .gH{display:flex;align-items:center;gap:8px;padding:8px 10px;border-bottom:1px solid #e2e6ec}'
+'.catGal .gH b{flex:1;font-size:14px;color:#3d5163}'
+'.catGal .gH button{border:0;border-radius:8px;padding:8px 11px;font-weight:800;font-size:14px;background:#e2e6ec;color:#1d2433}'
+'.catGal .gI{flex:1;min-height:0;display:flex;align-items:center;justify-content:center;padding:8px;position:relative;touch-action:pan-y}'
+'.catGal .gI img{max-width:100%;max-height:100%;object-fit:contain}'
+'.catGal .gF{position:absolute;top:50%;transform:translateY(-50%);border:0;background:rgba(13,31,58,.55);color:#fff;font-size:26px;width:44px;height:64px;border-radius:10px}'
+'.catGal .gInf{padding:10px 12px;border-top:1px solid #e2e6ec}.catGal .gInf .catD{font-size:18px}'
+'.catGal .gInf .catPu{font-size:24px}.catGal .gB{display:flex;gap:8px;margin-top:9px;flex-wrap:wrap}'
+'.catGal .gB button{flex:1;min-width:130px;padding:12px;border:0;border-radius:9px;font-size:15px;font-weight:800}'
+'.catWa{background:#25d366;color:#fff}.catGris{background:#e2e6ec;color:#1d2433}'
+'.catMsg{position:fixed;left:10px;right:10px;bottom:calc(14px + env(safe-area-inset-bottom));z-index:9800;background:#0d1f3a;color:#fff;border-radius:10px;padding:12px 14px;font:600 14.5px -apple-system,Segoe UI,Roboto,Arial,sans-serif;box-shadow:0 4px 18px rgba(0,0,0,.3)}'
+'.catMsg button{margin:8px 8px 0 0;border:0;border-radius:8px;padding:9px 12px;font-weight:800;font-size:14px}';
 document.head.appendChild(s); }catch(e){} })();
function catDat(){ try{ return (G && G.ktl && G.ktl.it && G.ktl.it.length) ? G.ktl : null; }catch(e){ return null; } }
function catRep(){ var K=catDat(); return !!(K && K.rep); }
function catConPre(){ if(catRep()) return false; try{ return localStorage.getItem('cat_pre_'+quien)!=='0'; }catch(e){ return true; } }
function catPreCambiar(){ try{ localStorage.setItem('cat_pre_'+quien, catConPre()?'0':'1'); }catch(e){} if(CAT_GL) catGalPintar(); else pintar(); }
function catChip(){ if(!catDat()) return ''; return '<button class="chipB a" onclick="catPantalla(1)">📒 Catálogo</button>'; }
function catPantalla(x){ CATPANT=x?1:0; if(x){ try{ if(typeof CIERPANT!=='undefined') CIERPANT=0; }catch(e){} } if(!x){ CAT_Q=''; catGalCerrar(); } pintar(); window.scrollTo(0,0); }
function catEsc(t){ return String(t==null?'':t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
function catNorm(s){ return String(s||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase(); }
function catFmt(v){ if(v==null||v==='') return ''; v=+v; return '$ '+v.toLocaleString('es-AR',{minimumFractionDigits:(v%1?2:0),maximumFractionDigits:2}); }
function catBulto(r){ return r.b>1?'Bulto x'+r.b:(r.pr||''); }
function catCaja(r){ if(r.pc&&r.b) return 'x'+r.b+': '+catFmt(r.pc); if(r.pc) return 'Caja: '+catFmt(r.pc); return catBulto(r); }
function catGrupos(){ var K=catDat(), v={}, o=[]; (K?K.it:[]).forEach(function(r){ if(!v[r.g]){ v[r.g]=1; o.push(r.g); } }); return o; }
function catLista(){ var K=catDat(); if(!K) return []; var q=catNorm(CAT_Q).trim(), w=q?q.split(/\s+/):[];
 return K.it.filter(function(r){ if(CAT_GR && r.g!==CAT_GR) return false; if(!w.length) return true; var t=catNorm(r.d+' '+r.c+' '+(r.e||'')); return w.every(function(x){ return t.indexOf(x)>-1; }); }); }
function catOfTxt(r){ return r.ol?'Oferta del mes \u2212'+Math.round(r.op*100)+'% \u00b7 lista '+catFmt(r.ol):''; }
function catPrecioHtml(r){
 if(catRep()) return r.pp?'<div class="catPv">'+catFmt(r.pp)+'<small>venta al público'+(r.ppa?' aprox.':'')+'</small></div>':'';
 if(catConPre()) return '<div class="catPu">'+catFmt(r.pu)+'</div><div class="catPc">'+catEsc(catCaja(r))+'</div>'+(r.ol?'<div class="catPc" style="color:#1d6b3f;font-weight:700">\ud83c\udff7 Oferta \u2212'+Math.round(r.op*100)+'%</div>':'');
 return '<div class="catPc">'+catEsc(catBulto(r))+'</div>'; }
function catUrl(f){ var K=catDat(); return (K&&K.u||'cat/fotos/')+f; }
async function catBlob(f){ var u=catUrl(f), c=null;
 try{ if(window.caches){ c=await caches.open('cat-fotos'); var m=await c.match(u); if(m) return await m.blob(); } }catch(e){ c=null; }
 var r=await fetch(u); if(!r.ok) throw new Error('no bajó ('+r.status+')');
 if(c){ try{ await c.put(u, r.clone()); }catch(e){} }
 return await r.blob(); }
function catImg(el){ var f=el.getAttribute('data-f'); if(!f || el.getAttribute('data-ok')) return; el.setAttribute('data-ok','1');
 if(CAT_URL[f]){ el.src=CAT_URL[f]; return; }
 catBlob(f).then(function(b){ CAT_URL[f]=URL.createObjectURL(b); el.src=CAT_URL[f]; })['catch'](function(){ el.removeAttribute('data-ok'); el.alt='sin señal'; }); }
function catObservar(){ try{ if(CAT_OBS) CAT_OBS.disconnect(); }catch(e){}
 var L=document.querySelectorAll('img[data-f]');
 if(!('IntersectionObserver' in window)){ for(var i=0;i<L.length;i++) catImg(L[i]); return; }
 CAT_OBS=new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ catImg(e.target); CAT_OBS.unobserve(e.target); } }); }, {rootMargin:'300px'});
 for(var j=0;j<L.length;j++) CAT_OBS.observe(L[j]); }
function catListaHtml(){ var L=catLista(), h='', s='', K=catDat();
 L.forEach(function(r){ if(r.e!==s){ s=r.e; h+='<div class="catSec">'+catEsc(s||r.g)+'</div>'; }
  h+='<div class="catIt" onclick="catGal('+K.it.indexOf(r)+')">'+(r.f?'<img data-f="'+catEsc(r.f)+'" alt="">':'<div class="catNf">sin foto</div>')
   +'<div class="catTx"><div class="catD">'+catEsc(r.d)+'</div><div class="catC">Cód. '+catEsc(r.c)+(catRep()&&catBulto(r)?' · '+catEsc(catBulto(r)):'')+'</div></div>'
   +'<div class="catP">'+catPrecioHtml(r)+'</div></div>'; });
 if(!L.length) h='<div style="padding:18px;color:#5b6678;font-family:-apple-system,Segoe UI,Roboto,Arial,sans-serif">No encontré nada con eso.</div>';
 return h; }
function catHoja(){ var K=catDat(); if(!K) return '';
 var L=catLista(), rep=catRep(), pre=catConPre();
 var h='<div class="catTop"><h2><button class="catVol" onclick="catPantalla(0)">←</button><span>📒 Catálogo <small>'+catEsc(K.vig?'precios al '+K.vig:'')+'</small></span>'
  +(rep?'':'<button class="catPre'+(pre?'':' no')+'" onclick="catPreCambiar()">'+(pre?'Con precios':'Sin precios')+'</button>')+'</h2>'
  +'<input class="catQ" type="search" placeholder="Buscar por nombre o código" value="'+catEsc(CAT_Q)+'" oninput="catBuscar(this.value)"></div>';
 h+='<div class="catGr"><button class="'+(CAT_GR?'':'on')+'" onclick="catGrupo(\'\')">Todas</button>'
  +catGrupos().map(function(g){ return '<button class="'+(g===CAT_GR?'on':'')+'" onclick="catGrupo('+catEsc(JSON.stringify(g))+')">'+catEsc(g)+'</button>'; }).join('')+'</div>';
 h+='<div class="catAcc"><span id="catCnt">'+L.length+' productos</span>'
  +'<button onclick="catGal(-1)">🖼 Mostrar fotos</button>'
  +'<button onclick="catPdf()">📄 PDF'+(CAT_GR?' de '+catEsc(CAT_GR.split(' · ')[0]):'')+'</button>'
  +'<button onclick="catBajarTodas()" id="catBajB">📥 Guardar fotos para sin señal</button></div>';
 if(rep) h+='<div class="catAcc" style="padding-top:0">El precio es el de venta al público que sugiere la lista («aprox.» = calculado: unitario + 30%). Si en la góndola está muy arriba o muy abajo, avisá.</div>';
 h+='<div id="catLst">'+catListaHtml()+'</div>';
 return h; }
function catDespues(){ setTimeout(catObservar, 30); }
function catBuscar(v){ CAT_Q=v; var e=document.getElementById('catLst'); if(e){ e.innerHTML=catListaHtml(); catObservar(); } var c=document.getElementById('catCnt'); if(c) c.textContent=catLista().length+' productos'; }
function catGrupo(g){ CAT_GR=g; pintar(); window.scrollTo(0,0); }
/* ---------- la galeria: para mostrarle al cliente ---------- */
function catGal(i){ var K=catDat(); if(!K) return; var L=catLista().filter(function(r){ return r.f; }); if(!L.length){ catAviso('No hay fotos para mostrar con ese filtro.'); return; }
 CAT_GL=L; CAT_GI=0; if(i>=0){ var r=K.it[i], k=L.indexOf(r); if(k<0){ CAT_GL=[r]; } else CAT_GI=k; } catGalPintar(); }
function catGalCerrar(){ var d=document.getElementById('catGal'); if(d) d.parentNode.removeChild(d); CAT_GL=null; }
function catGalSig(k){ if(!CAT_GL) return; CAT_GI=(CAT_GI+k+CAT_GL.length)%CAT_GL.length; catGalPintar(); }
function catGalPintar(){ if(!CAT_GL) return; var r=CAT_GL[CAT_GI], n=CAT_GL.length, rep=catRep(), pre=catConPre();
 var d=document.getElementById('catGal'); if(!d){ d=document.createElement('div'); d.id='catGal'; d.className='catGal'; document.body.appendChild(d); }
 d.innerHTML='<div class="gH"><b>'+(CAT_GI+1)+' de '+n+'</b>'+(rep?'':'<button onclick="catPreCambiar()">'+(pre?'💲 Con precio':'🚫 Sin precio')+'</button>')+'<button onclick="catGalCerrar()">✕</button></div>'
  +'<div class="gI" id="catGI">'+(r.f?'<img data-f="'+catEsc(r.f)+'" alt="trayendo la foto…">':'<div class="catNf" style="width:160px;height:160px">sin foto</div>')
  +(n>1?'<button class="gF" style="left:4px" onclick="catGalSig(-1)">‹</button><button class="gF" style="right:4px" onclick="catGalSig(1)">›</button>':'')+'</div>'
  +'<div class="gInf"><div class="catD">'+catEsc(r.d)+'</div><div class="catC">Cód. '+catEsc(r.c)+(catBulto(r)?' · '+catEsc(catBulto(r)):'')+'</div>'
  +(rep?(r.pp?'<div class="catPv" style="font-size:20px">'+catFmt(r.pp)+'<small>venta al público'+(r.ppa?' aprox.':'')+'</small></div>':'')
       :(pre?'<div><span class="catPu">'+catFmt(r.pu)+'</span> <span class="catPc">'+catEsc(r.pc?catCaja(r):'')+'</span></div>'+(r.ol?'<div class="catPc" style="color:#1d6b3f;font-weight:700">\ud83c\udff7 '+catEsc(catOfTxt(r))+'</div>':''):''))
  +'<div class="gB"><button class="catGris" onclick="catGalCerrar()">✕ Cerrar</button><button class="catWa" onclick="catCompartir(0)">📤 Mandar esta foto</button>'
  +(n>1&&n<=30?'<button class="catGris" onclick="catCompartir(1)">📤 Mandar las '+n+'</button>':'')+'</div></div>';
 var im=d.querySelector('img[data-f]'); if(im) catImg(im);
 var g=document.getElementById('catGI'), x0=null;
 g.addEventListener('touchstart', function(e){ x0=e.touches[0].clientX; }, {passive:true});
 g.addEventListener('touchend', function(e){ if(x0==null) return; var dx=e.changedTouches[0].clientX-x0; x0=null; if(Math.abs(dx)>50) catGalSig(dx<0?1:-1); }, {passive:true});
 /* la siguiente ya queda pedida, para que pase al toque */
 try{ var nx=CAT_GL[(CAT_GI+1)%n]; if(nx && nx.f && !CAT_URL[nx.f]) catBlob(nx.f).then(function(b){ CAT_URL[nx.f]=URL.createObjectURL(b); })['catch'](function(){}); }catch(e){} }
function catTexto(r){ var pre=catConPre(), rep=catRep();
 return r.d+'\nCód. '+r.c+(catBulto(r)?' · '+catBulto(r):'')+(!rep&&pre?'\nPrecio: '+catFmt(r.pu)+(r.pc?' ('+catCaja(r)+')':'')+(r.ol?' \u00b7 '+catOfTxt(r):''):'')+'\nMartín Castro y Cía'; }
function catSlug(t){ return String(t||'foto').normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^A-Za-z0-9]+/g,'_').slice(0,40); }
async function catCompartir(todas){ if(!CAT_GL) return; var L=todas?CAT_GL:[CAT_GL[CAT_GI]], fs=[];
 try{ for(var i=0;i<L.length;i++){ if(!L[i].f) continue; var b=await catBlob(L[i].f); fs.push(new File([b], catSlug(L[i].c+'_'+L[i].d)+'.jpg', {type:'image/jpeg'})); } }
 catch(e){ catAviso('No pude traer '+(L.length>1?'todas las fotos':'la foto')+' (sin señal?). Se manda el texto.'); fs=[]; }
 var txt=L.length===1?catTexto(L[0]):(L.map(function(r){ return r.d+' · Cód. '+r.c+(!catRep()&&catConPre()?' · '+catFmt(r.pu):''); }).join('\n')+'\nMartín Castro y Cía');
 try{ if(fs.length && navigator.canShare && navigator.canShare({files:fs})){ await navigator.share({files:fs, text:txt}); return; } }
 catch(e){ if(e && e.name==='AbortError') return; }
 location.href='https://wa.me/?text='+encodeURIComponent(txt); }
function catAviso(t, botones){ var d=document.getElementById('catMsg'); if(d) d.parentNode.removeChild(d);
 d=document.createElement('div'); d.id='catMsg'; d.className='catMsg'; d.innerHTML=catEsc(t)+'<div>'+(botones||'')+'<button class="catGris" onclick="var e=document.getElementById(\'catMsg\');if(e)e.parentNode.removeChild(e)">Cerrar</button></div>';
 document.body.appendChild(d); if(!botones) setTimeout(function(){ if(d.parentNode) d.parentNode.removeChild(d); }, 6000); }
/* ---------- guardar todas las fotos en el telefono ---------- */
async function catBajarTodas(){ if(CAT_BAJ) return; var K=catDat(); if(!K) return;
 var fs={}, L=[]; K.it.forEach(function(r){ if(r.f && !fs[r.f]){ fs[r.f]=1; L.push(r.f); } });
 if(!window.caches){ catAviso('Este teléfono no deja guardar las fotos.'); return; }
 CAT_BAJ=1; var c=await caches.open('cat-fotos'), ok=0, ya=0, mal=0, b=document.getElementById('catBajB');
 for(var i=0;i<L.length;i++){ var u=catUrl(L[i]);
  try{ if(await c.match(u)){ ya++; } else { var r=await fetch(u); if(!r.ok) throw 0; await c.put(u, r); ok++; } }catch(e){ mal++; if(mal>8) break; }
  if(b && i%5===0){ b=document.getElementById('catBajB'); if(b) b.textContent='📥 '+(i+1)+' de '+L.length+'…'; } }
 CAT_BAJ=0; b=document.getElementById('catBajB'); if(b) b.textContent='📥 Guardar fotos para sin señal';
 catAviso(mal>8?('Se cortó (sin señal). Quedaron guardadas '+(ok+ya)+' de '+L.length+'. Probá de nuevo con wifi.')
  :('✅ Listo: '+(ok+ya)+' de '+L.length+' fotos guardadas en el teléfono. El catálogo anda sin señal.')); }
/* ---------- el PDF, armado en el telefono (sin librerias) ---------- */
var CAT_W=[278,333,474,556,556,889,722,238,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,333,333,584,584,584,611,975,722,722,722,722,667,611,778,722,278,556,722,611,833,722,778,667,778,722,667,611,722,667,944,667,667,611,333,278,333,584,556,238,556,611,556,611,556,333,611,611,278,278,556,278,889,611,611,611,611,389,556,333,611,556,778,556,556,500,389,280,389,584];
function catAncho(t, sz){ var w=0; for(var i=0;i<t.length;i++){ var c=t.charCodeAt(i); w+=(c>=32&&c<=126)?CAT_W[c-32]:600; } return w*sz/1000; }
function catPdfTxt(t){ var o=''; t=String(t==null?'':t); for(var i=0;i<t.length;i++){ var c=t.charCodeAt(i);
  if(c===40||c===41||c===92) o+='\\'+t[i]; else if(c>=32&&c<=126) o+=t[i];
  else if(c===0xa0) o+=' '; else if(c>=0xa1&&c<=0xff) o+='\\'+('00'+c.toString(8)).slice(-3); else if(c===0x2026) o+='...'; else if(c===0x2013||c===0x2014) o+='-'; else if(c===0xb7) o+='\\267'; else o+='?'; }
 return o; }
function catCortar(t, sz, w, max){ var ps=String(t).split(/\s+/), L=[], a='';
 ps.forEach(function(p){ var b=a?a+' '+p:p; if(catAncho(b,sz)<=w) a=b; else { if(a) L.push(a); a=p; } }); if(a) L.push(a);
 if(L.length>max){ L=L.slice(0,max); var u=L[max-1]; while(u.length>1 && catAncho(u+'...',sz)>w) u=u.slice(0,-1); L[max-1]=u+'...'; } return L; }
function catJpgInfo(u){ if(u[0]!==0xFF||u[1]!==0xD8) return null; var i=2;
 while(i<u.length-9){ if(u[i]!==0xFF){ i++; continue; } var m=u[i+1]; if(m===0xD8||m===0x01||(m>=0xD0&&m<=0xD7)){ i+=2; continue; }
  var L=(u[i+2]<<8)|u[i+3]; if(m>=0xC0&&m<=0xCF&&m!==0xC4&&m!==0xC8&&m!==0xCC){ return {h:(u[i+5]<<8)|u[i+6], w:(u[i+7]<<8)|u[i+8], n:u[i+9]}; } i+=2+L; }
 return null; }
async function catPdf(){ if(CAT_PDF) return; var K=catDat(); if(!K) return; var L=catLista(); if(!L.length){ catAviso('No hay productos con ese filtro.'); return; }
 var rep=catRep(), pre=catConPre(); CAT_PDF=1;
 catAviso('📄 Armando el PDF de '+L.length+' productos… (las fotos que no están en el teléfono se bajan ahora)', ' ');
 try{
  var fotos={}, fl=[]; L.forEach(function(r){ if(r.f && !fotos[r.f]){ fotos[r.f]=null; fl.push(r.f); } });
  var falt=0, k=0;
  async function una(){ while(k<fl.length){ var f=fl[k++]; try{ var b=await catBlob(f); var u=new Uint8Array(await b.arrayBuffer()); var inf=catJpgInfo(u); if(inf) fotos[f]={u:u, w:inf.w, h:inf.h, n:inf.n}; else falt++; }catch(e){ falt++; } } }
  await Promise.all([una(),una(),una(),una(),una()]);
  var enc=new TextEncoder(), partes=[], offs=[], pos=0, nObj=0;
  function obj(txt, bin){ nObj++; offs[nObj]=pos; var a=enc.encode(nObj+' 0 obj\n'+txt); partes.push(a); pos+=a.length;
   if(bin){ partes.push(bin); pos+=bin.length; var z=enc.encode('\nendstream'); partes.push(z); pos+=z.length; }
   var e=enc.encode('\nendobj\n'); partes.push(e); pos+=e.length; return nObj; }
  function lat(s){ var o=new Uint8Array(s.length); for(var i=0;i<s.length;i++) o[i]=s.charCodeAt(i)&255; return o; }
  var h0=enc.encode('%PDF-1.4\n%âãÏÓ\n'); partes.push(h0); pos+=h0.length;
  /* 1 catalogo, 2 paginas, 3 y 4 letras: los numeros se reservan y se escriben en orden */
  nObj=4; offs[1]=offs[2]=offs[3]=offs[4]=0; var reserva=[];
  var imN={}, imRef={}, ni=0;
  fl.forEach(function(f){ var x=fotos[f]; if(!x) return; ni++; var cs=x.n===1?'/DeviceGray':(x.n===4?'/DeviceCMYK /Decode [1 0 1 0 1 0 1 0]':'/DeviceRGB');
   imRef[f]=obj('<< /Type /XObject /Subtype /Image /Width '+x.w+' /Height '+x.h+' /ColorSpace '+cs+' /BitsPerComponent 8 /Filter /DCTDecode /Length '+x.u.length+' >>\nstream\n', x.u); imN[f]='Im'+ni; });
  var PW=595, PH=842, M=22, COLS=3, CW=(PW-2*M)/COLS, RH=176, TOP=PH-M-34, BOT=M+18;
  var pags=[], cs='', y=TOP, col=0, secAct=null, np=0;
  var titulo='Martín Castro y Cía · Catálogo'+(CAT_GR?' · '+CAT_GR:'');
  var sub=(K.vig?'Precios al '+K.vig:'')+(rep?' · precio de venta al público sugerido':(pre?' · precios de la Lista 2':''));
  function cab(){ np++; cs='0.051 0.122 0.227 rg 0 '+(PH-M-26)+' '+PW+' '+(26+M)+' re f\n1 1 1 rg BT /F2 13 Tf '+M+' '+(PH-M-16)+' Td ('+catPdfTxt(titulo)+') Tj ET\n'
    +'BT /F1 8 Tf '+M+' '+(PH-M-24.5)+' Td ('+catPdfTxt(sub)+') Tj ET\n0 0 0 rg\n'; y=TOP; col=0; }
  function pie(){ cs+='0.45 0.45 0.45 rg BT /F1 7.5 Tf '+M+' '+(M)+' Td ('+catPdfTxt('Generado desde la app · '+new Date().toLocaleDateString('es-AR')+' · página '+np)+') Tj ET\n'; pags.push(cs); }
  cab();
  for(var i=0;i<L.length;i++){ var r=L[i], se=r.e||r.g;
   if(se!==secAct){ if(col>0){ y-=RH; col=0; } if(y-18-RH<BOT){ pie(); cab(); }
    cs+='0.071 0.208 0.357 rg '+M+' '+(y-15)+' '+(PW-2*M)+' 15 re f 1 1 1 rg BT /F2 9 Tf '+(M+5)+' '+(y-11)+' Td ('+catPdfTxt(se)+') Tj ET 0 0 0 rg\n'; y-=19; secAct=se; }
   if(col===0 && y-RH<BOT){ pie(); cab(); cs+='0.071 0.208 0.357 rg '+M+' '+(y-15)+' '+(PW-2*M)+' 15 re f 1 1 1 rg BT /F2 9 Tf '+(M+5)+' '+(y-11)+' Td ('+catPdfTxt(se+' (sigue)')+') Tj ET 0 0 0 rg\n'; y-=19; }
   var x0=M+col*CW, cx=x0+4, w=CW-8, top=y-4;
   cs+='0.85 0.87 0.9 RG 0.6 w '+(x0+2)+' '+(y-RH+4)+' '+(CW-4)+' '+(RH-6)+' re S\n';
   var ix=fotos[r.f], ib=94;
   if(ix){ var esc=Math.min((w-8)/ix.w, ib/ix.h), iw=ix.w*esc, ih=ix.h*esc; cs+='q '+iw.toFixed(2)+' 0 0 '+ih.toFixed(2)+' '+(cx+(w-iw)/2).toFixed(2)+' '+(top-4-ib+(ib-ih)/2).toFixed(2)+' cm /'+imN[r.f]+' Do Q\n'; }
   else { cs+='0.6 0.6 0.6 rg BT /F1 8 Tf '+(cx+w/2-18)+' '+(top-50)+' Td (sin foto) Tj ET 0 0 0 rg\n'; }
   var ty=top-ib-16, dl=catCortar(r.d, 8.4, w, 2);
   dl.forEach(function(t){ cs+='BT /F2 8.4 Tf '+cx+' '+ty+' Td ('+catPdfTxt(t)+') Tj ET\n'; ty-=10; });
   if(dl.length<2) ty-=10;
   cs+='0.36 0.4 0.47 rg BT /F1 7.4 Tf '+cx+' '+ty+' Td ('+catPdfTxt('Cód. '+r.c+(catBulto(r)?' · '+catBulto(r):''))+') Tj ET 0 0 0 rg\n'; ty-=15;
   if(rep){ if(r.pp) cs+='0.11 0.42 0.25 rg BT /F2 12 Tf '+cx+' '+ty+' Td ('+catPdfTxt(catFmt(r.pp)+(r.ppa?' aprox.':''))+') Tj ET 0 0 0 rg\n'; }
   else if(pre){ cs+='0.75 0.22 0.17 rg BT /F2 12.5 Tf '+cx+' '+ty+' Td ('+catPdfTxt(catFmt(r.pu))+') Tj ET 0 0 0 rg\n';
    if(r.pc) cs+='BT /F1 7.6 Tf '+cx+' '+(ty-10)+' Td ('+catPdfTxt(catCaja(r))+') Tj ET\n';
    if(r.ol) cs+='0.11 0.42 0.25 rg BT /F2 7.6 Tf '+(cx+catAncho(catFmt(r.pu),12.5)+6)+' '+ty+' Td ('+catPdfTxt('OFERTA -'+Math.round(r.op*100)+'%')+') Tj ET 0 0 0 rg\n'; }
   col++; if(col===COLS){ col=0; y-=RH; } }
  pie();
  var kids=[];
  var xo=Object.keys(imRef).map(function(f){ return '/'+imN[f]+' '+imRef[f]+' 0 R'; }).join(' ');
  pags.forEach(function(c){ var by=lat(c); var cn=obj('<< /Length '+by.length+' >>\nstream\n', by);
   kids.push(obj('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 '+PW+' '+PH+'] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> /XObject << '+xo+' >> >> /Contents '+cn+' 0 R >>')); });
  /* ahora los cuatro reservados, al final del archivo (la tabla xref admite cualquier orden) */
  function objN(n, txt){ offs[n]=pos; var a=enc.encode(n+' 0 obj\n'+txt+'\nendobj\n'); partes.push(a); pos+=a.length; }
  objN(1, '<< /Type /Catalog /Pages 2 0 R >>');
  objN(2, '<< /Type /Pages /Kids ['+kids.map(function(k){ return k+' 0 R'; }).join(' ')+'] /Count '+kids.length+' >>');
  objN(3, '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>');
  objN(4, '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>');
  var xr='xref\n0 '+(nObj+1)+'\n0000000000 65535 f \n'; for(var q=1;q<=nObj;q++) xr+=('0000000000'+offs[q]).slice(-10)+' 00000 n \n';
  xr+='trailer\n<< /Size '+(nObj+1)+' /Root 1 0 R >>\nstartxref\n'+pos+'\n%%EOF\n'; partes.push(enc.encode(xr));
  var blob=new Blob(partes, {type:'application/pdf'});
  var nom='Catalogo_MCastro'+(CAT_GR?'_'+catSlug(CAT_GR.split(' · ')[0]):'')+(rep||pre?'':'_sin_precios')+'_'+new Date().toISOString().slice(0,10)+'.pdf';
  window.CAT_PDFB={b:blob, n:nom};
  catAviso('✅ PDF listo: '+kids.length+(kids.length===1?' página':' páginas')+', '+Math.round(blob.size/1024)+' KB'+(falt?(' · '+falt+' fotos no se pudieron traer (sin señal)'):'')+'.',
   '<button class="catWa" onclick="catPdfMandar()">📤 Mandar</button><button class="catGris" onclick="catPdfGuardar()">⬇ Guardar</button>');
 }catch(e){ catAviso('No pude armar el PDF: '+((e&&e.message)||e)); }
 CAT_PDF=null; }
async function catPdfMandar(){ var P=window.CAT_PDFB; if(!P) return; var f=new File([P.b], P.n, {type:'application/pdf'});
 try{ if(navigator.canShare && navigator.canShare({files:[f]})){ await navigator.share({files:[f], title:P.n}); return; } }catch(e){ if(e&&e.name==='AbortError') return; }
 catPdfGuardar(); }
function catPdfGuardar(){ var P=window.CAT_PDFB; if(!P) return; var a=document.createElement('a'); a.href=URL.createObjectURL(P.b); a.download=P.n; document.body.appendChild(a); a.click();
 setTimeout(function(){ try{ URL.revokeObjectURL(a.href); a.parentNode.removeChild(a); }catch(e){} }, 8000); catAviso('⬇ Guardado en Descargas: '+P.n); }

/* ===== 3.23 STOCK EN EL TELEFONO (vendedores y repositores) =====
   [stated] 4/12/2026: «en los telefonos de cada uno, poner tb los codigos por ejemplo que tienen stock para una fecha
   determinada, para que vayan viendo y no se sorprendan que nos quedamos sin, por ejemplo, 15 dias» y una «alerta de
   stock» que le llegue a la oficina con prioridad.
   G.al = {fb, col, vnum (954), de, dias, f (fecha del stock), l:[[cod, nombre, fabrica, dias, sinStock, yaPedido]]}.
   La alerta va sin cifrar (base64) por la coleccion «repo»; si no hay senal queda en el telefono y sale sola. */
var ALPANT=0, AL_Q='', ALSDK=null, ALMAND=0;
(function(){ try{ var s=document.createElement('style'); s.textContent=
 '.alFila{display:flex;align-items:center;gap:10px;background:#fff;border-bottom:1px solid #e2e6ec;padding:9px 10px;font-family:-apple-system,Segoe UI,Roboto,Arial,sans-serif}'
+'.alFila .alD{flex:none;text-align:right;font-weight:800;font-size:13px;line-height:1.25}'
+'.alSin{color:#c0392b}.alPoco{color:#9a5b00}.alPed{color:#1d6b3f;font-size:11.5px;font-weight:700}'
+'.alForm{background:#fff;padding:12px 10px 16px;font-family:-apple-system,Segoe UI,Roboto,Arial,sans-serif;color:#1d2433}'
+'.alForm label{display:block;font-weight:800;font-size:13.5px;margin-top:6px}'
+'.alForm input,.alForm textarea{width:100%;box-sizing:border-box;padding:10px;border:1.5px solid #c9d1dc;border-radius:8px;font-size:16px;margin:4px 0 6px;font-family:inherit}'
+'.alBtn{width:100%;padding:13px;border:0;border-radius:10px;background:#c0392b;color:#fff;font-weight:800;font-size:16px;margin-top:6px}'
+'.alNota{font-size:12.5px;color:#3d5163;padding:8px 10px;background:#f4f6f9;font-family:-apple-system,Segoe UI,Roboto,Arial,sans-serif}'
+'.alSec{background:#8d2820;color:#fff;font:800 14px -apple-system,Segoe UI,Roboto,Arial,sans-serif;padding:8px 10px;margin-top:10px}';
 document.head.appendChild(s); }catch(e){} })();
function alDat(){ try{ return (G && G.al) ? G.al : null; }catch(e){ return null; } }
function alYo(){ try{ return String(quien || ''); }catch(e){ return ''; } }
function alEsc(t){ return String(t==null?'':t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
function alNorm(s){ return String(s||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase(); }
function alFc(iso){ iso=String(iso||''); return iso.length>=10 ? iso.slice(8,10)+'/'+iso.slice(5,7) : ''; }
function alMas(iso, d){ var t=new Date(String(iso).slice(0,10)+'T12:00:00'); if(isNaN(t.getTime())) return ''; t.setDate(t.getDate()+(+d||0)); return t.getFullYear()+'-'+String(t.getMonth()+1).padStart(2,'0')+'-'+String(t.getDate()).padStart(2,'0'); }
function alChip(){ var A=alDat(); if(!A) return ''; var n=(A.l||[]).length; return '<button class="chipB a" onclick="alPantalla(1)">📉 Stock'+(n?' · '+n:'')+'</button>'; }
function alPantalla(x){ ALPANT=x?1:0; if(x){ try{ if(typeof CIERPANT!=='undefined') CIERPANT=0; }catch(e){} try{ if(typeof CATPANT!=='undefined') CATPANT=0; }catch(e){} } else AL_Q=''; pintar(); try{ window.scrollTo(0,0); }catch(e){} if(x) setTimeout(function(){ alMandarPend().then(function(k){ if(k) alAviso('✅ Salió la alerta que había quedado guardada.'); }); }, 400); }
function alFiltrada(){ var A=alDat(); if(!A) return []; var q=alNorm(AL_Q).trim(), w=q?q.split(/\s+/):[];
 return (A.l||[]).filter(function(r){ if(!w.length) return true; var t=alNorm(r[0]+' '+r[1]+' '+r[2]); return w.every(function(x){ return t.indexOf(x)>-1; }); }); }
function alListaHtml(){ var A=alDat(), L=alFiltrada();
 if(!L.length) return '<div class="alNota" style="background:#fff">'+((A.l||[]).length?'Nada con esa búsqueda.':'Nada se acaba en los próximos '+A.dias+' días.')+'</div>';
 return L.map(function(r){ var hasta=alMas(A.f, r[3]);
  return '<div class="alFila"><div class="catTx"><div class="catD">'+alEsc(r[1])+'</div><div class="catC">'+alEsc(r[0])+(r[2]?' · '+alEsc(r[2]):'')+'</div>'+(r[5]?'<div class="alPed">✓ ya pedido a la fábrica</div>':'')+'</div>'
   +'<div class="alD '+(r[4]?'alSin':'alPoco')+'">'+(r[4]?'SIN<br>STOCK':(r[3]<1?'queda<br>muy poco':'alcanza hasta<br>el '+alFc(hasta)))+'</div></div>'; }).join(''); }
function alBuscar(v){ AL_Q=v; var e=document.getElementById('alLst'); if(e) e.innerHTML=alListaHtml(); }
/* los articulos para elegir: los de la lista y, si esta, los del catalogo */
function alArts(){ var A=alDat(), o=[], v={}; (A&&A.l||[]).forEach(function(r){ if(!v[r[0]]){ v[r[0]]=1; o.push([r[0], r[1]]); } });
 try{ var K=(G&&G.ktl&&G.ktl.it)||[]; K.forEach(function(r){ var c=String(r.c||''); if(c && !v[c]){ v[c]=1; o.push([c, r.d||'']); } }); }catch(e){}
 return o.slice(0, 900); }
function alHoja(){ var A=alDat(); if(!A) return '';
 var h='<div class="catTop"><h2><button class="catVol" onclick="alPantalla(0)">←</button><span>📉 Stock <small>se acaba en menos de '+A.dias+' días</small></span></h2>'
  +'<input class="catQ" type="search" placeholder="Buscar por nombre, código o fábrica" value="'+alEsc(AL_Q)+'" oninput="alBuscar(this.value)"></div>';
 h+='<div class="alNota">'+(A.f?('Según el stock del <b>'+alFc(A.f)+'</b> y lo que se vende por día. La fecha es hasta cuándo alcanza a ese ritmo: si entró mercadería después, puede haber más. ')
   :'Todavía no hay stock cargado en la oficina. ')+'<b>'+(A.l||[]).length+'</b> artículo'+((A.l||[]).length===1?'':'s')+'.</div>';
 h+='<div id="alLst">'+alListaHtml()+'</div>';
 return h; }
function alAviso(t){ try{ if(typeof catAviso==='function'){ catAviso(t); return; } }catch(e){} alert(t); }
function alPend(){ try{ return JSON.parse(localStorage.getItem('al_pend_'+alYo())||'[]')||[]; }catch(e){ return []; } }
function alPendSet(l){ try{ localStorage.setItem('al_pend_'+alYo(), JSON.stringify(l||[])); }catch(e){} }
function alSDK(){
 if(typeof firebase!=='undefined' && firebase.firestore && firebase.auth) return Promise.resolve(1);
 if(ALSDK) return ALSDK;
 var B='https://www.gstatic.com/firebasejs/10.12.2/firebase-';
 function uno(n){ return new Promise(function(res,rej){ var e=document.createElement('script'); e.src=B+n+'-compat.js'; e.onload=function(){res(1);}; e.onerror=function(){rej(new Error('sin conexión'));}; document.head.appendChild(e); }); }
 ALSDK=(async function(){ if(typeof firebase==='undefined') await uno('app'); if(!firebase.firestore) await uno('firestore'); if(!firebase.auth) await uno('auth'); return 1; })();
 ALSDK['catch'](function(){ ALSDK=null; });
 return ALSDK; }
async function alMandarPend(){
 var A=alDat(), L=alPend(), ok=0;
 if(ALMAND || !A || !A.fb || !A.col || !L.length) return 0;
 try{ if(window.top !== window.self) return 0; }catch(e){ return 0; }
 ALMAND=1;
 try{
  await alSDK();
  try{ firebase.app(); }catch(e){ firebase.initializeApp(A.fb); }
  if(!firebase.auth().currentUser) await firebase.auth().signInAnonymously();
  var db=firebase.firestore();
  for(var i=0;i<L.length;i++){ var x=L[i];
   var by=new TextEncoder().encode(JSON.stringify(x)), b=''; for(var j=0;j<by.length;j++) b+=String.fromCharCode(by[j]);
   await db.collection(A.col).doc('al-'+x.id).set({v:String(A.vnum), b:btoa(b), nf:0, estado:'nuevo',
     ts:firebase.firestore.FieldValue.serverTimestamp(), fecha_carga:new Date().toISOString()});
   x.ok=1; ok++; }
 }catch(e){}
 alPendSet(alPend().filter(function(y){ return !L.some(function(x){ return x.ok && x.id===y.id; }); }));
 ALMAND=0;
 return ok; }
function alEnviar(){
 try{ if(window.top !== window.self){ alAviso('Es la vista previa de la oficina: desde acá no se manda nada.'); return; } }catch(e){ return; }
 var A=alDat(); if(!A) return;
 var a=String((document.getElementById('alArt')||{}).value||'').trim(), t=String((document.getElementById('alTxt')||{}).value||'').trim();
 if(!a && !t){ alert('Poné el artículo o escribí qué pasa.'); return; }
 var m=a.match(/^(\S+) · (.*)$/), c=m?m[1]:'', n=m?m[2]:a;
 if(!c && a){ var z=alArts().filter(function(r){ return r[0]===a; })[0]; if(z){ c=z[0]; n=z[1]; } }
 var x={id:Date.now().toString(36)+Math.random().toString(36).slice(2,7), de:A.de||'v', q:alYo(), c:c, n:n.slice(0,120), txt:t.slice(0,400), f:new Date().toISOString()};
 var L=alPend(); L.push(x); alPendSet(L);
 var e1=document.getElementById('alArt'), e2=document.getElementById('alTxt'); if(e1) e1.value=''; if(e2) e2.value='';
 alAviso('Mandando la alerta…');
 alMandarPend().then(function(k){ if(ALPANT) pintar(); alAviso(k?'✅ Alerta mandada a la oficina.':'📵 Sin señal: la alerta quedó guardada en el teléfono y sale sola cuando haya conexión.'); }); }
try{ window.addEventListener('online', function(){ setTimeout(function(){ alMandarPend(); }, 1500); }); }catch(e){}
try{ setTimeout(function(){ if(alPend().length) alMandarPend(); }, 5000); }catch(e){}

/* ===== 3.23 FALTANTES Y QUEDA POCO, ADELANTE Y EN SU PANTALLA (vendedor) =====
   [stated] 4/12/2026: «que no se mezcle con los faltantes, creo que eso y los faltantes tienen que aparecer adelante
   en amarillo y rojo los faltantes y despues ver en otra pestaña diferente» y «y eso abre en la otra ventana».
   Arriba de la ruta: una franja roja (faltantes) y una amarilla (queda poco). Al tocarlas se abre la pantalla de
   faltantes con dos solapas. c.fq = lo que queda poco, armado en la oficina igual que c.fg. */
var FQTAB='f';
(function(){ try{ var s=document.createElement('style'); s.textContent=
 '.fqBand{display:flex;align-items:center;gap:10px;width:100%;box-sizing:border-box;text-align:left;border-radius:10px;padding:11px 12px;margin:8px 0;font:inherit;font-size:20px;cursor:pointer}'
+'.fqBand b{display:block;font-size:15px}.fqBand span{display:block;font-size:13px;font-weight:400}'
+'.fqR{background:#fdecea;color:#8d2820;border:1.5px solid #e5a79f}.fqY{background:#fff4d6;color:#6b4a00;border:1.5px solid #e9c46a}'
+'.fqTabs{display:flex;gap:8px;margin:8px 0}.fqTabs button{flex:1;padding:10px;border-radius:9px;font:inherit;font-weight:800;font-size:14px;border:1.5px solid #c9d1dc;background:#fff;color:#1d2433}'
+'.fqTabs .onR{background:#c0392b;color:#fff;border-color:#c0392b}.fqTabs .onY{background:#e0a100;color:#3a2900;border-color:#e0a100}'
+'.fqIt{display:inline-block;background:#fff4d6;color:#6b4a00;border:1px solid #e9c46a;border-radius:14px;padding:3px 9px;margin:3px 4px 0 0;font-size:13px}'
+'.fqEncY{background:#f2c230 !important;color:#2f2200 !important}.fqEncY h1,.fqEncY .sub{color:#2f2200 !important}'
+'.qpCaja{background:#fff8e1;border:1px solid #e9c46a;border-left:4px solid #e0a100;padding:8px 10px;margin:6px 0;color:#5d4300;font-size:13.5px}';
 document.head.appendChild(s); }catch(e){} })();
function qpCli(v){ var out=[], vis={};
 function mirar(l){ (l||[]).forEach(function(c){ if(c.fq && c.fq.f && c.fq.f.length && !vis[c.n]){ vis[c.n]=1; out.push(c); } }); }
 if(v.dias) DIAS.forEach(function(d){ if(v.dias[d]) mirar(v.dias[d].c); });
 if(v.cartera) mirar(v.cartera.c);
 out.sort(function(a,b){ return String(b.fq.fecha||'') < String(a.fq.fecha||'') ? -1 : 1; });
 return out; }
function faltTopHtml(v){
 var l=[]; try{ l=faltCli(v).filter(function(c){ return fvPend(c).length; }); }catch(e){}
 var q=qpCli(v), n=0, nq=0; l.forEach(function(c){ n+=fvPend(c).length; }); q.forEach(function(c){ nq+=c.fq.f.length; });
 var h='';
 if(l.length) h+='<button class="fqBand fqR" onclick="FQTAB=\'f\';faltPantalla(1)">🛒<div><b>Faltantes en góndola</b><span>'+l.length+(l.length===1?' cliente':' clientes')+' · '+n+(n===1?' producto':' productos')+' · tocá para verlos</span></div></button>';
 if(q.length) h+='<button class="fqBand fqY" onclick="FQTAB=\'q\';faltPantalla(1)">🟡<div><b>Queda poco en góndola</b><span>'+q.length+(q.length===1?' cliente':' clientes')+' · '+nq+(nq===1?' producto':' productos')+' · tocá para verlos</span></div></button>';
 return h; }
function faltHojaHtml(v){
 var nf=faltCli(v).length, nq=qpCli(v).length;
 if(FQTAB==='q' && !nq) FQTAB='f'; if(FQTAB!=='q' && !nf && nq) FQTAB='q';
 var tabs='<div class="fqTabs"><button class="'+(FQTAB!=='q'?'onR':'')+'" onclick="FQTAB=\'f\';pintar();window.scrollTo(0,0)">🛒 Faltan ('+nf+')</button><button class="'+(FQTAB==='q'?'onY':'')+'" onclick="FQTAB=\'q\';pintar();window.scrollTo(0,0)">🟡 Queda poco ('+nq+')</button></div>';
 if(FQTAB!=='q'){ var hf=faltHojaF(v), k='← Volver a la ruta</button>', i=hf.indexOf(k); return i>-1 ? hf.slice(0,i+k.length)+tabs+hf.slice(i+k.length) : tabs+hf; }
 var l=qpCli(v), t=0; l.forEach(function(c){ t+=c.fq.f.length; });
 var h='<div class="enc faltEnc fqEncY"><div class="encTxt"><h1>🟡 Queda poco</h1><div class="sub">'+l.length+(l.length===1?' cliente':' clientes')+' · '+t+(t===1?' producto':' productos')+' · '+esc(v.nom)+'</div></div></div>';
 h+='<button class="preVolver" onclick="faltPantalla(0)">← Volver a la ruta</button>'+tabs;
 h+='<div class="faltNota">Esto lo vio el repositor en la góndola: queda poco, todavía no falta. Es para ofrecerlo antes de que se termine.</div>';
 l.forEach(function(c){
  h+='<div class="faltC"><div class="faltCn">'+esc(c.c)+'</div>'+(c.i?'<div class="faltDir">'+esc(c.i)+'</div>':'')
   +'<div class="faltL">'+c.fq.f.map(function(a){ return '<span class="fqIt">'+esc(a)+'</span>'; }).join('')+'</div>'
   +((c.fq.suc&&c.fq.suc.length)?'<div class="faltDir">en: '+c.fq.suc.map(esc).join(' · ')+'</div>':'')
   +'<div class="faltM">'+esc(c.fq.repo||'')+' · '+fcorta(c.fq.fecha||'')+'</div>'
   +'<button class="faltVer" onclick="faltPantalla(0);irCli(\''+c.n+'\')">Abrir el cliente</button></div>'; });
 return h; }

/* ===== 3.24 LA LISTA EN EXCEL, EN EL CATALOGO DEL VENDEDOR =====
   [stated] 4/12/2026 «el excel para poder ver bajar, la idea es en vez de pasarle por whassap como ahora la cargue ahi».
   G.lx = {u: archivo cifrado, k: clave, n: nombre}. Se baja al apretar el boton (la primera vez con senal; despues queda
   guardado en el telefono), se descifra y se abre o se manda con la aplicacion que tenga el telefono. */
var LXB=0, LXBLOB=null;
function lxDeB64(s){ var b=atob(s), u=new Uint8Array(b.length); for(var i=0;i<b.length;i++) u[i]=b.charCodeAt(i); return u; }
(function(){ try{ if(typeof catHoja!=='function') return; var _h0=catHoja;
 catHoja=function(){ var h=_h0(); try{ if(G && (G.lx || G.ac) && !catRep()) h=h.replace('<button onclick="catBajarTodas()"', (G.lx?'<button onclick="lxBajar()">📊 Lista en Excel</button>':'')+(G.ac?'<button onclick="acBajar()">📣 Acciones</button>':'')+'<button onclick="catBajarTodas()"'); }catch(e){} return h; }; }catch(e){} })();
function lxBajar(){ return lxBajarL(G && G.lx); }
function acBajar(){ return lxBajarL(G && G.ac); }   /* 3.24: la planilla de acciones de su zona */
async function lxBajarL(L){
 if(LXB || !L) return;
 try{ if(window.top!==window.self){ catAviso('En la vista previa no se baja: en el teléfono baja «'+L.n+'».'); return; } }catch(e){ return; }
 LXB=1; catAviso('Bajando «'+L.n+'»…');
 try{
  var u=new URL(L.u, location.href).href, cache=null, r=null;
  try{ if(window.caches){ cache=await caches.open('cat-fotos'); r=await cache.match(u); } }catch(e){}
  if(!r){ r=await fetch(u); if(!r.ok) throw new Error('no está en internet ('+r.status+')'); try{ if(cache) await cache.put(u, r.clone()); }catch(e){} }
  var e8=new Uint8Array(await r.arrayBuffer());
  var key=await crypto.subtle.importKey('raw', lxDeB64(L.k), 'AES-GCM', false, ['decrypt']);
  var pl=new Uint8Array(await crypto.subtle.decrypt({name:'AES-GCM', iv:e8.subarray(0,12)}, key, e8.subarray(12)));
  LXBLOB={b:new Blob([pl], {type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'}), n:L.n};
  catAviso('✅ Ya bajó «'+L.n+'».', '<button class="catWa" onclick="lxCompartir()">Abrir / mandar</button><button class="catGris" onclick="lxGuardar()">Guardar en el teléfono</button>');
 }catch(e){ catAviso('No pude bajarla: '+((e&&e.message)||e)+'. Probá de nuevo con señal.'); }
 LXB=0; }
function lxGuardar(){ if(!LXBLOB) return; var a=document.createElement('a'); a.href=URL.createObjectURL(LXBLOB.b); a.download=LXBLOB.n; document.body.appendChild(a); a.click(); setTimeout(function(){ try{ URL.revokeObjectURL(a.href); a.parentNode.removeChild(a); }catch(e){} }, 5000); }
async function lxCompartir(){ if(!LXBLOB) return;
 try{ var f=new File([LXBLOB.b], LXBLOB.n, {type:LXBLOB.b.type}); if(navigator.canShare && navigator.canShare({files:[f]})){ await navigator.share({files:[f], title:LXBLOB.n}); return; } }catch(e){ if(e && e.name==='AbortError') return; }
 lxGuardar(); }

/* ===== 3.29 LISTA NUEVA EN EL CATALOGO (vendedores y duenos) =====
   [stated] 7/12/2026: «cuando cargo una lista nueva quiero que aparezca eso remarcado o diga lista nueva»,
   «asi se enteran que hay cambios los vendedores», «que se vea hasta que lo abran solamente»,
   «si solo para los vendedores dueños».
   La oficina manda en G.ktl.nueva {id, f, n, nv} y en cada producto .ant (precio unitario anterior) o .nv (nuevo).
   Se ve: el boton del catalogo dice LISTA NUEVA; al abrir el catalogo, arriba el cartel y los productos
   remarcados. Al abrirlo queda anotado en este telefono (localStorage cat_ln_<quien> = id): cuando sale del
   catalogo se apaga todo hasta la proxima lista. */
var LN_ACT = 0, LN_SOLO = 0;
function lnNueva(){ var K = catDat(); return (K && !K.rep && K.nueva && K.nueva.id) ? K.nueva : null; }
function lnVista(){ var N = lnNueva(); if(!N) return true; try{ return localStorage.getItem('cat_ln_' + quien) === String(N.id); }catch(e){ return false; } }
function lnFecha(f){ var p = String(f || '').slice(0, 10).split('-'); return p.length === 3 ? p[2] + '/' + p[1] : ''; }
(function(){ try{ var s = document.createElement('style');
  s.textContent = '.lnChip{background:#b42318!important;color:#fff!important;border-color:#b42318!important;animation:lnLat 1.4s ease-in-out infinite}'
    + '@keyframes lnLat{0%,100%{box-shadow:0 0 0 0 rgba(180,35,24,.5)}50%{box-shadow:0 0 0 7px rgba(180,35,24,0)}}'
    + '.lnCart{margin:8px 10px;padding:10px 12px;border-radius:10px;background:#fff3cd;border:2px solid #e0a800;font-family:-apple-system,Segoe UI,Roboto,Arial,sans-serif;color:#5c4400;font-size:14px}'
    + '.lnCart b{font-size:16px;color:#b42318}.lnCart button{margin-top:7px;border:0;border-radius:8px;padding:7px 11px;font-weight:800;background:#12355b;color:#fff;font-size:13px}'
    + '.lnA{font-size:12px;font-weight:800;margin-top:2px}.lnSube{color:#b42318}.lnBaja{color:#1d6b3f}'
    + '.lnN{display:inline-block;margin-top:2px;background:#0e5a9b;color:#fff;border-radius:6px;padding:1px 6px;font-size:11px;font-weight:800}'
    + '.catIt:has(.lnA),.catIt:has(.lnN){background:#fff8e1}';
  document.head.appendChild(s); }catch(e){} })();
(function(){
  var _chip = catChip;
  catChip = function(){ var h = _chip(); if(!h || !lnNueva() || lnVista()) return h;
    return h.replace('class="chipB a"', 'class="chipB a lnChip"').replace('Catálogo</button>', 'Catálogo · LISTA NUEVA</button>'); };
  var _pant = catPantalla;
  catPantalla = function(x){
    if(x){ var N = lnNueva(); LN_ACT = (N && !lnVista()) ? 1 : 0; LN_SOLO = 0;
      if(N){ try{ localStorage.setItem('cat_ln_' + quien, String(N.id)); }catch(e){} } }
    else { LN_ACT = 0; LN_SOLO = 0; }
    return _pant(x); };
  var _lista = catLista;
  catLista = function(){ var L = _lista(); if(!LN_ACT || !LN_SOLO) return L; return L.filter(function(r){ return r.ant != null || r.nv; }); };
  var _pre = catPrecioHtml;
  catPrecioHtml = function(r){ var h = _pre(r); if(!LN_ACT) return h;
    if(r.nv) h += '<div class="lnN">NUEVO</div>';
    else if(r.ant != null){ var sube = (+r.pu) > (+r.ant);
      h += '<div class="lnA ' + (sube ? 'lnSube' : 'lnBaja') + '">' + (sube ? '▲ subió' : '▼ bajó') + (catConPre() ? ' · antes ' + catFmt(r.ant) : '') + '</div>'; }
    return h; };
  var _hoja = catHoja;
  catHoja = function(){ var h = _hoja(); if(!LN_ACT) return h; var N = lnNueva(); if(!N) return h;
    var c = '<div class="lnCart">🆕 <b>LISTA NUEVA</b>' + (lnFecha(N.f) ? ' del ' + lnFecha(N.f) : '') + '<br>'
      + (N.n ? N.n + (N.n === 1 ? ' precio cambió' : ' precios cambiaron') : '') + (N.n && N.nv ? ' · ' : '') + (N.nv ? N.nv + (N.nv === 1 ? ' producto nuevo' : ' productos nuevos') : '')
      + '. Están remarcados en amarillo.<br><button onclick="LN_SOLO=LN_SOLO?0:1;pintar();window.scrollTo(0,0)">' + (LN_SOLO ? 'Ver todo el catálogo' : 'Ver solo lo que cambió') + '</button></div>';
    var i = h.indexOf('<div class="catGr">'); return i > -1 ? h.slice(0, i) + c + h.slice(i) : c + h; };
})();

/* ===== APP DEL SUPERVISOR (v260) =====
   [stated] 10/11/2026: «todo esto lo tiene que organizar el supervisor, asi que
   tiene que armarse asi» y «lo del supervisor tb queda como esta la muestra».
   Solo para los que la oficina pone en G.su.q (206 y 308). Pantalla aparte,
   igual que las punteras: una bandera (SVPANT) que desvia pintar().
   Lo cargado se guarda en el telefono (localStorage + IndexedDB para audios y
   fotos) y viaja a la oficina por la MISMA coleccion del buzon (G.su.col) con
   v = G.su.vnum. Cada guardado es un sobre nuevo (id del item + rev): la
   oficina se queda con el rev mas alto. Lo que la oficina ya tiene vuelve en
   G.su.it, asi el supervisor ve lo suyo en otro telefono o en la notebook. */
var SVPANT=0, SVSUB=0, SVDB=null, SVREC=null, SVDIC=null, SVWL=null, SVTIM=null;
var SV={t:'R', tt:'E', ed:null, cv:'', cf:'', rv:'', rf:'', g:null, msg:''};
var SV_TIPOS={E:['Con los preventistas','interna',0,'Reunión del supervisor con su equipo: objetivos, avance del mes, temas a resolver.'],
 S:['Branca semanal','1.1.07.01',5,'Jefes y ejecutivos con el referente de FBD: minuta y seguimiento de compromisos.'],
 M:['Branca mensual','1.1.07.02',5,'Jefes con el referente de FBD: KPIs, acta y compromisos documentados.'],
 T:['Branca áreas de soporte','1.1.07.03',3,'Junta con las áreas de soporte FBD–distribuidor: minuta y plan de acción.']};
var SV_EST=[['P','Pendiente','sP'],['E','En progreso','sE'],['D','Demorado','sD'],['C','Concluido','sC'],['X','Cancelado','sX']];
var SV_RUB=[['1.1.12.03','Adhesión a segmentación',5],['1.2.02.01','Reuniones TMK (bajada al equipo)',9],['1.2.02.02','Onboarding (FdV, repo, merchandising)',20],
 ['1.2.02.03','Capacitación equipo de ventas',9],['1.2.02.04','Capacitación repositores',16],['1.2.05','Programa MÁS BRANCA',32]];
var SV_PREG={OFF:[['GESTIÓN DEL PDV (1.1.04)',['Revisó la información del cliente antes de ingresar (historial, acciones, pendientes)','Verificó la correcta entrega del último pedido','Mantiene una relación personalizada con el cliente (conoce al comprador)','Hizo venta guiada por categorías y portafolio Branca, mencionando acciones vigentes','El material POP está correctamente ejecutado en el PDV','Controló stock, quiebres y pendientes','Cerró la venta informando día de entrega, monto y condiciones de pago']],['POP LIVIANO',['El POP liviano está implementado según criterios y segmentación del cliente']]],
 ON:[['GESTIÓN DEL PdC',['Revisa carta, fondo de barra, RRSS y dinámicas (Happy Hour) al entrar al PdC','Controla / verifica la exclusividad acordada en el PdC']],['POP PESADO',['El POP pesado está implementado según la segmentación del cliente y en buen estado','El POP pesado está identificado y es trazable (figura en la cta. cte. del cliente)']]]};
var SV_DIAS=['domingo','lunes','martes','miercoles','jueves','viernes','sabado'];
var SV_MES=['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
(function(){ try{ var s=document.createElement('style'); s.textContent=
 '.svApp{--fg:#1f2a24;--mu:#65726b;--ln:#d9ded9;--pri:#125a4a;--ok:#1f8a4c;--am:#c98a00;--ro:#b4342a;--vi:#6b3fa0;color:var(--fg);font:16px/1.45 -apple-system,Segoe UI,Roboto,Arial,sans-serif;max-width:1300px;margin:0 auto;padding:0 10px 96px;box-sizing:border-box}'
+'.svApp *{box-sizing:border-box}.svApp input,.svApp select,.svApp textarea,.svApp button{font:inherit;font-size:max(16px,1em)}'
+'.svTop{display:flex;gap:10px;align-items:center;justify-content:space-between;flex-wrap:wrap;margin:8px 0}'
+'.svTop h1{font-size:20px;margin:0;color:var(--pri)}.svTop .mu{font-size:13px}'
+'.svW{display:flex;gap:16px;align-items:flex-start}.svNav{width:200px;flex:none;position:sticky;top:10px}'
+'.svNav button{display:block;width:100%;text-align:left;border:0;background:transparent;padding:11px 13px;border-radius:10px;font-weight:700;color:var(--mu);cursor:pointer}'
+'.svNav button.on{background:#fff;color:var(--fg);box-shadow:0 1px 0 var(--ln)}.svMain{flex:1;min-width:0}'
+'.svC{background:#fff;border:1px solid var(--ln);border-radius:14px;padding:14px;margin-bottom:12px}.svC h2{margin:0 0 6px;font-size:18px}.svC h3{margin:12px 0 6px;font-size:16px}'
+'.svApp .mu{color:var(--mu);font-size:14px}.svG{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:10px}'
+'.svPt{border:1px solid var(--ln);border-radius:12px;padding:11px;background:#fff}.svPt h3{margin:6px 0 3px;font-size:15.5px}'
+'.svCod{display:inline-block;font-size:12px;font-weight:700;border-radius:20px;padding:2px 9px;background:#efe7f8;color:var(--vi)}.svCod.in{background:#e3f4ea;color:var(--ok)}'
+'.svE{float:right;white-space:nowrap;font-size:12px;font-weight:700;border-radius:20px;padding:3px 9px}.svE.e1{background:#e3f4ea;color:var(--ok)}.svE.e2{background:#fff1d1;color:#8a5f00}.svE.e3{background:#fbe3e1;color:var(--ro)}'
+'.svK{display:grid;grid-template-columns:repeat(5,1fr);gap:8px;margin:10px 0}.svK div{border:1px solid var(--ln);border-radius:12px;padding:8px 10px;background:#fff}.svK b{display:block;font-size:22px}.svK span{font-size:11.5px;color:var(--mu);text-transform:uppercase;letter-spacing:.03em}'
+'.svApp table{width:100%;border-collapse:collapse;font-size:15px}.svApp th{text-align:left;font-size:12px;text-transform:uppercase;color:var(--mu);padding:7px;border-bottom:2px solid var(--ln)}.svApp td{padding:7px;border-bottom:1px solid #eef0ee;vertical-align:top}'
+'.svQ{width:100%;border:1px solid #c4ccd6;border-radius:9px;padding:9px 10px;background:#fff}.svApp textarea.svQ{min-height:76px}'
+'.svApp label{display:block;font-size:13px;color:var(--mu);margin:10px 0 4px}.svR{display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px}'
+'.svSeg{display:flex;flex-wrap:wrap;border:1px solid var(--ln);border-radius:10px;overflow:hidden;background:#fff}.svSeg button{flex:1 1 auto;border:0;background:transparent;padding:9px 12px;font-weight:700;color:var(--mu);cursor:pointer}.svSeg button.on{background:var(--fg);color:#fff}'
+'.svB{display:inline-block;border:1px solid #c4ccd6;background:#fff;border-radius:10px;padding:10px 14px;font-weight:700;cursor:pointer;color:var(--fg);margin:3px 4px 3px 0}.svB.pri{background:var(--vi);border-color:var(--vi);color:#fff}.svB.ok{background:var(--pri);border-color:var(--pri);color:#fff}.svB.ch{padding:6px 10px;font-size:14px}'
+'.svCh{display:inline-block;border:1px solid var(--ln);border-radius:20px;padding:6px 11px;margin:3px 4px 3px 0;font-size:14.5px;background:#fff;cursor:pointer;user-select:none}.svCh.on{background:#e3f4ea;border-color:#9fd0b1;font-weight:700}'
+'.svSt{border-radius:20px;padding:3px 10px;font-size:13px;font-weight:700;border:0;white-space:nowrap}.sP{background:#fff1d1;color:#8a5f00}.sE{background:#e3ecfb;color:#24589f}.sD{background:#fbe3e1;color:#b4342a}.sC{background:#e3f4ea;color:#1f8a4c}.sX{background:#eceeed;color:#6b7570}'
+'.svMic{position:relative}.svMic textarea{padding-right:50px}.svMic button{position:absolute;right:7px;bottom:9px;border:0;background:#eef3f0;border-radius:50%;width:40px;height:40px;font-size:19px;cursor:pointer}.svMic button.rec{background:#fbe3e1;animation:svp 1s infinite}@keyframes svp{50%{opacity:.5}}'
+'.svAu{display:flex;flex-wrap:wrap;gap:10px;align-items:center;border:1px dashed #b9a2d6;background:#f8f4fc;border-radius:12px;padding:10px;margin-top:8px}.svAu .w{flex:1 1 220px}.svAu audio{width:100%;max-width:360px}'
+'.svIt{display:block;width:100%;text-align:left;border:0;background:transparent;padding:10px;border-radius:10px;cursor:pointer;border-bottom:1px solid #eef0ee}.svIt.on{background:#f0ebf7}'
+'.svTema{border:1px solid var(--ln);border-radius:12px;padding:10px;margin:8px 0;background:#fbfcfb}.svTema .svR{grid-template-columns:1.3fr 1fr 1fr}'
+'.svBig{display:flex;flex-direction:column;align-items:center;gap:6px;padding:22px 10px;border-radius:16px;background:#fff;border:1px solid var(--ln);margin:10px 0;text-align:center}'
+'.svRecB{width:112px;height:112px;border-radius:50%;background:var(--ro);color:#fff;border:0;font-size:40px;box-shadow:0 0 0 10px #fbe3e1;cursor:pointer}'
+'.svTip{background:#eef6f2;border:1px solid #cfe5d9;border-radius:12px;padding:9px 11px;font-size:14px;margin-top:8px}.svWarn{background:#fdeeec;border:1px solid #f0c4bd;color:#8a2a1d;border-radius:12px;padding:10px 12px;margin:0 0 10px;font-size:15px}'
+'.svPdv{background:#fff;border:1px solid var(--ln);border-radius:14px;padding:12px;margin-bottom:10px}.svPdvH{display:flex;gap:8px;align-items:center}.svNum{flex:none;width:30px;height:30px;border-radius:50%;background:var(--pri);color:#fff;display:flex;align-items:center;justify-content:center;font-weight:800}'
+'.svCan{display:flex;border:1px solid var(--ln);border-radius:9px;overflow:hidden;flex:none}.svCan button{border:0;background:#fff;padding:9px 11px;font-weight:800;color:var(--mu)}.svCan button.on{background:var(--fg);color:#fff}'
+'.svBlk{font-size:12px;font-weight:800;color:var(--vi);text-transform:uppercase;margin:12px 0 4px}.svPr{display:flex;gap:8px;align-items:center;justify-content:space-between;padding:7px 0;border-top:1px solid #f0f2f0}.svPr span{font-size:15px}'
+'.svSN{display:flex;flex:none;gap:4px}.svSN button{border:1px solid #c4ccd6;background:#fff;border-radius:8px;padding:8px 9px;font-weight:800;font-size:14px;min-width:44px}.svSN button.on.si{background:#1f8a4c;color:#fff;border-color:#1f8a4c}.svSN button.on.no{background:#b4342a;color:#fff;border-color:#b4342a}.svSN button.on.na{background:#6b7570;color:#fff;border-color:#6b7570}'
+'.svDev{background:#f8f4fc;border:1px solid #d9c8ec;border-radius:14px;padding:12px;margin:10px 0}.svDev h3{margin:0 0 4px;color:var(--vi)}.svPill{float:right;background:#efe7f8;color:var(--vi);border-radius:20px;padding:2px 9px;font-size:12px;font-weight:800}'
+'.svBar{position:fixed;left:0;right:0;bottom:0;z-index:30;background:#fff;border-top:1px solid var(--ln);display:flex;gap:10px;align-items:center;padding:8px 12px;box-shadow:0 -2px 10px rgba(0,0,0,.06)}.svBar .pc{font-size:24px;font-weight:900;min-width:70px;text-align:center}.svBar .tx{flex:1;font-size:12.5px;color:var(--mu)}'
+'.svPcv{color:#1f8a4c}.svPca{color:#c98a00}.svPcr{color:#b4342a}.svBdg{display:inline-block;min-width:52px;text-align:center;border-radius:10px;padding:6px 8px;font-weight:900;color:#fff}.svBdg.v{background:#1f8a4c}.svBdg.a{background:#c98a00}.svBdg.r{background:#b4342a}'
+'.svRuta{display:flex;gap:8px;align-items:center;justify-content:space-between;padding:8px 0;border-top:1px solid #eef0ee}.svRuta .n{flex:1;min-width:0;overflow-wrap:anywhere}.svRuta .n span{display:block;font-size:13px;color:var(--mu)}'
+'.svFoto{display:inline-block;width:86px;height:86px;object-fit:cover;border-radius:8px;border:1px solid var(--ln);margin:4px 6px 4px 0;vertical-align:middle}'
+'.svVol{display:block;width:100%;background:#fff;border:1.5px solid #0e5a9b;color:#0e5a9b;border-radius:10px;padding:12px;font-size:16px;font-weight:800;margin:6px 0 4px;cursor:pointer}'
+'.svNavM{display:none}.svApp table.svBim td,.svApp table.svBim th{padding:6px 3px}.svApp table.svBim td:first-child{font-size:13px}'
+'@media(max-width:820px){.svW{display:block}.svNav{display:none}.svNavM{display:flex;position:fixed;left:0;right:0;bottom:0;z-index:25;background:#fff;border-top:1px solid var(--ln);padding:4px}'
+'.svNavM.n8{padding:4px 1px}.svNavM.n8 button{font-size:9.5px;padding:7px 0;letter-spacing:-.4px}.svNavM button{flex:1;min-width:0;overflow:hidden;border:0;background:transparent;padding:7px 1px;font-size:12px;font-weight:700;color:var(--mu);border-radius:8px;line-height:1.2}.svNavM button b{display:block;font-size:19px}.svNavM button.on{background:#eef3f0;color:var(--fg)}'
+'.svK{grid-template-columns:repeat(2,1fr)}.svR,.svTema .svR{grid-template-columns:1fr}.svApp table{display:block;overflow-x:auto;max-width:100%;font-size:14px}.svApp table.svBim{display:table;font-size:13px}.svE{float:none;display:inline-block;margin-bottom:4px}.svBar{bottom:0}}';
 s.id='svCss'; document.head.appendChild(s); }catch(e){} })();

/* ---------- quien soy y lo basico ---------- */
function svYo(){ try{ if(!G.su || !quien) return null; var q=G.su.q||[], pq=G.su.pq||[];
 for(var z=0;z<pq.length;z++) if(String(pq[z][0])===String(quien) && !q.some(function(x){ return String(x[0])===String(quien); }) && !(G.su.cq||[]).some(function(x){ return String(x[0])===String(quien); })) return {id:String(pq[z][0]), nom:String(pq[z][1]||pq[z][0]), sup:0};
 for(var i=0;i<q.length;i++) if(String(q[i][0])===String(quien)) return {id:String(q[i][0]), nom:String(q[i][1]||q[i][0]), sup:1};
 /* v272: los del Check ON (G.su.cq) que no son supervisores entran solo a eso */
 var c=G.su.cq||[]; for(var k=0;k<c.length;k++) if(String(c[k][0])===String(quien)) return {id:String(c[k][0]), nom:String(c[k][1]||c[k][0]), sup:0}; }catch(e){} return null; }
function svEsc(t){ return String(t==null?'':t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
function svA(x){ return svEsc(JSON.stringify(String(x==null?'':x))); }
function svHoy(){ var d=new Date(); d.setMinutes(d.getMinutes()-d.getTimezoneOffset()); return d.toISOString().slice(0,10); }
function svFc(f){ f=String(f||''); return f.length>=10 ? f.slice(8,10)+'/'+f.slice(5,7)+'/'+f.slice(0,4) : f; }
function svFcc(f){ f=String(f||''); return f.length>=10 ? f.slice(8,10)+'/'+f.slice(5,7) : f; }
function svBim(f){ var m=+String(f).slice(5,7)||1; return Math.ceil(m/2); }
function svBimTxt(f){ var b=svBim(f); return 'Bim. '+b+' · '+SV_MES[b*2-2]+'-'+SV_MES[b*2-1]+' '+String(f).slice(0,4); }
function svSem(f){ var d=new Date(String(f).slice(0,10)+'T12:00:00'); var t=new Date(d.getTime()); t.setDate(t.getDate()+3-((t.getDay()+6)%7));
 var w1=new Date(t.getFullYear(),0,4); return t.getFullYear()+'-'+String(1+Math.round(((t-w1)/864e5-3+((w1.getDay()+6)%7))/7)).padStart(2,'0'); }
function svTrim(f){ return String(f).slice(0,4)+'-T'+Math.ceil((+String(f).slice(5,7)||1)/3); }
function svAviso(t){ try{ if(typeof avisar==='function'){ avisar(t); return; } }catch(e){} try{ alert(t); }catch(e){} }
function svPrevia(){ try{ return window.top !== window.self; }catch(e){ return true; } }
function svLs(k,d){ try{ var v=JSON.parse(localStorage.getItem(k)); return v==null?d:v; }catch(e){ return d; } }
function svLsSet(k,v){ try{ localStorage.setItem(k, JSON.stringify(v)); return 1; }catch(e){ svAviso('El teléfono no tiene más lugar para guardar: '+((e&&e.message)||e)); return 0; } }
function svCopia(o){ return JSON.parse(JSON.stringify(o)); }
function svPantalla(x){ if(!x && SVREC){ svAviso('Estás grabando: tocá «Terminar» primero.'); return; } SVPANT=x?1:0; if(!x){ try{ document.body.style.background=''; document.documentElement.style.background=''; }catch(e){} } if(!x){ SV.ed=null; SV.g=null; } pintar(); window.scrollTo(0,0); }
function svPintar(){ var y=window.scrollY||0; pintar(); window.scrollTo(0,y); }
function svIr(t){ if(SVREC){ svAviso('Estás grabando: tocá «Terminar» primero.'); return; } if(svSucio() && !confirm('Tenés algo sin guardar. ¿Salir igual? (queda el borrador)')) return; SV.ed=null; SV.g=null; SV.t=t; pintar(); window.scrollTo(0,0); }

/* ---------- los datos: lo de la oficina + lo de este telefono ---------- */
function svLoc(){ return svLs('sv_db_'+quien, {}); }
function svPend(){ return svLs('sv_pend_'+quien, []); }
function svItems(){ var o={}, L=svLoc();
 ((G.su && G.su.it)||[]).forEach(function(x){ if(x && x.id) o[x.id]=x; });
 Object.keys(L).forEach(function(k){ var x=L[k]; if(!o[k] || (+x.rev||0)>=(+o[k].rev||0)) o[k]=x; });
 return o; }
/* ===== 4.15 APROBACIONES EN LA APP DEL SUPERVISOR =====
   La lista la arma la oficina al publicar (G.su.apr). Cada ✅ / ❌ se guarda como ítem k:'apr' {t, ref, ok, mo} y viaja como todo lo del supervisor;
   la oficina lo aplica si nadie lo decidió antes. 4.37: nada se aprueba solo; fotos en la pestaña A, bajas y perdidos en la Q. */
var SVAPR_FOTO='';
function svAprHecho(){ var o={}; svLista('apr').forEach(function(x){ o[x.t+'|'+x.ref]=x; }); return o; }
/* ===== 4.37: lo que aprueba el 206, en dos pestañas: «✅ Fotos» (fotos y videos de los vendedores) y «👥 Clientes» (bajas y perdidos).
   [stated] 30/12/2026 «y al supervisor los locales y las fotos, tb, tiene que estar en diferentes lugares», «no quiero que se aprueben solas».
   Nada se aprueba solo: lo que nadie mira se pone amarillo a los 2 días y rojo a los 3. Vale lo que se decida primero (vos o la oficina). */
function svAprEs(){ var y=svYo(); if(!y || !y.sup) return false; var q=(G.su&&G.su.apq)||['206']; return q.map(String).indexOf(String(y.id))>-1; }
function svAprL(f){ var L=(G.su&&G.su.apr)||[], H=svAprHecho(); return L.filter(function(x){ return !H[x.t+'|'+x.r] && (f==='c' ? x.t==='b27' : x.t==='vf'); }); }
function svAprDias(f){ try{ var a=new Date(String(f).slice(0,10)+'T12:00:00'), b=new Date(svHoy()+'T12:00:00'); return Math.round((b-a)/864e5); }catch(e){ return 0; } }
function svAprTag(f){ var d=svAprDias(f); return d>=3?'<span style="font-size:11px;padding:1px 6px;border-radius:6px;background:#fde8e8;color:#a3282f">'+d+' días</span>'
  : d===2?'<span style="font-size:11px;padding:1px 6px;border-radius:6px;background:#fdf3d8;color:#8a5a00">2 días</span>' : '<span style="font-size:11px;padding:1px 6px;border-radius:6px;background:#eef1f4;color:#4a5563">'+(d===1?'ayer':'hoy')+'</span>'; }
/* la tarjeta del Resumen: cuántas hay y a dónde ir */
function svAprHtml(){ if(!svAprEs()) return ''; var F=svAprL('f'), C=svAprL('c'); if(!F.length && !C.length) return '';
 var v=F.concat(C).filter(function(x){ return svAprDias(x.f)>=3; }).length;
 return '<div class="svC"><h2>✅ Para aprobar</h2><div class="mu">Nada se aprueba solo: si no lo mirás, queda esperando.'+(v?' <b style="color:#a3282f">'+v+' con 3 días o más.</b>':'')+'</div>'
  +'<div style="display:flex;gap:8px;margin-top:8px"><button class="svB pri" style="flex:1" onclick="svIr(\'A\')">📸 Fotos ('+F.length+')</button><button class="svB pri" style="flex:1" onclick="svIr(\'Q\')">👥 Bajas ('+C.length+')</button></div></div>'; }
var SVAPR_VER=-1;
function svAprFotos(){ var L=(G.su&&G.su.apr)||[], P=svAprL('f'), H=svAprHecho(), hechas=Object.keys(H).filter(function(k){ return /^vf\|/.test(k); }).length;
 var h='<div class="svC"><h2>📸 Fotos de Branca para aprobar ('+P.length+')</h2><div class="mu">Solo las de <b>Branca</b> (góndola, exhibidor, promo, video y redes del cliente) llevan aprobación. Tocá la foto para verla grande. ✅ si sirve, ❌ si no (le llega al vendedor con el motivo). Vale lo que se decida primero, vos o la oficina. Nada se aprueba solo.'+(hechas?' Ya decidiste '+hechas+'.':'')+'</div></div>';
 if(!P.length) return h+'<div class="svC"><div class="mu">✓ No queda ninguna foto de Branca para aprobar.</div></div>'+svAprOtras();
 h+='<div class="svC"><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">';
 P.slice(0,60).forEach(function(x){ var i=L.indexOf(x), img;
  if(x.vd) img=x.vu?'<video src="'+svEsc(x.vu)+'" controls playsinline preload="metadata" style="width:100%;height:130px;border-radius:8px;background:#000"></video>':'<div style="height:130px;border-radius:8px;background:#eef1f4;display:flex;align-items:center;justify-content:center;font-size:12px;text-align:center" class="mu">🎬 Video: miralo en la oficina</div>';
  else if(x.th) img='<img src="'+svEsc(x.th)+'" loading="lazy" onclick="SVAPR_VER='+i+';svPintar()" onerror="this.outerHTML=\'<button class=&quot;svB ch&quot; style=&quot;width:100%;height:130px&quot; onclick=&quot;svAprFoto('+svEsc(svA(x.r)).replace(/"/g,'&quot;')+')&quot;>📷 Ver la foto</button>\'" style="width:100%;height:130px;object-fit:cover;border-radius:8px;background:#eef1f4;display:block">';
  else img='<button class="svB ch" style="width:100%;height:130px" onclick="svAprFoto('+svA(x.r)+')">📷 Ver la foto</button>';
  h+='<div><div style="position:relative">'+img+'<div style="position:absolute;top:5px;left:5px">'+svAprTag(x.f)+'</div></div>'
   +'<div style="font-size:12.5px;line-height:1.3;margin-top:4px"><b>'+svEsc(x.c||'')+'</b><br><span class="mu">'+svEsc(x.x||'')+' · '+svEsc(x.v)+' · '+svFc(x.f)+'</span></div>'
   +(SVAPR_FOTO===x.r?'<div id="svAprImg" class="mu" style="margin-top:6px">Trayendo la foto…</div>':'')
   +'<div style="display:flex;gap:6px;margin-top:5px"><button class="svB pri" style="flex:1;padding:8px 0" onclick="svAprDec('+i+',1)">✅ Va</button><button class="svB ch" style="flex:1;padding:8px 0" onclick="svAprDec('+i+',0)">❌</button></div></div>'; });
 h+='</div>'+(P.length>60?'<div class="mu" style="margin-top:6px">Y '+(P.length-60)+' más: aprobá estas y aparecen.</div>':'')+'</div>';
 if(SVAPR_VER>-1){ var z=L[SVAPR_VER]; if(z && z.th) h='<div class="svC"><button class="svB ch" onclick="SVAPR_VER=-1;svPintar()">← Volver a la lista</button><img src="'+svEsc(z.th)+'" style="width:100%;border-radius:8px;margin-top:8px">'
   +'<div style="margin-top:6px"><b>'+svEsc(z.c||'')+'</b> <span class="mu">'+svEsc(z.x||'')+' · '+svEsc(z.v)+' · '+svFc(z.f)+'</span></div>'
   +'<div style="display:flex;gap:8px;margin-top:8px"><button class="svB pri" style="flex:1" onclick="SVAPR_VER=-1;svAprDec('+SVAPR_VER+',1)">✅ Va</button><button class="svB ch" style="flex:1" onclick="SVAPR_VER=-1;svAprDec('+SVAPR_VER+',0)">❌ No vale</button></div></div>'+h; }
 return h+svAprOtras(); }
/* las de las otras fábricas: no se aprueban; se miran y se le puede decir qué cambiar (corrección, como las de Jorge) */
function svAprOtras(){ var A=(G.su&&G.su.apr)||[], L=A.filter(function(x){ return x.t==='vfi'; }); if(!L.length) return '';
 var h='<div class="svC"><h2>📷 Las otras fábricas ('+L.length+')</h2><div class="mu">Celusal, 5 Hispanos, Guma, Felpita y otras de los últimos 7 días. <b>No llevan aprobación</b> y cuentan directo. Si alguna está mal, tocá «🛠 Decirle qué cambiar»: le llega al vendedor y queda en la oficina.</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:8px">';
 L.slice(0,60).forEach(function(x){ var i=A.indexOf(x);
  var img=x.vd?(x.vu?'<video src="'+svEsc(x.vu)+'" controls playsinline preload="metadata" style="width:100%;height:120px;border-radius:8px;background:#000"></video>':'<div class="mu" style="height:120px;border-radius:8px;background:#eef1f4;display:flex;align-items:center;justify-content:center">🎬 Video</div>')
   :'<img src="'+svEsc(x.th||'')+'" loading="lazy" onclick="window.open(this.src)" style="width:100%;height:120px;object-fit:cover;border-radius:8px;background:#eef1f4;display:block">';
  h+='<div>'+img+'<div style="font-size:12px;line-height:1.3;margin-top:4px"><b>'+svEsc(x.c||'')+'</b><br><span class="mu">'+svEsc(x.x||'')+' · '+svEsc(x.v)+' · '+svFc(x.f)+'</span></div>'
   +'<button class="svB ch" style="width:100%;margin-top:4px;padding:7px 0;font-size:13px" onclick="svAprCorr('+i+')">🛠 Decirle qué cambiar</button></div>'; });
 return h+'</div></div>'; }
function svAprCorr(i){ var x=((G.su&&G.su.apr)||[])[i]; if(!x) return; if(typeof crMarcar!=='function'){ svAviso('Actualizá la app para marcar correcciones.'); return; }
 crMarcar({k:'v|'+x.r, t:'v', a:String(x.vi||''), an:x.v||'', cli:x.cl||'', cn:x.c||'', fab:x.fb||'', f:x.f||'', r:''}); }
function svAprCli(){ var L=(G.su&&G.su.apr)||[], P=svAprL('c');
 var h='<div class="svC"><h2>👥 Bajas para aprobar ('+P.length+')</h2><div class="mu">Las bajas de los vendedores, con el motivo y la foto del frente del local. (Los perdidos entran solos: no hace falta aprobarlos.) Si no te convence, ❌ y escribí por qué: le llega al vendedor. Nada se aprueba solo.</div></div>';
 if(!P.length) return h+'<div class="svC"><div class="mu">✓ No hay bajas esperando.</div></div>';
 P.slice(0,60).forEach(function(x){ var i=L.indexOf(x);
  h+='<div class="svC"><div style="display:flex;gap:10px">'
   +(x.th?'<img src="'+svEsc(x.th)+'" loading="lazy" onclick="window.open(this.src)" style="width:96px;height:96px;object-fit:cover;border-radius:8px;flex:none;background:#eef1f4">':(x.t==='b27'?'<div class="mu" style="width:96px;height:96px;flex:none;border-radius:8px;background:#eef1f4;display:flex;align-items:center;justify-content:center;text-align:center;font-size:11px">'+(x.fid?'<button class="svB ch" style="font-size:11px" onclick="svAprFoto('+svA(x.fid)+')">📷 Ver</button>':'sin foto del local')+'</div>':''))
   +'<div style="flex:1"><div class="mu"><b style="color:var(--fg)">'+(x.t==='b27'?'Baja':'Perdido')+'</b> · '+svFc(x.f)+' · '+svEsc(x.v)+' '+svAprTag(x.f)+'</div><div style="font-size:15px;margin:3px 0"><b>'+svEsc(x.c||'')+'</b></div><div class="mu">'+svEsc(x.x||'')+'</div>'
   +(x.ll?'<div class="mu"><a href="https://www.google.com/maps?q='+x.ll[0]+','+x.ll[1]+'" target="_blank">📍 dónde estaba al cargarlo</a></div>':'')+'</div></div>'
   +(SVAPR_FOTO===x.fid && x.fid?'<div id="svAprImg" class="mu" style="margin-top:6px">Trayendo la foto…</div>':'')
   +'<div style="display:flex;gap:8px;margin-top:8px"><button class="svB pri" style="flex:1" onclick="svAprDec('+i+',1)">✅ Aprobar</button><button class="svB ch" style="flex:1" onclick="svAprDec('+i+',0)">❌ No vale</button></div></div>'; });
 if(P.length>60) h+='<div class="mu">Y '+(P.length-60)+' más.</div>';
 return h; }
function svAprDec(i, ok){ var x=((G.su&&G.su.apr)||[])[i], y=svYo(); if(!x||!y) return; var mo='';
 if(!ok){ mo=prompt('¿Por qué no vale? (lo ve el que lo cargó)',''); if(mo===null) return; }
 var id='apr-'+y.id+'-'+String(x.t)+'-'+String(x.r).replace(/[^A-Za-z0-9]/g,'').slice(-40);
 if(!svGuardarItem({id:id, k:'apr', f:svHoy(), t:x.t, ref:x.r, ok:ok?1:0, mo:String(mo||'').slice(0,120)})) svAviso('No pude guardarlo en el teléfono.'); else svAviso(ok?'Aprobado.':'Marcado como que no vale.');
 svPintar(); }
async function svAprFoto(id){ SVAPR_FOTO=id; svPintar();
 var pon=function(t){ var e=document.getElementById('svAprImg'); if(e) e.innerHTML=t; };
 try{ if(typeof firebase==='undefined') await preSDK(); try{ firebase.app(); }catch(e){ firebase.initializeApp(G.su.fb); } if(!firebase.auth().currentUser) await firebase.auth().signInAnonymously();
  var d=await firebase.firestore().collection('flotafotos').doc(id).get(); var f=d.exists?(d.data()||{}).f:'';
  if(f) pon('<img src="'+f+'" style="max-width:100%;border-radius:8px">'); else pon('No encontré la foto.');
 }catch(e){ pon('No se pudo traer la foto desde el teléfono. Mirala en la oficina (Puntos → Esquema 2027 → Fotos vendedores).'); } }

function svLista(k){ var I=svItems(); return Object.keys(I).map(function(z){ return I[z]; }).filter(function(x){ return x.k===k && !x.borr; })
 .sort(function(a,b){ return String(b.f||'').localeCompare(String(a.f||'')) || ((+b.rev||0)-(+a.rev||0)); }); }
function svNuevoId(k){ return k+'-'+quien+'-'+Date.now().toString(36)+Math.random().toString(36).slice(2,5); }
function svGuardarItem(it){ var y=svYo(); if(!y) return 0;
 it.rev=Date.now(); it.by=y.id; it.byn=y.nom; it.ts=new Date().toISOString();
 var L=svLoc(); L[it.id]=it; if(!svLsSet('sv_db_'+quien, L)) return 0;
 var P=svPend(); if(P.indexOf(it.id)<0) P.push(it.id); svLsSet('sv_pend_'+quien, P);
 setTimeout(function(){ svVaciar(0); }, 300); return 1; }
function svBorr(){ if(SV.ed && SV.ed.k!=='ruta') svLsSet('sv_borr_'+quien, SV.ed); if(SV.ed && SV.ed.k==='coa') svBarra(); }
function svSucio(){ return SV.ed && SV.ed.k!=='ruta'; }
function svBorrSacar(){ try{ localStorage.removeItem('sv_borr_'+quien); }catch(e){} }
function svPers(){ var o=[], vis={}; function a(n){ n=String(n||'').trim(); if(n && !vis[n.toUpperCase()]){ vis[n.toUpperCase()]=1; o.push(n); } }
 ((G.su&&G.su.q)||[]).forEach(function(q){ a(q[1]); }); ((G.su&&G.su.pers)||[]).forEach(a);
 ((G.su&&G.su.vs)||[]).forEach(function(v){ a(v.nom); }); ((G.su&&G.su.rep)||[]).forEach(a); return o; }
function svVend(id){ var l=(G.su&&G.su.vs)||[]; for(var i=0;i<l.length;i++) if(String(l[i].id)===String(id)) return l[i]; return null; }

/* ---------- archivos (audios, fotos, PDF): esperan en IndexedDB ---------- */
/* 4.02: [stated] 22/12/2026 «no puedo perder las fotos»: si el teléfono corta la conexión con la base (la app quedó atrás),
   se vuelve a abrir; y un archivo que no se pudo LEER no se da por perdido: queda para el próximo intento. */
function svDB(){ if(SVDB) return SVDB; SVDB=new Promise(function(res,rej){ var r=indexedDB.open('sv_arch',1);
 r.onupgradeneeded=function(){ r.result.createObjectStore('f'); }; r.onsuccess=function(){ var d=r.result; try{ d.onclose=function(){ SVDB=null; }; d.onversionchange=function(){ try{ d.close(); }catch(e){} SVDB=null; }; }catch(e){} res(d); }; r.onerror=function(){ SVDB=null; rej(r.error); }; }); return SVDB; }
function svOlvidar(){ var p=SVDB; SVDB=null; try{ if(p) p.then(function(d){ try{ d.close(); }catch(e){} }, function(){}); }catch(e){} }
try{ document.addEventListener('visibilitychange', function(){ if(document.visibilityState==='visible') svOlvidar(); }); window.addEventListener('pageshow', function(){ svOlvidar(); }); }catch(e){}
async function svPut1(k,b){ var db=await svDB(); return new Promise(function(res,rej){ var t=db.transaction('f','readwrite'); t.objectStore('f').put(b,k); t.oncomplete=function(){ res(1); }; t.onerror=function(){ rej(t.error); }; t.onabort=function(){ rej(t.error); }; }); }
async function svPut(k,b){ try{ return await svPut1(k,b); }catch(e){ svOlvidar(); return await svPut1(k,b); } }
async function svGet1(k){ var db=await svDB(); return await new Promise(function(res,rej){ var q=db.transaction('f').objectStore('f').get(k); q.onsuccess=function(){ res({st:q.result?'ok':'no', b:q.result||null}); }; q.onerror=function(){ rej(q.error); }; }); }
async function svGet2(k){ for(var i=0;i<3;i++){ try{ return await svGet1(k); }catch(e){ svOlvidar(); await new Promise(function(r){ setTimeout(r, 300*(i+1)); }); } } return {st:'err', b:null}; }
async function svGet(k){ return (await svGet2(k)).b; }
async function svDel(k){ try{ var db=await svDB(); db.transaction('f','readwrite').objectStore('f').delete(k); }catch(e){} }
async function svKeys(){ try{ var db=await svDB(); return await new Promise(function(res){ var q=db.transaction('f').objectStore('f').getAllKeys(); q.onsuccess=function(){ res(q.result||[]); }; q.onerror=function(){ res([]); }; }); }catch(e){ return []; } }
function svExt(t,n){ var m=String(n||'').match(/\.([A-Za-z0-9]{2,5})$/); if(m) return m[1].toLowerCase();
 t=String(t||''); if(/mp4|m4a|aac/.test(t)) return 'm4a'; if(/webm/.test(t)) return 'webm'; if(/ogg/.test(t)) return 'ogg'; if(/mpeg|mp3/.test(t)) return 'mp3'; if(/wav/.test(t)) return 'wav'; if(/pdf/.test(t)) return 'pdf'; if(/png/.test(t)) return 'png'; return 'jpg'; }
async function svAgregarArch(inp){ if(!SV.ed) return; var fs=[].slice.call(inp.files||[]); inp.value='';
 for(var i=0;i<fs.length;i++){ var f=fs[i], b=f, t=f.type||'';
  var nm=String(f.name||'');
  try{ if(/^image\//.test(t) && !/gif|svg/.test(t) && typeof punAchicar==='function'){ b=await punAchicar(f); t='image/jpeg'; nm=nm.replace(/\.[A-Za-z0-9]{2,5}$/,'')+'.jpg'; } }catch(e){ b=f; }
  if(b.size>80*1024*1024){ svAviso(f.name+': pesa más de 80 MB, no entra.'); continue; }
  var k='a_'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
  try{ await svPut(k,b); }catch(e){ svAviso('No pude guardar el archivo en el teléfono: '+((e&&e.message)||e)); continue; }
  (SV.ed.ar=SV.ed.ar||[]).push({k:k, n:String(nm||('archivo.'+svExt(t))).slice(-80), t:t, sz:b.size}); }
 svBorr(); svPintar(); }
function svArchHtml(ar, edit){ ar=ar||[]; if(!ar.length) return '';
 return ar.map(function(a,i){ var au=/^audio\//.test(a.t||'')||/^video\/(webm|mp4)/.test(a.t||''), img=/^image\//.test(a.t||'');
  var est=a.r ? '<span class="mu">✔ en la oficina</span>' : '<span class="mu" style="color:#b4342a">⏳ todavía en el teléfono</span>';
  var vd=/^video\//.test(a.t||'') && !/webm/.test(a.t||'');
  return '<div class="svAu"><div style="font-size:24px">'+(vd?'🎬':(au?'🎙':(img?'🖼':'📎')))+'</div><div class="w"><b>'+svEsc(a.n||'archivo')+'</b>'
   +(a.du?' · '+Math.round(a.du/60)+' min':'')+(a.sz?' · '+(a.sz/1048576).toFixed(1)+' MB':'')+'<br>'+est
   +'<div id="svv_'+svEsc(a.k)+'" data-k="'+svEsc(a.k)+'" data-t="'+svEsc(a.t||'')+'" class="svVer"></div></div>'
   +'<button class="svB ch" onclick="svCompartir('+svA(a.k)+','+svA(a.n||'')+','+svA(a.t||'')+')">Compartir</button>'
   +(edit && !a.r ? '<button class="svB ch" onclick="svSacarArch('+i+')">✕</button>' : '')+'</div>'; }).join(''); }
function svSacarArch(i){ if(!SV.ed||!SV.ed.ar) return; if(!confirm('¿Sacar este archivo de la minuta?')) return; SV.ed.ar.splice(i,1); svBorr(); svPintar(); }
async function svDespues(){ var L=document.querySelectorAll('.svVer'); for(var i=0;i<L.length;i++){ var d=L[i]; if(d._ok) continue; d._ok=1;
  var b=await svGet(d.getAttribute('data-k')); if(!b){ d.innerHTML='<span class="mu">(el archivo no está en este teléfono)</span>'; continue; }
  var u=URL.createObjectURL(b), t=d.getAttribute('data-t');
  if(/^image\//.test(t)) d.innerHTML='<img class="svFoto" src="'+u+'">'; else if(/^video\//.test(t) && !/webm/.test(t)) d.innerHTML='<video controls playsinline preload="metadata" src="'+u+'" style="max-width:100%;max-height:260px;border-radius:8px"></video>';   /* 4.33 */
  else if(/^audio\/|^video\//.test(t)) d.innerHTML='<audio controls preload="metadata" src="'+u+'"></audio>'; } }
async function svCompartir(k,n,t){ var b=await svGet(k); if(!b){ svAviso('El archivo no está en este teléfono.'); return; }
 try{ var f=new File([b], n||('archivo.'+svExt(t)), {type:t||b.type}); if(navigator.canShare && navigator.canShare({files:[f]})){ await navigator.share({files:[f], title:n}); return; } }catch(e){ if(e && e.name==='AbortError') return; }
 var a=document.createElement('a'); a.href=URL.createObjectURL(b); a.download=n||'archivo'; document.body.appendChild(a); a.click(); setTimeout(function(){ a.remove(); },500); }

/* ---------- el viaje a la oficina ---------- */
async function svVaciar(manual){
 if(SVSUB) return; var P=svPend();
 if(!P.length){ if(manual) svAviso('No hay nada sin mandar.'); return; }
 if(svPrevia() || !G.su || typeof punSDK!=='function'){ if(manual) svAviso('Esto es la vista previa de la oficina: desde acá no se manda.'); return; }
 SVSUB=1; var hechas=0, err='', errA='';
 try{
  await punSDK();
  try{ firebase.app(); }catch(e){ firebase.initializeApp(G.su.fb); }
  if(!firebase.auth().currentUser) await firebase.auth().signInAnonymously();
  var st=firebase.storage(), L=svLoc(), quedan=[];
  for(var i=0;i<P.length;i++){ var id=P[i], it=L[id]; if(!it) continue;
   var cambio=0, faltan=0;
   for(var j=0;j<(it.ar||[]).length;j++){ var a=it.ar[j]; if(a.r) continue;
    var _g=await svGet2(a.k), b=_g.b; if(!b){ if(_g.st==='err'){ faltan++; errA='no se pudo leer del teléfono'; continue; } a.perd=1; continue; }
    var ruta='sup/'+it.k+'/'+String(it.f||svHoy())+'-'+String(quien).replace(/[^A-Za-z0-9]+/g,'')+'-'+a.k.slice(-8)+'.'+svExt(a.t,a.n);
    try{ await st.ref(ruta).put(b,{contentType:(a.t||b.type||'application/octet-stream')}); a.r=ruta; cambio=1; }
    catch(e){ faltan++; errA=String((e&&(e.code||e.message))||e); } }
   var rev0=+it.rev||0; if(cambio){ it.rev=Date.now(); }
   if(it._env!==it.rev){
    var o={}; Object.keys(it).forEach(function(z){ if(z.charAt(0)!=='_') o[z]=it[z]; });
    var js=JSON.stringify({tipo:'sup', it:o}), by=new TextEncoder().encode(js), s2='';
    if(by.length>140000) throw new Error('lo cargado es demasiado largo para un envío ('+Math.round(by.length/1000)+' KB): acortá las notas');
    for(var z=0;z<by.length;z++) s2+=String.fromCharCode(by[z]);
    await firebase.firestore().collection(G.su.col).doc(it.id+'-'+Number(it.rev).toString(36)).set({v:String(G.su.vnum), b:btoa(s2), nf:0, estado:'nuevo',
      ts:firebase.firestore.FieldValue.serverTimestamp(), fecha_carga:new Date().toISOString()});
    it._env=it.rev; hechas++; }
   var C2=svLoc(), cu=C2[id];
   if(cu && (+cu.rev||0)>rev0 && cu.rev!==it.rev){ (cu.ar||[]).forEach(function(a){ (it.ar||[]).forEach(function(b){ if(b.k===a.k && b.r) a.r=b.r; }); }); faltan=faltan||1; }
   else C2[id]=it;
   svLsSet('sv_db_'+quien, C2);
   if(faltan) quedan.push(id); }
  svLsSet('sv_pend_'+quien, quedan.concat(svPend().filter(function(x){ return P.indexOf(x)<0; })));
 }catch(e){ err=String((e&&(e.code||e.message))||e); }
 SVSUB=0; try{ if(SVPANT && !SV.ed) svPintar(); }catch(e){}
 if(manual){ if(err) svAviso('⚠ Todavía no salió: '+err+'. Queda guardado y sale solo cuando haya señal.');
  else if(errA) svAviso('✅ Lo escrito llegó a la oficina. ⚠ Los audios o fotos todavía no suben ('+errA+'): quedan en el teléfono y se reintentan solos. Si sigue así, avisale a la oficina (falta la regla de Storage «sup»).');
  else svAviso(hechas?'✅ Llegó a la oficina.':'Ya estaba todo en la oficina.'); }
}
try{ window.addEventListener('online', function(){ setTimeout(function(){ if(svYo()) svVaciar(0); }, 2500); }); }catch(e){}
try{ setTimeout(function(){ if(svYo() && svPend().length) svVaciar(0); }, 11000); }catch(e){}
try{ setInterval(function(){ if(document.visibilityState==='visible' && svYo() && svPend().length) svVaciar(0); }, 150000); }catch(e){}

/* ---------- dictado (el navegador lo pasa a texto en vivo) ---------- */
function svDictar(id, btn){
 var SR=window.SpeechRecognition||window.webkitSpeechRecognition;
 if(!SR){ svAviso('Este navegador no tiene dictado. Usá el micrófono del teclado del teléfono.'); return; }
 if(SVDIC){ try{ SVDIC.stop(); }catch(e){} return; }
 var ta=document.getElementById(id); if(!ta) return; var base=ta.value?ta.value.replace(/\s*$/,' '):'';
 SVDIC=new SR(); SVDIC.lang='es-AR'; SVDIC.continuous=true; SVDIC.interimResults=true;
 SVDIC.onresult=function(e){ var s=''; for(var i=0;i<e.results.length;i++) s+=e.results[i][0].transcript; ta.value=base+s; try{ ta.dispatchEvent(new Event('input')); }catch(x){} };
 SVDIC.onend=function(){ SVDIC=null; btn.className=''; }; SVDIC.onerror=function(){ SVDIC=null; btn.className=''; };
 btn.className='rec'; try{ SVDIC.start(); }catch(e){ SVDIC=null; btn.className=''; } }
function svTA(id, val, campo, ph, filas){ return '<div class="svMic"><textarea class="svQ" id="'+id+'" rows="'+(filas||3)+'" placeholder="'+svEsc(ph||'')+'" oninput="'+campo+'=this.value;svBorr()">'+svEsc(val||'')+'</textarea><button type="button" title="Dictar" onclick="svDictar(\''+id+'\',this)">🎤</button></div>'; }

/* ---------- la grabacion de la reunion ---------- */
async function svGrabar(){
 if(SVREC) return;
 if(!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || !window.MediaRecorder){ svAviso('Este teléfono no deja grabar desde la app. Grabá con el grabador del teléfono y después tocá «Subir un audio ya grabado».'); return; }
 var st; try{ st=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true, noiseSuppression:true}}); }
 catch(e){ svAviso('No me dejaron usar el micrófono ('+((e&&e.name)||e)+'). Hay que permitirlo en el navegador.'); return; }
 var mt=['audio/webm;codecs=opus','audio/mp4','audio/webm','audio/ogg;codecs=opus'].filter(function(x){ try{ return MediaRecorder.isTypeSupported(x); }catch(e){ return false; } })[0]||'';
 var mr; try{ mr=new MediaRecorder(st, mt?{mimeType:mt, audioBitsPerSecond:32000}:{}); }catch(e){ mr=new MediaRecorder(st); }
 var t0=Date.now(); SVREC={mr:mr, st:st, t0:t0, n:0, mt:mr.mimeType||mt||'audio/webm', pre:'rec_'+t0+'_'};
 svLsSet('sv_rec_'+quien, {pre:SVREC.pre, mt:SVREC.mt, t0:t0, tt:SV.g?SV.g.tt:'E'});
 mr.ondataavailable=function(e){ if(e.data && e.data.size && SVREC){ var n=SVREC.n++; svPut(SVREC.pre+String(n).padStart(5,'0'), e.data)['catch'](function(){}); } };
 mr.onstop=function(){ svRecFin(); };
 mr.start(10000);
 try{ if(navigator.wakeLock) SVWL=await navigator.wakeLock.request('screen'); }catch(e){}
 SVTIM=setInterval(function(){ var el=document.getElementById('svReloj'); if(el && SVREC){ var s=Math.floor((Date.now()-SVREC.t0)/1000); el.textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0'); } }, 1000);
 svPintar(); }
function svParar(){ if(!SVREC) return; try{ SVREC.mr.stop(); }catch(e){ svRecFin(); } }
async function svJuntar(pre, mt){ var ks=(await svKeys()).filter(function(k){ return String(k).indexOf(pre)===0; }).sort(), partes=[];
 for(var i=0;i<ks.length;i++){ var b=await svGet(ks[i]); if(b) partes.push(b); }
 return {b:partes.length?new Blob(partes,{type:mt}):null, ks:ks}; }
async function svRecFin(){ var R=SVREC; if(!R) return; SVREC=null; clearInterval(SVTIM);
 try{ R.st.getTracks().forEach(function(t){ t.stop(); }); }catch(e){} try{ if(SVWL){ SVWL.release(); SVWL=null; } }catch(e){}
 await new Promise(function(r){ setTimeout(r, 400); });
 var J=await svJuntar(R.pre, R.mt); if(!J.b){ svAviso('La grabación quedó vacía.'); try{ localStorage.removeItem('sv_rec_'+quien); }catch(e){} svPintar(); return; }
 await svGrabFin(J.b, R.mt, Math.round((Date.now()-R.t0)/1000), 'reunion-'+svHoy()+'.'+svExt(R.mt));
 J.ks.forEach(function(k){ svDel(k); }); try{ localStorage.removeItem('sv_rec_'+quien); }catch(e){} }
async function svGrabFin(b, mt, du, nom){ var k='a_'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
 try{ await svPut(k, b); }catch(e){ svAviso('No pude guardar la grabación en el teléfono: '+((e&&e.message)||e)); return; }
 var y=svYo(), tt=(SV.g&&SV.g.tt)||'E';
 SV.g={fin:1, tt:tt, a:{k:k, n:nom, t:mt||b.type||'audio/webm', sz:b.size, du:du}, p:y?[y.nom]:[], nota:''}; SV.t='U'; svPintar(); }
async function svSubirAudio(inp){ var f=inp.files&&inp.files[0]; inp.value=''; if(!f) return;
 if(f.size>80*1024*1024){ svAviso('El audio pesa más de 80 MB, no entra.'); return; }
 var du=0; try{ du=await new Promise(function(res){ var a=new Audio(); a.preload='metadata'; a.onloadedmetadata=function(){ res(isFinite(a.duration)?Math.round(a.duration):0); }; a.onerror=function(){ res(0); }; a.src=URL.createObjectURL(f); }); }catch(e){}
 await svGrabFin(f, f.type||'audio/mp4', du, String(f.name||'audio')); }
async function svRecRecuperar(){ var r=svLs('sv_rec_'+quien, null); if(!r) return;
 var J=await svJuntar(r.pre, r.mt); if(!J.b){ svAviso('No quedó nada de esa grabación.'); try{ localStorage.removeItem('sv_rec_'+quien); }catch(e){} svPintar(); return; }
 SV.g={tt:r.tt||'E'}; await svGrabFin(J.b, r.mt, J.ks.length*10, 'reunion-recuperada-'+svHoy()+'.'+svExt(r.mt));
 J.ks.forEach(function(k){ svDel(k); }); try{ localStorage.removeItem('sv_rec_'+quien); }catch(e){} }
function svGrabGuardar(){ var g=SV.g; if(!g||!g.a) return; var esCap=(g.tt==='CAP');
 var it= esCap ? svCapNueva() : svReuNueva(g.tt);
 it.ar=[g.a]; if(esCap){ it.as=(g.p||[]).slice(); it.nt=g.nota||''; } else { it.p=(g.p||[]).slice(); it.nt=g.nota||''; }
 if(!svGuardarItem(it)) return; SV.g=null;
 if(esCap){ SV.t='C'; SV.ed=svCopia(it); } else { SV.t='U'; SV.tt=it.tt; SV.ed=svCopia(it); }
 svAviso('Guardada. Completá la minuta cuando puedas.'); pintar(); window.scrollTo(0,0); }
function svGrabHtml(){ var g=SV.g||{}, h='';
 if(SVREC){ return '<div class="svC"><h2>🎙 Grabando…</h2><div class="svBig"><div id="svReloj" style="font-size:44px;font-weight:900;color:#b4342a">0:00</div>'
   +'<span class="mu">'+svEsc(g.tt==='CAP'?'Capacitación':(SV_TIPOS[g.tt]||SV_TIPOS.E)[0])+'</span><button class="svB" style="font-size:19px;padding:13px 24px;margin-top:10px" onclick="svParar()">■ Terminar</button></div>'
   +'<div class="svTip">Dejá el teléfono en el medio de la mesa y <b>con la pantalla prendida</b>: la app le pide que no se apague, pero si se bloquea o cambiás de aplicación el teléfono corta la grabación. Lo grabado hasta ahí no se pierde.</div></div>'; }
 if(g.fin){ var P=svPers();
  h='<div class="svC"><h2>✓ Grabación guardada</h2>'+svArchHtml([g.a])+'<label>¿Qué fue?</label><select class="svQ" onchange="SV.g.tt=this.value">'
   +Object.keys(SV_TIPOS).map(function(k){ return '<option value="'+k+'"'+(g.tt===k?' selected':'')+'>Reunión · '+svEsc(SV_TIPOS[k][0])+'</option>'; }).join('')
   +'<option value="CAP"'+(g.tt==='CAP'?' selected':'')+'>Capacitación</option></select>'
   +'<label>Quiénes estuvieron (tocá para marcar)</label>'+P.map(function(p){ return '<span class="svCh'+((g.p||[]).indexOf(p)>=0?' on':'')+'" onclick="svTgl(SV.g.p,'+svA(p)+')">'+svEsc(p)+'</span>'; }).join('')
   +'<label>Nota rápida (opcional)</label><div class="svMic"><textarea class="svQ" id="svGn" rows="3" oninput="SV.g.nota=this.value">'+svEsc(g.nota||'')+'</textarea><button type="button" onclick="svDictar(\'svGn\',this)">🎤</button></div>'
   +'<button class="svB ok" style="width:100%;margin-top:12px;font-size:18px;padding:13px" onclick="svGrabGuardar()">Guardar</button>'
   +'<div class="mu" style="margin-top:8px">El audio sube a la oficina cuando haya señal. Allá se puede pasar a texto para armar la minuta.</div></div>';
  return h; }
 h='<div class="svC"><h2>🎙 Grabar reunión</h2><label>¿Qué reunión es?</label><select class="svQ" onchange="SV.g.tt=this.value">'
  +Object.keys(SV_TIPOS).map(function(k){ return '<option value="'+k+'"'+(g.tt===k?' selected':'')+'>'+svEsc(SV_TIPOS[k][0])+'</option>'; }).join('')
  +'<option value="CAP"'+(g.tt==='CAP'?' selected':'')+'>Capacitación</option></select>'
  +'<div class="svBig"><button class="svRecB" onclick="svGrabar()">●</button><b>Tocá para grabar</b><span class="mu">Avisá al empezar que se graba, sobre todo si está la gente de Branca.</span></div>'
  +'<label>¿Ya la grabaste con el grabador del teléfono?</label><label class="svB" style="display:inline-block;color:var(--fg)">📎 Subir un audio ya grabado<input type="file" accept="audio/*,video/mp4,.m4a,.mp3,.ogg,.opus,.wav" style="display:none" onchange="svSubirAudio(this)"></label>'
  +'<div class="svTip">El grabador del teléfono sigue grabando con la pantalla apagada; esta app no. Para una reunión larga conviene el grabador y después subir el archivo acá.</div>'
  +'<button class="svB" style="margin-top:10px" onclick="SV.g=null;svPintar()">Cancelar</button></div>';
 return h; }
function svTgl(arr, p){ if(!arr) return; var i=arr.indexOf(p); if(i>=0) arr.splice(i,1); else arr.push(p); svBorr(); svPintar(); }

/* ---------- reuniones ---------- */
function svReuNueva(tt){ return {id:svNuevoId('reu'), k:'reu', tt:tt||'E', f:svHoy(), p:[], nt:'', temas:[], ar:[]}; }
function svVencido(t){ return t.v && t.v<svHoy() && t.e!=='C' && t.e!=='X'; }
function svStHtml(e){ var s=SV_EST.filter(function(z){ return z[0]===e; })[0]||SV_EST[0]; return '<span class="svSt '+s[2]+'">'+s[1]+'</span>'; }
function svEstSel(val, on){ return '<select class="svQ" onchange="'+on+'">'+SV_EST.map(function(s){ return '<option value="'+s[0]+'"'+(val===s[0]?' selected':'')+'>'+s[1]+'</option>'; }).join('')+'</select>'; }
function svReuAbrir(id){ var I=svItems(); if(!I[id]) return; SV.ed=svCopia(I[id]); SV.tt=SV.ed.tt; pintar(); window.scrollTo(0,0); }
function svReuGuardar(){ var e=SV.ed; if(!e) return; if(!e.f){ svAviso('Falta la fecha.'); return; }
 e.temas=(e.temas||[]).filter(function(t){ return String(t.t||'').trim(); }).map(function(t){ delete t.nu; return t; });
 if(!svGuardarItem(e)) return; svBorrSacar(); SV.ed=null; svAviso('Guardada.'); svPintar(); }
function svTemaViejo(id, i, e){ var I=svItems(), it=I[id]; if(!it || !it.temas || !it.temas[i]) return; it=svCopia(it); it.temas[i].e=e; it.temas[i].fe=svHoy(); svGuardarItem(it); svPintar(); }
function svSacar(id){ var I=svItems(), it=I[id]; if(!it) return;
 var w=prompt('Esto saca «'+(it.k==='reu'?'la reunión del ':(it.k==='cap'?'la capacitación del ':(it.k==='coa'?'el coaching del ':'la ruta revisada del ')))+svFc(it.f)+'» de la lista. En la oficina queda guardada y se puede recuperar.\n\nPara seguir escribí SACAR');
 if(String(w||'').trim().toUpperCase()!=='SACAR') return;
 if(!confirm('¿Seguro? Se saca de la lista de todos los supervisores.')) return;
 it=svCopia(it); it.borr=svHoy(); svGuardarItem(it); svBorrSacar(); SV.ed=null; svPintar(); }
function svReuniones(){
 if(SV.ed && SV.ed.k==='reu') SV.tt=SV.ed.tt;
 var tt=SV.tt||'E', T=SV_TIPOS[tt], L=svLista('reu').filter(function(r){ return r.tt===tt; }), anio=svHoy().slice(0,4);
 var tot=0, conc=0, canc=0, venc=0, ab=[];
 L.forEach(function(r){ (r.temas||[]).forEach(function(t,i){ tot++; if(t.e==='C') conc++; if(t.e==='X') canc++; if(svVencido(t)) venc++; if(t.e!=='C'&&t.e!=='X') ab.push({r:r, t:t, i:i}); }); });
 var h='<div class="svC"><div class="svSeg">'+Object.keys(SV_TIPOS).map(function(k){ return '<button class="'+(tt===k?'on':'')+'" onclick="if(svSucio()&&!confirm(\'Tenés una minuta sin guardar. ¿Salir igual? (queda el borrador)\'))return;SV.tt=\''+k+'\';SV.ed=null;svPintar()">'+SV_TIPOS[k][0]+'</button>'; }).join('')+'</div>'
  +'<div style="margin-top:8px"><span class="svCod'+(T[2]?'':' in')+'">'+(T[2]?T[1]+' · '+T[2]+' pts':'reunión interna')+'</span> <span class="mu">'+T[3]+'</span></div>'
  +'<div class="svK"><div><b>'+L.filter(function(r){ return String(r.f).slice(0,4)===anio; }).length+'</b><span>reuniones '+anio+'</span></div><div><b>'+ab.length+'</b><span>temas abiertos</span></div><div><b>'+conc+'</b><span>concluidos</span></div><div><b style="color:#b4342a">'+venc+'</b><span>vencidos</span></div><div><b>'+(tot-canc?Math.round(100*conc/(tot-canc))+'%':'—')+'</b><span>cumplimiento</span></div></div>'
  +'<button class="svB pri" onclick="SV.ed=svReuNueva(\''+tt+'\');svBorr();svPintar()">+ Nueva reunión</button> <button class="svB" onclick="SV.g={tt:\''+tt+'\'};svPintar()">🎙 Grabar reunión</button></div>';
 if(SV.ed && SV.ed.k==='reu') return h+svReuEditor(ab);
 h+='<div class="svC" style="padding:6px">'+(L.length?L.map(function(x){ var na=(x.temas||[]).filter(function(t){ return t.e!=='C'&&t.e!=='X'; }).length;
   return '<button class="svIt" onclick="svReuAbrir('+svA(x.id)+')"><b>'+svFc(x.f)+'</b>'+((x.ar||[]).some(function(a){ return /^audio|^video/.test(a.t||''); })?' 🎙':'')+(x.tx?' 📝':'')
    +'<div class="mu">'+(x.p||[]).length+' participantes · '+(x.temas||[]).length+' temas'+(na?' · '+na+' abiertos':'')+' · cargó '+svEsc(x.byn||x.by||'')+'</div></button>'; }).join('')
   :'<div class="mu" style="padding:10px">Ninguna todavía. Tocá «+ Nueva reunión».</div>')+'</div>';
 return h; }
function svReuEditor(ab){ var e=SV.ed, T=SV_TIPOS[e.tt], P=svPers(), I=svItems();
 (e.p||[]).forEach(function(p){ if(P.indexOf(p)<0) P.push(p); });
 var h='<div class="svC"><h2>Minuta · '+svEsc(T[0].toLowerCase())+'</h2>'
  +'<div class="svR"><div><label>Fecha en que se hizo</label><input class="svQ" type="date" value="'+svEsc(e.f)+'" onchange="SV.ed.f=this.value;svBorr()"></div></div>'
  +'<label>Participantes (tocá para marcar)</label>'+P.map(function(p){ return '<span class="svCh'+((e.p||[]).indexOf(p)>=0?' on':'')+'" onclick="svTgl(SV.ed.p,'+svA(p)+')">'+svEsc(p)+'</span>'; }).join('')
  +'<div style="display:flex;gap:6px;margin-top:6px"><input class="svQ" id="svOtro" placeholder="Otra persona (escribí el nombre)"><button class="svB ch" onclick="var v=document.getElementById(\'svOtro\').value.trim();if(v&&SV.ed.p.indexOf(v)<0){SV.ed.p.push(v);svBorr();svPintar();}">Agregar</button></div>'
  +'<label>Notas de la reunión</label>'+svTA('svNt', e.nt, 'SV.ed.nt', 'Qué se habló, acuerdos…', 5);
 if(e.tx) h+='<label>Transcripción (la cargó la oficina)</label><div class="svTip" style="white-space:pre-wrap;max-height:260px;overflow:auto">'+svEsc(e.tx)+'</div>';
 h+=svArchHtml(e.ar, 1)+'<label class="svB ch" style="display:inline-block;color:var(--fg);margin-top:8px">📎 Agregar foto, PDF o audio<input type="file" multiple accept="image/*,application/pdf,audio/*" style="display:none" onchange="svAgregarArch(this)"></label>';
 var viejos=(ab||[]).filter(function(x){ return x.r.id!==e.id; });
 if(viejos.length){ h+='<h3>Temas abiertos de reuniones anteriores</h3><div class="mu">Se cierran acá mismo: cambiá el estado y queda guardado.</div>'
  +viejos.map(function(x){ return '<div class="svTema"><b>'+svEsc(x.t.t)+'</b><div class="mu">de la reunión del '+svFc(x.r.f)+' · '+svEsc(x.t.r||'sin responsable')+(x.t.v?' · vence '+svFc(x.t.v):'')+(svVencido(x.t)?' <b style="color:#b4342a">vencido</b>':'')+'</div>'
   +'<div style="margin-top:6px;max-width:260px">'+svEstSel(x.t.e, 'svTemaViejo('+svA(x.r.id)+','+x.i+',this.value)')+'</div></div>'; }).join(''); }
 h+='<h3>Temas y compromisos de esta reunión</h3>';
 (e.temas||[]).forEach(function(t,i){ h+='<div class="svTema"><label style="margin-top:0">Tema '+(i+1)+'</label><textarea class="svQ" rows="2" oninput="SV.ed.temas['+i+'].t=this.value;svBorr()">'+svEsc(t.t)+'</textarea>'
   +'<div class="svR"><div><label>Responsable</label><input class="svQ" list="svDlP" value="'+svEsc(t.r||'')+'" oninput="SV.ed.temas['+i+'].r=this.value;svBorr()"></div>'
   +'<div><label>Vence</label><input class="svQ" type="date" value="'+svEsc(t.v||'')+'" onchange="SV.ed.temas['+i+'].v=this.value;svBorr()"></div>'
   +'<div><label>Estado</label>'+svEstSel(t.e||'P', 'SV.ed.temas['+i+'].e=this.value;svBorr()')+'</div></div>'
   +(t.nu?'<button class="svB ch" style="margin-top:6px" onclick="SV.ed.temas.splice('+i+',1);svBorr();svPintar()">✕ Quitar este tema</button>':'<div class="mu" style="margin-top:4px">Si ya no va, poné el estado «Cancelado».</div>')+'</div>'; });
 h+='<button class="svB" onclick="SV.ed.temas.push({t:\'\',r:\'\',v:\'\',e:\'P\',nu:1});svBorr();svPintar()">+ Tema</button>'
  +'<datalist id="svDlP">'+P.map(function(p){ return '<option value="'+svEsc(p)+'">'; }).join('')+'</datalist>'
  +'<div style="margin-top:14px"><button class="svB ok" style="font-size:17px;padding:12px 22px" onclick="svReuGuardar()">Guardar minuta</button> <button class="svB" onclick="if(confirm(\'¿Salir sin guardar los cambios?\')){SV.ed=null;svBorrSacar();svPintar();}">Cancelar</button></div>';
 if(I[e.id]) h+='<details style="margin-top:12px"><summary class="mu">Más opciones</summary><button class="svB ch" onclick="svSacar('+svA(e.id)+')">Sacar esta reunión de la lista…</button></details>';
 return h+'</div>'; }

/* ---------- capacitaciones ---------- */
function svCapNueva(){ var y=svYo(); return {id:svNuevoId('cap'), k:'cap', f:svHoy(), rb:SV_RUB[3][0], h:'1', tema:'', cp:y?y.nom:'', as:[], nt:'', ar:[]}; }
function svCapAbrir(id){ var I=svItems(); if(!I[id]) return; SV.ed=svCopia(I[id]); pintar(); window.scrollTo(0,0); }
function svCapGuardar(){ var e=SV.ed; if(!e) return; if(!e.f || !String(e.tema||'').trim()){ svAviso('Faltan la fecha o el tema.'); return; }
 if(!(e.as||[]).length && !confirm('No marcaste asistentes. ¿Guardar igual?')) return;
 if(!svGuardarItem(e)) return; svBorrSacar(); SV.ed=null; svAviso('Guardada.'); svPintar(); }
function svCapacit(){ var L=svLista('cap'), anio=svHoy().slice(0,4), La=L.filter(function(c){ return String(c.f).slice(0,4)===anio; });
 var pers={}; La.forEach(function(c){ (c.as||[]).forEach(function(a){ pers[a]=1; }); });
 var h='<div class="svC"><h2>Capacitaciones '+anio+'</h2><div class="svK"><div><b>'+La.length+'</b><span>capacitaciones</span></div><div><b>'+La.reduce(function(a,c){ return a+(c.as||[]).length; },0)+'</b><span>asistencias</span></div><div><b>'+Object.keys(pers).length+'</b><span>personas distintas</span></div><div><b>'+La.reduce(function(a,c){ return a+(parseFloat(String(c.h).replace(',','.'))||0); },0)+'</b><span>horas</span></div><div><b>'+SV_RUB.filter(function(r){ return !La.some(function(c){ return c.rb===r[0]; }); }).length+'</b><span>rubros sin respaldo</span></div></div>'
  +'<button class="svB pri" onclick="SV.ed=svCapNueva();svBorr();svPintar()">+ Nueva capacitación</button> <button class="svB" onclick="SV.g={tt:\'CAP\'};SV.t=\'U\';svPintar()">🎙 Grabarla</button></div>';
 if(SV.ed && SV.ed.k==='cap') return h+svCapEditor();
 h+='<div class="svC"><table><thead><tr><th>Rubro de la autoevaluación</th><th>Pts</th><th>Cant.</th><th>Última</th><th>Asist.</th></tr></thead><tbody>'
  +SV_RUB.map(function(r){ var n=La.filter(function(c){ return c.rb===r[0]; }); return '<tr><td><span class="svCod">'+r[0]+'</span> '+svEsc(r[1])+'</td><td>'+r[2]+'</td><td>'+n.length+'</td><td>'+(n.length?svFc(n[0].f):'<span style="color:#b4342a">—</span>')+'</td><td>'+n.reduce(function(a,c){ return a+(c.as||[]).length; },0)+'</td></tr>'; }).join('')+'</tbody></table></div>';
 h+='<div class="svC" style="padding:6px">'+(L.length?L.map(function(c){ var r=SV_RUB.filter(function(z){ return z[0]===c.rb; })[0];
   return '<button class="svIt" onclick="svCapAbrir('+svA(c.id)+')"><b>'+svFc(c.f)+' · '+svEsc(c.tema||'(sin tema)')+'</b><div class="mu">'+svEsc(r?r[0]+' '+r[1]:c.rb)+' · '+(c.as||[]).length+' asistentes · '+svEsc(c.h||'')+' h'+((c.ar||[]).length?' · 📎 '+c.ar.length:'')+'</div></button>'; }).join('')
   :'<div class="mu" style="padding:10px">Ninguna todavía.</div>')+'</div>';
 return h; }
function svCapEditor(){ var e=SV.ed, P=svPers(), I=svItems(); (e.as||[]).forEach(function(p){ if(P.indexOf(p)<0) P.push(p); });
 return '<div class="svC"><h2>Minuta de capacitación</h2><div class="svR"><div><label>Fecha</label><input class="svQ" type="date" value="'+svEsc(e.f)+'" onchange="SV.ed.f=this.value;svBorr()"></div>'
  +'<div><label>Rubro</label><select class="svQ" onchange="SV.ed.rb=this.value;svBorr()">'+SV_RUB.map(function(r){ return '<option value="'+r[0]+'"'+(e.rb===r[0]?' selected':'')+'>'+r[0]+' · '+svEsc(r[1])+'</option>'; }).join('')+'</select></div>'
  +'<div><label>Horas</label><input class="svQ" inputmode="decimal" value="'+svEsc(e.h)+'" oninput="SV.ed.h=this.value;svBorr()"></div></div>'
  +'<label>Tema</label><input class="svQ" value="'+svEsc(e.tema)+'" placeholder="Ej.: Planogramas y punteras Branca" oninput="SV.ed.tema=this.value;svBorr()">'
  +'<label>Quién la dio</label><input class="svQ" list="svDlP" value="'+svEsc(e.cp)+'" oninput="SV.ed.cp=this.value;svBorr()">'
  +'<label>Asistentes (tocá para marcar)</label>'+P.map(function(p){ return '<span class="svCh'+((e.as||[]).indexOf(p)>=0?' on':'')+'" onclick="svTgl(SV.ed.as,'+svA(p)+')">'+svEsc(p)+'</span>'; }).join('')
  +'<div style="display:flex;gap:6px;margin-top:6px"><input class="svQ" id="svOtro" placeholder="Otra persona"><button class="svB ch" onclick="var v=document.getElementById(\'svOtro\').value.trim();if(v&&SV.ed.as.indexOf(v)<0){SV.ed.as.push(v);svBorr();svPintar();}">Agregar</button></div>'
  +'<label>Qué se vio / acuerdos</label>'+svTA('svCn', e.nt, 'SV.ed.nt', '', 4)
  +(e.tx?'<label>Transcripción (la cargó la oficina)</label><div class="svTip" style="white-space:pre-wrap;max-height:260px;overflow:auto">'+svEsc(e.tx)+'</div>':'')
  +'<label>Fotos, presentación o lista firmada</label>'+svArchHtml(e.ar,1)+'<label class="svB ch" style="display:inline-block;color:var(--fg)">📎 Agregar archivos<input type="file" multiple accept="image/*,application/pdf,audio/*" style="display:none" onchange="svAgregarArch(this)"></label>'
  +'<datalist id="svDlP">'+P.map(function(p){ return '<option value="'+svEsc(p)+'">'; }).join('')+'</datalist>'
  +'<div style="margin-top:14px"><button class="svB ok" style="font-size:17px;padding:12px 22px" onclick="svCapGuardar()">Guardar minuta</button> <button class="svB" onclick="if(confirm(\'¿Salir sin guardar los cambios?\')){SV.ed=null;svBorrSacar();svPintar();}">Cancelar</button></div>'
  +(I[e.id]?'<details style="margin-top:12px"><summary class="mu">Más opciones</summary><button class="svB ch" onclick="svSacar('+svA(e.id)+')">Sacar esta capacitación de la lista…</button></details>':'')+'</div>'; }

/* ---------- coaching (instructivo FBD) ---------- */
function svPregs(c){ var l=[]; (SV_PREG[c]||SV_PREG.OFF).forEach(function(b){ b[1].forEach(function(t){ l.push([b[0],t]); }); }); return l; }
function svPunt(c){ var si=0,no=0,na=0; (c.pdv||[]).forEach(function(p){ if(!p.c) return; Object.keys(p.r||{}).forEach(function(k){ var x=p.r[k]; if(x==='si') si++; else if(x==='no') no++; else if(x==='na') na++; }); });
 var ej=(si+no)?80*si/(si+no):0, n=(c.pdv||[]).filter(function(p){ return p.c; }).length;
 function ok(d){ return d && String(d.p||'').trim() && String(d.o||'').trim(); }
 var dev=n>5 ? (ok(c.d1)?10:0)+(ok(c.df)?10:0) : (ok(c.df)?20:0);
 return {si:si,no:no,na:na,ej:ej,dev:dev,tot:Math.round(ej+dev),n:n}; }
function svCol(p){ return p>=90?'v':(p>=70?'a':'r'); }
function svCoaNuevo(v){ var y=svYo(); return {id:svNuevoId('coa'), k:'coa', f:svHoy(), v:String(v||''), ruta:'', coach:y?y.nom:'', pdv:[{c:'',n:'',canal:'OFF',r:{},obs:''}], d1:{p:'',o:''}, df:{p:'',o:'',c:''}}; }
function svCoaAbrir(id){ var I=svItems(); if(!I[id]) return; SV.ed=svCopia(I[id]); pintar(); window.scrollTo(0,0); }
function svCoaCli(i, val){ var e=SV.ed, V=svVend(e.v), c=null; val=String(val||'');
 ((V&&V.cl)||[]).forEach(function(x){ if(!c && (String(x[1])===val || String(x[0])===val || (String(x[0])+' · '+x[1])===val)) c=x; });
 e.pdv[i].c=c?String(c[1]):val; e.pdv[i].n=c?String(c[0]):''; svBorr(); svPintar(); }
function svCoaCanal(i,x){ var p=SV.ed.pdv[i]; if(p.canal!==x){ p.canal=x; p.r={}; } svBorr(); svPintar(); }
function svCoaResp(i,j,x){ var r=SV.ed.pdv[i].r; r[j]=(r[j]===x?'':x); svBorr(); svPintar(); }
function svCoaGuardar(){ var e=SV.ed, s=svPunt(e); if(!e.v){ svAviso('Elegí el vendedor.'); return; } if(!s.n){ svAviso('Cargá al menos un punto de venta.'); return; }
 e.pts=s.tot; e.ej=Math.round(s.ej*10)/10; e.dev=s.dev; e.npdv=s.n; e.bim=svBim(e.f); var V=svVend(e.v); e.vn=V?V.nom:e.v;
 if(!svGuardarItem(e)) return; svBorrSacar(); SV.ed=null; svAviso('Guardado: '+s.tot+'%.'); svPintar(); }
function svCoaTexto(c){ var V=svVend(c.v);
 return 'Coaching '+svFc(c.f)+' · '+(V?V.nom:c.v)+'\nPuntaje: '+svPunt(c).tot+'%\n\nLo positivo:\n'+((c.df&&c.df.p)||(c.d1&&c.d1.p)||'-')+'\n\nPara mejorar:\n'+((c.df&&c.df.o)||(c.d1&&c.d1.o)||'-')+((c.df&&c.df.c)?'\n\nCompromisos:\n'+c.df.c:''); }
function svCoaCopiar(){ var t=svCoaTexto(SV.ed); try{ navigator.clipboard.writeText(t).then(function(){ svAviso('Copiado: pegalo en WhatsApp.'); }, function(){ prompt('Copialo de acá:', t); }); }catch(e){ prompt('Copialo de acá:', t); } }
function svCoaching(){
 var L=svLista('coa'), VS=(G.su&&G.su.vs)||[], anio=svHoy().slice(0,4), bh=svBim(svHoy());
 var h='<div class="svC"><h2>Coaching por vendedor y bimestre</h2><div class="mu">Meta: uno por vendedor por bimestre. Se hace en la calle, punto por punto.</div>'
  +'<div style="margin:10px 0"><select class="svQ" id="svCoaV" style="max-width:280px;display:inline-block"><option value="">Elegí el vendedor…</option>'+VS.map(function(v){ return '<option value="'+svEsc(v.id)+'">'+svEsc(v.nom)+' ('+svEsc(v.id)+')</option>'; }).join('')+'</select> '
  +'<button class="svB pri" onclick="var v=document.getElementById(\'svCoaV\').value;if(!v){svAviso(\'Elegí el vendedor.\');return;}SV.ed=svCoaNuevo(v);svBorr();svPintar();window.scrollTo(0,0)">+ Nuevo coaching</button></div></div>';
 if(SV.ed && SV.ed.k==='coa') return h+svCoaEditor();
 h+='<div class="svC"><table class="svBim"><thead><tr><th>Vendedor</th>'+[1,2,3,4,5,6].map(function(b){ return '<th style="text-align:center">B'+b+'</th>'; }).join('')+'</tr></thead><tbody>'
  +VS.map(function(v){ return '<tr><td><b>'+svEsc(v.nom)+'</b></td>'+[1,2,3,4,5,6].map(function(b){
    var l=L.filter(function(c){ return String(c.v)===String(v.id) && String(c.f).slice(0,4)===anio && svBim(c.f)===b; }), p=l.length?Math.max.apply(null,l.map(function(c){ return +c.pts||0; })):null;
    if(p==null) return '<td style="text-align:center;color:'+(b===bh?'#b4342a':'#b8c0bb')+'">'+(b===bh?'falta':(b<bh?'—':''))+'</td>';
    return '<td style="text-align:center"><b class="svPc'+svCol(p)+'">'+p+'%</b></td>'; }).join('')+'</tr>'; }).join('')+'</tbody></table></div>';
 h+='<div class="svC"><h2>Coachings guardados</h2>'+(L.length?L.map(function(c){ var V=svVend(c.v);
   return '<button class="svIt" onclick="svCoaAbrir('+svA(c.id)+')"><span class="svBdg '+svCol(+c.pts||0)+'" style="float:right">'+(+c.pts||0)+'%</span><b>'+svEsc(V?V.nom:(c.vn||c.v))+'</b><div class="mu">'+svFc(c.f)+' · '+(c.npdv||0)+' PDV · coach '+svEsc(c.coach||c.byn||'')+'</div></button>'; }).join('')
   :'<div class="mu">Todavía ninguno.</div>')+'</div>';
 return h; }
function svCoaEditor(){ var e=SV.ed, V=svVend(e.v), I=svItems(), s=svPunt(e);
 var h='<div class="svC"><h2>Coaching · '+svEsc(V?V.nom:e.v)+'</h2><div class="mu"><b style="color:var(--fg)">'+svBimTxt(e.f)+'</b> · sale solo de la fecha</div>'
  +'<div class="svR"><div><label>Fecha</label><input class="svQ" type="date" value="'+svEsc(e.f)+'" onchange="SV.ed.f=this.value;svBorr();svPintar()"></div>'
  +'<div><label>Ruta / zona</label><input class="svQ" value="'+svEsc(e.ruta)+'" oninput="SV.ed.ruta=this.value;svBorr()"></div>'
  +'<div><label>Coach</label><input class="svQ" value="'+svEsc(e.coach)+'" readonly style="background:#f4f6f5"></div></div>'
  +'<div class="mu" style="margin-top:8px">En cada punto: OFF evalúa Gestión del PDV + POP liviano; ON evalúa Gestión del PdC + POP pesado. N/A no suma ni resta.</div></div>';
 try{ h+=svAqHtml(e); }catch(eA){}
 (e.pdv||[]).forEach(function(p,i){
  h+='<div class="svPdv"><div class="svPdvH"><div class="svNum">'+(i+1)+'</div><input class="svQ" list="svDlC" placeholder="Cliente / punto de venta" value="'+svEsc(p.c)+'" onchange="svCoaCli('+i+',this.value)">'
   +'<div class="svCan"><button class="'+(p.canal==='OFF'?'on':'')+'" onclick="svCoaCanal('+i+',\'OFF\')">OFF</button><button class="'+(p.canal==='ON'?'on':'')+'" onclick="svCoaCanal('+i+',\'ON\')">ON</button></div></div>'
   +(p.n?'<div class="mu" style="margin:4px 0 0 38px">Cliente '+svEsc(p.n)+'</div>':'');
  var last='';
  svPregs(p.canal).forEach(function(q,j){ if(q[0]!==last){ h+='<div class="svBlk">'+svEsc(q[0])+'</div>'; last=q[0]; } var r=(p.r||{})[j]||'';
   h+='<div class="svPr"><span>'+svEsc(q[1])+'</span><div class="svSN">'+['si','no','na'].map(function(x){ return '<button class="'+x+(r===x?' on':'')+'" onclick="svCoaResp('+i+','+j+',\''+x+'\')">'+(x==='na'?'N/A':x.toUpperCase())+'</button>'; }).join('')+'</div></div>'; });
  h+='<label>Observaciones de este punto</label><textarea class="svQ" rows="2" oninput="SV.ed.pdv['+i+'].obs=this.value;svBorr()">'+svEsc(p.obs)+'</textarea>'
   +((!p.c && (e.pdv.length>1))?'<button class="svB ch" onclick="SV.ed.pdv.splice('+i+',1);svBorr();svPintar()">✕ Quitar este punto</button>':'')+'</div>';
  if(i===4) h+=svDevHtml('d1','Devolución 1 · a mitad del recorrido','10 pts');
 });
 if(e.pdv.length<10) h+='<button class="svB" onclick="SV.ed.pdv.push({c:\'\',n:\'\',canal:\'OFF\',r:{},obs:\'\'});svBorr();svPintar()">+ Agregar punto de venta ('+e.pdv.length+'/10)</button>';
 if(e.pdv.length<5) h+='<div class="mu" style="margin:6px 4px 10px">La Devolución 1 aparece al llegar al 5.º punto de venta.</div>';
 h+=svDevHtml('df','Devolución final · cierre del coaching', s.n>5?'10 pts':'20 pts', 1)
  +'<button class="svB" onclick="svCoaCopiar()">📋 Copiar devolución para WhatsApp</button> <button class="svB" onclick="if(confirm(\'¿Salir sin guardar? El borrador queda en el teléfono.\')){SV.ed=null;svPintar();}">Salir</button>'
  +(I[e.id]?'<details style="margin-top:12px"><summary class="mu">Más opciones</summary><button class="svB ch" onclick="svSacar('+svA(e.id)+')">Sacar este coaching de la lista…</button></details>':'')
  +'<datalist id="svDlC">'+((V&&V.cl)||[]).map(function(c){ return '<option value="'+svEsc(c[1])+'">'+svEsc(c[0])+'</option>'; }).join('')+'</datalist>'
  +'<div style="height:70px"></div><div class="svBar" id="svBar">'+svBarHtml(s)+'</div>';
 return h; }
function svBarHtml(s){ return '<div class="pc svPc'+svCol(s.tot)+'">'+s.tot+'%</div><div class="tx">Ejecución en PDV: <b>'+s.ej.toFixed(1)+'</b>/80 · '+s.si+' SI · '+s.no+' NO · '+s.na+' N/A<br>Devoluciones: <b>'+s.dev+'</b>/20 · '+s.n+' PDV</div><button class="svB ok" onclick="svCoaGuardar()">Guardar</button>'; }
function svBarra(){ var b=document.getElementById('svBar'); if(b && SV.ed && SV.ed.k==='coa') b.innerHTML=svBarHtml(svPunt(SV.ed)); }
function svDevHtml(k,t,pts,fin){ var d=SV.ed[k]||{};
 return '<div class="svDev"><span class="svPill">'+pts+'</span><h3>⚑ '+t+'</h3><label>Aspectos positivos</label>'+svTA('svD'+k+'p', d.p, 'SV.ed.'+k+'.p', '', 3)
  +'<label>Oportunidades de mejora</label>'+svTA('svD'+k+'o', d.o, 'SV.ed.'+k+'.o', fin?'¿Corrigió lo marcado en la Devolución 1? ¿Qué sigue pendiente?':'2 o 3 cosas concretas', 3)
  +(fin?'<label>Compromisos hasta el próximo coaching (opcional)</label>'+svTA('svDfc', d.c, 'SV.ed.df.c', '', 2):'')
  +'</div>'; }

/* ---------- ruta del dia revisada (1.1.11.03) ---------- */
function svRuta(){ var VS=(G.su&&G.su.vs)||[], L=svLista('ruta');
 if(!SV.rf) SV.rf=svHoy();
 var dia=SV_DIAS[new Date(SV.rf+'T12:00:00').getDay()];
 var h='<div class="svC"><h2>Ruta del día revisada</h2><div class="mu">Antes de salir (o al terminar) revisás la ruta del día de un vendedor y dejás registro. Es lo que pide el 1.1.11.03 para Modelo.</div>'
  +'<div class="svR"><div><label>Vendedor</label><select class="svQ" onchange="SV.rv=this.value;SV.ed=null;svPintar()"><option value="">Elegí…</option>'+VS.map(function(v){ return '<option value="'+svEsc(v.id)+'"'+(String(SV.rv)===String(v.id)?' selected':'')+'>'+svEsc(v.nom)+'</option>'; }).join('')+'</select></div>'
  +'<div><label>Día</label><input class="svQ" type="date" value="'+svEsc(SV.rf)+'" onchange="SV.rf=this.value;SV.ed=null;svPintar()"></div></div></div>';
 var V=svVend(SV.rv);
 if(V){ var ya=L.filter(function(x){ return String(x.v)===String(V.id) && x.f===SV.rf; })[0];
  if(!SV.ed || SV.ed.k!=='ruta' || String(SV.ed.v)!==String(V.id) || SV.ed.f!==SV.rf){
   SV.ed = ya ? svCopia(ya) : {id:svNuevoId('ruta'), k:'ruta', v:String(V.id), vn:V.nom, f:SV.rf, dia:dia, cl:{}, obs:''}; }
  var R=(V.ru&&V.ru[dia])||[], e=SV.ed, nok=0, nno=0;
  R.forEach(function(c){ var x=(e.cl||{})[c[0]]; if(x==='ok') nok++; if(x==='no') nno++; });
  h+='<div class="svC"><h2>'+svEsc(V.nom)+' · '+dia+' '+svFcc(SV.rf)+'</h2><div class="mu">'+R.length+' clientes en la ruta'+(R.length?' · ✔ '+nok+' bien · ✗ '+nno+' para corregir':'')+(ya?' · ya revisada el '+svFc(ya.f):'')+'</div>';
  if(!R.length) h+='<div class="svTip">Este vendedor no tiene clientes cargados para el '+dia+'.</div>';
  R.forEach(function(c){ var x=(e.cl||{})[c[0]]||'';
   h+='<div class="svRuta"><div class="n"><b>'+svEsc(c[1])+'</b><span>'+svEsc(c[0])+(c[2]?' · '+svEsc(c[2]):'')+'</span></div><div class="svSN">'
    +'<button class="si'+(x==='ok'?' on':'')+'" onclick="svRutaMarca('+svA(c[0])+',\'ok\')">✔</button><button class="no'+(x==='no'?' on':'')+'" onclick="svRutaMarca('+svA(c[0])+',\'no\')">✗</button></div></div>'; });
  h+='<label>Comentario (qué hay que corregir, clientes que faltan o sobran)</label>'+svTA('svRo', e.obs, 'SV.ed.obs', '', 3)
   +'<div style="margin-top:12px"><button class="svB ok" style="font-size:17px;padding:12px 22px" onclick="svRutaGuardar()">✔ Marcar la ruta como revisada</button></div></div>'; }
 h+='<div class="svC"><h2>Revisadas</h2>'+(L.length?'<table><thead><tr><th>Fecha</th><th>Vendedor</th><th>Clientes</th><th>Revisó</th></tr></thead><tbody>'+L.slice(0,60).map(function(x){ var n=Object.keys(x.cl||{}); return '<tr><td>'+svFc(x.f)+'</td><td>'+svEsc(x.vn||x.v)+'</td><td>'+(x.ntot||0)+(n.length?' · ✗ '+n.filter(function(k){ return x.cl[k]==='no'; }).length:'')+'</td><td>'+svEsc(x.byn||'')+'</td></tr>'; }).join('')+'</tbody></table>':'<div class="mu">Ninguna todavía.</div>')+'</div>';
 return h; }
function svRutaMarca(n,x){ var e=SV.ed; if(!e) return; e.cl=e.cl||{}; if(e.cl[n]===x) delete e.cl[n]; else e.cl[n]=x; svPintar(); }
function svRutaGuardar(){ var e=SV.ed; if(!e) return; var V=svVend(e.v), R=(V&&V.ru&&V.ru[e.dia])||[]; e.ntot=R.length;
 if(!svGuardarItem(e)) return; svAviso('Ruta revisada guardada.'); svPintar(); }

/* ---------- resumen ---------- */
function svResumen(){ var hoy=svHoy(), mes=hoy.slice(0,7), anio=hoy.slice(0,4), R=svLista('reu'), C=svLista('cap'), O=svLista('coa'), RT=svLista('ruta');
 function pt(cod,tit,pts,est,txt){ var c=est==='ok'?'e1':(est==='med'?'e2':'e3'), t=est==='ok'?'Con respaldo':(est==='med'?'A medias':'Sin respaldo');
  return '<div class="svPt"><span class="svE '+c+'">'+t+'</span><span class="svCod'+(cod==='interna'?' in':'')+'">'+(cod==='interna'?'reunión interna':cod+(pts!==''?' · '+pts+(typeof pts==='number'?' pts':''):''))+'</span><h3>'+tit+'</h3><div class="mu">'+txt+'</div></div>'; }
 function de(tt){ return R.filter(function(r){ return r.tt===tt; }); }
 var P=svPend().length, h='';
 try{ h+=svTuMesHtml(); }catch(e){}
 try{ h+=svSpvHtml(); }catch(e){}
 try{ h+=svOnHtml(); }catch(e){}
 try{ h+=svAprHtml(); }catch(e){}
 try{ h+=svParteHtml(); }catch(e){}
 if(P) h+='<div class="svWarn">⚠ <b>'+P+(P===1?' cosa':' cosas')+' sin mandar a la oficina.</b> Salen solas cuando hay señal. <button class="svB ch" onclick="svVaciar(1)">Mandar ahora</button></div>';
 if(svLs('sv_rec_'+quien, null) && !SVREC) h+='<div class="svWarn">Quedó una grabación cortada (se cerró la app mientras grababa). <button class="svB ch" onclick="svRecRecuperar()">Recuperarla</button></div>';
 var b=svLs('sv_borr_'+quien, null); if(b && b.k && !SV.ed) h+='<div class="svTip" style="margin-bottom:10px">Tenés un borrador sin guardar ('+(b.k==='reu'?'reunión':(b.k==='cap'?'capacitación':(b.k==='coa'?'coaching':(b.k==='con'?'check ON':(b.k==='pop'?'material POP':(b.k==='gac'?'gasto de acción':'ruta'))))))+' del '+svFc(b.f)+'). <button class="svB ch" onclick="svSeguirBorr()">Seguir con el borrador</button> <button class="svB ch" onclick="if(confirm(\'¿Tirar el borrador?\')){svBorrSacar();svPintar();}">Tirarlo</button></div>';
 h+='<div class="svC"><h2>Cómo venimos con cada punto</h2><div class="mu">Se arma solo con lo cargado. «Sin respaldo» = todavía no hay registro.</div></div><div class="svG">';
 var E=de('E'), Em=E.filter(function(r){ return String(r.f).slice(0,7)===mes; }), Eab=0; E.forEach(function(r){ (r.temas||[]).forEach(function(t){ if(t.e!=='C'&&t.e!=='X') Eab++; }); });
 h+=pt('interna','Reuniones con los preventistas','',Em.length?'ok':(E.length?'med':'no'), Em.length+' este mes'+(E.length?' · la última el '+svFc(E[0].f):'')+' · '+Eab+' temas abiertos');
 var S=de('S'), sw=svSem(hoy), Sy=S.some(function(r){ return svSem(r.f)===sw; });
 h+=pt('1.1.07.01','Reunión semanal con FBD',5,Sy?'ok':(S.length?'med':'no'), S.length+' cargadas'+(S.length?' · la última el '+svFc(S[0].f):'')+(Sy?' · esta semana hecha':' · <b>falta la de esta semana</b>'));
 var M=de('M'), My=M.some(function(r){ return String(r.f).slice(0,7)===mes; });
 h+=pt('1.1.07.02','Reunión mensual con FBD',5,My?'ok':(M.length?'med':'no'), M.length+' cargadas'+(M.length?' · la última el '+svFc(M[0].f):'')+(My?' · este mes hecha':' · <b>falta la de este mes</b>'));
 var T=de('T'), tq=svTrim(hoy), Ty=T.some(function(r){ return svTrim(r.f)===tq; });
 h+=pt('1.1.07.03','Junta con áreas de soporte',3,Ty?'ok':(T.length?'med':'no'), 'trimestral · '+(Ty?'hecha este trimestre':'<b>falta la de este trimestre</b>')+(T.length?' · la última el '+svFc(T[0].f):''));
 SV_RUB.forEach(function(r){ var n=C.filter(function(c){ return c.rb===r[0] && String(c.f).slice(0,4)===anio; });
  h+=pt(r[0], r[1], r[2], n.length?'ok':'no', n.length?(n.length+(n.length===1?' capacitación':' capacitaciones')+' · '+n.reduce(function(a,c){ return a+(c.as||[]).length; },0)+' asistencias · la última el '+svFc(n[0].f)):'todavía nada este año'); });
 var VS=((G.su&&G.su.vs)||[]).filter(function(v){ return +v.id<100 && !/CTES/i.test(String(v.nom||'')); }), bh=svBim(hoy), con=VS.filter(function(v){ return O.some(function(c){ return String(c.v)===String(v.id) && String(c.f).slice(0,4)===anio && svBim(c.f)===bh; }); }).length;
 h+=pt('1.1.04','Coaching a la fuerza de ventas','salida a campo', VS.length&&con===VS.length?'ok':(con?'med':'no'), 'bimestre '+bh+': '+con+' de '+VS.length+' vendedores con coaching');
 var RTm=RT.filter(function(x){ return String(x.f).slice(0,7)===mes; });
 h+=pt('1.1.11.03','Ruta del día revisada','', RTm.length?'ok':'no', RTm.length+' revisadas este mes'+(RT.length?' · la última el '+svFc(RT[0].f)+' ('+svEsc(RT[0].vn||RT[0].v)+')':''));
 h+='</div><div class="mu" style="margin:12px 4px">El Excel con todas las evidencias se baja en la oficina, en el programa.</div>';
 return h; }
function svSeguirBorr(){ var b=svLs('sv_borr_'+quien, null); if(!b) return; SV.ed=b; SV.t=b.k==='gac'?'G':b.k==='pop'?'P':b.k==='con'?'K':(b.k==='reu'?'U':(b.k==='cap'?'C':(b.k==='coa'?'O':'T'))); if(b.k==='reu') SV.tt=b.tt; if(b.k==='ruta'){ SV.rv=b.v; SV.rf=b.f; } pintar(); window.scrollTo(0,0); }

/* ---------- la pantalla ---------- */

/* ---------- v288: los tres botones grandes de la pantalla principal (propuesta A) ---------- */
var CANOFF=0;
function svBig(ic, tit, sub, n, rojo, onc){ return '<button onclick="'+onc+'" style="display:flex;align-items:center;gap:12px;width:calc(100% - 20px);margin:6px 10px;padding:13px 14px;background:#fff;border:1.5px solid '+(rojo?'#c0392b':'#c9d3dc')+';border-radius:14px;text-align:left;cursor:pointer;font-family:inherit;color:#0d1f3a">'
 +'<span style="font-size:30px;line-height:1">'+ic+'</span><span style="flex:1;min-width:0"><b style="font-size:17px;display:block">'+tit+'</b><span style="font-size:12.5px;color:#5d6b7c">'+sub+'</span></span>'
 +(n?'<span style="flex:none;background:'+(rojo?'#c0392b':'#0e5a9b')+';color:#fff;border-radius:10px;padding:2px 9px;font-weight:800;font-size:14px">'+n+'</span>':'')+'</button>'; }
function svOffFaltan(){ var f=0; try{ var A=avYo(); if(A){ var hoy=punHoy(); if(hoy>=String(A.i) && hoy<=String(A.e)){ (A.pu||[]).forEach(function(x){ f+=Math.max(0,(+x[2]||0)-avPuLocal(x[0], x[4], A.ts)); }); (A.pr||[]).forEach(function(x){ if(!avPrLocal(x[0], A.m)) f++; }); } } }catch(e){} return f; }
function svOffTiene(v){ var t=0; try{ if(punYo()) t=1; }catch(e){} try{ if(ppgChip()) t=1; }catch(e){} try{ if(v && v.pre) t=1; }catch(e){} try{ if(gonChip(v)) t=1; }catch(e){} return t; }
function svBloqueA(v){ var y=svYo(); if(!y) return ''; var P=svPend().length, h='';
 if(svAprEs()){ var _af=svAprL('f').length, _ac=svAprL('c').length;   /* 4.37: a la vista, en la pantalla principal, con el número en rojo */
  h+=svBig('📸','Fotos para aprobar','las de Branca, de los vendedores', _af?_af:'✓', _af>0, "SV.t='A';CANOFF=0;svPantalla(1)");
  h+=svBig('👥','Bajas para aprobar','clientes que se van, con la foto del local', _ac?_ac:'✓', _ac>0, "SV.t='Q';CANOFF=0;svPantalla(1)"); }
 if(y.sup) h+=svBig('🏅','Mi equipo','reuniones, capacitaciones, coaching y rutas'+(popEs()&&!svEsCon()?' · POP':''), P?'⚠ '+P:'', P, "if((SV.t==='K'||SV.t==='G'||(SV.t==='P'&&svEsCon()))&&!SV.ed)SV.t='R';CANOFF=0;svPantalla(1)");
 if(svEsCon()||svGacEs()) h+=svBig('🍸','Canal ON','bares: check ON'+(svGacEs()?', gastos de acciones':'')+(popEs()?', POP':''), (!y.sup&&P)?'⚠ '+P:'', !y.sup&&P, "if(!SV.ed||SV.ed.k==='con'||SV.ed.k==='gac'||SV.ed.k==='pop')SV.t=(SV.t==='G'||SV.t==='P')?SV.t:(svEsCon()?'K':'G');CANOFF=0;svPantalla(1)");
 if(svOffTiene(v)){ var q=0; try{ q=punPend().length+prePendL().length; }catch(e){} var f=svOffFaltan();
  h+=svBig('🛒','Canal OFF','almacenes y súper: punteras, precios y fotos de clientes', q?'⚠ '+q:(f?'faltan '+f:''), q||f, "CANOFF=1;pintar();window.scrollTo(0,0)"); }
 try{ if(typeof actBig==='function') h+=actBig(v); }catch(e){}
 return h?'<div style="margin:4px 0 8px">'+h+'</div>':''; }
function canOffHtml(v){ var h='<button class="punVolver" onclick="CANOFF=0;pintar();window.scrollTo(0,0)">← Volver a la ruta</button>'
 +'<div style="padding:6px 14px 2px;font-family:-apple-system,Segoe UI,Roboto,Arial,sans-serif"><div style="font-size:22px;font-weight:800;color:#14603a">🛒 Canal OFF</div><div style="font-size:14px;color:#5d6b7c">almacenes, autoservicios y súper</div></div>';
 try{ h+=avBanner(); }catch(e){}
 try{ if(punYo()){ var pp=punPend().length; h+=svBig('🟩','Punteras','cargar la foto de una puntera', pp?'⚠ '+pp:'', pp, "punPantalla(1)"); } }catch(e){}
 try{ var L=(typeof ppgVig==='function')?ppgVig():[]; if(L.length) h+=svBig('💰','Punteras pagadas','las que tienen que estar armadas', L.length, 0, "punPantalla(2)"); }catch(e){}
 try{ if(v && v.pre){ var pq=prePendL().length, pn=preCuantos(); h+=svBig('💲','Precios','relevamiento de precios de Branca', pq?'⚠ '+pq:(pn||''), pq, "prePantalla(1)"); } }catch(e){}
 try{ var gn=gonSemana(v).length; if(gn) h+=svBig('📷','Fotos de tus clientes','las góndolas que mandaron los repositores', gn, 0, "gonPantalla(1)"); }catch(e){}
 return h+'<button class="punVolver" style="margin-top:12px" onclick="CANOFF=0;pintar();window.scrollTo(0,0)">← Volver a la ruta</button>'; }
function svChip(){ var y=svYo(); if(!y) return ''; var P=svPend().length, h='';
 if(y.sup) h+='<button class="chipB'+(P?' r':' a')+'" onclick="if((SV.t===\'K\'||SV.t===\'G\')&&!SV.ed)SV.t=\'R\';svPantalla(1)">🏅 Supervisor'+(P?' <b>⚠ '+P+'</b>':'')+'</button>';
 if(svEsCon()||svGacEs()) h+='<button class="chipB'+(P&&!y.sup?' r':' a')+'" onclick="if(!SV.ed||SV.ed.k===\'con\'||SV.ed.k===\'gac\')SV.t=(SV.t===\'G\'||!svEsCon())?\'G\':\'K\';svPantalla(1)">🍸 Canal ON'+(P&&!y.sup?' <b>⚠ '+P+'</b>':'')+'</button>'
;
 if(popEs()) h+='<button class="chipB a" onclick="if(!SV.ed||SV.ed.k===\'pop\'){SV.t=\'P\';SV.pcli=0;SV.pper=0;SV.pres=null;}svPantalla(1)">🎁 POP</button>';
 return h; }

/* ---------- v287: gastos de acciones (hielo, promotoras, bartender…) ----------
   Solo para los que la oficina pone en G.su.gq (el 308). Cada gasto es un item k:'gac' con su comprobante en ar; la
   oficina lo pasa sola a los gastos del mes. Acá NO se muestran sumas: la lista es de lo que mandó, uno por uno. */
var GAC_QUE=[['hie','🧊 Hielo'],['pro','💃 Promotora'],['bar','🍸 Bartender'],['ins','🥤 Vasos e insumos'],['pag','🤝 Pago o propina'],['otr','📦 Otro']];
function svGacEs(){ try{ return ((G.su&&G.su.gq)||[]).map(String).indexOf(String(quien))>-1; }catch(e){ return false; } }
function svGacPl(n){ return '$ '+Math.round(Number(n)||0).toLocaleString('es-AR'); }
function svGacNum(t){ var x=String(t==null?'':t).replace(/[^0-9.,]/g,''); if(!x) return 0; var c=x.lastIndexOf(','), p=x.lastIndexOf('.');
 if(c>=0 && p>=0){ var dec=c>p?',':'.', mil=dec===','?'.':','; x=x.split(mil).join('').replace(dec,'.'); }
 else if(c>=0){ x=(x.split(',').length>2)?x.split(',').join(''):x.replace(',','.'); }
 else if(p>=0){ if(x.split('.').length>2 || x.length-p-1===3) x=x.split('.').join(''); }
 return parseFloat(x)||0; }
function svGacClis(){ var o=[], v={}; ((G.su&&G.su.vs)||[]).forEach(function(x){ (x.cl||[]).forEach(function(c){ var k=String(c[0]); if(!v[k]){ v[k]=1; o.push([k,String(c[1]||k)]); } }); });
 return o.sort(function(a,b){ return a[1].localeCompare(b[1]); }); }
function svGacQue(k){ var q=GAC_QUE.filter(function(z){ return z[0]===k; })[0]; return q?q[1]:'Gasto'; }
function svGacNuevo(){ SV.ed={k:'gac', id:svNuevoId('gac'), f:svHoy(), que:'', bar:'', cli:'', i:'', nt:'', ar:[]}; svBorr(); svPintar(); window.scrollTo(0,0); }
function svGacAbrir(id){ var x=svItems()[id]; if(!x) return; SV.ed=JSON.parse(JSON.stringify(x)); svPintar(); window.scrollTo(0,0); }
function svGac(){
 if(SV.ed && SV.ed.k==='gac') return svGacEd();
 var P=svPend(), L=svLista('gac').filter(function(x){ return String(x.by)===String(quien); }), h='';
 if(P.length) h+='<div class="svWarn">⚠ <b>'+P.length+(P.length===1?' cosa':' cosas')+' sin mandar a la oficina.</b> Salen solas cuando hay señal. <button class="svB ch" onclick="svVaciar(1)">Mandar ahora</button></div>';
 var b=svLs('sv_borr_'+quien, null); if(b && b.k==='gac') h+='<div class="svTip" style="margin-bottom:10px">Tenés un gasto sin terminar. <button class="svB ch" onclick="svSeguirBorr()">Seguir</button> <button class="svB ch" onclick="if(confirm(\'¿Tirar el borrador?\')){svBorrSacar();svPintar();}">Tirarlo</button></div>';
 h+='<div class="svC"><h2>💵 Gastos de acciones</h2><div class="mu">Hielo, promotoras, bartender, vasos… lo que se paga en una acción o una degustación. Cargá cada gasto con la foto del comprobante y va solo a la oficina.</div>'
  +'<button class="svB ok" style="display:block;width:100%;font-size:16px;padding:12px;margin:10px 0 0" onclick="svGacNuevo()">➕ Cargar un gasto</button></div>';
 h+='<div class="svC"><div class="svBlk">Lo que mandaste</div>'+(L.length ? L.slice(0,60).map(function(x){ var esp=P.indexOf(x.id)>-1, nc=(x.ar||[]).length;
   return '<div class="svPr" style="cursor:pointer" onclick="svGacAbrir('+svA(x.id)+')"><span><b>'+svEsc(svGacQue(x.que))+'</b> · '+svEsc(x.bar||'')+'<br><span class="mu">'+svFc(x.f)+' · '+(x.i?svGacPl(x.i)+' · ':'')+(nc?'🧾 con comprobante':'sin comprobante')+'</span></span>'
    +'<span class="mu" style="flex:none">'+(esp?'⏳ sin mandar':'✔ mandado')+'</span></div>'; }).join('') : '<div class="mu">Todavía no cargaste ninguno.</div>')+'</div>';
 return h; }
function svGacEd(){ var e=SV.ed, cl=svGacClis(), nuevo=!svItems()[e.id];
 var h='<div class="svC"><h2>💵 '+(nuevo?'Gasto de una acción':'Corregir el gasto')+'</h2>'
  +'<div class="svBlk">¿Qué se pagó?</div><div>'+GAC_QUE.map(function(q){ return '<button class="svB'+(e.que===q[0]?' ok':'')+'" onclick="SV.ed.que=\''+q[0]+'\';svBorr();svPintar()">'+q[1]+'</button>'; }).join('')+'</div>'
  +'<div class="svBlk">¿Para qué acción o bar?</div><input list="gacCl" value="'+svEsc(e.bar)+'" oninput="SV.ed.bar=this.value;svBorr()" placeholder="nombre del bar o de la acción" style="width:100%;font-size:16px;padding:10px;box-sizing:border-box">'
  +'<datalist id="gacCl">'+cl.map(function(c){ return '<option value="'+svEsc(c[1])+'">'; }).join('')+'</datalist>'
  +'<div class="svBlk">Fecha</div><input type="date" value="'+svEsc(e.f)+'" onchange="SV.ed.f=this.value;svBorr()" style="font-size:16px;padding:8px">'
  +'<div class="svBlk">Importe</div><input inputmode="decimal" value="'+svEsc(e.i)+'" oninput="SV.ed.i=this.value;svBorr()" placeholder="$" style="font-size:22px;width:100%;padding:8px;box-sizing:border-box">'
  +'<div class="svBlk">Detalle (si querés)</div><input value="'+svEsc(e.nt)+'" oninput="SV.ed.nt=this.value;svBorr()" placeholder="quién cobró, cuántas bolsas…" style="width:100%;font-size:16px;padding:10px;box-sizing:border-box">'
  +'<div class="svBlk">Comprobante</div>'+svArchHtml(e.ar,1)
  +'<label class="svB">📷 Sacar foto<input type="file" accept="image/*" capture="environment" style="display:none" onchange="svAgregarArch(this)"></label>'
  +'<label class="svB">🖼 De la galería<input type="file" accept="image/*,application/pdf" style="display:none" onchange="svAgregarArch(this)"></label>'
  +'<div style="margin-top:14px"><button class="svB ok" onclick="svGacGuardar()">'+(nuevo?'Guardar y mandar':'Guardar el cambio')+'</button> <button class="svB" onclick="SV.ed=null;svBorrSacar();svPintar()">Cancelar</button></div></div>';
 return h; }
function svGacGuardar(){ var e=SV.ed; if(!e) return; var i=svGacNum(e.i);
 if(!e.que){ svAviso('Elegí qué se pagó.'); return; }
 if(!String(e.bar||'').trim()){ svAviso('Poné para qué acción o bar fue.'); return; }
 if(!(i>0)){ svAviso('Poné el importe.'); return; }
 if(!(e.ar||[]).length && !confirm('Vas a mandar el gasto SIN foto del comprobante.\n\n¿Lo mando igual?')) return;
 var it=JSON.parse(JSON.stringify(e)); it.i=Math.round(i*100)/100; it.bar=String(it.bar).trim().slice(0,80); it.nt=String(it.nt||'').trim().slice(0,200);
 var c=svGacClis().filter(function(z){ return z[1].toUpperCase()===it.bar.toUpperCase(); })[0]; it.cli=c?c[0]:'';
 if(!svGuardarItem(it)){ svAviso('No pude guardar en el teléfono: fijate que tenga lugar.'); return; }
 SV.ed=null; svBorrSacar(); svPintar(); window.scrollTo(0,0); svAviso('Listo. Sale para la oficina.'); }
/* ===== 4.33: 📱 REDES ON (el 308) y 📸 INFORME OFF (el 206) =====
   [stated] 30/12/2026: «otro informe ... del canal on que lo hace el 308 solamente ... el solo va cargando las publicaciones y tiene que ir apareciendo
   en el programa»; en el ON «tb hay videos». «ese informe [OFF] lo tiene que confirmar el supervisor 206 ... que le vaya saliendo lo que van pasando»
   → «en el telefono confirma». Redes ON: item k:'red' {n, cn, f, obs, ar} (capturas y videos a sup/red/). Informe OFF: copias chicas publicadas en
   inf/<mes>/ (G.su.inf = {q, m:{mes:[[clave, cli, nombre, tipo, fecha, de, archivo, estado, video]]}}); lo que marca viaja como item k:'inf' {mes, sel}. */
function svRedEs(){ try{ return ((G.su&&G.su.rq)||[]).map(String).indexOf(String(quien))>-1; }catch(e){ return false; } }
function svRedClis(){ var o=[], v={}; conClientes().forEach(function(c){ var k=String(c[0]); if(!v[k]){ v[k]=1; o.push([k,String(c[1]||k)]); } });
 svGacClis().forEach(function(c){ if(!v[c[0]]){ v[c[0]]=1; o.push(c); } }); return o; }
function svRedNuevo(){ SV.ed={k:'red', id:svNuevoId('red'), f:svHoy(), n:'', cn:'', obs:'', ar:[]}; svBorr(); svPintar(); window.scrollTo(0,0); }
function svRedAbrir(id){ var x=svItems()[id]; if(!x) return; SV.ed=JSON.parse(JSON.stringify(x)); svPintar(); window.scrollTo(0,0); }
function svRed(){
 if(SV.ed && SV.ed.k==='red') return svRedEd();
 var P=svPend(), mes=svHoy().slice(0,7), L=svLista('red').filter(function(x){ return String(x.by)===String(quien); }), h='';
 if(P.length) h+='<div class="svWarn">⚠ <b>'+P.length+(P.length===1?' cosa':' cosas')+' sin mandar a la oficina.</b> Salen solas cuando hay señal. <button class="svB ch" onclick="svVaciar(1)">Mandar ahora</button></div>';
 var b=svLs('sv_borr_'+quien, null); if(b && b.k==='red') h+='<div class="svTip" style="margin-bottom:10px">Tenés una carga sin terminar de <b>'+svEsc(b.cn||'')+'</b>. <button class="svB ch" onclick="svSeguirBorr()">Seguir</button> <button class="svB ch" onclick="if(confirm(\'¿Tirar el borrador?\')){svBorrSacar();svPintar();}">Tirarlo</button></div>';
 var M=L.filter(function(x){ return String(x.f).slice(0,7)===mes; }), cl={}, nf=0; M.forEach(function(x){ cl[x.n||x.cn]=1; nf+=(x.ar||[]).length; });
 h+='<div class="svC"><h2>📱 Redes sociales del canal ON</h2><div class="mu">Las publicaciones de los bares en sus redes (capturas y videos). Van solas a la oficina y salen en el informe de redes del mes para Branca.</div>'
  +'<div style="font-size:15px;margin-top:8px">Este mes: <b>'+Object.keys(cl).length+'</b> clientes · <b>'+nf+'</b> publicaciones</div>'
  +'<button class="svB ok" style="display:block;width:100%;font-size:16px;padding:12px;margin:10px 0 0" onclick="svRedNuevo()">➕ Cargar publicaciones de un cliente</button></div>';
 h+='<div class="svC"><div class="svBlk">Lo que mandaste</div>'+(L.length ? L.slice(0,80).map(function(x){ var esp=P.indexOf(x.id)>-1, nv=(x.ar||[]).filter(function(a){ return /^video\//.test(a.t||''); }).length, nc=(x.ar||[]).length-nv;
   return '<div class="svPr" style="cursor:pointer" onclick="svRedAbrir('+svA(x.id)+')"><span><b>'+svEsc(x.cn||x.n||'')+'</b><br><span class="mu">'+svFc(x.f)+' · '+nc+' captura'+(nc===1?'':'s')+(nv?' · '+nv+' video'+(nv===1?'':'s'):'')+'</span></span>'
    +'<span class="mu" style="flex:none">'+(esp?'⏳ sin mandar':'✔ mandado')+'</span></div>'; }).join('') : '<div class="mu">Todavía no cargaste ninguna.</div>')+'</div>';
 return h; }
function svRedEd(){ var e=SV.ed, cl=svRedClis(), nuevo=!svItems()[e.id];
 return '<div class="svC"><h2>📱 '+(nuevo?'Publicaciones de un cliente':'Corregir la carga')+'</h2>'
  +'<div class="svBlk">Cliente</div><input list="redCl" value="'+svEsc(e.cn)+'" oninput="SV.ed.cn=this.value;svBorr()" placeholder="nombre del bar" style="width:100%;font-size:16px;padding:10px;box-sizing:border-box">'
  +'<datalist id="redCl">'+cl.map(function(c){ return '<option value="'+svEsc(c[1])+'">'; }).join('')+'</datalist>'
  +'<div class="svBlk">Fecha</div><input type="date" value="'+svEsc(e.f)+'" onchange="SV.ed.f=this.value;svBorr()" style="font-size:16px;padding:8px">'
  +'<div class="svBlk">Capturas y videos</div>'+svArchHtml(e.ar,1)
  +'<label class="svB ok">🖼 Elegir de la galería<input type="file" accept="image/*,video/*" multiple style="display:none" onchange="svAgregarArch(this)"></label>'
  +'<label class="svB">📷 Sacar foto<input type="file" accept="image/*" capture="environment" style="display:none" onchange="svAgregarArch(this)"></label>'
  +'<div class="mu" style="margin-top:6px">Podés elegir muchas juntas. Los videos, hasta 80 MB cada uno (mejor con WiFi).</div>'
  +'<div class="svBlk">Nota (si querés)</div><input value="'+svEsc(e.obs)+'" oninput="SV.ed.obs=this.value;svBorr()" placeholder="ej.: historia del happy hour" style="width:100%;font-size:16px;padding:10px;box-sizing:border-box">'
  +'<div style="margin-top:14px"><button class="svB ok" onclick="svRedGuardar()">'+(nuevo?'Guardar y mandar':'Guardar el cambio')+'</button> <button class="svB" onclick="SV.ed=null;svBorrSacar();svPintar()">Cancelar</button></div></div>'; }
function svRedGuardar(){ var e=SV.ed; if(!e) return;
 if(!String(e.cn||'').trim()){ svAviso('Poné el cliente.'); return; }
 if(!(e.ar||[]).length){ svAviso('Elegí al menos una captura o un video.'); return; }
 var it=JSON.parse(JSON.stringify(e)); it.cn=String(it.cn).trim().slice(0,80); it.obs=String(it.obs||'').trim().slice(0,200);
 var c=svRedClis().filter(function(z){ return z[1].toUpperCase()===it.cn.toUpperCase(); })[0]; it.n=c?c[0]:'';
 if(!svGuardarItem(it)){ svAviso('No pude guardar en el teléfono: fijate que tenga lugar.'); return; }
 SV.ed=null; svBorrSacar(); svPintar(); window.scrollTo(0,0); svAviso('Listo. Sale para la oficina.'); }

/* ---- 📸 informe OFF: el 206 confirma ---- */
var SVINF={mes:'', ver:'r', t:0};
function svInfEs(){ try{ var I=G.su&&G.su.inf; return !!(I && (I.q||[]).map(String).indexOf(String(quien))>-1); }catch(e){ return false; } }
function svInfLoc(mes){ return svLs('sv_inf_'+quien+'_'+mes, {}) || {}; }
function svInfEnv(mes){ return svLs('sv_infe_'+quien+'_'+mes, {}) || {}; }
function svInfEst(mes, r){ var L=svInfLoc(mes); if(L[r[0]]===1 || L[r[0]]===0) return L[r[0]]; return r[7]; }
function svInfMarcar(mes, k, v){ var L=svInfLoc(mes); L[k]=v; svLsSet('sv_inf_'+quien+'_'+mes, L);
 var e=document.getElementById('svi_'+k.replace(/[^A-Za-z0-9]/g,'_')); if(e){ e.style.borderColor=v===1?'#1d6b3f':'#b42318'; e.setAttribute('data-e', String(v)); }
 svInfBarra(mes); clearTimeout(SVINF.t); SVINF.t=setTimeout(function(){ svInfMandar(mes, 0); }, 45000); }
function svInfSinMandar(mes){ var L=svInfLoc(mes), E=svInfEnv(mes); return Object.keys(L).filter(function(k){ return E[k]!==L[k]; }).length; }
function svInfBarra(mes){ var b=document.getElementById('sviBar'); if(!b) return; var n=svInfSinMandar(mes);
 b.innerHTML=n ? '⏳ <b>'+n+'</b> marcada'+(n===1?'':'s')+' sin mandar <button class="svB ok" onclick="svInfMandar(\''+mes+'\',1)">Mandar a la oficina</button>' : '✔ Todo lo marcado está mandado'; }
function svInfMandar(mes, manual){ clearTimeout(SVINF.t); var L=svInfLoc(mes); if(!Object.keys(L).length){ if(manual) svAviso('Todavía no marcaste ninguna.'); return; }
 var it={k:'inf', id:'inf-'+mes+'-'+String(quien), f:svHoy(), mes:mes, sel:L, br:svInfBr(mes)};
 if(!svGuardarItem(it)){ svAviso('No pude guardar en el teléfono.'); return; }
 svLsSet('sv_infe_'+quien+'_'+mes, JSON.parse(JSON.stringify(L))); svInfBarra(mes); if(manual) svAviso('Listo. Sale para la oficina.'); }
function svInfBr(mes){ return svLs('sv_infb_'+quien+'_'+mes, {}) || {}; }
function svInfEsBranca(mes, k){ var B=svInfBr(mes); B[k]=1; svLsSet('sv_infb_'+quien+'_'+mes, B); var L=svInfLoc(mes); L[k]=1; svLsSet('sv_inf_'+quien+'_'+mes, L); svPintar(); clearTimeout(SVINF.t); SVINF.t=setTimeout(function(){ svInfMandar(mes, 0); }, 45000); }
function svInf(){ var I=(G.su&&G.su.inf)||{m:{}}, meses=Object.keys(I.m||{}).sort().reverse(); if(!meses.length) return '<div class="svC">Todavía no hay fotos para el informe.</div>';
 if(meses.indexOf(SVINF.mes)<0) SVINF.mes=meses[0]; var mes=SVINF.mes, BR=svInfBr(mes), R=(I.m[mes]||[]).filter(function(r){ return !r[9] || BR[r[0]]; }), ROT=(I.m[mes]||[]).filter(function(r){ return r[9] && !BR[r[0]]; });
 var va=0, no=0, rev=0; R.forEach(function(r){ var s=svInfEst(mes,r); if(s===1) va++; else if(s===0) no++; else rev++; });
 var h='<div class="svC"><h2>📸 Informe OFF para Branca</h2><div class="mu">Las fotos de góndola, exhibición, punteras y redes que van mandando vendedores, repositores y supervisores. Marcá ✅ las que van al informe y ❌ las que no.</div>'
  +(meses.length>1?'<div style="margin-top:8px">'+meses.map(function(m){ return '<button class="svB'+(m===mes?' ok':'')+'" onclick="SVINF.mes=\''+m+'\';svPintar()">'+svEsc(m.slice(5,7)+'/'+m.slice(0,4))+'</button>'; }).join('')+'</div>':'')
  +'<div style="margin:8px 0;font-size:15px"><b>'+R.length+'</b> · <span style="color:#1d6b3f">✅ '+va+'</span> · <span style="color:#b42318">❌ '+no+'</span> · <span style="color:#a16207">a revisar '+rev+'</span></div>'
  +'<div>'+[['r','A revisar'],['t','Todas'],['v','Las que van'],['n','Las que no']].map(function(z){ return '<button class="svB'+(SVINF.ver===z[0]?' ok':'')+'" onclick="SVINF.ver=\''+z[0]+'\';svPintar()">'+z[1]+'</button>'; }).join('')+'</div>'
  +'<div id="sviBar" class="svTip" style="margin-top:8px"></div></div>';
 var F=R.filter(function(r){ var s=svInfEst(mes,r); return SVINF.ver==='t' || (SVINF.ver==='r' && s!==1 && s!==0) || (SVINF.ver==='v' && s===1) || (SVINF.ver==='n' && s===0); });
 var G2={}, ord=[]; F.forEach(function(r){ var c=r[1]||('~'+r[2]); if(!G2[c]){ G2[c]=[]; ord.push(c); } G2[c].push(r); });
 var TN={EX:'Exhibición', PU:'Puntera', RS:'Redes', PR:'Promo', CA:'Carta'};
 ord.slice(0,60).forEach(function(c){ var L=G2[c];
  h+='<div class="svC"><b>'+svEsc(L[0][2])+'</b> <span class="mu">'+svEsc(L[0][1]?'#'+L[0][1]:'')+' · '+L.length+'</span><div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:6px">'
   +L.map(function(r){ var s=svInfEst(mes,r), col=s===1?'#1d6b3f':(s===0?'#b42318':'#c9a227'), id='svi_'+r[0].replace(/[^A-Za-z0-9]/g,'_');
    return '<div id="'+id+'" data-e="'+s+'" style="width:47%;border:3px solid '+col+';border-radius:9px;padding:3px;box-sizing:border-box;background:#fff">'
     +(r[8]?'<div style="height:120px;display:flex;align-items:center;justify-content:center;background:#1f2a37;color:#fff;border-radius:6px;font-size:30px">▶<span style="font-size:12px;margin-left:6px">video</span></div>'
       :'<img src="'+svEsc(/^https?:/.test(r[6])?r[6]:'inf/'+r[6])+'" loading="lazy" style="width:100%;height:120px;object-fit:cover;border-radius:6px;background:#eef1f4" onclick="window.open(this.src)" onerror="this.style.display=\'none\';this.insertAdjacentHTML(\'afterend\',\'<div class=mu style=height:120px>la copia todavía no está publicada</div>\')">')
     +'<div class="mu" style="font-size:11px">'+svEsc(TN[r[3]]||r[3])+' · '+svFc(r[4])+' · '+svEsc(r[5])+'</div>'
     +'<div style="display:flex;gap:4px;margin-top:3px"><button class="svB" style="flex:1;margin:0;padding:8px 0" onclick="svInfMarcar(\''+mes+'\',\''+r[0].replace(/'/g,'')+'\',1)">✅ Va</button><button class="svB" style="flex:1;margin:0;padding:8px 0" onclick="svInfMarcar(\''+mes+'\',\''+r[0].replace(/'/g,'')+'\',0)">❌ No</button></div></div>'; }).join('')+'</div></div>'; });
 if(ord.length>60) h+='<div class="svC mu">Hay más clientes: marcá estos y aparecen los siguientes.</div>';
 if(!F.length) h+='<div class="svC mu">No hay fotos en esta lista.</div>';
 /* 4.35: las láminas que los repositores cargaron como «Otra», aparte */
 if(ROT.length) h+='<div class="svC"><b>📦 Cargadas como «Otra» ('+ROT.length+')</b><div class="mu">No entran al informe. Si alguna es de Branca, tocá «Es de Branca» y pasa al informe.</div><div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:6px">'
  +ROT.slice(0,80).map(function(r){ return '<div style="width:47%;border:1px solid #d8cfb5;border-radius:9px;padding:3px;box-sizing:border-box;background:#fff"><img src="'+svEsc(/^https?:/.test(r[6])?r[6]:'inf/'+r[6])+'" loading="lazy" style="width:100%;height:110px;object-fit:cover;border-radius:6px;background:#eef1f4" onclick="window.open(this.src)"><div class="mu" style="font-size:11px">'+svEsc(r[2])+' · '+svFc(r[4])+' · '+svEsc(r[5])+'</div><button class="svB" style="width:100%;margin:2px 0 0;padding:8px 0" onclick="svInfEsBranca(\''+mes+'\',\''+r[0].replace(/'/g,'')+'\')">Es de Branca</button></div>'; }).join('')+'</div></div>';
 setTimeout(function(){ svInfBarra(mes); }, 0);
 return h; }
/* ---- 📷 Fotos OFF de los supervisores ([stated] 30/12/2026 «supervisor tb hay que dejar para cargar del off fotos y redes sociales»):
   item k:'off' {n, cn, f, tp: EX|RS|PR|PU, obs, ar} (adjuntos a sup/off/). Lo ven todos los supervisores. */
var OFF_TP=[['EX','🏪 Exhibición / góndola'],['RS','📱 Redes del cliente'],['PR','🎉 Promo'],['PU','📍 Puntera']];
function svOffEs(){ var y=svYo(); return !!(y && y.sup); }
function svOffTp(k){ var q=OFF_TP.filter(function(z){ return z[0]===k; })[0]; return q?q[1]:'Foto'; }
function svOffNuevo(){ SV.ed={k:'off', id:svNuevoId('off'), f:svHoy(), n:'', cn:'', tp:'EX', obs:'', ar:[]}; svBorr(); svPintar(); window.scrollTo(0,0); }
function svOffAbrir(id){ var x=svItems()[id]; if(!x) return; SV.ed=JSON.parse(JSON.stringify(x)); svPintar(); window.scrollTo(0,0); }
function svOff(){
 if(SV.ed && SV.ed.k==='off') return svOffEd();
 var P=svPend(), mes=svHoy().slice(0,7), L=svLista('off').filter(function(x){ return String(x.by)===String(quien); }), h='';
 if(P.length) h+='<div class="svWarn">⚠ <b>'+P.length+(P.length===1?' cosa':' cosas')+' sin mandar a la oficina.</b> Salen solas cuando hay señal. <button class="svB ch" onclick="svVaciar(1)">Mandar ahora</button></div>';
 var b=svLs('sv_borr_'+quien, null); if(b && b.k==='off') h+='<div class="svTip" style="margin-bottom:10px">Tenés una carga sin terminar de <b>'+svEsc(b.cn||'')+'</b>. <button class="svB ch" onclick="svSeguirBorr()">Seguir</button> <button class="svB ch" onclick="if(confirm(\'¿Tirar el borrador?\')){svBorrSacar();svPintar();}">Tirarlo</button></div>';
 var M=L.filter(function(x){ return String(x.f).slice(0,7)===mes; }), nf=0; M.forEach(function(x){ nf+=(x.ar||[]).length; });
 h+='<div class="svC"><h2>📷 Fotos para el informe OFF</h2><div class="mu">Exhibiciones, góndolas, promos, punteras y las redes de los clientes (capturas y videos). Van al informe Tienda Perfecta OFF de Branca.</div>'
  +'<div style="font-size:15px;margin-top:8px">Este mes mandaste <b>'+nf+'</b></div>'
  +'<button class="svB ok" style="display:block;width:100%;font-size:16px;padding:12px;margin:10px 0 0" onclick="svOffNuevo()">➕ Cargar fotos de un cliente</button></div>';
 h+='<div class="svC"><div class="svBlk">Lo que mandaste</div>'+(L.length ? L.slice(0,80).map(function(x){ var esp=P.indexOf(x.id)>-1;
   return '<div class="svPr" style="cursor:pointer" onclick="svOffAbrir('+svA(x.id)+')"><span><b>'+svEsc(x.cn||x.n||'')+'</b><br><span class="mu">'+svFc(x.f)+' · '+svEsc(svOffTp(x.tp))+' · '+(x.ar||[]).length+'</span></span>'
    +'<span class="mu" style="flex:none">'+(esp?'⏳ sin mandar':'✔ mandado')+'</span></div>'; }).join('') : '<div class="mu">Todavía no cargaste ninguna.</div>')+'</div>';
 return h; }
function svOffEd(){ var e=SV.ed, cl=svGacClis(), nuevo=!svItems()[e.id];
 return '<div class="svC"><h2>📷 '+(nuevo?'Fotos de un cliente':'Corregir la carga')+'</h2>'
  +'<div class="svBlk">¿Qué es?</div><div>'+OFF_TP.map(function(q){ return '<button class="svB'+(e.tp===q[0]?' ok':'')+'" onclick="SV.ed.tp=\''+q[0]+'\';svBorr();svPintar()">'+q[1]+'</button>'; }).join('')+'</div>'
  +'<div class="svBlk">Cliente</div><input list="offCl" value="'+svEsc(e.cn)+'" oninput="SV.ed.cn=this.value;svBorr()" placeholder="nombre o número del cliente" style="width:100%;font-size:16px;padding:10px;box-sizing:border-box">'
  +'<datalist id="offCl">'+cl.map(function(c){ return '<option value="'+svEsc(c[1])+'">'; }).join('')+'</datalist>'
  +'<div class="svBlk">Fecha</div><input type="date" value="'+svEsc(e.f)+'" onchange="SV.ed.f=this.value;svBorr()" style="font-size:16px;padding:8px">'
  +'<div class="svBlk">Fotos y videos</div>'+svArchHtml(e.ar,1)
  +'<label class="svB ok">📷 Sacar foto<input type="file" accept="image/*" capture="environment" style="display:none" onchange="svAgregarArch(this)"></label>'
  +'<label class="svB">🖼 De la galería<input type="file" accept="image/*,video/*" multiple style="display:none" onchange="svAgregarArch(this)"></label>'
  +'<div class="mu" style="margin-top:6px">Los videos, hasta 80 MB cada uno (mejor con WiFi).</div>'
  +'<div class="svBlk">Nota (si querés)</div><input value="'+svEsc(e.obs)+'" oninput="SV.ed.obs=this.value;svBorr()" style="width:100%;font-size:16px;padding:10px;box-sizing:border-box">'
  +'<div style="margin-top:14px"><button class="svB ok" onclick="svOffGuardar()">'+(nuevo?'Guardar y mandar':'Guardar el cambio')+'</button> <button class="svB" onclick="SV.ed=null;svBorrSacar();svPintar()">Cancelar</button></div></div>'; }
function svOffGuardar(){ var e=SV.ed; if(!e) return;
 if(!String(e.cn||'').trim()){ svAviso('Poné el cliente.'); return; }
 if(!(e.ar||[]).length){ svAviso('Sacá o elegí al menos una foto.'); return; }
 var it=JSON.parse(JSON.stringify(e)); it.cn=String(it.cn).trim().slice(0,80); it.obs=String(it.obs||'').trim().slice(0,200);
 var m=it.cn.match(/^(\d+)/), c=svGacClis().filter(function(z){ return z[1].toUpperCase()===it.cn.toUpperCase() || (m && z[0]===m[1]); })[0]; it.n=c?c[0]:(m?m[1]:''); if(c && m) it.cn=c[1];
 if(!svGuardarItem(it)){ svAviso('No pude guardar en el teléfono: fijate que tenga lugar.'); return; }
 SV.ed=null; svBorrSacar(); svPintar(); window.scrollTo(0,0); svAviso('Listo. Sale para la oficina.'); }

function svHoja(){ var y=svYo(); if(!y) return '';
 try{ document.body.style.background='#f2f3f1'; document.documentElement.style.background='#f2f3f1'; }catch(e){}
 var L=[['R','Resumen','📊'],['U','Reuniones','🗓'],['C','Capacitaciones','🎓'],['O','Coaching','🧭'],['T','Ruta del día','🛣']];
 /* v272: Check ON. El que no es supervisor ve solo eso. */
 if(svEsCon()) L.push(['K','Check ON','✅']); if(svGacEs()) L.push(['G','Gastos de acciones','💵']); if(svRedEs()) L.push(['D','Redes ON','📱']); if(popEs()) L.push(['P','Material POP','🎁']);
 if(svInfEs()) L.push(['F','Informe OFF','📸']); if(svOffEs()) L.push(['H','Fotos OFF','📷']);   /* 4.33 */
 if(svAprEs()){ var _af=svAprL('f').length, _ac=svAprL('c').length; L.splice(1,0,['A','Fotos para aprobar'+(_af?' ('+_af+')':''),'✅'],['Q','Bajas'+(_ac?' ('+_ac+')':''),'👥']); }   /* 4.37 */
 if(!y.sup){ L=L.filter(function(x){ return x[0]==='K'||x[0]==='P'||x[0]==='G'||x[0]==='D'||x[0]==='F'; }); if(SV.t!=='K' && SV.t!=='P' && SV.t!=='G' && SV.t!=='D' && SV.t!=='F') SV.t=L[0]?L[0][0]:'K'; }
 /* v288: «🍸 Canal ON» junta Check ON y Gastos de acciones; el Supervisor y el POP no las muestran */
 var _pOn=!!svEsCon(), SVON=(SV.t==='K'||SV.t==='G'||SV.t==='D'||(SV.t==='P'&&_pOn)); L=L.filter(function(x){ var on=(x[0]==='K'||x[0]==='G'||x[0]==='D'||(x[0]==='P'&&_pOn)); return SVON ? on : !on; });
 var cuerpo = (SV.g||SVREC) ? svGrabHtml() : (SV.t==='G'?svGac():SV.t==='D'?svRed():SV.t==='F'?svInf():SV.t==='A'?svAprFotos():SV.t==='Q'?svAprCli():SV.t==='H'?svOff():SV.t==='P'?popPantalla():SV.t==='K'?svCon():(SV.t==='U'?svReuniones():(SV.t==='C'?svCapacit():(SV.t==='O'?svCoaching():(SV.t==='T'?svRuta():svResumen())))));
 setTimeout(svDespues, 0);
 return '<div class="svApp"><button class="svVol" onclick="if(svSucio()&&!confirm(\'Tenés algo sin guardar. ¿Volver igual? (queda el borrador)\'))return;svPantalla(0)">← Volver a la ruta</button>'
  +'<div class="svTop"><div><h1>'+(SVON?'🍸 Canal ON':(y.sup?'🏅 Mi equipo':'🎁 Material POP'))+'</h1><div class="mu">'+svEsc(y.nom)+(SVON?' · bares: check ON'+(svGacEs()?', gastos de las acciones':'')+(popEs()?' y material POP':''):(y.sup?' · reuniones, capacitaciones, coaching y rutas':' · material POP'))+'</div></div>'
  +(SVREC||!y.sup||SVON?'':'<button class="svB" onclick="SV.ed=null;SV.g={tt:SV.tt||\'E\'};svPintar();window.scrollTo(0,0)">🎙 Grabar</button>')+'</div>'
  +'<div class="svW"><div class="svNav">'+L.map(function(x){ return '<button class="'+(SV.t===x[0]&&!SV.g?'on':'')+'" onclick="svIr(\''+x[0]+'\')">'+x[2]+' '+x[1]+'</button>'; }).join('')
  +'<div class="mu" style="padding:12px">Lo que cargás llega a la oficina: ahí lo ven y bajan el Excel para Branca.</div></div>'
  +'<div class="svMain">'+cuerpo+'</div></div>'
  +((SV.ed&&SV.ed.k==='coa')||L.length<2?'':'<div class="svNavM'+(L.length>6?' n8':'')+'">'+L.map(function(x){ return '<button class="'+(SV.t===x[0]&&!SV.g?'on':'')+'" onclick="svIr(\''+x[0]+'\')"><b>'+x[2]+'</b>'+x[1].replace('Capacitaciones','Capacit.').replace('Ruta del día','Ruta').replace('Gastos de acciones','Gastos').replace('Material POP','POP')+'</button>'; }).join('')+'</div>')
  +'</div>'; }

/* ===== ✅ CHECK ON (v272) =====
   [stated] 17/11/2026, PEX Branca 2.4.01.02 (check de visibilidad ON), 1.1.03.01, 1.1.03.02 y 1.2.03.02: «Check ON»
   para el 308 (I. Mariano) y el 306 (Erica). Ficha de un cliente de su cartera (los ON primero; [stated] «si que
   aparezcan todos»: despues el resto de la cartera), cada item SI / NO / N/A (N/A no cuenta), exclusividad, fotos de
   carta y barra obligatorias, observaciones. Resultado «Cumple el 100%» o «Le falta: ...». Es un item mas de la app
   del supervisor (k:'con'): mismo guardado, misma cola, mismo buzon (v 955) y fotos a Storage sup/con/.
   Quien puede: G.su.cq (la oficina). Los items: G.su.ci = [[id, grupo, texto]] (editables en la oficina); cada check
   guarda su propia copia (its) para que un cambio de lista no cambie los checks viejos. */
var CON_EXC_T='Sin productos de la competencia en carta ni en barra';
function svEsCon(){ try{ var q=(G.su&&G.su.cq)||[]; for(var i=0;i<q.length;i++) if(String(q[i][0])===String(quien)) return 1; }catch(e){} return 0; }
function conItems(){ return ((G.su&&G.su.ci)||[]).map(function(x){ return [String(x[0]), String(x[1]||''), String(x[2]||'')]; }); }
function conClientes(){ try{ return (G.su&&G.su.cc&&G.su.cc[String(quien)])||[]; }catch(e){ return []; } }
function conUlt(n, sinId){ var L=svLista('con').filter(function(x){ return String(x.n)===String(n) && x.id!==sinId; }); return L[0]||null; }
function conRes(e){ var falt=[], sr=0, si=0, no=0, na=0;
 (e.its||[]).forEach(function(it){ var r=(e.r||{})[it[0]]; if(!r){ sr++; return; } if(r==='no'){ no++; falt.push(it[2]); } else if(r==='si') si++; else na++; });
 if(!e.exc) sr++;
 else if(e.exc==='si'){ if(!e.rx) sr++; else if(e.rx==='no'){ no++; falt.push(CON_EXC_T); } else if(e.rx==='si') si++; else na++; }
 var fc=(e.ar||[]).some(function(a){ return a.rol==='carta'; }), fb=(e.ar||[]).some(function(a){ return a.rol==='barra'; });
 return {falt:falt, sr:sr, si:si, no:no, na:na, fotos:fc&&fb, fc:fc, fb:fb}; }
function conAbrir(n){ var c=conClientes().filter(function(x){ return String(x[0])===String(n); })[0]; if(!c) return;
 SV.kres=null; SV.ed={id:svNuevoId('con'), k:'con', f:svHoy(), n:String(c[0]), cn:String(c[1]), cat:String(c[2]||''), on:c[3]?1:0, its:conItems(), r:{}, exc:'', rx:'', obs:'', ar:[]};
 svBorr(); svPintar(); window.scrollTo(0,0); }
function conResp(id, x){ var r=SV.ed.r; r[id]=(r[id]===x?'':x); if(!r[id]) delete r[id]; svBorr(); svPintar(); }
/* v275: [stated] «tiene que poder cargar varias fotos del on, en la carta por ejemplo hoy tengo uno con 6 hojas»:
   cada foto se SUMA (antes reemplazaba la anterior del mismo rol); cada una se puede sacar con su ✕. */
async function conFoto(inp, rol){ if(!SV.ed) return; var fs=Array.prototype.slice.call(inp.files||[]); inp.value=''; if(!fs.length) return;
 var ar=SV.ed.ar=(SV.ed.ar||[]);
 for(var q=0;q<fs.length;q++){ var f=fs[q], b=f, t=f.type||'image/jpeg';
  try{ if(/^image\//.test(t) && !/gif|svg/.test(t) && typeof punAchicar==='function'){ b=await punAchicar(f); t='image/jpeg'; } }catch(e){ b=f; }
  var k='a_'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
  try{ await svPut(k,b); }catch(e){ svAviso('No pude guardar la foto en el teléfono: '+((e&&e.message)||e)); break; }
  var nro=1; while(ar.some(function(a){ return a.n===rol+'_'+nro+'.jpg'; })) nro++;
  ar.push({k:k, n:rol+'_'+nro+'.jpg', t:t, sz:b.size, rol:rol}); }
 svBorr(); svPintar(); }
async function conFotoSacar(k){ if(!SV.ed || !confirm('¿Sacar esta foto?')) return; var ar=SV.ed.ar||[];
 for(var i=ar.length-1;i>=0;i--){ if(ar[i].k===k){ if(!ar[i].r){ try{ await svDel(k); }catch(e){} } ar.splice(i,1); } }
 svBorr(); svPintar(); }
function conLista(){
 var P=svPend().length, h='', C=conClientes(), hoy=svHoy(), mes=hoy.slice(0,7), M=svLista('con').filter(function(x){ return String(x.f).slice(0,7)===mes && String(x.by)===String(quien); });
 var vis={}; M.forEach(function(x){ if(!vis[x.n]) vis[x.n]=x; }); var nb=Object.keys(vis).length, nok=Object.keys(vis).filter(function(k){ return vis[k].ok; }).length;
 try{ var _y=svYo(); if(_y && !_y.sup) h+=svTuMesHtml(); }catch(e){}
 if(P) h+='<div class="svWarn">⚠ <b>'+P+(P===1?' cosa':' cosas')+' sin mandar a la oficina.</b> Salen solas cuando hay señal. <button class="svB ch" onclick="svVaciar(1)">Mandar ahora</button></div>';
 var b=svLs('sv_borr_'+quien, null); if(b && b.k==='con') h+='<div class="svTip" style="margin-bottom:10px">Tenés un check sin terminar de <b>'+svEsc(b.cn||'')+'</b>. <button class="svB ch" onclick="svSeguirBorr()">Seguir</button> <button class="svB ch" onclick="if(confirm(\'¿Tirar el borrador?\')){svBorrSacar();svPintar();}">Tirarlo</button></div>';
 if(SV.kres){ var R=SV.kres; h+='<div class="svC" style="border-left:5px solid '+(R.ok?'var(--ok)':'var(--ro)')+'"><h2 style="margin:0 0 4px">'+svEsc(R.cn)+'</h2>'
   +(R.ok?'<div style="font-size:19px;color:var(--ok);font-weight:800">✅ Cumple el 100%</div>':'<div style="font-size:17px;color:var(--ro);font-weight:800">Le falta:</div><div>'+R.falt.map(svEsc).join('<br>')+'</div>')
   +conEstadoHtml(R.id)+'</div>'; }
 var Ms=svLista('con').filter(function(x){ return String(x.by)===String(quien); }).slice(0,6);
 if(Ms.length) h+='<div class="svC"><div class="svBlk">LO ÚLTIMO QUE MANDASTE</div>'+Ms.map(function(x){ return '<div class="svPr"><span><b>'+svEsc(x.cn)+'</b><br><span class="mu">'+svFc(x.f)+' · '+(x.ok?'cumple el 100%':'le falta '+(x.falt||[]).length)+'</span></span><span style="text-align:right">'+conEstadoCorto(x.id)+'</span></div>'; }).join('')+'</div>';
 h+='<div class="svC"><h2>¿Qué cliente?</h2><div class="mu">La fecha y quién lo hizo se ponen solos.</div>'
  +'<div class="mu" style="margin-top:4px">Este mes: <b style="color:var(--fg)">'+nb+'</b> bares chequeados · <b style="color:var(--fg)">'+nok+'</b> cumplen el 100%</div>'
  +'<input class="svQ" id="conQ" placeholder="Buscar por nombre o número" oninput="conFiltrar(this.value)" style="margin-top:8px"></div>';
 if(!C.length) return h+'<div class="svTip">La oficina todavía no te mandó tu cartera.</div>';
 function fila(c){ var u=conUlt(c[0]);
  var est=u?('<span class="mu">último '+svFc(u.f).slice(0,5)+': </span>'+(u.ok?'<b style="color:var(--ok)">cumple</b>':'<b style="color:var(--ro)">le falta'+((u.falt||[]).length?' '+u.falt.length:'')+'</b>')):'<span class="mu">sin check</span>';
  return '<div class="svPr conF" data-s="'+svEsc((c[0]+' '+c[1]).toUpperCase())+'" style="cursor:pointer" onclick="conAbrir('+svA(String(c[0]))+')"><span><b>'+svEsc(c[1])+'</b><br><span class="mu">'+svEsc(c[0])+(c[2]?' · '+svEsc(c[2]):'')+'</span></span><span style="text-align:right;font-size:13px">'+est+'</span></div>'; }
 var on=C.filter(function(c){ return c[3]; }), ot=C.filter(function(c){ return !c[3]; });
 h+='<div class="svC conG"><div class="svBlk">Bares, restaurantes, boliches y hoteles ('+on.length+')</div>'+on.map(fila).join('')+'</div>';
 if(ot.length) h+='<div class="svC conG"><div class="svBlk">El resto de tu cartera ('+ot.length+')</div><div class="mu">No figuran como bar o restaurante en el programa; si alguno lo es, se puede chequear igual.</div>'+ot.map(fila).join('')+'</div>';
 return h; }
function conFiltrar(q){ q=String(q||'').toUpperCase().trim(); var L=document.querySelectorAll('.conF');
 for(var i=0;i<L.length;i++){ L[i].style.display=(!q||L[i].getAttribute('data-s').indexOf(q)>-1)?'':'none'; } }
function conBtns(v, fn, opts){ return '<div class="svSN">'+opts.map(function(o){ return '<button class="'+o[0]+(v===o[0]?' on':'')+'" onclick="'+fn+'(\''+o[0]+'\')">'+o[1]+'</button>'; }).join('')+'</div>'; }
function conFotoHtml(rol, tit, obl){ var A=(SV.ed.ar||[]).filter(function(x){ return x.rol===rol; });
 return '<div class="svPdv" style="padding:10px"><b>'+tit+'</b>'+(obl?' <span class="mu">(obligatoria)</span>':' <span class="mu">(opcional)</span>')+(A.length>1?' <span class="mu">· '+A.length+' fotos</span>':'')
  +A.map(function(a,i){ return '<div style="position:relative;margin-top:6px"><div id="svv_'+svEsc(a.k)+'" data-k="'+svEsc(a.k)+'" data-t="'+svEsc(a.t||'')+'" class="svVer"></div>'
    +'<button class="svB ch" style="margin-top:2px" onclick="conFotoSacar('+svA(a.k)+')">✕ sacar la foto '+(i+1)+'</button></div>'; }).join('')
  +'<div style="margin-top:6px"><label class="svB'+(A.length?' ch':' ok')+'" style="display:inline-block">📷 '+(A.length?'Agregar otra foto':'Sacar la foto')+'<input type="file" accept="image/*" capture="environment" style="display:none" onchange="conFoto(this,\''+rol+'\')"></label>'
  +' <label class="svB ch" style="display:inline-block">🖼 De la galería<input type="file" accept="image/*" multiple style="display:none" onchange="conFoto(this,\''+rol+'\')"></label></div>'
  +(rol==='carta'?'<div class="mu" style="margin-top:4px">Si la carta tiene varias hojas, sacale una foto a cada una.</div>':'')+'</div>'; }
function conEditor(){ var e=SV.ed, u=conUlt(e.n, e.id), s=conRes(e);
 var h='<div class="svC"><h2>'+svEsc(e.cn)+'</h2><div class="mu">'+svEsc(e.n)+(e.cat?' · '+svEsc(e.cat):'')+' · '+svFc(e.f)+' · '+svEsc((svYo()||{}).nom||quien)+'</div>';
 try{ h+=popTieneHtml(e.n); }catch(_p){}
 try{ h+=conAqHtml(e); }catch(_q){}
 if(u) h+=(u.ok?'<div class="svTip" style="margin-top:8px">La vez anterior ('+svFc(u.f)+') cumplía el 100%.</div>'
   :'<div class="svWarn" style="margin-top:8px">La vez anterior ('+svFc(u.f)+') le faltaba: <b>'+(u.falt||[]).map(svEsc).join(', ')+'</b></div>');
 h+='</div><div class="svC">';
 var last=''; (e.its||[]).forEach(function(it){ if(it[1]!==last){ h+='<div class="svBlk">'+svEsc(it[1])+'</div>'; last=it[1]; }
  h+='<div class="svPr"><span>'+svEsc(it[2])+'</span>'+conBtns((e.r||{})[it[0]]||'', 'conResp.bind(null,'+svA(it[0])+')', [['si','SI'],['no','NO'],['na','N/A']])+'</div>'; });
 h+='<div class="svBlk">EXCLUSIVIDAD</div><div class="svPr"><span>¿Tiene exclusividad acordada?</span>'+conBtns(e.exc, 'conExc', [['si','SÍ'],['no','NO']])+'</div>';
 if(e.exc==='si') h+='<div class="svPr"><span>'+CON_EXC_T+'</span>'+conBtns(e.rx, 'conRx', [['si','SI'],['no','NO'],['na','N/A']])+'</div>';
 h+='</div><div class="svC"><div class="svBlk">FOTOS</div>'+conFotoHtml('carta','Carta',1)+conFotoHtml('barra','Barra',1)+conFotoHtml('pop','POP pesado',0)
  +'<div class="svBlk">OBSERVACIONES</div>'+svTA('svKo', e.obs, 'SV.ed.obs', 'Escribí o tocá 🎤 para dictar', 3)+'</div>';
 if(!s.sr) h+=s.falt.length?'<div class="svC" style="border-left:5px solid var(--ro)"><b style="color:var(--ro)">Le falta:</b><br>'+s.falt.map(svEsc).join('<br>')+'</div>'
   :'<div class="svC" style="border-left:5px solid var(--ok)"><b style="color:var(--ok);font-size:18px">✅ Cumple el 100%</b></div>';
 var falta=[]; if(s.sr) falta.push(s.sr===1?'1 respuesta':s.sr+' respuestas'); if(!s.fc) falta.push('la foto de la carta'); if(!s.fb) falta.push('la foto de la barra');
 h+='<div style="margin:10px 0 30px"><button class="svB ok" style="font-size:17px;padding:12px 22px'+(falta.length?';opacity:.5':'')+'" onclick="conGuardar()">Mandar check</button> '
  +'<button class="svB" onclick="if(confirm(\'¿Salir? El borrador queda en el teléfono.\')){SV.ed=null;svPintar();}">Salir</button>'
  +(falta.length?'<div class="mu" style="margin-top:6px">Falta: '+falta.join(', ')+'.</div>':'')+'</div>';
 return h; }
function conExc(x){ SV.ed.exc=(SV.ed.exc===x?'':x); if(SV.ed.exc!=='si') SV.ed.rx=''; svBorr(); svPintar(); }
function conRx(x){ SV.ed.rx=(SV.ed.rx===x?'':x); svBorr(); svPintar(); }
function conGuardar(){ var e=SV.ed, s=conRes(e);
 if(s.sr){ svAviso('Faltan '+(s.sr===1?'1 respuesta':s.sr+' respuestas')+' (SI, NO o N/A en cada una).'); return; }
 if(!s.fotos){ svAviso('Faltan las fotos obligatorias: '+[s.fc?'':'carta', s.fb?'':'barra'].filter(Boolean).join(' y ')+'.'); return; }
 e.falt=s.falt; e.ok=s.falt.length?0:1; e.nsi=s.si; e.nno=s.no; e.nna=s.na;
 if(!svGuardarItem(e)) return;
 SV.kres={ok:e.ok, falt:e.falt, cn:e.cn, id:e.id}; SV.ed=null; svBorrSacar(); svPintar(); window.scrollTo(0,0); }
/* 4.31: [stated] 30/12/2026 control del canal ON del 308: «Estamos acá» en el Check ON (GPS en el local) */
function svOnD(){ var y=svYo(); var D=y&&G.su&&G.su.spv&&G.su.spv[String(y.id)]; return D&&D.on?D.on:null; }
function conAqHtml(e){ if(!svOnD()) return ''; var a=e.aq;
 return '<div class="svTip" style="margin-top:8px">'+(a&&a.length>=4?'📍 <b>Estamos acá</b> marcado a las '+svEsc(a[3])+' (±'+svEsc(a[2])+' m). <button class="svB ch" onclick="conAqMarcar()">Volver a marcar</button>'
  :'<b>📍 Tocá «Estamos acá» en el local.</b> Sin eso, este check no cuenta para el control del canal ON. <button class="svB ok" onclick="conAqMarcar()">📍 Estamos acá</button>')+'</div>'; }
function conAqMarcar(){ var e=SV.ed; if(!e) return; if(e.f!==svHoy()){ svAviso('Solo se marca el mismo día, en el local.'); return; }
 if(!navigator.geolocation){ svAviso('Este teléfono no da la ubicación.'); return; }
 var bien=function(p){ var c=p.coords||{}, d=new Date(); if(!SV.ed || SV.ed.k!=='con') return;
  SV.ed.aq=[Math.round(c.latitude*1e5)/1e5, Math.round(c.longitude*1e5)/1e5, Math.round(c.accuracy||0), String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')];
  svBorr(); svPintar(); };
 var mal=function(er){ svAviso(er&&er.code===1?'La ubicación está bloqueada en el teléfono. iPhone: Ajustes → Privacidad y seguridad → Localización → Sitios web de Safari → «Al usar la app».':'No se pudo tomar la ubicación. Probá de nuevo.'); };
 svAviso('Tomando la ubicación…');
 navigator.geolocation.getCurrentPosition(bien, function(er){ if(er&&er.code===1){ mal(er); return; } navigator.geolocation.getCurrentPosition(bien, mal, {enableHighAccuracy:false, timeout:20000, maximumAge:60000}); }, {enableHighAccuracy:true, timeout:15000, maximumAge:30000}); }
function svOnHtml(){ var D=svOnD(); if(!D) return ''; var mes=svHoy().slice(0,7), ya={};
 (D.L||[]).forEach(function(x){ ya[x[0]+'|'+x[1]]=1; });
 var nuevos=svLista('con').filter(function(c){ return String(c.f).slice(0,7)===mes && c.aq && c.aq.length>=4 && !ya[c.f+'|'+c.n]; });
 var ctl=+D.ctl||0, dias=+D.dias||0, min=+D.min||30, need=+D.need||2;
 var h='<div class="svC"><h2>🍸 Canal ON · control del mes</h2>'
  +'<div style="font-size:16px;margin:4px 0">Clientes ON controlados: <b style="color:'+(ctl>=min?'#1d6b3f':'#b42318')+'">'+ctl+'</b> de '+min
  +' · días de campo: <b style="color:'+(dias>=need?'#1d6b3f':'#b42318')+'">'+dias+'</b> de '+need+(nuevos.length?' · <b>'+nuevos.length+'</b> cargado'+(nuevos.length>1?'s':'')+' después, a confirmar':'')+'</div>'
  +'<div class="mu">Cuenta el Check ON de cada cliente ON de Resistencia con «📍 Estamos acá» marcado en el local (cada cliente una vez por mes). Un día de campo vale con '+(+D.dia||8)+' clientes o más controlados ese día. Es la mitad de tu parte variable: 25% los días de campo y 25% los clientes.</div>';
 var mal=(D.L||[]).filter(function(x){ return !x[3]; }).slice(-6);
 mal.forEach(function(x){ h+='<div class="mu" style="margin-top:4px">'+svFc(x[0])+' · '+svEsc(x[2])+' · <b style="color:#b42318">no cuenta: '+svEsc(x[4])+'</b></div>'; });
 return h+'</div>'; }

function svCon(){ return (SV.ed && SV.ed.k==='con') ? conEditor() : conLista(); }

/* ===== 🎁 MATERIAL POP (v273) =====
   [stated] 17/11/2026, PEX Branca 1.2.03.02 (trazabilidad del POP) y 1.1.11.10 (retiro de POP): «Material POP» para el
   308 y el 306 (los mismos del Check ON, G.su.cq). Entregar a un cliente (varios renglones marca + material + cantidad,
   observacion, foto opcional), Me llevo material (retiro), Lo que tengo encima (con Devolver). [stated] «deja uno para
   cargar un producto que no este en el telefono»: «Otro material…» (texto libre, la oficina lo agrega a la lista).
   Es un item mas de la app del supervisor (k:'pop', t: ent|ret|dev, r:[[marca, material, cant, nuevo]]): misma cola y
   mismo buzon. G.su.pm = marcas, G.su.pa = materiales, G.su.pt = {cliente: [[f, marca, material, cant]]} (lo cargado en
   la oficina), G.su.pv = {quien: [[f, t, marca, material, cant]]} (retiros/devoluciones/entregas cargados en la oficina). */
var POP_TT={ent:'Entrega', ret:'Retiro', dev:'Devolución', pas:'Le di a', rec:'Recibí de'};
/* v273: quienes manejan POP = G.su.pq [[id, nombre, ON|OFF]] (306 y 308 el ON, 206 el OFF) */
function popEs(){ try{ var q=(G.su&&G.su.pq)||[]; for(var i=0;i<q.length;i++) if(String(q[i][0])===String(quien)) return q[i]; }catch(e){} return null; }
function popTipoMio(){ var p=popEs(); return p&&p[2]==='OFF'?'OFF':'ON'; }
function popMarcas(){ return ((G.su&&G.su.pm)||['Branca','Carpano','Sernova','Gin Spirito Blu','Brancamenta']).map(function(x){ return String(Array.isArray(x)?x[0]:x); }); }
/* materiales: [[nombre, ON|OFF]] */
function popMats(){ return ((G.su&&G.su.pa)||[]).map(function(x){ return Array.isArray(x)?[String(x[0]), String(x[1]||'ON')]:[String(x),'ON']; }); }
/* clientes: los de su cartera primero; buscando, todos */
function popClientes(){ var P=(G.su&&G.su.pc)||[], K=((G.su&&G.su.pk)||{})[String(quien)]||[], m={}; K.forEach(function(n){ m[String(n)]=1; });
 return P.map(function(c){ return [String(c[0]), String(c[1]), String(c[2]||''), m[String(c[0])]?1:0]; }); }
function popLista(){ var A=(G.su&&G.su.pn)||[]; return svLista('pop').filter(function(it){ return A.indexOf(it.id)<0; }); }
function popCli(n){ return popClientes().filter(function(c){ return c[0]===String(n); })[0]||null; }
/* lo que tiene el cliente: oficina + items del telefono (de cualquiera) */
function popTiene(n){ var L=[];
 (((G.su&&G.su.pt)||{})[String(n)]||[]).forEach(function(x){ L.push({f:x[0], m:x[1], mt:x[2], q:x[3]}); });
 popLista().forEach(function(it){ if(it.t!=='ent' || String(it.n)!==String(n)) return; (it.r||[]).forEach(function(r){ L.push({f:it.f, m:r[0], mt:r[1], q:r[2]}); }); });
 return L.sort(function(a,b){ return String(b.f).localeCompare(String(a.f)); }); }
function popTieneHtml(n, corto){ if(!popEs() && !svEsCon()) return ''; var L=popTiene(n); if(!L.length) return corto?'':'';
 return '<div class="svTip" style="margin:8px 0;background:#fff8e6;border-color:#f0d58c"><b>🎁 Material FBD que tiene</b>'
  +L.slice(0,12).map(function(x){ return '<div>'+svFc(x.f).slice(0,5)+'/'+String(x.f).slice(2,4)+' · '+svEsc(x.q)+' '+svEsc(String(x.mt).toLowerCase())+' <b>'+svEsc(x.m)+'</b></div>'; }).join('')
  +(L.length>12?'<div class="mu">… y '+(L.length-12)+' más</div>':'')+(corto?'':'<div class="mu">Fijate si sigue puesto.</div>')+'</div>'; }
/* lo que tengo encima: retiros − devoluciones − lo que entregue (sin bajar de 0), en orden de fecha */
function popEncima(){ var M=[];
 (((G.su&&G.su.pv)||{})[String(quien)]||[]).forEach(function(x){ M.push({f:x[0], t:x[1], m:x[2], mt:x[3], q:+x[4]||0, o:0}); });
 popLista().forEach(function(it){ if(it.t==='pas' && String(it.ai)===String(quien) && String(it.by)!==String(quien)){ (it.r||[]).forEach(function(r){ M.push({f:it.f, t:'ret', m:r[0], mt:r[1], q:+r[2]||0, o:+it.rev||0}); }); return; } if(String(it.by)!==String(quien)) return; (it.r||[]).forEach(function(r){ M.push({f:it.f, t:it.t, m:r[0], mt:r[1], q:+r[2]||0, o:+it.rev||0}); }); });
 M.sort(function(a,b){ return String(a.f).localeCompare(String(b.f)) || (a.o-b.o); });
 var P={}; M.forEach(function(x){ var k=x.m+'|'+x.mt; P[k]=P[k]||0; if(x.t==='ret') P[k]+=x.q; else if(x.t==='dev') P[k]=Math.max(0,P[k]-x.q); else if(x.t==='ent'||x.t==='pas') P[k]=Math.max(0,P[k]-x.q); });
 return Object.keys(P).filter(function(k){ return P[k]>0; }).map(function(k){ var z=k.split('|'); return [z[0], z[1], P[k]]; }); }
function popNuevo(t, n, a){ var c=null; if(n){ c=popCli(n); if(!c) return; }
 SV.pres=null; SV.ed={id:svNuevoId('pop'), k:'pop', t:t, f:svHoy(), n:c?String(c[0]):'', cn:c?String(c[1]):'', a:a||'', r:[[popMarcas()[0]||'', '', '', 0]], obs:'', ar:[]};
 svBorr(); svPintar(); window.scrollTo(0,0); }
function popElegirCli(){ SV.pres=null; SV.ed=null; SV.pcli=1; svPintar(); window.scrollTo(0,0); }
/* buscador: sin escribir, su cartera; escribiendo 2 letras, todos los clientes (pinta solo los primeros 60) */
function popFiltrar(q){ q=String(q||'').toUpperCase().trim(); var C=popClientes(), el=document.getElementById('popLis'); if(!el) return;
 var L=C.filter(function(c){ return q.length<2 ? c[3] : (c[0]+' '+c[1]).toUpperCase().indexOf(q)>-1; });
 L.sort(function(a,b){ return (b[3]-a[3]) || a[1].localeCompare(b[1]); });
 el.innerHTML=(L.length?L.slice(0,60).map(function(c){ var T=popTiene(c[0]); return '<div class="svPr" style="cursor:pointer" onclick="SV.pcli=0;popNuevo(\'ent\','+svA(c[0])+')"><span><b>'+svEsc(c[1])+'</b><br><span class="mu">'+svEsc(c[0])+(c[2]?' · '+svEsc(c[2]):'')+(c[3]?'':' · otra cartera')+'</span></span><span class="mu" style="text-align:right">'+(T.length?'tiene '+T.length+(T.length===1?' entrega':' entregas'):'')+'</span></div>'; }).join(''):'<div class="mu">No encuentro ese cliente.</div>')
  +(L.length>60?'<div class="mu">… y '+(L.length-60)+' más: escribí más letras.</div>':'')+(q.length<2?'<div class="mu" style="margin-top:6px">Para un cliente de otra cartera, escribí el nombre o el número.</div>':''); }
/* 206: le da material a un repositor o vendedor */
function popElegirPers(){ var P=(G.su&&G.su.pp)||[]; SV.pres=null; SV.ed=null; SV.pper=1; svPintar(); window.scrollTo(0,0); }
function popPersOtro(){ var n=prompt('¿A quién le das material? (nombre)'); if(n && n.trim()){ SV.pper=0; popNuevo('pas','',n.trim()); } }
function popRen(i, j, v){ var r=SV.ed.r[i];
 if(j===1 && v==='__otro'){ var n=prompt('¿Qué material es? (escribilo como querés que quede, ej.: Hielera)'); if(n && n.trim()){ r[1]=n.trim(); r[3]=1; } svBorr(); svPintar(); return; }
 if(j===1) r[3]=0; r[j]=(j===2?(v===''?'':Math.max(0,parseInt(v,10)||0)):v); svBorr(); if(j!==2) svPintar(); }
function popPantalla(){
 if(SV.ed && SV.ed.k==='pop') return popEditor();
 var P=svPend().length, h='';
 try{ var _y=svYo(); if(_y && !_y.sup) h+=svTuMesHtml(); }catch(e){}
 if(P) h+='<div class="svWarn">⚠ <b>'+P+(P===1?' cosa':' cosas')+' sin mandar a la oficina.</b> Salen solas cuando hay señal. <button class="svB ch" onclick="svVaciar(1)">Mandar ahora</button></div>';
 var b=svLs('sv_borr_'+quien, null); if(b && b.k==='pop') h+='<div class="svTip" style="margin-bottom:10px">Tenés '+(b.t==='ent'?'una entrega':'un retiro')+' sin terminar. <button class="svB ch" onclick="svSeguirBorr()">Seguir</button> <button class="svB ch" onclick="if(confirm(\'¿Tirar el borrador?\')){svBorrSacar();svPintar();}">Tirarlo</button></div>';
 if(SV.pres){ var R=SV.pres; h+='<div class="svC" style="border-left:5px solid var(--ok)"><b style="color:var(--ok)">Listo, guardado.</b><div>'+R.r.map(function(r){ return svEsc(r[2]+' '+String(r[1]).toLowerCase()+' '+r[0]); }).join('<br>')+(R.cn?'<br>a <b>'+svEsc(R.cn)+'</b>':'')+'</div><div class="mu">Sale solo a la oficina (sin señal queda esperando).</div></div>'; }
 if(SV.pcli){ var C=conClientes();
  h+='<div class="svC"><h2>🎁 Entregar · ¿a qué cliente?</h2><input class="svQ" id="popQ" placeholder="Buscar por nombre o número" oninput="popFiltrar(this.value)"><button class="svB ch" style="margin-top:6px" onclick="SV.pcli=0;svPintar()">‹ Volver</button></div>'
   +'<div class="svC" id="popLis"></div>';
  setTimeout(function(){ popFiltrar(''); }, 0);
  return h; }
 if(SV.pper){ var PP=(G.su&&G.su.pp)||[];
  h+='<div class="svC"><h2>🤝 ¿A quién le das material?</h2><div class="mu">Si tiene la app, le queda a ella para que lo entregue en los bares y lo rinda. A un repositor o vendedor sin app, sale de tu stock y queda anotado a su nombre.</div><button class="svB ch" style="margin-top:6px" onclick="SV.pper=0;svPintar()">‹ Volver</button></div>'
   +(popGenteApp().length?'<div class="svC"><div class="svBlk">CON LA APP (LO RINDEN ELLOS)</div>'+popGenteApp().map(function(p){ return '<div class="svPr" style="cursor:pointer" onclick="popNuevoPase('+svA(p[0])+','+svA(p[1])+')"><span><b>'+svEsc(p[1])+'</b> <span class="mu">'+svEsc(p[0])+'</span></span></div>'; }).join('')+'</div>':'')+'<div class="svC"><div class="svBlk">REPOSITORES Y VENDEDORES</div>'+PP.map(function(p){ return '<div class="svPr" style="cursor:pointer" onclick="SV.pper=0;popNuevo(\'pas\',\'\','+svA(p)+')"><span><b>'+svEsc(p)+'</b></span></div>'; }).join('')
   +'<button class="svB" style="margin-top:8px" onclick="popPersOtro()">✏️ Otra persona…</button></div>';
  return h; }
 var E=popEncima();
 h+=popRecibidosHtml();
 h+='<div class="svC"><h2>🎁 Material POP</h2><div class="mu">Lo que entregás descuenta del stock. La fecha y quién se ponen solos.</div>'
  +'<button class="svB ok" style="display:block;width:100%;font-size:17px;padding:13px;margin:10px 0 6px" onclick="popElegirCli()">🎁 Entregar a un cliente</button>'
  +'<button class="svB ok" style="display:block;width:100%;font-size:16px;padding:12px;margin:6px 0" onclick="popElegirPers()">🤝 Le doy material a otra persona</button>'
  +'<button class="svB" style="display:block;width:100%;font-size:16px;padding:12px;margin:6px 0" onclick="popNuevo(\'ret\')">📦 Me llevo material</button></div>'
  +'<div class="svC"><div class="svBlk">🎒 LO QUE TENGO ENCIMA</div><div class="mu">Lo que retiraste y todavía no entregaste.</div>'
  +(E.length?E.map(function(x){ return '<div class="svPr"><span><b>'+x[2]+'</b> '+svEsc(x[1])+' · '+svEsc(x[0])+'</span><button class="svB ch" onclick="popDevolver('+svA(x[0])+','+svA(x[1])+','+x[2]+')">Devolver</button></div>'; }).join(''):'<div class="mu" style="margin-top:6px">No tenés nada encima.</div>')+'</div>';
 var mis=popLista().filter(function(it){ return String(it.by)===String(quien); }).slice(0,15);
 if(mis.length) h+='<div class="svC"><div class="svBlk">LO ÚLTIMO QUE CARGASTE</div>'+mis.map(function(it){ return '<div class="svPr"><span>'+svFc(it.f).slice(0,5)+' · <b>'+(POP_TT[it.t]||it.t)+'</b>'+(it.cn?' · '+svEsc(it.cn):'')+(it.a?' '+svEsc(it.a):'')+'<br><span class="mu">'+(it.r||[]).map(function(r){ return svEsc(r[2]+' '+String(r[1]).toLowerCase()+' '+r[0]); }).join(' · ')+'</span></span></div>'; }).join('')+'</div>';
 return h; }
function popDevolver(m, mt, q){ var n=prompt('¿Cuántos '+mt.toLowerCase()+' de '+m+' devolvés al depósito?', String(q)); if(n===null) return; n=parseInt(n,10)||0; if(n<=0) return; if(n>q){ svAviso('Tenés '+q+' encima.'); return; }
 var it={id:svNuevoId('pop'), k:'pop', t:'dev', f:svHoy(), n:'', cn:'', r:[[m, mt, n, 0]], obs:'', ar:[]};
 if(svGuardarItem(it)){ SV.pres={r:it.r, cn:''}; svPintar(); } }
function popEditor(){ var e=SV.ed, M=popMarcas(), A=popMats(), yo=popTipoMio(), h='';
 h+='<div class="svC"><h2>'+(e.t==='ent'?'🎁 Entregar':(e.t==='pas'?'🤝 Le doy material a '+svEsc(e.a):'📦 Me llevo material'))+'</h2>';
 if(e.t==='ent') h+='<div><b>'+svEsc(e.cn)+'</b></div><div class="mu">'+svEsc(e.n)+' · '+svFc(e.f)+' · '+svEsc((svYo()||{}).nom||quien)+'</div>'+popTieneHtml(e.n,1);
 else if(e.t==='pas') h+='<div class="mu">'+svFc(e.f)+' · '+svEsc((svYo()||{}).nom||quien)+'. '+(e.ai?'Pasa de lo que tenés encima a <b>'+svEsc(e.a)+'</b>, que lo entrega en los bares y lo rinde. Le va a aparecer para que confirme que lo recibió.':'Sale del stock y queda a nombre de '+svEsc(e.a)+'.')+'</div>';
 else h+='<div class="mu">Del depósito / oficina · '+svFc(e.f)+' · '+svEsc((svYo()||{}).nom||quien)+'. Queda «encima» tuyo hasta que lo entregues o lo devuelvas.</div>';
 h+='</div><div class="svC"><div class="svBlk">'+(e.t==='ret'?'QUÉ TE LLEVÁS':'QUÉ ENTREGÁS')+'</div>';
 e.r.forEach(function(r,i){ var ops=A.slice(); if(r[1] && !ops.some(function(o){ return o[0]===r[1]; })) ops.push([r[1], yo]);
  var grp=[yo, 'AMB', yo==='ON'?'OFF':'ON'].map(function(t){ var L=ops.filter(function(o){ return o[1]===t; }); return L.length?'<optgroup label="'+(t==='AMB'?'Material ON u OFF (lo elegís al repartir)':'Material '+t)+'">'+L.map(function(o){ return '<option'+(r[1]===o[0]?' selected':'')+'>'+svEsc(o[0])+'</option>'; }).join('')+'</optgroup>':''; }).join('');
  h+='<div class="svPdv" style="padding:8px"><div style="display:flex;gap:6px"><select class="svQ" style="flex:2" onchange="popRen('+i+',0,this.value)">'+M.map(function(m){ return '<option'+(r[0]===m?' selected':'')+'>'+svEsc(m)+'</option>'; }).join('')+'</select>'
   +'<input class="svQ" style="flex:1" type="number" inputmode="numeric" min="1" placeholder="Cant." value="'+svEsc(r[2])+'" oninput="popRen('+i+',2,this.value)"></div>'
   +'<select class="svQ" onchange="popRen('+i+',1,this.value)"><option value=""'+(r[1]?'':' selected')+'>— material —</option>'+grp+'<option value="__otro">✏️ Otro material (no está en la lista)…</option></select>'
   +(r[3]?'<div class="mu">Material nuevo: le llega a la oficina para agregarlo a la lista.</div>':'')
   +(e.r.length>1?'<button class="svB ch" onclick="SV.ed.r.splice('+i+',1);svBorr();svPintar()">✕ sacar renglón</button>':'')+'</div>'; });
 h+='<button class="svB" onclick="SV.ed.r.push([SV.ed.r[SV.ed.r.length-1][0],\'\',\'\',0]);svBorr();svPintar()">＋ Otro renglón</button>';
 if(e.t==='ent') h+='<div class="svBlk">OBSERVACIÓN</div>'+svTA('svPo', e.obs, 'SV.ed.obs', 'Opcional', 2)+'<div class="svBlk">FOTO DEL MATERIAL PUESTO</div>'+conFotoHtml('pop','Foto',0);
 var _rl=e.r.filter(function(r){ return r[1] || (+r[2]>0); }), ok=_rl.length>0 && _rl.every(function(r){ return r[0] && r[1] && (+r[2]>0); });
 h+='</div><div style="margin:10px 0 30px"><button class="svB ok" style="font-size:17px;padding:12px 22px'+(ok?'':';opacity:.5')+'" onclick="popGuardar()">'+(e.t==='ent'?'Guardar entrega':(e.t==='pas'?'Guardar':'Guardar retiro'))+'</button> <button class="svB" onclick="if(confirm(\'¿Salir? El borrador queda en el teléfono.\')){SV.ed=null;svPintar();}">Salir</button>'
  +(ok?'':'<div class="mu" style="margin-top:6px">Completá marca, material y cantidad en cada renglón.</div>')+'</div>';
 return h; }
function popGuardar(){ var e=SV.ed;
 /* v280: un renglon vacio del todo se descarta solo (el 18/11 no dejaba guardar por uno que quedo de mas) */
 var _r=e.r.filter(function(r){ return r[1] || (+r[2]>0); });
 if(!_r.length){ svAviso('Poné al menos un material con su cantidad.'); return; }
 var _mal=-1; _r.forEach(function(r,i){ if(_mal<0 && !(r[0] && r[1] && (+r[2]>0))) _mal=i; });
 if(_mal>-1){ var _x=_r[_mal]; svAviso('El renglón '+(_mal+1)+' está a medias: falta '+(!_x[1]?'el material':(!_x[0]?'la marca':'la cantidad'))+'.'); return; }
 e.r=_r;
 e.r=e.r.map(function(r){ return [r[0], r[1], +r[2], r[3]?1:0]; });
 if(!svGuardarItem(e)) return; SV.pres={r:e.r, cn:e.cn||e.a||''}; SV.ed=null; svBorrSacar(); svPintar(); window.scrollTo(0,0); }

/* v275: [stated] «algo que le confirme que esta todo bien y paso»: estado de cada check, con sus fotos */
function conEstado(id){ var it=(svLoc()||{})[id]||svItems()[id]; if(!it) return null; var A=it.ar||[], up=A.filter(function(a){ return a.r; }).length;
 return {n:A.length, up:up, pend:svPend().indexOf(id)>-1, perd:A.filter(function(a){ return a.perd; }).length}; }
function conEstadoHtml(id){ var s=conEstado(id); if(!s) return '';
 if(!s.pend) return '<div style="margin-top:8px;padding:8px;border-radius:8px;background:#e6f4ea;color:#1d7a46;font-weight:800">✅ Llegó a la oficina: el check y '+(s.n===1?'la foto':'las '+s.n+' fotos')+'.</div>';
 return '<div style="margin-top:8px;padding:8px;border-radius:8px;background:#fff4e0;color:#8a5300;font-weight:700">⏳ Mandando… fotos subidas: '+s.up+' de '+s.n+'.'+(s.perd?' ⚠ '+s.perd+' foto(s) no se encuentran en el teléfono.':'')+'<br><span class="mu">Si no hay señal queda guardado y sale solo. No borres nada.</span> <button class="svB ch" onclick="svVaciar(1)">Mandar ahora</button></div>'; }
function conEstadoCorto(id){ var s=conEstado(id); if(!s) return ''; return s.pend?'<span style="color:#8a5300;font-weight:700">⏳ '+s.up+'/'+s.n+' fotos</span>':'<span style="color:#1d7a46;font-weight:700">✅ llegó ('+s.n+' fotos)</span>'; }

/* v278: el parte de preventistas del ultimo dia cargado (lo arma la oficina: G.su.pd) */
function svParteHtml(){ var D=G.su&&G.su.pd; if(!D||!D.l||!D.l.length) return '';
 var C={verde:'#1c7a44',amarillo:'#d9a400',rojo:'#b4342a',gris:'#9aa3ad'}, o={rojo:0,amarillo:1,verde:2,gris:3};
 function hh(m){ return m<0?'—':(('0'+Math.floor(m/60)).slice(-2)+':'+('0'+(m%60)).slice(-2)); }
 var L=D.l.slice().sort(function(a,b){ return o[a[2]]-o[b[2]]; });
 return '<div class="svC"><h2 style="margin:0 0 6px">🚦 Parte de preventistas · '+svFc(D.f)+'</h2><div class="mu">Ruta del día contra lo que compraron y la hora del primer y último pedido.</div>'
  +L.map(function(x){ return '<div style="display:flex;gap:8px;align-items:center;padding:6px 0;border-bottom:1px solid #e3e8ee"><span style="width:14px;height:14px;border-radius:50%;background:'+(C[x[2]]||C.gris)+'"></span><b style="flex:1">'+svEsc(x[1])+'</b><span class="mu">'+(x[3]<0?'':x[3]+'% de la ruta'+(x[4]>=0?' (suele '+x[4]+'%)':''))+' · '+hh(x[5])+' a '+hh(x[6])+(x[10]>0?' · '+x[10]+' hueco(s)':'')+'</span></div>'; }).join('')+'</div>'; }

/* v280: «Tu mes»: el termómetro propio, con lo de la oficina más lo que cargó y todavía no llegó */
var SVTM_AB='';
function svTuMesDatos(){ var D=G.su&&G.su.tm&&G.su.tm[String(quien)]; if(!D||!D.t) return null;
 var off={}; ((G.su&&G.su.it)||[]).forEach(function(x){ if(x&&x.id) off[x.id]=1; });
 var L=svLoc(), mes=svHoy().slice(0,7), T=D.t.map(function(t){ return {id:t.id, nom:t.nom, h:t.h, m:t.m, falta:(t.falta||[]).slice()}; });
 function tm(id){ return T.filter(function(t){ return t.id===id; })[0]; }
 Object.keys(L).forEach(function(k){ var x=L[k]; if(!x||x.borr||off[k]) return; var t;
  if(x.k==='coa' && (t=tm('coa'))){ var i=-1; t.falta.forEach(function(f,j){ if(String(f[0])===String(x.v)) i=j; }); if(i>-1){ t.falta.splice(i,1); t.h++; } return; }
  if(String(x.f).slice(0,7)!==mes) return;
  if(x.k==='con' && (t=tm('con'))){ var i2=-1; t.falta.forEach(function(f,j){ if(String(f[0])===String(x.n)) i2=j; }); if(i2>-1){ t.falta.splice(i2,1); t.h++; } return; }
  if(x.k==='reu' && x.tt==='E' && (t=tm('reuE'))){ t.h++; return; }
  if(x.k==='cap' && (t=tm('cap'))){ t.h++; return; }
  if(x.k==='pop' && (x.t==='ent' || (x.t==='pas' && !x.ai)) && (t=tm('pop'))){ t.h++; return; } });
 T.forEach(function(t){ t.p=t.m?Math.min(100,t.h/t.m*100):null; });
 var V=T.filter(function(t){ return t.p!==null; });
 return {mes:D.mes, t:T, g:V.length?V.reduce(function(a,t){ return a+t.p; },0)/V.length:null}; }
function svTuMesHtml(){ var D=svTuMesDatos(); if(!D) return '';
 var C={r:'#b4342a',a:'#c98e00',v:'#1c7a44',g:'#9aa3ad'};
 function col(p){ return p===null?'g':(p>=90?'v':(p>=70?'a':'r')); }
 var hoy=new Date(), fin=new Date(hoy.getFullYear(), hoy.getMonth()+1, 0), quedan=Math.max(0, fin.getDate()-hoy.getDate());
 var g=D.g, cg=col(g);
 var h='<div class="svC"><h2 style="margin:0 0 2px">🌡 Tu mes</h2><div class="mu">'+svFc(D.mes+'-01').slice(3)+' · quedan '+quedan+' días · tocá un tema para ver qué te falta</div>'
  +'<div style="display:flex;align-items:center;gap:12px;margin:10px 0;padding:10px;border-radius:12px;background:'+(cg==='v'?'#e6f4ea':(cg==='a'?'#fff4d6':(cg==='r'?'#fde7e5':'#eef1f4')))+'">'
  +'<div style="width:14px;height:58px;border-radius:7px;background:#fff;position:relative;overflow:hidden;border:1px solid #d8dee5"><div style="position:absolute;bottom:0;left:0;right:0;height:'+(g===null?0:Math.max(6,g))+'%;background:'+C[cg]+'"></div></div>'
  +'<div><div style="font-size:28px;font-weight:800;color:'+C[cg]+'">'+(g===null?'—':Math.round(g)+'%')+'</div><div class="mu">'+(g===null?'todavía sin metas':(cg==='v'?'venís bien':(cg==='a'?'venís amarillo':'venís atrasado')))+'</div></div></div>';
 D.t.forEach(function(t){ var c=col(t.p), ab=SVTM_AB===t.id;
  h+='<div style="padding:8px 0;border-top:1px solid #e3e8ee;cursor:pointer" onclick="SVTM_AB=SVTM_AB===\''+t.id+'\'?\'\':\''+t.id+'\';svPintar()">'
   +'<div style="display:flex;justify-content:space-between;font-size:15px"><span>'+svEsc(t.nom)+'</span><b style="color:'+C[c]+'">'+(t.p===null?'—':Math.round(t.p)+'%')+'</b></div>'
   +'<div style="display:flex;align-items:center;gap:8px;margin-top:4px"><div style="flex:1;height:7px;border-radius:4px;background:#eef1f4"><div style="height:7px;border-radius:4px;width:'+(t.p||0)+'%;background:'+C[c]+'"></div></div>'
   +'<span class="mu" style="min-width:74px;text-align:right">'+(t.m?t.h+' de '+t.m:t.h+' · sin meta')+'</span></div>'
   +(ab?(t.falta.length?'<div class="mu" style="margin-top:6px">Te falta: '+t.falta.map(function(f){ return '<b>'+svEsc(f[1])+'</b>'; }).join(', ')+'</div>':'<div class="mu" style="margin-top:6px">'+(t.m?(t.h>=t.m?'¡Completo!':'Te faltan '+(t.m-t.h)+'.'):'La oficina todavía no le puso meta.')+'</div>'):'')+'</div>'; });
 return h+'<div class="mu" style="margin-top:6px">Rojo menos de 70% · amarillo 70 a 90% · verde 90% o más. Lo que cargás se suma enseguida; los números de la oficina se actualizan cuando publica.</div></div>'; }
/* v280: pases a otra persona con la app (rinde ella) y el «Lo recibí» */
function popNuevoPase(id, nom){ SV.pper=0; popNuevo('pas','',nom); if(SV.ed){ SV.ed.ai=String(id); SV.ed.ain=String(nom); svBorr(); svPintar(); } }
function popRecibidos(){ var conf={};
 popLista().forEach(function(it){ if(it.t==='rec' && it.ref) conf[String(it.ref)]=1; });
 return popLista().filter(function(it){ return it.t==='pas' && String(it.ai)===String(quien); }).map(function(it){ return {it:it, ok:!!conf[it.id]}; }); }
function popRecibi(id){ var it=null; popLista().forEach(function(x){ if(x.id===id) it=x; }); if(!it) return;
 var n={id:svNuevoId('pop'), k:'pop', t:'rec', f:svHoy(), ref:id, n:'', cn:'', a:String(it.byn||it.by||''), r:[], obs:'', ar:[]};
 if(svGuardarItem(n)){ svAviso('Listo, le avisamos a la oficina que lo recibiste.'); svPintar(); } }
function popRecibidosHtml(){ var L=popRecibidos().filter(function(x){ return !x.ok; }); if(!L.length) return '';
 return '<div class="svC" style="border-left:5px solid #c98e00"><div class="svBlk">📥 TE PASARON MATERIAL</div><div class="mu">Confirmá que lo tenés. Después lo entregás en los bares como siempre (con la foto) o lo devolvés.</div>'
  +L.map(function(x){ var it=x.it; return '<div class="svPr"><span><b>'+svEsc(it.byn||it.by)+'</b> · '+svFc(it.f).slice(0,5)+'<br><span class="mu">'+(it.r||[]).map(function(r){ return svEsc(r[2]+' '+String(r[1]).toLowerCase()+' '+r[0]); }).join(' · ')+'</span></span><button class="svB ok" onclick="popRecibi('+svA(it.id)+')">✔ Lo recibí</button></div>'; }).join('')+'</div>'; }
function popGenteApp(){ return ((G.su&&G.su.pq)||[]).filter(function(p){ return String(p[0])!==String(quien); }); }


/* ===== 🎉 ACTIVACIONES DE BRANCA (v298) =====
   [stated] 25/11/2026: «en la pestaña branca activaciones, agregando aparte de canal on off, y ahi adentro separado
   activaciones off y on»; «eso cargan ellos sale en el sistema y se puede hacer un resumen mensual para enviar si es
   necesario con fotos etc en power o excel, despues en el resto de los telefonos de los vendedores y 800 tb se ve las
   actividades que se hacen y se hicieron»; «armamos lo de la activaciones asi como esta» (Activaciones_muestra.html);
   los tipos «deja para agrega a mano, y que eso se tome ya como nuevas caracteristicas para las proximas».
   Cargan los de G.su.aq (206, 306 y 308): un item mas de la app del supervisor (k:'act'), mismo guardado, misma cola,
   mismo buzon y fotos a Storage sup/act/. Primero se ANOTA (est:'plan'); el dia que se hace se marca HECHA con fotos o
   NO SE HIZO con el motivo (y si se pasa a otra fecha, se anota sola la nueva). Una anotada no se borra.
   Los demas (vendedores que venden Branca y la direccion) solo VEN: G.act = {l:[items], u:{ruta:enlace}, tp:[tipos], qn}. */
var ACTPANT=0, ACTV={c:'OFF', ed:null, modo:'', ab:'', orig:''};
(function(){ try{ var s=document.createElement('style'); s.textContent=
 '.acSw{display:flex;margin:10px 0;border:1.5px solid #0e5a9b;border-radius:10px;overflow:hidden}.acSw button{flex:1;border:0;padding:11px;font-weight:800;font-size:15px;background:#fff;color:#0e5a9b;cursor:pointer}.acSw button.on{background:#0e5a9b;color:#fff}'
+'.acIt{display:flex;gap:10px;padding:10px 0;border-top:1px solid #eef1f4;align-items:flex-start;cursor:pointer}'
+'.acFe{flex:none;width:48px;text-align:center;background:#eef4fa;border-radius:8px;padding:4px 0;font-weight:800;color:#0e5a9b;font-size:19px;line-height:1.05}.acFe small{display:block;font-size:10.5px;font-weight:700}'
+'.acEs{font-size:12px;font-weight:800;border-radius:6px;padding:2px 7px;display:inline-block;margin-top:3px}.acPl{background:#e6effa;color:#0e5a9b}.acHe{background:#e3f4e9;color:#1a7f4b}.acNo{background:#fbe9e7;color:#a1443a}.acHoy{background:#fff1d6;color:#9a5d00}'
+'.acRo{background:#eef4fa;border-radius:10px;padding:9px 11px;margin:0 0 10px;font-size:14px;color:#3d4f64}'
+'.acFt{display:inline-flex;align-items:center;justify-content:center;width:96px;height:96px;border-radius:8px;border:1px solid #d9ded9;margin:4px 6px 4px 0;vertical-align:middle;background:#eef2f6;overflow:hidden;position:relative;font-size:12px;color:#5d6b7c;text-align:center}'
+'.acFt img{width:100%;height:100%;object-fit:cover;display:block;cursor:pointer}.acFt button{position:absolute;top:3px;right:3px;border:0;border-radius:50%;width:28px;height:28px;background:rgba(0,0,0,.6);color:#fff;font-weight:800;cursor:pointer}';
 s.id='acCss'; document.head.appendChild(s); }catch(e){} })();
var AC_DS=['DOM','LUN','MAR','MIÉ','JUE','VIE','SÁB'], AC_MS=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
function actG(){ try{ return (typeof G!=='undefined' && G.act) ? G.act : null; }catch(e){ return null; } }
/* los que cargan: la oficina los pone en G.su.aq */
function actEs(){ try{ return !!(G.su && ((G.su.aq||[]).map(String).indexOf(String(quien))>-1) && svYo()); }catch(e){ return false; } }
/* los que ven: los que cargan, los vendedores que venden Branca (v.ac, lo pone la oficina) y la direccion (archivo sin vendedores) */
function actVe(v){ if(actEs()) return true; try{ if(!actG()) return false; if(v && v.ac) return true; return !v && (!G.vs || !G.vs.length); }catch(e){ return false; } }
function actLista(){ var o={}, A=actG();
 ((A&&A.l)||[]).forEach(function(x){ if(x&&x.id) o[x.id]=x; });
 if(actEs()){ var I=svItems(); Object.keys(I).forEach(function(k){ var x=I[k]; if(!x||x.k!=='act') return; var y=o[k]; if(!y||(+x.rev||0)>=(+y.rev||0)) o[k]=x; }); }
 return Object.keys(o).map(function(k){ return o[k]; }).filter(function(x){ return !x.borr; }); }
function actUno(id){ return actLista().filter(function(x){ return x.id===id; })[0]||null; }
function actMas(n){ var d=new Date(); d.setDate(d.getDate()+n); d.setMinutes(d.getMinutes()-d.getTimezoneOffset()); return d.toISOString().slice(0,10); }
function actFe(f){ var d=new Date(String(f)+'T12:00:00'); if(isNaN(d.getTime())) return '<div class="acFe">?</div>'; return '<div class="acFe">'+d.getDate()+'<small>'+AC_DS[d.getDay()]+'</small></div>'; }
function actFl(f){ var d=new Date(String(f)+'T12:00:00'); if(isNaN(d.getTime())) return svEsc(f); return AC_DS[d.getDay()].toLowerCase()+' '+d.getDate()+' de '+AC_MS[d.getMonth()]; }
function actMesN(f){ return (AC_MS[(+String(f).slice(5,7)||1)-1]||'')+' '+String(f).slice(0,4); }
function actQuienes(){ var A=actG(); var q=(A&&A.qn)||[]; return q.length ? q.join(', ') : 'el 206, el 306 y el 308'; }
function actEst(x, carga){ var hoy=svHoy(), nf=(x.ar||[]).length;
 if(x.est==='hecha') return '<span class="acEs acHe">✔ HECHA'+(nf?' · '+nf+(nf===1?' foto':' fotos'):'')+(x.sp?' · sin anotar antes':'')+'</span>';
 if(x.est==='no') return '<span class="acEs acNo">✗ NO SE HIZO'+(x.mot?' · '+svEsc(x.mot):'')+(x.rpf?' · pasó al '+svFcc(x.rpf):'')+'</span>';
 if(x.f===hoy) return '<span class="acEs acHoy">HOY'+(carga?' · tocá para marcarla hecha':'')+'</span>';
 if(x.f<hoy) return '<span class="acEs acNo">'+(carga?'¿SE HIZO? FALTA MARCARLA':'SIN MARCAR')+'</span>';
 return '<span class="acEs acPl">ANOTADA</span>'; }
function actEsMio(x, v){ try{ return !!(v && v.ac && x.n && (v.ac.c||[]).map(String).indexOf(String(x.n))>-1); }catch(e){ return false; } }
function actFila(x, v, carga){ return '<div class="acIt" onclick="actAbrir('+svA(x.id)+')">'+actFe(x.f)+'<div style="flex:1;min-width:0"><b>'+svEsc(x.lu||'')+'</b>'+(x.tp?' · '+svEsc(x.tp):'')
 +(actEsMio(x,v)?' <span class="acEs acHoy">tu cliente</span>':'')
 +((x.hr||x.nt)?'<br><span class="mu">'+svEsc([x.hr,x.nt].filter(Boolean).join(' · '))+'</span>':'')+'<br>'+actEst(x,carga)+'</div></div>'; }
function actCuenta(){ var hoy=svHoy(), lim=actMas(7), L=actLista(), car=actEs();
 return {sem:L.filter(function(x){ return x.est==='plan' && x.f>=hoy && x.f<=lim; }).length, falta:car?L.filter(function(x){ return x.est==='plan' && x.f<hoy; }).length:0}; }
/* el boton grande (los que tienen la app del supervisor y la direccion) y el chip (los vendedores) */
function actBig(v){ if(!actVe(v)) return ''; var c=actCuenta(), car=actEs();
 return svBig('🎉', car?'Activaciones':'Activaciones Branca', car?'calendario y las que se hicieron, OFF y ON':'lo que viene y lo que se hizo, OFF y ON', c.falta?'⚠ '+c.falta:(c.sem?c.sem+' esta semana':''), c.falta, "actPantalla(1)"); }
function actChip(v){ try{ if(svYo()) return ''; }catch(e){} if(!actVe(v)) return ''; var c=actCuenta();
 return '<button class="chipB" onclick="actPantalla(1)">🎉 Activaciones'+(c.sem?' <b>'+c.sem+'</b>':'')+'</button>'; }
function actBotonDuenio(){ if(!actG()) return ''; return '<div style="margin:4px 0 8px">'+actBig(null)+'</div>'; }
function actPantalla(x){
 if(!x && ACTV.ed && JSON.stringify(ACTV.ed)!==ACTV.orig && !confirm('Tenés algo sin guardar. ¿Salir igual?')) return;
 ACTPANT=x?1:0; if(!x){ ACTV.ed=null; ACTV.ab=''; } pintar(); window.scrollTo(0,0); }
function actAbrir(id){ ACTV.ab=id; ACTV.ed=null; pintar(); window.scrollTo(0,0); }
function actHoja(){ var car=actEs(), v=null; try{ v=elVend(quien); }catch(e){}
 setTimeout(actDespues, 0);
 if(ACTV.ed) return actEditor();
 if(ACTV.ab) return actDetalle(car, v);
 var L=actLista(), hoy=svHoy(), C=ACTV.c;
 var h='<div class="svApp"><button class="svVol" onclick="actPantalla(0)">← Volver</button>'
  +'<div class="svC"><h2>🎉 Activaciones'+(car?'':' Branca')+'</h2><div class="mu">'+(car?'Anotá las que vienen; el día que la hacés, marcala hecha con las fotos. Lo que anotás lo ven los otros que cargan, los vendedores y la dirección.':'Lo que viene y lo que se hizo.')+'</div></div>';
 if(!car) h+='<div class="acRo">Solo para ver. Las cargan '+svEsc(actQuienes())+'.</div>';
 var P=car?svPend().length:0;
 if(P) h+='<div class="svWarn">⚠ <b>'+P+(P===1?' cosa':' cosas')+' sin mandar a la oficina.</b> Salen solas cuando hay señal. <button class="svB ch" onclick="svVaciar(1)">Mandar ahora</button></div>';
 h+='<div class="acSw">'+['OFF','ON'].map(function(c){ var n=L.filter(function(x){ return x.c===c && x.est==='plan' && x.f>=hoy; }).length;
   return '<button class="'+(C===c?'on':'')+'" onclick="ACTV.c=\''+c+'\';svPintar()">'+(c==='OFF'?'🛒 OFF':'🍸 ON')+(n?' ('+n+')':'')+'</button>'; }).join('')+'</div>';
 var M=L.filter(function(x){ return x.c===C; });
 if(car) h+='<div class="svC"><button class="svB ok" style="display:block;width:100%;font-size:16px;padding:12px;margin:0" onclick="actNueva(\'nueva\')">➕ Anotar una activación '+C+'</button>'
   +'<button class="svB" style="display:block;width:100%;margin:8px 0 0" onclick="actNueva(\'sp\')">✔ Cargar una que ya se hizo (sin anotar)</button></div>';
 var falta=M.filter(function(x){ return x.est==='plan' && x.f<hoy; }).sort(function(a,b){ return String(b.f).localeCompare(String(a.f)); });
 var prox=M.filter(function(x){ return x.est==='plan' && x.f>=hoy; }).sort(function(a,b){ return String(a.f).localeCompare(String(b.f)) || String(a.hr||'').localeCompare(String(b.hr||'')); });
 var pas=M.filter(function(x){ return car ? x.est!=='plan' : x.est==='hecha'; }).sort(function(a,b){ return String(b.f).localeCompare(String(a.f)); }).slice(0,40);
 if(car && falta.length) h+='<div class="svC" style="border-left:5px solid #b4342a"><div class="svBlk">Falta marcar si se hizo</div>'+falta.map(function(x){ return actFila(x,v,car); }).join('')+'</div>';
 function porMes(L2){ var o='', m=''; L2.forEach(function(x){ var mm=String(x.f).slice(0,7); if(mm!==m){ m=mm; o+='<div class="svBlk">'+svEsc(actMesN(x.f))+'</div>'; } o+=actFila(x,v,car); }); return o; }
 h+='<div class="svC"><div class="svBlk" style="margin-top:0">Próximas</div>'+(prox.length?porMes(prox):'<div class="mu">No hay ninguna anotada.</div>')+'</div>';
 h+='<div class="svC"><div class="svBlk" style="margin-top:0">'+(car?'Las que pasaron':'Se hicieron')+'</div>'+(pas.length?porMes(pas):'<div class="mu">Todavía no hay.</div>')+'</div>';
 return h+'<button class="svVol" onclick="actPantalla(0)">← Volver</button></div>'; }
/* una activacion abierta */
function actDetalle(car, v){ var x=actUno(ACTV.ab); if(!x){ ACTV.ab=''; return actHoja(); }
 var h='<div class="svApp"><button class="svVol" onclick="ACTV.ab=\'\';svPintar()">← Volver a la lista</button><div class="svC">'
  +'<h2>'+svEsc(x.lu||'')+'</h2><div class="mu">'+(x.c==='ON'?'🍸 ON':'🛒 OFF')+(x.tp?' · '+svEsc(x.tp):'')+' · '+svEsc(actFl(x.f))+(x.hr?' · '+svEsc(x.hr):'')+'</div>'
  +(x.n?'<div class="mu">Cliente Nº '+svEsc(x.n)+(actEsMio(x,v)?' · <b>tu cliente</b>':'')+'</div>':'')
  +(x.nt?'<div style="margin-top:6px">'+svEsc(x.nt)+'</div>':'')
  +'<div style="margin-top:6px">'+actEst(x,car)+'</div>'
  +((x.crn||x.byn)?'<div class="mu" style="margin-top:4px">Anotó '+svEsc(x.crn||x.byn)+(x.byn&&x.crn&&x.byn!==x.crn?' · marcó '+svEsc(x.byn):'')+'</div>':'');
 if(x.est==='hecha'){ h+=(x.com?'<div class="svBlk">Cómo fue</div><div>'+svEsc(x.com)+'</div>':'')+(x.gen?'<div class="mu" style="margin-top:4px">Gente que probó: <b>'+svEsc(x.gen)+'</b></div>':'')
   +'<div class="svBlk">Fotos</div>'+((x.ar||[]).length?actFotosHtml(x,0):'<div class="mu">Sin fotos.</div>'); }
 if(car && x.est==='plan') h+='<div style="margin-top:14px"><button class="svB ok" onclick="actEditar('+svA(x.id)+',\'hecha\')">✔ Marcar HECHA</button> <button class="svB" onclick="actEditar('+svA(x.id)+',\'no\')">✗ No se hizo…</button> <button class="svB" onclick="actEditar('+svA(x.id)+',\'datos\')">✏️ Corregir los datos</button></div>';
 if(car && x.est==='hecha') h+='<div style="margin-top:14px"><button class="svB" onclick="actEditar('+svA(x.id)+',\'hecha\')">📷 Agregar fotos o corregir</button></div>';
 return h+'</div></div>'; }
/* las fotos: la del telefono si esta (IndexedDB), si no el enlace que mando la oficina */
function actFotosHtml(x, edit){ return (x.ar||[]).map(function(a,i){ return '<span class="acFt" data-x="'+svEsc(x.id||'')+'" data-i="'+i+'" data-k="'+svEsc(a.k||'')+'" data-r="'+svEsc(a.r||'')+'">📷'
  +(edit && !a.r ? '<button onclick="event.stopPropagation();actSacarFoto('+svA(a.k)+')">✕</button>' : '')+'</span>'; }).join(''); }
async function actDespues(){ var L=document.querySelectorAll('.acFt'), A=actG(), U=(A&&A.u)||{};
 for(var i=0;i<L.length;i++){ var d=L[i]; if(d._ok) continue; d._ok=1; var k=d.getAttribute('data-k'), r=d.getAttribute('data-r'), u='';
  try{ if(k){ var b=await svGet(k); if(b) u=URL.createObjectURL(b); } }catch(e){}
  if(!u && r && U[r]) u=U[r];
  var bt=d.querySelector('button');
  if(u){ d.innerHTML='<img src="'+svEsc(u)+'" onclick="actVerFoto(\''+svEsc(d.getAttribute('data-x'))+'\','+d.getAttribute('data-i')+')">'; if(bt) d.appendChild(bt); }
  else { d.textContent=(r?'📷 se ve en la oficina':'📷 sin subir'); if(bt) d.appendChild(bt); } } }
function actVerFoto(id, i){ var x=actUno(id)||ACTV.ed, ims=document.querySelectorAll('.acFt[data-x="'+id+'"] img'), L=[], i0=0;
 for(var j=0;j<ims.length;j++){ var sp=ims[j].parentNode; if(+sp.getAttribute('data-i')===+i) i0=L.length; L.push({u:ims[j].src, t:(x&&x.lu)||'Activación', s:(x?((x.tp||'')+' · '+svFc(x.f)):''), nom:'activacion_'+(j+1)}); }
 if(!L.length) return; try{ if(typeof fvAbrir==='function'){ fvAbrir(L, i0); return; } }catch(e){} window.open(L[i0].u, '_blank'); }
/* cargar */
function actNueva(modo){ ACTV.ed={k:'act', id:svNuevoId('act'), c:ACTV.c, f:svHoy(), hr:'', lu:'', n:'', tp:'', nt:'', est:modo==='sp'?'hecha':'plan', sp:modo==='sp'?1:0, com:'', gen:'', ar:[]};
 ACTV.modo=modo; ACTV.orig=JSON.stringify(ACTV.ed); pintar(); window.scrollTo(0,0); }
function actEditar(id, modo){ var x=actUno(id); if(!x) return; var e=JSON.parse(JSON.stringify(x)); e.ar=e.ar||[];
 if(modo==='no'){ e.mot=e.mot||''; e.nf=''; }
 if(modo==='datos' && e.n && e.lu && String(e.lu).indexOf('#'+e.n)<0) e.lu=e.lu+' · #'+e.n;
 ACTV.ed=e; ACTV.modo=modo; ACTV.orig=JSON.stringify(e); pintar(); window.scrollTo(0,0); }
function actCancelar(){ if(ACTV.ed && JSON.stringify(ACTV.ed)!==ACTV.orig && !confirm('¿Salir sin guardar lo que escribiste?')) return;
 ACTV.ed=null; svPintar(); }
function actTipos(){ var c={}, A=actG(); function a(t, n){ t=String(t||'').trim(); if(!t) return; var k=t.toUpperCase(); if(!c[k]) c[k]={t:t, n:0}; c[k].n+=n; }
 ((A&&A.tp)||[]).forEach(function(t){ a(t, 1); }); actLista().forEach(function(x){ a(x.tp, 1); });
 return Object.keys(c).map(function(k){ return c[k]; }).sort(function(a,b){ return b.n-a.n || a.t.localeCompare(b.t); }).map(function(z){ return z.t; }); }
function actClis(){ var o=[]; try{ o=svGacClis(); }catch(e){} return o; }
async function actAgregarFoto(inp){ if(!ACTV.ed) return; var fs=[].slice.call(inp.files||[]); inp.value=''; var ar=ACTV.ed.ar=(ACTV.ed.ar||[]);
 for(var q=0;q<fs.length;q++){ var f=fs[q], b=f, t=f.type||'image/jpeg';
  try{ if(/^image\//.test(t) && !/gif|svg/.test(t) && typeof punAchicar==='function'){ b=await punAchicar(f); t='image/jpeg'; } }catch(e){ b=f; }
  var k='a_'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
  try{ await svPut(k,b); }catch(e){ svAviso('No pude guardar la foto en el teléfono: '+((e&&e.message)||e)); break; }
  var nro=1; while(ar.some(function(a){ return a.n==='activacion_'+nro+'.jpg'; })) nro++;
  ar.push({k:k, n:'activacion_'+nro+'.jpg', t:t, sz:b.size}); }
 svPintar(); }
async function actSacarFoto(k){ if(!ACTV.ed || !confirm('¿Sacar esta foto?')) return; var ar=ACTV.ed.ar||[];
 for(var i=ar.length-1;i>=0;i--){ if(ar[i].k===k && !ar[i].r){ try{ await svDel(k); }catch(e){} ar.splice(i,1); } } svPintar(); }
function actIn(lbl, campo, val, ph, extra){ return '<label>'+lbl+'</label><input class="svQ" '+(extra||'')+' value="'+svEsc(val||'')+'" oninput="ACTV.ed.'+campo+'=this.value" placeholder="'+svEsc(ph||'')+'">'; }
function actFotosEd(){ var e=ACTV.ed; return '<div class="svBlk">Fotos</div><div>'+actFotosHtml(e,1)+'</div>'
  +'<label class="svB" style="display:inline-block;color:var(--fg)">📷 Sacar foto<input type="file" accept="image/*" capture="environment" style="display:none" onchange="actAgregarFoto(this)"></label>'
  +'<label class="svB" style="display:inline-block;color:var(--fg)">🖼 De la galería<input type="file" accept="image/*" multiple style="display:none" onchange="actAgregarFoto(this)"></label>'; }
function actEditor(){ var e=ACTV.ed, m=ACTV.modo, h='<div class="svApp"><button class="svVol" onclick="actCancelar()">← Cancelar</button><div class="svC">';
 if(m==='nueva' || m==='datos' || m==='sp'){
  h+='<h2>'+(m==='sp'?'✔ Una activación que ya se hizo':(m==='datos'?'✏️ Corregir la activación':'➕ Anotar una activación'))+'</h2>'
   +'<label>Canal</label><div>'+['OFF','ON'].map(function(c){ return '<span class="svCh'+(e.c===c?' on':'')+'" onclick="ACTV.ed.c=\''+c+'\';svPintar()">'+(c==='OFF'?'🛒 OFF':'🍸 ON')+'</span>'; }).join('')+'</div>'
   +'<label>Fecha</label><input type="date" class="svQ" value="'+svEsc(e.f)+'" onchange="ACTV.ed.f=this.value">'
   +actIn('Horario (si querés)', 'hr', e.hr, '18 a 21 h')
   +actIn('¿Dónde?', 'lu', e.lu, 'buscá el cliente o escribí el lugar', 'list="acCl"')
   +'<datalist id="acCl">'+actClis().map(function(c){ return '<option value="'+svEsc(c[1]+' · #'+c[0])+'">'; }).join('')+'</datalist>'
   +'<div class="mu">Si es un cliente, elegilo de la lista: así al vendedor le sale «tu cliente».</div>'
   +actIn('Tipo', 'tp', e.tp, 'degustación, punto de venta, happy hour…', 'list="acTp"')
   +'<datalist id="acTp">'+actTipos().map(function(t){ return '<option value="'+svEsc(t)+'">'; }).join('')+'</datalist>'
   +'<div class="mu">Escribilo como quieras: el tipo nuevo queda en la lista para las próximas.</div>'
   +actIn('Nota (si querés)', 'nt', e.nt, 'mesa con Fernet + Coca, 1 promotora');
  if(m==='sp') h+=actFotosEd()+'<label>¿Cómo fue?</label>'+svTA('acCom', e.com, 'ACTV.ed.com', 'mucha gente, se terminó el Fernet…', 3)+actIn('Gente que probó (si sabés)', 'gen', e.gen, '', 'inputmode="numeric"');
  h+='<div style="margin-top:14px"><button class="svB ok" onclick="actGuardar()">'+(m==='datos'?'Guardar el cambio':(m==='sp'?'Guardar y mandar':'Guardar en el calendario'))+'</button> <button class="svB" onclick="actCancelar()">Cancelar</button></div>';
 } else if(m==='hecha'){
  h+='<h2>✔ '+svEsc(e.lu||'')+'</h2><div class="mu">'+(e.c==='ON'?'🍸 ON':'🛒 OFF')+(e.tp?' · '+svEsc(e.tp):'')+' · '+svEsc(actFl(e.f))+'</div>'
   +actFotosEd()+'<label>¿Cómo fue?</label>'+svTA('acCom', e.com, 'ACTV.ed.com', 'mucha gente, se terminó el Fernet…', 3)
   +actIn('Gente que probó (si sabés)', 'gen', e.gen, '', 'inputmode="numeric"')
   +'<div style="margin-top:14px"><button class="svB ok" onclick="actGuardar()">Marcar HECHA y mandar</button> <button class="svB" onclick="actCancelar()">Cancelar</button></div>';
 } else if(m==='no'){
  h+='<h2>✗ '+svEsc(e.lu||'')+'</h2><div class="mu">'+(e.c==='ON'?'🍸 ON':'🛒 OFF')+(e.tp?' · '+svEsc(e.tp):'')+' · '+svEsc(actFl(e.f))+'</div>'
   +'<label>¿Por qué no se hizo?</label>'+svTA('acMot', e.mot, 'ACTV.ed.mot', 'llovió, el cliente la suspendió…', 2)
   +'<label>¿Se pasa a otra fecha? (si no, dejalo vacío)</label><input type="date" class="svQ" value="'+svEsc(e.nf||'')+'" onchange="ACTV.ed.nf=this.value">'
   +'<div class="mu">Si ponés otra fecha, la nueva queda anotada sola en el calendario.</div>'
   +'<div style="margin-top:14px"><button class="svB ok" onclick="actGuardar()">Guardar: no se hizo</button> <button class="svB" onclick="actCancelar()">Cancelar</button></div>';
 }
 return h+'</div></div>'; }
function actLugar(it){ var s=String(it.lu||'').trim(), mm=s.match(/^(.*?)\s*·\s*#(\d+)\s*$/);
 if(mm){ it.lu=mm[1].trim(); it.n=mm[2]; return; }
 var c=actClis().filter(function(z){ return String(z[1]).toUpperCase()===s.toUpperCase(); })[0];
 it.lu=s; it.n=c?String(c[0]):''; }
function actGuardar(){ var e=ACTV.ed, m=ACTV.modo; if(!e) return;
 var it=JSON.parse(JSON.stringify(e)), y=svYo()||{};
 ['hr','lu','tp','nt','com','gen','mot'].forEach(function(k){ if(it[k]!==undefined) it[k]=String(it[k]||'').trim(); });
 if(m==='nueva' || m==='datos' || m==='sp'){
  if(!it.f){ svAviso('Poné la fecha.'); return; }
  if(!it.lu){ svAviso('Poné dónde es.'); return; }
  if(!it.tp){ svAviso('Poné el tipo de activación.'); return; }
  actLugar(it); it.lu=it.lu.slice(0,80); it.tp=it.tp.slice(0,40); it.hr=it.hr.slice(0,40); it.nt=it.nt.slice(0,200);
 }
 if(m==='sp' || m==='hecha'){
  if(!(it.ar||[]).length && !confirm('Vas a marcarla hecha SIN fotos.\n\n¿La mando igual?')) return;
  it.est='hecha'; it.fh=svHoy(); it.com=String(it.com||'').slice(0,400); it.gen=String(it.gen||'').slice(0,20);
 }
 if(m==='no'){
  if(!it.mot){ svAviso('Poné por qué no se hizo.'); return; }
  it.est='no'; it.fh=svHoy(); it.mot=it.mot.slice(0,200);
 }
 var nf=it.nf; delete it.nf;
 if(!it.cr){ it.cr=String(quien); it.crn=y.nom||String(quien); }
 var nuevo=null;
 if(m==='no' && nf){
  nuevo={k:'act', id:svNuevoId('act'), c:it.c, f:nf, hr:it.hr||'', lu:it.lu, n:it.n||'', tp:it.tp||'', nt:('Pasó del '+svFcc(it.f)+(it.nt?' · '+it.nt:'')).slice(0,200),
         est:'plan', de:it.id, cr:String(quien), crn:y.nom||String(quien), ar:[]};
  it.rp=nuevo.id; it.rpf=nf; }
 if(!svGuardarItem(it)){ svAviso('No pude guardar en el teléfono: fijate que tenga lugar.'); return; }
 if(nuevo) svGuardarItem(nuevo);
 ACTV.c=it.c; ACTV.ed=null; ACTV.ab=(m==='nueva')?'':it.id; svPintar(); window.scrollTo(0,0);
 svAviso(m==='nueva'?'Anotada. Sale para la oficina.':(m==='no'?(nuevo?'Guardado. La nueva fecha quedó anotada.':'Guardado.'):'Listo. Sale para la oficina.')); }

/* ===== 4.11 SUPERVISIONES DE CAMPO EN LA APP DEL SUPERVISOR =====
   Lo arma la oficina (G.su.spv[id]): su semana (válidas según G2K al publicar), la propuesta del lunes y las tareas. En el teléfono se suman las
   fichas de coaching que cargó después (todavía sin G2K, «a confirmar»). Las tareas se tildan acá y viajan como un ítem k:'tar' por semana. */
function svSpvLunes(f){ var d=new Date(String(f).slice(0,10)+'T12:00:00'); d.setDate(d.getDate()-((d.getDay()+6)%7)); return d.toISOString().slice(0,10); }
function svSpvHtml(){ var y=svYo(); if(!y || !y.sup) return ''; var D=G.su && G.su.spv && G.su.spv[String(y.id)]; if(!D) return '';
 var hoy=svHoy(), w=svSpvLunes(hoy), mismaSem=(D.w===w), okR=mismaSem?(+D.okR||0):0, need=+D.need||2;
 var deOfi={}; (mismaSem?(D.L||[]):[]).forEach(function(x){ deOfi[x[0]+'|'+x[1]]=1; });
 var nuevas=svLista('coa').filter(function(c){ return c.f>=w && c.f<=hoy && !deOfi[c.f+'|'+c.v]; });
 var dow=new Date(hoy+'T12:00:00').getDay();
 var h='<div class="svC"><h2>🏅 Supervisiones de campo · semana del '+svFc(w)+'</h2>'
  +'<div style="font-size:16px;margin:4px 0">Válidas: <b style="color:'+(okR>=need?'#1d6b3f':'#b42318')+'">'+okR+'</b> de '+need+(nuevas.length?' · <b>'+nuevas.length+'</b> cargada'+(nuevas.length>1?'s':'')+' después, a confirmar con G2K':'')+'</div>'
  +'<div class="mu">Vale con la ficha de coaching de ese vendedor ese día y marcando juntos en G2K al menos 8 clientes de su ruta.'+(D.nC?' Corrientes este mes: '+(+D.hC||0)+' de '+D.nC+' (una por semana).':'')+'</div>';
 if(D.prueba) h+='<div class="mu" style="margin-top:4px"><b>Rige desde enero 2027:</b> esta semana es de práctica.</div>';
 if(!D.prueba && dow>=4 && okR+nuevas.length<need) h+='<div class="svWarn">⚠ <b>Es jueves y llevás '+(okR+nuevas.length)+' de '+need+'.</b> La gerencia también recibe el aviso.</div>';
 if(+D.mal>=1) h+='<div class="svWarn">Este mes ya '+(D.mal>1?'hay '+D.mal+' semanas incumplidas: no se cobra la parte variable.':'hay 1 semana incumplida: con otra más no se cobra la parte variable.')+'</div>';
 (mismaSem?(D.L||[]):[]).forEach(function(x){ h+='<div class="mu" style="margin-top:4px">'+svFc(x[0])+' · '+svEsc(x[2])+' · '+(x[3]?'<b style="color:#1d6b3f">válida</b>':'<b style="color:#b42318">no vale: '+svEsc(x[4])+'</b>')+'</div>'; });
 var P=D.prop||{};
 if((P.R||[]).length || (P.C||[]).length){ h+='<div class="svBlk" style="margin-top:10px">A quién acompañar esta semana</div>';
  [['R','Resistencia'],['C','Corrientes']].forEach(function(r){ var L=P[r[0]]||[]; if(!L.length) return;
   h+='<div class="mu"><b>'+r[1]+':</b> '+L.map(function(x){ return svEsc(x[1])+(x[3]>=999?' (nunca supervisado)':(x[3]>30?' ('+x[3]+' días sin supervisión)':(x[2]!==null&&x[2]!==undefined?' ('+x[2]+' pts)':''))); }).join(' · ')+'</div>'; });
  h+='<div class="mu">Si elegís otro, anotá el motivo en la ficha: cuenta igual.</div>'; }
 var T=D.tar||[]; if(T.length){ var id='tar-'+y.id+'-'+w, I=svItems(), Hh=(I[id]&&I[id].h)||(mismaSem?D.tarH:{})||{};
  h+='<div class="svBlk" style="margin-top:10px">Tareas de la semana</div>'+T.map(function(t,j){ return '<label style="display:block;margin:5px 0;font-size:15px"><input type="checkbox"'+(Hh[j]?' checked':'')+' onchange="svTarTgl('+j+',this.checked)"> '+svEsc(t)+'</label>'; }).join('')
   +'<div class="mu">Son parte del trabajo; no tocan el 30%.</div>'; }
 return h+'</div>'; }
function svTarTgl(j, si){ var y=svYo(); if(!y) return; var w=svSpvLunes(svHoy()), id='tar-'+y.id+'-'+w, I=svItems();
 var it=I[id]?svCopia(I[id]):{id:id, k:'tar', f:svHoy(), w:w, h:{}}; if(!it.h) it.h={};
 if(si) it.h[j]=svFc(svHoy()); else delete it.h[j]; it.f=svHoy();
 if(!svGuardarItem(it)) svAviso('No pude guardarlo en el teléfono.'); svPintar(); }

/* ===== 4.12 «📍 Estamos acá»: el GPS del supervisor en cada cliente que visita con el preventista =====
   [stated] 23/12/2026: «hay que cargarle todos los clientes de la zona salvo que el control de la supervisión con GPS se pueda hacer con nuestra app»;
   «ok armamos así que quede si la opción». En la ficha de coaching: la ruta del día del preventista; cada toque guarda e.aq[n] = [lat, lon, ±m, HH:MM].
   La oficina la cruza con la marca G2K del preventista en ese cliente (distancia y hora). Solo el mismo día. */
var SV_DIAS=['domingo','lunes','martes','miercoles','jueves','viernes','sabado'], SV_DIAN={miercoles:'miércoles', sabado:'sábado'};
function svAqMin(){ try{ var y=svYo(), D=G.su&&G.su.spv&&G.su.spv[String(y.id)]; return (D&&+D.minCli)||8; }catch(e){ return 8; } }
function svAqHtml(e){ var V=svVend(e.v); if(!V) return ''; var dia=SV_DIAS[new Date(String(e.f)+'T12:00:00').getDay()], L=(V.ru&&V.ru[dia])||[], aq=e.aq||{}, hoy=(e.f===svHoy());
 var en={}; L.forEach(function(x){ en[String(x[0])]=1; });
 var otros=Object.keys(aq).filter(function(n){ return !en[n]; }).map(function(n){ var c=((V.cl||[]).filter(function(x){ return String(x[0])===n; })[0])||[n,n]; return [n,c[1],'']; });
 var n=Object.keys(aq).length, min=svAqMin();
 var fila=function(x){ var k=String(x[0]), a=aq[k];
  return '<div class="svPr"><span><b>'+svEsc(x[1])+'</b>'+(x[2]?'<br><span class="mu">'+svEsc(x[2])+'</span>':'')+'</span><div>'
   +(a?'<span style="color:#1d6b3f;font-weight:700">✔ '+svEsc(a[3])+(a[2]?' · ±'+a[2]+' m':'')+'</span> <button class="svB ch" onclick="svAqQuitar('+svA(k)+')">quitar</button>'
      :(hoy?'<button class="svB pri" onclick="svAqMarcar('+svA(k)+')">📍 Estamos acá</button>':'<span class="mu">solo el mismo día</span>'))+'</div></div>'; };
 return '<div class="svC"><h2>📍 Clientes que visitamos juntos</h2>'
  +'<div class="mu">Tocá «Estamos acá» en cada local que visitás con '+svEsc(V.nom)+'. El teléfono guarda dónde y a qué hora; la oficina lo cruza con lo que él marca en G2K. Hacen falta <b>'+min+'</b> para que la supervisión valga.</div>'
  +'<div style="font-size:16px;margin:6px 0">Marcados: <b style="color:'+(n>=min?'#1d6b3f':'#b42318')+'">'+n+'</b> de '+min+'</div>'
  +(L.length?'<div class="svBlk">Su ruta del '+svEsc(SV_DIAN[dia]||dia)+'</div>'+L.map(fila).join(''):'<div class="mu">No tiene ruta cargada para el '+svEsc(SV_DIAN[dia]||dia)+'.</div>')
  +(otros.length?'<div class="svBlk">Otros clientes</div>'+otros.map(fila).join(''):'')
  +(hoy?'<div style="margin-top:8px"><input class="svQ" id="svAqOtro" list="svDlC" placeholder="Otro cliente de él (fuera de la ruta de hoy)" style="max-width:280px;display:inline-block"> <button class="svB ch" onclick="svAqOtro()">📍 Estamos acá</button></div>':'')
  +'</div>'; }
function svAqOtro(){ var e=SV.ed, V=svVend(e.v), val=String((document.getElementById('svAqOtro')||{}).value||'').trim(), c=null; if(!val) return;
 ((V&&V.cl)||[]).forEach(function(x){ if(!c && (String(x[1])===val || String(x[0])===val)) c=x; });
 if(!c){ svAviso('Elegí un cliente de la lista.'); return; } svAqMarcar(String(c[0])); }
function svAqMarcar(n){ var e=SV.ed; if(!e) return; if(e.f!==svHoy()){ svAviso('Solo se marca el mismo día de la supervisión.'); return; }
 if(!navigator.geolocation){ svAviso('Este teléfono no da la ubicación.'); return; }
 var bien=function(p){ var c=p.coords||{}, d=new Date(); if(!SV.ed) return; if(!SV.ed.aq) SV.ed.aq={};
  SV.ed.aq[String(n)]=[Math.round(c.latitude*1e5)/1e5, Math.round(c.longitude*1e5)/1e5, Math.round(c.accuracy||0), String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')];
  svBorr(); svPintar(); };
 var mal=function(er){ svAviso(er&&er.code===1?'La ubicación está bloqueada en el teléfono. iPhone: Ajustes → Privacidad y seguridad → Localización → Sitios web de Safari → «Al usar la app».':'No se pudo tomar la ubicación. Probá de nuevo.'); };
 svAviso('Tomando la ubicación…');
 navigator.geolocation.getCurrentPosition(bien, function(er){ if(er&&er.code===1){ mal(er); return; } navigator.geolocation.getCurrentPosition(bien, mal, {enableHighAccuracy:false, timeout:20000, maximumAge:60000}); }, {enableHighAccuracy:true, timeout:15000, maximumAge:30000}); }
function svAqQuitar(n){ var e=SV.ed; if(!e||!e.aq) return; delete e.aq[String(n)]; svBorr(); svPintar(); }

/* ===== 3.34 MENSAJES (chat interno) ===================================
   [stated] 9/12/2026 «podriamos hacer una app de mensajes dentro de ventas entre todos», «fotos y mensajes, y entre
   todos los que tengamos la app, sea de ventas o deposito», «arma primero sin audio». El MISMO codigo corre en la app
   de los vendedores (y de los duenos), la de los repositores, MC Deposito y la oficina (Ventas Castro).
   - Firestore castro-flota: chat/{id} {v:'c2.<epoca>', de, para, b, ts, fecha_carga}; chatfotos/{id} {f, ts}; chatvisto/{persona} {b, ts}.
     Las reglas no dejan cambiar ni borrar un mensaje.
   - 3.35: [stated] 9/12/2026 «y no tiene cada telefono su clave?» -> «si arreglalo, algo mas para darle mas seguridad».
     UNA CLAVE POR CHARLA: clave(epoca, charla) = HMAC-SHA256(madre[epoca], 'conv:' + charla). La madre queda en las computadoras
     de la oficina (DATOS.chat_cfg.ms); a cada telefono le viajan SOLO las claves de sus charlas y sus grupos (cfg.kk), de todas
     las epocas. Lo que no abre con la clave de esa charla, o dice venir de alguien que no es el que lo firmo adentro, o viene
     de alguien que ya no esta en la lista (dado de baja), NO se muestra (CH.raros cuenta cuantos).
   - Cada telefono guarda lo suyo (localStorage chx_*) y escucha solo lo nuevo desde lo ultimo que vio (ts del servidor):
     asi cada apertura lee pocos documentos.
   - Lo que no se pudo mandar queda en la cola (chx_q_) y sale solo cuando hay señal.
   Necesita de afuera: chCfgApp() -> {yo, e, kk:{'e|charla':clave} (telefono) o ms:{e:madre} (oficina), pers:[[id,nombre,rol]],
   gr:[{id,n,m:[ids]}], fb} y chDbApp() -> Promise(firestore). */
var CH = {cfg:null, yo:"", llaves:{}, kb:{}, raros:0, db:null, un:null, unV:null, M:[], V:{}, U:0, Q:[], O:{}, fotos:{}, fotoPend:{},
  vista:"lista", conv:"", draft:{}, foto:null, busca:"", est:"", err:"", flushing:0, arr:0, oficina:0, nov:0, ultAviso:0, avisoT:0};
function chEsc(t){ return String(t == null ? "" : t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function chLsGet(k){ try{ return localStorage.getItem(k); }catch(e){ return null; } }
function chLsSet(k, v){ try{ localStorage.setItem(k, v); return 1; }catch(e){ return 0; } }
function chK(x){ return "chx_" + x + "_" + CH.yo; }
function chB64(u8){ var s = ""; for(var i = 0; i < u8.length; i += 8192) s += String.fromCharCode.apply(null, u8.subarray(i, i + 8192)); return btoa(s); }
function chDeB64(b){ var s = atob(b), u = new Uint8Array(s.length); for(var i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); return u; }
/* la clave de UNA charla en UNA epoca: el telefono la trae hecha (kk); la oficina la saca de la madre */
async function chClaveB64(e, conv){
  var k = String(e) + "|" + conv;
  if(CH.kb[k]) return CH.kb[k];
  var c = CH.cfg || {};
  if(c.kk) return (CH.kb[k] = c.kk[k] || "");
  var m = c.ms && c.ms[e]; if(!m) return "";
  var hk = await crypto.subtle.importKey("raw", chDeB64(m), {name:"HMAC", hash:"SHA-256"}, false, ["sign"]);
  var sig = new Uint8Array(await crypto.subtle.sign("HMAC", hk, new TextEncoder().encode("conv:" + conv)));
  return (CH.kb[k] = chB64(sig));
}
async function chLlave(e, conv){
  var k = String(e) + "|" + conv;
  if(CH.llaves[k]) return CH.llaves[k];
  var b = await chClaveB64(e, conv); if(!b) throw new Error("sin clave para esa charla");
  CH.llaves[k] = await crypto.subtle.importKey("raw", chDeB64(b), {name:"AES-GCM"}, false, ["encrypt", "decrypt"]);
  return CH.llaves[k];
}
async function chCifrar(obj, e, conv){
  var k = await chLlave(e, conv), iv = crypto.getRandomValues(new Uint8Array(12));
  var ct = new Uint8Array(await crypto.subtle.encrypt({name:"AES-GCM", iv:iv}, k, new TextEncoder().encode(JSON.stringify(obj))));
  var out = new Uint8Array(12 + ct.length); out.set(iv, 0); out.set(ct, 12); return chB64(out);
}
async function chDescifrar(b, e, conv){
  var k = await chLlave(e, conv), u = chDeB64(String(b || ""));
  var pt = await crypto.subtle.decrypt({name:"AES-GCM", iv:u.subarray(0, 12)}, k, u.subarray(12));
  return JSON.parse(new TextDecoder().decode(pt));
}
/* el nombre de una charla en el visto, sin decir cual es: solo lo reconoce el que tiene la clave */
async function chCid(e, conv){
  var b = await chClaveB64(e, conv); if(!b) return "";
  var h = new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(b + "|visto")));
  return chB64(h).slice(0, 16);
}
/* ---------- quien es quien ---------- */
function chPers(id){ var P = (CH.cfg && CH.cfg.pers) || []; for(var i = 0; i < P.length; i++) if(P[i][0] === id) return P[i]; return null; }
function chNom(id){ if(id === 'avisos') return '⚠ Avisos'; var p = chPers(id); return p ? p[1] : (String(id || "").charAt(0) === "v" ? String(id).slice(1) : String(id || "?")); }
var CH_ROL = {ofi:"oficina", vend:"vendedor", rep:"repositor", dep:"depósito"};
function chGr(id){ var G = (CH.cfg && CH.cfg.gr) || []; for(var i = 0; i < G.length; i++) if(G[i].id === id) return G[i]; return null; }
function chEnGrupo(id, quien){ var g = chGr(id); return !!(g && (g.m || []).indexOf(quien) > -1); }
function chConvDe(de, para){ return String(para).indexOf("g:") === 0 ? para : "p:" + [de, para].sort().join("|"); }
function chOtro(conv){ if(conv.indexOf("p:") !== 0) return ""; var p = conv.slice(2).split("|"); return p[0] === CH.yo ? p[1] : p[0]; }
function chParaDe(conv){ return conv.indexOf("g:") === 0 ? conv : chOtro(conv); }
function chMio(de, para){ return de === CH.yo || para === CH.yo || (String(para).indexOf("g:") === 0 && chEnGrupo(para, CH.yo)); }
function chTitConv(conv){ if(conv.indexOf("g:") === 0){ var g = chGr(conv); return g ? g.n : conv.slice(2); } return chNom(chOtro(conv)); }
function chSubConv(conv){
  if(conv.indexOf("g:") === 0){ var g = chGr(conv); return g ? (g.m || []).length + " personas" : ""; }
  var p = chPers(chOtro(conv)); return p ? (CH_ROL[p[2]] || "") : "";
}
function chIniciales(conv){
  if(conv.indexOf("g:") === 0) return chTitConv(conv).slice(0, 3).toUpperCase();
  var o = chOtro(conv), n = chNom(o); return /^v\d+$/.test(o) && !(chPers(o) && chPers(o)[2] === "ofi") ? o.slice(1, 4) : n.charAt(0).toUpperCase();
}
function chColor(conv){ var h = 0, s = String(conv); for(var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 360; return conv.indexOf("g:") === 0 ? "#2d5d8c" : "hsl(" + h + ",38%,36%)"; }
/* ---------- lo guardado en el telefono ---------- */
function chCargarLocal(){
  try{ CH.M = JSON.parse(chLsGet(chK("m")) || "[]"); }catch(e){ CH.M = []; }
  try{ CH.V = JSON.parse(chLsGet(chK("v")) || "{}"); }catch(e){ CH.V = {}; }
  try{ CH.Q = JSON.parse(chLsGet(chK("q")) || "[]"); }catch(e){ CH.Q = []; }
  CH.U = Number(chLsGet(chK("u")) || 0) || 0;
}
function chGuardarM(){
  CH.M.sort(function(a, b){ return a.ms - b.ms; });
  var tope = CH.oficina ? 3000 : 800;
  if(CH.M.length > tope) CH.M = CH.M.slice(CH.M.length - tope);
  if(!chLsSet(chK("m"), JSON.stringify(CH.M))){ CH.M = CH.M.slice(Math.floor(CH.M.length / 2)); chLsSet(chK("m"), JSON.stringify(CH.M)); }
}
function chGuardarQ(){ chLsSet(chK("q"), JSON.stringify(CH.Q)); }
function chBuscarM(id){ for(var i = 0; i < CH.M.length; i++) if(CH.M[i].id === id) return CH.M[i]; return null; }
/* ---------- arrancar ---------- */
function chArrancar(){
  var c = null; try{ c = chCfgApp(); }catch(e){ c = null; }
  if(!c || !c.yo || !(c.kk || c.ms) || !c.pers) return false;
  if(CH.arr && CH.yo === c.yo){ CH.cfg = c; return true; }
  if(CH.un){ try{ CH.un(); }catch(e){} CH.un = null; }
  if(CH.unV){ try{ CH.unV(); }catch(e){} CH.unV = null; }
  CH.cfg = c; CH.yo = c.yo; CH.arr = 1; CH.db = null; CH.O = {}; CH.listo = 0; CH.est = ""; CH.llaves = {}; CH.kb = {}; CH.raros = 0;
  try{ chCss(); }catch(e){}
  chCargarLocal();
  chConectar();
  return true;
}
async function chConectar(){
  if(CH.db || CH.est === "conectando") return;
  CH.est = "conectando"; CH.err = "";
  try{
    CH.db = await chDbApp();
    CH.est = "vivo";
    chEscuchar(); chFlush();
  }catch(e){ CH.db = null; CH.est = "sin"; CH.err = String((e && (e.code || e.message)) || e); }
  chRepintar();
}
function chEscuchar(){
  var desde = CH.U ? CH.U - 120000 : Date.now() - 15 * 864e5;
  /* 4.21: una sola vez, volver a traer los ultimos 15 dias: los avisos que se descartaron antes del arreglo ya habian corrido la marca */
  try{ if(!chLsGet(chK("avfix1"))){ chLsSet(chK("avfix1"), "1"); desde = Date.now() - 15 * 864e5; } }catch(eF){}
  var T = firebase.firestore.Timestamp.fromMillis(Math.max(0, desde));
  CH.un = CH.db.collection("chat").where("ts", ">=", T).onSnapshot(function(snap){ chLlego(snap); },
    function(e){ CH.est = "sin"; CH.err = String((e && (e.code || e.message)) || e); CH.db = null; CH.un = null; chRepintar(); setTimeout(chConectar, 30000); });
  CH.unV = CH.db.collection("chatvisto").onSnapshot(function(snap){
    var ps = [];
    snap.forEach(function(d){ var o = d.data() || {}; ps.push(chLeerVisto(d.id, o.b)); });   /* 3.39: el mio tambien (lo escribe mi otro aparato) */
    Promise.all(ps).then(chRepintar);
  }, function(){});
}
async function chLlego(snap){
  var nuevos = [], maxU = CH.U, ps = [];
  snap.docChanges().forEach(function(ch){
    if(ch.type === "removed") return;
    var d = ch.doc, o = d.data() || {}, id = d.id;
    var ms = 0; try{ if(o.ts && o.ts.toMillis) ms = o.ts.toMillis(); }catch(e){}
    if(!ms) return;                                   /* todavia sin hora del servidor: llega de nuevo cuando la tenga */
    if(ms > maxU) maxU = ms;
    var ve = /^c2\.(\d+)$/.exec(String(o.v || "")), de = String(o.de || ""), para = String(o.para || "");
    if(!ve || !chMio(de, para)) return;
    var ya = chBuscarM(id);
    if(ya){ if(ya.est !== "ok" || ya.ms !== ms){ ya.est = "ok"; ya.ms = ms; nuevos.push(null); } return; }
    if(!chPers(de) && de !== "avisos"){ CH.raros++; return; }   /* 4.21: los avisos de zona vienen firmados «avisos» y no son una persona de la lista */                       /* alguien que no esta (o ya no esta) en la lista */
    var e = Number(ve[1]), conv = chConvDe(de, para);
    ps.push(chDescifrar(o.b, e, conv).then(function(x){
      if(!x || x.de !== de){ CH.raros++; return; }              /* firmado adentro por otro: trucho */
      var m = {id:id, de:de, para:para, c:conv, e:e, t:String(x.t || ""), f:x.f ? String(x.f) : "", n:String(x.n || ""), ms:ms, est:"ok"};
      CH.M.push(m); nuevos.push(m);
    }, function(){ CH.raros++; }));
  });
  await Promise.all(ps);
  var yaListo = CH.listo; CH.listo = 1;
  if(maxU > CH.U){ CH.U = maxU; chLsSet(chK("u"), String(CH.U)); }
  if(!nuevos.length) return;
  chGuardarM();
  var deOtros = nuevos.filter(function(m){ return m && m.de !== CH.yo && !(CH.vista === "conv" && CH.abierto && CH.conv === m.c); });
  if(deOtros.length && yaListo) chAvisar(deOtros[deOtros.length - 1]);
  if(CH.abierto && CH.vista === "conv") chMarcarVisto(CH.conv);
  chRepintar();
}
/* ---------- no leidos y visto ---------- */
/* el visto de otro: {e, l:{cid: ts cifrado con la clave de esa charla}}. Solo se abren las charlas que uno tiene. */
async function chLeerVisto(pid, b){
  var x = null; try{ x = JSON.parse(String(b || "")); }catch(e){ return; }
  if(!x || !x.l) return;
  var mio = {}, cs = chConvs().map(function(c){ return c.c; });
  for(var i = 0; i < cs.length; i++){
    var conv = cs[i];
    if(conv.indexOf("p:") === 0 && conv.slice(2).split("|").indexOf(pid) < 0) continue;
    if(conv.indexOf("g:") === 0 && !chEnGrupo(conv, pid)) continue;
    try{ var cid = await chCid(x.e, conv); if(cid && x.l[cid]){ var t = await chDescifrar(x.l[cid], x.e, conv); if(t && t.t) mio[conv] = Number(t.t) || 0; } }catch(e){}
  }
  if(pid === CH.yo){
    /* 3.39: [stated] 10/12/2026 «si eso hay que dejarlo andando»: lo que lei en la computadora queda leido en el telefono y al reves */
    var cambio = 0;
    Object.keys(mio).forEach(function(c){ if(mio[c] > (CH.V[c] || 0)){ CH.V[c] = mio[c]; cambio = 1; } });
    if(cambio) chLsSet(chK("v"), JSON.stringify(CH.V));
    return;
  }
  CH.O[pid] = mio;
}
function chNoLeidos(conv){ var v = CH.V[conv] || 0, n = 0; CH.M.forEach(function(m){ if(m.c === conv && m.de !== CH.yo && m.ms > v) n++; }); return n; }
function chTotalNoLeidos(){ var v = CH.V, n = 0; CH.M.forEach(function(m){ if(m.de !== CH.yo && m.ms > (v[m.c] || 0)) n++; }); return n; }
var CH_VT = 0;
function chMarcarVisto(conv){
  var mx = CH.V[conv] || 0;
  CH.M.forEach(function(m){ if(m.c === conv && m.ms > mx) mx = m.ms; });
  if(mx <= (CH.V[conv] || 0)) return;
  CH.V[conv] = mx; chLsSet(chK("v"), JSON.stringify(CH.V));
  clearTimeout(CH_VT); CH_VT = setTimeout(chSubirVisto, 2500);
}
async function chSubirVisto(){
  if(!CH.db) return;
  try{
    var e = CH.cfg.e, l = {}, ks = Object.keys(CH.V);
    for(var i = 0; i < ks.length; i++){ try{ var cid = await chCid(e, ks[i]); if(cid) l[cid] = await chCifrar({t:CH.V[ks[i]]}, e, ks[i]); }catch(x){} }
    await CH.db.collection("chatvisto").doc(CH.yo).set({b:JSON.stringify({e:e, l:l}), ts:firebase.firestore.FieldValue.serverTimestamp()});
  }catch(e){}
}
function chLeidoPor(m){
  var conv = m.c, l = [];
  var quienes = conv.indexOf("g:") === 0 ? ((chGr(conv) || {}).m || []) : [chOtro(conv)];
  quienes.forEach(function(p){ if(p === CH.yo) return; var o = CH.O[p]; if(o && (o[conv] || 0) >= m.ms) l.push(p); });
  return {n:l.length, de:quienes.filter(function(p){ return p !== CH.yo; }).length};
}
/* ---------- mandar ---------- */
function chNuevoId(){ return CH.yo.replace(/[^A-Za-z0-9_]/g, "_") + "-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 7); }
async function chMandar(){
  var conv = CH.conv; if(!conv) return;
  var inp = document.getElementById("chTxt"), t = String(inp ? inp.value : (CH.draft[conv] || "")).trim().slice(0, 2000);
  var foto = CH.foto;
  if(!t && !foto) return;
  var id = chNuevoId(), para = chParaDe(conv);
  var m = {id:id, de:CH.yo, para:para, c:conv, e:CH.cfg.e, t:t, f:foto ? id : "", n:chNom(CH.yo), ms:Date.now(), est:"env"};
  if(foto) CH.fotos[id] = foto.url;
  CH.M.push(m); chGuardarM();
  CH.Q.push({id:id, para:para, c:conv, e:CH.cfg.e, t:t, n:m.n, foto:foto ? foto.b64 : ""}); chGuardarQ();
  CH.draft[conv] = ""; CH.foto = null; if(inp) inp.value = "";
  chMarcarVisto(conv);
  chRepintar(1);
  chFlush();
}
async function chYaEsta(col, id){ try{ var d = await CH.db.collection(col).doc(id).get(); return d.exists; }catch(e){ return false; } }
async function chFlush(){
  if(CH.flushing || !CH.db || !CH.Q.length) return;
  CH.flushing = 1;
  try{
    while(CH.Q.length){
      var q = CH.Q[0];
      var qc = q.c || chConvDe(CH.yo, q.para), qe = q.e || CH.cfg.e;
      if(q.foto){
        try{ await CH.db.collection("chatfotos").doc(q.id).set({f:await chCifrar({j:q.foto}, qe, qc), ts:firebase.firestore.FieldValue.serverTimestamp()}); }
        catch(e){ if(!(await chYaEsta("chatfotos", q.id))) throw e; }
      }
      var b = await chCifrar({t:q.t, f:q.foto ? q.id : "", n:q.n, de:CH.yo}, qe, qc);
      try{ await CH.db.collection("chat").doc(q.id).set({v:"c2." + qe, de:CH.yo, para:q.para, b:b, ts:firebase.firestore.FieldValue.serverTimestamp(), fecha_carga:new Date().toISOString()}); }
      catch(e){ if(!(await chYaEsta("chat", q.id))) throw e; }
      CH.Q.shift(); chGuardarQ();
      var m = chBuscarM(q.id); if(m && m.est === "env") m.est = "sub";
      chGuardarM(); chRepintar();
    }
    CH.err = "";
  }catch(e){ CH.err = String((e && (e.code || e.message)) || e); setTimeout(chFlush, 20000); }
  CH.flushing = 0;
  chRepintar();
}
try{ window.addEventListener("online", function(){ if(!CH.arr) return; if(!CH.db) chConectar(); else chFlush(); }); }catch(e){}
/* ---------- fotos: se achican, viajan cifradas y se bajan al mirarlas ---------- */
function chFotoElegida(inp){
  var f = inp && inp.files && inp.files[0]; if(inp) inp.value = "";
  if(!f) return;
  var img = new Image(), u = URL.createObjectURL(f);
  img.onload = async function(){
    try{
      var lado = 1600, cal = 0.8, b64 = "", url = "";
      for(var vuelta = 0; vuelta < 4; vuelta++){
        var r = Math.min(1, lado / Math.max(img.naturalWidth, img.naturalHeight));
        var c = document.createElement("canvas"); c.width = Math.round(img.naturalWidth * r); c.height = Math.round(img.naturalHeight * r);
        c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
        url = c.toDataURL("image/jpeg", cal); b64 = url.slice(url.indexOf(",") + 1);
        if(b64.length < 450000) break;
        lado = Math.round(lado * 0.8); cal = Math.max(0.4, cal - 0.08);
      }
      URL.revokeObjectURL(u);
      if(b64.length >= 450000){ alert("La foto es demasiado grande. Probá con otra."); return; }
      CH.foto = {b64:b64, url:url}; chRepintar(1);
    }catch(e){ alert("No pude leer la foto: " + ((e && e.message) || e)); }
  };
  img.onerror = function(){ URL.revokeObjectURL(u); alert("No pude abrir esa foto."); };
  img.src = u;
}
function chSacarFoto(){ CH.foto = null; chRepintar(1); }
async function chTraerFoto(id){
  if(CH.fotos[id] || CH.fotoPend[id] || !CH.db) return;
  var m = chBuscarM(id); if(!m) return;
  CH.fotoPend[id] = 1;
  try{
    var d = await CH.db.collection("chatfotos").doc(id).get();
    if(d.exists){ var x = await chDescifrar((d.data() || {}).f, m.e || CH.cfg.e, m.c); CH.fotos[id] = "data:image/jpeg;base64," + x.j; }
    else CH.fotos[id] = "falta";
  }catch(e){ delete CH.fotoPend[id]; return; }
  chRepintar();
}
function chVerFoto(id){
  var u = CH.fotos[id]; if(!u || u === "falta") return;
  var d = document.createElement("div"); d.id = "chFotoGrande";
  d.style.cssText = "position:fixed;inset:0;background:rgba(0,0,0,.92);z-index:2147483600;display:flex;align-items:center;justify-content:center";
  d.innerHTML = '<img src="' + u + '" style="max-width:100%;max-height:100%" alt="Foto"><button aria-label="Cerrar" style="position:absolute;top:14px;right:14px;width:46px;height:46px;border-radius:50%;border:0;background:#fff;font-size:22px">✕</button>';
  d.onclick = function(){ try{ d.parentNode.removeChild(d); }catch(e){} };
  document.body.appendChild(d);
}
/* ---------- aviso cuando llega algo ---------- */
function chAvisar(m){
  chCss();
  try{ if(navigator.vibrate) navigator.vibrate([120, 60, 120]); }catch(e){}
  try{ var A = window.AudioContext || window.webkitAudioContext; if(A){ var a = CH.audio || (CH.audio = new A()), o = a.createOscillator(), g = a.createGain(); o.frequency.value = 880; g.gain.value = 0.08; o.connect(g); g.connect(a.destination); o.start(); o.stop(a.currentTime + 0.15); } }catch(e){}
  var d = document.getElementById("chAviso");
  if(!d){ d = document.createElement("button"); d.id = "chAviso"; d.type = "button"; document.body.appendChild(d); }
  var quien = chNom(m.de) + (m.c.indexOf("g:") === 0 ? " · " + chTitConv(m.c) : "");
  d.innerHTML = '<span class="chAv" style="background:' + chColor("p:" + m.de) + '">' + chEsc(chNom(m.de).charAt(0).toUpperCase()) + '</span><span style="flex:1;min-width:0;text-align:left"><b>' + chEsc(quien) + '</b><br><span class="chAvT">' + chEsc(m.t || (m.f ? "📷 Foto" : "Mensaje")) + '</span></span>';
  d.onclick = function(){ chOcultarAviso(); chAbrir(m.c); };
  d.className = "on";
  clearTimeout(CH.avisoT); CH.avisoT = setTimeout(chOcultarAviso, 6000);
}
function chOcultarAviso(){ var d = document.getElementById("chAviso"); if(d) d.className = ""; }
/* ---------- pantalla ---------- */
var CH_CSS = ".chW{font:15px/1.35 -apple-system,'Segoe UI',Roboto,Arial,sans-serif;color:#1d2733;background:#fff;display:flex;flex-direction:column;height:100%;box-sizing:border-box}"
 + ".chW *{box-sizing:border-box}.chCab{background:#0f5a4a;color:#fff;display:flex;align-items:center;gap:8px;padding:8px 10px;min-height:58px}"
 + ".chCab h2{flex:1;margin:0;font-size:19px}.chCab .chSub{font-size:12px;color:#cfe5dc}.chIco{width:44px;height:44px;border:0;background:transparent;color:#fff;font-size:22px;border-radius:50%}"
 + ".chNueva{height:40px;border:1.5px solid rgba(255,255,255,.7);background:transparent;color:#fff;border-radius:20px;padding:0 14px;font-weight:700;font-size:14px}"
 + ".chLista{flex:1;overflow:auto;-webkit-overflow-scrolling:touch}.chFila{display:flex;gap:11px;align-items:center;padding:11px 13px;border-bottom:1px solid #eef1f4;width:100%;background:#fff;border-left:0;border-right:0;border-top:0;text-align:left;font:inherit;color:inherit}"
 + ".chFila.sel{background:#e7f2ee}.chFila.nl{background:#f2f8f5}.chAv{width:44px;height:44px;flex:none;border-radius:50%;color:#fff;display:inline-flex;align-items:center;justify-content:center;font-weight:800;font-size:13px}"
 + ".chFT{display:flex;justify-content:space-between;gap:6px}.chFT b{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.chFH{font-size:12px;color:#5b6773;flex:none}.chFU{color:#4a5561;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:14px}"
 + ".chNum{background:#c0392b;color:#fff;border-radius:11px;min-width:22px;padding:1px 7px;font-size:12px;font-weight:800;text-align:center;flex:none}"
 + ".chMsjs{flex:1;overflow:auto;-webkit-overflow-scrolling:touch;background:#f1f4f6;padding:12px;display:flex;flex-direction:column;gap:8px}"
 + ".chB{max-width:82%;border-radius:12px;padding:8px 11px;word-wrap:break-word;white-space:pre-wrap}.chB.yo{align-self:flex-end;background:#d7efe6;border-bottom-right-radius:3px}"
 + ".chB.el{align-self:flex-start;background:#fff;border:1px solid #e1e6ea;border-bottom-left-radius:3px}.chBN{font-size:12px;font-weight:800;margin-bottom:2px}.chBH{font-size:11px;color:#5b6773;text-align:right;margin-top:3px}"
 + ".chBF{display:block;max-width:240px;width:100%;border-radius:8px;margin:2px 0 4px;border:0;padding:0;background:#c9d6cf}.chBF img{display:block;width:100%;border-radius:8px}.chBFc{height:150px;display:flex;align-items:center;justify-content:center;color:#3d5148;font-size:13px}"
 + ".chDia{align-self:center;font-size:12px;color:#5b6773;background:#e3e8ec;border-radius:8px;padding:3px 10px}"
 + ".chPie{display:flex;gap:6px;align-items:flex-end;padding:8px;border-top:1px solid #e1e6ea;background:#fff;padding-bottom:calc(8px + env(safe-area-inset-bottom,0px))}"
 + ".chPie textarea{flex:1;width:100%;min-width:0;min-height:46px;max-height:120px;resize:none;border:1px solid #cfd8e3;border-radius:23px;padding:12px 15px;font:inherit;font-size:16px}"
 + ".chRed{width:46px;height:46px;flex:none;border-radius:50%;border:1px solid #cfd8e3;background:#fff;font-size:20px;display:inline-flex;align-items:center;justify-content:center;position:relative;overflow:hidden}"
 + ".chRed input{position:absolute;inset:0;opacity:0;font-size:0}.chMan{background:#0f5a4a;color:#fff;border:0}"
 + ".chPrev{display:flex;align-items:center;gap:10px;padding:8px 10px;background:#eef6f2;border-top:1px solid #d6e6de;font-size:14px}.chPrev img{width:56px;height:56px;object-fit:cover;border-radius:8px}"
 + ".chEst{font-size:12.5px;color:#7a5b00;background:#fff6dc;padding:7px 12px;border-bottom:1px solid #f0e2b4}.chVacio{color:#5b6773;text-align:center;padding:30px 16px;font-size:14px}"
 + ".chBus{padding:10px 12px;border-bottom:1px solid #eef1f4}.chBus input{width:100%;border:1px solid #cfd8e3;border-radius:9px;padding:10px 12px;font:inherit;font-size:16px}"
 + ".chGrupo{padding:9px 13px 5px;font-size:12px;font-weight:800;color:#5b6773;background:#f6f8fa;text-transform:uppercase;letter-spacing:.03em}"
 + "#chBtn{position:fixed;right:14px;bottom:18px;z-index:58;width:62px;height:62px;border-radius:50%;border:0;background:#0f5a4a;box-shadow:0 4px 14px rgba(0,0,0,.3);display:flex;align-items:center;justify-content:center;padding:0}"
 + "#chBtn .chNum{position:absolute;top:-3px;right:-3px;border:2px solid #fff}"
 + "#chCapa{position:fixed;inset:0;z-index:9600;background:#fff;padding-top:env(safe-area-inset-top,0px)}"
 + "#chAviso{position:fixed;left:10px;right:10px;top:-140px;z-index:9700;background:#fff;border:0;border-radius:14px;box-shadow:0 6px 22px rgba(0,0,0,.28);padding:11px 13px;display:flex;gap:11px;align-items:center;font:15px/1.3 -apple-system,'Segoe UI',Roboto,Arial,sans-serif;color:#1d2733;transition:top .25s;max-width:520px;margin:0 auto}"
 + "#chAviso.on{top:calc(10px + env(safe-area-inset-top,0px))}#chAviso .chAvT{color:#4a5561;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}"
 + ".chOfi{display:flex;height:640px;border:1px solid #d3d9df;border-radius:12px;overflow:hidden;background:#fff}.chOfi .chIzq{width:340px;flex:none;border-right:1px solid #d3d9df;display:flex;flex-direction:column}"
 + ".chOfi .chDer{flex:1;min-width:0;display:flex;flex-direction:column}.chOfi .chCab{min-height:54px}.chW.chOfi{flex-direction:row;height:640px}"
 + ".chW .chRed.chMan{background:#0f5a4a;color:#fff;border:0}.chW button{cursor:pointer}";
function chCss(){ if(document.getElementById("chCss")) return; var s = document.createElement("style"); s.id = "chCss"; s.textContent = CH_CSS; (document.head || document.body).appendChild(s); }
function chHora(ms){
  var d = new Date(ms), hoy = new Date(), hh = String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
  if(d.toDateString() === hoy.toDateString()) return hh;
  var ay = new Date(Date.now() - 864e5); if(d.toDateString() === ay.toDateString()) return "ayer";
  if(Date.now() - ms < 6 * 864e5) return ["dom","lun","mar","mié","jue","vie","sáb"][d.getDay()];
  return String(d.getDate()).padStart(2, "0") + "/" + String(d.getMonth() + 1).padStart(2, "0");
}
function chDiaTxt(ms){ var d = new Date(ms), hoy = new Date(); if(d.toDateString() === hoy.toDateString()) return "Hoy"; if(d.toDateString() === new Date(Date.now() - 864e5).toDateString()) return "Ayer";
  return ["domingo","lunes","martes","miércoles","jueves","viernes","sábado"][d.getDay()] + " " + d.getDate() + "/" + (d.getMonth() + 1); }
function chConvs(){
  var L = {}, G = (CH.cfg && CH.cfg.gr) || [];
  G.forEach(function(g){ if((g.m || []).indexOf(CH.yo) > -1) L[g.id] = {c:g.id, ult:null}; });
  CH.M.forEach(function(m){ var x = L[m.c] || (L[m.c] = {c:m.c, ult:null}); if(!x.ult || m.ms >= x.ult.ms) x.ult = m; });
  return Object.keys(L).map(function(k){ return L[k]; }).sort(function(a, b){
    var ma = a.ult ? a.ult.ms : 0, mb = b.ult ? b.ult.ms : 0; if(ma !== mb) return mb - ma; return chTitConv(a.c).localeCompare(chTitConv(b.c)); });
}
function chEstadoHtml(){
  var t = "";
  if(CH.est === "conectando") t = "Conectando…";
  else if(CH.est !== "vivo") t = "Sin conexión: lo que mandes queda guardado y sale solo cuando vuelva la señal." + (CH.err && CH.oficina ? " (" + chEsc(CH.err) + ")" : "");
  if(CH.Q.length) t += (t ? " · " : "") + (CH.Q.length === 1 ? "1 mensaje esperando para salir" : CH.Q.length + " mensajes esperando para salir");
  return t ? '<div class="chEst">' + t + '</div>' : "";
}
function chListaHtml(){
  var L = chConvs(), h = "";
  if(!L.length) h = '<div class="chVacio">Todavía no hay charlas. Tocá <b>+ Nueva</b> para escribirle a alguien.</div>';
  L.forEach(function(x){
    var n = chNoLeidos(x.c), u = x.ult;
    var txt = u ? ((u.de === CH.yo ? "Vos: " : (x.c.indexOf("g:") === 0 ? chNom(u.de) + ": " : "")) + (u.mal ? "(no se pudo leer)" : (u.t || (u.f ? "📷 Foto" : "")))) : "Sin mensajes todavía";
    h += '<button type="button" class="chFila' + (CH.conv === x.c && CH.oficina ? " sel" : (n ? " nl" : "")) + '" onclick="chAbrir(\'' + chEsc(x.c) + '\')">'
      + '<span class="chAv" style="background:' + chColor(x.c) + '">' + chEsc(chIniciales(x.c)) + '</span>'
      + '<span style="flex:1;min-width:0"><span class="chFT"><b>' + chEsc(chTitConv(x.c)) + (x.c.indexOf("p:") === 0 && chSubConv(x.c) ? ' <span style="font-weight:400;color:#5b6773;font-size:13px">· ' + chEsc(chSubConv(x.c)) + '</span>' : '') + '</b><span class="chFH"' + (n ? ' style="color:#0f5a4a;font-weight:800"' : '') + '>' + (u ? chHora(u.ms) : "") + '</span></span>'
      + '<span class="chFU"' + (n ? ' style="color:#1d2733;font-weight:700"' : '') + '>' + chEsc(txt) + '</span></span>'
      + (n ? '<span class="chNum">' + n + '</span>' : '') + '</button>';
  });
  return h;
}
function chNuevaHtml(){
  var P = ((CH.cfg && CH.cfg.pers) || []).filter(function(p){ return p[0] !== CH.yo; });
  var q = CH.busca.toLowerCase().trim(), h = '<div class="chBus"><label><span style="position:absolute;left:-9999px">Buscar</span><input id="chBusca" type="search" placeholder="Buscar por nombre o número" value="' + chEsc(CH.busca) + '" oninput="CH.busca=this.value;chRepintar(1)"></label></div>';
  [["ofi","Oficina"],["vend","Vendedores"],["rep","Repositores"],["dep","Depósito"]].forEach(function(r){
    var l = P.filter(function(p){ return p[2] === r[0] && (!q || (p[1] + " " + p[0]).toLowerCase().indexOf(q) > -1); });
    if(!l.length) return;
    h += '<div class="chGrupo">' + r[1] + '</div>' + l.map(function(p){ var c = chConvDe(CH.yo, p[0]);
      return '<button type="button" class="chFila" onclick="chAbrir(\'' + chEsc(c) + '\')"><span class="chAv" style="background:' + chColor(c) + '">' + chEsc(chIniciales(c)) + '</span><span style="flex:1"><b>' + chEsc(p[1]) + '</b><br><span style="font-size:13px;color:#5b6773">' + chEsc(CH_ROL[p[2]] || "") + '</span></span></button>'; }).join("");
  });
  return h;
}
function chMsjsHtml(conv){
  var l = CH.M.filter(function(m){ return m.c === conv; }), h = "", dia = "", grupo = conv.indexOf("g:") === 0;
  if(!l.length) return '<div class="chVacio">Escribí el primer mensaje.</div>';
  l.forEach(function(m){
    var d = new Date(m.ms).toDateString(); if(d !== dia){ dia = d; h += '<div class="chDia">' + chDiaTxt(m.ms) + '</div>'; }
    var yo = m.de === CH.yo, est = "";
    if(yo){
      if(m.est === "env") est = " · 🕓 esperando señal";
      else if(m.est === "sub") est = " · ✓";
      else { var L = chLeidoPor(m); est = grupo ? (L.n ? " · Leído por " + L.n + " de " + L.de + (L.n === L.de ? " ✓✓" : "") : " · ✓") : (L.n ? " · ✓✓" : " · ✓"); }
    }
    var foto = "";
    if(m.f){
      var u = CH.fotos[m.f];
      if(!u){ chTraerFoto(m.f); foto = '<span class="chBF chBFc">Bajando la foto…</span>'; }
      else if(u === "falta") foto = '<span class="chBF chBFc">La foto no está</span>';
      else foto = '<button type="button" class="chBF" onclick="chVerFoto(\'' + chEsc(m.f) + '\')" aria-label="Ver la foto grande"><img src="' + u + '" alt="Foto"></button>';
    }
    h += '<div class="chB ' + (yo ? "yo" : "el") + '">' + (!yo && grupo ? '<div class="chBN" style="color:' + chColor("p:" + m.de) + '">' + chEsc(chNom(m.de)) + '</div>' : '')
      + foto + (m.mal ? '<i style="color:#8a6d1a">No se pudo leer este mensaje.</i>' : chEsc(m.t)) + '<div class="chBH">' + String(new Date(m.ms).getHours()).padStart(2, "0") + ":" + String(new Date(m.ms).getMinutes()).padStart(2, "0") + est + '</div></div>';
  });
  return h;
}
function chConvHtml(atras){
  var conv = CH.conv;
  return '<div class="chCab">' + (atras ? '<button type="button" class="chIco" aria-label="Volver" onclick="chVolver()">‹</button>' : '')
    + '<span class="chAv" style="background:' + chColor(conv) + ';width:38px;height:38px">' + chEsc(chIniciales(conv)) + '</span>'
    + '<div style="flex:1;min-width:0"><h2 style="font-size:17px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + chEsc(chTitConv(conv)) + '</h2><div class="chSub">' + chEsc(chSubConv(conv)) + '</div></div></div>'
    + chEstadoHtml()
    + '<div class="chMsjs" id="chMsjs">' + chMsjsHtml(conv) + '</div>'
    + (CH.foto ? '<div class="chPrev"><img src="' + CH.foto.url + '" alt="Foto para mandar"><span style="flex:1">Foto lista para mandar. Podés escribir algo y tocá ➤.</span><button type="button" class="chRed" aria-label="Sacar la foto" onclick="chSacarFoto()">✕</button></div>' : '')
    /* 3.41: [stated] 10/12/2026 «EN LOS MENSAJES TENEMOS QUE AGREGA PARA SACAR LA FOTO DIRECTO DE LA APLICACION». En el telefono hay dos
       botones: 📷 abre la camara directo (capture) y 🖼 elige una foto ya sacada. En la computadora queda uno solo (no hay camara que abrir). */
    + '<div class="chPie">' + (CH.oficina ? '' : '<label class="chRed" aria-label="Sacar una foto con la cámara" title="Sacar una foto">📷<input type="file" accept="image/*" capture="environment" onchange="chFotoElegida(this)"></label>')
    + '<label class="chRed" aria-label="' + (CH.oficina ? 'Mandar una foto' : 'Elegir una foto ya sacada') + '" title="' + (CH.oficina ? 'Mandar una foto' : 'Elegir de la galería') + '">' + (CH.oficina ? '📷' : '🖼') + '<input type="file" accept="image/*" onchange="chFotoElegida(this)"></label>'
    + '<label style="flex:1;display:flex;min-width:0"><span style="position:absolute;left:-9999px">Mensaje</span><textarea id="chTxt" rows="1" maxlength="2000" placeholder="Mensaje" oninput="CH.draft[CH.conv]=this.value">' + chEsc(CH.draft[conv] || "") + '</textarea></label>'
    + '<button type="button" class="chRed chMan" aria-label="Mandar" onclick="chMandar()">➤</button></div>';
}
function chListaCompleta(atras){
  var nueva = CH.vista === "nueva";
  return '<div class="chCab">' + (atras || nueva ? '<button type="button" class="chIco" aria-label="Volver" onclick="' + (nueva ? "CH.vista=\'lista\';chRepintar(1)" : "chCerrar()") + '">‹</button>' : '')
    + '<h2>' + (nueva ? "Nueva charla" : "Mensajes") + '</h2>'
    + (nueva ? '' : '<button type="button" class="chNueva" onclick="CH.vista=\'nueva\';CH.busca=\'\';chRepintar(1)">+ Nueva</button>') + '</div>'
    + (nueva ? '' : chEstadoHtml() + (!CH.oficina && typeof chpBannerHtml === "function" ? chpBannerHtml() : '')) + '<div class="chLista">' + (nueva ? chNuevaHtml() : chListaHtml()) + '</div>';
}
function chHtml(){
  if(!CH.arr) return '<div class="chW"><div class="chVacio">Los mensajes no están disponibles en esta app todavía.</div></div>';
  if(CH.oficina){
    return '<div class="chOfi chW"><div class="chIzq">' + chListaCompleta(false) + '</div><div class="chDer">'
      + (CH.conv ? chConvHtml(false) : '<div class="chVacio" style="margin:auto">Elegí una charla de la izquierda, o tocá <b>+ Nueva</b>.</div>') + '</div></div>';
  }
  return '<div class="chW">' + (CH.vista === "conv" && CH.conv ? chConvHtml(true) : chListaCompleta(true)) + '</div>';
}
function chAbrir(conv){
  if(!CH.arr) return;
  CH.conv = conv; CH.vista = "conv"; CH.abierto = 1;
  chMarcarVisto(conv);
  if(!CH.oficina) chMostrarCapa();
  chRepintar(1, 1);
}
function chVolver(){ CH.vista = "lista"; CH.conv = ""; chRepintar(1); }
function chCerrar(){ CH.abierto = 0; CH.vista = "lista"; CH.conv = ""; var d = document.getElementById("chCapa"); if(d) d.style.display = "none"; chRepintar(); }
function chMostrarCapa(){
  chCss();
  var d = document.getElementById("chCapa");
  if(!d){ d = document.createElement("div"); d.id = "chCapa"; document.body.appendChild(d); }
  d.style.display = "block"; CH.abierto = 1;
}
/* Repinta sin perder lo que se esta escribiendo. abajo=1: baja al ultimo mensaje. */
function chRepintar(forzar, abajo){
  var cont = CH.oficina ? document.getElementById("chOfiCuerpo") : document.getElementById("chCapa");
  try{ chBoton(); }catch(e){}
  try{ if(typeof chAlCambiar === "function") chAlCambiar(); }catch(e){}
  if(!cont || (!CH.oficina && cont.style.display === "none")) return;
  if(CH.vista === "conv" && CH.conv) chMarcarVisto(CH.conv);
  var ta = document.getElementById("chTxt"), foco = ta && document.activeElement === ta, sel = foco ? [ta.selectionStart, ta.selectionEnd] : null;
  var bus = document.getElementById("chBusca"), focoB = bus && document.activeElement === bus;
  var ms = document.getElementById("chMsjs"), alFondo = !ms || (ms.scrollHeight - ms.scrollTop - ms.clientHeight < 80);
  cont.innerHTML = chHtml();
  var ms2 = document.getElementById("chMsjs"); if(ms2 && (alFondo || abajo)) ms2.scrollTop = ms2.scrollHeight;
  var ta2 = document.getElementById("chTxt"); if(ta2 && foco){ ta2.focus(); try{ ta2.setSelectionRange(sel[0], sel[1]); }catch(e){} }
  var b2 = document.getElementById("chBusca"); if(b2 && focoB){ b2.focus(); try{ b2.setSelectionRange(b2.value.length, b2.value.length); }catch(e){} }
}
/* ---------- el boton redondo (telefonos) ---------- */
function chBoton(){
  if(CH.oficina || !CH.arr) return;
  chCss();
  var b = document.getElementById("chBtn");
  if(!b){ b = document.createElement("button"); b.id = "chBtn"; b.type = "button"; b.onclick = function(){ chMostrarCapa(); CH.vista = "lista"; chRepintar(1); }; document.body.appendChild(b); }
  var n = chTotalNoLeidos();
  var html = '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.9" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z"/></svg>' + (n ? '<span class="chNum">' + (n > 99 ? "99+" : n) + '</span>' : '');
  if(b.innerHTML !== html) b.innerHTML = html;
  b.setAttribute("aria-label", "Mensajes" + (n ? ", " + n + " sin leer" : ""));
  /* que no tape las barras fijas de abajo de cada app (el parte del repositor, el menu de MC Deposito, el pie del relevamiento...):
     se mira desde el borde de abajo para arriba, en la columna del boton, hasta donde termina lo que esta fijo */
  var alto = chAltoAbajo(b);
  var bo = (alto + 16) + "px"; if(b.style.bottom !== bo) b.style.bottom = bo;
  var capa = document.getElementById("chCapa");
  b.style.display = (capa && capa.style.display !== "none") || document.getElementById("catGal") || document.getElementById("camaCapa") || document.getElementById("aydCapa") ? "none" : "flex";
}
function chFijo(e){ for(var n = 0; e && e !== document.body && n < 12; e = e.parentElement, n++){ var p = getComputedStyle(e).position; if(p === "fixed" || p === "sticky") return true; } return false; }
function chAltoAbajo(b){
  try{
    var H = window.innerHeight, x = window.innerWidth - 45, y = H - 3, tope = H * 0.6;
    for(; y > tope; y -= 6){
      var l = document.elementsFromPoint(x, y).filter(function(e){ return !b.contains(e) && e.id !== "chAviso"; });
      if(!l.length || !chFijo(l[0])) break;
    }
    var alto = Math.max(0, H - y - 3);
    /* MC Deposito: el menu de abajo no esta fijo, es el final de la pantalla */
    var t = document.querySelector("#app > .tabs"); if(t){ var r = t.getBoundingClientRect(); if(r.height && r.bottom >= H - 4) alto = Math.max(alto, r.height); }
    return alto;
  }catch(e){ return 0; }
}
/* la primera vez: que entiendan que es */
function chNovedad(){
  if(CH.oficina || chLsGet(chK("nov"))) return;
  if(document.getElementById("chNov")) return;
  chCss();
  var d = document.createElement("div"); d.id = "chNov";
  d.style.cssText = "position:fixed;inset:0;z-index:9650;background:rgba(13,31,58,.55);display:flex;align-items:center;justify-content:center;padding:18px";
  d.innerHTML = '<div style="background:#fff;border-radius:16px;max-width:420px;width:100%;padding:22px 20px;font:16px/1.45 -apple-system,\'Segoe UI\',Roboto,Arial,sans-serif;color:#1d2733;text-align:center">'
    + '<div style="width:64px;height:64px;border-radius:50%;background:#0f5a4a;margin:0 auto 12px;display:flex;align-items:center;justify-content:center"><svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.9" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z"/></svg></div>'
    + '<h2 style="margin:0 0 8px;font-size:22px">Nuevo: Mensajes</h2>'
    + '<p style="margin:0 0 10px">Ahora podés escribirle a la oficina, al depósito y a tus compañeros desde la app, con fotos.</p>'
    + '<p style="margin:0 0 16px;color:#4a5561">Lo encontrás siempre en el <b>botón verde redondo de abajo a la derecha</b>. Cuando te escriben, aparece un número rojo.</p>'
    + '<button type="button" style="width:100%;height:50px;border:0;border-radius:12px;background:#0f5a4a;color:#fff;font-size:17px;font-weight:800">Entendido</button></div>';
  d.querySelector("button").onclick = function(){ chLsSet(chK("nov"), "1"); try{ d.parentNode.removeChild(d); }catch(e){} };
  document.body.appendChild(d);
}
/* en los telefonos: cada segundo y medio se fija que este todo en su lugar (la app repinta el body entero a cada rato) */
function chVigilar(){
  try{
    try{ if(typeof chpVigilar === "function") chpVigilar(); }catch(e){}   /* 3.40: avisos con la app cerrada */
    if(!CH.arr){ if(!chArrancar()) return; }
    else { var c = chCfgApp(); if(c && c.yo === CH.yo) CH.cfg = c; else if(c && c.yo !== CH.yo){ CH.arr = 0; chArrancar(); } }
    chBoton();
    var capa = document.getElementById("chCapa");
    if(CH.abierto && !capa){ chMostrarCapa(); chRepintar(1); }
    if(CH.listo || CH.est === "sin") chNovedad();
  }catch(e){}
}
function chEsPrevia(){ try{ return window.top !== window.self; }catch(e){ return true; } }

/* 3.34: la parte del chat que cambia en los telefonos: de donde sale la configuracion y como se conecta */
var CHSDK = null;
function chCfgApp(){ try{ if(typeof G !== "undefined" && G) return G.ch || G.CH || null; }catch(e){} return null; }
function chSDK(){
  if(typeof firebase !== "undefined" && firebase.firestore && firebase.auth) return Promise.resolve(1);
  if(CHSDK) return CHSDK;
  var B = "https://www.gstatic.com/firebasejs/10.12.2/firebase-";
  function uno(n){ if(typeof firebase !== "undefined" && (n === "app" || firebase[n])) return Promise.resolve(1);
    return new Promise(function(res, rej){ var e = document.createElement("script"); e.src = B + n + "-compat.js"; e.onload = function(){ res(1); }; e.onerror = function(){ rej(new Error("no cargaron los programas de Google")); }; document.head.appendChild(e); }); }
  CHSDK = (async function(){ await uno("app"); await uno("auth"); await uno("firestore"); })();
  CHSDK.catch(function(){ CHSDK = null; });
  return CHSDK;
}
async function chDbApp(){
  await chSDK();
  try{ firebase.app(); }catch(e){ firebase.initializeApp(CH.cfg.fb); }
  if(!firebase.auth().currentUser) await firebase.auth().signInAnonymously();
  return firebase.firestore();
}
/* ===== 3.40 AVISOS CON LA APP CERRADA (solo telefonos) ==============
   [stated] 10/12/2026 «y el aviso de mje?» -> «si eso hay que dejarlo andando sino no va servir, pero siempre como ahora que
   yo elijo cuando dar el alta».
   Como anda:
   - El telefono le pide al navegador un permiso de avisos (token de Firebase Cloud Messaging, con la clave publica vk que viaja en
     G.ch) y lo guarda en chattok/{sha256(token)} = {p: persona, g: sus grupos, t: token, ts}. Las reglas no dejan leer chattok a nadie.
   - El «cartero» (funcion avisoChat de Firebase, castro-flota, southamerica-east1) mira cada chat/{id} nuevo, busca en chattok a quien
     va (p == para, o g contiene el grupo), saca al que lo mando, y manda un aviso que dice solo «Tenes un mensaje nuevo»: el contenido
     va cifrado y el cartero no tiene las claves.
   - El sw.js de cada app muestra el aviso (push) y al tocarlo abre la app en Mensajes (#chat).
   - Si la oficina apaga los mensajes o le saca el tilde, la app publicada ya no trae G.ch: el telefono deja su chattok con p vacio
     y no le llega mas nada (chpBaja).
   - chatpush/{persona.aparato} = {e: ok|bloq|ios|nopuede|pedir|error, d: que aparato, ts}: lo que ve la oficina en «Avisos».
   - Nada de esto pasa si los mensajes no estan dados de alta: sin G.ch no se pide permiso ni se registra nada. */
var CHP = {reg:0, inf:"", baja:0, hash:0, err:"", msg:0, pidio:0};
function chpDev(){ var d = chLsGet("chx_dev"); if(!d){ d = Date.now().toString(36) + Math.random().toString(36).slice(2, 8); chLsSet("chx_dev", d); } return d; }
function chpIOS(){ try{ return /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1); }catch(e){ return false; } }
function chpInstalada(){ try{ return window.navigator.standalone === true || window.matchMedia("(display-mode: standalone)").matches; }catch(e){ return false; } }
function chpPuede(){ try{ return location.protocol === "https:" && "serviceWorker" in navigator && "PushManager" in window && "Notification" in window; }catch(e){ return false; } }
function chpApp(){ try{ if(document.querySelector("#app > .tabs") || /dep\//.test(location.pathname)) return "Depósito"; if(/repo\//.test(location.pathname)) return "Reposición"; }catch(e){} return "Ventas"; }
function chpAparato(){ var u = ""; try{ u = navigator.userAgent; }catch(e){}
  var a = /iPhone|iPad|iPod/.test(u) ? "iPhone" : /Android/.test(u) ? "Android" : /Windows|Macintosh|Linux/.test(u) ? "Computadora" : "Teléfono";
  return (a + " · " + chpApp()).slice(0, 38); }
/* ok | pedir | bloq | ios | nopuede | apagado */
function chpEstado(){
  if(!CH.arr || !CH.cfg || !CH.cfg.vk || CH.oficina) return "apagado";
  if(chpIOS() && !chpInstalada()) return "ios";
  if(!chpPuede()) return "nopuede";
  if(Notification.permission === "denied") return "bloq";
  if(Notification.permission === "granted") return CHP.err ? "error" : "ok";
  return "pedir";
}
async function chpHex(t){ var h = new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t))), s = "";
  for(var i = 0; i < h.length; i++) s += ("0" + h[i].toString(16)).slice(-2); return s; }
function chpSDK(){
  return chSDK().then(function(){
    if(firebase.messaging) return 1;
    return new Promise(function(res, rej){ var e = document.createElement("script"); e.src = "https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js";
      e.onload = function(){ res(1); }; e.onerror = function(){ rej(new Error("no cargó el programa de avisos de Google")); }; document.head.appendChild(e); });
  });
}
/* le cuenta a la oficina como esta el aviso en este aparato (una vez por dia o cuando cambia) */
async function chpInformar(e){
  var hoy = new Date().toISOString().slice(0, 10), k = CH.yo + "|" + e + "|" + hoy;
  if(CHP.inf === k || chLsGet("chx_pi") === k) return;
  CHP.inf = k;
  try{
    var db = CH.db || await chDbApp();
    await db.collection("chatpush").doc((CH.yo + "." + chpDev()).slice(0, 60)).set({e:e, d:chpAparato(), ts:firebase.firestore.FieldValue.serverTimestamp()});
    chLsSet("chx_pi", k);
  }catch(x){ CHP.inf = ""; }
}
async function chpRegistrar(){
  if(CHP.reg || chpEstado() !== "ok" && !(CHP.err && Notification.permission === "granted")) return;
  CHP.reg = 1;
  try{
    await chpSDK();
    var db = CH.db || await chDbApp();
    /* la app registra su sw.js al abrir; si todavia no lo hizo (o no pudo), lo registramos aca. Sin el, no hay aviso. */
    var sw0 = await navigator.serviceWorker.getRegistration();
    if(!sw0) await navigator.serviceWorker.register("sw.js");
    var sw = await Promise.race([navigator.serviceWorker.ready, new Promise(function(r, j){ setTimeout(function(){ j(new Error("la app no terminó de instalarse en el teléfono")); }, 20000); })]);
    var tk = await firebase.messaging().getToken({vapidKey:CH.cfg.vk, serviceWorkerRegistration:sw});
    if(!tk) throw new Error("el teléfono no dio el permiso");
    var id = (await chpHex(tk)).slice(0, 40);
    var gr = ((CH.cfg && CH.cfg.gr) || []).filter(function(g){ return (g.m || []).indexOf(CH.yo) > -1; }).map(function(g){ return g.id; }).slice(0, 19);
    await db.collection("chattok").doc(id).set({p:CH.yo, g:gr, t:tk, ts:firebase.firestore.FieldValue.serverTimestamp()});
    chLsSet("chx_tk", JSON.stringify({id:id, t:tk, fb:CH.cfg.fb, p:CH.yo}));
    CHP.err = "";
    chpInformar("ok");
  }catch(x){
    CHP.err = String((x && (x.code || x.message)) || x).slice(0, 120); CHP.reg = 0;
    chpInformar("error");
    setTimeout(function(){ if(!CHP.reg) chpRegistrar(); }, 5 * 60000);
  }
  try{ chRepintar(); }catch(x){}
}
/* la oficina apago los mensajes o le saco el tilde: este telefono deja de recibir avisos */
async function chpBaja(){
  if(CHP.baja) return; CHP.baja = 1;
  var x = null; try{ x = JSON.parse(chLsGet("chx_tk") || "null"); }catch(e){ x = null; }
  if(!x || !x.id || !x.t || !x.fb) return;
  try{
    await chSDK();
    try{ firebase.app(); }catch(e){ firebase.initializeApp(x.fb); }
    if(!firebase.auth().currentUser) await firebase.auth().signInAnonymously();
    await firebase.firestore().collection("chattok").doc(x.id).set({p:"", g:[], t:x.t, ts:firebase.firestore.FieldValue.serverTimestamp()});
    try{ localStorage.removeItem("chx_tk"); }catch(e){}
  }catch(e){ CHP.baja = 0; }
}
function chpPedir(){
  CHP.pidio = 1;
  try{ chLsSet(chK("pl"), String(Date.now())); }catch(e){}
  var fin = function(){ var d = document.getElementById("chpPide"); if(d) try{ d.parentNode.removeChild(d); }catch(e){}
    var e = chpEstado(); if(e === "ok") chpRegistrar(); else chpInformar(e); chRepintar(1); };
  try{
    var r = Notification.requestPermission(fin);
    if(r && r.then) r.then(fin, fin);
  }catch(e){ fin(); }
}
function chpLuego(){ chLsSet(chK("pl"), String(Date.now())); var d = document.getElementById("chpPide"); if(d) try{ d.parentNode.removeChild(d); }catch(e){} chpInformar("pedir"); }
/* la pantallita: explica antes de que salga el cartel del telefono (si dicen «Bloquear» ahi, despues hay que ir a la configuracion) */
function chpPantalla(){
  if(document.getElementById("chpPide") || document.getElementById("chNov")) return;
  var pl = Number(chLsGet(chK("pl")) || 0); if(pl && Date.now() - pl < 20 * 3600000) return;
  chCss();
  var d = document.createElement("div"); d.id = "chpPide";
  d.style.cssText = "position:fixed;inset:0;z-index:9650;background:rgba(13,31,58,.55);display:flex;align-items:center;justify-content:center;padding:18px";
  d.innerHTML = '<div style="background:#fff;border-radius:16px;max-width:420px;width:100%;padding:22px 20px;font:16px/1.45 -apple-system,\'Segoe UI\',Roboto,Arial,sans-serif;color:#1d2733;text-align:center">'
    + '<div style="font-size:44px;line-height:1;margin-bottom:8px" aria-hidden="true">🔔</div>'
    + '<h2 style="margin:0 0 8px;font-size:22px">Avisos de mensajes</h2>'
    + '<p style="margin:0 0 10px">Para enterarte cuando te escriben <b>aunque tengas la app cerrada</b>, el teléfono te va a preguntar si deja que esta app te mande avisos.</p>'
    + '<p style="margin:0 0 16px;color:#4a5561">Cuando salga ese cartel, tocá <b>«Permitir»</b>. El aviso dice solo que tenés un mensaje nuevo, no lo que dice.</p>'
    + '<button type="button" id="chpSi" style="width:100%;height:50px;border:0;border-radius:12px;background:#0f5a4a;color:#fff;font-size:17px;font-weight:800">Activar avisos</button>'
    + '<button type="button" id="chpNo" style="width:100%;height:44px;border:0;background:none;color:#4a5561;font-size:15px;margin-top:6px">Ahora no</button></div>';
  document.body.appendChild(d);
  d.querySelector("#chpSi").onclick = chpPedir;
  d.querySelector("#chpNo").onclick = chpLuego;
}
/* el cartel de arriba de la lista de charlas cuando el aviso no esta andando */
function chpBannerHtml(){
  var e = chpEstado(), t = "", b = "";
  var caja = function(c, x){ return '<div style="background:' + c + ';border-bottom:1px solid rgba(0,0,0,.08);padding:9px 12px;font-size:14px;line-height:1.4">' + x + '</div>'; };
  if(e === "pedir") return caja("#e8f3ee", '🔔 Activá los avisos para enterarte de los mensajes con la app cerrada. <button type="button" onclick="chpPedir()" style="margin-left:4px;border:0;border-radius:8px;background:#0f5a4a;color:#fff;font-weight:700;padding:5px 10px">Activar</button>');
  if(e === "bloq") return caja("#fff4cc", '🔕 <b>Los avisos están bloqueados en este teléfono</b>, así que con la app cerrada no te enterás de los mensajes. Para activarlos: '
    + (chpIOS() ? 'Ajustes → Notificaciones → buscá esta app → Permitir notificaciones.' : 'mantené apretado el ícono de la app → <b>Información de la app</b> (ⓘ) → <b>Notificaciones</b> → activarlas. O en el navegador: tocá el candado al lado de la dirección → Permisos → Notificaciones → Permitir.'));
  if(e === "ios") return caja("#fff4cc", '📱 <b>En iPhone, los avisos solo llegan si la app está en la pantalla de inicio.</b> Abrila en Safari, tocá <b>Compartir</b> (el cuadrado con la flecha) → <b>Agregar a inicio</b>, y desde ahí entrá siempre por ese ícono.');
  if(e === "nopuede") return caja("#eef1f4", 'Este teléfono no permite avisos con la app cerrada: los mensajes los ves cuando abrís la app.');
  if(e === "error") return caja("#fff4cc", '⚠ No se pudo activar el aviso en este teléfono (' + chEsc(CHP.err) + '). Se vuelve a intentar solo.');
  return "";
}
/* se llama desde chVigilar (cada segundo y medio) */
function chpVigilar(){
  if(CH.oficina) return;
  if(!CHP.msg && "serviceWorker" in navigator){ CHP.msg = 1;
    try{ navigator.serviceWorker.addEventListener("message", function(ev){ if(ev.data && ev.data.chAbrir && CH.arr){ chMostrarCapa(); CH.vista = "lista"; chRepintar(1); } }); }catch(e){} }
  if(!CH.arr){ if(!chCfgApp()) chpBaja(); return; }
  if(!CHP.hash && /#chat/.test(location.hash || "")){ CHP.hash = 1; chMostrarCapa(); CH.vista = "lista"; chRepintar(1);
    try{ history.replaceState(null, "", location.pathname + location.search); }catch(e){} }
  var e = chpEstado();
  if(e === "apagado") return;
  if(e === "ok"){ chpRegistrar(); return; }
  if(e !== "pedir"){ chpInformar(e); return; }
  if(chLsGet(chK("nov")) && (CH.listo || CH.est === "sin") && !CHP.pidio) chpPantalla();
}

if(!chEsPrevia()){ setTimeout(chVigilar, 900); setInterval(chVigilar, 1500); }

/* ===== 4.10 FOTOS DEL VENDEDOR Y BUSCADOR DE CLIENTES =====
   [stated] 22/12/2026 fotos: SÍ góndola y exhibidores (mínimo 20 clientes distintos por semana), SÍ fachada de locales nuevos.
   [stated] 23/12/2026: «hay que adaptar ahora el tema de las fotos para los vendedores para que sea mas facil la toma»; fotos confirmadas (botón por
   cliente de la ruta del día) y «hace un buscador de clientes asi ponen otra foto o buscan los datos de ese cliente, como hacen clientes fuera de la
   zona puede servir para varias cosas». «no puedo perder las fotos».
   Viaje: la foto va sola a flotafotos/<id> (como las fotos de precios) y la lista del día va por el buzón con v = G.vf.vnum. Sin señal quedan en el
   teléfono (IndexedDB, hasta 30) y salen solas. Nada se borra del teléfono hasta que la oficina tiene la foto Y la lista. */
var VFPANT=0, VFQ='', VFCLI='', VFTIPO='g', VFSUB=0, VFERR='', VFFAB='FRATELLI BRANCA';
var VF_TIPOS=[['g','Góndola'],['e','Exhibidor'],['fr','Frente (local nuevo / baja)'],['pr','Promo'],['rd','📱 Redes del cliente'],['vd','🎬 Video']];
/* 4.33 [stated] 30/12/2026: informe OFF de Branca (Tienda Perfecta): fábrica de la foto, redes del cliente y videos («los del off tb cargan algunos videos»).
   Los videos NO van a flotafotos (tope 700 KB): suben a Storage vid/v/<vendedor>/... (regla vid/ de la oficina). */
var VF_FABS=[['FRATELLI BRANCA','Branca'],['CELUSAL','Celusal'],['5 HISPANOS','5 Hispanos'],['GUMA','Guma'],['FELPITA','Felpita'],['OTRA','Otra']];
/* 4.36: los de Corrientes (sin Branca) no tienen la fábrica Branca ni «Redes del cliente» (son para el informe de Branca) */
function vfNb(){ try{ var v=elVend(quien); return !!(v && v.nb); }catch(e){ return false; } }
function vfFabsL(){ return VF_FABS.filter(function(x){ return !(vfNb() && x[0]==='FRATELLI BRANCA'); }); }
function vfTiposL(){ return VF_TIPOS.filter(function(x){ return !(vfNb() && x[0]==='rd'); }); }
var VF_VID_MAX=95*1024*1024;
function vfConFab(t){ return t==='g'||t==='e'||t==='pr'||t==='vd'; }
var VF_TOPE=30, VF_META=20;
function vfOn(){ return !!(G && G.vf && G.vf.vnum); }
function vfTipoNom(t){ for(var i=0;i<VF_TIPOS.length;i++) if(VF_TIPOS[i][0]===t) return VF_TIPOS[i][1]; return t; }
function vfHora(){ var d=new Date(); return String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0'); }
/* el registro de lo sacado (sin la foto): 60 días */
function vfLog(){ try{ return JSON.parse(lsGet('vf_log_'+quien)||'[]'); }catch(e){ return []; } }
function vfLogPoner(l){ var lim=new Date(); lim.setDate(lim.getDate()-60); var f0=lim.toISOString().slice(0,10);
  l=l.filter(function(x){ return x.f>=f0; }); try{ localStorage.setItem('vf_log_'+quien, JSON.stringify(l)); }catch(e){} }
/* ---- IndexedDB: la foto guardada hasta que sube ---- */
var VFDB=null;
function vfDb(){ return new Promise(function(res,rej){ if(VFDB) return res(VFDB); try{ var r=indexedDB.open('vf_fotos',1);
  r.onupgradeneeded=function(){ try{ r.result.createObjectStore('f'); }catch(e){} }; r.onsuccess=function(){ VFDB=r.result; res(VFDB); }; r.onerror=function(){ rej(r.error); }; }catch(e){ rej(e); } }); }
function vfPut(k,v){ return vfDb().then(function(db){ return new Promise(function(res,rej){ var t=db.transaction('f','readwrite'); t.objectStore('f').put(v,k); t.oncomplete=function(){ res(1); }; t.onerror=function(){ rej(t.error); }; }); }); }
function vfGet(k){ return vfDb().then(function(db){ return new Promise(function(res,rej){ var t=db.transaction('f','readonly'), q=t.objectStore('f').get(k); q.onsuccess=function(){ res(q.result); }; q.onerror=function(){ rej(q.error); }; }); }); }
function vfDel(k){ return vfDb().then(function(db){ return new Promise(function(res){ var t=db.transaction('f','readwrite'); t.objectStore('f').delete(k); t.oncomplete=function(){ res(1); }; t.onerror=function(){ res(0); }; }); }); }
function vfPend(){ return vfLog().filter(function(x){ return !x.ok; }); }
/* 4.39: las fotos que el teléfono no dejó leer: se anotan y viajan con la lista del día (la oficina las ve en 📸 Fotos) */
function vfMalLee(){ try{ return JSON.parse(lsGet('vf_mal_'+quien)||'[]'); }catch(e){ return []; } }
function vfMalPoner(l){ var lim=new Date(); lim.setDate(lim.getDate()-10); var f0=lim.toISOString().slice(0,10);
  l=l.filter(function(x){ return x.f>=f0; }).slice(-80); try{ localStorage.setItem('vf_mal_'+quien, JSON.stringify(l)); }catch(e){} }
function vfMalAnotar(c,t,er,o,x){ try{ var L=vfMalLee(); L.push({id:'m'+Date.now().toString(36)+Math.random().toString(36).slice(2,6), f:hoyIso(), h:vfHora(), c:String(c), t:String(t||''), e:String((er&&er.e)||'abre'), en:String((er&&er.en)||'').slice(0,40), o:o||'', x:x||'', env:0}); vfMalPoner(L); }catch(e){} }
function vfMalPend(){ return vfMalLee().filter(function(x){ return !x.env; }).length; }
/* ---- semana: lunes a domingo ---- */
function vfLunes(f){ var d=new Date(f+'T12:00:00'); d.setDate(d.getDate()-((d.getDay()+6)%7)); return d.toISOString().slice(0,10); }
function vfMiaCli(n){ var v=elVend(quien); if(!v) return false; var k=String(n), si=false;
  if(v.dias) Object.keys(v.dias).forEach(function(d){ var D=v.dias[d]||{}; ['c','p','x'].forEach(function(z){ (D[z]||[]).forEach(function(c){ if(String(c.n)===k) si=true; }); }); });
  if(v.cartera) ['c','p','x'].forEach(function(z){ (v.cartera[z]||[]).forEach(function(c){ if(String(c.n)===k) si=true; }); });
  return si; }
function vfSemana(){ var w=vfLunes(hoyIso()), C={}; vfLog().forEach(function(x){ if(x.f>=w && (x.t==='g'||x.t==='e') && x.mia) C[x.c]=1; }); return Object.keys(C).length; }
/* ---- directorio de clientes (G.dir: [n, nombre, dirección, localidad, vendedor, días, última compra, lat, lon]) ---- */
function vfDir(){ return (G && G.dir && G.dir.l) || []; }
function vfNz(s){ return String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toUpperCase(); }
function vfBuscar(q){ q=vfNz(q).trim(); if(q.length<2) return []; var w=q.split(/\s+/), out=[];
  var L=vfDir(); for(var i=0;i<L.length && out.length<40;i++){ var r=L[i], t=vfNz(r[0]+' '+r[1]+' '+r[2]+' '+r[3]);
    if(String(r[0])===q || w.every(function(x){ return t.indexOf(x)>-1; })) out.push(r); }
  return out; }
function vfFila(n){ var L=vfDir(), k=String(n); for(var i=0;i<L.length;i++) if(String(L[i][0])===k) return L[i]; return null; }
function vfVendNom(id){ var m=(G && G.dir && G.dir.v) || {}; return m[String(id)] || (id?('vendedor '+id):'sin vendedor'); }
var VF_DS=['','lun','mar','mié','jue','vie','sáb'];
function vfDiasTxt(d){ return String(d||'').split('').map(function(x){ return VF_DS[+x]||''; }).filter(function(x){ return x; }).join(' · '); }
/* 4.37: la meta de 20 por semana es solo de los que están en el esquema 2027 (vd.e27); a los demás no se les muestra */
function vfConMeta(){ try{ var v=elVend(quien); return !!(v && v.e27); }catch(e){ return true; } }
function vfChip(v){ if(!vfOn()) return ''; var n=vfSemana(), p=vfPend().length;
  return '<button class="chipB'+(p?' r':'')+'" onclick="vfPantalla(1)">📷 Fotos'+(vfConMeta()?' <b>'+n+'</b>/'+VF_META:'')+(p?' · ⚠ '+p+' sin mandar':'')+'</button>'; }
function vfPantalla(on, cli){ VFPANT=on?1:0; VFCLI=cli?String(cli):''; if(!on) VFQ=''; pintar(); window.scrollTo(0,0); }
/* la ficha corta de un cliente: los datos básicos; si es suyo, el botón para ir a su ruta */
function vfFicha(r){ var mia=vfMiaCli(r[0]);
  var h='<div class="vfCli"><div class="vfN"><b>'+esc(r[1])+'</b> <span class="vfNum">#'+esc(r[0])+'</span></div>'
   +'<div class="vfD">'+esc(r[2]||'')+(r[3]?' · '+esc(r[3]):'')+'</div>'
   +'<div class="vfD">'+(mia?'<b>Es tu cliente</b>':'Lo atiende <b>'+esc(vfVendNom(r[4]))+'</b>')+(r[5]?' · '+esc(vfDiasTxt(r[5])):'')+(r[6]?' · última compra '+esc(fcorta(r[6])):'')+'</div>'
   +'<div class="vfBts">'+(r[7]?'<a class="vfBt s" target="_blank" href="https://www.google.com/maps/dir/?api=1&destination='+r[7]+','+r[8]+'">🧭 Cómo llegar</a>':'')
   +'<button class="vfBt" onclick="vfPantalla(1,\''+r[0]+'\')">📷 Sacar foto</button></div>'
   +(mia?'':'<div class="vfAv">Si le sacás una foto, le llega a la oficina y a su vendedor. No suma para tus 20 de la semana.</div>')+'</div>';
  return h; }
function vfHoja(v){
  var h='<div class="vfTop"><button class="preVolver" onclick="vfPantalla(0)">← Volver a la ruta</button></div><div class="vfW">';
  var n=vfSemana(), P=vfPend();
  h+='<div class="vfCaja"><h2>📷 Fotos y videos</h2>'+(vfConMeta()?'<div class="vfSem">Esta semana: <b>'+n+'</b> de '+VF_META+' clientes con foto de góndola o exhibidor.</div>':'')
   +(P.length?'<div class="vfPend">⚠ '+P.length+' foto'+(P.length>1?'s':'')+' sin mandar: salen solas cuando haya señal. <button class="vfBt s" onclick="vfVaciar(1)">Mandar ahora</button>'+(VFERR?'<div class="vfErr">'+esc(VFERR)+'</div>':'')+'</div>':'')
   +'</div>';
  if(VFCLI){
    var c=vfCliRuta(v, VFCLI), r=vfFila(VFCLI), nom=c?(c.c||''):(r?r[1]:''), mia=vfMiaCli(VFCLI);
    h+='<div class="vfCaja"><h2>'+esc(nom||('Cliente '+VFCLI))+' <span class="vfNum">#'+esc(VFCLI)+'</span></h2>'
     +(mia?'':'<div class="vfAv">No es de tu ruta: la foto le llega a su vendedor y no suma para tus 20.</div>')
     +'<div class="vfSec">¿Qué foto es?</div><div class="vfTipos">'+(function(){ if(vfNb()){ if(VFTIPO==='rd') VFTIPO='g'; if(VFFAB==='FRATELLI BRANCA') VFFAB='CELUSAL'; } return vfTiposL(); })().map(function(t){ return '<button class="vfTp'+(VFTIPO===t[0]?' a':'')+'" onclick="VFTIPO=\''+t[0]+'\';pintar()">'+t[1]+'</button>'; }).join('')+'</div>'
     +(vfConFab(VFTIPO)?'<div class="vfSec">¿De qué fábrica?</div><div class="vfTipos">'+vfFabsL().map(function(t){ return '<button class="vfTp'+(VFFAB===t[0]?' a':'')+'" onclick="VFFAB=\''+t[0]+'\';pintar()">'+t[1]+'</button>'; }).join('')+'</div>':'')
     +(VFTIPO==='vd'
       ?'<div class="vfBts"><label class="vfBt g">🎬 Grabar video<input type="file" accept="video/*" capture="environment" style="display:none" onchange="vfElegida(this)"></label>'
        +'<label class="vfBt s">🖼 Elegir de la galería<input type="file" accept="video/*" multiple style="display:none" onchange="vfElegida(this)"></label></div><div class="vfD">Videos cortos: hasta 95 MB cada uno. Mejor mandarlos con WiFi.</div>'
       :'<div class="vfBts"><label class="vfBt g">📷 Sacar foto<input type="file" accept="image/*" capture="environment" style="display:none" onchange="vfElegida(this)"></label>'
        +'<label class="vfBt s">🖼 Elegir de la galería<input type="file" accept="image/*" multiple style="display:none" onchange="vfElegida(this)"></label></div>');
    var L=vfLog().filter(function(x){ return x.c===String(VFCLI); }).slice(-12).reverse();
    if(L.length) h+='<div class="vfSec">Las que ya sacaste</div>'+L.map(function(x){ return '<div class="vfRow">'+esc(fcorta(x.f))+' '+esc(x.h||'')+' · '+esc(vfTipoNom(x.t))+(x.fb&&x.fb!=='FRATELLI BRANCA'?' · '+esc(x.fb):'')+' · '+(x.ok?'<span class="vfOk">✔ llegó</span>':'<span class="vfNo">sin mandar</span>')+'</div>'; }).join('');
    h+='<div class="vfBts"><button class="vfBt s" onclick="vfPantalla(1)">← Elegir otro cliente</button></div></div>';
  } else {
    h+='<div class="vfCaja"><h2>🔎 Buscar un cliente</h2><input id="vfQ" type="search" placeholder="nombre, número o dirección" value="'+esc(VFQ)+'" oninput="VFQ=this.value;vfPintarBus()" style="width:100%;font-size:16px;padding:10px;border-radius:9px;border:1px solid #c9d2dc">'
     +'<div id="vfRes">'+vfResHtml()+'</div></div>';
    var D=v.dias?(v.dias[diaAct]||{c:[]}):(v.cartera||{c:[]}), lst=(D.c||[]).concat(D.p||[]);
    var hechos={}; var w=vfLunes(hoyIso()); vfLog().forEach(function(x){ if(x.f>=w) hechos[x.c]=(hechos[x.c]||0)+1; });
    h+='<div class="vfCaja"><h2>Tu ruta '+(v.dias?'del '+esc(DNOM[diaAct]||''):'')+'</h2>'
     +lst.map(function(c){ var k=String(c.n); return '<button class="vfRuta" onclick="vfPantalla(1,\''+k+'\')"><span>'+esc(c.c||k)+'</span><b>'+(hechos[k]?'📷 '+hechos[k]:'＋ foto')+'</b></button>'; }).join('')
     +(lst.length?'':'<div class="vfD">No tenés clientes en este día.</div>')+'</div>';
  }
  return h+'</div>'; }
function vfCliRuta(v, n){ var k=String(n), out=null; if(!v) return null;
  var mirar=function(D){ ['c','p','x'].forEach(function(z){ (D&&D[z]||[]).forEach(function(c){ if(!out && String(c.n)===k) out=c; }); }); };
  if(v.dias) Object.keys(v.dias).forEach(function(d){ mirar(v.dias[d]); }); if(v.cartera) mirar(v.cartera); return out; }
function vfResHtml(){ if(String(VFQ).trim().length<2) return '<div class="vfD">Escribí al menos 2 letras. Están todos los clientes de la empresa.</div>';
  var R=vfBuscar(VFQ); if(!R.length) return '<div class="vfD">No encontré ningún cliente con eso.</div>';
  return R.map(vfFicha).join('')+(R.length>=40?'<div class="vfD">Hay más: escribí algo más preciso.</div>':''); }
function vfPintarBus(){ var e=document.getElementById('vfRes'); if(e) e.innerHTML=vfResHtml(); }
/* ---- sacar / elegir ---- */
async function vfElegida(inp){
  var fs=inp&&inp.files?Array.prototype.slice.call(inp.files):[]; if(!fs.length){ if(inp) inp.value=''; return; }
  /* 4.39: todas se empiezan a leer YA (antes de limpiar el botón): el permiso de la galería puede vencerse */
  var esVidF=function(f){ return /^video\//.test(f.type||'') || (VFTIPO==='vd' && !/^image\//.test(f.type||'')); }, pre=[], cad=null;
  fs.forEach(function(f){ if(esVidF(f) || typeof pfLeerBuf!=='function'){ pre.push(null); return; } var p=cad?cad.then(function(){ return pfLeerBuf(f); }):pfLeerBuf(f); cad=p; pre.push(p); });
  var org=(inp&&inp.getAttribute&&inp.getAttribute('capture'))?'cam':'gal', mal=0, malE=null; if(inp) inp.value='';
  if(typeof enVistaPrevia==='function' && enVistaPrevia()){ alert(AVISO_PREVIA); return; }
  var cli=String(VFCLI), mia=vfMiaCli(cli), hechas=0;
  for(var i=0;i<fs.length;i++){
    if(vfPend().length>=VF_TOPE){ alert('Hay '+VF_TOPE+' fotos sin mandar. Buscá señal y tocá «Mandar ahora»; cuando salgan podés sacar más.'); break; }
    var esVid=/^video\//.test(fs[i].type||'') || (VFTIPO==='vd' && !/^image\//.test(fs[i].type||'')), tipo=esVid?'vd':(VFTIPO==='vd'?'g':VFTIPO), dat, ext='';
    if(esVid){ if(fs[i].size>VF_VID_MAX){ alert('Ese video pesa '+Math.round(fs[i].size/1048576)+' MB: el tope es 95 MB. Grabá uno más corto.'); continue; }
      dat=fs[i]; var mx=String(fs[i].name||'').match(/\.([A-Za-z0-9]{2,4})$/); ext=mx?mx[1].toLowerCase():(/quicktime/.test(fs[i].type||'')?'mov':'mp4'); }
    else { try{ dat=await preFotAchicar(fs[i], pre[i]); }catch(e){ if(e&&e.e){ mal++; malE=e; try{ vfMalAnotar(cli,tipo,e,org); }catch(x){} continue; } alert('No pude preparar la foto: '+((e&&e.message)||e)); continue; } }
    var f=hoyIso(), id='vf-'+String(G.vf.vnum)+'-'+String(quien)+'-'+f+'-'+cli+'-'+tipo+'-'+Math.random().toString(36).slice(2,8);
    try{ await vfPut(id, dat); }catch(e){ alert('El teléfono no pudo guardar '+(esVid?'el video':'la foto')+' ('+((e&&e.message)||e)+'). Probá de nuevo.'); continue; }
    var L=vfLog(), it={id:id, c:cli, t:tipo, f:f, h:vfHora(), mia:mia?1:0, sub:0, ok:0}; if(vfConFab(tipo)) it.fb=VFFAB; if(esVid){ it.vid=1; it.x=ext; it.ct=fs[i].type||('video/'+(ext==='mov'?'quicktime':'mp4')); }
    L.push(it); vfLogPoner(L); hechas++;
  }
  pintar();
  if(mal){ try{ pfMalCartel(malE, mal, 'vfElegida(this)'); }catch(e){ alert('No se pudo leer '+mal+(mal===1?' foto':' fotos')+': sacala de nuevo con la cámara.'); } }
  if(hechas || mal) setTimeout(function(){ vfVaciar(0); }, 300);
}
/* ---- mandar: primero cada foto, después la lista de cada día ---- */
async function vfFirebase(){
  if(typeof firebase==='undefined') await preSDK();
  try{ firebase.app(); }catch(e){ firebase.initializeApp(G.vf.fb); }
  if(!firebase.auth().currentUser) await firebase.auth().signInAnonymously();
  return firebase.firestore();
}
/* 4.33: Storage para los videos (la app no siempre lo trae cargado) */
var VFSTSDK=null;
function vfStorage(){ if(typeof firebase!=='undefined' && firebase.storage) return Promise.resolve(1); if(VFSTSDK) return VFSTSDK;
  VFSTSDK=new Promise(function(res,rej){ var e=document.createElement('script'); e.src='https://www.gstatic.com/firebasejs/10.12.2/firebase-storage-compat.js'; e.onload=function(){ res(1); }; e.onerror=function(){ VFSTSDK=null; rej(new Error('no cargaron los programas de Google')); }; document.head.appendChild(e); });
  return VFSTSDK; }
function vfTope(pr, ms, que){ return Promise.race([pr, new Promise(function(res, rej){ setTimeout(function(){ rej(new Error('tiempo agotado: '+que)); }, ms); })]); }
async function vfVaciar(aMano){
  if(!vfOn() || VFSUB || !quien) return; try{ if(window.top!==window.self) return; }catch(e){ return; }
  if(typeof enVistaPrevia==='function' && enVistaPrevia()) return;
  var P=vfPend(); if(!P.length && !vfMalPend()) return;
  VFSUB=1; VFERR='';
  try{
    var db=await vfTope(vfFirebase(), 30000, 'conectar');
    var L=vfLog(), dias={};
    for(var i=0;i<L.length;i++){ var x=L[i]; if(x.ok || x.sub) continue;
      var dat=null; try{ dat=await vfGet(x.id); }catch(e){}
      if(!dat){ x.sub=1; x.perdida=1; continue; }   /* no debería pasar: queda anotado para la oficina */
      if(x.vid){ var ruta='vid/v/'+String(quien).replace(/[^A-Za-z0-9]+/g,'')+'/'+x.f+'-'+x.c+'-'+x.id.slice(-6)+'.'+(x.x||'mp4');
        await vfStorage(); await vfTope(firebase.storage().ref(ruta).put(dat,{contentType:x.ct||'video/mp4'}), 600000, 'mandar el video'); x.r=ruta; }
      else await vfTope(db.collection('flotafotos').doc(x.id).set({f:dat, ts:firebase.firestore.FieldValue.serverTimestamp()}), 60000, 'mandar la foto');
      x.sub=1; vfLogPoner(L); }
    L.forEach(function(x){ if(!x.ok) dias[x.f]=1; }); var MAL=vfMalLee(); MAL.forEach(function(m){ if(!m.env) dias[m.f]=1; });
    var Ks=Object.keys(dias);
    for(var j=0;j<Ks.length;j++){ var d=Ks[j], it=L.filter(function(x){ return x.f===d && x.sub; }).map(function(x){ var o={id:x.id, c:x.c, t:x.t, h:x.h, m:x.mia, p:x.perdida?1:0}; if(x.fb) o.fb=x.fb; if(x.r) o.r=x.r; return o; });
      var ml=MAL.filter(function(m){ return m.f===d; }).map(function(m){ return {id:m.id, c:m.c, t:m.t, e:m.e, en:m.en, o:m.o, x:m.x, h:m.h}; });
      if(!it.length && !ml.length) continue;
      var by=new TextEncoder().encode(JSON.stringify(ml.length?{q:String(quien), f:d, i:it, mal:ml}:{q:String(quien), f:d, i:it})), b=''; for(var k=0;k<by.length;k++) b+=String.fromCharCode(by[k]);
      await vfTope(db.collection(G.vf.col).doc(String(G.vf.vnum)+'-'+String(quien)+'-'+d).set({v:String(G.vf.vnum), b:btoa(b), nf:0, estado:'nuevo',
        ts:firebase.firestore.FieldValue.serverTimestamp(), fecha_carga:new Date().toISOString()}), 30000, 'mandar la lista');
      for(var m=0;m<L.length;m++){ if(L[m].f===d && L[m].sub && !L[m].ok){ L[m].ok=1; try{ await vfDel(L[m].id); }catch(e){} } }
      vfLogPoner(L);
      if(ml.length){ var M2=vfMalLee(); M2.forEach(function(m){ if(m.f===d) m.env=1; }); vfMalPoner(M2); } }
  }catch(e){ VFERR='No se pudo mandar ('+String((e&&(e.message||e.code))||e).slice(0,80)+'). Quedan guardadas en el teléfono.'; if(aMano) alert(VFERR); }
  VFSUB=0; try{ if(VFPANT) pintar(); }catch(e){}
}
try{ window.addEventListener('online', function(){ setTimeout(function(){ try{ vfVaciar(0); }catch(e){} }, 2000); }); }catch(e){}
try{ setInterval(function(){ try{ if(vfOn() && quien && (vfPend().length || vfMalPend())) vfVaciar(0); }catch(e){} }, 120000); }catch(e){}
try{ setTimeout(function(){ try{ if(vfOn() && quien) vfVaciar(0); }catch(e){} }, 8000); }catch(e){}
(function(){ try{ var s=document.createElement('style'); s.textContent=
 '.vfW{padding:0 10px 30px}.vfTop{padding:10px}.vfCaja{background:#fff;border:1px solid #d3dae2;border-radius:12px;padding:11px 12px;margin:10px 0}.vfCaja h2{font-size:18px;margin:0 0 6px;color:#0e5a9b}'
+'.vfSem{font-size:15px}.vfPend{margin-top:8px;background:#fff3e0;border-radius:8px;padding:8px;font-size:14px;color:#8a4b00}.vfErr{color:#b3261e;margin-top:4px}'
+'.vfCli{border-top:1px solid #eef1f4;padding:9px 0}.vfCli:first-child{border-top:0}.vfN{font-size:16px}.vfNum{color:#7a8794;font-size:13px;font-weight:400}.vfD{font-size:13.5px;color:#3d5163;margin-top:3px;line-height:1.4}'
+'.vfAv{font-size:12.5px;color:#8a4b00;margin-top:5px}.vfBts{display:flex;gap:8px;flex-wrap:wrap;margin-top:8px}'
+'.vfBt{flex:1;min-width:130px;text-align:center;background:#0e5a9b;color:#fff;border:0;border-radius:10px;padding:12px 8px;font-weight:800;font-size:15px;text-decoration:none;display:inline-block}.vfBt.s{background:#eef3f9;color:#0e5a9b}.vfBt.g{background:#1d8a5b}'
+'.vfSec{font-size:13px;font-weight:800;color:#0e5a9b;margin:12px 2px 4px;text-transform:uppercase}.vfTipos{display:flex;gap:6px;flex-wrap:wrap}.vfTp{border:1px solid #c9d2dc;background:#fff;border-radius:999px;padding:8px 12px;font-size:14px;font-weight:700}.vfTp.a{background:#0e5a9b;color:#fff;border-color:#0e5a9b}'
+'.vfRow{font-size:13.5px;padding:5px 0;border-top:1px solid #eef1f4}.vfOk{color:#1d8a5b;font-weight:700}.vfNo{color:#b3261e;font-weight:700}'
+'.vfRuta{display:flex;justify-content:space-between;width:100%;text-align:left;background:#f7f9fb;border:1px solid #e3e8ee;border-radius:9px;padding:11px 10px;margin:5px 0;font-size:15px}.vfRuta b{color:#0e5a9b;white-space:nowrap;margin-left:8px}';
 document.head.appendChild(s); }catch(e){} })();

/* ===== 4.13 PERDIDOS A RECUPERAR (enero y febrero 2027) =====
   La lista viene de la oficina (v.p27): [cliente, nombre, dirección, estado, motivo, fecha]. El vendedor carga el motivo en el lugar (toma la ubicación
   si puede) y viaja por el buzón con v = G.p27c.vnum. Para que cuente: motivo + visita G2K de él en ese cliente (o que vuelva a comprar). */
var P27PANT=0, P27ED='', P27SUB=0;
function p27V(){ try{ var v=elVend(quien); return v&&v.p27?v.p27:null; }catch(e){ return null; } }
function p27Log(){ try{ return JSON.parse(lsGet('p27_log_'+quien)||'{}'); }catch(e){ return {}; } }
function p27LogPoner(o){ try{ localStorage.setItem('p27_log_'+quien, JSON.stringify(o)); }catch(e){} }
function p27EstDe(x){ var L=p27Log()[String(x[0])]; if(x[3]==='compra') return 'compra'; if(x[3]==='motNo' && (!L || String(L.f||'')<String(x[5]||''))) return 'falta'; if(L) return L.ok?'motEnv':'motPend'; return x[3]; }
function p27Chip(v){ var P=v&&v.p27; if(!P||!P.l||!P.l.length) return ''; var f=P.l.filter(function(x){ var e=p27EstDe(x); return e==='falta'; }).length;
  return '<button class="chipB'+(f?' r':'')+'" onclick="P27PANT=1;P27ED=\'\';pintar();window.scrollTo(0,0)">🎯 Perdidos '+(P.l.length-f)+'/'+P.l.length+'</button>'; }
function p27chipCli(c){ var P=p27V(); if(!P||!c) return ''; var k=String(c.n), x=null; (P.l||[]).forEach(function(z){ if(String(z[0])===k) x=z; }); if(!x) return '';
  var e=p27EstDe(x); if(e==='compra') return ''; return ' <span class="p27c'+(e==='falta'?'':' ok')+'">🎯 '+(e==='falta'?'perdido, a recuperar':'motivo cargado')+'</span>'; }
function p27Hoja(v){ var P=v.p27, L=P.l||[], log=p27Log();
  var h='<div class="vfTop"><button class="preVolver" onclick="P27PANT=0;pintar()">← Volver a la ruta</button></div><div class="vfW"><div class="vfCaja"><h2>🎯 Perdidos a recuperar</h2>'
   +'<div class="vfD">Clientes de tu cartera que compraron en octubre y no volvieron.'+(P.fija?'':' <b>Lista provisoria:</b> si alguno compra antes del 31/12, sale.')+' Para cada uno, en '+(P.mes==='2027-02'?'febrero':'enero')+': que <b>vuelva a comprar</b> (una entrega de $30.000 o más) o <b>visitarlo, marcar la visita en G2K y cargar acá el motivo con una foto del frente del local</b> (entra solo, no hace falta que lo aprueben). Si queda uno sin tocar, no sumás los 5 puntos de «Clientes que se van».</div></div>';
  var orden={falta:0, motSinVis:1, motPend:1, motEnv:2, mot:3, compra:4};
  L.slice().sort(function(a,b){ return (orden[p27EstDe(a)]||0)-(orden[p27EstDe(b)]||0); }).forEach(function(x){ var k=String(x[0]), e=p27EstDe(x), lg=log[k];
   var est = e==='compra'?'<span class="vfOk">✔ volvió a comprar</span>' : e==='mot'?'<span class="vfOk">✔ '+esc(x[4])+' · con visita G2K</span>'
     : e==='motEsp'?'<span class="vfOk">✔ '+esc(x[4])+' · con visita G2K · falta que lo apruebe el supervisor</span>' : e==='motSinVis'?'<span class="vfNo">'+esc(x[4])+' · falta marcar la visita en G2K</span>' : e==='motEnv'?'<span class="vfOk">✔ '+esc(lg.mo)+' (mandado)</span> · acordate de marcar la visita en G2K'
     : e==='motPend'?'<span class="vfNo">'+esc(lg.mo)+' · sin mandar</span>' : x[3]==='motNo'?'<span class="vfNo">❌ No vale: '+esc(x[4])+' · cargá otro motivo</span>' : '<span class="vfNo">sin tocar</span>';
   h+='<div class="vfCaja"><div class="vfN"><b>'+esc(x[1])+'</b> <span class="vfNum">#'+esc(k)+'</span></div><div class="vfD">'+esc(x[2]||'')+'</div><div class="vfD">'+est+'</div>';
   if(e!=='compra'){
    if(P27ED===k){ h+='<div class="vfSec">¿Por qué no compra?</div><select id="p27mo" style="width:100%;font-size:16px;padding:9px;border-radius:9px">'+['<option value="">Elegí el motivo…</option>'].concat((P.mot||[]).map(function(m){ return '<option'+((lg&&lg.mo===m)?' selected':'')+'>'+esc(m)+'</option>'; })).join('')+'</select>'
      +'<textarea id="p27tx" placeholder="Comentario (a qué distribuidor le compra, qué pasó…)" style="width:100%;min-height:70px;margin-top:6px;font-size:15px;border-radius:9px;padding:8px">'+esc((lg&&lg.tx)||'')+'</textarea>'
      +((P27FOTO[k]||(lg&&lg.fid))?'<div class="vfOk" style="margin-top:8px">✔ Foto del local lista</div>':'')+'<label class="vfBt'+((P27FOTO[k]||(lg&&lg.fid))?' s':'')+'" style="display:block;text-align:center;margin-top:8px">📷 '+((P27FOTO[k]||(lg&&lg.fid))?'Sacar otra foto del local':'Foto del frente del local (obligatoria)')+'<input type="file" accept="image/*" capture="environment" style="display:none" onchange="p27Foto(this,\''+k+'\')"></label>'+'<div class="vfBts"><button class="vfBt g" onclick="p27Guardar(\''+k+'\')">Guardar y mandar</button><button class="vfBt s" onclick="P27ED=\'\';pintar()">Cancelar</button></div>'; }
    else h+='<div class="vfBts"><button class="vfBt s" onclick="P27ED=\''+k+'\';pintar()">'+(lg||x[4]?'Cambiar el motivo':'Cargar el motivo')+'</button></div>';
   }
   h+='</div>'; });
  return h+'</div>'; }
var P27FOTO={};
/* 4.37 [stated] 30/12/2026: el perdido también lleva foto del frente del local; entra solo (no se aprueba) */
async function p27Foto(inp,k){ var f=inp&&inp.files&&inp.files[0], pre=(f&&typeof pfLeerBuf==='function')?pfLeerBuf(f):null; if(inp) inp.value=''; if(!f) return;
  if(typeof enVistaPrevia==='function' && enVistaPrevia()){ alert(AVISO_PREVIA); return; }
  if(typeof vfOn!=='function' || !vfOn()){ alert('Este teléfono no tiene las fotos prendidas. Avisá a la oficina.'); return; }
  try{ var dat=await preFotAchicar(f,pre), d=hoyIso(), id='vf-'+String(G.vf.vnum)+'-'+String(quien)+'-'+d+'-'+String(k)+'-fr-'+Math.random().toString(36).slice(2,8);
    await vfPut(id,dat); var L=vfLog(); L.push({id:id, c:String(k), t:'fr', f:d, h:vfHora(), mia:1, sub:0, ok:0, p27:1}); vfLogPoner(L); P27FOTO[String(k)]=id; pintar(); setTimeout(function(){ try{ vfVaciar(0); }catch(e){} }, 300);
  }catch(e){ if(e&&e.e&&typeof pfMalCartel==='function'){ try{ vfMalAnotar(k,'fr',e,'cam','p27'); }catch(x){} pfMalCartel(e,1,"p27Foto(this,'"+pfK(k)+"')"); setTimeout(function(){ try{ vfVaciar(0); }catch(x){} }, 300); return; }
    alert('No pude guardar la foto: '+((e&&e.message)||e)+'. Probá de nuevo.'); } }
function p27Guardar(k){ var mo=(document.getElementById('p27mo')||{}).value||'', tx=String((document.getElementById('p27tx')||{}).value||'').trim();
  if(!mo){ alert('Elegí el motivo.'); return; } if(mo==='Otro' && !tx){ alert('Con «Otro» el comentario es obligatorio.'); return; }
  if(mo==='Compra a otro distribuidor' && !tx){ alert('Poné a qué distribuidor le compra.'); return; }
  if(typeof enVistaPrevia==='function' && enVistaPrevia()){ alert(AVISO_PREVIA); return; }
  var fid=P27FOTO[String(k)]||((p27Log()[k]||{}).fid)||''; if(!fid && typeof vfOn==='function' && vfOn()){ alert('Falta la foto del frente del local: sin la foto el motivo no vale. Tocá «📷 Foto del local».'); return; }
  var d=new Date(), L=p27Log(); L[k]={mo:mo, tx:tx, f:hoyIso(), h:String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0'), ok:0, fid:fid}; delete P27FOTO[String(k)]; p27LogPoner(L); P27ED=''; pintar();
  try{ navigator.geolocation.getCurrentPosition(function(p){ var L2=p27Log(); if(L2[k]){ L2[k].la=Math.round(p.coords.latitude*1e5)/1e5; L2[k].lo=Math.round(p.coords.longitude*1e5)/1e5; p27LogPoner(L2); } p27Mandar(0); }, function(){ p27Mandar(0); }, {enableHighAccuracy:true, timeout:12000, maximumAge:60000}); }catch(e){ p27Mandar(0); }
}
async function p27Mandar(aMano){ if(P27SUB || !quien || !G.p27c) return; var L=p27Log(), ks=Object.keys(L).filter(function(k){ return !L[k].ok; }); if(!ks.length) return;
  try{ if(window.top!==window.self) return; }catch(e){ return; }
  P27SUB=1;
  try{ if(typeof firebase==='undefined') await preSDK(); try{ firebase.app(); }catch(e){ firebase.initializeApp(G.p27c.fb); } if(!firebase.auth().currentUser) await firebase.auth().signInAnonymously();
    var it=Object.keys(L).map(function(k){ var x=L[k]; return {c:k, mo:x.mo, tx:x.tx, f:x.f, h:x.h, la:x.la||null, lo:x.lo||null, fid:x.fid||''}; });
    var by=new TextEncoder().encode(JSON.stringify({q:String(quien), i:it})), b=''; for(var i=0;i<by.length;i++) b+=String.fromCharCode(by[i]);
    await firebase.firestore().collection(G.p27c.col).doc(String(G.p27c.vnum)+'-'+String(quien)).set({v:String(G.p27c.vnum), b:btoa(b), nf:0, estado:'nuevo', ts:firebase.firestore.FieldValue.serverTimestamp(), fecha_carga:new Date().toISOString()});
    var L3=p27Log(); ks.forEach(function(k){ if(L3[k]) L3[k].ok=1; }); p27LogPoner(L3);
  }catch(e){ if(aMano) alert('No se pudo mandar: queda guardado y sale solo cuando haya señal.'); }
  P27SUB=0; try{ if(P27PANT) pintar(); }catch(e){} }
try{ window.addEventListener('online', function(){ setTimeout(function(){ try{ p27Mandar(0); }catch(e){} }, 2500); }); }catch(e){}
try{ setTimeout(function(){ try{ if(quien) p27Mandar(0); }catch(e){} }, 9000); }catch(e){}
(function(){ try{ var s=document.createElement('style'); s.textContent='.p27c{display:inline-block;margin-left:4px;padding:1px 7px;border-radius:999px;background:#fdecea;color:#9b1c1c;font-size:11.5px;font-weight:800}.p27c.ok{background:#e7f4ea;color:#1d6b3f}'; document.head.appendChild(s); }catch(e){} })();

/* ===== 4.16 CLIENTES EN RIESGO Y BAJAS (desde el 1/1/2027) =====
   La lista viene de la oficina (v.b27): [cliente, nombre, dirección, estado riesgo|baja|just|motNo, motivo, última compra o fecha del rechazo, días, fecha de baja].
   El vendedor carga el motivo de la baja; viaja por el buzón con v = G.b27c.vnum y lo aprueba el supervisor. */
var B27PANT=0, B27ED='', B27SUB=0;
function b27V(){ try{ var v=elVend(quien); return v&&v.b27?v.b27:null; }catch(e){ return null; } }
function b27Log(){ try{ return JSON.parse(lsGet('b27_log_'+quien)||'{}'); }catch(e){ return {}; } }
function b27LogPoner(o){ try{ localStorage.setItem('b27_log_'+quien, JSON.stringify(o)); }catch(e){} }
function b27EstDe(x){ var L=b27Log()[String(x[0])]; if(x[3]==='just') return 'just';
  if(x[3]==='motNo'){ if(L && String(L.f||'')>String(x[5]||'')) return L.ok?'motEnv':'motPend'; return x[6]>=((b27V()||{}).lim||60)?'baja':'riesgo'; }
  if(L && String(L.f||'')>=String(x[5]||'')) return L.ok?'motEnv':'motPend'; return x[3]; }
function b27Chip(v){ var P=v&&v.b27; if(!P||!P.l||!P.l.length) return ''; var r=0, b=0; P.l.forEach(function(x){ var e=b27EstDe(x); if(e==='riesgo') r++; else if(e==='baja') b++; });
  if(!r && !b) return '<button class="chipB" onclick="B27PANT=1;B27ED=\'\';pintar();window.scrollTo(0,0)">⚠ Bajas: todo con motivo</button>'; return '<button class="chipB r" onclick="B27PANT=1;B27ED=\'\';pintar();window.scrollTo(0,0)">⚠ '+(b?b+(b===1?' baja':' bajas'):'')+(b&&r?' · ':'')+(r?r+' en riesgo':'')+'</button>'; }
function b27chipCli(c){ var P=b27V(); if(!P||!c) return ''; var k=String(c.n), x=null; (P.l||[]).forEach(function(z){ if(String(z[0])===k) x=z; }); if(!x) return '';
  var e=b27EstDe(x); if(e!=='riesgo' && e!=='baja') return ''; return ' <span class="b27c">⚠ '+(e==='baja'?'baja: '+x[6]+' días sin comprar':x[6]+' días sin comprar')+'</span>'; }
function b27Hoja(v){ var P=v.b27, L=P.l||[], log=b27Log();
  var h='<div class="vfTop"><button class="preVolver" onclick="B27PANT=0;pintar()">← Volver a la ruta</button></div><div class="vfW"><div class="vfCaja"><h2>⚠ Clientes en riesgo y bajas</h2>'
   +'<div class="vfD">Clientes de tu cartera que no compran (una entrega de $30.000 o más) hace '+P.av+' días o más. A los <b>'+P.lim+' días</b> sin comprar son <b>baja</b>. Andá a buscarlos antes. '
   +'Si uno se pierde, cargá acá el <b>motivo</b> con <b>una foto del frente del local</b>: lo aprueba el supervisor (nada se aprueba solo). Las bajas sin motivo aprobado te restan en «Clientes que se van». Venta cargada hasta el '+b27Fc(P.hasta)+'.</div></div>';
  var orden={baja:0, riesgo:1, motPend:2, motEnv:3, just:4};
  L.slice().sort(function(a,b){ return (orden[b27EstDe(a)]||0)-(orden[b27EstDe(b)]||0) || b[6]-a[6]; }).forEach(function(x){ var k=String(x[0]), e=b27EstDe(x), lg=log[k];
   var est = e==='just'?'<span class="vfOk">✔ '+esc(x[4])+' · justificada</span>' : e==='motEsp'?'<span class="vfOk">✔ '+esc(x[4])+' · falta que lo apruebe el supervisor</span>' : e==='motEnv'?'<span class="vfOk">✔ '+esc(lg.mo)+' (mandado, falta que lo apruebe el supervisor)</span>'
     : e==='motPend'?'<span class="vfNo">'+esc(lg.mo)+' · sin mandar</span>' : (x[3]==='motNo'?'<span class="vfNo">❌ No vale: '+esc(x[4])+' · cargá otro motivo</span> · ':'')
     + (e==='baja'?'<span class="vfNo">BAJA: '+x[6]+' días sin comprar</span>':'<span class="vfNo">'+x[6]+' días sin comprar · es baja el '+b27Fc(x[7])+'</span>');
   h+='<div class="vfCaja"><div class="vfN"><b>'+esc(x[1])+'</b> <span class="vfNum">#'+esc(k)+'</span></div><div class="vfD">'+esc(x[2]||'')+'</div><div class="vfD">Última compra: '+(x[5]&&x[3]!=='motNo'?b27Fc(x[5]):'—')+'</div><div class="vfD">'+est+'</div>';
   if(e!=='just'){
    if(B27ED===k){ h+='<div class="vfSec">¿Por qué no compra más?</div><select id="b27mo" style="width:100%;font-size:16px;padding:9px;border-radius:9px">'+['<option value="">Elegí el motivo…</option>'].concat((P.mot||[]).map(function(m){ return '<option'+((lg&&lg.mo===m)?' selected':'')+'>'+esc(m)+'</option>'; })).join('')+'</select>'
      +'<textarea id="b27tx" placeholder="Comentario (qué pasó, a quién le compra…)" style="width:100%;min-height:70px;margin-top:6px;font-size:15px;border-radius:9px;padding:8px">'+esc((lg&&lg.tx)||'')+'</textarea>'
      +((B27FOTO[k]||(lg&&lg.fid))?'<div class="vfOk" style="margin-top:8px">✔ Foto del local lista</div>':'')+'<label class="vfBt'+((B27FOTO[k]||(lg&&lg.fid))?' s':'')+'" style="display:block;text-align:center;margin-top:8px">📷 '+((B27FOTO[k]||(lg&&lg.fid))?'Sacar otra foto del local':'Foto del frente del local (obligatoria)')+'<input type="file" accept="image/*" capture="environment" style="display:none" onchange="b27Foto(this,\''+k+'\')"></label>'+'<div class="vfBts"><button class="vfBt g" onclick="b27Guardar(\''+k+'\')">Guardar y mandar</button><button class="vfBt s" onclick="B27ED=\'\';pintar()">Cancelar</button></div>'; }
    else h+='<div class="vfBts"><button class="vfBt s" onclick="B27ED=\''+k+'\';pintar()">'+(lg?'Cambiar el motivo':'Cargar el motivo')+'</button></div>';
   }
   h+='</div>'; });
  return h+'</div>'; }
function b27Fc(f){ f=String(f||''); return f.length>=10?f.slice(8,10)+'/'+f.slice(5,7):f; }
var B27FOTO={};
/* 4.37 [stated] 30/12/2026 «y sin fotos del local no sirven tampoco»: la baja lleva una foto del frente (va por el mismo camino que las fotos, tipo «fr») */
async function b27Foto(inp,k){ var f=inp&&inp.files&&inp.files[0], pre=(f&&typeof pfLeerBuf==='function')?pfLeerBuf(f):null; if(inp) inp.value=''; if(!f) return;
  if(typeof enVistaPrevia==='function' && enVistaPrevia()){ alert(AVISO_PREVIA); return; }
  if(typeof vfOn!=='function' || !vfOn()){ alert('Este teléfono no tiene las fotos prendidas. Avisá a la oficina.'); return; }
  try{ var dat=await preFotAchicar(f,pre), d=hoyIso(), id='vf-'+String(G.vf.vnum)+'-'+String(quien)+'-'+d+'-'+String(k)+'-fr-'+Math.random().toString(36).slice(2,8);
    await vfPut(id,dat); var L=vfLog(); L.push({id:id, c:String(k), t:'fr', f:d, h:vfHora(), mia:1, sub:0, ok:0, b27:1}); vfLogPoner(L); B27FOTO[String(k)]=id; pintar(); setTimeout(function(){ try{ vfVaciar(0); }catch(e){} }, 300);
  }catch(e){ if(e&&e.e&&typeof pfMalCartel==='function'){ try{ vfMalAnotar(k,'fr',e,'cam','b27'); }catch(x){} pfMalCartel(e,1,"b27Foto(this,'"+pfK(k)+"')"); setTimeout(function(){ try{ vfVaciar(0); }catch(x){} }, 300); return; }
    alert('No pude guardar la foto: '+((e&&e.message)||e)+'. Probá de nuevo.'); } }
function b27Guardar(k){ var mo=(document.getElementById('b27mo')||{}).value||'', tx=String((document.getElementById('b27tx')||{}).value||'').trim();
  if(!mo){ alert('Elegí el motivo.'); return; } if(mo==='Otro' && !tx){ alert('Con «Otro» el comentario es obligatorio.'); return; }
  if((mo==='Compra a otro distribuidor'||mo==='Lo pasamos a otro vendedor') && !tx){ alert(mo==='Compra a otro distribuidor'?'Poné a qué distribuidor le compra.':'Poné a qué vendedor.'); return; }
  if(typeof enVistaPrevia==='function' && enVistaPrevia()){ alert(AVISO_PREVIA); return; }
  var fid=B27FOTO[String(k)]||((b27Log()[k]||{}).fid)||''; if(!fid && typeof vfOn==='function' && vfOn()){ alert('Falta la foto del frente del local: sin la foto la baja no vale. Tocá «📷 Foto del local».'); return; }
  var d=new Date(), L=b27Log(); L[k]={mo:mo, tx:tx, f:hoyIso(), h:String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0'), ok:0, fid:fid}; delete B27FOTO[String(k)]; b27LogPoner(L); B27ED=''; pintar();
  try{ navigator.geolocation.getCurrentPosition(function(p){ var L2=b27Log(); if(L2[k]){ L2[k].la=Math.round(p.coords.latitude*1e5)/1e5; L2[k].lo=Math.round(p.coords.longitude*1e5)/1e5; b27LogPoner(L2); } b27Mandar(0); }, function(){ b27Mandar(0); }, {enableHighAccuracy:true, timeout:12000, maximumAge:60000}); }catch(e){ b27Mandar(0); }
}
async function b27Mandar(aMano){ if(B27SUB || !quien || !G.b27c) return; var L=b27Log(), ks=Object.keys(L).filter(function(k){ return !L[k].ok; }); if(!ks.length) return;
  try{ if(window.top!==window.self) return; }catch(e){ return; }
  B27SUB=1;
  try{ if(typeof firebase==='undefined') await preSDK(); try{ firebase.app(); }catch(e){ firebase.initializeApp(G.b27c.fb); } if(!firebase.auth().currentUser) await firebase.auth().signInAnonymously();
    var it=Object.keys(L).map(function(k){ var x=L[k]; return {c:k, mo:x.mo, tx:x.tx, f:x.f, h:x.h, la:x.la||null, lo:x.lo||null, fid:x.fid||''}; });
    var by=new TextEncoder().encode(JSON.stringify({q:String(quien), i:it})), b=''; for(var i=0;i<by.length;i++) b+=String.fromCharCode(by[i]);
    await firebase.firestore().collection(G.b27c.col).doc(String(G.b27c.vnum)+'-'+String(quien)).set({v:String(G.b27c.vnum), b:btoa(b), nf:0, estado:'nuevo', ts:firebase.firestore.FieldValue.serverTimestamp(), fecha_carga:new Date().toISOString()});
    var L3=b27Log(); ks.forEach(function(k){ if(L3[k]) L3[k].ok=1; }); b27LogPoner(L3);
  }catch(e){ if(aMano) alert('No se pudo mandar: queda guardado y sale solo cuando haya señal.'); }
  B27SUB=0; try{ if(B27PANT) pintar(); }catch(e){} }
try{ window.addEventListener('online', function(){ setTimeout(function(){ try{ b27Mandar(0); }catch(e){} }, 2500); }); }catch(e){}
try{ setTimeout(function(){ try{ if(quien) b27Mandar(0); }catch(e){} }, 9000); }catch(e){}
(function(){ try{ var s=document.createElement('style'); s.textContent='.b27c{display:inline-block;margin-left:4px;padding:1px 7px;border-radius:999px;background:#fff1e0;color:#9a4b00;font-size:11.5px;font-weight:800}'; document.head.appendChild(s); }catch(e){} })();

/* ===== 4.35: 🛠 correcciones de fotos (Jorge marca; al que sacó la foto le llega; la oficina guarda el registro) ===== */
var CRPANT=0, CRSUB=0;
function crYo(){ try{ if(typeof elRepo==='function' && quien){ var r=elRepo(quien); if(r) return r; } }catch(e){} try{ if(typeof elVend==='function' && quien){ var v=elVend(quien); if(v) return v; } }catch(e){} return null; }
function crLog(){ try{ return JSON.parse(localStorage.getItem('cr_log_'+quien)||'{}'); }catch(e){ return {}; } }
function crLogPoner(o){ try{ localStorage.setItem('cr_log_'+quien, JSON.stringify(o)); }catch(e){} }
function crHoy(){ var d=new Date(); return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); }
function crFc(f){ f=String(f||''); return f.length>=10?f.slice(8,10)+'/'+f.slice(5,7):f; }
function crEsc(t){ return String(t==null?'':t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
/* las que le tocan a este teléfono (las que le marcaron a él) */
function crMias(){ var y=crYo(); return (y && y.cr) || []; }
function crAbiertas(){ var L=crLog(); return crMias().filter(function(c){ return c[7]==='ab' && !(L.ok&&L.ok[c[0]]); }); }
function crChip(){ var M=crMias(); if(!M.length) return ''; var n=crAbiertas().length;
  return '<button class="chipB'+(n?' r':'')+'" onclick="CRPANT=1;pintar();window.scrollTo(0,0)">🛠 Correcciones'+(n?' <b>'+n+'</b>':'')+'</button>'; }
function crHoja(){ var M=crMias(), L=crLog(), h='<button class="preVolver" onclick="CRPANT=0;pintar()">← Volver a la ruta</button><div style="padding:10px 12px;max-width:760px;margin:0 auto">';
  h+='<div style="background:#fff;border:1px solid #d5dce4;border-radius:14px;padding:12px 14px;margin-bottom:10px"><h2 style="margin:0 0 4px;font-size:20px">🛠 Correcciones de tus fotos</h2><div style="color:#5d6b7c;font-size:15px">Las marca el jefe de los repositores mirando las fotos. Solucionalo y tocá <b>«✔ Ya lo solucioné»</b>: le llega a él y a la oficina.</div></div>';
  var P=crPend(); if(P) h+='<div style="background:#fff7e3;border:1px solid #ecd796;border-radius:10px;padding:8px 10px;margin-bottom:10px">⏳ '+P+' sin mandar: sale solo cuando hay señal. <button onclick="crVaciar(1)">Mandar ahora</button></div>';
  if(!M.length) h+='<div style="color:#5d6b7c">No tenés correcciones.</div>';
  M.forEach(function(c){ var hecho=(L.ok&&L.ok[c[0]]) || c[7]==='ok';
    h+='<div style="background:#fff;border:2px solid '+(hecho?'#9fd3b4':'#e4b4ad')+';border-radius:14px;padding:10px 12px;margin-bottom:10px">'
     +'<div style="font-size:17px"><b>'+crEsc(c[3]||('Cliente '+c[2]))+'</b> <span style="color:#5d6b7c;font-size:14px">'+crEsc(c[9]||'')+' · foto del '+crFc(c[1])+'</span></div>'
     +(c[8]?'<a href="'+crEsc(c[8])+'" target="_blank" style="display:block;margin:8px 0"><img src="'+crEsc(c[8])+'" loading="lazy" style="max-width:100%;max-height:240px;border-radius:8px;background:#eef1f4" onerror="this.outerHTML=\'<span style=color:#5d6b7c>(tocá para ver la foto)</span>\'"></a>':'')
     +'<div style="font-size:16px;margin:6px 0">🛠 <b>'+crEsc(c[4])+'</b></div><div style="color:#5d6b7c;font-size:13px">Marcada por '+crEsc(c[5])+' el '+crFc(c[6])+'</div>'
     +(hecho?'<div style="color:#1d6b3f;font-weight:700;margin-top:6px">✔ Solucionada'+((L.ok&&L.ok[c[0]]&&L.ok[c[0]].nota)?': '+crEsc(L.ok[c[0]].nota):(c[10]?': '+crEsc(c[10]):''))+'</div>'
       :'<button style="margin-top:8px;width:100%;padding:12px;border-radius:12px;border:0;background:#1d6b3f;color:#fff;font-size:16px;font-weight:700" onclick="crSolucionar(\''+crEsc(c[0])+'\')">✔ Ya lo solucioné</button>')+'</div>'; });
  return h+'</div>'; }
function crSolucionar(id){ var n=prompt('¿Qué hiciste? (si querés, una nota corta)', ''); if(n===null) return;
  var L=crLog(); L.ok=L.ok||{}; L.ok[id]={f:crHoy(), nota:String(n||'').slice(0,300)}; crLogPoner(L); pintar(); setTimeout(function(){ crVaciar(0); }, 300); }
/* ---- Jorge marca ---- */
function crMarcar(o){ var t=prompt('¿Qué hay que corregir en esta foto?\n('+(o.an||'')+' · '+(o.cn||'')+')', ''); if(t===null || !String(t).trim()) return;
  var L=crLog(); L.n=L.n||{}; var id='cr-'+String(quien).replace(/[^A-Za-z0-9]/g,'')+'-'+Date.now().toString(36)+Math.random().toString(36).slice(2,5);
  o.id=id; o.txt=String(t).trim().slice(0,400); o.fc=crHoy(); o.porn=(crYo()&&crYo().nom)||String(quien); L.n[id]=o; crLogPoner(L);
  try{ alert('Anotada. Le llega a '+(o.an||'quien sacó la foto')+' y a la oficina.'); }catch(e){} pintar(); setTimeout(function(){ crVaciar(0); }, 300); }
function crPend(){ var L=crLog(), E=L.env||{}, n=0; Object.keys(L.n||{}).forEach(function(k){ if(!E[k]) n++; }); Object.keys(L.ok||{}).forEach(function(k){ if(!E['ok|'+k]) n++; }); Object.keys(L.ap||{}).forEach(function(k){ if(!E['ap|'+k]) n++; }); return n; }
function crConf(){ return (typeof G!=='undefined' && G.crc) || null; }
async function crVaciar(aMano){ if(CRSUB || !quien) return; var C=crConf(); if(!C) return; var L=crLog(), E=L.env||{};
  var nn=Object.keys(L.n||{}).filter(function(k){ return !E[k]; }).map(function(k){ return L.n[k]; }), ok=Object.keys(L.ok||{}).filter(function(k){ return !E['ok|'+k]; }).map(function(k){ return {id:k, f:L.ok[k].f, nota:L.ok[k].nota}; });
  var ap=Object.keys(L.ap||{}).filter(function(k){ return !E['ap|'+k]; }).map(function(k){ return L.ap[k]; });   /* 4.37: combos que aprueba Jorge */
  if(!nn.length && !ok.length && !ap.length){ if(aMano) alert('No hay nada sin mandar.'); return; }
  try{ if(window.top!==window.self) return; }catch(e){ return; }
  CRSUB=1;
  try{
    if(typeof punSDK==='function') await punSDK();
    try{ firebase.app(); }catch(e){ firebase.initializeApp(C.fb); }
    if(!firebase.auth().currentUser) await firebase.auth().signInAnonymously();
    var js=JSON.stringify({q:String(quien), n:nn, ok:ok, ap:ap}), by=new TextEncoder().encode(js), b=''; for(var i=0;i<by.length;i++) b+=String.fromCharCode(by[i]);
    await firebase.firestore().collection(C.col).doc(C.vnum+'-'+String(quien).replace(/[^A-Za-z0-9]/g,'')+'-'+Date.now().toString(36)).set({v:String(C.vnum), b:btoa(b), nf:0, estado:'nuevo', ts:firebase.firestore.FieldValue.serverTimestamp(), fecha_carga:new Date().toISOString()});
    var L2=crLog(); L2.env=L2.env||{}; nn.forEach(function(x){ L2.env[x.id]=1; }); ok.forEach(function(x){ L2.env['ok|'+x.id]=1; }); ap.forEach(function(x){ L2.env['ap|'+x.ref]=1; }); crLogPoner(L2);
    if(aMano) alert('Listo, llegó a la oficina.');
  }catch(e){ if(aMano) alert('Todavía no salió: queda guardado y sale solo cuando haya señal.'); }
  CRSUB=0; try{ if(CRPANT) pintar(); }catch(e){} }
try{ window.addEventListener('online', function(){ setTimeout(function(){ try{ crVaciar(0); }catch(e){} }, 3000); }); }catch(e){}
try{ setTimeout(function(){ try{ if(crPend()) crVaciar(0); }catch(e){} }, 9000); }catch(e){}
try{ setInterval(function(){ try{ if(crPend()) crVaciar(0); }catch(e){} }, 180000); }catch(e){}

/* ===== 4.36: 📷 nota «Fotos desde enero» (se abre sola una vez; después queda en el botón de arriba) ===== */
var NFPANT=0, NFYA=0;
function nfYo(){ try{ if(typeof elRepo==='function' && quien){ var r=elRepo(quien); if(r) return r; } }catch(e){} try{ if(typeof elVend==='function' && quien){ var v=elVend(quien); if(v) return v; } }catch(e){} return null; }
function nfNota(){ var y=nfYo(); return (y && y.nf) || null; }
function nfHoyS(){ var d=new Date(); return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2); }
function nfChip(){ var N=nfNota(); if(!N || nfHoyS()<String(N.d||'')) return ''; return '<button class="chipB" onclick="NFPANT=1;pintar();window.scrollTo(0,0)">'+N.t+'</button>'; }
function nfPintar(){ var N=nfNota(); if(!N) return false;
  try{ if(!NFPANT && NFYA!==String(quien)){ NFYA=String(quien); if(nfHoyS()>=String(N.d||'') && localStorage.getItem('nf27_vista_'+quien)!==String(N.v||'1')){ localStorage.setItem('nf27_vista_'+quien, String(N.v||'1')); NFPANT=1; } } }catch(e){}
  if(!NFPANT) return false;
  document.body.className=''; document.body.innerHTML='<button class="preVolver" onclick="NFPANT=0;pintar()">← Volver a la ruta</button><iframe id="nfFr" style="width:100%;border:0;min-height:85vh;display:block"></iframe><button class="preVolver" onclick="NFPANT=0;pintar()">← Volver a la ruta</button>';
  var f=document.getElementById('nfFr'); f.onload=function(){ try{ f.style.height=(f.contentDocument.documentElement.scrollHeight+20)+'px'; }catch(e){} }; f.srcdoc=N.h; window.scrollTo(0,0); return true; }

var ABMAND=0, ABYA=0;
function abDiaReal(){ var d=new Date(); return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); }
function abEstado(){ try{ return JSON.parse(lsGet('ab_est')||'{}'); }catch(e){ return {}; } }
function abGuardar(E){ try{ lsSet('ab_est', JSON.stringify(E)); }catch(e){} }
function abAnotar(q){
  if(!G.ab || !q) return;
  var E=abEstado(), h=abDiaReal();
  if(String(E.q||'') !== String(q)){ E={q:String(q), d:[]}; }
  if(!E.d) E.d=[];
  if(E.d.indexOf(h)<0) E.d.push(h);
  if(E.d.length>60) E.d=E.d.slice(-60);
  E.u=(new Date()).toISOString(); E.ver=String(G.ab.ver||''); E.p=1;
  E.gen=String(G.gen||'').slice(0,10);
  try{ E.md = window.__G ? (lsGet('rutas_modo')||'nav') : 'arch'; }catch(e){ E.md=''; }
  abGuardar(E);
}
async function abMandar(){
  var E=abEstado();
  if(ABMAND || !E.p || !E.q || !G.ab) return;
  ABMAND=1;
  try{
    if(typeof firebase==='undefined') await preSDK();
    try{ firebase.app(); }catch(e){ firebase.initializeApp(G.ab.fb); }
    if(!firebase.auth().currentUser) await firebase.auth().signInAnonymously();
    var o={q:String(E.q), nom:String(G.ab.nom||''), u:String(E.u||''), d:(E.d||[]), ver:String(E.ver||''),
           gen:String(E.gen||''), md:String(E.md||''), err:String(lsGet('rutas_err')||'')};
    var by=new TextEncoder().encode(JSON.stringify(o)), b='';
    for(var i=0;i<by.length;i++) b+=String.fromCharCode(by[i]);
    var cuerpo={v:String(G.ab.vnum), b:btoa(b), nf:0, estado:'nuevo',
      ts:firebase.firestore.FieldValue.serverTimestamp(), fecha_carga:new Date().toISOString()};
    await firebase.firestore().collection(G.ab.col).doc(String(G.ab.vnum)+'-'+String(E.q)).set(cuerpo);
    E.p=0; abGuardar(E);
  }catch(e){}
  ABMAND=0;
}
function abArrancar(q){
  if(ABYA || !G.ab || !q) return;
  try{ if(window.top !== window.self) return; }catch(e){ return; }
  ABYA=1;
  try{ abAnotar(q); }catch(e){}
  setTimeout(function(){ try{ abMandar(); }catch(e){} }, 4000);
  try{ window.addEventListener('online', function(){ setTimeout(function(){ try{ abMandar(); }catch(e){} }, 1500); }); }catch(e){}
}
/* el cuadrante de Branca, al lado del nombre. [stated] 16/10/2026:
   «si eso le tiene que salir a los vendedores tb, agregado a lo que
   tengan». No saca nada de lo que ya estaba. A los de Corrientes no
   les llega, porque no venden Branca. */
var BSNOM={C:'Conquistar',E:'Eficientizar',D:'Defender',M:'Mantener'};
var BSCOL={C:'#12467f',E:'#8a6d1a',D:'#1a7f4b',M:'#5c6b7a'};
function sbchip(c){ var s=c.sb; if(!s) return ''; var n=s.b.length+s.o; return ' <span class="sbch">'+n+' bocas</span>'; }
function sbhtml(c){
  var s=c.sb; if(!s) return '';
  var tot=s.b.length+s.o, h='<div class="sbx"><div class="sbt">Bocas de entrega <span>'+tot+' en total'+(s.o?' · '+s.b.length+' tuyas':'')+'</span></div>';
  if(!s.b.length) h+='<div class="sbn">Ninguna está a tu nombre: las atienden otros vendedores.</div>';
  s.b.forEach(function(x){ var d=dias(x[1]);
    h+='<div class="sbi"><div class="sbd">'+esc(x[0])+(x[4]?' <span class="nvo">nueva</span>':'')+'</div>'
     +'<div class="sbm">Última compra '+fcorta(x[1])+(d!==null?' (hace '+d+' d)':'')+' · este mes <b>'+fmt(x[2])+'</b>'+(x[3]?' · mes pasado '+fmt(x[3]):'')+'</div></div>'; });
  if(s.o&&s.b.length) h+='<div class="sbn">Y '+s.o+(s.o===1?' boca más la atiende':' bocas más las atienden')+' otros vendedores.</div>';
  return h+'</div>';
}
function bschip(c){
  var b=c.bs; if(!b||!b[0]) return '';
  var n=BSNOM[b[0]]||'', col=BSCOL[b[0]]||'#5c6b7a';
  if(!n) return '';
  return ' <span class="bschip" style="background:'+col+'">'+esc(n)+(b[1]?' · '+esc(b[1]):'')+'</span>';
}
/* LOS QUE NO PODES PERDER. [stated] 16/10/2026, despues de ver las
   pantallas dibujadas: «armamos la 3 y la 4». La ventana de Branca sirve
   para SUMAR productos y solo nombra al que le falta algo; el Defender que
   ya tiene todo el portafolio y dejo de comprar no aparece en ninguna
   parte. Estos dos bloques son para NO PERDER, que es otra cosa. */
function defFec(iso){ if(!iso) return ''; var p=String(iso).split('-'); return (+p[2])+'/'+(+p[1]); }
function defDiaNom(d){
  var L = (d && d.join) ? d.slice() : (d ? [d] : []);
  L = L.map(function(x){ return DNOM[x]||x; });
  return L.length>1 ? (L.slice(0,-1).join(', ')+' y '+L[L.length-1]) : (L[0]||'');
}
function defMotivo(c){
  var b=c.bd||[], dd=b[0], ci=b[1], at=b[2], u=b[3];
  if(!u) return ['Nunca llevó una botella de Branca.', 0];
  if(at) return ['Sin Branca desde el '+defFec(u)+' — '+dd+' días. Suele comprar cada '+ci+'.', 1];
  if(ci) return ['Llevó Branca el '+defFec(u)+'. Compra cada '+ci+' días: va bien.', 0];
  return ['Llevó Branca el '+defFec(u)+'.', 0];
}
function defHoy(D, v){
  if(!D||!D.c||!D.c.length) return '';
  var l=D.c.filter(function(c){ return c.bs && c.bs[0]==='D'; });
  if(!l.length) return '';
  l=l.slice().sort(function(a,b){ var aa=(a.bd&&a.bd[2])?1:0, bb=(b.bd&&b.bd[2])?1:0;
    if(aa!==bb) return bb-aa; return (b.p||0)-(a.p||0); });
  var mes=String((G&&G.gen)||'').slice(0,7);
  var mal=0, sinMes=0;
  l.forEach(function(c){ var b=c.bd||[];
    if(b[2] || !b[3]) mal++;
    if(!b[3] || String(b[3]).slice(0,7)!==mes) sinMes++; });
  var sub = mal ? (mal===1?'1 está flojo con Branca':mal+' están flojos con Branca')
          : sinMes ? (sinMes===1?'1 todavía no compró Branca este mes':sinMes+' todavía no compraron Branca este mes')
          : 'todos compraron Branca este mes';
  var h='<details class="defNP"'+(mal?' open':'')+'><summary><span><b>Los que no podés perder: '+l.length+'</b>'
   +'<span class="defSub">'+sub+'</span></span></summary><div class="defL">';
  l.forEach(function(c){
   var m=defMotivo(c), bb=c.bd||[], chip = m[1] ? ('<span class="defX">'+(bb[0]>=0?bb[0]+' d sin Branca':'atrasado')+'</span>')
     : (!bb[3] ? '<span class="defX">nunca llevó</span>'
        : (String(bb[3]).slice(0,7)===mes ? '<span class="defD">compró este mes</span>' : '<span class="defD">dentro de su ritmo</span>'));
   h+='<div class="defI'+(m[1]?'':' ok')+'" onclick="irCli('+c.n+')">'
    + '<div class="defN">'+esc(c.c)+' '+chip+'</div>'
    + '<div class="defR">'+esc((c.pf&&c.pf.t)||'')+(c.bs[1]?' · Defender '+esc(c.bs[1]):' · Defender')+'</div>'
    + '<div class="defF">'+esc(m[0])+'</div>'
    + '<div class="defM">Compra '+fmt(c.p)+'/mes</div></div>';
  });
  return h+'</div></details>';
}
function defBarra(v){
  var R=v.df; if(!R||!R.t) return '';
  var h='<details class="defBar"><summary><span class="defC">'+R.t+'</span>'
   +'<span>Tus <b>'+R.t+' Defender</b> de Branca · <b>'+R.c+'</b> compr'+(R.c===1?'ó':'aron')+' este mes</span></summary>';
  if(R.f && R.f.length){
   h+='<div class="defBL">';
   R.f.forEach(function(z){
    h+='<div><b>'+esc(z.c)+'</b> — '+(z.u ? ('sin Branca desde el <i>'+defFec(z.u)+'</i>'+(z.dd>=0?' · '+z.dd+' días':''))
      : '<i>nunca</i> llevó Branca')+(defDiaNom(z.d)?' · '+defDiaNom(z.d):'')+'</div>';
   });
   if(R.mas) h+='<div>y '+R.mas+' más</div>';
   h+='</div>';
  } else { h+='<div class="defBL"><div>Los '+R.t+' llevaron Branca este mes. Bien ahí.</div></div>'; }
  h+='<div class="defNota">El mes va hasta el día de los datos. Cuando uno compra, sale solo de la lista.</div>';
  return h+'</details>';
}
function pfchip(c){
  var p=c.pf; if(!p||p.nu) return '';
  var n=p.s.length, tot=p.s.length+p.f.length; if(!tot) return '';
  var pc=Math.round(100*n/tot), col= pc>=80?'#198754':(pc>=50?'#b8860b':'#c0392b');
  var t = p.f.length ? ('Le faltan '+p.f.length+' de '+tot+' de Branca') : 'Tiene todo el portafolio';
  return ' <span class="pfchip" style="border-color:'+col+';color:'+col+'" title="'+esc(t)+'">' + '<b class="pfini">'+esc(p.l||'')+'</b>'
       + '<span class="pfpt" style="background:'+col+'"></span>' + n + '/' + tot + '</span>';
}
/* LOS QUE TODAVIA NO COMPRAN BRANCA. Van abajo de todo, como sugeridos
   para abrir: tienen rubro cargado y nunca llevaron una botella de la
   familia. El dia que compren algo suben solos a la ventana de arriba. */
function pfsug(D){
  if(!D||!D.c||!D.c.length) return '';
  var T=(G&&G.pf)||null; if(!T||!T.sk||!T.sk.length) return '';
  var l=D.c.filter(function(c){ return c.pf && c.pf.nu; });
  if(!l.length) return '';
  l=l.slice().sort(function(a,b){ return (b.p||0)-(a.p||0); });
  var pfix=0;
  var h='<details class="sec pfsug"><summary><span class="fl">&#9656;</span><span class="tit">Todavía no le vendés Branca — para abrir</span><span class="cnt">'+l.length+'</span></summary><div class="pfdl">';
  l.forEach(function(c){
   h+='<div class="pfdi" onclick="irCli('+c.n+')">'
     + '<div class="pfdn">'+esc(c.c)+bschip(c)+'</div>'
     + '<div class="pfdr">' + esc(c.pf.t) + '</div>'
     + '<div class="pfdf">Empezá por: '+c.pf.f.slice(0,3).map(function(i){return esc(T.sk[i]||'');}).join(' · ')+'</div>'
     + '<div class="pfdm">Compra '+fmt(c.p)+'/mes de otras cosas</div></div>';
  });
  return h+'</div></details>';
}
function cohtml(c){var z=c.co||{c:[],s:[]},a=z.c||[],s=z.s||[];if(!a.length&&!s.length)return '';var h='<div class="brbox"><div class="brtit"><span style="color:'+(a.length?'#198754':'#c0392b')+';margin-right:6px">●</span>COMBOS PARA OFRECER</div>';if(a.length)h+='<details class="brdet"><summary>Combos que ya compra <b>'+a.length+'</b></summary><div>'+a.map(function(n){return '<span class="brsi">'+esc(n)+'</span>';}).join('')+'</div></details>';if(s.length)h+='<details class="brdet" open><summary>Oportunidades <b>'+s.length+'</b></summary><div>'+s.map(function(x){return '<div><span class="brno">'+esc(x[0])+'</span><span class="brmeta">'+esc(x[1])+'</span></div>';}).join('')+'</div></details>';return h+'</div>';}
function uvhtml(c){var z=c.uv||{f:'',a:[]},a=z.a||[];if(!a.length)return '';return '<div class="brbox"><div class="brtit">ÚLTIMA VISITA / COMPRA · '+fcorta(z.f)+'</div><details class="brdet" open><summary>Artículos que llevó <b>'+a.length+'</b></summary><div>'+a.map(function(x){return '<div><span class="brsi">'+esc(x[0])+'</span><span class="brmeta">'+Number(x[1]||0).toLocaleString('es-AR')+' un. · '+fmt(x[2]||0)+'</span></div>';}).join('')+'</div></details></div>';}
function phtml(c,n){if(c.pr&&!Object.prototype.hasOwnProperty.call(c.pr,n))return '';var cat=(CP&&CP[n])||[],a=(c.pr&&c.pr[n])||[],t={},h='';a.forEach(function(x){t[String(x[0])]=1;});if(!cat.length)return '';function nom(k){for(var i=0;i<cat.length;i++)if(String(cat[i].c)===String(k))return cat[i].n;return k;}var f=cat.filter(function(x){return !t[String(x.c)];});h='<div class="brbox"><div class="brtit"><span style="color:'+(a.length?'#198754':'#c0392b')+';margin-right:6px">●</span>'+esc(n)+': <strong>'+a.length+' de '+cat.length+'</strong> artículos</div>';if(a.length)h+='<details class="brdet"><summary>Artículos que compra <b>'+a.length+'</b></summary><div>'+a.map(function(x){return '<span class="brsi">'+esc(nom(x[0]))+'</span>';}).join('')+'</div></details>';if(f.length)h+='<details class="brdet"><summary>Artículos que faltan vender <b>'+f.length+'</b></summary><div>'+f.map(function(x){return '<span class="brno">'+esc(x.n)+'</span>';}).join('')+'</div></details>';return h+'</div>';}
function fhtml(c){var a=c.ot||[],m={},bf={};a.forEach(function(x){m[x[0]]=x;});(c.fa||[]).forEach(function(x){bf[x[0]]=1;});var fuera=['PORTAFOLIO BRANCA','CELUSAL','5 HISPANOS','SIN STOCK'].concat(Object.keys(CP||{}),PX||[]).map(function(x){return String(x).toUpperCase();}),bajo=(PB||[]).map(function(x){return String(x).toUpperCase();});var fs=(CF||[]).map(function(x){return x.n;}).filter(function(n){return fuera.indexOf(String(n).toUpperCase())<0 && okRg(c,n);});fs=fs.filter(function(n){return bajo.indexOf(String(n).toUpperCase())<0;}).concat(fs.filter(function(n){return bajo.indexOf(String(n).toUpperCase())>-1;}));var h='<div class="brbox"><div class="brtit">RESTO DE LAS FAMILIAS</div>';fs.forEach(function(n){var x=m[n]||[n,[],[]],b=x[1]||[],s=x[2]||[],v=!!bf[n];h+='<details class="brdet"><summary><span style="color:'+(v?'#198754':'#c0392b')+';margin-right:6px">●</span>'+esc(n)+'</summary><div>';if(b.length)h+='<div class="brmeta">Artículos que compra</div>'+b.map(function(q){return '<span class="brsi">'+esc(q)+'</span>';}).join('');if(s.length)h+='<div class="brmeta">Sugerencias para vender</div>'+s.map(function(q){return '<span class="brno">'+esc(q)+'</span>';}).join('');if(!b.length&&!s.length)h+='<div class="brmeta">Todavía no compra esta familia.</div>';h+='</div></details>';});return h+'</div>';}
function dias(iso){ if(!iso) return null; var d=(Date.now()-new Date(iso+'T12:00:00').getTime())/86400000; return Math.floor(d); }
function esGenerico(nom){ var t=String(nom||'').toUpperCase().replace(/^\s+/,''); return /^(PARTICULAR|CONSUMIDOR|MOSTRADOR|VARIOS|CONTADO|SIN NOMBRE|CLIENTE OCASIONAL)\b/.test(t); }
function hoyIso(){ var d=new Date(); return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); }
function diaHoy(){ var g=new Date().getDay(); return g>=1 && g<=6 ? DIAS[g-1] : 'lunes'; }
function lsGet(k){ try{ return localStorage.getItem(k); }catch(e){ return null; } }
function lsSet(k,v){ try{ localStorage.setItem(k,v); }catch(e){} }
var quien = (G.pre || lsGet('rg_quien_'+(G.titulo||'x')) || '');
var BL = G.bl || {obj:1,met:1,cmp:1,rk:1,pk:1,avi:1,top:1,bra:1};
var GM = G.arm || [];
var GC = G.arc ? 1 : 0;
var diaAct = diaHoy();
function marcas(vid){ try{ return JSON.parse(lsGet('rg_v_'+vid+'_'+hoyIso())) || {}; }catch(e){ return {}; } }
function guardaMarcas(vid, m){ lsSet('rg_v_'+vid+'_'+hoyIso(), JSON.stringify(m)); }
function agenda(vid){ try{ return JSON.parse(lsGet('rg_agenda_'+vid)) || {}; }catch(e){ return {}; } }
function guardaAgenda(vid,a){ lsSet('rg_agenda_'+vid,JSON.stringify(a)); }
function agendaFecha(n,f){ var a=agenda(quien); if(!a[n])a[n]={}; a[n].f=f; guardaAgenda(quien,a); pintar(); }
function agendaRefecha(n,f){ var a=agenda(quien); if(!a[n])a[n]={}; a[n].r=f; if(f)a[n].e='reagendado'; guardaAgenda(quien,a); pintar(); }
function agendaEstado(n,e){ var a=agenda(quien); if(!a[n])a[n]={}; a[n].e=e; guardaAgenda(quien,a); pintar(); }
function elVend(vid){ for(var i=0;i<G.vs.length;i++) if(String(G.vs[i].id)===String(vid)) return G.vs[i]; return null; }
function qshort(n){n=Number(n)||0;if(Math.abs(n)>=999500)return '$ '+(n/1000000).toLocaleString('es-AR',{maximumFractionDigits:1})+' M';if(Math.abs(n)>=1000)return '$ '+Math.round(n/1000).toLocaleString('es-AR')+' mil';return '$ '+Math.round(n).toLocaleString('es-AR');}
function qlit(n){return (Math.round((Number(n)||0)*10)/10).toLocaleString('es-AR',{maximumFractionDigits:1})+' L';}
function qest(real,meta,frac){var p=meta?real/meta:0;if(p>=frac*.90)return ['mok','moktxt'];if(p>=frac*.70)return ['mwarn','mwarntxt'];return ['mbad','mbadtxt'];}
function qbar(real,meta,frac){var p=meta?Math.round(real/meta*100):0,e=qest(real,meta,frac),h=Math.min(99,Math.round(frac*100));return '<div class="mbar"><i class="'+e[0]+'" style="width:'+Math.min(100,Math.max(0,p))+'%"></i><em style="left:'+h+'%"></em></div>';}
function qvol(n,k){n=Number(n)||0;return k==='CELUSAL'?(Math.round(n*10)/10).toLocaleString('es-AR',{maximumFractionDigits:1})+' t':Math.round(n).toLocaleString('es-AR')+' cj';}
function msgSem(id){ var t=String(id||''), s=0; for(var i=0;i<t.length;i++) s+=t.charCodeAt(i)*(i+3); return s; }
function msgHab(){
  var d = new Date();
  if(d.getDay() === 0) d = new Date(d.getTime() - 86400000);
  var t = Math.round((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate()) - Date.UTC(2026,0,1))/86400000);
  if(t < 0) t = 0;
  var dom = t >= 3 ? Math.floor((t-3)/7)+1 : 0;
  return t - dom;
}
function msgIdx(n, sem){ if(!n) return 0; var k = (msgHab() + sem) % n; return k < 0 ? k + n : k; }
function msgHoy(v){
  if(!BL.msg || !v || !v.msg || !v.msg.length) return '';
  var t = v.msg[msgIdx(v.msg.length, msgSem(v.id))];
  if(!t) return '';
  return '<div class="mmsg"><span class="mmsgi">☀</span><div class="mmsgt">' + esc(t) + '</div></div>';
}
function rkhtml(v){if(!v.rf||!v.rf.length)return '';var h='<div class="rkf"><h3>Cómo vas contra tus compañeros</h3>'; v.rf.forEach(function(r){h+='<div class="rkl"><div class="rkn">'+esc(r.nom)+'</div>';  if(!r.cli){h+='<div class="rkp">Todavía no vendiste esta línea este mes. Ya la están vendiendo '+r.n+' de tus compañeros.</div>';}  else{h+='<div class="rkp">Cobertura: le vendiste a <b>'+r.cli+'</b> de tus '+r.cart+' clientes ('+r.cob+'%) · vas <b class="'+(r.pc<=3?'rkg':'')+'">'+r.pc+'° de '+r.n+'</b>';  h+=(r.pv?' · en volumen '+r.pv+'°':'')+'</div>';}  if(r.ob){var cu=Math.round(r.cli/r.ob*100),ok=r.cli>=(r.obh||r.ob);h+='<div class="rkp">Objetivo del mes: <b>'+r.ob+'</b> clientes · vas <b class="'+(ok?'rkg':'')+'">'+cu+'%</b>'+(r.cli>=r.ob?' · cumplido':' · te faltan <b>'+(r.ob-r.cli)+'</b>'+(r.obh&&r.obh<r.ob?' (a hoy deberías ir en '+r.obh+')':''))+'</div>';}  if(r.riv&&r.fa)h+='<div class="rks">'+(r.fa>1?'Te faltan <b>'+r.fa+'</b> clientes':'Te falta <b>1</b> cliente')+' para pasar a '+esc(String(r.riv).replace(/\.$/,''))+(r.sug&&r.sug.length?'. Empezá por: '+r.sug.map(esc).join(', '):'')+'</div>';  else if(r.sug&&r.sug.length&&r.pc>1)h+='<div class="rks">Todavía no le compraron: '+r.sug.map(esc).join(', ')+'</div>';  h+='</div>'});return h+'</div>'}
function ritvhtml(v){if(!BL.rit||!v.rit)return '';var r=v.rit,up=r.pc>=0; var h='<div class="rkf"><h3>Cómo venís este mes</h3><div class="rkl">'; h+='<div class="rkp">Venías a <b>'+fmt(r.i1)+' por día</b> ('+r.c1+' clientes) y en los últimos días vas a <b>'+fmt(r.i2)+'</b> ('+r.c2+' clientes) · <b class="'+(up?'rkg':'')+'" style="color:'+(up?'#1a7f4b':'#c0392b')+'">'+(up?'+':'')+r.pc+'%</b></div>'; h+='<div class="rks">Es contra vos mismo, no contra tus compañeros. Último día cargado: '+fcorta(r.ult)+'</div>'; return h+'</div></div>'}
function caevhtml(v){if(!BL.cae||!v.cae||!v.cae.length)return ''; var h='<div class="rkf"><h3>Tus clientes que están comprando menos que el año pasado</h3>'; if(v.cmp2){var c=v.cmp2,ok=c.pc>=0;  h+='<div class="rkl"><div class="rkp">Con los <b>'+c.n+' clientes que seguís atendiendo</b> vas <b style="color:'+(ok?'#1a7f4b':'#c0392b')+'">'+(ok?'+':'')+c.pc+'%</b> contra '+c.ant+' ('+fmt(c.b)+' contra '+fmt(c.a)+')';  h+=(c.nv?' · y abriste <b>'+c.nv+'</b> clientes nuevos por '+fmt(c.np):'')+'</div></div>';} v.cae.forEach(function(x){  h+='<div class="rkl"><div class="rkn">'+esc(x[0])+'</div><div class="rkp">El año pasado '+fmt(x[1])+' · este año <b>'+fmt(x[2])+'</b> · <b style="color:#c0392b">'+x[3]+'%</b></div></div>';}); return h+'<div class="rks">Cada uno de estos es un llamado para hacer.</div></div>'}
function cfbhtml(v){if(!BL.cfb||!v.cf||!v.cf.length)return '';var h=''; v.cf.forEach(function(x){var fab=x[0],cart=x[1],si=x[2],no=x[3];  var pc=cart?Math.round(si.length/cart*100):0;  h+='<div class="rkf"><h3>'+esc(fab)+'</h3>';  h+='<div class="rkl"><div class="rkp">Te compran <b>'+si.length+'</b> de tus '+cart+' clientes ('+pc+'%) · te faltan <b>'+no.length+'</b>'+(G.per?' · '+esc(G.per):'')+'</div>';  var ob=x[4]||0, obh=x[5]||0;  if(ob){var cu=Math.round(si.length/ob*100),ok=si.length>=(obh||ob);   h+='<div class="rkp">Objetivo del mes: <b>'+ob+'</b> clientes · vas <b class="'+(ok?'rkg':'')+'">'+cu+'%</b>'+(si.length>=ob?' · cumplido':' · te faltan <b>'+(ob-si.length)+'</b>'+(obh&&obh<ob?' (a hoy deberías ir en '+obh+')':''))+'</div>';}  h+='</div>';  if(si.length){h+='<details class="cfb"><summary>Los que ya te compran <span>'+si.length+'</span></summary>';   si.forEach(function(c){h+='<div class="cfl"><b>'+esc(c[1])+'</b> <span>'+c[2]+(c[2]===1?' mes':' meses')+'</span></div>';});h+='</details>';}  if(no.length){h+='<details class="cfb"><summary>Los que todavía no te compran <span>'+no.length+'</span></summary>';   no.forEach(function(c){h+='<div class="cfl"><b>'+esc(c[1])+'</b> <span>'+fmt(c[2])+'/mes</span></div>';});h+='</details>';}  h+='</div>';});return h}
function n2(x){return (x/100).toFixed(2).replace('.',',');}
function arthtml(v){if(!BL.art||!v.ar||!v.ar.length)return ''; var h='<div class="rkf"><h3>Cuántos artículos te lleva cada cliente</h3>'; h+='<div class="rkp" style="margin-bottom:6px">El que compra un solo artículo de una línea es el que más fácil crece: ya te compra, solo hay que ofrecerle el resto.</div>'; v.ar.forEach(function(x){var nom=x[0],cat=x[1],pr=x[2],cli=x[3],uno=x[4],l=x[5];  var ult=pr.length-1,cer=GC?ult-1:ult;if(cer<0)cer=ult;  var ahora=pr[cer]||0,antes=0;for(var i=0;i<cer;i++){if(pr[i]){antes=pr[i];break;}}  var d=antes?Math.round((ahora-antes)/antes*100):0,col=d>0?'#1a7f4b':(d<0?'#c0392b':'#65726b');  h+='<div class="rkl"><div class="rkn">'+esc(nom)+'</div>';  h+='<div class="rkp">En '+(GM[cer]||'')+' tus clientes te llevaron <b>'+n2(ahora)+' artículos</b> de '+cat+' que tenés para ofrecer'   +(antes?' · en '+(GM[0]||'')+' eran '+n2(antes)+' · <b style="color:'+col+'">'+(d>0?'+':'')+d+'%</b>':'')+'</div>';  if(GC&&pr[ult])h+='<div class="rkp">En '+(GM[ult]||'')+' vas <b>'+n2(pr[ult])+'</b> (el mes todavía no terminó).</div>';  if(GM&&GM.length)h+='<div class="rks">'+GM.map(function(m,i){return m+' '+n2(pr[i]||0)+(GC&&i===ult?' (va)':'');}).join(' · ')+'</div>';  if(uno)h+='<div class="rkp"><b>'+uno+'</b> de tus '+cli+' clientes de esta línea se llevan <b>un solo artículo</b>.</div>';  if(l&&l.length){h+='<details class="cfb"><summary>A quién ofrecerle <span>'+l.length+'</span></summary>';   l.forEach(function(z){h+='<div class="cfl2"><b>'+esc(z[1])+'</b><div class="cfm">lleva '+esc(z[2])+'</div>'    +(z[3]&&z[3].length?'<div class="cfo">ofrecele: '+z[3].map(esc).join(' · ')+'</div>':'')+'</div>';});h+='</details>';}  h+='</div>';});return h+'</div>'}
function othtml(v){if(!BL.otr||!v.ot2||!v.ot2.length)return ''; var h='<div class="rkf"><h3>Otros clientes tuyos</h3>'; h+='<div class="rkp">Estos son tuyos pero no están en ningún día de la ruta, así que no te aparecen arriba. La mayoría hace rato que no compra. Si pasás cerca, acá los tenés.</div>'; h+='<details class="cfb"><summary>Verlos <span>'+v.ot2.length+'</span></summary>'; v.ot2.forEach(function(z){h+='<div class="cfl2"><b>'+esc(z[1])+'</b><div class="cfm">'+(z[2]?fmt(z[2])+'/mes':'')+(z[3]?' · última compra '+fcorta(z[3]):' · nunca compró')+'</div></div>';}); return h+'</details></div>'}
function pkhtml(v){if(!v.pk||!v.pk.length)return '';var h='<div class="rkf"><h3>Productos clave del mes</h3>'; v.pk.forEach(function(r){var pc=r.ca?Math.round(r.cl/r.ca*100):0;  h+='<div class="rkl"><div class="rkn">'+esc(r.n)+'</div><div class="rkp">Se lo vendiste a <b>'+r.cl+'</b> de tus '+r.ca+' clientes ('+pc+'%)</div>';  if(r.sug&&r.sug.length)h+='<div class="rks">Todavía no se lo compraron: '+r.sug.map(esc).join(', ')+'</div>';  h+='</div>'});return h+'</div>'}
function pctM(r,m){if(!m)return 0;var p=Math.round(r/m*100);if(r<m&&p>=100)p=99;return p}
function cmphtml(v){if(!v.cm||!v.cm.length)return '';var frac=v.o.frac||0,h='<div class="rkf camp"><h3>Campañas del mes</h3>'; v.cm.forEach(function(r){var p=pctM(r.r,r.m),e=r.m?qest(r.r,r.m,frac):['mok','moktxt'];  h+='<div class="rkl"><div class="rkn">'+esc(r.n)+(r.t==='sku'&&r.mi?' <span style="font-weight:400">(mínimo '+r.mi+' artículos)</span>':'')+'</div>';  if(r.pe){h+='<div class="rkq">Arranca el <b>'+esc(r.dn)+' '+esc(r.d1)+'</b>'+(r.d2?' y va hasta el '+esc(r.d2):'')+'. Tu meta: <b>'+r.mt+'</b>. Todavía no cuenta nada: lo que vendas desde ese día es lo que suma.</div>';   if(r.m2)h+='<div class="rkp">Y además un mínimo de <b>'+r.m2t+'</b>. Se cobra cumpliendo las <b>dos</b>.</div>';   if(r.pr)h+='<div><span class="premio">'+esc(r.pr)+'</span></div>';   if(r.bo&&r.bo.m)h+='<div class="bono"><b>BONO DEL GRUPO</b> — '+esc(r.bo.nm)+'<br>Si entre todos juntan <b>'+r.bo.m.toLocaleString('es-AR')+'</b> cajas, se agregan <b>'+qshort(r.bo.mo)+'</b> a repartir entre los que lleguen a su meta.</div>';   h+='</div>'; return;}  if(r.m){h+='<div class="rkp">Llevás <b>'+r.rt+'</b> de <b>'+r.mt+'</b>'+(r.bs?' <span style="color:#65726b">('+esc(r.bs)+')</span>':'')+' · <b class="'+e[1]+'">'+p+'%</b>'+(r.r<r.m?' · te faltan <b>'+valTxtFalta(r)+'</b>':' · cumplida')+'</div>'+qbar(r.r,r.m,frac);}  else{h+='<div class="rkp">Llevás <b>'+r.rt+'</b> (sin meta cargada)</div>';}  if(r.pr)h+='<div><span class="premio">'+esc(r.pr)+'</span></div>';  if(r.m2){var p2=pctM(r.r2,r.m2),e2=qest(r.r2,r.m2,frac),ok2=r.r2>=r.m2-0.0001;   h+='<div class="rkp">Y además un mínimo de <b>'+r.m2t+'</b>: llevás <b>'+r.r2t+'</b> · <b class="'+e2[1]+'">'+p2+'%</b>'     +(ok2?' · <b>cumplida</b>':'')+'</div>'+qbar(r.r2,r.m2,frac);   var okA=r.r>=r.m-0.0001;   h+='<div class="rks">'+(okA&&ok2?'Estás cobrando: cumplís las dos.':(okA||ok2?'Cumplís una de las dos. Se cobra con las <b>dos</b>.':'Se cobra cumpliendo las <b>dos</b>.'))+'</div>';}  if(r.dv){h+='<div class="rks">El número va <b>neto de devoluciones</b>: en el período se te devolvieron <b>'+r.dv+'</b> unidad'+(r.dv===1?'':'es')+' de la línea, y ya están descontadas.</div>';}  if(r.bo&&r.bo.m){var b=r.bo,pb=Math.round(b.t/b.m*100);   h+='<div class="bono'+(b.ll?' bonook':'')+'"><b>BONO DEL GRUPO</b> — '+esc(b.nm)+'<br>'     +'Entre todos llevan <b>'+b.t.toLocaleString('es-AR')+'</b> de <b>'+b.m.toLocaleString('es-AR')+'</b> cajas ('+pb+'%)'     +(b.ll?'. <b>Ya está</b>: se reparten '+qshort(b.mo)+' entre los '+b.n+' que llegaron'+(b.ca?', '+qshort(b.ca)+' cada uno':'')+'.'         :'. Faltan <b>'+b.fa.toLocaleString('es-AR')+'</b> cajas para destrabar '+qshort(b.mo)+'.')     +'</div>';}  if(r.nb)h+='<div class="rks">Cuenta como nuevo el cliente que '+esc(r.nb)+'.</div>';  if(r.bd&&r.bd.length){h+='<div class="rkb"><b>'+(r.bt?esc(r.bt):('Estás a 1 artículo de sumar '+r.bn+(r.bn===1?' cliente':' clientes')+':'))+'</b>';   r.bd.forEach(function(z){h+='<div class="rkbl">'+esc(z.c)+(z.f?' <span>→ '+esc(z.f)+'</span>':'')+(z.p?' <span>'+fmt(z.p)+'/mes</span>':'')+'</div>';});   if(r.bn>r.bd.length)h+='<div class="rkbl">y '+(r.bn-r.bd.length)+' más</div>'; h+='</div>';}  h+='</div>'});return h+'</div>'}
function valTxtFalta(r){var d=r.m-r.r;if(r.u==='art')return (Math.round(d*100)/100).toString().replace('.',',')+' art/cliente';if(r.u==='clientes')return Math.ceil(d)+' clientes';if(r.u==='$')return qshort(d);if(r.u==='t')return (Math.round(d*10)/10)+' t';if(r.u==='L')return Math.round(d)+' L';return Math.ceil(d)+' cj';}
function qhtml(v,D){var q=v.q;if(!q)return '';var frac=v.o.frac||0,hoy=Math.round(frac*100),h='<div class="metas"><div class="metah"><b>METAS COMERCIALES</b><span>Hoy deberías ir '+hoy+'%</span></div>',b=q.b||{};if(b.m>0){var p=pctM(b.r||0,b.m),e=qest(b.r||0,b.m,frac);h+='<div class="mb"><div class="mtop"><div class="mnom">FERNET BRANCA</div><div class="mpct '+e[1]+'">'+p+'%</div></div><div class="mval">'+qlit(b.r)+' / '+qlit(b.m)+' · faltan '+qlit(Math.max(0,b.m-b.r))+'</div>'+qbar(b.r,b.m,frac)+'</div>';var ds=[];[['vm','vr','Sernova'],['cm','cr','Carpano'],['vim','vir','Fabre'],['mm','mr','Brancamenta'],['tm','tr','Vittone'],['gm','gr','Gin Spirito']].forEach(function(x){var m=Number(b[x[0]])||0,r=Number(b[x[1]])||0;if(!m&&!r)return;if(!m){ds.push('<div class="mmini"><div class="mminit"><span>'+x[2]+'</span><b>—</b></div><div class="mminiv">'+qlit(r)+' (sin cuota)</div></div>');return;}var pp=Math.round(r/m*100),ee=qest(r,m,frac);ds.push('<div class="mmini"><div class="mminit"><span>'+x[2]+'</span><b class="'+ee[1]+'">'+pp+'%</b></div><div class="mminiv">'+qlit(r)+' / '+qlit(m)+'</div>'+qbar(r,m,frac)+'</div>');});if(ds.length)h+='<div class="mder">'+ds.join('')+'</div>';}h+=pfdia(D, v);var fs=[];(q.f||[]).forEach(function(x){var k=x[0],m=x[1],r=x[2],p=pctM(r,m),e=qest(r,m,frac),nom=k==='FELPITA'?'FELPITA ★':k==='QUERUCLOR'?'QUERUCLOR ↑':k; var rit=m>0?(r/m)/Math.max(0.05,frac):9; fs.push({k:k,pri:(k==='FELPITA'||k==='QUERUCLOR')?0:1,rit:rit,ix:fs.length,html:'<div class="mfam '+(k==='FELPITA'?'prio':k==='QUERUCLOR'?'imp':'')+'"><div class="mfamt"><div class="mfamn">'+nom+'</div><div class="mfamp '+e[1]+'">'+p+'%</div></div><div class="mfamv">'+qvol(r,k)+' / '+qvol(m,k)+'</div>'+qbar(r,m,frac)+'</div>'});});
if(fs.length){fs.sort(function(a,b){if(a.pri!==b.pri)return a.pri-b.pri;if(a.rit!==b.rit)return a.rit-b.rit;return a.ix-b.ix;}); var TOP=5, arriba=fs.slice(0,TOP), resto=fs.slice(TOP);
 h+='<div class="mfams">'+arriba.map(function(z){return z.html;}).join('')+'</div>';
 if(resto.length){var ok=0;resto.forEach(function(z){if(z.rit>=1)ok++;});  h+='<details class="mfold"><summary>Ver las otras '+resto.length+(ok?' · '+ok+' al día':'')+'</summary><div class="mfams">'+resto.map(function(z){return z.html;}).join('')+'</div></details>';}}
return h+'</div>';}
var ESCS=[['ch',0.9,'A'],['no',1,'A'],['gr',1.15,'A']];
function escActual(){ var e=lsGet('rg_esc'); return (e==='ch'||e==='no')?e:'gr'; }
function aplicarEsc(){ var e=escActual(),z=1; ESCS.forEach(function(x){ if(x[0]===e) z=x[1]; }); try{ document.body.style.zoom = z; }catch(err){} }
function ponerEsc(e){ lsSet('rg_esc', e); pintar(); }
function escBarra(){ var a=escActual(); return '<div class="escbar"><span>Tamaño de letra:</span>'  + '<button class="escbtn'+(a==='ch'?' act':'')+'" style="font-size:12px" onclick="ponerEsc(\'ch\')">Chica</button>'  + '<button class="escbtn'+(a==='no'?' act':'')+'" style="font-size:14px" onclick="ponerEsc(\'no\')">Normal</button>'  + '<button class="escbtn'+(a==='gr'?' act':'')+'" style="font-size:16px" onclick="ponerEsc(\'gr\')">Grande</button></div>'; }
function reposicionHtml(c){
 var L = c.ln || []; if(!L.length) return '';
 var h = '<div class="repbox"><div class="reptit">Lo que le vendemos</div>';
 L.forEach(function(x){
  var d = x[2] ? dias(x[2]) : null;
  h += '<div class="repl"><span class="repn">'+esc(x[0])+'</span>'
     + (x[1] ? '<span class="repv">'+fmt(x[1])+' en el año</span>' : '')
     + '<span class="repf">'+(x[2] ? ('llevó el '+fcorta(x[2])+(d!==null?' · hace '+d+' días':'')) : '')+'</span></div>';
 });
 return h + '</div>'; }
function mapaHtml(dir,v){ if(!dir) return ''; return ' · <a class="comollegar" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(dir+' '+((v&&v.zn)||''))+'">cómo llegar</a>'; }
function diasRutaRestantes(v){
 var d=new Date(G.gen+'T12:00:00'); if(isNaN(d.getTime())) return 0;
 var an=d.getFullYear(), me=d.getMonth(), hoy=d.getDate();
 var fin=new Date(an,me+1,0).getDate(), n=0;
 var K={1:'lunes',2:'martes',3:'miercoles',4:'jueves',5:'viernes',6:'sabado'};
 for(var i=hoy;i<=fin;i++){ var w=new Date(an,me,i).getDay(); if(!w) continue;
  if(v.dias && !v.dias[K[w]]) continue; n++; }
 return n; }
function faltaHoyHtml(v){
 var falta=(v.o.meta||0)-(v.o.real||0);
 if(falta<=0) return '<div class="hoyfalta">Ya pasaste el objetivo del mes. Lo que sumes de acá en adelante es de más.</div>';
 var n=diasRutaRestantes(v); if(!n) return '';
 var pal = v.dias ? (n===1?'día de ruta':'días de ruta') : (n===1?'día hábil':'días hábiles');
 return '<div class="hoyfalta">Te faltan '+fmt(falta)+' y te quedan <b>'+n+'</b> '+pal+': <b>'+fmt(falta/n)+'</b> por día.</div>'; }
function cmpMesHtml(v){var o=v.o||{};if(!o.ant&&!o.antDia)return ''; var nm=MESN[(o.antMes||1)-1]; if(o.antDia>0){var d=o.real-o.antDia,pc=Math.round((o.real/o.antDia-1)*100);  return '<div class="cmpmes">A esta altura de '+nm+' ibas <b>'+fmt(o.antDia)+'</b> · <b class="'+(d>=0?'moktxt':'mbadtxt')+'">'+(d>=0?'+':'')+pc+'%</b></div>';} var p2=o.ant>0?Math.round(o.real/o.ant*100):0; return '<div class="cmpmes">En '+nm+' terminaste con <b>'+fmt(o.ant)+'</b> · llevás el <b>'+p2+'%</b> de eso</div>';}
var LOGO = 'data:image/jpeg;base64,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';
/* ---------- por que se cayo el cliente ----------
   Va adentro del cliente atrasado. No dice "anda a verlo": dice por que. */
function dejoHtml(c, v){
  var l = (v.dj && v.dj[c.n]) || [];
  if(!l.length) return '';
  var d = dias(c.u);
  var h = '<div class="dejo"><div class="dejotit">Dejó de llevar'
        + (d !== null ? ' · hace ' + d + ' días que no compra' : '') + '</div>';
  var porFam = {}, orden = [];
  l.forEach(function(x){
    var f = x[1] || 'Otros';
    if(!porFam[f]){ porFam[f] = []; orden.push(f); }
    porFam[f].push(x[0]);
  });
  orden.forEach(function(f){
    h += '<div class="dejol"><b>' + esc(f) + ':</b> ' + porFam[f].map(esc).join(' · ') + '</div>';
  });
  return h + '<div class="dejopie">Esto es lo que te compraba y dejó. Con eso arrancá la charla.</div></div>';
}
/* ---------- como cerro el mes pasado ----------
   Solo los primeros dias del mes. Despues estorba. */
function cierreHtml(v){
  if(!BL.cier || !v.cier) return '';
  var z = v.cier, pc = z.meta ? Math.round(z.real / z.meta * 100) : 0;
  var e = qest(z.real, z.meta, 1);
  var h = '<div class="cierre"><div class="ciertit">Cómo cerraste ' + MESN[z.mes - 1] + '</div>'
        + '<div class="cierbig ' + e[1] + '">' + fmt(z.real) + '</div>'
        + '<div class="ciersub">de ' + fmt(z.meta) + ' de objetivo · <b class="' + e[1] + '">' + pc + '%</b></div>'
        + qbar(z.real, z.meta, 1);
  if(z.ant > 0){
    var dif = z.real - z.ant, p2 = Math.round((z.real / z.ant - 1) * 100);
    h += '<div class="ciercmp">Contra ' + MESN[z.mes - 1] + ' del año pasado (' + fmt(z.ant) + '): '
       + '<b class="' + (dif >= 0 ? 'moktxt' : 'mbadtxt') + '">' + (dif >= 0 ? '+' : '') + p2 + '%</b>'
       + '<div class="ciernota">En pesos, sin descontar la inflación: mirá también las cajas y los litros.</div></div>';
  }
  return h + '</div>';
}
/* ---------- el pedido ya armado ----------
   Arranca con lo que se llevo la ultima vez, con las unidades. El vendedor
   toca + y - y se lo copia. Lo que toca queda en ESTE telefono nomas. */
function pedKey(n){ return 'rg_ped_' + (quien || 'x') + '_' + n; }
function pedidoDe(c){
  try{ var j = JSON.parse(lsGet(pedKey(c.n)) || 'null'); if(j) return j; }catch(e){}
  var o = {};
  ((c.uv && c.uv.a) || []).forEach(function(x){ o[x[0]] = Math.round(Number(x[1]) || 0); });
  return o;
}
function guardaPedido(c, o){ try{ lsSet(pedKey(c.n), JSON.stringify(o)); }catch(e){} }
function pedMas(n, art, d){
  var c = null, D = quien ? elVend(quien) : null;
  if(!D) return;
  (D.dias ? DIAS.map(function(k){ return D.dias[k] || {c:[]}; }) : [D.cartera]).forEach(function(z){
    (z.c || []).forEach(function(x){ if(String(x.n) === String(n)) c = x; });
    (z.p || []).forEach(function(x){ if(String(x.n) === String(n)) c = x; });
  });
  if(!c) return;
  var o = pedidoDe(c);
  o[art] = Math.max(0, (Number(o[art]) || 0) + d);
  guardaPedido(c, o);
  var e = document.getElementById('ped_' + n + '_' + btoa(unescape(encodeURIComponent(art))).replace(/[^A-Za-z0-9]/g, ''));
  if(e) e.textContent = o[art];
}
function pedidoHtml(c){
  var a = (c.uv && c.uv.a) || [];
  if(!BL.ped || !a.length) return '';
  /* OJO: en 163 clientes la fecha de uv es POSTERIOR a la ultima compra.
     Son los que estan en la cartera de dos vendedores: el otro le vendio y
     la ficha de este se quedo con esa fecha. Mostrar ahi 'lo que llevo el
     07/08' arriba de 'ultima compra 09/05' es una contradiccion en la cara
     del vendedor. Con la fecha rara, no se muestra el pedido. */
  if(c.uv.f && c.u && c.uv.f > c.u) return '';
  var o = pedidoDe(c);
  var h = '<div class="pedbox"><div class="pedtit">Pedido para hoy</div>'
        + '<div class="pednota">Arranca con lo que llevó el ' + fcorta(c.uv.f) + '. Tocá + o − y después copialo.</div>';
  a.forEach(function(x){
    var id = 'ped_' + c.n + '_' + btoa(unescape(encodeURIComponent(x[0]))).replace(/[^A-Za-z0-9]/g, '');
    h += '<div class="pedl"><span class="pedn">' + esc(x[0]) + '</span>'
       + '<span class="pedc"><button onclick="pedMas(\'' + c.n + '\',\'' + esc(x[0]).replace(/'/g, "\\'") + '\',-1)">−</button>'
       + '<b id="' + id + '">' + (Number(o[x[0]]) || 0) + '</b>'
       + '<button onclick="pedMas(\'' + c.n + '\',\'' + esc(x[0]).replace(/'/g, "\\'") + '\',1)">+</button></span></div>';
  });
  return h + '<button class="pedcop" onclick="copiarPedido(\'' + c.n + '\')">Copiar el pedido</button></div>';
}
function copiarPedido(n){
  var D = quien ? elVend(quien) : null, c = null;
  if(!D) return;
  (D.dias ? DIAS.map(function(k){ return D.dias[k] || {c:[]}; }) : [D.cartera]).forEach(function(z){
    (z.c || []).forEach(function(x){ if(String(x.n) === String(n)) c = x; });
  });
  if(!c) return;
  var o = pedidoDe(c), t = (c.c || '') + ' — pedido ' + fcorta(hoyIso()) + '\n';
  var hubo = 0;
  ((c.uv && c.uv.a) || []).forEach(function(x){
    var u = Number(o[x[0]]) || 0;
    if(u > 0){ t += '• ' + x[0] + ' x ' + u + '\n'; hubo++; }
  });
  if(!hubo){ alert('El pedido quedó en cero.'); return; }
  copiar(t);
}
function pintar(){
  try{ if(quien) abArrancar(quien); }catch(e){}
  if(typeof ACTPANT !== 'undefined' && ACTPANT){ document.body.style.background=''; document.body.className=''; document.body.innerHTML = actHoja(); return; }
  if(G.redes && typeof redesPintar === 'function'){ redesPintar(); return; }
  if(typeof CATPANT !== 'undefined' && CATPANT && PAN && (!G.vs || !G.vs.length)){ if(catDat()){ document.body.style.background=''; document.body.className=''; document.body.innerHTML=catHoja(); catDespues(); return; } CATPANT=0; }
  if(PAN && !(typeof SVPANT !== 'undefined' && SVPANT && quien && typeof svYo === 'function' && svYo()) && (VISTA==='pan' || VISTA==='rel' || VISTA==='tb' || VISTA==='bf' || VISTA==='tv' || VISTA==='tvtb' || !G.vs || !G.vs.length)){ pintarPanel(); return; }
  if(RELPANT && G.rel){ document.body.innerHTML=relHojaRepo(); window.scrollTo(0,0); return; }
  if(PREPANT && quien){ var _pv=elVend(quien);
    if(_pv && _pv.pre){ document.body.innerHTML=preHojaHtml(_pv); preGPS(); return; }
    PREPANT=0; }
  if(!CIERPANT && quien){ var _cv0=elVend(quien);
    if(_cv0 && _cv0.cierx && !lsGet('rg_cier_'+quien+'_'+_cv0.cierx.m)){ lsSet('rg_cier_'+quien+'_'+_cv0.cierx.m,'1'); CIERPANT=1; } }
  if(CIERPANT && quien){ var _cv=elVend(quien);
    if(_cv && _cv.cierx){ document.body.innerHTML='<button class="preVolver" onclick="cierPantalla(0)">← Volver a la ruta</button><iframe id="cierFr" style="width:100%;border:0;min-height:85vh;display:block"></iframe><button class="preVolver" onclick="cierPantalla(0)">← Volver a la ruta</button>';
      var _fr=document.getElementById('cierFr'); _fr.onload=function(){ try{ _fr.style.height=(_fr.contentDocument.documentElement.scrollHeight+20)+'px'; }catch(e){} }; _fr.srcdoc=_cv.cierx.h; return; }
    CIERPANT=0; }
  if(SVPANT && quien){ if(svYo()){ document.body.innerHTML=svHoja(); return; } SVPANT=0; }
  if(ALPANT && quien){ if(alDat()){ document.body.className=''; document.body.innerHTML=alHoja(); return; } ALPANT=0; }
  if(CATPANT && quien){ if(catDat()){ document.body.className=''; document.body.innerHTML=catHoja(); catDespues(); return; } CATPANT=0; }
  if(PUNPANT===2 && quien && ppgYo()){ document.body.innerHTML=ppgHoja(); window.scrollTo(0,0); return; }
  if(PUNPANT && quien){ if(punYo()){ document.body.innerHTML=punHoja(); return; } PUNPANT=0; }
  if(GONPANT && quien){ var _gv=elVend(quien); if(_gv && _gv.gon){ document.body.innerHTML=gonHoja(_gv); return; } GONPANT=0; }
  if(typeof B27PANT!=='undefined' && B27PANT && quien){ var _b7=elVend(quien); if(_b7 && _b7.b27){ document.body.className=''; document.body.innerHTML=b27Hoja(_b7); return; } B27PANT=0; }
  if(typeof P27PANT!=='undefined' && P27PANT && quien){ var _p7=elVend(quien); if(_p7 && _p7.p27){ document.body.className=''; document.body.innerHTML=p27Hoja(_p7); return; } P27PANT=0; }
  if(typeof CRPANT!=='undefined' && CRPANT && quien){ document.body.className=''; document.body.innerHTML=crHoja(); return; }
  try{ if(quien && typeof nfPintar==='function' && nfPintar()) return; }catch(e){}
  if(typeof VFPANT!=='undefined' && VFPANT && quien){ var _vfv=elVend(quien); if(_vfv && vfOn()){ document.body.className=''; document.body.innerHTML=vfHoja(_vfv); return; } VFPANT=0; }
  var _e7v=quien?elVend(quien):null;
  try{ if(_e7v && _e7v.n27 && !window.N27PANT && !window.N27YA){ var _hy=new Date(), _hs=_hy.getFullYear()+'-'+('0'+(_hy.getMonth()+1)).slice(-2)+'-'+('0'+_hy.getDate()).slice(-2); if(_hs>=String(_e7v.n27.d||'2027-01-01') && localStorage.getItem('n27_vista_'+quien)!=='1'){ localStorage.setItem('n27_vista_'+quien,'1'); window.N27PANT=1; } window.N27YA=1; } }catch(e){}
  if(window.N27PANT && _e7v && _e7v.n27){ document.body.className=''; document.body.innerHTML='<button class="preVolver" onclick="window.N27PANT=0;pintar()">← Volver a la ruta</button><iframe id="n27Fr" style="width:100%;border:0;min-height:85vh;display:block"></iframe><button class="preVolver" onclick="window.N27PANT=0;pintar()">← Volver a la ruta</button>';
    var _nf=document.getElementById('n27Fr'); _nf.onload=function(){ try{ _nf.style.height=(_nf.contentDocument.documentElement.scrollHeight+20)+'px'; }catch(e){} }; _nf.srcdoc=_e7v.n27.h; window.scrollTo(0,0); return; }
  if(window.E27PANT && _e7v && _e7v.e27){ document.body.className=''; document.body.innerHTML='<button class="preVolver" onclick="window.E27PANT=0;pintar()">← Volver a la ruta</button><iframe id="e27Fr" style="width:100%;border:0;min-height:85vh;display:block"></iframe><button class="preVolver" onclick="window.E27PANT=0;pintar()">← Volver a la ruta</button>';
    var _ef=document.getElementById('e27Fr'); _ef.onload=function(){ try{ _ef.style.height=(_ef.contentDocument.documentElement.scrollHeight+20)+'px'; }catch(e){} }; _ef.srcdoc=_e7v.e27.h; window.scrollTo(0,0); return; }
  if(PTSPANT && quien){ var _ptv=elVend(quien);
    if(_ptv && _ptv.pts){ document.body.innerHTML='<button class="preVolver" onclick="ptsPantalla(0)">← Volver a la ruta</button><iframe id="ptsFr" style="width:100%;border:0;min-height:85vh;display:block"></iframe><button class="preVolver" onclick="ptsPantalla(0)">← Volver a la ruta</button>';
      var _pf=document.getElementById('ptsFr'); _pf.onload=function(){ try{ _pf.style.height=(_pf.contentDocument.documentElement.scrollHeight+20)+'px'; }catch(e){} }; _pf.srcdoc=_ptv.pts.h; return; }
    PTSPANT=0; }
  if(BFPANT && quien){ var _bv=elVend(quien);
    if(_bv && _bv.bf){ document.body.innerHTML=bfHojaHtml(_bv); return; }
    BFPANT=0; }
  if(FALTPANT && quien){ var _fv=elVend(quien);
    if(_fv && (faltCli(_fv).length || qpCli(_fv).length)){ document.body.innerHTML=faltHojaHtml(_fv); return; }
    FALTPANT=0; }
  if(typeof CANOFF!=='undefined' && CANOFF && quien){ var _ov=elVend(quien); if(_ov && svYo()){ document.body.innerHTML=canOffHtml(_ov); return; } CANOFF=0; }
  try{ document.body.className = ''; document.body.style.background = ''; }catch(e){}
  var v = quien ? elVend(quien) : null;
  var h = '';
  var viejoDias = dias(G.gen);
  if(!v){
    h += '<div class="enc"><div class="encTxt"><h1>' + esc(G.titulo || 'Rutas') + '</h1>'       + '<div class="sub">Datos al ' + fcorta(G.gen) + ' · elegí tu nombre</div></div>'       + '<img class="logo" src="' + LOGO + '" alt=""></div>';
    try{ h += '<div style="margin:6px 10px 8px">' + aydBoton() + '</div>'; }catch(e){}
    G.vs.forEach(function(x){ h += '<button class="vbtn" onclick="elegir(\'' + x.id + '\')">' + esc(x.nom) + '</button>'; });
    document.body.innerHTML = h; return;
  }
  fijarCat(v);
  var tieneDias = !!v.dias;
  var D = tieneDias ? (v.dias[diaAct] || {c:[],p:[],x:[]}) : v.cartera;
  if(v.ag){ var aa=agenda(v.id), hh=hoyIso(); D={c:D.c.slice().sort(function(a,b){function pr(c){var z=aa[c.n]||{},f=z.r||z.f||'';if(z.e==='visitado')return 9;if(f===hh)return 0;if(f&&f<hh)return 1;if(f)return 2;return 3;}return pr(a)-pr(b);}),p:D.p,x:D.x}; }
  var mk = marcas(v.id);
  var titSec = tieneDias ? ('ruta del ' + DNOM[diaAct]) : 'tu cartera';
  h += '<div class="enc"><div class="encTxt"><h1>' + esc(v.nom) + ' — ' + titSec + '</h1></div>'     + '<img class="logo" src="' + LOGO + '" alt=""></div>';
  h += '<div class="sub">Datos al ' + fcorta(G.gen) + ' · ' + (D.c.length + D.p.length + D.x.length) + ' clientes</div>';
  try{ h += '<div style="margin:6px 10px 2px">' + aydBoton() + '</div>'; }catch(e){}
  h += ppestanas();
  var _ch=[];
  if(v.pts){ var _pp=Math.max(0,Math.min(100,+v.pts.pc||0)); _ch.push('<button class="chipB v" onclick="ptsPantalla(1)">⭐ <b>'+v.pts.p.toLocaleString('es-AR')+'</b>/'+v.pts.meta.toLocaleString('es-AR')+' <i class="chipBar"><i style="width:'+_pp+'%"></i></i></button>'); }
  try{ if(v.e27) _ch.push('<button class="chipB v" onclick="window.E27PANT=1;pintar();window.scrollTo(0,0)">'+v.e27.t+'</button>'); }catch(e){}
  try{ if(v.n27){ var _hy2=new Date(), _hs2=_hy2.getFullYear()+'-'+('0'+(_hy2.getMonth()+1)).slice(-2)+'-'+('0'+_hy2.getDate()).slice(-2); if(_hs2>=String(v.n27.d||'2027-01-01')) _ch.push('<button class="chipB" onclick="window.N27PANT=1;pintar();window.scrollTo(0,0)">'+v.n27.t+'</button>'); } }catch(e){}
  var _A=''; try{ if(typeof svBloqueA==='function') _A=svBloqueA(v); }catch(e){}
  if(!_A){
  try{ var _svc=svChip(); if(_svc) _ch.push(_svc); }catch(e){}
  try{ var _pc=punChip(); if(_pc) _ch.push(_pc); }catch(e){}
  try{ var _pg=ppgChip(); if(_pg) _ch.push(_pg); }catch(e){}
  try{ var _gc=gonChip(v); if(_gc) _ch.push(_gc); }catch(e){}
  if(v.pre){ var _pq=prePendL().length, _pn=preCuantos(); _ch.push('<button class="chipB'+(_pq?' r':'')+'" onclick="prePantalla(1)">💲 Precios'+(_pq?(' <b>⚠ '+_pq+'</b>'):(_pn?(' <b>'+_pn+'</b>'):''))+'</button>'); }
  }
  if(G.rel){ var _rc=relCalc(), _rn=_rc.nP+_rc.nS, _rq=rpPend().length; _ch.push('<button class="chipB'+(_rq?' r':'')+'" onclick="relPantalla(1)">📏 Góndola'+(_rq?(' <b>⚠ '+_rq+'</b>'):(_rn?(' <b>'+_rn+'</b>'):''))+'</button>'); }
  try{ var _kc=catChip(); if(_kc) _ch.push(_kc); }catch(e){}
  try{ var _vfc=(typeof vfChip==='function')?vfChip(v):''; if(_vfc) _ch.push(_vfc); }catch(e){}
  try{ var _p7c=(typeof p27Chip==='function')?p27Chip(v):''; if(_p7c) _ch.push(_p7c); }catch(e){}
  try{ var _b7c=(typeof b27Chip==='function')?b27Chip(v):''; if(_b7c) _ch.push(_b7c); }catch(e){}
  try{ var _crc=(typeof crChip==='function')?crChip():''; if(_crc) _ch.push(_crc); }catch(e){}
  try{ var _nfc=(typeof nfChip==='function')?nfChip():''; if(_nfc) _ch.push(_nfc); }catch(e){}
  try{ var _zv=(typeof zmChipV==='function')?zmChipV():''; if(_zv) _ch.push(_zv); }catch(e){}
  try{ var _al=alChip(); if(_al) _ch.push(_al); }catch(e){}
  if(v.bf && v.bf.cli && v.bf.cli.length){ _ch.push('<button class="chipB" onclick="bfPantalla(1)">🏭 Branca Fábrica <b>'+v.bf.cli.length+'</b></button>'); }
  if(v.cierx){ var _cm=parseInt(String(v.cierx.m).slice(5,7),10)-1; _ch.push('<button class="chipB a" onclick="cierPantalla(1)">📋 Cierre '+MESN[_cm]+'</button>'); }
  try{ if(typeof miRutaChip==='function'){ var _mr=miRutaChip(v); if(_mr) _ch.push(_mr); } }catch(e){}
  try{ if(typeof actChip==='function'){ var _ak=actChip(v); if(_ak) _ch.push(_ak); } }catch(e){}
  if(_ch.length) h += '<div class="chipBarra">'+_ch.join('')+'</div>';
  if(_A) h += _A; else { try{ if(typeof avBanner==='function') h += avBanner(); }catch(e){} }
  h += indBloque(v);
  h += msgHoy(v);
  if(PAN && PAN.cta) h += '<div class="pwrap" style="padding-bottom:0">' + ppanCuenta() + '</div>';
  if(G.rec) h += '<div class="recado"><b>Aviso:</b> ' + esc(G.rec) + '</div>';
  if(viejoDias !== null && viejoDias > 2) h += '<div class="viejo">⚠ Estos datos son del ' + fcorta(G.gen) + '. Abrí la app con señal y se actualiza sola.</div>';
  if(tieneDias){
    var tabs = '<div class="tabs">';
    DIAS.forEach(function(d){ tabs += '<button class="tab' + (d===diaAct?' act':'') + '" onclick="cambiaDia(\'' + d + '\')">' + DNOM[d].slice(0,3) + '</button>'; });
    h += tabs + '</div>';
  }
  h += faltTopHtml(v);
  h += defHoy(D, v);
  h += defBarra(v);
  var pct = v.o.meta > 0 ? Math.round(v.o.real/v.o.meta*100) : 0;
  var oe = qest(v.o.real, v.o.meta, v.o.frac);
  var ofr = oe[0]==='mok' ? 'Vas bien.' : oe[0]==='mwarn' ? 'Vas un poco abajo.' : 'Vas atrasado.';
  var oc = oe[0]==='mok' ? 'objok' : oe[0]==='mwarn' ? 'objwarn' : 'objbad';
  if(BL.obj) h += '<div class="obj ' + oc + '">'   + '<div class="objtop"><span class="objtit">Objetivo de ' + MESN[v.o.mes-1] + '</span>'   + '<span class="objpct ' + oe[1] + '">' + pct + '%</span></div>'   + '<div class="rango">' + fmt(v.o.real) + ' de ' + fmt(v.o.meta) + '</div>'   + '<div class="barra"><div class="barin ' + oe[0] + '" style="width:' + Math.min(pct,100) + '%"></div>'   + '<div class="raya" style="left:' + Math.round(v.o.frac*100) + '%"></div></div>'   + '<div class="rango"><span class="objest ' + oe[1] + '">' + ofr + '</span> La rayita marca dónde tendrías que ir hoy (' + Math.round(v.o.frac*100) + '%).</div>'   + faltaHoyHtml(v) + cmpMesHtml(v) + '</div>';
  h += cierreHtml(v);
  if(BL.cmp) h += cmphtml(v);
  if(BL.met) h += qhtml(v, D);
  if(BL.rk) h += rkhtml(v);
  if(BL.pk) h += pkhtml(v);
  h += ritvhtml(v);
  h += caevhtml(v);
  h += cfbhtml(v);
  h += arthtml(v);
  h += othtml(v);
  var atr = 0;
  D.c.forEach(function(c){ var d = dias(c.u); if(d !== null && d > v.al) atr++; });
  if(atr && BL.avi) h += '<div class="aviso">' + atr + (tieneDias ? ' de tu ruta de hoy' : ' de tu cartera') + ' hace más de ' + v.al + ' días que no te compran</div>';
  if(v.ag) h += '<div class="top3"><b>Agenda mensual:</b> abrí cada cliente, elegí su fecha y estado. Si no te atendió, marcá <b>No atendió</b> y después cambiá la fecha para reagendarlo.</div>';
  if(v.ag){ var ah=agenda(v.id), nh=D.c.filter(function(c){var z=ah[c.n]||{};return z.e!=='visitado'&&(z.r||z.f)===hoyIso();}).length; if(nh)h+='<div class="aviso">📅 '+nh+' cliente(s) agendado(s) para hoy aparecen primero.</div>'; }
  var _arr = D.c.filter(function(c){ return !esGenerico(c.c); });
  if(_arr.length >= 3 && BL.top){
    h += '<div class="top3"><b>Arrancá por estos 3:</b> ';
    h += _arr.slice(0,3).map(function(c){ return esc(c.c); }).join(' · ') + '</div>';
  }
  h += '<div class="ley"><span><span class="sem sv"></span> Estable</span><span><span class="sem sa"></span> Comprando menos</span><span><span class="sem sr"></span> En picada</span><span><span class="sem sg"></span> Chico</span></div>';
  h += '<button class="resumen" onclick="resumir()">Copiar el resumen del día para mandar</button>';
  if(v.pre){ var pnd2=prePendL().length;
   h += '<div class="preBar" id="preBar"><b>\ud83d\udcb2 Precios tomados: <span id="preN">'+preCuantos()+'</span></b>'
    + (v.pre.cod ? '<button onclick="preAlSistema()">Mandar los precios</button>' : '<button onclick="preMandar()">Mandar los precios</button>')
    + (v.pre.cod ? '<button class="preSec" onclick="preMandar()">Por WhatsApp</button>' : '')
    + '<button class="preSec" onclick="preBorrarTodo()">Borrar</button>'
    + (pnd2 ? '<span class="rpest">\u26a0 '+pnd2+' env\u00edo(s) sin salir \u2014 se mandan solos cuando haya se\u00f1al</span>' : '')
    + (preGpsTxt() ? '<span class="preGps">\ud83d\udccd '+preGpsTxt()+'</span>' : '')
    + '</div>'; preGPS(); }
  if(!tieneDias){
   D.c = D.c.slice().sort(function(a,b){
    var da = dias(a.u), db = dias(b.u);
    var oa = (da!==null && da > (a.cv||20)) ? 1 : 0, ob = (db!==null && db > (b.cv||20)) ? 1 : 0;
    if(oa !== ob) return ob - oa;
    return (b.p||0) - (a.p||0); });
   var atr = D.c.filter(function(c){ var x=dias(c.u); return x!==null && x > (c.cv||20); });
   if(atr.length){
    var gr = atr.slice().sort(function(a,b){ return (b.p||0)-(a.p||0); });
    var pl = gr.slice(0,5).map(function(c){ var x=dias(c.u); return esc(c.c)+' <b>'+fmt(c.p)+'/mes · '+(x-(c.cv||20))+' d de atraso</b>'; }).join('<br>');
    h += '<div class="tocavis"><b>Te toca visitar ' + atr.length + (atr.length===1?' cliente':' clientes') + '</b>'
       + '<div class="tocasub">Los que más te compran de esos:<br>' + pl + (atr.length>5 ? '<br>y ' + (atr.length-5) + ' más abajo' : '') + '</div></div>';
   }
  }
  h += '<details class="sec" id="hoy" open><summary><span class="fl">&#9656;</span><span class="tit">' + (tieneDias ? 'Tu ruta de hoy' : 'Tu cartera') + '</span><span class="cnt">' + D.c.length + '</span></summary>';
  h += '<div class="bwrap"><input class="busca" type="search" placeholder="Buscar cliente..." oninput="fil(this.value)"></div>';
  D.c.forEach(function(c, ix){
    var d = dias(c.u), tarde = d !== null && d > v.um;
    var m = mk[c.n] || {};
    var meta = tarde ? '<span class="cmeta rojo">' + d + ' d</span>' : '<span class="cmeta">' + fmt(c.p) + '/mes</span>';
    if(!tieneDias && d !== null){ var ci = c.cv || 20;
     meta = (d > ci) ? '<span class="cmeta rojo">atrasado ' + (d - ci) + ' d</span>'
                     : '<span class="cmeta">le toca en ' + (ci - d) + ' d</span>'; }
    if(v.ag){ var az=agenda(v.id)[c.n]||{}, af=az.r||az.f||''; if(az.e!=='visitado'&&af===hoyIso())meta='<span class="cmeta hoy">VISITAR HOY</span>'; else if(az.e!=='visitado'&&af&&af<hoyIso())meta='<span class="cmeta rojo">ATRASADO</span>'; }
    h += '<details class="cli' + (m.v ? ' vis' : '') + '" id="cli' + c.n + '" data-n="' + esc(c.c).toLowerCase() + '">';
    h += '<summary><span class="sem s' + c.s + '"></span>' + (ix < 3 ? '<span class="estr">★</span>' : '') + '<span class="cnom">' + esc(c.c) + (c.au ? ' <span class="nvo">nuevo</span>' : '') + (c.rg ? ' <span class="foq">★</span>' : '') + '</span>' + bschip(c) + pfchip(c) + sbchip(c) + (typeof p27chipCli==='function'?p27chipCli(c):'') + (typeof b27chipCli==='function'?b27chipCli(c):'') + '<span class="tick">✓</span>' + meta + '</summary>';
    h += focohtml(c);
    if(c.fg) h += '<div class="falt">⚠ El repositor encontró faltando en góndola: <b>'+c.fg.f.map(esc).join(' · ')+'</b><div class="faltm">'+esc(c.fg.repo)+' · '+fcorta(c.fg.fecha)+'</div></div>';
    if(c.fq && c.fq.f && c.fq.f.length) h += '<div class="qpCaja">🟡 El repositor vio que queda poco: <b>'+c.fq.f.map(esc).join(' · ')+'</b><div class="faltm">'+esc(c.fq.repo||'')+' · '+fcorta(c.fq.fecha||'')+'</div></div>';
    h += '<div class="cuerpo">';
    if(c.i) h += '<div class="dir">' + esc(c.i) + mapaHtml(c.i, v) + '</div>';
    try{ if(typeof gpsBtns==='function') h += gpsBtns(c); }catch(e){}
    h += '<div class="lin">Compra por mes: <strong>' + fmt(c.p) + '</strong></div>';
    h += sbhtml(c);
    h += '<div class="lin">Última compra: <span class="' + (tarde?'rojo':'') + '">' + fcorta(c.u) + (d!==null?' (hace ' + d + ' días)':'') + '</span></div>';
    if(c.f.length) h += '<div class="lin">Ofrecerle: ' + c.f.map(function(f){ return '<span class="chip">' + esc(f) + '</span>'; }).join('') + '</div>';
    h += dejoHtml(c, v);
    h += pedidoHtml(c);
    h += reposicionHtml(c);
    if(c.rp.length) h += '<div class="repo">Reponer: ' + c.rp.map(function(y){ return esc(y[0]) + ' ' + fmt(y[1]); }).join(' · ') + '</div>';
    try{ h += gonHtml(c); }catch(_ge){}
    h += uvhtml(c) + cohtml(c);
    try{ if(typeof popTieneHtml === 'function') h += popTieneHtml(c.n); }catch(_pp){}
    if(v.pre && !preEnVentana(c) && preToca(c, D, v)) h += prehtml(c, v, 0);
    Object.keys(CP).forEach(function(n){ h += phtml(c,n); }); h += fhtml(c);
    if(v.ag){ var ag=agenda(v.id), z=ag[c.n]||{}, opts=[['pendiente','Pendiente'],['visitado','Visitado'],['no_atendio','No atendió'],['reagendado','Reagendado']]; h += '<div class="agenda"><strong>Visita del mes</strong><label class="aglabel">Fecha prevista</label><div class="agfila"><input type="date" value="'+esc(z.f||'')+'" onchange="agendaFecha('+c.n+',this.value)"><select onchange="agendaEstado('+c.n+',this.value)">'+opts.map(function(o){return '<option value="'+o[0]+'"'+(z.e===o[0]?' selected':'')+'>'+o[1]+'</option>';}).join('')+'</select></div><label class="aglabel">Nueva fecha de reprogramación</label><div class="agfila"><input type="date" value="'+esc(z.r||'')+'" onchange="agendaRefecha('+c.n+',this.value)"></div></div>'; }
    if(!c.f.length && !c.rp.length) h += '<div class="fperd">Ya te compra todo lo que trabajamos</div>';
    h += '<div class="vfila"><label><input type="checkbox" ' + (m.v?'checked':'') + ' onchange="visita(' + c.n + ', this.checked)"> Visitado</label>';
    h += '<input class="nota" placeholder="Nota (compró, vuelvo, cerrado...)" value="' + esc(m.t || '') + '" onchange="nota(' + c.n + ', this.value)"></div>';
    h += '</div></details>';
  });
  h += '</details>';
  if(D.p.length){
    h += '<details class="sec"><summary><span class="fl">&#9656;</span><span class="tit">Perdidos ' + (tieneDias ? 'en tu ruta de hoy' : 'de tu cartera') + ' — recuperarlos</span><span class="cnt roja">' + D.p.length + '</span></summary>';
    D.p.forEach(function(q){
      h += '<details class="cli"><summary><span class="sem sr"></span><span class="cnom">' + esc(q.c) + '</span><span class="cmeta rojo">' + fcorta(q.u) + '</span></summary><div class="cuerpo">';
      if(q.i) h += '<div class="dir">' + esc(q.i) + mapaHtml(q.i, v) + '</div>';
      try{ if(typeof gpsBtns==='function') h += gpsBtns(q); }catch(e){}
      h += '<div class="lin">Compraba en total: <strong>' + fmt(q.t) + '</strong></div>';
      h += '<div class="lin">Última compra: <span class="rojo">' + fcorta(q.u) + '</span></div>';
      h += '<div class="lin">Le vendías: ' + q.ff.map(function(f){ return '<span class="chip">' + esc(f) + '</span>'; }).join('') + '</div>';
      h += '</div></details>';
    });
    h += '</details>';
  }
  if(D.x.length){
    h += '<details class="sec"><summary><span class="fl">&#9656;</span><span class="tit">' + (tieneDias ? 'En tu ruta' : 'En tu cartera') + ' pero sin compras en el año</span><span class="cnt gris">' + D.x.length + '</span></summary>';
    D.x.forEach(function(r){
      h += '<details class="cli"><summary><span class="sem sg"></span><span class="cnom">' + esc(r.c) + '</span></summary><div class="cuerpo">';
      if(r.i) h += '<div class="dir">' + esc(r.i) + mapaHtml(r.i, v) + '</div>';
      try{ if(typeof gpsBtns==='function') h += gpsBtns(r); }catch(e){}
      h += '<div class="fperd">No registra compras en el último año. Cliente para abrir de cero.</div></div></details>';
    });
    h += '</details>';
  }
  h += pfsug(D);
  h += escBarra();
  document.body.innerHTML = h;
  aplicarEsc();
}
function elegir(vid){ quien = vid; lsSet('rg_quien_'+(G.titulo||'x'), vid); pintar(); window.scrollTo(0,0); }
function cambiaDia(d){ diaAct = d; pintar(); window.scrollTo(0,0); }
var FALTPANT=0;
function faltPantalla(v){ FALTPANT=v?1:0; pintar(); window.scrollTo(0,0); }
var BFPANT=0, BFMES='', BFABIER={}, BFU12=[];
var BFUNI=(lsGet('bf_uni')==='cj')?'cj':'lt';
function bfUni(u){ BFUNI=u; lsSet('bf_uni',u); pintar(); }
function bfPantalla(v){ BFPANT=v?1:0; pintar(); window.scrollTo(0,0); }
function bfMes(m){ BFMES=m; pintar(); }
function bfAbrir(i){ BFABIER[i]=!BFABIER[i]; pintar(); }
function bfMesNomT(m){
  var N=['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
  return N[parseInt(String(m).slice(5,7),10)-1]+" "+String(m).slice(2,4);
}
function bfSinCompra(B){
  var n=0; (B.cli||[]).forEach(function(c){ if(c.d!==null && c.d>60) n++; }); return n;
}
function bfNumT(n){ return String(Math.round(Number(n)||0)).replace(/\B(?=(\d{3})+(?!\d))/g,'.'); }
function bfHojaHtml(v, enTab){
  var B=v.bf, ms=B.ms||[];
  BFU12=B.u12||[];
  if(!BFMES || (BFMES!=='ANIO' && ms.indexOf(BFMES)<0)) BFMES=ms[ms.length-1];
  var h=enTab ? '<div class="sub" style="margin:4px 2px 8px">'+B.cli.length+(B.cli.length===1?' cliente':' clientes')+' que compran directo a la fábrica</div>' : '<div class="enc preEnc"><div class="encTxt"><h1>🏭 Branca Fábrica</h1>'
       +'<div class="sub">'+esc(v.nom)+' · '+B.cli.length+(B.cli.length===1?' cliente':' clientes')+' que compran directo a la fábrica</div></div></div>';
  if(!enTab) h+='<button class="preVolver" onclick="bfPantalla(0)">← Volver a mi cartera</button>';
  h+='<div class="tabs bfmes">';
  ms.forEach(function(m){ h+='<button class="tab'+(m===BFMES?' act':'')+'" onclick="bfMes(\''+m+'\')">'+bfMesNomT(m)+'</button>'; });
  h+='<button class="tab'+(BFMES==='ANIO'?' act':'')+'" onclick="bfMes(\'ANIO\')">12 meses</button></div>';
  h+='<div class="bfuni"><span>VER EN</span>'
    +'<button class="'+(BFUNI==='lt'?'act':'')+'" onclick="bfUni(\'lt\')">Litros</button>'
    +'<button class="'+(BFUNI==='cj'?'act':'')+'" onclick="bfUni(\'cj\')">Cajas</button></div>';
  var tc=0, tl=0, comp=0;
  B.cli.forEach(function(c){
    var z=bfDeCli(c,BFMES);
    tc+=z.c; tl+=z.l; if(z.c) comp++;
  });
  h+='<div class="bfres"><b>'+bfNumT(BFUNI==='cj'?tc:tl)+(BFUNI==='cj'?' cajas':' litros')+'</b>'
    +'<span> '+(BFMES==='ANIO'?'en los últimos 12 meses':('en '+bfMesNomT(BFMES)))+' · '+bfNumT(BFUNI==='cj'?tl:tc)+(BFUNI==='cj'?' litros':' cajas')+'</span>'
    +'<div class="bfres2">Compraron <b>'+comp+'</b> de tus <b>'+B.cli.length+'</b> clientes</div></div>';
  var lista=B.cli.slice();
  lista.sort(function(a,b){ return bfDeCli(b,BFMES).l - bfDeCli(a,BFMES).l; });
  lista.forEach(function(c,i){
    var z=bfDeCli(c,BFMES), rojo=(c.d!==null && c.d>60);
    var P=c.pf||null, np=P?(P.s.length+P.f.length):0, ti=P?P.s.length:0;
    var pc=np?Math.round(100*ti/np):0, cl=np?(pc>=80?'v':(pc>=50?'a':'r')):'';
    var ab=!!BFABIER[i];
    h+='<div class="bfcli'+(z.c?' con':' sin')+'">';
    h+='<button class="bfcab" onclick="bfAbrir('+i+')">';
    h+='<div class="bftop"><div class="bfnom">'+esc(c.n)+(c.t?('<span class="bftip">'+esc(c.t)+'</span>'):'')+'</div>';
    h+='<span class="bfpct '+(np?cl:'')+'">'+(np?(ti+'/'+np):'—')+' '+(ab?'▾':'▸')+'</span>';
    h+='</div>';
    if(z.c){
      h+='<div class="bfmini"><b>'+bfNumT(z.c)+'</b> cajas · <b>'+bfNumT(z.l)+'</b> L'
        +(c.d!==null?(' · <span class="'+(rojo?'bfal':'bfok')+'">'+(c.d?('hace '+c.d+' días'):'hoy mismo')+'</span>'):'')+'</div>';
    } else {
      h+='<div class="bfmini"><span style="color:#b4342a;font-weight:700">No compró en '+(BFMES==='ANIO'?'12 meses':bfMesNomT(BFMES))+'</span>'
        +(c.u?(' · lo último el '+fcorta(c.u)):'')+'</div>';
    }
    if(!c.cn) h+='<div class="bfmini" style="color:#7a5512;font-weight:700">Falta decir de qué tipo es, en la oficina</div>';
    else if(P && P.f.length) h+='<div class="bfmini" style="color:#8d2820;font-weight:700">Le faltan '+P.f.length+' prioritarios</div>';
    else if(P) h+='<div class="bfmini" style="color:#1a7f4b;font-weight:700">Tiene todos sus prioritarios</div>';
    h+='</button>';
    if(ab){
      if(z.c){
        h+='<div class="bfnums"><div><b>'+bfNumT(z.c)+'</b><span>cajas</span></div>'
          +'<div><b>'+bfNumT(z.l)+'</b><span>litros</span></div>'
          +'<div><b>'+Object.keys(z.s).length+'</b><span>variedades</span></div></div>';
        h+='<div class="bfrot">QUÉ COMPRÓ</div>';
        (B.ord||[]).forEach(function(cat){
          var ks=Object.keys(z.s).filter(function(k){ return (B.sk[k]||{}).c===cat; });
          if(!ks.length) return;
          var U=(BFUNI==='lt')?1:0, un=(BFUNI==='lt')?' L':' cj';
          ks.sort(function(a,b){ return z.s[b][U]-z.s[a][U]; });
          h+='<div class="bfcat">'+esc(cat.toUpperCase())+'</div>';
          ks.forEach(function(k){
            h+='<div class="bflin"><span>'+esc((B.sk[k]||{}).s||k)+'</span><b>'+bfNumT(z.s[k][U])+un+'</b></div>';
          });
        });
        (z.o||[]).forEach(function(o){
          h+='<div class="bflin otro"><span>'+esc(o[0])+'</span><b>'
            +bfNumT((BFUNI==='lt' && o[2]!==undefined)?o[2]:o[1])+((BFUNI==='lt' && o[2]!==undefined)?' L':' cj')+'</b></div>';
        });
      }
      if(!c.cn){
        h+='<div class="bfsin">Falta decir de qué tipo es este cliente en la oficina, así te digo qué le falta.</div>';
      } else if(P){
        if(c.pa && c.pa.n){
          var _pa=c.pa, _pc2=Math.round(100*_pa.t/_pa.n);
          h+='<div class="bfanio"><b>En '+(B.anio||'')+' lleva '+_pa.t+' de '+_pa.n+'</b> <span>('+_pc2+'% de sus prioritarios)</span>';
          h+='<div class="bfanio2">'+bfNumT(_pa.cj)+' cajas · '+bfNumT(_pa.lt)+' L en '+_pa.m+(_pa.m===1?' mes':' meses')+'</div>';
          if(_pa.d.length){
            h+='<div class="bfanio3">Los ten\u00eda y este a\u00f1o todav\u00eda no se los llev\u00f3:</div>';
            _pa.d.forEach(function(k){ h+='<span class="bfchip">'+esc((B.sk[k]||{}).s||k)+'</span>'; });
          }
          h+='</div>';
        }
        h+=bfLista('Prioritarios', P.s, P.f, B)
         + bfLista('Recomendados', P.rs, P.rf, B)
         + bfLista('Complementarios', P.xs, P.xf, B);
        h+='<div class="bfcanal">En rojo lo que no le vende la fábrica, con tilde lo que ya trabaja. '
          +'Sale del portafolio de <b>'+esc(c.cn||'')+'</b>, que es lo que le corresponde a un '+esc((c.t||'').toLowerCase())+'. '
          +'El '+ti+'/'+np+' de arriba se mide con los prioritarios de los <b>\u00faltimos 12 meses</b>, as\u00ed en enero nadie arranca en cero. '
          +'El recuadro azul es la cobertura del <b>a\u00f1o en curso</b>, que se vuelve a llenar desde enero.</div>';
      }
    }
    h+='</div>';
  });
  h+='<div class="bfpie">Son clientes que le compran <b>directo a la fábrica</b>: no están en tu cartera y no suman a tu objetivo. '
    +'Están acá porque vos los atendés.</div>';
  return h;
}
function bfLista(tit, ti, fa, B){
  if(!(ti||[]).length && !(fa||[]).length) return '';
  var h='<div class="bfnt">'+tit+' <i>'+(ti||[]).length+' de '+((ti||[]).length+(fa||[]).length)+'</i></div>';
  (fa||[]).forEach(function(k){ h+='<span class="bfchip">'+esc((B.sk[k]||{}).s||k)+'</span>'; });
  (ti||[]).forEach(function(k){ h+='<span class="bfti">'+esc((B.sk[k]||{}).s||k)+' ✓</span>'; });
  return h;
}
function bfDeCli(c, mes){
  if(mes==='ANIO'){
    var s={}, o=[], tc=0, tl=0;
    var U=(BFU12&&BFU12.length)?BFU12:Object.keys(c.ms||{});
    U.forEach(function(m){
      if(!(c.ms||{})[m]) return;
      var z=c.ms[m]; tc+=z.c; tl+=z.l;
      Object.keys(z.s||{}).forEach(function(k){ var y=s[k]||[0,0]; y[0]+=z.s[k][0]; y[1]+=z.s[k][1]; s[k]=y; });
      (z.o||[]).forEach(function(x){ o.push(x); });
    });
    return {c:tc, l:tl, s:s, o:o};
  }
  var z2=(c.ms||{})[mes];
  return z2 ? {c:z2.c, l:z2.l, s:z2.s||{}, o:z2.o||[]} : {c:0, l:0, s:{}, o:[]};
}

function indBloque(v){
  var o = v.ind; if(!o) return '';
  var cc = o.pctCli >= 70 ? '#1f6b3b' : (o.pctCli >= 45 ? '#8a6d1a' : '#c0392b');
  var cd = o.devPct === null ? '' : (o.devPct >= 4 ? '#c0392b' : (o.devPct >= 2 ? '#8a6d1a' : '#1f6b3b'));
  var h = '<details class="indB"><summary><b>\ud83d\udcca C\u00f3mo ven\u00eds este mes</b>'
    + '<span class="indCh">' + o.sku + ' art. por cliente\u00a0\u00b7\u00a0' + o.pctCli + '% de tu cartera' + (o.devPct === null ? '' : ('\u00a0\u00b7\u00a0' + o.devPct + '% devuelto')) + '</span></summary>';
  h += '<div class="indIn">';
  h += '<div class="indIt"><span>Art\u00edculos distintos por cliente</span><b>' + o.sku + '</b></div>';
  h += '<div class="indIt"><span>Clientes atendidos</span><b>' + o.visitas + ' en ' + o.dias + ' d\u00edas</b></div>';
  h += '<div class="indIt"><span>Te compraron</span><b style="color:' + cc + '">' + o.si + ' de ' + o.cart + ' (' + o.pctCli + '%)</b></div>';
  h += '<div class="indIt"><span>No te compraron todav\u00eda</span><b>' + o.no + '</b></div>';
  if(o.devPct !== null) h += '<div class="indIt"><span>Devoluci\u00f3n</span><b style="color:' + cd + '">' + o.devPct + '% \u00b7 ' + fmt(o.dev) + '</b></div>';
  if(o.devL && o.devL.length){
    h += '<details class="indDev"><summary>Qué te devolvieron · ' + o.devL.length + '</summary><div>';
    o.devL.forEach(function(z){
      h += '<div class="indDevIt"><div><b>' + esc(z[2] || ('Cliente ' + z[1])) + '</b> <span class="indDevF">' + fcorta(z[0]) + '</span></div>'
        + '<div class="indDevA">' + esc(z[4]) + ' · ' + z[6] + ' u. · ' + fmt(z[5]) + '</div></div>';
    });
    h += '</div></details>';
  }
  h += '<div class="indNo">Art\u00edculos distintos por cliente es cu\u00e1ntos productos diferentes le entr\u00e1s a cada uno que atend\u00e9s. '
    + 'Subirlo de dos a tres es la venta m\u00e1s barata que hay: ya estabas ah\u00ed.</div>';
  return h + '</div></details>';
}
function faltCli(v){
  var out=[], vis={};
  function mirar(l){ (l||[]).forEach(function(c){ if(c.fg && !vis[c.n]){ vis[c.n]=1; out.push(c); } }); }
  if(v.dias) DIAS.forEach(function(d){ if(v.dias[d]) mirar(v.dias[d].c); });
  if(v.cartera) mirar(v.cartera.c);
  out.sort(function(a,b){ return String(b.fg.fecha||'') < String(a.fg.fecha||'') ? -1 : 1; });
  return out;
}
var FVMAND=0;
function fvHoy(){ var d=new Date(); return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); }
function fvLocal(){ try{ return JSON.parse(lsGet('fv_ok')||'{}'); }catch(e){ return {}; } }
function fvLocalSet(o){ try{ lsSet('fv_ok', JSON.stringify(o)); }catch(e){} }
function fvCl(cli, art){ return String(cli)+'|'+String(art); }
function fvDicho(cli, art, fg){
  var L=fvLocal(), k=fvCl(cli,art);
  if(L[k]) return L[k];
  if(fg && fg.ok && fg.ok[art]) return fg.ok[art].d || 'ya';
  return '';
}
function fvMarcar(cli, art){
  if(enVistaPrevia()){ alert(AVISO_PREVIA); return; }
  if(!confirm('\u00bfYa se lo vendiste?\n\n' + art + '\n\nSe le avisa al repositor para que lo mire en la pr\u00f3xima visita. Si no est\u00e1 en la g\u00f3ndola, lo vuelve a poner.\n\nEsto no se puede deshacer.')) return;
  var L=fvLocal(); L[fvCl(cli,art)] = fvHoy(); fvLocalSet(L);
  pintar();
  setTimeout(function(){ try{ fvMandar(); }catch(e){} }, 400);
}
async function fvMandar(){
  var L=fvLocal(), ks=Object.keys(L);
  if(FVMAND || !ks.length || !G.fv || !quien) return;
  try{ if(window.top !== window.self) return; }catch(e){ return; }
  FVMAND=1;
  try{
    if(typeof firebase==='undefined') await preSDK();
    try{ firebase.app(); }catch(e){ firebase.initializeApp(G.fv.fb); }
    if(!firebase.auth().currentUser) await firebase.auth().signInAnonymously();
    var it=[]; ks.forEach(function(k){ var p=k.indexOf('|'); if(p>0) it.push({c:k.slice(0,p), a:k.slice(p+1), d:L[k]}); });
    var o={q:String(quien), i:it.slice(-200)};
    var by=new TextEncoder().encode(JSON.stringify(o)), b='';
    for(var i=0;i<by.length;i++) b+=String.fromCharCode(by[i]);
    var cuerpo={v:String(G.fv.vnum), b:btoa(b), nf:0, estado:'nuevo',
      ts:firebase.firestore.FieldValue.serverTimestamp(), fecha_carga:new Date().toISOString()};
    await firebase.firestore().collection(G.fv.col).doc(String(G.fv.vnum)+'-'+String(quien)+'-'+fvHoy()).set(cuerpo);
  }catch(e){}
  FVMAND=0;
}
try{ window.addEventListener('online', function(){ setTimeout(function(){ try{ fvMandar(); }catch(e){} }, 1500); }); }catch(e){}
function fvPend(c){ return (c.fg.f||[]).filter(function(a){ return !fvDicho(c.n, a, c.fg); }); }
var FALT_TOP_N = 6;
function faltBotones(c){
  var h = '', dichos = [];
  (c.fg.f||[]).forEach(function(a){
    var dd = fvDicho(c.n, a, c.fg);
    if(dd){ dichos.push(esc(a) + (dd && dd !== 'ya' ? (' (' + fcorta(dd) + ')') : '')); return; }
    h += '<button class="fvBt" data-a="' + esc(a) + '" onclick="fvMarcar(\'' + c.n + '\', this.getAttribute(\'data-a\'))">\u2714 Ya se lo vend\u00ed: ' + esc(a) + '</button> ';
  });
  if(dichos.length) h += '<div class="fvDicho">\u2714 Dijiste que ya vendiste <b>' + dichos.join('</b>, <b>') + '</b>. El repositor lo confirma en la pr\u00f3xima visita; si no est\u00e1 en la g\u00f3ndola, lo vuelve a poner.</div>';
  return h;
}
function faltTopViejo(v){
  var l = faltCli(v).filter(function(c){ return fvPend(c).length; });
  if(!l.length) return '';
  var n = 0; l.forEach(function(c){ n += fvPend(c).length; });
  var h = '<details class="faltTop" open><summary>🛒 <b>Faltantes en tus clientes</b>'
    + '<span>' + l.length + (l.length===1?' cliente':' clientes') + ' · ' + n + (n===1?' producto':' productos') + '</span>'
    + '<em>lo marcó el repositor en la góndola — es venta esperando</em></summary>'
    + '<div class="faltTopC">';
  l.slice(0, FALT_TOP_N).forEach(function(c){
    h += '<div class="faltC"><div class="faltCn">' + esc(c.c) + '</div>';
    if(c.i) h += '<div class="faltDir">' + esc(c.i) + '</div>';
    h += '<div class="faltL">';
    (c.fg.f||[]).forEach(function(a){ var dd = fvDicho(c.n, a, c.fg);
      h += '<span class="faltIt' + (dd?' fvok':'') + '">' + esc(a) + '</span>'; });
    h += '</div>';
    if(c.fg.suc && c.fg.suc.length) h += '<div class="faltDir">en: ' + c.fg.suc.map(esc).join(' · ') + '</div>';
    h += '<div class="faltM">' + esc(c.fg.repo||'') + ' · ' + fcorta(c.fg.fecha||'') + '</div>';
    h += faltBotones(c);
    h += '<button class="faltVer" onclick="irCli(\'' + c.n + '\')">Abrir el cliente</button></div>';
  });
  h += '<button class="faltTodos" onclick="faltPantalla(1)">'
    + (l.length > FALT_TOP_N ? ('Ver los ' + l.length + ' clientes') : 'Verlos en pantalla completa') + '</button>';
  return h + '</div></details>';
}
function faltHojaF(v){
  var l=faltCli(v), n=0; l.forEach(function(c){ n+=fvPend(c).length; });
  var h='<div class="enc faltEnc"><div class="encTxt"><h1>🛒 Faltantes</h1>'
   +'<div class="sub">'+l.length+(l.length===1?' cliente':' clientes')+' · '+n+(n===1?' producto':' productos')+' · '+esc(v.nom)+'</div></div></div>';
  h+='<button class="preVolver" onclick="faltPantalla(0)">← Volver a la ruta</button>';
  h+='<div class="faltNota">Esto lo marcó el repositor cuando pasó por la góndola. '
   +'Es venta que está esperando: el cliente ya lo vende y no lo tiene en el estante.</div>';
  l.forEach(function(c){
   h+='<div class="faltC'+(fvPend(c).length?'':' fvlisto')+'"><div class="faltCn">'+esc(c.c)+'</div>';
   if(c.i) h+='<div class="faltDir">'+esc(c.i)+'</div>';
   h+='<div class="faltL">';
   (c.fg.f||[]).forEach(function(a){ var dd=fvDicho(c.n,a,c.fg); h+='<span class="faltIt'+(dd?' fvok':'')+'">'+esc(a)+'</span>'; });
   h+='</div>';
   if(c.fg.suc && c.fg.suc.length) h+='<div class="faltDir">en: '+c.fg.suc.map(esc).join(' · ')+'</div>';
   h+='<div class="faltM">'+esc(c.fg.repo||'')+' · '+fcorta(c.fg.fecha||'')+'</div>';
   h+=faltBotones(c);
   h+='<button class="faltVer" onclick="faltPantalla(0);irCli(\''+c.n+'\')">Abrir el cliente</button>';
   h+='</div>';
  });
  return h;
}
var PREPANT=0;
function prePantalla(v){ PREPANT=v?1:0; pintar(); window.scrollTo(0,0); }
var CIERPANT=0;
var PTSPANT=0;
function ptsPantalla(v){ PTSPANT=v?1:0; pintar(); window.scrollTo(0,0); }
function cierPantalla(v){ CIERPANT=v?1:0; pintar(); window.scrollTo(0,0); }
function preHojaHtml(v){
  var D = (v.dias && v.dias[diaAct]) ? v.dias[diaAct] : (v.cartera || {c:[]});
  var l = preLista(D, v);
  var tope = Number(v.pre.m) || 0;
  var h = '<div class="enc preEnc"><div class="encTxt"><h1>💲 Precios</h1>'
   + '<div class="sub">'+esc(v.pre.n||'Relevamiento')+' · '+esc(v.nom)
   + ((v.dias&&DNOM[diaAct])?(' · '+DNOM[diaAct]):'')+'</div></div>'
   + '<img class="logo" src="'+LOGO+'" alt=""></div>';
  h += '<button class="preVolver" onclick="prePantalla(0)">← Volver a la ruta</button>';
  if(v.dias){
    var tabs = '<div class="tabs">';
    DIAS.forEach(function(d){ tabs += '<button class="tab'+(d===diaAct?' act':'')+'" onclick="cambiaDia(\''+d+'\')">'+DNOM[d].slice(0,3)+'</button>'; });
    h += tabs + '</div>';
  }
  var pnd=prePendL().length;
  h += '<div class="preBar" id="preBar" style="display:flex"><b>💲 Precios tomados: <span id="preN">'+preCuantos()+'</span></b>'
   + (v.pre.cod ? '<button onclick="preAlSistema()">Mandar los precios</button>' : '<button onclick="preMandar()">Mandar los precios</button>')
   + (v.pre.cod ? '<button class="preSec" onclick="preMandar()">Por WhatsApp</button>' : '')
   + '<button class="preSec" onclick="preBorrarTodo()">Borrar</button>'
   + (pnd ? '<span class="rpest">⚠ '+pnd+' envío(s) sin salir — se mandan solos cuando haya señal</span>' : '')
   + (preFotPend() ? '<span class="rpest">⚠ '+preFotPend()+' foto(s) sin salir</span>' : '')
   + (preGpsTxt() ? '<span class="preGps">📍 '+preGpsTxt()+'</span>' : '')+'</div>';
  if(v.pre.t) h += '<div class="preNota">Son <b>todos</b> los comercios de la <b>planilla de Branca</b> ('+v.pre.t.length+'). Lo que cargues cuenta igual que lo de los vendedores.</div>';
  else if(v.pre.l) h += '<div class="preNota">Son los comercios de la <b>planilla de Branca</b> que te tocan este día. En cada uno, el precio de los '+(v.pre.p||[]).length+' artículos; si no lo tiene, tocá por qué.</div>';
  else if(tope) h += '<div class="preNota">Se piden los <b>primeros '+tope+'</b> clientes del día, ordenados por lo que compran. Los demás no hace falta.</div>';
  var n=0, P=preLee();
  l.forEach(function(c){
    var hechos=0, tot=(v.pre.p||[]).length;
    (v.pre.p||[]).forEach(function(x){ if((P[c.n+'|'+x[0]+'|']||{}).p>0) hechos++; });
    var col = (tot && hechos>=tot) ? '#198754' : hechos ? '#b8860b' : '#c0392b';
    var fs=preFotDe(c.n).length;
    h += '<div class="preCli"><div class="preCliTop">'
      + '<span class="preCliN">'+esc(c.c)+'</span>'
      + (fs?'<span class="preCliF">📷 '+fs+'</span>':'')
      + '<span class="preCliCh" style="border-color:'+col+';color:'+col+'">'+hechos+'/'+tot+'</span></div>'
      + (c.i?'<div class="preCliDir">'+esc(c.i)+'</div>':'')
      + String(prehtml(c, v, n)).replace('<details class="preBox"','<details open class="preBox"')
      + '</div>';
    n++;
  });
  if(!n) h += '<div class="preNota">En este día no hay clientes para relevar. Probá otro día arriba.</div>';
  return h;
}
function fil(q){ q = q.toLowerCase(); var t = document.querySelectorAll('#hoy details.cli'); for(var i=0;i<t.length;i++){ t[i].style.display = t[i].getAttribute('data-n').indexOf(q) >= 0 ? '' : 'none'; } }
function visita(n, si){ var m = marcas(quien); if(!m[n]) m[n] = {}; m[n].v = si ? 1 : 0; guardaMarcas(quien, m); var el = document.getElementById('cli' + n); if(el){ el.classList.toggle('vis', si); } }
function nota(n, t){ var m = marcas(quien); if(!m[n]) m[n] = {}; m[n].t = t; guardaMarcas(quien, m); }
function resumir(){
  var v = elVend(quien); if(!v) return;
  fijarCat(v);
  var tieneDias = !!v.dias;
  var D = tieneDias ? (v.dias[diaAct] || {c:[]}) : v.cartera;
  var m = marcas(quien);
  var vistos = D.c.filter(function(c){ return m[c.n] && m[c.n].v; });
  var txt = String(v.nom) + ' — ' + (tieneDias ? DNOM[diaAct] : 'cartera') + ' ' + fcorta(hoyIso()) + '\n';
  txt += 'Visitados: ' + vistos.length + ' de ' + D.c.length + '\n';
  D.c.forEach(function(c){ var k = m[c.n]; if(k && (k.v || k.t)) txt += '• ' + c.c + (k.v ? ' ✓' : '') + (k.t ? ' — ' + k.t : '') + '\n'; });
  if(navigator.share){ navigator.share({text: txt})['catch'](function(){ copiar(txt); }); }
  else copiar(txt);
}
function copiar(txt){
  if(navigator.clipboard && navigator.clipboard.writeText){ navigator.clipboard.writeText(txt).then(function(){ alert('Copiado. Pegalo en el WhatsApp de Mariano.'); })['catch'](function(){ prompt('Copialo de acá:', txt); }); }
  else prompt('Copialo de acá:', txt);
}


/* ===== v290: «❓ Cómo se usa» — la misma ayuda en todas las apps =====
   Un botón que abre una capa con temas que se despliegan, cada uno con pasos
   numerados. Cada tema trae su condición (si): a cada persona le salen solo los
   temas de lo que tiene en su app. La capa va colgada del <html> y no del <body>,
   porque varias apps redibujan el body entero y la cerrarían. */
var AYD_T = [];
function aydCss(){
  if(document.getElementById('aydCss')) return;
  var s = document.createElement('style'); s.id = 'aydCss';
  s.textContent = '.aydBt{display:inline-flex;align-items:center;gap:6px;background:#fff;color:#0e3b60;border:1.5px solid #0e3b60;border-radius:22px;padding:7px 14px;font:700 15px -apple-system,Segoe UI,Roboto,Arial,sans-serif;cursor:pointer}'
   + '.aydMini{background:#fff;color:#0e3b60;border:1.5px solid #c9d3dc;border-radius:50%;width:34px;height:34px;font-size:17px;padding:0;cursor:pointer;flex:none}'
   + '#aydCapa{position:fixed;left:0;top:0;right:0;bottom:0;z-index:2147483000;background:#eef1f5;overflow:auto;-webkit-overflow-scrolling:touch;font-family:-apple-system,Segoe UI,Roboto,Arial,sans-serif;color:#16243a}'
   + '#aydCapa .aydTop{position:sticky;top:0;display:flex;align-items:center;justify-content:space-between;gap:10px;background:#0f1f3a;color:#fff;padding:14px 16px}'
   + '#aydCapa .aydTop b{font-size:21px}'
   + '#aydCapa .aydTop button{background:#fff;color:#0f1f3a;border:0;border-radius:12px;padding:9px 14px;font-weight:800;font-size:16px}'
   + '#aydCapa .aydCont{padding:12px 12px 40px;max-width:760px;margin:0 auto}'
   + '#aydCapa .aydMu{color:#5d6b7c;font-size:15px;margin:2px 4px 10px}'
   + '#aydCapa details{background:#fff;border:1.5px solid #d5dce4;border-radius:16px;margin:0 0 10px;padding:12px 14px}'
   + '#aydCapa summary{font-weight:800;font-size:18px;cursor:pointer;line-height:1.3}'
   + '#aydCapa ol{margin:10px 0 2px;padding-left:24px;font-size:16.5px;line-height:1.5}'
   + '#aydCapa li{margin:6px 0}'
   + '#aydCapa .aydN{margin-top:8px;background:#fff7e3;border:1px solid #ecd796;border-radius:10px;padding:8px 10px;font-size:15px;line-height:1.45;color:#5c4a12}'
   + '#aydCapa .aydFin{display:block;width:100%;margin-top:8px;padding:12px;border-radius:12px;border:1.5px solid #0e3b60;background:#fff;color:#0e3b60;font-weight:800;font-size:16px}';
  (document.head || document.documentElement).appendChild(s);
}
function aydBoton(estilo){ aydCss(); return '<button class="aydBt" onclick="aydAbrir()"' + (estilo ? ' style="' + estilo + '"' : '') + '>❓ Cómo se usa</button>'; }
function aydMini(){ aydCss(); return '<button class="aydMini" title="Cómo se usa" onclick="aydAbrir()">❓</button>'; }
function aydVer(t){ try{ return !t.si || !!t.si(); }catch(e){ return false; } }
function aydAbrir(){
  aydCss(); aydCerrar();
  var L = AYD_T.filter(aydVer);
  var d = document.createElement('div'); d.id = 'aydCapa';
  d.innerHTML = '<div class="aydTop"><b>❓ Cómo se usa la app</b><button onclick="aydCerrar()">✕ Cerrar</button></div>'
    + '<div class="aydCont"><div class="aydMu">Tocá cada tema para abrirlo.</div>'
    + L.map(function(t){ return '<details><summary>' + t.i + ' ' + t.t + '</summary>'
        + (t.p && t.p.length ? '<ol>' + t.p.map(function(x){ return '<li>' + x + '</li>'; }).join('') + '</ol>' : '')
        + (t.n ? '<div class="aydN">' + t.n + '</div>' : '') + '</details>'; }).join('')
    + '<button class="aydFin" onclick="aydCerrar()">Cerrar</button></div>';
  (document.documentElement || document.body).appendChild(d);
  try{ d.scrollTop = 0; }catch(e){}
}
function aydCerrar(){ var d = document.getElementById('aydCapa'); if(d && d.parentNode) d.parentNode.removeChild(d); }
function aydVis(id){ var e = document.getElementById(id); return !!(e && !/\boculto\b/.test(e.className || '')); }

function aydV(){ try{ return (typeof quien !== 'undefined' && quien && typeof elVend === 'function') ? elVend(quien) : null; }catch(e){ return null; } }
function aydY(){ try{ return (typeof svYo === 'function') ? svYo() : null; }catch(e){ return null; } }
function aydF(n){ try{ return typeof window[n] === 'function'; }catch(e){ return false; } }

AYD_T = [
{i:"🔐", t:"Entrar a la app", si:function(){ return true; }, p:["Abrí el link que te pasó la oficina con <b>Chrome</b> (Android) o <b>Safari</b> (iPhone).", "La primera vez te pide <b>tu código</b>: escribilo tal cual. Se pide una sola vez en ese teléfono.", "Tocá el menú del navegador y elegí <b>«Agregar a pantalla de inicio»</b>: te queda el ícono como una app más."], n:"La app se actualiza sola cada vez que la abrís con señal. Si te dice <b>«El código no abre los datos»</b>, pedile a la oficina el código nuevo."},
{i:"🗺", t:"Tu ruta de hoy", si:function(){ return !!aydV(); }, p:["Arriba dice tu nombre y el día. Más abajo está <b>«Tu ruta de hoy»</b> con los clientes que te tocan.", "Los que tienen <b>★</b> son los más importantes del día: arrancá por ellos. El puntito de color dice cómo viene cada uno.", "Tocá un cliente para abrirlo: ves la dirección (con <b>«cómo llegar»</b>), cuánto compra por mes, la última compra y qué <b>ofrecerle</b>.", "Cuando lo visitaste, tildá <b>«Visitado»</b> y, si querés, escribí una <b>nota</b> (compró, vuelvo, cerrado…).", "Más abajo, <b>«Perdidos… recuperarlos»</b> son clientes que dejaron de comprarte: vale la pena pasar."]},
{i:"🛍", t:"El pedido sugerido", si:function(){ return !!aydV(); }, p:["Abrí el cliente. Si aparece el cuadro del <b>pedido</b>, son los artículos que suele llevar.", "Ajustá las cantidades con <b>−</b> y <b>+</b>.", "Tocá <b>«Copiar el pedido»</b> y pegalo donde cargás los pedidos o en WhatsApp."]},
{i:"📊", t:"Cómo venís este mes", si:function(){ return !!aydV(); }, p:["<b>«Cómo venís este mes»</b> muestra el <b>objetivo</b> en pesos, cuánto llevás y una rayita que marca dónde tendrías que ir hoy.", "Debajo: cuánto te falta por día, las <b>campañas del mes</b> con su avance y las metas de cada fábrica.", "En <b>«Cuántos artículos te lleva cada cliente»</b> tocá <b>«A quién ofrecerle»</b> para ver a quién sumarle productos.", "<b>«Cómo vas contra tus compañeros»</b> te muestra el ranking del grupo."]},
{i:"⭐", t:"Tus puntos", si:function(){ return !!(aydV() && aydV().pts); }, p:["El botón <b>⭐</b> de arriba muestra tus puntos del mes y la meta; la barrita es cuánto llevás.", "Tocalo para ver de dónde sale cada punto."]},
{i:"🛒", t:"Faltantes que vio el repositor", si:function(){ return !!aydV(); }, p:["En <b>«Faltantes en tus clientes»</b> está lo que el repositor encontró faltando en la góndola: es venta esperando.", "Cuando se lo vendés, tocá <b>«✔ Ya se lo vendí»</b> en ese producto.", "<b>«Abrir el cliente»</b> te lleva a su ficha; <b>«Verlos en pantalla completa»</b> los muestra todos juntos."]},
{i:"🟡", t:"Faltantes (rojo) y queda poco (amarillo)", si:function(){ return !!aydV(); }, p:["Arriba de tu ruta hay dos franjas: <b>roja</b> con los faltantes y <b>amarilla</b> con lo que <b>queda poco</b> en la góndola, que marcó el repositor.", "Tocá una franja: se abre la pantalla con dos solapas, <b>🛒 Faltan</b> y <b>🟡 Queda poco</b>.", "Lo amarillo todavía no falta: es para ofrecerlo antes de que se termine.", "<b>«Abrir el cliente»</b> te lleva a su ficha. Adentro de la ficha también está, en rojo y en amarillo."]},
{i:"📒", t:"El catálogo y la lista en Excel", si:function(){ return aydF("catDat") && !!catDat(); }, p:["Tocá <b>📒 Catálogo</b>: están todos los productos con su foto y su precio. Arriba podés <b>buscar por nombre o código</b> y elegir la fábrica.", "<b>🖼 Mostrar fotos</b> las pasa grandes, para mostrarle al cliente; desde ahí se mandan por WhatsApp.", "<b>📄 PDF</b> arma el catálogo (o la fábrica elegida) para mandar.", "<b>📊 Lista en Excel</b> baja la lista de precios tal cual la carga la oficina: «Abrir / mandar» la abre con Excel o la manda por WhatsApp.", "<b>📣 Acciones</b> baja la planilla de acciones de tu zona, igual que la lista.", "<b>📥 Guardar fotos para sin señal</b>: tocalo una vez con wifi y el catálogo anda sin señal."], n:"Las fotos se guardan en el teléfono la primera vez que las ves: no se vuelven a bajar."},
{i:"📝", t:"Mandar el resumen del día", si:function(){ return !!aydV(); }, p:["Tildá <b>«Visitado»</b> en los clientes que pasaste y escribí las notas.", "Abajo de todo, tocá <b>«Copiar el resumen del día para mandar»</b>.", "Se arma solo con los visitados y las notas: mandalo por WhatsApp."]},
{i:"🛒", t:"Canal OFF: punteras, precios y fotos", si:function(){ return !!(aydY() && aydF("svOffTiene") && svOffTiene(aydV())); }, p:["Tocá el botón grande <b>🛒 Canal OFF</b>. El número rojo es lo que falta o lo que quedó sin mandar.", "Arriba está el aviso de lo que falta del mes.", "Debajo están <b>Punteras</b>, <b>Punteras pagadas</b>, <b>Precios</b> y <b>Fotos de tus clientes</b>.", "Cuando volvés de cualquiera de esas pantallas, regresás a Canal OFF. Para salir, <b>«← Volver a la ruta»</b>."]},
{i:"🟩", t:"Cargar la foto de una puntera", si:function(){ return aydF("punYo") && !!punYo(); }, p:["Tocá <b>🟩 Puntera</b> (si tenés los botones grandes: <b>🛒 Canal OFF</b> → <b>Punteras</b>).", "Elegí el cliente: buscalo por nombre o por número.", "Cargá las <b>3 fotos</b>: de frente y una de cada lado, con <b>📷 Sacar la foto</b> o <b>🖼 De la galería</b>.", "Si querés, escribí una nota (armado nuevo, mantenimiento…).", "Tocá <b>📤 Mandar la puntera</b>. Sale sola a la oficina; sin señal queda guardada y sale cuando vuelve."], n:"Las fotos tienen que ser del mismo mes que la factura de la puntera. El aviso <b>⏰</b> de arriba te dice cuántas faltan y hasta qué día."},
{i:"💰", t:"Punteras pagadas", si:function(){ return aydF("ppgChip") && !!ppgChip(); }, p:["Tocá <b>💰 Punteras pagadas</b>.", "Son los clientes a los que se les pagó la puntera: tiene que estar armada con Branca hasta la fecha que dice (30 días desde la factura).", "Si a alguno le falta la foto del mes, aparece en el aviso <b>⏰</b> con «Faltan»: cargala desde <b>🟩 Puntera</b>."]},
{i:"💲", t:"Relevamiento de precios", si:function(){ return !!(aydV() && aydV().pre); }, p:["Tocá <b>💲 Precios</b> (o <b>🛒 Canal OFF</b> → <b>Precios</b>).", "Te salen los comercios de la planilla de Branca que te tocan. Si tenés ruta por día, elegí el día arriba.", "En cada comercio cargá el precio de cada artículo y, si te la pide, la foto de la góndola.", "Tocá <b>«Mandar los precios»</b>. Si dice <b>⚠ sin salir</b>, se manda solo cuando haya señal."], n:"<b>«Por WhatsApp»</b> manda lo mismo como mensaje, por si el envío directo no anda. <b>«Borrar»</b> borra lo cargado en el teléfono: usalo solo si te equivocaste en todo."},
{i:"📷", t:"Fotos de tus clientes", si:function(){ return aydF("gonChip") && !!gonChip(aydV()); }, p:["Tocá <b>📷 Fotos de tus clientes</b>.", "Ves las fotos de góndola que mandaron los repositores de tus clientes.", "Filtrá por fábrica con los botones de arriba y tocá una foto para verla grande, bajarla o compartirla."]},
{i:"⏰", t:"El aviso de fin de mes", si:function(){ return aydF("avYo") && !!avYo(); }, p:["Hacia fin de mes aparece <b>⏰ Falta…</b> con las fotos de punteras y los precios que faltan, y la fecha límite.", "Tocá cada cliente de la lista, o <b>«Cargar la foto de la puntera»</b> / <b>«Ir a Precios»</b>.", "Lo que mandás se descuenta enseguida de la lista."]},
{i:"🏅", t:"Mi equipo (supervisores)", si:function(){ return !!(aydY() && aydY().sup); }, p:["Tocá <b>🏅 Mi equipo</b>. Abajo elegís: <b>Resumen</b>, <b>Reuniones</b>, <b>Capacitaciones</b>, <b>Coaching</b> y <b>Ruta</b>.", "<b>Resumen:</b> «Tu mes» y cómo venís con cada punto; «Sin respaldo» quiere decir que todavía no hay nada cargado.", "<b>Reunión:</b> elegí el tipo y la fecha, tocá los participantes, escribí las notas (o tocá 🎤 para dictar), grabala con 🎙 y agregá fotos, PDF o audio con <b>📎</b>.", "<b>Capacitación:</b> fecha, rubro, horas, tema, quién la dio y los asistentes. Tocá <b>«Guardar minuta»</b>.", "<b>Coaching:</b> cargá cada punto de venta, marcá OFF u ON y respondé SI / NO / N/A. Al final, la devolución.", "<b>Ruta:</b> elegí vendedor y día, marcá ✔ o ✗ en cada cliente y dejá el comentario."], n:"Todo sale solo a la oficina. Si quedó algo a medias, arriba aparece <b>«Seguir con el borrador»</b>. Si se cortó una grabación, <b>«Recuperarla»</b>."},
{i:"🎉", t:"Activaciones (cargarlas)", si:function(){ return aydF("actEs") && !!actEs(); }, p:["Tocá <b>🎉 Activaciones</b> y elegí <b>OFF</b> u <b>ON</b>.", "<b>➕ Anotar:</b> fecha, horario, dónde (elegí el cliente de la lista o escribí el lugar), tipo y nota.", "El día que la hacés, tocala y <b>✔ Marcar HECHA</b>: fotos, cómo fue y cuánta gente probó.", "Si no se hizo: <b>✗ No se hizo…</b> con el motivo; si se pasa a otra fecha, la nueva queda anotada sola.", "Si hiciste una sin anotarla: <b>✔ Cargar una que ya se hizo</b>."], n:"El tipo se escribe a mano y queda en la lista para las próximas. Lo que anotás lo ven los vendedores y la dirección. Una anotada no se borra."},
{i:"🎉", t:"Activaciones de Branca (ver)", si:function(){ return aydF("actEs") && !actEs() && (function(){ try{ return actVe(typeof elVend==='function'?elVend(quien):null); }catch(e){ return false; } })(); }, p:["Tocá <b>🎉 Activaciones</b> arriba.", "Elegí <b>OFF</b> u <b>ON</b>: arriba las próximas, abajo las que se hicieron.", "Tocá una para ver las fotos."], n:"Las que son en un cliente tuyo dicen <b>«tu cliente»</b>: pasá antes a reponer."},
{i:"✅", t:"Check ON en los bares", si:function(){ return aydF("svEsCon") && !!svEsCon(); }, p:["Tocá <b>🍸 Canal ON</b> → <b>✅ Check ON</b>.", "Elegí el bar de la lista.", "Respondé cada punto con <b>SI / NO / N/A</b> y si tiene exclusividad.", "Sacá las fotos de la <b>Carta</b> y la <b>Barra</b> (y el <b>POP pesado</b> si hay).", "Escribí las observaciones (o tocá 🎤 para dictar) y tocá <b>«Mandar check»</b>."], n:"Si le falta algo para estar completo, abajo te dice qué. Arriba ves cuántos bares hiciste en el mes."},
{i:"🎁", t:"Material POP", si:function(){ return aydF("popEs") && !!popEs(); }, p:["Entrá a <b>🎁 Material POP</b> (está en <b>Canal ON</b>, o en <b>Mi equipo</b> si no hacés Check ON).", "<b>📦 Me llevo material:</b> anotá lo que sacás del depósito. Queda «encima» tuyo.", "<b>🎁 Entregar:</b> elegí el cliente y qué le dejaste, con la cantidad.", "<b>🤝 Le doy material a…:</b> si se lo pasás a otra persona para que lo entregue.", "Si te sobró, anotá la devolución. Si el material no está en la lista, elegí <b>«✏️ Otro material»</b>."]},
{i:"💵", t:"Gastos de acciones (hielo, promotoras…)", si:function(){ return aydF("svGacEs") && !!svGacEs(); }, p:["Tocá <b>🍸 Canal ON</b> → <b>💵 Gastos</b>.", "Tocá <b>«➕ Cargar un gasto»</b>.", "Elegí qué se pagó (hielo, promotora, bartender, vasos, pago u otro), el bar o la acción, la fecha y el importe.", "Sacá la foto del comprobante con <b>📷 Sacar foto</b> o <b>🖼 De la galería</b>.", "Tocá <b>«Guardar y mandar»</b>. En la lista queda <b>✔ mandado</b>."], n:"Si te equivocaste, tocá el gasto en la lista, corregilo y guardalo de nuevo."},
{i:"📈", t:"Tablero, supervisión y Dirección", si:function(){ return typeof PAN !== "undefined" && !!PAN; }, p:["Arriba están las pestañas: <b>Mi cartera</b> (tus clientes) y <b>Supervisión</b> o <b>Tablero</b> (todo el equipo).", "Según lo que tengas, también <b>Tablero Branca</b>, <b>Branca Fábrica</b> y <b>Relevamientos</b>.", "En el tablero tocá un vendedor o un bloque para ver el detalle. Lo que ves es lo que publicó la oficina por última vez (dice «Datos al…»)."]},
{i:"📏", t:"Relevamiento de góndola", si:function(){ return typeof G !== "undefined" && !!G.rel; }, p:["Tocá <b>📏 Góndola</b>.", "Buscá el cliente como está en el sistema.", "Contá los frentes de cada marca con <b>−</b> y <b>+</b> (o escribí el número).", "Mandá el relevamiento al terminar."]},
{i:"📍", t:"Cómo llegar y guardar la ubicación", si:function(){ return typeof G !== "undefined" && !!G.pu; }, p:["Adentro del cliente, <b>🧭 Cómo llegar</b> abre el mapa con el camino.", "Si estás en el local, tocá <b>📍 Guardar ubicación de este cliente</b> y confirmá: la próxima vez el mapa te lleva a la puerta."]},
{i:"🗺", t:"Mi mapa: tus zonas de hoy y de mañana", si:function(){ return typeof zmChipV === "function" && !!zmChipV(); }, p:["Tocá <b>🗺 Mi mapa</b>, arriba.", "Arranca en <b>«Hoy»</b>: tus zonas y tus clientes del día. Tocá <b>«Mañana»</b> para ver los del día que sigue y programarte (el sábado muestra el lunes). Tocá el mismo botón otra vez para ver todos tus clientes.", "Salen tus clientes: los de tu ruta y los que te compraron. Los que compran solo a otro vendedor no salen aunque estén en tu zona.", "Si un cliente cambió de nombre y te sigue saliendo dos veces, avisá a la oficina."]},
{i:"🗺", t:"Tu ruta en el mapa", si:function(){ return aydF("miRutaDatos") && !!miRutaDatos(); }, p:["Tocá <b>🗺 Mi ruta de hoy</b>, arriba.", "Ves los clientes de hoy en el mapa y cuántos llevás hechos.", "<b>✕ Cerrar</b> para volver."]},
{i:"🏆", t:"Tu puntaje del mes (desde enero)", si:function(){ return !!aydV(); }, p:["Arriba está el botón <b>🏆</b> (por ejemplo «🏆 45/100»): es tu puntaje del mes con el esquema 2027.", "Tocalo: ves cada cosa que se mide, cuántos puntos llevás y qué te falta, y tu objetivo en pesos.", "<b>Venta</b> (95% del objetivo) y <b>visitas marcadas en G2K</b> en el local son obligatorias: sin una de las dos, ese mes cobrás solo la comisión.", "El 1 de cada mes arranca en 0 y se va llenando con lo que vendés, visitás y cargás."], n:"La nota «📄 Enero 2027» de arriba explica todo el esquema con ejemplos."},
{i:"📷", t:"Fotos y videos de tus clientes", si:function(){ return aydF("vfOn") && !!vfOn(); }, p:["Tocá <b>📷 Fotos</b> y elegí el cliente de tu ruta (o buscalo por nombre, número o dirección: están todos los de la empresa).", "Elegí <b>qué es</b>: Góndola, Exhibidor, Frente, Promo, <b>📱 Redes del cliente</b> (captura de lo que el local publica en sus redes) o <b>🎬 Video</b>.", "En góndola, exhibidor, promo y video, elegí <b>de qué fábrica</b> es (te salen las de tu zona). Las de <b>Branca</b> y las redes del cliente van al informe de Branca.", "Tocá <b>📷 Sacar foto</b> (o <b>🎬 Grabar video</b>), o elegí de la galería. Sale solo para la oficina.", "Arriba ves cuántos clientes llevás en la semana: son <b>20 por semana</b> de tu ruta, con foto de góndola o exhibidor."], n:"Las fotos para Branca ya no se mandan por WhatsApp: van solas al informe. Los videos, hasta 95 MB y mejor con WiFi."},
{i:"📵", t:"Si una foto no se puede leer", si:function(){ return aydF("vfOn") && !!vfOn(); }, p:["Si te sale el cartel rojo <b>«No se pudo leer esa foto»</b>, tocá <b>📷 Sacarla ahora con la cámara</b>: con la cámara no falla.", "Si te pasa seguido, en el teléfono: <b>Ajustes → Aplicaciones → Chrome → Permisos → Fotos y videos → «Permitir todo»</b>.", "Y en la <b>Galería → ☰ → Ajustes</b>: si dice «Liberar espacio» u «Optimizar almacenamiento», apagalo (deja las fotos solo en la nube y el teléfono no las puede leer).", "Si sigue pasando, mandale una captura del cartel a la oficina."], n:"A la oficina le llega el aviso solo, con el cliente y el día."},
{i:"🎯", t:"Perdidos a recuperar (enero y febrero)", si:function(){ return aydF("p27V") && !!p27V(); }, p:["Tocá <b>🎯 Perdidos</b>: es la lista de tus clientes que dejaron de comprar.", "Andá a verlos y marcá la visita en G2K estando en el local.", "En la app cargá el <b>motivo</b> (por qué no compra) desde el lugar.", "Cuenta si vuelve a comprar, o si tiene la visita en G2K y el motivo cargado antes de fin de mes."]},
{i:"⚠", t:"Clientes en riesgo y bajas", si:function(){ return aydF("b27V") && !!b27V(); }, p:["Tocá <b>⚠ Bajas</b>.", "<b>En riesgo:</b> llevan 45 días sin comprar. Es el momento de ir a buscarlos.", "<b>Baja:</b> 60 días sin comprar. Cargá el motivo (cerró, se mudó, compra a otro…): lo aprueba el supervisor.", "Una baja con motivo aprobado no te resta."]},
{i:"📍", t:"Supervisión de campo (supervisores)", si:function(){ return !!(aydY() && aydY().sup); }, p:["El lunes, en <b>Resumen</b>, la app propone a quién supervisar.", "En la calle, en cada cliente que visitan juntos, abrí la ficha de <b>Coaching</b> y tocá <b>📍 Estamos acá</b> en el local.", "El vendedor marca la visita en G2K como siempre.", "Vale cuando quedan <b>8 clientes o más</b> juntos ese día. En el Resumen ves «Supervisiones de campo» y, si una no vale, por qué."]},
{i:"✅", t:"Para aprobar (supervisores)", si:function(){ return !!(aydY() && aydY().sup); }, p:["En la pantalla principal tenés dos botones con el número en rojo: <b>📸 Fotos para aprobar</b> (solo las de <b>Branca</b> de los vendedores, y las redes del cliente) y <b>👥 Bajas para aprobar</b> (cada una con la foto del frente del local).", "Tocá la foto para verla grande. <b>✅</b> si sirve, <b>❌</b> si no: escribí el porqué, le llega al vendedor.", "<b>Nada se aprueba solo.</b> Lo que no mirás queda esperando: a los 2 días se pone amarillo y a los 3, rojo.", "Abajo, en «📷 Las otras fábricas», están las demás fotos de la semana: no se aprueban; si alguna está mal, tocá <b>🛠 Decirle qué cambiar</b>.", "Los perdidos entran solos. Vale lo que se decida primero, vos o la oficina."]},
{i:"📷", t:"Fotos para el informe OFF (supervisores)", si:function(){ return aydF("svOffEs") && !!svOffEs(); }, p:["Entrá a <b>🏅 Mi equipo</b> → <b>📷 Fotos OFF</b>.", "Tocá <b>➕ Cargar fotos de un cliente</b>.", "Elegí qué es: <b>Exhibición / góndola</b>, <b>Redes del cliente</b>, <b>Promo</b> o <b>Puntera</b>.", "Poné el cliente, sacá la foto o elegí fotos y videos de la galería, y tocá <b>Guardar y mandar</b>."], n:"Entran al informe Tienda Perfecta OFF de Branca, igual que las de los vendedores."},
{i:"📸", t:"Confirmar el informe OFF para Branca", si:function(){ return aydF("svInfEs") && !!svInfEs(); }, p:["Entrá a <b>🏅 Mi equipo</b> → <b>📸 Informe OFF</b>.", "Están las fotos del mes por cliente: las que mandan vendedores, repositores y supervisores. Arriba elegís ver <b>A revisar</b>, <b>Todas</b>, <b>Las que van</b> o <b>Las que no</b>.", "En cada foto tocá <b>✅ Va</b> o <b>❌ No</b>.", "Lo marcado sale solo a la oficina (o tocá <b>Mandar a la oficina</b>)."], n:"Las fotos nuevas aparecen cada vez que la oficina publica la app. Con ese informe la oficina arma el PowerPoint para Branca."},
{i:"📱", t:"Redes sociales del canal ON", si:function(){ return aydF("svRedEs") && !!svRedEs(); }, p:["Tocá <b>🍸 Canal ON</b> → <b>📱 Redes ON</b>.", "Tocá <b>➕ Cargar publicaciones de un cliente</b> y poné el bar.", "Tocá <b>🖼 Elegir de la galería</b> y marcá todas las capturas y videos de sus publicaciones (podés elegir muchas juntas).", "Tocá <b>Guardar y mandar</b>. Va directo al informe de redes del mes."], n:"Los videos, hasta 80 MB cada uno y mejor con WiFi."},
{i:"🛠", t:"Correcciones de tus fotos", si:function(){ return aydF("crMias") && crMias().length>0; }, p:["Si el jefe de los repositores ve algo mal en una foto tuya, te aparece arriba <b>🛠 Correcciones</b> (en rojo si hay abiertas).", "Tocalo: ves la foto, qué hay que corregir y quién lo marcó.", "Solucionalo en el cliente (o sacá la foto de nuevo) y tocá <b>✔ Ya lo solucioné</b>. Si querés, escribí qué hiciste.", "Le llega a él y a la oficina, que guarda el registro."]},
{i:"📷", t:"La nota «📷 Fotos 2027»", si:function(){ return aydF("nfNota") && !!nfNota(); }, p:["Arriba está el botón <b>📷 Fotos 2027</b>: es la nota con todo lo de las fotos desde enero (cómo se sacan, la fábrica, los videos y las correcciones).", "Se abre sola la primera vez; después la volvés a ver tocando ese botón."]},
{i:"🔤", t:"Letra más grande o más chica", si:function(){ return !!aydV() || (typeof PAN !== "undefined" && !!PAN); }, p:["Abajo de todo, en <b>«Tamaño de letra»</b>, elegí <b>Chica</b>, <b>Normal</b> o <b>Grande</b>.", "Queda guardado en ese teléfono."]},
{i:"📋", t:"Cómo sé si llegó a la oficina", si:function(){ return true; }, p:["Lo que mandás desde la app sale solo. Mientras no salió, aparece un aviso <b>⚠ … sin mandar</b> o <b>⏳</b>.", "Cuando el aviso desaparece, ya está en la oficina.", "En los gastos de acciones cada uno dice <b>✔ mandado</b>; las punteras y los precios se descuentan de la lista del aviso <b>⏰</b>."]},
{i:"📶", t:"Si no hay señal o algo falla", si:function(){ return true; }, p:["Podés cargar sin señal: queda guardado en el teléfono y sale solo cuando vuelve.", "Si ves <b>⚠ sin mandar</b>, cuando tengas señal tocá <b>«Mandar ahora»</b> o <b>«Reintentar ahora»</b>.", "Si algo no carga, cerrá la app del todo y abrila de nuevo con señal.", "Si sigue, mandale una captura a la oficina."]},
];
/* ===== EL TABLERO ====================================================
   La segunda forma de la app. 206 y 308 lo tienen como pestaña al lado de
   su cartera; 800 y 802 no tienen cartera y entran directo acá. */
var PAN = G.pan || null;
var VISTA = lsGet('rg_vista_' + (G.pre || 'x')) || '';
if(!VISTA) VISTA = (PAN && (!G.vs || !G.vs.length)) ? 'pan' : 'yo';
var TVI = 0;
var TVC = 0;
var VERIMP = lsGet('rg_verimp') !== '0';
function verVista(x){ VISTA = x; lsSet('rg_vista_' + (G.pre || 'x'), x); pintar(); window.scrollTo(0,0); }
function tvHayFalt(){ return !!((PAN.vs || []).filter(function(z){ return z.fg && z.fg.length; }).length); }
function tvIxFalt(){ return tvHayFalt() ? (PAN.vs.length + 1) : -1; }
function tvIxCai(){ return PAN.vs.length + (tvHayFalt() ? 2 : 1); }
function tvTot(){ return 1 + PAN.vs.length + (tvHayFalt() ? 1 : 0) + (pcaiTodos().length ? 1 : 0); }
function tvIr(i){ var n = tvTot(); TVI = ((i % n) + n) % n; TVC = 0; pintar(); window.scrollTo(0,0); }
function tvCai(i){ TVC = i; pintar(); window.scrollTo(0,0); }
function tvCaiIr(){ TVI = tvIxCai(); TVC = 0; verVista('tv'); }
function tvPg(i){ TVC = i; pintar(); window.scrollTo(0,0); }
function tvPfIr(i){ TVI = i; TVC = 0; verVista('tv'); }
function pmil(n){ return Math.round(Number(n)||0).toLocaleString('es-AR'); }
function psnt(t){ return String(t==null?'':t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,''); }
function plit(n){ n = Number(n)||0; return (Math.round(n*10)/10).toLocaleString('es-AR',{maximumFractionDigits:1}); }
function pvol(n,k){ return k==='CELUSAL' ? (Math.round(n*10)/10).toLocaleString('es-AR',{maximumFractionDigits:1})+' t' : pmil(n)+' cj'; }
function ppc(r,m){ if(!m) return 0; var p=Math.round(r/m*100); if(r<m&&p>=100) p=99; return p; }
function pbar(r,m){ var e=qest(r,m,PAN.frac||1); return '<div class="pbar"><i class="'+e[0]+'" style="width:'+Math.min(100,Math.max(0,ppc(r,m)))+'%"></i><em style="left:'+Math.min(99,Math.round((PAN.frac||1)*100))+'%"></em></div>'; }
function pcol(r,m){ return qest(r,m,PAN.frac||1)[1]; }
/* la línea de Branca abierta: lo que no tiene cuota igual se muestra, porque
   vender 1.443 L de Vittone sin cuota cargada es información, no un cero. */
function pbrch(b, pes){
  var par = [['Carpano',b.cr,b.cm],['Sernova (vodka)',b.vr,b.vm],['Vinos',b.vir,b.vim],
             ['Brancamenta',b.mr,b.mm],['Vittone',b.tr,b.tm],['Gin',b.gr,b.gm]];
  par = par.filter(function(x){ return x[1] || x[2]; });
  if(!par.length) return '';
  var h = '<div class="pgrid">';
  par.forEach(function(x){
    if(x[2]) h += '<div class="pmini"><div class="pmtop"><span>'+esc(x[0])+'</span><b class="'+pcol(x[1],x[2])+'">'+ppc(x[1],x[2])+'%</b></div>'
              + '<div class="pmval">'+plit(x[1])+' / '+plit(x[2])+' L</div>'+pbar(x[1],x[2])+'</div>';
    else h += '<div class="pmini psinq"><div class="pmtop"><span>'+esc(x[0])+'</span><b class="pgris">sin cuota</b></div>'
              + '<div class="pmval">vendió <b>'+plit(x[1])+' L</b></div></div>';
  });
  return h + '</div>';
}
function pfamch(fs, pes){
  if(!fs || !fs.length) return '';
  var h = '<div class="pgrid">';
  fs.forEach(function(r){
    h += '<div class="pmini"><div class="pmtop"><span>'+esc(r[1])+'</span><b class="'+pcol(r[3],r[2])+'">'+ppc(r[3],r[2])+'%</b></div>'
       + '<div class="pmval">'+pvol(r[3],r[0])+' / '+pvol(r[2],r[0])+(r[4]?' · '+r[4]+' cli':'')+(pes&&r[5]?' · <b>'+qshort(r[5])+'</b>':'')+'</div>'+pbar(r[3],r[2])+'</div>';
  });
  return h + '</div>';
}
/* barras de un mes por mes. Un solo color y el último resaltado: pintarlas
   con semáforo hacía parecer malo cualquier mes que no fuera el pico. */
function pcols(serie, fmt, cls){
  if(!serie || serie.length < 2) return '';
  var mx = 0; serie.forEach(function(z){ if(z[1] > mx) mx = z[1]; });
  if(!mx) return '';
  var h = '<div class="pcols '+(cls||'')+'">';
  serie.forEach(function(z, i){
    var alt = Math.max(4, Math.round(z[1]/mx*100));
    h += '<div class="pcol"><span class="pcv">'+fmt(z[1])+'</span><i class="'+(i===serie.length-1?'pazul pact':'pazul')+'" style="height:'+alt+'%"></i>'
       + '<span class="pcm">'+MESN[+z[0].slice(5,7)-1].slice(0,3)+'</span></div>';
  });
  return h + '</div>';
}
function pcaidos(x){
  if(!x.cai || !x.cai.length) return '';
  var h = '<details class="pdet"><summary>'+x.cai.length+' clientes caídos <span class="pgris">(más de '+x.dias+' días sin comprar)</span></summary><div class="plista">';
  x.cai.forEach(function(z){
    h += '<div class="pl"><span>'+esc(z[0])+(z[3]&&z[3].length?' <i>'+z[3].map(esc).join(' · ')+'</i>':'')+'</span><b>'+(z[1]?fmt(z[1])+'/mes · ':'')+z[2]+' d</b></div>';
  });
  return h + '</div></details>';
}
function pbranca(x){
  var b = x.b;
  if(!b.m && !b.r) return '<div class="pln pgris">Sin cuota de Branca.</div>';
  var h = '<div class="psub">FERNET BRANCA <b class="'+pcol(b.r,b.m)+'">'+ppc(b.r,b.m)+'%</b> — '+plit(b.r)+' de '+plit(b.m)+' L · le compraron '+b.cob+' clientes</div>'
        + pbar(b.r,b.m) + pbrch(b);
  if(x.bl && x.bl.length > 1) h += '<div class="psub">LITROS MES POR MES</div>' + pcols(x.bl, function(v){ return pmil(v/1000)+'k'; });
  if(x.bca && x.bca.length){
    h += '<details class="pdet"><summary>Dejaron de comprar Branca <b>'+x.bca.length+'</b></summary><div class="plista">';
    x.bca.forEach(function(z){ h += '<div class="pl"><span>'+esc(z[0])+'</span><b>'+(z[1]?fmt(z[1])+'/mes':'')+'</b></div>'; });
    h += '</div></details>';
  }
  return h;
}
function pvend(x, conImp){
  var h = '<details class="pv"><summary><span class="pvn">'+esc(x.nom)+'</span><span class="pvv">'+qshort(x.real)+'</span>'
        + '<span class="pvp '+pcol(x.real,x.meta)+'">'+ppc(x.real,x.meta)+'%</span></summary><div class="pvb">'+pbar(x.real,x.meta);
  h += '<div class="pln">Objetivo <b>'+qshort(x.meta)+'</b> · lleva <b>'+qshort(x.real)+'</b> · '
     + (x.meta > x.real ? ('le faltan <b>'+qshort(x.meta-x.real)+'</b>') : '<b>cumplido</b>') + '</div>';
  if(x.antDia > 0){
    var d1 = x.real - x.antDia;
    h += '<div class="pln">A esta altura de '+MESN[(x.antMes||1)-1]+' iba <b>'+qshort(x.antDia)+'</b> · <b class="'+(d1>=0?'moktxt':'mbadtxt')+'">'+(d1>=0?'+':'')+Math.round((x.real/x.antDia-1)*100)+'%</b></div>';
  } else if(x.ant > 0){
    var d2 = x.real - x.ant;
    h += '<div class="pln">El mes pasado cerró en <b>'+qshort(x.ant)+'</b> · <b class="'+(d2>=0?'moktxt':'mbadtxt')+'">'+(d2>=0?'+':'')+Math.round((x.real/x.ant-1)*100)+'%</b></div>';
  }
  if(conImp) h += '<div class="pln pgris">Impuesto interno <b>'+qshort(x.int)+'</b> · IVA <b>'+qshort(x.real*0.21)+'</b> · total <b>'+qshort(x.real+x.int+x.real*0.21)+'</b></div>';
  var alta = x.atr > x.cart*0.35;
  h += '<div class="pchips"><span class="pch">'+x.cart+' clientes</span><span class="pch">'+x.act+' compraron este mes</span>'
     + '<span class="pch'+(alta?' prj':'')+'">'+(alta?'⚠ ':'')+x.atr+' caídos</span><span class="pch'+(x.per>10?' prj':'')+'">'+x.per+' perdidos</span></div>';
  h += pbranca(x);
  var cel = x.f.filter(function(r){ return r[0]==='CELUSAL'; });
  var res = x.f.filter(function(r){ return r[0]!=='CELUSAL'; });
  if(cel.length) h += '<div class="psub">CELUSAL</div>' + pfamch(cel);
  if(res.length) h += '<div class="psub">EL RESTO DE LAS LÍNEAS</div>' + pfamch(res);
  h += pcaidos(x);
  return h + '</div></details>';
}
/* el ranking de UNA línea: es lo primero que mira el supervisor */
function pfila1(x, campo){
  var r, m, ex, val;
  if(campo === 'branca'){ r = x.b.r; m = x.b.m; ex = x.b.cob + ' cli'; val = plit(r) + ' L'; }
  else {
    var z = x.f.filter(function(q){ return q[0] === campo; })[0];
    if(!z) return '';
    r = z[3]; m = z[2]; ex = z[4] + ' cli'; val = pvol(r, campo);
  }
  if(!m && !r) return '';
  return '<div class="prow"><span class="prn">'+esc(x.nom)+'</span><span class="prv">'+val+'</span>'
       + '<span class="prp '+pcol(r,m)+'">'+(m?ppc(r,m)+'%':'s/c')+'</span></div>'
       + '<div class="prb">'+pbar(r,m)+'<span class="pre">'+ex+'</span></div>';
}
function prank(campo, tit, nota){
  var xs = PAN.vs.filter(function(x){
    return campo === 'branca' ? (x.b.m || x.b.r) : x.f.some(function(q){ return q[0] === campo; });
  });
  function k(x){
    if(campo === 'branca') return x.b.m ? -(x.b.r/x.b.m) : 0;
    var z = x.f.filter(function(q){ return q[0] === campo; })[0];
    return (z && z[2]) ? -(z[3]/z[2]) : 0;
  }
  xs = xs.slice().sort(function(a,b){ return k(a) - k(b); });
  var h = '<div class="pcard"><div class="pct">'+tit+'</div>' + (nota ? '<div class="phint">'+nota+'</div>' : '');
  xs.forEach(function(x){ h += pfila1(x, campo); });
  var hechos = {}; xs.forEach(function(x){ hechos[x.id] = 1; });
  var sin = PAN.vs.filter(function(x){ return !hechos[x.id]; });
  if(sin.length) h += '<div class="pal"><b>Sin cuota cargada</b><div>' + sin.map(function(x){ return esc(x.nom); }).join(' · ') + '</div></div>';
  return h + '</div>';
}
/* ---- el tablero de Branca (308) ---- */
function ppanBranca(){
  var T = PAN.tot, b = T.b;
  var h = '<div class="pcard ptot ' + (qest(b.r,b.m,PAN.frac||1)[0]==='mok'?'pok':qest(b.r,b.m,PAN.frac||1)[0]==='mwarn'?'pwa':'pba') + '">'
        + '<div class="pctop"><span class="pct">Fernet Branca — la preventa</span><span class="pcpc '+pcol(b.r,b.m)+'">'+ppc(b.r,b.m)+'%</span></div>'
        + '<div class="pbig">'+plit(b.r)+' L</div>'
        + '<div class="psb">de '+plit(b.m)+' L de cuota (la suma de estos vendedores) · le compraron <b>'+b.cob+'</b> clientes</div>'
        + pbar(b.r,b.m) + '</div>';
  h += '<div class="pcard"><div class="pct">Toda la línea</div>' + pbrch(b) + '</div>';
  if(PAN.lem && PAN.lem.length > 2){
    h += '<div class="pcard"><div class="pct">Litros de Branca de la empresa, mes por mes</div>'
       + '<div class="phint">Sacado artículo por artículo. Es dato exacto.</div>'
       + pcols(PAN.lem, function(v){ return pmil(v/1000)+'k'; }, 'pc21') + '</div>';
  }
  /* la alerta: los grandes que hace más de N días que no compran Branca */
  var al = [];
  PAN.vs.forEach(function(x){ (x.bcli||[]).forEach(function(z){
    if(z[3] !== null && z[3] > PAN.dias) al.push([z[0], z[5], z[3], z[2], x.nom, z[4]]);
  }); });
  al.sort(function(a,b){ return b[1] - a[1]; });
  if(al.length){
    h += '<div class="pcard prjc"><div class="pct">⚠ No compran Branca hace más de '+PAN.dias+' días</div>'
       + '<div class="phint">'+al.length+' clientes. Los más grandes primero.</div>';
    al.slice(0,25).forEach(function(z){
      h += '<div class="prow"><span class="prn">'+esc(z[0])+'<i> · '+esc(z[4])+'</i></span><span class="prv mbadtxt"><b>'+z[2]+' d</b></span></div>'
         + '<div class="prs">'+(z[1]?fmt(z[1])+'/mes':'sin venta')+' · última Branca '+fcorta(z[3])+(z[5]&&z[5].length?' · llevaba '+z[5].map(function(k){return SUBN[k]||k;}).join(', '):'')+'</div>';
    });
    h += '</div>';
  }
  /* los que compran sólo Fernet: ahí está el Carpano y el Sernova que falta colocar */
  var solo = [];
  PAN.vs.forEach(function(x){ (x.bcli||[]).forEach(function(z){
    var tiene = (z[4]||[]).some(function(k){ return SUBLIN[k]; });
    if(!tiene) solo.push([z[0], z[1], z[5], x.nom]);
  }); });
  solo.sort(function(a,b){ return (b[1]-a[1]) || (b[2]-a[2]); });
  if(solo.length){
    h += '<div class="pcard"><div class="pct">Compran sólo Fernet y nada más de la línea</div>'
       + '<div class="phint">'+solo.length+' clientes. Acá está el Carpano, el Sernova y los vinos que faltan colocar.</div>';
    solo.slice(0,20).forEach(function(z){
      h += '<div class="prow"><span class="prn">'+esc(z[0])+'<i> · '+esc(z[3])+'</i></span><span class="prv">'+(z[1]?plit(z[1])+' L':'sin Branca este mes')+'</span></div>'
         + (z[2] ? '<div class="prs">'+fmt(z[2])+'/mes en total</div>' : '');
    });
    h += '</div>';
  }
  /* los que compraban y dejaron */
  var cai = [];
  PAN.vs.forEach(function(x){ (x.bca||[]).forEach(function(z){ cai.push([z[0], z[1], x.nom]); }); });
  cai.sort(function(a,b){ return b[1] - a[1]; });
  if(cai.length){
    h += '<div class="pcard prjc"><div class="pct">Compraban Branca y dejaron de comprar</div>'
       + '<div class="phint">'+cai.length+' clientes en toda la preventa.</div><div class="plista">';
    cai.slice(0,30).forEach(function(z){ h += '<div class="pl"><span>'+esc(z[0])+' <i>· '+esc(z[2])+'</i></span><b>'+(z[1]?fmt(z[1])+'/mes':'')+'</b></div>'; });
    h += '</div></div>';
  }
  h += '<div class="pcard"><div class="pct">Cómo va cada vendedor</div>';
  var conB = PAN.vs.filter(function(x){ return x.b.m; }).slice().sort(function(a,b){ return (b.b.r/b.b.m) - (a.b.r/a.b.m); });
  conB.forEach(function(x){
    h += '<details class="pv"><summary><span class="pvn">'+esc(x.nom)+'</span><span class="pvv">'+plit(x.b.r)+' L</span>'
       + '<span class="pvp '+pcol(x.b.r,x.b.m)+'">'+ppc(x.b.r,x.b.m)+'%</span></summary><div class="pvb">'+pbar(x.b.r,x.b.m)
       + '<div class="pln">Cuota <b>'+plit(x.b.m)+' L</b> · lleva <b>'+plit(x.b.r)+' L</b> · le compraron <b>'+x.b.cob+'</b> clientes</div>'
       + pbrch(x.b);
    if(x.bl && x.bl.length > 1) h += '<div class="psub">SUS LITROS MES POR MES</div>' + pcols(x.bl, function(v){ return pmil(v/1000)+'k'; });
    var act = (x.bcli||[]).filter(function(z){ return z[1]; });
    if(act.length){
      h += '<details class="pdet pok"><summary>Le compraron Branca este mes <b>'+act.length+'</b></summary><div class="plista">';
      act.slice(0,25).forEach(function(z){ h += '<div class="pl"><span>'+esc(z[0])+'</span><b>'+plit(z[1])+' L</b></div>'; });
      h += '</div></details>';
    }
    var vie = (x.bcli||[]).filter(function(z){ return z[3] !== null && z[3] > PAN.dias; })
                          .sort(function(a,b){ return b[5]-a[5]; });
    if(vie.length){
      h += '<details class="pdet"><summary>⚠ Sin Branca hace +'+PAN.dias+' días <b>'+vie.length+'</b></summary><div class="plista">';
      vie.slice(0,25).forEach(function(z){ h += '<div class="pl"><span>'+esc(z[0])+'</span><b>'+(z[5]?fmt(z[5])+' · ':'')+z[3]+' d</b></div>'; });
      h += '</div></details>';
    }
    h += '</div></details>';
  });
  var sinB = PAN.vs.filter(function(x){ return !x.b.m; });
  if(sinB.length) h += '<div class="pal"><b>Sin cuota de Branca cargada</b><div>'+sinB.map(function(x){return esc(x.nom);}).join(' · ')+'</div></div>';
  return h + '</div>';
}
/* ---- la cuenta propia del supervisor ---- */
function ppanCuenta(){
  var t = PAN.cta;
  if(!t) return '';
  var h = '<div class="pcard ptot pok"><div class="pctop"><span class="pct">'+esc(t.c)+'</span></div>'
        + '<div class="pbig">'+plit(t.L)+' L</div>'
        + '<div class="psb">de Branca'+(t.Lmes?' en '+MESN[+t.Lmes.slice(5,7)-1]:'')+' · '+t.v+' compras en el año</div>'
        + '<div class="pcmp">Última compra <b>'+fcorta(t.u)+'</b></div></div>';
  if(t.subs && t.subs.length){
    var tot = 0; t.subs.forEach(function(z){ tot += z[1]; });
    h += '<div class="pcard"><div class="pct">Litros, línea por línea</div>';
    t.subs.forEach(function(z){
      var p = tot ? Math.round(z[1]/tot*100) : 0;
      h += '<div class="prow"><span class="prn">'+esc(z[0])+'</span><span class="prv">'+plit(z[1])+' L</span><span class="prp pgris">'+p+'%</span></div>'
         + '<div class="pbar"><i class="pazul pact" style="width:'+Math.max(2,p)+'%"></i></div>';
    });
    h += '</div>';
  }
  if(t.bl && t.bl.length > 1){
    h += '<div class="pcard"><div class="pct">Mes por mes, en litros</div>' + pcols(t.bl, function(v){ return pmil(v/1000)+'k'; }) + '</div>';
  }
  if(t.arts && t.arts.length){
    h += '<div class="pcard"><div class="pct">Artículos de Branca que lleva</div>';
    t.arts.forEach(function(z){
      var c = z[4] > 45 ? 'mbadtxt' : z[4] > 21 ? 'mwarntxt' : 'moktxt';
      h += '<div class="prow"><span class="prn">'+esc(z[0])+'</span><span class="prv">'+pmil(z[1])+' un.</span></div>'
         + '<div class="prs">'+(z[2]?(SUBN[z[2]]||z[2])+' · ':'')+'última <b class="'+c+'">'+fcorta(z[3])+'</b>'+(z[4]!==null?' · hace '+z[4]+' d':'')+'</div>';
    });
    h += '</div>';
  }
  if((t.cayo && t.cayo.length) || (t.nuevo && t.nuevo.length)){
    h += '<div class="pcard"><div class="pct">Qué cambió en los últimos tres meses</div>';
    if(t.cayo.length) h += '<div class="pal"><b class="mbadtxt">Dejó de llevar ('+t.cayo.length+')</b><div>'+t.cayo.map(esc).join(' · ')+'</div></div>';
    if(t.nuevo.length) h += '<div class="pal"><b class="moktxt">Empezó a llevar ('+t.nuevo.length+')</b><div>'+t.nuevo.map(esc).join(' · ')+'</div></div>';
    h += '</div>';
  }
  if(t.sug && t.sug.length){
    h += '<div class="pcard"><div class="pct">Lo que habría que reponerle</div>';
    t.sug.forEach(function(z){ h += '<div class="prow"><span class="prn">'+esc(z[0])+'</span><span class="prv">'+fmt(z[2])+'</span></div><div class="prs">'+plit(z[1])+' unidades de reposición</div>'; });
    h += '</div>';
  }
  return h;
}
var SUBN = {branca:'Fernet', menta:'Brancamenta', carpano:'Carpano', vodka:'Sernova',
            vinos:'Vinos', vittone:'Vittone', gin:'Gin', sambuca:'Sambuca',
            candolini:'Candolini', strega:'Strega', borghetti:'Borghetti',
            puntemes:'Punt e Mes', fabre:'Vinos Fabre', antica:'Antica Formula'};
var SUBLIN = {carpano:1, vodka:1, vinos:1, menta:1, vittone:1, gin:1};
/* el recuadro grande de facturación. El desglose de IVA e impuesto interno
   sólo lo lleva el archivo de los dueños: a ningún vendedor le viaja. */
function ppanTotal(tit, sub){
  var T = PAN.tot, e = qest(T.real, T.meta, PAN.frac||1);
  var fr = e[0]==='mok' ? 'Van bien.' : e[0]==='mwarn' ? 'Van un poco abajo.' : 'Van atrasados.';
  var h = '<div class="pcard ptot ' + (e[0]==='mok'?'pok':e[0]==='mwarn'?'pwa':'pba') + '">'
        + '<div class="pctop"><span class="pct">'+tit+'</span><span class="pcpc '+e[1]+'">'+ppc(T.real,T.meta)+'%</span></div>'
        + '<div class="pbig">'+qshort(T.real)+'</div>'
        + '<div class="psb">de '+qshort(T.meta)+' de objetivo · '+sub+'</div>'
        + pbar(T.real, T.meta)
        + '<div class="pfr"><b class="'+e[1]+'">'+fr+'</b> La rayita marca dónde tendrían que ir hoy.</div>';
  if(T.otros && T.otros.n){
    h += '<div class="potr">Este total es la facturaci\u00f3n <b>completa</b> de la empresa. Adem\u00e1s de los '+PAN.vs.length+' vendedores del tablero incluye '+esc(T.otros.noms.join(', '))+': '+qshort(T.otros.real)+'.</div>';
  }
  if(T.antDia > 0){
    var d = T.real - T.antDia;
    h += '<div class="pcmp">A esta altura del mes pasado iban <b>'+qshort(T.antDia)+'</b> · <b class="'+(d>=0?'moktxt':'mbadtxt')+'">'+(d>=0?'+':'')+Math.round((T.real/T.antDia-1)*100)+'%</b></div>';
  } else if(T.ant > 0){
    h += '<div class="pcmp">El mes pasado cerraron en <b>'+qshort(T.ant)+'</b> · llevan el <b>'+Math.round(T.real/T.ant*100)+'%</b> de eso</div>';
  }
  if(PAN.imp){
    var I = PAN.imp;
    h += '<div class="pimp">'
       + '<div class="pil"><span>Importe facturado (sin impuestos)</span><b>'+qshort(I.base)+'</b></div>'
       + '<div class="pil"><span>+ Impuesto interno (Branca)</span><b>'+qshort(I.int)+'</b></div>'
       + '<div class="pil"><span>+ IVA 21%</span><b>'+qshort(I.iva)+'</b></div>'
       + '<div class="pil pit"><span>TOTAL DE PLATA</span><b>'+qshort(I.tot)+'</b></div>'
       + '<div class="pinota">El IVA se calcula sobre el importe, sin el interno; el interno va aparte. Este cuadro sale solamente acá.</div>'
       + '</div>';
  }
  if(PAN.vfab && PAN.vfab.l && PAN.vfab.l.length){
    var VF = PAN.vfab, TV = 0;
    function vfTot(x){ return x.b + Math.round(x.b * 0.21) + x.ii; }
    VF.l.forEach(function(x){ TV += vfTot(x); });
    h += '<button class="pbtn" id="vfBtn" style="margin-top:10px" onclick="ppanVfVer()">' + (VF_AB ? 'Ocultar la venta por fábrica' : 'Ver la venta por fábrica') + '</button>';
    h += '<div id="vfFams" style="display:' + (VF_AB ? 'block' : 'none') + ';margin-top:8px">';
    VF.l.forEach(function(x){
      var tx = vfTot(x), p2 = TV ? Math.round(tx / TV * 100) : 0;
      h += '<div class="prow"><span class="prn">' + esc(x.f)
         + '<i style="display:block;font-style:normal;opacity:.65;font-size:11.5px;white-space:normal">sin IVA ' + qshort(x.b) + (x.ii > 0 ? ' + IVA ' + qshort(Math.round(x.b * 0.21)) + ' + interno ' + qshort(x.ii) : '') + '</i>'
         + '</span><span class="prv"><b>' + qshort(tx) + '</b> <i>' + p2 + '%</i></span></div>';
    });
    h += '<div class="potr" style="margin-top:6px">Venta del mes' + (VF.hasta ? ' al ' + pstkFecha(VF.hasta) : '') + ' <b>con IVA</b> (21% sobre lo facturado) y Branca con su <b>impuesto interno</b> sumado. Abajo de cada fábrica, lo facturado sin IVA. Todo suma el <b>total de plata</b> de arriba (' + qshort(TV) + ') y el % es sobre ese total.'
       + (VF.dif ? ' Hay ' + qshort(Math.abs(VF.dif)) + ' de la facturación que no está abierta por fábrica.' : '') + '</div>';
    h += '</div>';
  }
  return h + '</div>';
}
var VF_AB = 0;
function ppanVfVer(){
  VF_AB = VF_AB ? 0 : 1;
  var e = document.getElementById('vfFams'), b = document.getElementById('vfBtn');
  if(e) e.style.display = VF_AB ? 'block' : 'none';
  if(b) b.textContent = VF_AB ? 'Ocultar la venta por fábrica' : 'Ver la venta por fábrica';
}
/* el stock en pesos, solo en la hoja de direccion. El importe del listado
   es COSTO DE REPOSICION; el interno se muestra aparte, no se resta. */
var STK_AB = 0;
function pstkFecha(f){
  var s = String(f || ''); if(s.length < 10) return s;
  return s.slice(8,10) + '/' + s.slice(5,7) + '/' + s.slice(2,4);
}
function pstkPc(n){ return String(Math.round(n * 10) / 10).replace('.', ','); }
function ppanStkVer(){
  STK_AB = STK_AB ? 0 : 1;
  var e = document.getElementById('stkFams'), b = document.getElementById('stkBtn');
  if(e) e.style.display = STK_AB ? 'block' : 'none';
  if(b) b.textContent = STK_AB ? 'Ocultar el detalle por fábrica' : 'Ver fábrica por fábrica';
}
function ppanStock(){
  var S = PAN.stk;
  if(!S || !S.tot) return '';
  var pct = S.tot ? (S.int / S.tot * 100) : 0;
  var h = '<div class="pcard pazulc"><div class="pct">STOCK EN EL DEPÓSITO</div>'
        + '<div class="pbig">' + qshort(S.tot + S.int) + '</div>'
        + '<div class="psb">mercadería a costo + impuesto interno ya pagado · al ' + pstkFecha(S.fecha) + ' · ' + pmil(S.arts) + ' artículos, ' + pmil(S.un) + ' unidades</div>';
  h += '<div class="pimp">'
     + '<div class="pil"><span>Mercadería, a costo (sin IVA ni interno)</span><b>' + qshort(S.tot) + '</b></div>'
     + '<div class="pil"><span>+ Impuesto interno ya pagado (Branca)</span><b>' + qshort(S.int) + '</b></div>'
     + '<div class="pil pit"><span>PLATA PARADA EN EL DEPÓSITO</span><b>' + qshort(S.tot + S.int) + '</b></div>'
     + '<div class="pinota">El costo del listado de stock no trae el impuesto interno: se pagó aparte y se recupera recién al vender. '
     + (S.ifue === 'facturas' ? 'Sale de la lista de Branca vigente al día del stock, ajustada a lo que se facturó de verdad en ' + esc(S.imes) + ' (' + Math.round(S.ifac * 100) + '% de la lista). ' : 'Sale de la lista de Branca vigente al día del stock. ')
     + 'Este cuadro sale solamente acá.</div>'
     + '</div>';
  if(S.neg) h += '<div class="potr">Hay <b>' + S.neg + '</b> artículo(s) con stock en negativo' + (S.negImp ? ' (restan ' + qshort(-S.negImp) + ')' : '') + '. No es un error del teléfono: viene así en el listado.</div>';
  if(S.sinFam > 0) h += '<div class="potr">' + qshort(S.sinFam) + ' es de artículos sin fábrica cargada, así que no figuran en el detalle de abajo.</div>';
  h += '<button class="pbtn" id="stkBtn" onclick="ppanStkVer()">Ver fábrica por fábrica</button>';
  h += '<div id="stkFams" style="display:none;margin-top:8px">';
  var TT = (S.tot || 0) + (S.int || 0);
  S.fams.forEach(function(x){
    var tx = (x.i || 0) + (x.ii > 0 ? x.ii : 0);
    var p2 = TT ? Math.round(tx / TT * 100) : 0;
    h += '<div class="prow"><span class="prn">' + esc(x.f)
       + '<i style="display:block;font-style:normal;opacity:.65;font-size:11.5px;white-space:normal">'
       + x.n + ' artículos' + (x.ii > 0 ? (' · mercadería ' + qshort(x.i) + ' + interno ' + qshort(x.ii)) : '') + '</i></span>'
       + '<span class="prv"><b>' + qshort(tx) + '</b> <i>' + p2 + '%</i></span></div>';
  });
  h += '<div class="potr" style="margin-top:6px">Cada fábrica va con su impuesto interno sumado, y el % es sobre la plata parada total (' + qshort(TT) + ').</div>';
  h += '</div></div>';
  return h;
}
var PFL = 'l';
function pflVer(k){ PFL = k; pintar(); }
function pfl100(l, km){ return (km > 0 && l > 0) ? (l * 100 / km).toFixed(1) : '—'; }
function ppanTanques(){
  var Q = PAN.flt && PAN.flt.tq;
  if(!Q || !Q.t) return '';
  var h = '<div class="pcard"><div class="pct">GASOIL EN LOS TANQUES</div><div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:6px">';
  Q.t.forEach(function(t){
    h += '<div style="flex:1;min-width:120px;border:1px solid #dde3ea;border-radius:10px;padding:8px"><div style="font-size:11px;color:#5b6b7a;text-transform:uppercase">Tanque ' + esc(t[0]) + '</div>'
       + '<div style="font-size:22px;font-weight:800;color:' + (t[1] !== null && t[1] < 0 ? '#b4342a' : '#0e5a9b') + '">' + (t[1] === null ? '—' : pmil(t[1]) + ' L') + '</div>'
       + '<div style="font-size:12px;color:#5b6b7a">' + (t[2] ? 'control ' + fcorta(t[2]) + (t[3] ? ' · ' + esc(t[3]) : '') : 'sin controlar') + '</div></div>';
  });
  h += '<div style="flex:1;min-width:120px;border:1px solid #dde3ea;border-radius:10px;padding:8px;background:#f4f8fc"><div style="font-size:11px;color:#5b6b7a;text-transform:uppercase">Total</div>'
     + '<div style="font-size:22px;font-weight:800">' + pmil(Q.tot) + ' L</div><div style="font-size:12px;color:#5b6b7a">los dos tanques</div></div>';
  return h + '</div></div>';
}
function ppanCamp(){
  var C = PAN.camp; if(!C || !C.length) return '';
  var h = '<div class="pcard"><div class="pct">CAMPAÑAS DEL MES</div>'
        + '<div class="phint">Tocá cada campaña para ver cómo viene cada vendedor, del que más lleva al que menos. Verde va en ritmo, amarillo un poco atrás, rojo atrasado. ✓ ya cumplió.</div>';
  C.forEach(function(c){
    var ok = 0, va = 0, at = 0;
    c.vs.forEach(function(x){ if(x.ok) ok++; else if(x.e === 'ok') va++; else at++; });
    h += '<details class="pdet"><summary><b>' + esc(c.n) + '</b> <span class="pgris">' + (c.pe ? 'arranca el ' + c.d1 + ' · ' + c.vs.length + ' vendedores' : ok + ' de ' + c.vs.length + ' cumplieron · ' + (c.qd ? 'quedan ' + c.qd + ' días' : 'termina hoy')) + '</span></summary>';
    if(c.pe) h += '<div class="pln pgris">Arranca el ' + c.d1 + ' y va hasta el ' + c.d2 + '. Todavía no cuenta nada: abajo, la meta de cada uno.</div>';
    else h += '<div class="pln"><b>' + ok + '</b> de ' + c.vs.length + ' ya cumplieron · <b>' + va + '</b> van en ritmo · <b>' + at + '</b> atrasados</div>'
           + '<div class="pln pgris">A hoy hay que llevar el ' + c.rit + '% · termina el ' + c.d2 + '</div>';
    if(c.pr) h += '<div class="pln"><b>Premio:</b> ' + esc(c.pr) + '</div>';
    if(c.m2t) h += '<div class="pln pgris">Para cobrar, además, un mínimo de <b>' + esc(c.m2t) + '</b>.</div>';
    c.vs.forEach(function(x){
      var t = x.e === 'ok' ? 'mok' : (x.e === 'warn' ? 'mwarn' : 'mbad');
      h += '<div style="padding:7px 0 4px;border-top:1px solid #eef1f4">'
         + '<div style="display:flex;justify-content:space-between;gap:8px"><span><b>' + esc(x.n) + '</b>' + (x.ok ? ' ✓' : '') + '</span>'
         + (c.pe ? '' : '<b class="' + t + 'txt">' + x.p + '%</b>') + '</div>'
         + '<div class="pgris" style="font-size:13px">' + (c.pe ? 'meta ' + esc(x.mt) : esc(x.rt) + ' de ' + esc(x.mt))
         + (c.m2t && !c.pe ? ' · ' + esc(x.r2t) + (x.ok2 ? ' ✓' : ' (falta para el mínimo)') : '') + '</div>'
         + (c.pe ? '' : '<div class="pbar"><i class="' + t + '" style="width:' + Math.min(100, Math.max(0, x.p)) + '%"></i><em style="left:' + Math.min(99, c.rit) + '%"></em></div>')
         + '</div>';
    });
    if(c.bo && c.bo.m){ var b = c.bo;
      h += '<div style="margin-top:8px;padding:8px 10px;border-left:4px solid #d9a021;background:#fff8e6;border-radius:8px;font-size:13.5px"><b>BONO DEL GRUPO</b>' + (c.bn ? ' — ' + esc(c.bn) : '') + '<br>'
         + (c.pe ? 'Si entre todos juntan <b>' + pmil(b.m) + '</b> cajas, se agregan <b>' + fmt(b.mo) + '</b> a repartir entre los que lleguen.'
            : 'Entre todos llevan <b>' + pmil(b.t) + '</b> de <b>' + pmil(b.m) + '</b> cajas' + (b.ll ? '. <b>Ya está</b>: ' + fmt(b.mo) + ' entre los ' + b.n + ' que llegaron.' : '. Faltan <b>' + pmil(b.fa) + '</b> cajas para destrabar ' + fmt(b.mo) + '.'))
         + '</div>'; }
    h += '</details>';
  });
  return h + '</div>';
}
/* v280: lo del campo para dirección (Martín y los otros dos 800): gastos y presupuestos */
var PCAM = 0;
function pcamPlata(v){ return '$ ' + Math.round(Number(v) || 0).toLocaleString('es-AR'); }
function ppanCampo(){
  var C = PAN.cam;
  if(!C) return '';
  var M = C.ms || [], m = M[PCAM] || M[0];
  var h = '<div class="pcard"><div class="pct">🐄 CAMPO</div>';
  if(m){
    h += '<div class="psb">Gastos del campo · ' + esc(m.m.slice(5) + '/' + m.m.slice(0, 4)) + ' · <b>' + pcamPlata(m.t) + '</b></div>';
    h += '<div class="tabs" style="margin:6px 0 8px">' + M.map(function(x, i){ return '<button class="tab' + (i === PCAM ? ' act' : '') + '" onclick="PCAM=' + i + ';pintar()">' + esc(x.m.slice(5) + '/' + x.m.slice(2, 4)) + '</button>'; }).join('') + '</div>';
    if(m.e && m.e.length > 1) h += '<div class="phint">' + m.e.map(function(x){ return esc(x[0]) + ': <b>' + pcamPlata(x[1]) + '</b>'; }).join(' · ') + '</div>';
    if(m.r && m.r.length) h += m.r.map(function(x){ var p = m.t ? x[1] / m.t * 100 : 0;
      return '<div style="display:flex;align-items:center;gap:8px;font-size:14px;margin:3px 0"><span style="flex:0 0 46%">' + esc(x[0]) + '</span><span style="flex:1;background:#e9eef3;border-radius:4px;height:9px"><span style="display:block;height:9px;border-radius:4px;background:#2f6b3a;width:' + p.toFixed(1) + '%"></span></span><b style="flex:0 0 auto">' + pcamPlata(x[1]) + '</b></div>'; }).join('');
    else h += '<div class="phint">Sin gastos cargados este mes.</div>';
  }
  if(C.ul && C.ul.length){
    h += '<details style="margin-top:8px"><summary style="cursor:pointer;font-weight:700">Lo último que cargaron (' + C.ul.length + ')</summary>'
      + C.ul.map(function(g){ return '<div style="padding:5px 0;border-top:1px solid #eef1f4;font-size:14px"><b>' + pcamPlata(g[4]) + '</b> · ' + esc(g[2]) + (g[3] ? ' · ' + esc(g[3]) : '')
        + '<div class="phint" style="margin:0">' + esc(g[0].slice(8, 10) + '/' + g[0].slice(5, 7)) + ' · ' + esc(g[1]) + ' · cargó ' + esc(g[5]) + '</div></div>'; }).join('') + '</details>';
  }
  if(C.ped && C.ped.length){
    h += '<div class="pct" style="margin-top:12px">PRESUPUESTOS</div>';
    C.ped.forEach(function(P){
      h += '<div style="padding:7px 0;border-top:1px solid #eef1f4;font-size:14px">' + (P.k === 'm' ? '🔧 ' : '🐄 ') + '<b>Pedido ' + esc(P.c) + '</b> · ' + esc(P.f.slice(8, 10) + '/' + P.f.slice(5, 7)) + ' · ' + P.n + ' productos' + (P.nota ? ' · ' + esc(P.nota) : '')
        + (P.r.length ? '<div>' + P.r.map(function(r){ return esc(r[0]) + ' <b>' + pcamPlata(r[1]) + '</b>' + (r[2] < P.n ? ' <span class="phint" style="display:inline">(' + r[2] + ' de ' + P.n + ')</span>' : ''); }).join(' · ') + '</div>'
                      + '<div style="color:#1f6b3b">Cada cosa al más barato: <b>' + pcamPlata(P.m) + '</b></div>'
                      : '<div class="phint" style="margin:0">Todavía sin respuestas.</div>')
        + (P.dec ? '<div style="color:#1f6b3b;font-weight:700">✔ ' + esc(P.dec) + '</div>' : '') + '</div>';
    });
  }
  return h + '<div class="phint">Lo cargan el veterinario y Fredi desde el teléfono. El detalle, con las fotos de los tickets, está en la computadora, en la pestaña Campo.</div></div>';
}

function ppanFlota(){
  var F = PAN.flt;
  if(!F || !F.vs || !F.vs.length) return ppanTanques();
  var ROT = {l:'Litros', km:'Kilómetros', c:'Litros cada 100 km'};
  var h = ppanTanques() + '<div class="pcard"><div class="pct">GASOIL DE LA FLOTA, CAMIÓN POR CAMIÓN</div>'
        + '<div class="psb">últimos 12 meses · ' + pmil(F.l) + ' litros · ' + pmil(F.k) + ' km · '
        + pfl100(F.lk, F.k) + ' litros cada 100 km</div>';
  h += '<div class="phint">Lo que gasta cada uno en litros y en kilómetros. La plata de la flota se mira en la computadora, no viaja al teléfono.</div>';
  h += '<div class="tabs" style="margin:6px 0 8px">'
     + ['l','km','c'].map(function(k){ return '<button class="tab'+(PFL===k?' act':'')+'" onclick="pflVer(\''+k+'\')">'+ROT[k]+'</button>'; }).join('')
     + '</div>';
  F.vs.forEach(function(x){
    var cab = PFL === 'l'  ? pmil(x.l) + ' L'
            : PFL === 'km' ? (x.sk ? 'no lleva km' : pmil(x.k) + ' km')
            :                (x.sk ? 'no lleva km' : pfl100(x.lk, x.k) + ' L/100');
    var se = x.s.map(function(z){
      return [z[0], PFL === 'l' ? z[1] : PFL === 'km' ? z[2] : (z[2] > 0 && z[3] > 0 ? Math.round(z[3] * 1000 / z[2]) / 10 : 0)];
    });
    h += '<details class="pdet"><summary>' + esc(x.n) + ' <span class="pgris">' + cab + '</span></summary>'
       + '<div class="pln pgris">' + pmil(x.l) + ' litros' + (x.sk ? '' : (' · ' + pmil(x.k) + ' km · ' + pfl100(x.lk, x.k) + ' litros cada 100')) + '</div>'
       + (pcols(se, function(v){ return PFL === 'c' ? String(v).replace('.', ',') : pmil(v); }, 'pc21')
          || '<div class="pln pgris">Un solo mes con datos: no hay con qué comparar todavía.</div>')
       + '</details>';
  });
  h += '</div>';
  return h;
}
function ppanAlertas(){
  var xs = PAN.vs.slice();
  var ab = xs.filter(function(x){ return x.meta; }).sort(function(a,b){ return (a.real/a.meta) - (b.real/b.meta); }).slice(0,3);
  var at = xs.slice().sort(function(a,b){ return b.atr - a.atr; }).slice(0,3);
  var pe = xs.slice().sort(function(a,b){ return b.per - a.per; }).slice(0,3);
  return '<div class="pcard"><div class="pct">Lo que hay que mirar</div>'
    + '<div class="pal"><b>Los tres más abajo del objetivo</b><div>' + ab.map(function(x){ return esc(x.nom)+' <span class="mbadtxt">'+ppc(x.real,x.meta)+'%</span>'; }).join(' · ') + '</div></div>'
    + '<div class="pal"><b>Los que más clientes caídos tienen</b><div>' + at.map(function(x){ return esc(x.nom)+' <b>'+x.atr+'</b>'; }).join(' · ') + '</div></div>'
    + '<div class="pal"><b>Los que más clientes perdieron</b><div>' + pe.map(function(x){ return esc(x.nom)+' <b>'+x.per+'</b>'; }).join(' · ') + '</div></div>'
    + '</div>';
}
function ppanResto(){
  var T = PAN.tot;
  var ks = T.f.filter(function(z){ return z[0] !== 'CELUSAL'; })
               .sort(function(a,b){ return (a[2]?a[3]/a[2]:0) - (b[2]?b[3]/b[2]:0); });
  if(!ks.length) return '';
  var h = '<div class="pcard"><div class="pct">3º · El resto de las líneas</div>'
        + '<div class="phint">De la que peor viene a la que mejor. Tocá una para ver vendedor por vendedor.</div>';
  ks.forEach(function(z){
    h += '<details class="pv"><summary><span class="pvn">'+esc(z[1])+'</span><span class="pvv">'+pvol(z[3],z[0])+' / '+pvol(z[2],z[0])+'</span>'
       + '<span class="pvp '+pcol(z[3],z[2])+'">'+ppc(z[3],z[2])+'%</span></summary><div class="pvb">';
    PAN.vs.forEach(function(x){ h += pfila1(x, z[0]); });
    h += '</div></details>';
  });
  return h + '</div>';
}
/* ---- modo pantalla: uno por vez, letra grande, para el televisor.
   Lleva la cuota del vendedor en plata, en cajas y en litros —lo mismo que
   ve el en su hoja individual, asi que no es nada nuevo para el—, con un
   boton para taparla si ese dia no la quiere mostrar. Lo que NO va nunca
   es el total del grupo ni la comparacion de plata entre companeros. ---- */
function verImp(x){ VERIMP = x; lsSet('rg_verimp', x ? '1' : '0'); pintar(); }
function ptvInd(x){
  var o = x && x.ind; if(!o || !(o.visitas || o.venta)) return '';
  var cd = (o.devPct === null || o.devPct === undefined) ? '#9db6d4' : (o.devPct >= 4 ? '#ff8a80' : (o.devPct >= 2 ? '#ffd166' : '#8ee6a7'));
  var h = '<div class="ptvc"><div class="ptvt">CÓMO VIENE ESTE MES</div><div class="ptvchips">'
        + '<span class="ptvch"><b>' + o.sku + '</b> artículos por cliente</span>'
        + ((o.devPct === null || o.devPct === undefined) ? '' : ('<span class="ptvch" style="color:' + cd + '"><b>' + o.devPct + '%</b> de devolución' + (VERIMP && o.dev ? (' · ' + fmt(o.dev)) : '') + '</span>'))
        + '<span class="ptvch pv2"><b>' + pmil(o.si) + '</b> le compraron</span>'
        + '<span class="ptvch"><b>' + pmil(o.no) + '</b> todavía no</span>'
        + '</div><div class="ptvv">' + pmil(o.visitas) + ' clientes atendidos en ' + o.dias + ' días'
        + ' · de ' + pmil(o.cart) + ' de cartera le compró el <b>' + (o.pctCli || 0) + '%</b></div></div>';
  return h;
}
function ptv(){
  if(TVI === 0) return ptvPortada();
  if(TVI === tvIxFalt()) return ptvFaltGrupo();
  if(TVI > PAN.vs.length) return ptvCaidos();
  var n = PAN.vs.length, x = PAN.vs[TVI-1], b = x.b;
  var h = '<div class="ptv"><div class="ptvtop"><button class="ptvb" onclick="tvIr(' + (TVI-1) + ')">&#8592;</button>'
        + '<div class="ptvnom">' + esc(x.nom) + '</div><button class="ptvb" onclick="tvIr(' + (TVI+1) + ')">&#8594;</button></div>'
        + '<div class="ptvsub">' + TVI + ' de ' + n + ' · ' + MESN[(PAN.mes||1)-1]
        + ' · <button class="ptvimp" onclick="verImp(' + (VERIMP ? 'false' : 'true') + ')">'
        + (VERIMP ? 'ocultar los importes' : 'mostrar los importes') + '</button></div>';
  if(VERIMP && x.meta){
    var e = qest(x.real, x.meta, PAN.frac || 1);
    h += '<div class="ptvc"><div class="ptvt">SU CUOTA DEL MES</div>'
       + '<div class="ptvbig ' + e[1] + '">' + ppc(x.real, x.meta) + '%</div>'
       + '<div class="ptvv">' + fmt(x.real) + ' de ' + fmt(x.meta)
       + (x.meta > x.real ? ' · le faltan <b>' + fmt(x.meta - x.real) + '</b>' : ' · <b>cumplido</b>') + '</div>'
       + pbar(x.real, x.meta) + '</div>';
  }
  if(b.m || b.r){
    h += '<div class="ptvc"><div class="ptvt">FERNET BRANCA</div><div class="ptvbig ' + pcol(b.r,b.m) + '">' + ppc(b.r,b.m) + '%</div>'
       + '<div class="ptvv">' + plit(b.r) + ' de ' + plit(b.m) + ' litros'
       + (VERIMP && b.p ? ' · <b>' + fmt(b.p) + '</b>' : '') + '</div>' + pbar(b.r,b.m) + '</div>';
    h += '<div class="ptvc"><div class="ptvt">EL RESTO DE LA LÍNEA BRANCA</div>' + pbrch(b) + '</div>';
  }
  if(x.f.length) h += '<div class="ptvc"><div class="ptvt">LAS LÍNEAS</div>' + pfamch(x.f, VERIMP) + '</div>';
  h += '<div class="ptvc"><div class="ptvt">CLIENTES</div><div class="ptvchips">'
     + '<span class="ptvch">' + x.cart + ' en cartera</span><span class="ptvch pv2">' + x.act + ' compraron este mes</span>'
     + '<span class="ptvch' + (x.atr > x.cart*0.35 ? ' pr2' : '') + '">' + x.atr + ' caídos (+' + x.dias + ' días)</span>'
     + '<span class="ptvch">' + x.per + ' perdidos</span></div></div>';
  h += ptvInd(x);
  if(x.cai && x.cai.length){
    h += '<div class="ptvc"><div class="ptvt">A QUIÉN HAY QUE IR A BUSCAR</div><div class="ptvl">';
    x.cai.slice(0,12).forEach(function(z){ h += '<div class="ptvli"><span>' + esc(z[0]) + (z[4] ? ' <i style="font-style:normal;color:#9db6d4;font-size:.75em">última ' + fcorta(z[4]) + '</i>' : '') + '</span><b>' + (z[1] ? qshort(z[1]) + '/mes · ' : '') + z[2] + ' d</b></div>'; });
    h += '</div></div>';
  }
  if(typeof zmHay === 'function' && zmHay()) h += '<div class="ptvc" style="text-align:center"><button class="ptvgo" onclick="zmAbrir(\'' + x.id + '\')">🗺 Ver sus zonas y sus clientes en el mapa</button></div>';
  h += ptvFaltUno(x);
  h += ptvPortafolio(x);
  h += '<div class="ptvnav">';
  h += '<button class="ptvn' + (TVI===0?' act':'') + '" onclick="tvIr(0)">⌂</button>';
  for(var i=1;i<=n;i++) h += '<button class="ptvn' + (i===TVI?' act':'') + '" onclick="tvIr(' + i + ')">' + i + '</button>';
  if(tvHayFalt()) h += '<button class="ptvn"' + (TVI===tvIxFalt()?' style="background:#d98a4a;color:#fff"':'') + ' onclick="tvIr(' + tvIxFalt() + ')">góndola</button>';
  if(pcaiTodos().length) h += '<button class="ptvn ptvcaib' + (TVI===tvIxCai()?' act':'') + '" onclick="tvIr(' + tvIxCai() + ')">caídos</button>';
  if(typeof zmHay === 'function' && zmHay()) h += '<button class="ptvn" style="width:auto;padding:0 12px" onclick="zmAbrir(\'\')">mapa</button>';
  h += '</div><button class="ptvsal" onclick="verVista(\'pan\')">Salir del modo pantalla</button></div>';
  return h;
}
function pfsem(f){ if(!f) return ''; var d=new Date(f+'T12:00:00');
  return ['domingo','lunes','martes','mi\u00e9rcoles','jueves','viernes','s\u00e1bado'][d.getDay()]+' '+parseInt(f.slice(8,10),10)+'/'+parseInt(f.slice(5,7),10); }
function pbuelin(){ return (PAN.msg || []).slice(1); }
function pbueidx(){ var L = pbuelin(); return L.length ? msgIdx(L.length, msgSem('sup' + (G.pre || ''))) : -1; }
function ppanPortada(){
  var B = PAN.bue; if(!B || !B.i) return '';
  var L = pbuelin(), k = pbueidx();
  var h = '<div class="pcard pbue"><div class="pbuet">La buena noticia</div>'
        + '<div class="pbueb">' + qshort(B.i) + '</div>'
        + '<div class="psb">es lo que hizo ' + (PAN.tipo === 'duenio' ? 'la empresa' : 'el grupo')
        + ' en los últimos ' + B.n + ' días de venta, con <b>' + pmil(B.cl) + '</b> clientes atendidos</div>';
  L.forEach(function(t, i){ if(i !== k) h += '<div class="pbuel">· ' + esc(t) + '</div>'; });
  return h + '</div>';
}
function ppanMsg(){
  var L = pbuelin(), k = pbueidx();
  if(k < 0 || !L[k]) return '';
  return '<div class="mmsg"><span class="mmsgi">☀</span><div class="mmsgt">' + esc(L[k]) + '</div></div>';
}
function ppfBarra(p){
  var c = p >= 80 ? 'pbueno' : (p >= 50 ? 'pmedio' : 'pflojo');
  return '<span class="ppfb"><i class="' + c + '" style="width:' + Math.max(2, p) + '%"></i></span>';
}
function ppfUno(x){
  var P = x.pf; if(!P) return '';
  var h = '<div class="ppfv"><div class="ppfvn">' + esc(x.nom)
        + ' <b>' + P.cob + '% del portafolio</b>' + ppfBarra(P.cob) + '</div>';
  h += '<div class="ppfd">' + pmil(P.n) + ' clientes categorizados'
     + (P.sin ? ' · <b class="mbadtxt">' + pmil(P.sin) + ' sin categoría</b>' : '')
     + ' · ' + pmil(P.full) + ' con todo lo que le toca'
     + (P.nu ? ' · ' + pmil(P.nu) + ' que todavía no compran Branca' : '')
     + (P.pr ? ' · ' + pmil(P.pr) + ' con lámina prestada' : '') + '</div>';
  if(P.sub && P.sub.length) h += '<div class="ppfd">' + P.sub.map(function(z){ return esc(z[0]) + ' ' + z[1]; }).join(' · ') + '</div>';
  if(P.fa && P.fa.length){
    h += '<div class="ppft">Lo que más le falta vender</div>';
    P.fa.forEach(function(z){
      h += '<div class="ppfl"><span>' + esc(z[0]) + '</span><b>' + pmil(z[1]) + ' clientes</b></div>';
    });
  }
  if(P.ti && P.ti.length) h += '<div class="ppfd" style="margin-top:6px">Lo que ya vende bien: '
     + P.ti.map(function(z){ return esc(z[0]) + ' (' + z[1] + ')'; }).join(', ') + '</div>';
  h += ppfClientes(x);
  return h + '</div>';
}
function ppfFil(id, q){
  var box = document.getElementById('ppfl' + id); if(!box) return;
  var t = psnt(String(q || '').trim()), n = 0;
  var f = box.children;
  for(var i = 0; i < f.length; i++){
    var b = f[i].getAttribute('data-b') || '';
    var va = !t || b.indexOf(t) >= 0;
    f[i].style.display = va ? '' : 'none';
    if(va) n++;
  }
  var c = document.getElementById('ppfc' + id);
  if(c) c.textContent = t ? (n + (n === 1 ? ' cliente' : ' clientes')) : '';
}
function ppfClientes(x){
  var P = x.pf, L = P.cl || [], SC = P.sc || [];
  if(!L.length && !SC.length) return '';
  var id = esc(String(x.id));
  var h = '<details class="ppfcl" onclick="event.stopPropagation()">'
        + '<summary>Ver los clientes de ' + esc(x.nom) + ' <i>' + pmil(L.length) + '</i></summary>';
  h += '<div class="ppfbw"><input class="ppfbu" type="search" placeholder="Buscar cliente..." '
     + 'oninput="ppfFil(\'' + id + '\', this.value)"><span class="ppfcn" id="ppfc' + id + '"></span></div>';
  h += '<div class="ppfrs" id="ppfl' + id + '">';
  L.forEach(function(z){
    var nom = String(z[0] || ''), cat = String(z[1] || ''), ti = Number(z[2]) || 0, tot = Number(z[3]) || 0;
    var fa = z[4] || [], bits = Number(z[5]) || 0;
    var fal = tot - ti;
    var cls = fal === 0 ? 'ppfok' : (ti === 0 ? 'ppfnada' : 'ppfmedio');
    h += '<div class="ppfr" data-b="' + esc(psnt(nom)) + ' ' + esc(psnt(cat)) + '">'
       + '<div class="ppfrn"><b>' + esc(nom) + '</b><span class="ppfrt">'
       + (cat ? '<span class="ppfcat">' + esc(cat) + '</span>' : '')
       + '<span class="ppfnum ' + cls + '">' + ti + ' de ' + tot + '</span></span></div>';
    if(fa.length) h += '<div class="ppffa">Le falta: ' + fa.map(esc).join(' \u00b7 ')
       + (fal > fa.length ? ' y ' + (fal - fa.length) + ' m\u00e1s' : '') + '</div>';
    else if(fal === 0) h += '<div class="ppffb">Le vende todo lo que le toca</div>';
    var no = [];
    if(bits & 2) no.push('todav\u00eda no compra Branca');
    if(bits & 1) no.push('l\u00e1mina prestada');
    if(no.length) h += '<div class="ppfnt3">' + no.join(' \u00b7 ') + '</div>';
    h += '</div>';
  });
  h += '</div>';
  if(SC.length){
    h += '<details class="ppfsc" onclick="event.stopPropagation()"><summary>Sin categor\u00eda <i>'
       + pmil(SC.length) + '</i></summary><div class="ppfscl">'
       + 'Estos no entran en ninguna cuenta hasta que alguien diga qu\u00e9 son.'
       + '</div><div class="ppfrs">';
    SC.forEach(function(nm){ h += '<div class="ppfr"><div class="ppfrn"><b>' + esc(nm) + '</b></div></div>'; });
    h += '</div></details>';
  }
  return h + '</details>';
}
function ppanInd(){
  var L = (PAN.vs || []).filter(function(x){ return x.ind && (x.ind.visitas || x.ind.venta); });
  if(!L.length) return '';
  var tS = 0, tV = 0, tVe = 0, tD = 0, tSi = 0, tC = 0;
  L.forEach(function(x){ var o = x.ind; tS += o.sku * o.visitas; tV += o.visitas; tVe += (o.venta||0); tD += (o.dev||0); tSi += o.si; tC += o.cart; });
  var h = '<div class="pcard"><div class="pct">Cómo viene cada uno este mes</div>'
        + '<div class="phint">Artículos distintos por cliente atendido, lo que devolvieron los fleteros, y a cuántos de su cartera le vendieron.</div>';
  h += '<div class="ppfres"><b>' + (tV ? (Math.round(tS/tV*100)/100) : 0) + '</b> artículos por cliente · <b>' + (tVe ? (Math.round(tD/tVe*1000)/10) : 0) + '%</b> de devolución · <b>' + (tC ? Math.round(tSi/tC*100) : 0) + '%</b> de la cartera compró</div>';
  L.sort(function(a, b){ return (b.ind.venta||0) - (a.ind.venta||0); });
  L.forEach(function(x){
    var o = x.ind;
    var cc = o.pctCli >= 70 ? 'pbueno' : (o.pctCli >= 45 ? 'pmedio' : 'pflojo');
    var cd = o.devPct === null ? '' : (o.devPct >= 4 ? '#c0392b' : (o.devPct >= 2 ? '#8a6d1a' : '#1f6b3b'));
    h += '<div class="ppfv"><div class="ppfvn">' + esc(x.nom) + ' <b>' + o.sku + ' art./cliente</b></div>'
       + '<div class="ppfd">' + pmil(o.visitas) + ' clientes atendidos en ' + o.dias + ' días'
       + (o.devPct === null ? '' : (' · devolución <b style="color:' + cd + '">' + o.devPct + '%</b> (' + pmil(o.dev) + ')'))
       + ' · le compraron <b>' + pmil(o.si) + '</b> de ' + pmil(o.cart) + ', faltan <b>' + pmil(o.no) + '</b></div>'
       + '<span class="ppfb"><i class="' + cc + '" style="width:' + Math.max(2, o.pctCli) + '%"></i></span></div>';
  });
  return h + '</div>';
}
function pfDiaTxt(d){ return d<=0?'desde hoy':(d===1?'desde ayer':('hace '+d+' días')); }
function pfDiaCol(d){ return d>=10?'#b4342a':(d>=4?'#8a6d1a':'#5c6b7a'); }
function pfEntra(z){ return (PAN.tipo!=='branca') || z[2]===1 || z[2]===2; }
function ppanFaltantes(){
  var F = PAN.fgt; if(!F || !F.v || !F.v.length) return '';
  var V = [], tc = 0, tp = 0, tk = 0, man = [];
  F.v.forEach(function(x){
    var cl = [];
    x.cl.forEach(function(C){
      var ps = (C.p||[]).filter(pfEntra);
      if(!ps.length && !(C.k||[]).length) return;
      cl.push({c:C.c, s:C.s, r:C.r, p:ps, k:C.k||[]});
      if(ps.length){ tc++; tp += ps.length; }
      tk += (C.k||[]).length;
      ps.forEach(function(z){ if(z[2]===2) man.push([z[0], C.c]); });
    });
    if(cl.length) V.push({v:x.v, cl:cl});
  });
  if(!tp && !tk) return '';
  function viejo(ls){ var m=-1; ls.forEach(function(C){ if(C.p.length && C.p[0][1]>m) m=C.p[0][1]; }); return m; }
  var vj = viejo([].concat.apply([], V.map(function(x){ return x.cl; })));
  var h = '<div class="pcard"><div class="pct">⚠ Faltantes en góndola</div>'
    + '<div class="ppfres"><b>' + pmil(tc) + '</b> cliente(s) · <b>' + pmil(tp) + '</b> producto(s)'
    + (vj > 1 ? (' · el más viejo ' + pfDiaTxt(vj)) : '') + '</div>'
    + '<div class="phint">Lo que los repositores encontraron faltando en el estante, de <b>todos</b> los vendedores.'
    + (PAN.tipo==='branca' ? ' Acá salen solo los de Branca.' : '') + ' Es venta esperando: el cliente ya lo vende y no lo tiene.</div>';
  V.forEach(function(x){
    var np = 0, vv = viejo(x.cl);
    x.cl.forEach(function(C){ np += C.p.length; });
    h += '<details class="pdet"' + (TBTV ? ' open' : '') + '><summary><b>' + esc(x.v) + '</b> — '
       + pmil(x.cl.length) + (x.cl.length===1?' cliente':' clientes') + ' · ' + pmil(np) + (np===1?' producto':' productos')
       + (vv > 1 ? (' · el más viejo ' + pfDiaTxt(vv)) : '') + '</summary><div class="plista">';
    x.cl.forEach(function(C){
      h += '<div class="pfalti"><div class="pfaltn">' + esc(C.c) + (C.s ? (' <i>· ' + esc(C.s) + '</i>') : '') + '</div>';
      C.p.forEach(function(z){
        h += '<div class="pfpr"><span class="pfpn">' + esc(z[0]) + (z[2]===2 ? ' <em>a mano</em>' : '') + '</span>'
           + '<span class="pfdd" style="color:' + pfDiaCol(z[1]) + ';border-color:' + pfDiaCol(z[1]) + '">' + pfDiaTxt(z[1]) + '</span></div>';
      });
      if(C.k.length) h += '<div class="pfaltk">✔ ya vendido: ' + C.k.map(esc).join(' · ') + '</div>';
      if(C.r) h += '<div class="pfaltm">lo anotó ' + esc(C.r) + '</div>';
      h += '</div>';
    });
    h += '</div></details>';
  });
  if(man.length){
    h += '<div class="pfman"><b>' + man.length + ' anotado(s) a mano</b> — no sé de qué fábrica son<br>'
       + man.map(function(z){ return esc(z[0]) + ' <span>(' + esc(z[1]) + ')</span>'; }).join('<br>') + '</div>';
  }
  return h + '</div>';
}
function ppanPortafolio(){
  var L = (PAN.vs || []).filter(function(x){ return !!x.pf; });
  if(!L.length) return '';
  var n = 0, sin = 0, sum = 0, tot = {};
  L.forEach(function(x){
    n += x.pf.n; sin += x.pf.sin; sum += x.pf.cob * x.pf.n;
    (x.pf.fa || []).forEach(function(z){ tot[z[0]] = (tot[z[0]] || 0) + z[1]; });
  });
  var cob = n ? Math.round(sum / n) : 0;
  var G2 = []; Object.keys(tot).forEach(function(k){ G2.push([k, tot[k]]); });
  G2.sort(function(a,b){ return b[1]-a[1]; }); G2 = G2.slice(0, 6);
  var h = '<div class="pcard"><div class="pct">El portafolio de Branca, cómo viene cada uno</div>'
        + '<div class="phint">De los productos que la lámina de Branca le pide a cada cliente según su categoría, '
        + 'cuántos le está vendiendo. Es el mismo número que ve el vendedor en su hoja.</div>';
  h += '<div class="ppfres"><b>' + cob + '%</b> del portafolio cubierto en <b>' + pmil(n) + '</b> clientes categorizados'
     + (sin ? ' · <b class="mbadtxt">' + pmil(sin) + ' clientes sin categoría</b>, que no entran en ninguna cuenta' : '') + '</div>';
  if(G2.length){
    h += '<div class="ppft">Lo que más falta en todo el grupo</div>';
    G2.forEach(function(z){ h += '<div class="ppfl"><span>' + esc(z[0]) + '</span><b>' + pmil(z[1]) + ' clientes</b></div>'; });
  }
  var FU = (PAN.vs || []).filter(function(x){ return x.pfoff; }).map(function(x){ return x.nom; });
  if(FU.length) h += '<div class="ppfd" style="margin-top:6px">No entran en esta cuenta: <b>' + FU.map(esc).join(', ') + '</b> — no tienen Branca para vender.</div>';
  L.forEach(function(x){ h += ppfUno(x); });
  return h + '</div>';
}
function pcaiTodos(){
  if(PAN._cai) return PAN._cai;
  var out = [];
  PAN.vs.forEach(function(x){ (x.cai || []).forEach(function(z){
    out.push({c:z[0], p:Number(z[1])||0, d:Number(z[2])||0, f:z[4]||'', v:x.nom, fa:z[3]||[]});
  }); });
  out.sort(function(a,b){ return (b.p - a.p) || (b.d - a.d); });
  PAN._cai = out;
  return out;
}
function ppanCaidos(){
  var L = pcaiTodos(); if(!L.length) return '';
  var plata = 0; L.forEach(function(z){ plata += z.p; });
  var h = '<div class="pcard prjc"><div class="pct">Clientes ca\u00eddos de todo el grupo</div>'
        + '<div class="phint">' + L.length + ' clientes que dejaron de comprar. Juntos compraban <b>' + qshort(plata) + ' por mes</b>. Del que m\u00e1s pesa al que menos.</div>'
        + '<button class="pbtn" onclick="tvCaiIr()">Verlos en la pantalla grande</button></div>';
  h += '<details class="pcard"><summary class="pct" style="cursor:pointer;list-style:none">▸ La lista completa · ' + L.length + ' clientes <span style="font-weight:400;text-transform:none;letter-spacing:0">(tocá para abrir)</span></summary>';
  L.forEach(function(z, i){
    h += '<div class="pcai"><span class="pcaipos">' + (i+1) + '</span>'
       + '<span class="pcain">' + esc(z.c) + ' <i>\u00b7 ' + esc(z.v) + '</i></span>'
       + '<span class="pcaiv mbadtxt">' + (z.p ? qshort(z.p) + '/mes' : '') + '</span></div>'
       + '<div class="pcaid">hace <b>' + z.d + ' d\u00edas</b> \u00b7 \u00faltima compra ' + fcorta(z.f) + (z.fa.length ? ' \u00b7 llevaba ' + z.fa.map(esc).join(', ') : '') + '</div>';
  });
  return h + '</details>';
}
function ptvPortafolio(x){
  var P = x.pf; if(!P || !P.cl || !P.cl.length) return '';
  var pag = 10, L = P.cl, tot = Math.ceil(L.length / pag) || 1;
  var pg = TVC; if(pg >= tot) pg = 0; if(pg < 0) pg = 0;
  var h = '<div class="ptvc"><div class="ptvt">EL PORTAFOLIO DE BRANCA</div>'
        + '<div class="ptvbig ' + (P.cob >= 50 ? 'pv' : (P.cob >= 30 ? 'pa' : 'pr')) + '">' + P.cob + '%</div>'
        + '<div class="ptvv">' + pmil(P.n) + ' clientes categorizados'
        + (P.sin ? ' · <b>' + pmil(P.sin) + ' sin categoría</b>' : '')
        + ' · ' + pmil(P.full) + ' con todo lo que le toca</div>';
  h += '<div class="ptvsub" style="margin:10px 0 2px">Cliente por cliente, el que más tiene para vender primero · página ' + (pg+1) + ' de ' + tot + '</div>';
  h += '<div class="ptvpfl">';
  L.slice(pg*pag, pg*pag + pag).forEach(function(z){
    var nom = String(z[0]||''), cat = String(z[1]||''), ti = Number(z[2])||0, to = Number(z[3])||0;
    var fa = z[4] || [], fal = to - ti, bits = Number(z[5])||0;
    h += '<div class="ptvpfr"><div class="ptvpfh"><div class="ptvpfn">' + esc(nom)
       + (cat ? ' <span class="ptvpfc">' + esc(cat) + '</span>' : '')
       + '</div><div class="ptvpfv ' + (fal === 0 ? 'ptvpfok' : (ti === 0 ? 'ptvpfmal' : '')) + '">' + ti + ' de ' + to + '</div></div>';
    if(fa.length) h += '<div class="ptvpfd">le falta: ' + fa.slice(0,8).map(esc).join(' · ')
       + (fal > 8 ? ' y ' + (fal - 8) + ' más' : '') + '</div>';
    else if(fal === 0) h += '<div class="ptvpfd ptvpfok">le vende todo lo que le toca</div>';
    var no = [];
    if(bits & 2) no.push('todavía no compra Branca');
    if(bits & 1) no.push('lámina prestada');
    if(no.length) h += '<div class="ptvpfnt">' + no.join(' · ') + '</div>';
    h += '</div>';
  });
  h += '</div>';
  if(tot > 1){
    h += '<div class="ptvpg">';
    if(tot <= 10){
      h += '<button class="ptvn" onclick="tvPg(' + (pg-1 < 0 ? tot-1 : pg-1) + ')">&#8592;</button>';
      for(var i=0;i<tot;i++) h += '<button class="ptvn' + (i===pg?' act':'') + '" onclick="tvPg(' + i + ')">' + (i+1) + '</button>';
      h += '<button class="ptvn" onclick="tvPg(' + (pg+1 >= tot ? 0 : pg+1) + ')">&#8594;</button>';
    } else {
      h += '<button class="ptvgo" onclick="tvPg(' + (pg-1 < 0 ? tot-1 : pg-1) + ')">&#8592; anteriores</button>';
      h += '<button class="ptvgo" onclick="tvPg(' + (pg+1 >= tot ? 0 : pg+1) + ')">siguientes &#8594;</button>';
    }
    h += '</div>';
  }
  return h + '</div>';
}
function ptvCaidos(){
  var L = pcaiTodos(), pag = 10, tot = Math.ceil(L.length / pag) || 1;
  if(TVC >= tot) TVC = 0; if(TVC < 0) TVC = tot - 1;
  var plata = 0; L.forEach(function(z){ plata += z.p; });
  var h = '<div class="ptv"><div class="ptvtop"><button class="ptvb" onclick="tvIr(' + (TVI-1) + ')">&#8592;</button>'
        + '<div class="ptvnom">A qui\u00e9n hay que ir a buscar</div><button class="ptvb" onclick="tvIr(' + (TVI+1) + ')">&#8594;</button></div>'
        + '<div class="ptvsub">' + L.length + ' clientes ca\u00eddos \u00b7 compraban ' + qshort(plata) + ' por mes \u00b7 p\u00e1gina ' + (TVC+1) + ' de ' + tot + '</div>';
  h += '<div class="ptvc">';
  L.slice(TVC*pag, TVC*pag + pag).forEach(function(z, i){
    h += '<div class="ptvcail"><span class="ptvcaiv">' + (TVC*pag + i + 1) + '</span>'
       + '<span class="ptvcain">' + esc(z.c) + '<br><i>' + esc(z.v) + ' \u00b7 \u00faltima compra ' + fcorta(z.f) + '</i></span>'
       + '<span class="ptvcaid">' + z.d + ' d</span>'
       + '<span class="ptvcaiv">' + (z.p ? qshort(z.p) + '/mes' : '') + '</span></div>';
  });
  h += '</div>';
  if(tot > 1) h += '<div class="ptvnav"><button class="ptvgo" onclick="tvCai(' + (TVC-1) + ')">\u2190 anteriores</button>'
     + '<button class="ptvgo" onclick="tvCai(' + (TVC+1) + ')">siguientes \u2192</button></div>';
  h += '<button class="ptvsal" onclick="verVista(\'pan\')">Salir del modo pantalla</button></div>';
  return h;
}
function ptvIndGrupo(){
  var L = (PAN.vs || []).filter(function(z){ return z.ind && (z.ind.visitas || z.ind.venta); });
  if(!L.length) return '';
  var tS=0,tV=0,tVe=0,tD=0,tSi=0,tC=0;
  L.forEach(function(z){ var o=z.ind; tS += o.sku*o.visitas; tV += o.visitas; tVe += (o.venta||0); tD += (o.dev||0); tSi += o.si; tC += o.cart; });
  return '<div class="ptvc"><div class="ptvt">CÓMO VIENE EL GRUPO ESTE MES</div><div class="ptvchips">'
       + '<span class="ptvch"><b>' + (tV ? (Math.round(tS/tV*100)/100) : 0) + '</b> artículos por cliente</span>'
       + '<span class="ptvch"><b>' + (tVe ? (Math.round(tD/tVe*1000)/10) : 0) + '%</b> de devolución' + (VERIMP && tD ? (' · ' + fmt(tD)) : '') + '</span>'
       + '<span class="ptvch pv2"><b>' + (tC ? Math.round(tSi/tC*100) : 0) + '%</b> de la cartera compró</span>'
       + '</div></div>';
}
function ptvFaltUno(x){
  var L = (x.fg || []).filter(function(z){ return z.p.length; });
  if(!L.length) return '';
  var pr = 0; L.forEach(function(z){ pr += z.p.length; });
  var h = '<div class="ptvc"><div class="ptvt">LA GÓNDOLA — ' + L.length + (L.length===1?' CLIENTE':' CLIENTES') + ' · ' + pr + (pr===1?' PRODUCTO':' PRODUCTOS') + '</div><div class="ptvl">';
  L.slice(0, 10).forEach(function(z){
    h += '<div class="ptvli"><span>' + esc(z.c) + (z.s ? (' <i style="font-style:normal;color:#9db6d4;font-size:.75em">' + esc(z.s) + '</i>') : '') + '</span>'
       + '<b>' + z.p.map(esc).join(' · ') + (z.d === null || z.d === undefined ? '' : (' — ' + z.d + ' d')) + '</b></div>';
  });
  return h + '</div></div>';
}
function ptvFaltGrupo(){
  var n = PAN.vs.length;
  var h = '<div class="ptv"><div class="ptvtop"><button class="ptvb" onclick="tvIr(' + (TVI-1) + ')">&#8592;</button>'
    + '<div class="ptvnom">La góndola</div><button class="ptvb" onclick="tvIr(' + (TVI+1) + ')">&#8594;</button></div>'
    + '<div class="ptvsub">Lo que hay que salir a vender · lo marcó el repositor en el estante</div>';
  TBTV = true; h += '<div class="ptvc ptvtb">' + ppanFaltantes() + '</div>'; TBTV = false;
  h += '<div class="ptvnav"><button class="ptvn" onclick="tvIr(0)">⌂</button>';
  for(var i = 1; i <= n; i++) h += '<button class="ptvn" onclick="tvIr(' + i + ')">' + i + '</button>';
  h += '<button class="ptvn" style="background:#d98a4a;color:#fff" onclick="tvIr(' + tvIxFalt() + ')">góndola</button>';
  if(pcaiTodos().length) h += '<button class="ptvn ptvcaib" onclick="tvIr(' + tvIxCai() + ')">caídos</button>';
  if(typeof zmHay === 'function' && zmHay()) h += '<button class="ptvn" style="width:auto;padding:0 12px" onclick="zmAbrir(\'\')">mapa</button>';
  h += '</div><button class="ptvsal" onclick="verVista(\'pan\')">Salir del modo pantalla</button></div>';
  return h;
}
function ptvCfa(){
  var C = PAN.cfa; if(!C || !C.g || !C.g.length) return '';
  var h = '<div class="ptvc"><div class="ptvt">CÓMO LES FUE EL ' + esc(String(C.nom).toUpperCase()) + '</div>';
  C.g.forEach(function(G){
    if(G.t) h += '<div style="font-size:.7em;color:#9db6d4;font-weight:800;letter-spacing:.05em;margin:10px 0 2px">' + esc(G.t.toUpperCase()) + '</div>';
    h += '<table style="width:100%;border-collapse:collapse;font-size:.95em"><tr style="color:#9db6d4;font-size:.75em"><td></td><td>Vendedor</td><td style="text-align:right">Vendió</td><td style="text-align:right">Clientes</td><td style="text-align:right">Su ritmo</td><td style="text-align:right">Contra su ritmo</td></tr>';
    G.f.forEach(function(r){
      var bg = r[5] === 'v' ? 'rgba(46,160,90,.30)' : (r[5] === 'r' ? 'rgba(210,70,60,.32)' : 'transparent'), op = r[1] > 0 ? 1 : .5;
      h += '<tr style="background:' + bg + ';opacity:' + op + '"><td style="padding:5px 8px;color:#9db6d4">' + (r[6] || '') + '</td><td style="padding:5px 8px"><b>' + esc(r[0]) + '</b></td>'
         + (r[1] > 0 ? '<td style="text-align:right;padding:5px 8px">' + qshort(r[1]) + '</td><td style="text-align:right;padding:5px 8px">' + r[2] + '</td>' : '<td colspan="2" style="text-align:center">sin venta ese día</td>')
         + '<td style="text-align:right;padding:5px 8px">' + (r[3] > 0 ? qshort(r[3]) : '—') + '</td><td style="text-align:right;padding:5px 8px"><b>' + (r[1] > 0 && r[4] !== null ? r[4] + '%' + (r[4] >= 100 ? ' ▲' : ' ▼') : '—') + '</b></td></tr>';
    });
    h += '</table>';
    if(G.m) h += '<div style="font-size:.85em;margin-top:6px">El mejor del día fue <b>' + esc(G.m[0]) + '</b> con <b>' + qshort(G.m[1]) + '</b>' + (G.mc ? '; el que más clientes atendió fue <b>' + esc(G.mc[0]) + '</b> (' + G.mc[1] + ')' : '') + '.</div>';
  });
  h += '<div style="font-size:.6em;color:#9db6d4;margin-top:8px">Su ritmo = lo que hizo cada uno, en promedio, el mismo día de las 4 semanas anteriores (' + C.dias + ' días).</div>';
  return h + '</div>';
}
function ptvPortada(){
  var B = PAN.bue;
  var h = '<div class="ptv"><div class="ptvtop"><button class="ptvb" onclick="tvIr(' + (TVI-1) + ')">&#8592;</button>'
        + '<div class="ptvnom">' + esc(PAN.tit) + '</div><button class="ptvb" onclick="tvIr(' + (TVI+1) + ')">&#8594;</button></div>'
        + '<div class="ptvsub">' + MESN[(PAN.mes||1)-1] + ' \u00b7 datos al ' + fcorta(PAN.gen) + '</div>';
  h += '<div class="ptvport">';
  if(B && B.i){
    h += '<div class="ptvportt">Lo que hizo ' + (PAN.tipo === 'duenio' ? 'la empresa' : 'el grupo') + '</div>'
       + '<div class="ptvportb">' + qshort(B.i) + '</div>'
       + '<div class="ptvports">en los \u00faltimos ' + B.n + ' d\u00edas de venta, con ' + pmil(B.cl) + ' clientes atendidos</div>';
    pbuelin().slice(0,4).forEach(function(t){ h += '<div class="ptvportl">' + esc(t) + '</div>'; });
  } else {
    h += '<div class="ptvportt">Arrancamos</div><div class="ptvports">Todav\u00eda no hay venta cargada de estos d\u00edas.</div>';
  }
  h += '</div>';
  h += ptvIndGrupo();
  h += ptvCfa();
  h += '<div class="ptvnav"><button class="ptvgo" onclick="tvIr(1)">Empezar con los vendedores \u2192</button>' + ((typeof zmHay === 'function' && zmHay()) ? '<button class="ptvgo" onclick="zmAbrir(\'\')">\ud83d\uddfa Ver el mapa de zonas</button>' : '') + '</div>';
  h += '<button class="ptvsal" onclick="verVista(\'pan\')">Salir del modo pantalla</button></div>';
  return h;
}
/* ===== EL TABLERO DE BRANCA EN EL TELEFONO ==========================
   Las mismas hojas del informe de Branca, pero adentro de la aplicacion.
   Van en un BLOQUE APARTE, abajo de todo lo que ya venian viendo, para
   no mezclar: arriba la preventa de siempre, abajo el tablero.
   Quien ve que: las tres hojas del supervisor (Cumplimiento, Clientes en
   Riesgo y Segmentación) las ve todo el que tiene tablero; el Resumen
   Ejecutivo y el Mix de portafolio son GERENCIALES y solo viajan a los
   duenios (800, 802, 804). Eso se decide en la oficina, en panelDatos:
   aca solo se dibuja lo que vino. */
function tbHay(){ return !!(PAN && PAN.tb && PAN.tb.sup); }
function tbGer(){ return !!(PAN && PAN.tb && PAN.tb.ger); }
function tbtvTot(){ return tbtvOrden().length; }
/* [stated] 15/9/2026: «el resumen ejecutivo mas que nada es para verlo en
   pantalla». Por eso, al que le corresponde lo gerencial, la pantalla grande
   ARRANCA por ahi: Resumen Ejecutivo, Mix, y despues las tres del supervisor.
   Al 206 y al 308 les arranca por Cumplimiento, que es lo que tienen. */
function tbtvHayInd(){ return !!((PAN.vs || []).filter(function(z){ return z.ind && (z.ind.visitas || z.ind.venta); }).length); }
function tbtvHayFalt(){ return !!((PAN.vs || []).filter(function(z){ return z.fg && z.fg.length; }).length); }
function tbtvOrden(){ var o = tbGer() ? ['ger', 'mix', 'cumpl'] : ['cumpl']; if(tbtvHayInd()) o.push('ind'); return o.concat(['ries', 'seg']); }
var TBI = 0;
var TBTV = false;
function tbtvIr(i){ var n = tbtvTot(); TBI = ((i % n) + n) % n; pintar(); window.scrollTo(0,0); }
function tbtvAbrir(i){ TBI = i; verVista('tvtb'); }
/* una barra proporcional simple, sin depender de cuota */
function tbbar(v, max, col){
  var p = max > 0 ? Math.max(0, Math.min(100, v / max * 100)) : 0;
  return '<div class="pbar"><i style="width:' + p.toFixed(1) + '%;background:' + (col || '#2f6fb3') + '"></i></div>';
}
function tbpcCol(pc){ return pc >= 100 ? 'mokt' : pc >= 80 ? 'mwarnt' : 'mbadtxt'; }
var TB_RELN = ['Nivel 1 · de arranque', 'Nivel 2 · medianos', 'Nivel 3 · importantes', 'Nivel 4 · los que hacen la mitad'];
/* ---------- HOJA 1: CUMPLIMIENTO COMERCIAL ---------- */
function ptbCumpl(){
  var S = PAN.tb.sup, L = S.cumpl || [];
  var h = '<div class="pcard"><div class="pct">Cumplimiento comercial</div>'
        + '<div class="phint">Litros de la línea Branca contra la cuota, vendedor por vendedor'
        + (S.cumplMeses && S.cumplMeses.length ? '. Período: ' + esc(S.cumplMeses.join(', ')) : '') + '.</div>';
  if(!L.length) return h + '<div class="pal">Todavía no hay cuotas cargadas para este periodo.</div></div>';
  var tr = 0, to = 0;
  L.forEach(function(x){ tr += x[2]; to += x[3]; });
  h += '<div class="pctop"><span class="pct">El grupo</span><span class="pcpc ' + pcol(tr, to) + '">' + ppc(tr, to) + '%</span></div>'
     + '<div class="psb">' + plit(tr) + ' L de ' + plit(to) + ' L de cuota</div>' + pbar(tr, to);
  L.forEach(function(x){
    h += '<div class="prow"><span class="prn">' + esc(x[0]) + '</span>'
       + '<span class="prv ' + tbpcCol(x[1]) + '"><b>' + x[1] + '%</b></span></div>'
       + '<div class="prs">' + plit(x[2]) + ' L de ' + plit(x[3]) + ' L</div>' + pbar(x[2], x[3]);
  });
  return h + '</div>';
}
/* ---------- HOJA 2: CLIENTES EN RIESGO ---------- */
function ptbRiesgo(){
  var R = PAN.tb.sup.ries, pc = R.cart ? Math.round(R.n / R.cart * 100) : 0;
  var h = '<div class="pcard ' + (pc >= 25 ? 'prjc' : '') + '"><div class="pctop"><span class="pct">Clientes en riesgo</span>'
        + '<span class="pcpc ' + (pc >= 25 ? 'mbadtxt' : 'mwarnt') + '">' + pc + '%</span></div>'
        + '<div class="pbig">' + pmil(R.n) + '</div>'
        + '<div class="psb">de ' + pmil(R.cart) + ' clientes de la cartera. Hace más de ' + R.dias + ' días que no compran Branca.</div>';
  if(R.zonas && R.zonas.length){
    h += '<div class="psub">POR ZONA</div>';
    var mx = R.zonas[0][1];
    R.zonas.slice(0, 10).forEach(function(z){
      h += '<div class="prow"><span class="prn">' + esc(z[0]) + '</span><span class="prv"><b>' + pmil(z[1]) + '</b></span></div>'
         + tbbar(z[1], mx, '#c0392b');
    });
  }
  if(R.lista && R.lista.length){
    /* en el telefono va plegada, que es una lista larga; en el televisor va
       abierta y cortada a doce, que es para lo que se prende la pantalla. */
    var L2 = TBTV ? R.lista.slice(0, 12) : R.lista;
    h += TBTV ? '<div class="psub">A QUI\u00c9N HAY QUE IR A BUSCAR</div><div class="plista">'
              : '<details class="pdet"><summary>La lista, los m\u00e1s grandes primero <b>' + R.lista.length + '</b></summary><div class="plista">';
    L2.forEach(function(z){
      h += '<div class="pl"><span>' + esc(z[0]) + ' <i>&middot; ' + esc(z[3] || '') + '</i></span><b>'
         + (z[2] ? fmt(z[2]) + ' &middot; ' : '') + z[1] + ' d</b></div>';
    });
    h += TBTV ? '</div>' : '</div></details>';
  }
  return h + '</div>';
}
/* ---------- HOJA 3: SEGMENTACION DE CARTERA ---------- */
function ptbSeg(){
  var S = PAN.tb.sup.seg;
  var h = '<div class="pcard"><div class="pct">Segmentación de cartera</div>'
        + '<div class="phint">' + pmil(S.n) + ' clientes. El subcanal es lo que es el cliente; el nivel lo arma el programa por lo que factura.</div>';
  if(S.sub && S.sub.length){
    var mx = S.sub[0][1];
    h += '<div class="psub">POR SUBCANAL</div>';
    S.sub.slice(0, 12).forEach(function(z){
      h += '<div class="prow"><span class="prn">' + esc(z[0]) + '</span><span class="prv"><b>' + pmil(z[1]) + '</b>'
         + (S.n ? ' <i>' + Math.round(z[1] / S.n * 100) + '%</i>' : '') + '</span></div>' + tbbar(z[1], mx, '#2f6fb3');
    });
  }
  h += '<div class="psub">POR NIVEL DE RELEVANCIA</div>';
  var mr = Math.max.apply(null, S.rel);
  S.rel.forEach(function(n, i){
    h += '<div class="prow"><span class="prn">' + TB_RELN[i] + '</span><span class="prv"><b>' + pmil(n) + '</b></span></div>'
       + tbbar(n, mr, ['#7f8c9b', '#4a86c5', '#2f6fb3', '#c89b3c'][i]);
  });
  if(S.br){
   var B = S.br, tot = B.con + B.sin;
   h += '<div class="psub">LO QUE CLASIFICÓ BRANCA' + (B.al ? (' · archivo del ' + esc(fcorta(B.al))) : '') + '</div>';
   h += '<div class="phint">' + pmil(B.con) + ' de ' + pmil(tot) + ' clientes'
      + (tot ? (' (' + Math.round(B.con / tot * 100) + '%)') : '') + '. '
      + (B.sin ? ('<b>' + pmil(B.sin) + ' sin clasificar</b> — Branca segmentó el canal tradicional, así que los supermercados y mayoristas grandes quedan afuera.') : 'Están todos.') + '</div>';
   if(B.cu && B.cu.length){
    var mc = Math.max.apply(null, B.cu.map(function(z){ return z[1]; }));
    var COL = {Conquistar:'#12467f', Eficientizar:'#8a6d1a', Defender:'#1a7f4b', Mantener:'#5c6b7a'};
    B.cu.forEach(function(z){
     h += '<div class="prow"><span class="prn">' + esc(z[0]) + '</span><span class="prv"><b>' + pmil(z[1]) + '</b>'
        + (B.con ? ' <i>' + Math.round(z[1] / B.con * 100) + '%</i>' : '') + '</span></div>'
        + tbbar(z[1], mc, COL[z[0]] || '#7f8c9b');
    });
   }
   if(B.et && B.et.length){
    h += TBTV ? '<div class="psub">POR ETIQUETA</div><div class="plista">'
              : '<details class="pdet"><summary>Por etiqueta (1A a 4C)</summary><div class="plista">';
    B.et.forEach(function(z){ h += '<div class="pl"><span>' + esc(z[0]) + '</span><b>' + pmil(z[1]) + '</b></div>'; });
    h += '</div>' + (TBTV ? '' : '</details>');
   }
   if(B.st && B.st.length){
    h += TBTV ? '<div class="psub">SUBTIPO SEGÚN BRANCA</div><div class="plista">'
              : '<details class="pdet"><summary>Subtipo según Branca</summary><div class="plista">';
    B.st.forEach(function(z){ h += '<div class="pl"><span>' + esc(z[0]) + '</span><b>' + pmil(z[1]) + '</b></div>'; });
    h += '</div><div class="phint">Es la categoría que les puso Branca. La de arriba es la nuestra: no tienen por qué coincidir.</div>' + (TBTV ? '' : '</details>');
   }
  }
  if(S.cruce && S.cruce.length){
    h += TBTV ? '<div class="psub">SUBCANAL POR NIVEL</div><div class="plista">'
              : '<details class="pdet"><summary>Subcanal por nivel, el cruce</summary><div class="plista">';
    S.cruce.forEach(function(z){
      h += '<div class="pl"><span>' + esc(z[0]) + '</span><b>' + z[1] + ' &middot; ' + z[2] + ' &middot; ' + z[3] + ' &middot; ' + z[4] + '</b></div>';
    });
    h += '</div><div class="phint">Los cuatro n\u00fameros son los niveles 1, 2, 3 y 4.</div>' + (TBTV ? '' : '</details>');
  }
  return h + '</div>';
}
/* ---------- HOJA 4 (gerencial): RESUMEN EJECUTIVO ---------- */
function ptbResumen(){
  var G2 = PAN.tb.ger, K = G2.kpi;
  var h = '<div class="pcard pazulc"><div class="pct">Resumen ejecutivo ' + esc(String(G2.ano || '')) + '</div>'
        + '<div class="phint">Esto es GERENCIAL: va solamente a la dirección.</div>'
        + '<div class="ptvchips">'
        + '<span class="ptvch">' + plit(K.lit) + ' L vendidos</span>'
        + (K.si === null ? '' : '<span class="ptvch">' + plit(K.si) + ' L comprados a Branca</span>')
        + '<span class="ptvch">' + pmil(K.cajas) + ' cajas</span>'
        + '<span class="ptvch">' + pmil(K.cli) + ' de ' + pmil(K.cart) + ' clientes</span>'
        + (K.dias === null ? '' : '<span class="ptvch' + (K.dias < 15 ? ' pr2' : '') + '">' + K.dias + ' días de stock</span>')
        + '</div>';
  if(K.pc !== null){
    h += '<div class="pctop"><span class="pct">Cumplimiento</span><span class="pcpc ' + pcol(K.real, K.obj) + '">' + K.pc + '%</span></div>'
       + '<div class="psb">' + plit(K.real) + ' L de ' + plit(K.obj) + ' L'
       + (K.cmeses && K.cmeses.length ? ' &middot; ' + esc(K.cmeses.join(', ')) : '') + '</div>' + pbar(K.real, K.obj);
  }
  if(K.stl) h += '<div class="pln">Quedan <b>' + plit(K.stl) + ' L</b> en el depósito; se vendieron <b>' + plit(K.diasPer) + ' L por día</b>.</div>';
  h += '</div>';
  /* litros mes por mes, contra objetivo y contra el ano pasado */
  var S = G2.serie || [], mx = 0;
  S.forEach(function(r){ mx = Math.max(mx, r[1] || 0, r[2] || 0, r[3] || 0); });
  h += '<div class="pcard"><div class="pct">Litros mes por mes</div>'
     + '<div class="phint">La barra es lo vendido. Abajo, el objetivo y el mismo mes del año pasado.</div>';
  S.forEach(function(r){
    if(r[1] === null && r[2] === null) return;
    var pie = [];
    if(r[2] !== null) pie.push('objetivo ' + plit(r[2]) + ' L');
    if(r[3] !== null) pie.push('año pasado ' + plit(r[3]) + ' L');
    h += '<div class="prow"><span class="prn">' + esc(r[0]) + '</span><span class="prv"><b>'
       + (r[1] === null ? 'sin datos' : plit(r[1]) + ' L') + '</b></span></div>'
       + tbbar(r[1] || 0, mx, '#2f6fb3')
       + (pie.length ? '<div class="prs">' + pie.join(' &middot; ') + '</div>' : '');
  });
  h += '</div>';
  /* clientes que compraron, mes por mes */
  var hayC = S.some(function(r){ return r[4] !== null; });
  if(hayC){
    var mc = 0; S.forEach(function(r){ mc = Math.max(mc, r[4] || 0, r[5] || 0); });
    h += '<div class="pcard"><div class="pct">Clientes que compraron Branca</div>';
    S.forEach(function(r){
      if(r[4] === null) return;
      h += '<div class="prow"><span class="prn">' + esc(r[0]) + '</span><span class="prv"><b>' + pmil(r[4]) + '</b>'
         + (r[5] === null ? '' : ' <i>vs ' + pmil(r[5]) + '</i>') + '</span></div>' + tbbar(r[4], mc, '#c89b3c');
    });
    h += '</div>';
  }
  /* participacion por marca */
  if(G2.marcas && G2.marcas.length){
    h += '<div class="pcard"><div class="pct">Participación por marca</div>'
       + '<div class="phint">Qué parte de los litros se lleva cada marca, mes por mes.</div>';
    G2.marcas.forEach(function(M){
      var v = M[1], ult = v.length ? v[v.length - 1] : 0;
      h += '<div class="prow"><span class="prn">' + esc(M[0]) + '</span><span class="prv"><b>' + ult + '%</b></span></div>'
         + tbbar(ult, 100, '#2f6fb3')
         + '<div class="prs">' + v.map(function(x){ return x + '%'; }).join(' &middot; ') + '</div>';
    });
    h += '</div>';
  }
  return h;
}
/* ---------- HOJA 5 (gerencial): MIX Y PORTAFOLIO ---------- */
function ptbMix(){
  var G2 = PAN.tb.ger;
  var h = '<div class="pcard"><div class="pct">Mix por presentación</div>'
        + '<div class="phint">Los litros del periodo, repartidos por el envase. Es gerencial.</div>';
  (G2.pres || []).forEach(function(z){
    var pc = G2.totL ? Math.round(z[1] / G2.totL * 100) : 0;
    h += '<div class="prow"><span class="prn">' + esc(z[0]) + '</span><span class="prv"><b>' + plit(z[1]) + ' L</b> <i>' + pc + '%</i></span></div>'
       + tbbar(z[1], (G2.pres[0] || [0, 1])[1], '#2f6fb3')
       + '<div class="prs">' + pmil(z[2]) + ' unidades</div>';
  });
  h += '</div>';
  if(G2.subL && G2.subL.length){
    h += '<div class="pcard"><div class="pct">Litros por subcanal</div>'
       + '<div class="phint">De los meses que tienen el detalle por cliente' + (G2.hayL && G2.hayL.length ? ': ' + esc(G2.hayL.join(', ')) : '') + '.</div>';
    var mx = G2.subL[0][1];
    G2.subL.slice(0, 12).forEach(function(z){
      h += '<div class="prow"><span class="prn">' + esc(z[0]) + '</span><span class="prv"><b>' + plit(z[1]) + ' L</b></span></div>'
         + tbbar(z[1], mx, '#4a86c5');
    });
    h += '</div>';
  }
  if(G2.pen && G2.pen.length){
    h += '<div class="pcard"><div class="pct">Penetración del portafolio</div>'
       + '<div class="phint">De los ' + pmil(G2.penBase) + ' clientes que compran Branca, cuántos llevan cada marca. Lo que falta es lo que hay para colocar.</div>';
    G2.pen.forEach(function(z){
      h += '<div class="prow"><span class="prn">' + esc(z[0]) + '</span><span class="prv"><b>' + z[2] + '%</b> <i>' + pmil(z[1]) + '</i></span></div>'
         + tbbar(z[2], 100, z[2] >= 50 ? '#2f7d4f' : z[2] >= 20 ? '#c89b3c' : '#c0392b');
    });
    h += '</div>';
  }
  return h;
}
/* ---------- el bloque entero, abajo de todo ---------- */
function ppanTb(){
  if(!tbHay()) return '';
  var h = '<div class="pcard pazulc"><div class="pct">TABLERO DE BRANCA</div>'
        + '<div class="phint">Las hojas del informe que le mandamos a la fabrica, acá adentro. Es un bloque aparte: arriba queda la preventa de siempre.</div>'
        + '<button class="pbtn" onclick="tbtvAbrir(0)">Ver en pantalla grande</button></div>';
  h += ptbCumpl();
  h += ptbRiesgo();
  h += ptbSeg();
  if(tbGer()){ h += ptbResumen(); h += ptbMix(); }
  return h;
}
/* ---------- el modo pantalla del tablero ---------- */
function ptvTb(){
  var TIT = {cumpl:'Cumplimiento comercial', ries:'Clientes en riesgo', seg:'Segmentación de cartera',
             ger:'Resumen ejecutivo', mix:'Mix y portafolio', ind:'Cómo viene cada uno este mes',
             };
  var O = tbtvOrden(), n = O.length, k = O[TBI], cuerpo = '';
  TBTV = true;
  if(k === 'cumpl') cuerpo = ptbCumpl();
  else if(k === 'ind') cuerpo = ppanInd();
  else if(k === 'ries') cuerpo = ptbRiesgo();
  else if(k === 'seg') cuerpo = ptbSeg();
  else if(k === 'ger') cuerpo = ptbResumen();
  else cuerpo = ptbMix();
  TBTV = false;
  var h = '<div class="ptv"><div class="ptvtop"><button class="ptvb" onclick="tbtvIr(' + (TBI-1) + ')">&#8592;</button>'
        + '<div class="ptvnom">' + esc(TIT[k]) + '</div><button class="ptvb" onclick="tbtvIr(' + (TBI+1) + ')">&#8594;</button></div>'
        + '<div class="ptvsub">' + (TBI+1) + ' de ' + n + ' &middot; tablero de Branca</div>'
        + '<div class="ptvc ptvtb">' + cuerpo + '</div><div class="ptvnav">';
  for(var i = 0; i < n; i++) h += '<button class="ptvn' + (i === TBI ? ' act' : '') + '" onclick="tbtvIr(' + i + ')">' + (i+1) + '</button>';
  h += '</div><button class="ptvsal" onclick="verVista(\'tb\')">Salir del modo pantalla</button></div>';
  return h;
}
function prelTelefono(){
  var R = PAN.rel || {}, h = '';
  var MS = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
  function nmes(m){ return m ? (MS[Number(String(m).slice(5,7)) - 1] || m) + ' ' + String(m).slice(0,4) : ''; }
  function pc(x){ return (x === null || x === undefined) ? '—' : (Math.round(x * 1000) / 10).toLocaleString('es-AR', {maximumFractionDigits:1}) + '%'; }
  function pz(x){ return x ? '$ ' + pmil(x) : ''; }
  var T = 'style="width:100%;border-collapse:collapse;font-size:13px"';
  var TD = 'style="padding:5px 4px;border-bottom:1px solid #e6ebf0;vertical-align:top"';
  var TDR = 'style="padding:5px 4px;border-bottom:1px solid #e6ebf0;text-align:right;white-space:nowrap"';
  /* ---- 3.69: el avance del relevamiento del mes ---- */
  if(R.av){
    var A = R.av, nh = A.hechas.length;
    h += '<div class="pcard"><div class="pct">RELEVAMIENTO DE FRENTES · ' + esc(nmes(A.mes)) + '</div>'
       + '<div style="font-size:22px;font-weight:800;color:' + (nh >= A.tot ? '#1f6b3b' : '#b42318') + '">' + nh + ' de ' + A.tot + ' bocas hechas</div>'
       + '<div class="phint">Comparado con las bocas que se relevaron en ' + esc(nmes(A.base)) + '.' + (A.nuevas.length ? ' Más ' + A.nuevas.length + ' nuevas.' : '') + '</div>'
       + A.reps.map(function(r){ return '<div style="display:flex;justify-content:space-between;padding:6px 0;border-top:1px solid #eef1f4;font-size:15px"><b>' + esc(r[0]) + '</b><span>' + r[1] + ' de ' + r[2] + (r[2] - r[1] ? ' · <b style="color:#b42318">faltan ' + (r[2] - r[1]) + '</b>' : ' ✔') + '</span></div>'; }).join('')
       + (A.faltan.length ? '<details style="margin-top:6px"><summary style="cursor:pointer;font-weight:700;color:#b42318">Las que faltan (' + A.faltan.length + ')</summary>'
          + A.faltan.map(function(x){ return '<div style="font-size:13px;padding:3px 0;border-top:1px solid #f1f4f7">' + esc(x[2]) + ' · <b>' + esc(x[1]) + '</b> <span style="color:#6b7785">(' + esc(x[0]) + ')</span></div>'; }).join('') + '</details>' : '')
       + '</div>';
  }
  /* ---- gondola ---- */
  if(R.gon){
    var G2 = R.gon;
    h += '<div class="pcard"><div class="pct">GÓNDOLA · ' + esc(nmes(G2.mes)) + '</div>'
       + '<div class="phint">Frentes contados en ' + G2.bocas.length + ' boca(s): <b>' + pmil(G2.tot[0]) + '</b> en góndola y <b>' + pmil(G2.tot[1]) + '</b> en puntas e islas. Nuestra parte contra el objetivo de Branca.</div>'
       + '<div style="display:flex;flex-wrap:wrap;gap:8px;margin:8px 0">';
    G2.obj.forEach(function(o){
      var hay = o[2] !== null, br = hay ? o[2] - o[1] : 0;
      var col = !hay ? '#8a95a0' : (br >= 0 ? '#1a7f4b' : (br > -0.05 ? '#9a6b11' : '#b4342a'));
      h += '<div style="flex:1;min-width:130px;border:1px solid #dde3ea;border-radius:10px;padding:8px">'
         + '<div style="font-size:11px;color:#5b6b7a;text-transform:uppercase">' + esc(o[0]) + '</div>'
         + '<div style="font-size:22px;font-weight:800;color:' + col + '">' + pc(o[2]) + '</div>'
         + '<div style="font-size:12px;color:#5b6b7a">objetivo ' + pc(o[1]) + '</div></div>';
    });
    h += '</div><table ' + T + '><tr><th ' + TD + '>Boca</th><th ' + TD + '>Quién · cuándo</th><th ' + TDR + '>Frentes</th><th ' + TDR + '>Total</th></tr>';
    var TD0 = TD.replace('border-bottom:1px solid #e6ebf0;', ''), TDR0 = TDR.replace('border-bottom:1px solid #e6ebf0;', '');
    G2.bocas.forEach(function(b){
      h += '<tr><td ' + TD0 + '><b>' + esc(b[0]) + '</b>' + (b[1] && b[1] !== b[0] ? '<br><span style="color:#5b6b7a">' + esc(b[1]) + '</span>' : '') + '</td>'
         + '<td ' + TD0 + '>' + esc(b[2]) + (b[3] ? '<br><span style="color:#5b6b7a">' + esc(fcorta(b[3])) + '</span>' : '') + '</td>'
         + '<td ' + TDR0 + '>' + pmil(b[4] + b[5]) + '</td><td ' + TDR0 + '><b>' + pc(b[7]) + '</b></td></tr>';
      /* v189: debajo de cada boca, su parte en cada objetivo, con el color del semaforo */
      var po = b[8] || [null, null, null, null];
      if(!b[8]) po[0] = b[6];
      h += '<tr><td colspan="4" style="padding:2px 6px 10px;border-bottom:1px solid #e3e8ee"><div style="display:flex;flex-wrap:wrap;gap:6px">'
         + G2.obj.map(function(o, i){
             var x = po[i], hay = x !== null && x !== undefined, br = hay ? x - o[1] : 0;
             var col = !hay ? '#8a95a0' : (br >= 0 ? '#1a7f4b' : (br > -0.05 ? '#9a6b11' : '#b4342a'));
             return '<span style="border:1px solid #dde3ea;border-radius:8px;padding:3px 7px;font-size:12px;white-space:nowrap">'
                  + esc(o[0]) + ' <b style="color:' + col + '">' + (hay ? pc(x) : '—') + '</b></span>';
           }).join('')
         + '</div></td></tr>';
    });
    h += '</table></div>';
  }
  /* ---- precios ---- */
  if(R.pre){
    var P = R.pre;
    h += '<div class="pcard"><div class="pct">PRECIOS · ' + esc(nmes(P.mes)) + '</div>'
       + '<div class="phint">' + P.filas.length + (P.tot ? ' de ' + P.tot : '') + ' comercio(s) relevados. Promedio, mínimo y máximo de lo que se vio en la góndola; «no tienen» son los que marcaron que no lo hay.</div>'
       + '<table ' + T + '><tr><th ' + TD + '>Artículo</th><th ' + TDR + '>Promedio</th><th ' + TDR + '>Mín – máx</th><th ' + TDR + '>Vistos</th></tr>';
    var gAnt = '';
    P.cols.forEach(function(c, i){
      var r = P.res[i];
      if(c[3] && c[3] !== gAnt){ gAnt = c[3]; h += '<tr><td colspan="4" style="padding:8px 4px 3px;font-weight:800;color:#0f5a4a">' + esc(c[3]) + '</td></tr>'; }
      h += '<tr' + (c[2] ? ' style="background:#eef7f1"' : '') + '><td ' + TD + '>' + (c[2] ? '<b>' + esc(c[1]) + '</b>' : esc(c[1])) + '</td>'
         + '<td ' + TDR + '>' + (r[3] ? '<b>' + pz(r[0]) + '</b>' : '—') + '</td>'
         + '<td ' + TDR + '>' + (r[3] ? pz(r[1]) + ' – ' + pz(r[2]) : '') + '</td>'
         + '<td ' + TDR + '>' + r[3] + (r[4] ? ' <span style="color:#b4342a">(' + r[4] + ' no)</span>' : '') + '</td></tr>';
    });
    h += '</table>';
    h += '<div class="phint" style="margin-top:10px"><b>Comercio por comercio</b> (tocá uno para ver sus precios)</div>';
    P.filas.forEach(function(f){
      var n = 0; f[3].forEach(function(x){ if(x !== null) n++; });
      h += '<details style="border-top:1px solid #e6ebf0;padding:6px 0"><summary style="cursor:pointer"><b>' + esc(f[0]) + '</b> '
         + '<span style="color:#5b6b7a;font-size:12px">' + esc(f[1]) + (f[2] ? ' · ' + esc(fcorta(f[2])) : '') + ' · ' + n + ' de ' + P.cols.length + '</span></summary>'
         + '<table ' + T + '>';
      P.cols.forEach(function(c, i){
        var x = f[3][i]; if(x === null) return;
        h += '<tr><td ' + TD + '>' + esc(c[1]) + '</td><td ' + TDR + '>' + (x > 0 ? pz(x) : '<span style="color:#b4342a">no tiene</span>') + '</td></tr>';
      });
      h += '</table></details>';
    });
    h += '</div>';
  }
  if(!h) h = '<div class="pcard"><div class="phint">Todavía no llegó ningún relevamiento de precios ni de góndola.</div></div>';
  return h;
}
function ppestanas(){
  /* OJO: esto lo llama tambien la hoja del vendedor comun, que no tiene
     tablero. Sin el chequeo de PAN se caia la hoja de los 13 vendedores. */
  var tbT = (PAN && typeof tbHay === 'function' && tbHay()) ? '<button class="tab'+(VISTA==='tb'?' act':'')+'" onclick="verVista(\'tb\')">Tablero Branca</button>' : '';
  var bfT = (PAN && PAN.bf && PAN.bf.cli && PAN.bf.cli.length) ? '<button class="tab'+(VISTA==='bf'?' act':'')+'" onclick="verVista(\'bf\')">Branca Fábrica</button>' : '';
  var camT = (PAN && PAN.tipo === 'duenio' && (PAN.cam || PAN.hac || PAN.hda)) ? '<button class="tab'+(VISTA==='cam'?' act':'')+'" onclick="verVista(\'cam\')">Campo</button>' : '';
  if(PAN && (PAN.rel || tbT || bfT || camT) && (!G.vs || !G.vs.length)) return ptabs4('<div class="tabs"><button class="tab'+((VISTA!=='rel'&&VISTA!=='tb'&&VISTA!=='bf'&&VISTA!=='cam')?' act':'')+'" onclick="verVista(\'pan\')">Tablero</button>'
       + tbT + bfT + (PAN.rel ? '<button class="tab'+(VISTA==='rel'?' act':'')+'" onclick="verVista(\'rel\')">Relevamientos</button>' : '') + camT + '</div>');
  if(!PAN || !G.vs || !G.vs.length) return '';
  var yo = PAN.tipo === 'sup' ? 'Mi cartera' : 'Mi cartera';
  var ot = PAN.tipo === 'sup' ? 'Supervisión' : PAN.tipo === 'branca' ? 'Branca' : 'Tablero';
  return ptabs4('<div class="tabs"><button class="tab'+((VISTA!=='pan'&&VISTA!=='rel'&&VISTA!=='tb'&&VISTA!=='bf'&&VISTA!=='cam')?' act':'')+'" onclick="verVista(\'yo\')">'+yo+'</button>'
       + '<button class="tab'+(VISTA==='pan'?' act':'')+'" onclick="verVista(\'pan\')">'+ot+'</button>'
       + tbT + bfT + (PAN.rel ? '<button class="tab'+(VISTA==='rel'?' act':'')+'" onclick="verVista(\'rel\')">Relevamientos</button>' : '') + camT + '</div>');
}
function ptabs4(s){ var n = s.split('<button').length - 1; return n >= 4 ? s.replace('class="tabs"', 'class="tabs t4"') : s; }
function pintarPanel(){
  if(BFPANT && PAN && PAN.bf){ document.body.style.background=''; document.body.className='';
    document.body.innerHTML = bfHojaHtml({nom:(PAN.tit||'Dirección'), bf:PAN.bf}); return; }
  if(VISTA === 'tvtb'){ document.body.style.background = '#0d1f3a'; document.body.className = 'tvon';
    document.body.innerHTML = ptvTb(); aplicarEsc(); return; }
  if(VISTA === 'tv'){ document.body.style.background = '#0d1f3a'; document.body.className = 'tvon';
    document.body.innerHTML = ptv(); aplicarEsc(); return; }
  document.body.style.background = ''; document.body.className = '';
  var h = '<div class="enc"><div class="encTxt"><h1>'+esc(PAN.tit)+'</h1>'
        + '<div class="sub">Datos al '+fcorta(PAN.gen)+'</div></div>'
        + '<img class="logo" src="'+LOGO+'" alt=""></div>';
  try{ h += '<div style="margin:6px 10px 2px">' + aydBoton() + '</div>'; }catch(e){}
  h += ppestanas();
  try{ if((!G.vs || !G.vs.length) && VISTA !== 'cam' && VISTA !== 'rel' && VISTA !== 'tb' && VISTA !== 'bf' && typeof actBotonDuenio === 'function') h += actBotonDuenio(); }catch(e){}
  try{ if(typeof fgBoton === 'function') h += fgBoton(); }catch(e){}
  if(VISTA === 'pan'){ try{ var _sA = (typeof svBloqueA === 'function') ? svBloqueA(elVend(quien)) : ''; if(_sA){ h += _sA; } else { var _svc = (typeof svChip === 'function') ? svChip() : ''; if(_svc) h += '<div class="chipBarra" style="margin:2px 10px 0">'+_svc+'</div>'; } }catch(e){} }
  if(VISTA === 'pan'){ try{ var _zmc = (typeof zmChip === 'function') ? zmChip() : ''; if(_zmc) h += '<div class="chipBarra" style="margin:2px 10px 0">'+_zmc+'</div>'; }catch(e){} }
  if(VISTA === 'pan' && (!G.vs || !G.vs.length)){ try{ var _kcd = (typeof catChip === 'function') ? catChip() : ''; if(_kcd) h += '<div class="chipBarra" style="margin:2px 10px 0">'+_kcd+'</div>'; }catch(e){} }
  if(VISTA === 'cam' && PAN.tipo === 'duenio' && (PAN.cam || PAN.hac || PAN.hda)){ document.body.innerHTML = h + '<div class="pwrap">' + ppanHda() + ppanHac() + ppanCampo() + escBarra() + '</div>'; aplicarEsc(); return; }
  if(VISTA === 'rel' && PAN.rel){ document.body.innerHTML = h + '<div class="pwrap">' + prelTelefono() + escBarra() + '</div>'; aplicarEsc(); return; }
  if(VISTA === 'tb' && tbHay()){ document.body.innerHTML = h + '<div class="pwrap">' + ppanTb() + escBarra() + '</div>'; aplicarEsc(); return; }
  if(VISTA === 'bf' && PAN.bf && PAN.bf.cli && PAN.bf.cli.length){ document.body.innerHTML = h + bfHojaHtml({nom:(PAN.tit||'Dirección'), bf:PAN.bf}, 1); aplicarEsc(); return; }
  h += '<div class="pwrap">';
  if(G.rec) h += '<div class="recado"><b>Aviso:</b> '+esc(G.rec)+'</div>';
  h += ppanMsg();
  h += ppanPortada();
  if(PAN.tipo === 'branca'){
    h += ppanBranca();
    h += ppanCamp();
    h += ppanInd();
    h += ppanFaltantes();
    h += ppanPortafolio();
    h += ppanCaidos();
  } else {
    var n = PAN.vs.length;
    h += ppanTotal(PAN.tipo === 'duenio' ? 'Facturación de la empresa' : 'Facturación del grupo', n + ' vendedores');
    if(PAN.tipo === 'duenio') h += ppanStock();
    if(PAN.tipo === 'duenio') h += ppanFlota();
    h += ppanCamp();
    if(false && PAN.bf && PAN.bf.cli && PAN.bf.cli.length){
      h += '<button class="bfIr" onclick="bfPantalla(1)">🏭 Branca Fábrica'
        + '<span class="preIrCh">'+PAN.bf.cli.length+'</span>'
        + '<span class="preIrSub">Los clientes que Branca factura directo — aparte de la facturación de la empresa</span></button>';
    }
    h += '<div class="pcard pazulc"><b>Para revisar con cada vendedor</b>'
       + '<div class="phint">Letra grande, uno por pantalla, sin la facturación de la empresa. Para el televisor o la computadora.</div>'
       + '<button class="pbtn" onclick="verVista(\'tv\')">Abrir modo pantalla</button></div>';
    if(PAN.cta) h += '<div class="pcard pazulc"><b>Tu cuenta más grande</b>'
       + '<div class="phint">'+esc(PAN.cta.c)+' — está en la pestaña de tu cartera, arriba de todo.</div></div>';
    h += prank('branca', '1º · BRANCA — cómo viene cada uno', 'Es lo que más factura. Primero esto.');
    h += prank('CELUSAL', '2º · CELUSAL — cómo viene cada uno', '');
    h += ppanResto();
    h += '<div class="pcard"><div class="pct">4º · Cada uno, con todo</div>'
       + '<div class="phint">Branca, Celusal, el resto de las líneas y sus clientes caídos.</div>';
    PAN.vs.forEach(function(x){ h += pvend(x, PAN.tipo === 'duenio'); });
    h += '</div>';
    if(PAN.lem && PAN.lem.length > 2){
      h += '<div class="pcard"><div class="pct">Litros de Branca de la empresa, mes por mes</div>'
         + '<div class="phint">Sacado artículo por artículo. Es dato exacto.</div>'
         + pcols(PAN.lem, function(v){ return pmil(v/1000)+'k'; }, 'pc21') + '</div>';
    }
    h += ppanInd();
    h += ppanFaltantes();
    h += ppanPortafolio();
    h += ppanCaidos();
    h += ppanAlertas();
  }
  h += escBarra() + '</div>';
  document.body.innerHTML = h;
  aplicarEsc();
}
/* ===== 3.52 EL MAPA DE ZONAS (supervision y direccion) =====
   zmD() lo arma la oficina (zonTelDatos). Pantalla aparte, encima de todo: se abre
   desde el tablero, desde el modo pantalla (todos o un vendedor) y se cierra con la X. */
var ZM = {v:-1, r:0, est:-1, hoy:0, sel:null, map:null, cap:null, mk:{}, rec:'', gps:''};
var ZM_COLE = ['#1f9d55','#e0a800','#d62728','#9aa5b1'];
var ZM_ESTN = ['Compró este mes','Este mes todavía no','Caídos','Sin compras'];
var ZM_CIU = ['Resistencia','Corrientes','Interior'];
var ZM_DSEM = ['Dom','Lun','Mar','Mié','Jue','Vie','Sáb'];
/* 3.63: el mapa viene en el tablero (PAN.zm, supervision) o en la app del vendedor (G.zm, solo lo suyo) */
function zmD(){ try{ if(typeof PAN !== 'undefined' && PAN && PAN.zm) return PAN.zm; }catch(e){} try{ if(typeof G !== 'undefined' && G && G.zm) return G.zm; }catch(e){} return null; }
function zmHay(){ var z = zmD(); return !!(z && z.K && z.K.length); }
function zmChipV(){ var z = zmD(); return (z && z.vend && z.K && z.K.length) ? '<button class="chipB a" onclick="zmAbrir(' + "'" + zmEsc(z.V[0][0]) + "'" + ')">🗺 Mi mapa</button>' : ''; }
function zmChip(){ return zmHay() ? '<button class="chipB" onclick="zmAbrir(\'\')">🗺 Mapa de zonas</button>' : ''; }
function zmEsc(t){ return String(t == null ? '' : t).replace(/[&<>"']/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
function zmPlata(n){ n = Number(n) || 0; if(n >= 999500) return '$ ' + (n / 1e6).toLocaleString('es-AR', {maximumFractionDigits:1}) + ' M'; return '$ ' + Math.round(n).toLocaleString('es-AR'); }
function zmVerImp(){ return typeof VERIMP === 'undefined' ? true : !!VERIMP; }
/* 4.42: [stated] 2/1/2027 «no pueden ver el mapa de visitas del día de mañana como para programar el día»: además de «Hoy» hay «Mañana»
   (el día hábil que sigue: el sábado pasa al lunes). ZM.dia = el día elegido (0-6) o null = hoy. */
function zmDiaN(){ return (ZM.dia === null || ZM.dia === undefined) ? new Date().getDay() : ZM.dia; }
function zmMananaN(){ var d = new Date().getDay() + 1; if(d > 6) d = 0; if(d === 0) d = 1; return d; }
function zmHoyDia(){ return ZM_DSEM[zmDiaN()]; }
function zmVi(id){ var V = zmD().V; for(var i = 0; i < V.length; i++) if(String(V[i][0]) === String(id)) return i; return -1; }
/* ¿la zona z de la ciudad r es del vendedor elegido (y del dia, si esta prendido «hoy»)? */
function zmZonaPasa(r, z){
  var H = (zmD().H || {})[r === 0 ? 'R' : 'C'] || {}, h = H[String(z)];
  if(ZM.v >= 0 && (!h || h[0] !== ZM.v)) return false;
  if(ZM.hoy && (!h || String(h[1]).split(',').indexOf(zmHoyDia()) < 0)) return false;
  return true;
}
function zmCliPasa(k, conEst){
  if(k[2] !== ZM.r) return false;
  if(ZM.v >= 0 && k[7].indexOf(ZM.v) < 0) return false;
  if(ZM.hoy){
    var hd = zmDiaN();
    if(k[5] !== null && ZM.r !== 2){ if(!zmZonaPasa(ZM.r, k[5])) return false; }
    else if(String(k[15] || '').indexOf(String(hd)) < 0) return false;
  }
  if(conEst && ZM.est >= 0 && k[6] !== ZM.est) return false;
  return true;
}
function zmAbrir(id){
  if(!zmHay()) return;
  ZM.v = id ? zmVi(id) : -1; ZM.est = -1; ZM.sel = null;
  /* la ciudad: donde tiene mas clientes el vendedor elegido */
  var n = [0, 0, 0]; zmD().K.forEach(function(k){ if(ZM.v < 0 || k[7].indexOf(ZM.v) > -1) n[k[2]]++; });
  ZM.r = n[1] > n[0] && n[1] >= n[2] ? 1 : (n[2] > n[0] && n[2] > n[1] ? 2 : 0);
  ZM.hoy = zmD().vend ? 1 : 0; ZM.dia = null; ZM.rec = ''; ZM.gps = ''; ZM.kn = null;
  var ov = document.getElementById('zmOv');
  if(!ov){ ov = document.createElement('div'); ov.id = 'zmOv'; document.body.appendChild(ov); }
  ov.style.cssText = 'position:fixed;inset:0;z-index:9500;background:#f2f4f6;display:flex;flex-direction:column;font-family:Arial,sans-serif;color:#1d2733';
  /* 3.56: [stated] 16/12/2026 «entré pero no hay para salir solo cerré nomás»: en el iPhone la barra de arriba (con la ✕)
     quedaba debajo de la hora y la bateria. Ahora deja el lugar del reloj (safe-area), hay «← Volver» abajo y el gesto o
     el boton de atras del telefono cierra el mapa en vez de salir de la app. */
  ov.innerHTML = '<div id="zmTop" style="padding:calc(8px + env(safe-area-inset-top, 0px)) 10px 4px;background:#fff;border-bottom:1px solid #dde3ea"></div>'
    + '<div id="zmMapa" style="flex:1 1 55%;min-height:200px;background:#e8eef3"></div>'
    + '<div id="zmAbajo" style="flex:1 1 45%;overflow:auto;padding:8px 10px 30px;background:#f2f4f6"></div>'
    + '<button onclick="zmCerrar()" style="position:absolute;left:10px;bottom:calc(12px + env(safe-area-inset-bottom, 0px));z-index:9600;background:#1d2733;color:#fff;border:0;border-radius:22px;padding:10px 16px;font-size:15px;box-shadow:0 2px 8px rgba(0,0,0,.3)">← Volver</button>';
  try{ if(!ZM.hist){ history.pushState({zm:1}, ''); ZM.hist = 1; } }catch(e){}
  zmTop();
  if(window.L && window.L.map) zmMapa();
  else {
    if(!navigator.onLine){ document.getElementById('zmMapa').innerHTML = '<div style="padding:20px;color:#5b6b7a">Sin señal: el mapa no carga. Las listas de abajo andan igual.</div>'; }
    else {
      var cs = document.createElement('link'); cs.rel = 'stylesheet'; cs.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css'; document.head.appendChild(cs);
      var sc = document.createElement('script'); sc.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js'; sc.onload = zmMapa;
      sc.onerror = function(){ var e = document.getElementById('zmMapa'); if(e) e.innerHTML = '<div style="padding:20px;color:#5b6b7a">No pude cargar el mapa. Las listas de abajo andan igual.</div>'; };
      document.head.appendChild(sc);
    }
  }
  zmAbajo();
}
window.addEventListener('popstate', function(){ if(ZM.hist){ ZM.hist = 0; zmCerrar(true); } });
function zmCerrar(porAtras){
  if(!porAtras && ZM.hist){ ZM.hist = 0; try{ history.back(); }catch(e){} }
  try{ if(document.fullscreenElement && document.exitFullscreen) document.exitFullscreen(); }catch(e){}
  if(ZM.map){ try{ ZM.map.remove(); }catch(e){} ZM.map = null; }
  ZM.gps = '';
  var ov = document.getElementById('zmOv'); if(ov) ov.remove();
}
function zmGrande(){
  var ov = document.getElementById('zmOv'); if(!ov) return;
  try{
    if(document.fullscreenElement){ document.exitFullscreen(); }
    else if(ov.requestFullscreen){ ov.requestFullscreen().then(function(){ setTimeout(function(){ if(ZM.map) ZM.map.invalidateSize(); }, 300); }); }
    else if(ov.webkitRequestFullscreen){ ov.webkitRequestFullscreen(); }
  }catch(e){}
  setTimeout(function(){ if(ZM.map) ZM.map.invalidateSize(); }, 500);
}
function zmSoloMapa(){ var a = document.getElementById('zmAbajo'); if(!a) return; a.style.display = a.style.display === 'none' ? '' : 'none'; zmGpsLugar(); zmTop(); setTimeout(function(){ if(ZM.map) ZM.map.invalidateSize(); }, 80); }
function zmTop(){
  var Z = zmD(), el = document.getElementById('zmTop'); if(!el) return;
  if(ZM.gps){ el.innerHTML = zmGpsTop(); return; }   /* 4.04 */
  var B = 'border:1px solid #c9d3dd;background:#fff;border-radius:16px;padding:5px 10px;font-size:13px;margin:2px 3px 2px 0;';
  var BA = 'border:1px solid #1d4ed8;background:#1d4ed8;color:#fff;border-radius:16px;padding:5px 10px;font-size:13px;margin:2px 3px 2px 0;';
  var h = '<div style="display:flex;align-items:center;gap:6px"><b style="font-size:16px;flex:1">🗺 ' + (ZM.v >= 0 ? zmEsc(Z.V[ZM.v][1]) : 'Todas las zonas') + '</b>'
    + '<button style="' + B + '" onclick="zmSoloMapa()">' + (document.getElementById('zmAbajo') && document.getElementById('zmAbajo').style.display === 'none' ? 'Ver listas' : 'Solo mapa') + '</button>'
    + '<button style="' + B + '" onclick="zmGrande()" title="Pantalla completa">⛶</button>'
    + '<button style="' + B + 'font-weight:700" onclick="zmCerrar()">✕</button></div>';
  h += '<div style="display:flex;flex-wrap:wrap;align-items:center;margin-top:4px">';
  if(!Z.vend){
    h += '<select onchange="zmVend(this.value)" style="font-size:14px;padding:4px;margin-right:4px;max-width:46%"><option value="-1">Todos los vendedores</option>';
    Z.V.forEach(function(v, i){ h += '<option value="' + i + '"' + (i === ZM.v ? ' selected' : '') + '>' + zmEsc(v[0] + ' · ' + v[1]) + '</option>'; });
    h += '</select>';
  }
  /* 4.04: el dia del vendedor con el GPS (como en la oficina) */
  if(ZM.v >= 0 && (Z.GD || {})[ZM.v]) h += '<button style="' + B + 'background:#111827;color:#fff;border-color:#111827;font-weight:700" onclick="zmGps(zmGpsUlt())">📍 Día del vendedor</button>';
  /* 3.63: el recorrido de un dia (de los pedidos de la venta) */
  var RD = (Z.RD || {})[ZM.v];
  if(ZM.v >= 0 && RD){
    var fs = Object.keys(RD).sort().reverse();
    h += '<select onchange="zmRec(this.value)" style="font-size:14px;padding:4px;margin-right:4px;' + (ZM.rec ? 'background:#1d4ed8;color:#fff' : '') + '"><option value="">📍 Recorrido…</option>';
    fs.forEach(function(f){ h += '<option value="' + f + '"' + (f === ZM.rec ? ' selected' : '') + '>' + zmFechaTxt(f) + '</option>'; });
    h += '</select>';
  }
  [0, 1, 2].forEach(function(r){ h += '<button style="' + (ZM.r === r ? BA : B) + '" onclick="zmCiudad(' + r + ')">' + ZM_CIU[r] + '</button>'; });
  h += '<button style="' + (ZM.hoy && (ZM.dia === null || ZM.dia === undefined) ? BA : B) + '" onclick="zmHoy()">Hoy (' + ZM_DSEM[new Date().getDay()] + ')</button>'
    + '<button style="' + (ZM.hoy && ZM.dia === zmMananaN() ? BA : B) + '" onclick="zmManana()">Mañana (' + ZM_DSEM[zmMananaN()] + ')</button></div>';
  if(ZM.rec){ el.innerHTML = h + '</div>'; return; }
  var cu = [0, 0, 0, 0]; Z.K.forEach(function(k){ if(zmCliPasa(k, false)) cu[k[6]]++; });
  h += '<div style="display:flex;flex-wrap:wrap;margin-top:2px"><button style="' + (ZM.est < 0 ? BA : B) + '" onclick="zmEst(-1)">Todos ' + (cu[0] + cu[1] + cu[2] + cu[3]) + '</button>';
  [0, 1, 2, 3].forEach(function(e){ h += '<button style="' + (ZM.est === e ? BA : B) + '" onclick="zmEst(' + e + ')"><span style="color:' + (ZM.est === e ? '#fff' : ZM_COLE[e]) + '">●</span> ' + ['Compró', 'Todavía no', 'Caídos', 'Nunca'][e] + ' ' + cu[e] + '</button>'; });
  h += '</div>';
  try{ var nv = 0; (zmD().K || []).forEach(function(k){ if(k[17] && k[3] !== null && zmCliPasa(k, true)) nv++; }); if(nv) h += '<div style="font-size:12px;margin-top:3px"><span style="display:inline-block;width:9px;height:9px;border-radius:50%;border:2.5px solid #7c3aed;vertical-align:-1px"></span> ' + nv + ' visitados este mes que no compraron</div>'; }catch(e){}   /* 4.01 */
  el.innerHTML = h;
}
function zmVend(i){ ZM.v = +i; ZM.sel = null; ZM.rec = ''; ZM.gps = ''; var n = [0, 0, 0]; zmD().K.forEach(function(k){ if(ZM.v < 0 || k[7].indexOf(ZM.v) > -1) n[k[2]]++; }); if(ZM.v >= 0 && !n[ZM.r]) ZM.r = n[1] > n[0] && n[1] >= n[2] ? 1 : (n[2] > n[0] ? 2 : 0); zmTodo(true); }
function zmCiudad(r){ ZM.r = r; ZM.sel = null; zmTodo(true); }
function zmHoy(){ var yaHoy = ZM.hoy && (ZM.dia === null || ZM.dia === undefined); ZM.hoy = yaHoy ? 0 : 1; ZM.dia = null; ZM.sel = null; zmTodo(true); }
function zmManana(){ var m = zmMananaN(), ya = ZM.hoy && ZM.dia === m; ZM.hoy = ya ? 0 : 1; ZM.dia = ya ? null : m; ZM.sel = null; zmTodo(true); }
function zmEst(e){ ZM.est = e; zmTodo(false); }
function zmTodo(enc){ zmGpsLugar(); zmTop(); zmDibujar(enc); zmAbajo(); }
function zmMapa(){
  var LF = window.L, el = document.getElementById('zmMapa'); if(!LF || !el) return;
  if(ZM.map){ try{ ZM.map.remove(); }catch(e){} ZM.map = null; }
  ZM.map = LF.map(el, {preferCanvas:true});
  var F = ['https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'], fi = 0, err = 0, ok = 0;   /* 3.68: Esri primero (OpenStreetMap bloquea algunas apps con una imagen «Access blocked» que no da error) */
  var tl = LF.tileLayer(F[0], {maxZoom:19, attribution:'Esri · calles © OpenStreetMap'}).addTo(ZM.map);
  tl.on('tileerror', function(){ err++; if(err > 8 && !ok && fi < F.length - 1){ fi++; err = 0; tl.setUrl(F[fi]); } });
  tl.on('tileload', function(){ ok++; });
  ZM.rend = LF.canvas({padding:0.3, tolerance:6});
  ZM.cZ = LF.layerGroup().addTo(ZM.map); ZM.cC = LF.layerGroup().addTo(ZM.map); ZM.cT = LF.layerGroup().addTo(ZM.map);
  ZM.map.setView([-27.455, -58.985], 12);
  ZM.map.on('zoomend', zmEtiquetas);
  zmDibujar(true);
}
function zmP(L){ var o = [], a = 0, b = 0; for(var i = 0; i + 1 < L.length; i += 2){ a += L[i]; b += L[i + 1]; o.push([a / 1e5, b / 1e5]); } return o; }
function zmColZona(r, z){ var h = ((zmD().H || {})[r === 0 ? 'R' : 'C'] || {})[String(z)]; return h ? zmD().V[h[0]][2] : '#777'; }
function zmDibujar(enc){
  var LF = window.L, Z = zmD(); if(!ZM.map || !LF) return;
  ZM.cZ.clearLayers(); ZM.cC.clearLayers(); ZM.cT.clearLayers(); ZM.mk = {};
  if(ZM.gps){ zmGpsDibujar(enc); return; }   /* 4.04 */
  var rk = ZM.r === 0 ? 'R' : 'C', pts = [];
  if(ZM.r !== 2 && Z.B && Z.B[rk]){
    Z.B[rk].forEach(function(b){ var pa = zmZonaPasa(ZM.r, b[0]);
      LF.polygon(zmP(b[1]), {renderer:ZM.rend, stroke:false, fillColor:zmColZona(ZM.r, b[0]), fillOpacity:pa ? 0.38 : 0.05, interactive:false}).addTo(ZM.cZ); });
    (Z.D[rk] || []).forEach(function(d){ LF.polyline(zmP(d), {renderer:ZM.rend, color:'#111', weight:2.4, interactive:false}).addTo(ZM.cZ); });
    (Z.X[rk] || []).forEach(function(x){ var pa = zmZonaPasa(ZM.r, x[0]);
      LF.polyline(zmP(x[1]), {renderer:ZM.rend, color:pa ? zmColZona(ZM.r, x[0]) : '#bbb', weight:2, dashArray:'6 5', interactive:false}).addTo(ZM.cZ); });
    zmEtiquetas();
  }
  if(ZM.rec){ zmRecDibujar(enc); return; }
  Z.K.forEach(function(k, i){
    if(k[3] === null || !zmCliPasa(k, true)) return;
    var ll = [k[3] / 1e5, k[4] / 1e5]; pts.push(ll);
    var m = k[16] ? LF.circleMarker(ll, {renderer:ZM.rend, radius:6, color:ZM_COLE[k[6]], weight:3, fillColor:'#fff', fillOpacity:0.85})   /* sin GPS: aproximada por la direccion */
      : LF.circleMarker(ll, {renderer:ZM.rend, radius:6, color:'#fff', weight:1.2, fillColor:ZM_COLE[k[6]], fillOpacity:0.95});
    m.on('click', function(){ zmVerCli(i, false); });
    m.addTo(ZM.cC); ZM.mk[i] = m;
    if(k[17]) LF.circleMarker(ll, {renderer:ZM.rend, radius:10, color:'#7c3aed', weight:2.5, fill:false, interactive:false}).addTo(ZM.cC);   /* 4.01: visitado este mes y no compró */
  });
  if(ZM.sel !== null && Z.K[ZM.sel] && Z.K[ZM.sel][3] !== null){ var s = Z.K[ZM.sel];
    LF.circleMarker([s[3] / 1e5, s[4] / 1e5], {renderer:ZM.rend, radius:15, color:'#1d4ed8', weight:3, fill:false, interactive:false}).addTo(ZM.cC); }
  if(enc){
    /* sin los que quedaron lejos (una ubicacion mal cargada no tiene que achicar todo el mapa) */
    var cen = ZM.r === 1 ? [-27.48, -58.81] : [-27.46, -58.98];
    var P = ZM.r === 2 ? pts : pts.filter(function(p){ return Math.abs(p[0] - cen[0]) < 0.2 && Math.abs(p[1] - cen[1]) < 0.22; });
    if(!P.length) P = pts;
    if(P.length > 40 && ZM.r !== 2){
      var la = P.map(function(p){ return p[0]; }).sort(function(a, b){ return a - b; }), lo = P.map(function(p){ return p[1]; }).sort(function(a, b){ return a - b; }), q = Math.floor(P.length * 0.03);
      P = [[la[q], lo[q]], [la[la.length - 1 - q], lo[lo.length - 1 - q]]];
    }
    if(P.length) ZM.map.fitBounds(P, {padding:[14, 14], maxZoom:15});
    else ZM.map.setView(ZM.r === 1 ? [-27.48, -58.81] : ZM.r === 2 ? [-27.0, -59.5] : [-27.455, -58.985], ZM.r === 2 ? 7 : 12);
  }
}
/* el numero de cada zona: con el mapa lejos se encima todo, asi que el nombre del vendedor sale recien de cerca */
function zmEtiquetas(){
  var LF = window.L, Z = zmD(); if(!ZM.map || !LF || !ZM.cT) return;
  ZM.cT.clearLayers(); if(ZM.r === 2 || ZM.gps) return;
  var rk = ZM.r === 0 ? 'R' : 'C', zo = ZM.map.getZoom();
  if(zo < 12) return;
  (Z.T[rk] || []).forEach(function(t){ var pa = zmZonaPasa(ZM.r, t[0]); if(!pa && ZM.v >= 0) return;
    var h = (Z.H[rk] || {})[String(t[0])];
    LF.marker([t[1] / 1e5, t[2] / 1e5], {interactive:false, icon:LF.divIcon({className:'', iconSize:null,
      html:'<div style="font:700 ' + (zo >= 14 ? 16 : 13) + 'px Arial;color:#000;text-shadow:0 0 3px #fff,0 0 3px #fff,0 0 3px #fff;white-space:nowrap;transform:translate(-50%,-50%)">' + t[0]
        + (h && ZM.v < 0 && zo >= 14 ? ' <span style="font-size:11px;font-weight:600">' + zmEsc(Z.V[h[0]][1]) + '</span>' : '') + '</div>'})}).addTo(ZM.cT); });
}
function zmCliHtml(i){
  var k = zmD().K[i], imp = zmVerImp();
  var h = '<div style="font-weight:700;font-size:15px">' + zmEsc(k[1]) + ' <span style="color:#5b6b7a;font-weight:400;font-size:12px">#' + zmEsc(k[0]) + '</span></div>'
    + '<div style="font-size:13px;margin:3px 0"><span style="color:' + ZM_COLE[k[6]] + '">●</span> ' + ZM_ESTN[k[6]] + (k[17] ? ' · <span style="color:#7c3aed">visitado este mes, no compró</span>' : '')
    + (k[10] !== null ? ' · última compra hace ' + k[10] + ' días' : '') + '</div>';
  var d = [];
  if(k[11]) d.push(zmEsc(k[11]));
  if(k[5] !== null) d.push('zona ' + k[5]);
  if(k[14]) d.push(zmEsc(k[14]));
  if(d.length) h += '<div style="font-size:12px;color:#5b6b7a">' + d.join(' · ') + '</div>';
  if(imp && (k[9] || k[8])) h += '<div style="font-size:13px;margin-top:3px">' + (k[9] ? 'Promedio ' + zmPlata(k[9]) + '/mes' : '') + (k[8] ? ' · este mes ' + zmPlata(k[8]) : '') + '</div>';
  if(k[12]) h += '<div style="font-size:12px;margin-top:3px"><b>Compra:</b> ' + zmEsc(k[12]) + '</div>';
  if(k[13]) h += '<div style="font-size:12px;color:#b4342a"><b>Dejó de comprar:</b> ' + zmEsc(k[13]) + '</div>';
  var vs = k[7].map(function(x){ return zmD().V[x] ? zmD().V[x][1] : ''; }).filter(Boolean);
  if(vs.length) h += '<div style="font-size:12px;color:#5b6b7a">Vendedor: ' + zmEsc(vs.join(', ')) + '</div>';
  if(k[16]) h += '<div style="font-size:12px;color:#8a5a00;margin-top:3px">⚠ Sin GPS: ubicación aproximada por la dirección.</div>';
  if(k[3] !== null) h += '<a href="https://www.google.com/maps/dir/?api=1&destination=' + (k[3] / 1e5) + ',' + (k[4] / 1e5) + '" target="_blank" rel="noopener" style="display:inline-block;margin-top:6px;padding:6px 14px;background:#1d4ed8;color:#fff;border-radius:8px;text-decoration:none;font-size:13px">Ir ➜</a>';
  else h += '<div style="font-size:12px;color:#5b6b7a;margin-top:4px">Sin ubicación cargada en G2K.</div>';
  return h;
}
function zmVerCli(i, centrar){
  ZM.sel = i; var k = zmD().K[i];
  if(ZM.map && k[3] !== null){
    if(centrar) ZM.map.setView([k[3] / 1e5, k[4] / 1e5], Math.max(ZM.map.getZoom(), 16));
    window.L.popup({maxWidth:260}).setLatLng([k[3] / 1e5, k[4] / 1e5]).setContent(zmCliHtml(i)).openOn(ZM.map);
  }
  zmDibujar(false);
  if(!ZM.map || k[3] === null){ var a = document.getElementById('zmAbajo'); if(a){ a.scrollTop = 0; var d = document.getElementById('zmFicha'); if(d){ d.innerHTML = zmCliHtml(i); d.style.display = ''; } } }
}
function zmFila(i){
  var k = zmD().K[i], imp = zmVerImp();
  var der = (imp && k[9] ? zmPlata(k[9]) + '/mes' : '') + (k[10] !== null ? (imp && k[9] ? ' · ' : '') + k[10] + ' d' : '');
  return '<div onclick="zmVerCli(' + i + ',true)" style="display:flex;justify-content:space-between;gap:8px;padding:7px 2px;border-top:1px solid #e3e8ee;cursor:pointer;font-size:14px">'
    + '<span><span style="color:' + ZM_COLE[k[6]] + '">●</span> ' + zmEsc(k[1]) + (k[13] ? '<br><small style="color:#b4342a">dejó ' + zmEsc(k[13]) + '</small>' : (k[12] ? '<br><small style="color:#5b6b7a">' + zmEsc(k[12]) + '</small>' : '')) + '</span>'
    + '<b style="white-space:nowrap;font-size:12px;color:#5b6b7a">' + der + (k[3] === null ? ' · s/u' : '') + '</b></div>';
}
function zmCaja(t, cuerpo){ return '<div style="background:#fff;border-radius:10px;padding:8px 10px;margin-bottom:8px;border:1px solid #e1e6ec">' + (t ? '<div style="font-weight:700;margin-bottom:4px">' + t + '</div>' : '') + cuerpo + '</div>'; }
function zmAbajo(){
  var el = document.getElementById('zmAbajo'), Z = zmD(); if(!el) return;
  if(ZM.gps){ el.innerHTML = zmGpsHtml(); el.scrollTop = 0; return; }   /* 4.04 */
  if(ZM.rec){ el.innerHTML = zmRecHtml(); return; }
  var h = '<div id="zmFicha" style="display:none;background:#fff;border-radius:10px;padding:8px 10px;margin-bottom:8px;border:2px solid #1d4ed8"></div>';
  var L = []; Z.K.forEach(function(k, i){ if(zmCliPasa(k, false)) L.push(i); });
  var cu = [0, 0, 0, 0]; L.forEach(function(i){ cu[Z.K[i][6]]++; });
  var tot = L.length;
  h += zmCaja('', '<div style="display:flex;gap:6px;flex-wrap:wrap;font-size:13px">'
    + '<span><b style="font-size:20px;color:#1f9d55">' + (tot ? Math.round(cu[0] * 100 / tot) : 0) + '%</b> compró en el mes (' + cu[0] + ' de ' + tot + ')</span>'
    + '<span style="margin-left:auto"><b style="font-size:20px;color:#d62728">' + cu[2] + '</b> caídos</span></div>'
    + '<div style="font-size:11px;color:#5b6b7a;margin-top:2px">○ punto hueco = sin GPS, ubicado por la dirección · Caído = más de ' + Z.cai + ' días sin comprar · datos al ' + zmEsc(Z.gen) + (Z.lim ? '' : ' · sin los límites de las zonas') + '</div>');
  if(ZM.v < 0){
    /* todos: como viene cada vendedor (en la ciudad elegida) */
    var P = Z.V.map(function(v){ return [0, 0, 0, 0]; });
    L.forEach(function(i){ Z.K[i][7].forEach(function(x){ if(P[x]) P[x][Z.K[i][6]]++; }); });
    var fil = '';
    Z.V.forEach(function(v, x){ var p = P[x], t = p[0] + p[1] + p[2] + p[3]; if(!t) return;
      fil += '<div onclick="zmVend(' + x + ')" style="display:flex;justify-content:space-between;padding:7px 2px;border-top:1px solid #e3e8ee;cursor:pointer;font-size:14px">'
        + '<span><span style="color:' + v[2] + '">■</span> ' + zmEsc(v[0] + ' · ' + v[1]) + '</span><span style="white-space:nowrap"><b style="color:#1f9d55">' + Math.round(p[0] * 100 / t) + '%</b> · <b style="color:#d62728">' + p[2] + '</b> caídos · ' + t + '</span></div>'; });
    if(fil) h += zmCaja('Cada vendedor (tocá uno para ver solo el suyo)', fil);
  } else {
    var Hz = (Z.H || {})[ZM.r === 0 ? 'R' : 'C'] || {}, zs = Object.keys(Hz).filter(function(z){ return Hz[z][0] === ZM.v && (!ZM.hoy || String(Hz[z][1]).split(',').indexOf(zmHoyDia()) > -1); }).sort(function(a, b){ return a - b; });
    if(zs.length && ZM.r !== 2){
      var zf = '';
      zs.forEach(function(z){ var c = [0, 0, 0, 0]; L.forEach(function(i){ if(String(Z.K[i][5]) === z) c[Z.K[i][6]]++; }); var t = c[0] + c[1] + c[2] + c[3];
        zf += '<div style="display:flex;justify-content:space-between;padding:6px 2px;border-top:1px solid #e3e8ee;font-size:14px"><span><b>Zona ' + z + '</b> <small style="color:#5b6b7a">' + zmEsc(String(Hz[z][1]).replace(/,/g, ' · ')) + (Hz[z][2] ? ' · flete ' + zmEsc(Hz[z][2]) : '') + '</small></span>'
          + '<span style="white-space:nowrap">' + (t ? '<b style="color:#1f9d55">' + Math.round(c[0] * 100 / t) + '%</b> · <b style="color:#d62728">' + c[2] + '</b> caídos' : 'sin clientes') + '</span></div>'; });
      h += zmCaja('Sus zonas' + (ZM.hoy ? ((ZM.dia === null || ZM.dia === undefined) ? ' de hoy' : ' de mañana (' + zmHoyDia() + ')') : ''), zf);
    }
  }
  function lista(e, tit, max){
    var A = L.filter(function(i){ return Z.K[i][6] === e; });
    if(ZM.est >= 0 && ZM.est !== e) return '';
    if(!A.length) return '';
    A.sort(function(a, b){ return (Z.K[b][9] || 0) - (Z.K[a][9] || 0); });
    var f = ''; A.slice(0, max).forEach(function(i){ f += zmFila(i); });
    if(A.length > max) f += '<div style="font-size:12px;color:#5b6b7a;padding-top:6px">… y ' + (A.length - max) + ' más (elegí un vendedor o una zona para ver menos)</div>';
    return zmCaja('<span style="color:' + ZM_COLE[e] + '">●</span> ' + tit + ' (' + A.length + ')', f);
  }
  h += lista(2, 'Caídos: a quién hay que ir a buscar', ZM.v < 0 ? 40 : 150);
  h += lista(1, 'Compran seguido y este mes todavía no', ZM.v < 0 ? 40 : 150);
  if(ZM.est === 0) h += lista(0, 'Compraron este mes', 300);
  if(ZM.est === 3) h += lista(3, 'Sin compras en el programa', 300);
  el.innerHTML = h;
}
/* ===== 3.56 LA PERSONA DE REDES SOCIALES =====
   [stated] 16/12/2026: «crear un usuario nuevo, que no es vendedor. Es una persona que maneja las redes sociales ...
   que le aparezca el catálogo de precios y productos con toda la foto ... con precio, con todo. Y también el calendario
   del canal on y el canal off ... que carga Mariano o Erika». Su archivo (G.redes) no trae cartera ni tablero: una
   pantalla de inicio con el catálogo (con precios), la lista en Excel y el calendario de activaciones (solo mirar). */
function redesPintar(){
  if(typeof CATPANT !== 'undefined' && CATPANT){ if(catDat()){ document.body.style.background=''; document.body.className=''; document.body.innerHTML = catHoja(); catDespues(); return; } CATPANT = 0; }
  document.body.style.background = ''; document.body.className = '';
  var R = G.redes || {}, B = 'display:block;width:100%;text-align:left;border:0;border-radius:14px;padding:18px 18px;margin:0 0 12px;font-size:18px;font-weight:700;color:#fff;box-shadow:0 2px 8px rgba(0,0,0,.12)';
  var h = '<div style="padding:calc(14px + env(safe-area-inset-top, 0px)) 16px 30px;max-width:620px;margin:0 auto;font-family:Arial,sans-serif;color:#1d2733">'
    + '<div style="font-size:22px;font-weight:800;margin:6px 0 2px">Hola' + (R.nom ? ', ' + zmEsc(R.nom) : '') + '</div>'
    + '<div style="color:#5b6b7a;font-size:13px;margin-bottom:16px">Martín Castro y Cía · datos al ' + zmEsc(G.gen || '') + '</div>';
  if(catDat()){ var K = catDat();
    h += '<button style="' + B + ';background:#0e5a9b" onclick="catPantalla(1)">📒 Catálogo de productos<br><span style="font-size:13px;font-weight:400;opacity:.9">' + K.it.length + ' productos con foto y precio' + (K.vig ? ' · lista vigente ' + zmEsc(K.vig) : '') + '</span></button>'; }
  else h += '<div style="background:#fff3cd;border-radius:10px;padding:12px;margin-bottom:12px">El catálogo todavía no está cargado. Avisale a la oficina.</div>';
  if(typeof actG === 'function' && actG()){ var c = {}; try{ c = actCuenta(); }catch(e){}
    h += '<button style="' + B + ';background:#7a3fb0" onclick="actPantalla(1)">🎉 Calendario de activaciones<br><span style="font-size:13px;font-weight:400;opacity:.9">Canal ON y OFF: lo que se viene en boliches y negocios' + (c && c.sem ? ' · ' + c.sem + ' esta semana' : '') + '</span></button>'; }
  else h += '<div style="background:#eef3f9;border-radius:10px;padding:12px;margin-bottom:12px">Todavía no hay activaciones anotadas.</div>';
  h += '<div style="color:#5b6b7a;font-size:12.5px;margin-top:10px">Se actualiza solo cada vez que la oficina publica. Para ver los cambios, cerrá y volvé a abrir la app.</div></div>';
  document.body.innerHTML = h; window.scrollTo(0, 0);
}
/* ===== 3.63 EL RECORRIDO DEL DIA =====
   [stated] 17/12/2026: G2K desactiva la geolocalizacion por el consumo de datos; «el programa no es que lo abren a cada
   rato». Sin gastar datos en el telefono: los pedidos de ese dia (hora de la boleta) sobre el mapa, numerados en orden,
   contra la ruta que le tocaba. Se ve cuando la oficina carga la venta, no en el momento. */
var ZM_DSEML = ['domingo','lunes','martes','miércoles','jueves','viernes','sábado'];
function zmFechaTxt(f){ var d = new Date(f + 'T12:00:00'); return ZM_DSEML[d.getDay()] + ' ' + f.slice(8, 10) + '/' + f.slice(5, 7); }
function zmHHMM(m){ if(m === null || m === undefined) return '—'; m = Math.round(m); return Math.floor(m / 60) + ':' + ('0' + (m % 60)).slice(-2); }
function zmKn(){ if(ZM.kn) return ZM.kn; var o = {}; zmD().K.forEach(function(k, i){ o[String(k[0])] = i; }); ZM.kn = o; return o; }
function zmNomN(n){ var i = zmKn()[String(n)]; if(i !== undefined) return zmD().K[i][1]; return (zmD().N || {})[String(n)] || ('#' + n); }
function zmRec(f){ ZM.rec = f; ZM.gps = ''; ZM.sel = null; if(f){ ZM.est = -1; } zmTodo(true); }
function zmRecDia(){
  var D = ((zmD().RD || {})[ZM.v] || {})[ZM.rec]; if(!D) return null;
  var Z = zmD(), KN = zmKn();
  return visArmarDia(D, function(n){ var i = KN[n]; if(i === undefined) return null; var k = Z.K[i]; return k[3] === null ? null : [k[3] / 1e5, k[4] / 1e5]; });
}
function zmRecSaltea(){
  var RD = (zmD().RD || {})[ZM.v] || {}, dw = new Date(ZM.rec + 'T12:00:00').getDay();
  var fs = Object.keys(RD).filter(function(f){ return f <= ZM.rec && new Date(f + 'T12:00:00').getDay() === dw; }).sort().reverse().slice(0, 4);
  if(fs.length < 3) return {n:fs.length, L:[]};
  var cuenta = {};
  RD[ZM.rec][0].forEach(function(n){ cuenta[String(n)] = 0; });
  fs.forEach(function(f){ var con = {}; RD[f][1].forEach(function(x){ con[String(x[0])] = 1; }); Object.keys(cuenta).forEach(function(n){ if(!con[n]) cuenta[n]++; }); });
  var L = Object.keys(cuenta).filter(function(n){ if(cuenta[n] < fs.length) return false; var i = zmKn()[n]; return i !== undefined && zmD().K[i][9] > 0; });
  L.sort(function(a, b){ return zmD().K[zmKn()[b]][9] - zmD().K[zmKn()[a]][9]; });
  return {n:fs.length, L:L};
}
function zmRecDibujar(enc){
  var LF = window.L, Z = zmD(), R = zmRecDia(); if(!R) return;
  var KN = zmKn(), pts = [], linea = [];
  R.sin.forEach(function(n){ var i = KN[n]; if(i === undefined) return; var k = Z.K[i]; if(k[3] === null) return;
    var ll = [k[3] / 1e5, k[4] / 1e5]; pts.push(ll);
    var m = LF.circleMarker(ll, {renderer:ZM.rend, radius:6, color:'#8a96a3', weight:2.5, fillColor:'#fff', fillOpacity:0.9});
    m.on('click', function(){ zmVerCli(i, false); }); m.addTo(ZM.cC); });
  R.P.forEach(function(p, j){ var i = KN[p.n], ll = p.loc || p.g; if(!ll) return;
    pts.push(ll); if(p.m !== null) linea.push(ll);
    var col = visCol(p);
    var mk = LF.marker(ll, {icon:LF.divIcon({className:'', iconSize:null, html:'<div style="transform:translate(-50%,-50%);min-width:22px;height:22px;padding:0 4px;border-radius:11px;background:' + col + ';color:#fff;font:700 12px Arial;display:flex;align-items:center;justify-content:center;border:2px solid ' + (p.lejos ? '#b4342a' : '#fff') + ';box-shadow:0 1px 3px rgba(0,0,0,.4)">' + (j + 1) + '</div>'})});
    if(i !== undefined) mk.on('click', function(){ zmVerCli(i, false); }); mk.addTo(ZM.cC); });
  if(linea.length > 1) LF.polyline(linea, {renderer:ZM.rend, color:'#1d4ed8', weight:2.5, opacity:0.7, dashArray:'6 6', interactive:false}).addTo(ZM.cZ);
  if(ZM.sel !== null && Z.K[ZM.sel] && Z.K[ZM.sel][3] !== null){ var s = Z.K[ZM.sel];
    LF.circleMarker([s[3] / 1e5, s[4] / 1e5], {renderer:ZM.rend, radius:16, color:'#1d4ed8', weight:3, fill:false, interactive:false}).addTo(ZM.cC); }
  if(enc && pts.length) ZM.map.fitBounds(pts, {padding:[24, 24], maxZoom:16});
}
function zmRecHtml(){
  var Z = zmD(), R = zmRecDia(), KN = zmKn();
  if(!R) return zmCaja('', 'No hay datos de ese día.');
  var h = '<div id="zmFicha" style="display:none;background:#fff;border-radius:10px;padding:8px 10px;margin-bottom:8px;border:2px solid #1d4ed8"></div>';
  h += zmCaja('📍 ' + zmEsc(Z.V[ZM.v][1]) + ' · ' + zmFechaTxt(ZM.rec),
      '<div style="display:flex;gap:14px;flex-wrap:wrap;font-size:13px">'
    + '<span><b style="font-size:20px;color:#1f9d55">' + (R.nr ? Math.round(R.en * 100 / R.nr) : 0) + '%</b> de la ruta compró (' + R.en + ' de ' + R.nr + ')</span>'
    + '<span><b style="font-size:20px;color:#7b3fbf">' + R.fuera + '</b> fuera de ruta</span>'
    + (R.hayVis ? '<span><b style="font-size:20px;color:#e67e22">' + R.nv + '</b> visitados sin pedido</span>' : '')
    + '<span><b style="font-size:20px;color:#8a96a3">' + R.sin.length + '</b> de la ruta ' + (R.hayVis ? 'sin visitar' : 'sin pedido') + '</span>'
    + '<span><b style="font-size:20px">' + zmHHMM(R.h0) + '</b> a <b style="font-size:20px">' + zmHHMM(R.h1) + '</b></span></div>'
    + (R.hu.length ? '<div style="color:#b4342a;font-size:13px;margin-top:4px">⚠ ' + R.hu.length + (R.hu.length === 1 ? ' hueco' : ' huecos') + ' de más de una hora: ' + R.hu.map(function(x){ return zmHHMM(x[0]) + ' a ' + zmHHMM(x[1]); }).join(', ') + '</div>' : '')
    + (R.lej ? '<div style="color:#b4342a;font-size:13px;margin-top:4px">⚠ ' + R.lej + (R.lej === 1 ? ' visita marcada' : ' visitas marcadas') + ' a más de 300 m del local (borde rojo)</div>' : '')
    + '<div style="font-size:11px;color:#5b6b7a;margin-top:4px">' + (R.hayVis ? 'Sale de las visitas que marca en G2K y de las boletas. ' : 'Sale de la hora de cada boleta. ') + '● verde = compró, de su ruta · ● violeta = compró, fuera de ruta · ● naranja = visitado sin pedido · ○ gris = de su ruta, ' + (R.hayVis ? 'sin visitar' : 'sin pedido') + '. La línea une las visitas en orden de hora.</div>');
  var f = '', ant = null;
  R.P.forEach(function(p, j){ var i = KN[p.n], k = i !== undefined ? Z.K[i] : null;
    var gap = (ant !== null && p.m !== null) ? p.m - ant : null; if(p.m !== null) ant = p.m;
    f += '<div ' + (i !== undefined ? 'onclick="zmVerCli(' + i + ',true)" ' : '') + 'style="display:flex;gap:8px;align-items:center;padding:6px 2px;border-top:1px solid #e3e8ee;font-size:14px;cursor:pointer' + (gap !== null && gap > 60 ? ';background:#fdecea' : '') + '">'
      + '<span style="min-width:22px;height:22px;border-radius:11px;background:' + visCol(p) + ';color:#fff;font:700 12px Arial;display:inline-flex;align-items:center;justify-content:center">' + (j + 1) + '</span>'
      + '<b style="min-width:42px">' + zmHHMM(p.m) + '</b><span style="flex:1">' + zmEsc(zmNomN(p.n)) + (visEstTxt(p) ? ' <small style="color:' + visCol(p) + '">' + visEstTxt(p) + '</small>' : '') + (p.lejos ? ' <small style="color:#b4342a">⚠ marcó a ' + p.lejos.toLocaleString('es-AR') + ' m</small>' : '') + (k && k[3] === null ? ' <small style="color:#5b6b7a">s/u</small>' : '') + '</span>'
      + (gap !== null ? '<small style="color:' + (gap > 60 ? '#b4342a;font-weight:700' : '#5b6b7a') + '">+' + gap + ' min</small>' : '') + '</div>'; });
  h += zmCaja((R.hayVis ? 'Visitas' : 'Pedidos') + ' en orden (' + R.P.length + ')', f || 'Sin pedidos.');
  var S = R.sin.slice().sort(function(a, b){ var ia = KN[a], ib = KN[b]; return (ib !== undefined ? Z.K[ib][9] : 0) - (ia !== undefined ? Z.K[ia][9] : 0); });
  if(S.length){ var g = '';
    S.slice(0, 60).forEach(function(n){ var i = KN[n]; if(i !== undefined) g += zmFila(i); else g += '<div style="padding:6px 2px;border-top:1px solid #e3e8ee;font-size:14px">○ ' + zmEsc(zmNomN(n)) + ' <small style="color:#5b6b7a">s/u</small></div>'; });
    h += zmCaja('○ De su ruta, ' + (R.hayVis ? 'sin visitar' : 'sin pedido') + ' (' + S.length + ') · primero los que más compran', g); }
  var SL = zmRecSaltea();
  if(SL.L.length){ var q = ''; SL.L.slice(0, 40).forEach(function(n){ q += zmFila(zmKn()[n]); });
    h += zmCaja('⚠ Se los saltea: le tocan los ' + ZM_DSEML[new Date(ZM.rec + 'T12:00:00').getDay()] + ' y en las últimas ' + SL.n + ' veces no tuvieron pedido (' + SL.L.length + ')', q); }
  return h;
}

/* 3.97: el dia de un vendedor con las visitas de G2K. D = [ruta, [[cliente, minutos del pedido]], [[cliente, minutos, con_pedido, lat*1e5, lon*1e5]]].
   P: cada cliente visitado o con pedido, en orden de hora. ped = compro (boleta) o la visita trae pedido. g = donde marco la visita.
   lejos = metros entre donde marco y el local, si son mas de 300. La linea va por la ubicacion del local (la marca solo avisa). */
function visArmarDia(D, locDe){
  var ruta = {}; D[0].forEach(function(n){ ruta[String(n)] = 1; });
  var comp = {}; D[1].forEach(function(x){ comp[String(x[0])] = x[1]; });
  var vis = {}; (D[2] || []).forEach(function(x){ var n = String(x[0]); if(!vis[n] || (x[1] !== null && (vis[n][1] === null || x[1] < vis[n][1]))) vis[n] = x; });
  var ns = {}; Object.keys(comp).forEach(function(n){ ns[n] = 1; }); Object.keys(vis).forEach(function(n){ ns[n] = 1; });
  var P = Object.keys(ns).map(function(n){
    var w = vis[n], m = (w && w[1] !== null) ? w[1] : (n in comp ? comp[n] : null);
    var g = (w && w[3] !== null && w[3] !== undefined) ? [w[3] / 1e5, w[4] / 1e5] : null, loc = locDe(n), lejos = 0;
    if(g && loc){ var dd = visDistT(g, loc); if(dd > 300) lejos = dd; }
    return {n:n, m:m, en:!!ruta[n], ped:(n in comp) || !!(w && w[2]), vis:!!w, g:g, loc:loc, lejos:lejos};
  });
  P.sort(function(a, b){ return (a.m === null ? 9999 : a.m) - (b.m === null ? 9999 : b.m); });
  var sin = D[0].map(String).filter(function(n){ return !ns[n]; });
  var en = P.filter(function(p){ return p.en && p.ped; }).length;
  var ms = P.filter(function(p){ return p.m !== null; }).map(function(p){ return p.m; });
  var hu = []; for(var i = 1; i < ms.length; i++) if(ms[i] - ms[i - 1] > 60) hu.push([ms[i - 1], ms[i]]);
  return {P:P, sin:sin, nr:D[0].length, en:en, fuera:P.filter(function(p){ return p.ped && !p.en; }).length,
          nv:P.filter(function(p){ return !p.ped; }).length, lej:P.filter(function(p){ return p.lejos; }).length,
          hayVis:!!(D[2] && D[2].length), h0:ms.length ? ms[0] : null, h1:ms.length ? ms[ms.length - 1] : null, hu:hu};
}
function visDistT(a, b){
  var R = 6371000, r = Math.PI / 180, dLa = (b[0] - a[0]) * r, dLo = (b[1] - a[1]) * r;
  var x = Math.sin(dLa / 2) * Math.sin(dLa / 2) + Math.cos(a[0] * r) * Math.cos(b[0] * r) * Math.sin(dLo / 2) * Math.sin(dLo / 2);
  return Math.round(2 * R * Math.atan2(Math.sqrt(x), Math.sqrt(1 - x)));
}
function visCol(p){ return p.ped ? (p.en ? "#1f9d55" : "#7b3fbf") : "#e67e22"; }
function visEstTxt(p){ return p.ped ? (p.en ? "" : "fuera de ruta") : "visitado sin pedido"; }

/* ===== 4.04 📍 EL DÍA DEL VENDEDOR (con el GPS, igual que «Vendedores en la calle» de la oficina) =====
   [stated] 22/12/2026 «necesito uno mas detallado como tenemos en la oficina para que lo pueda ver por vendedor, con el mapa y los
   horarios donde anoto el pedido, etc etc en pantalla completa porque no va poder ver todo esto en el telefono» + «eso se lo
   agregamos en mapa?» → «si porque ya tiene ahi cierta info, es agregar lo que falta». Lo arma la oficina al publicar:
   Z.GD[indice del vendedor][fecha] (vcGDuno): s salida, l ultima posicion, ec sigue en la calle, h horas, km, zd dia de la ruta,
   zl llego a la zona, so gira sin zona, pl/pd/pf [cantidad, plata] en el local / a distancia / fuera de zona, t recorrido (plano)
   y m sus minutos, tf salidas de zona [desde, hasta, min, metros, tarde], V visitas [#, hora, cliente, nombre, direccion, que paso,
   pedido, plata, tipo, desde donde, metros al local, km fuera de zona, la, lo], nc paradas sin cliente, zp clientes de la ruta,
   zr radio de la zona, zbd el dia de la semana de su limite en Z.ZB[indice][dia] {Ln/L llenas, Xn/X cortadas (cuantos puntos cada una + todas seguidas en diferencias), T carteles, d}.
   En pantalla ancha (compu o tele, 900 px o mas) el mapa va a la izquierda y el detalle a la derecha. */
function zmGD(){ var Z = zmD(); return (Z && Z.GD) || {}; }
function zmGpsFs(vi){ return Object.keys(zmGD()[vi] || {}).sort().reverse(); }
function zmGpsUlt(){ return zmGpsFs(ZM.v)[0] || ''; }
function zmGpsDia(){ return (zmGD()[ZM.v] || {})[ZM.gps] || null; }
function zmGps(f){ if(!f) return; ZM.gps = f; ZM.rec = ''; ZM.sel = null; zmTodo(true); }
function zmGpsSalir(){ ZM.gps = ''; ZM.sel = null; zmTodo(true); }
function zmGpsVends(){ var G = zmGD(), V = zmD().V; return Object.keys(G).map(Number).filter(function(v){ return G[v][ZM.gps]; }).sort(function(a, b){ return Number(V[a][0]) - Number(V[b][0]); }); }
function zmGpsOtro(dir){ var L = zmGpsVends(); if(!L.length) return; var i = L.indexOf(ZM.v); i = i < 0 ? 0 : (i + dir + L.length) % L.length; ZM.v = L[i]; ZM.sel = null; zmTodo(true); }
function zmGpsVendSel(i){ ZM.v = +i; ZM.sel = null; if(!zmGpsDia()) ZM.gps = zmGpsUlt(); zmTodo(true); }
function zmGpsFecha(f){ ZM.gps = f; ZM.sel = null; if(!zmGpsDia()){ var L = zmGpsVends(); if(L.length) ZM.v = L[0]; } zmTodo(true); }
function zmGpsN(n){ return (Number(n) || 0).toLocaleString('es-AR'); }
function zmGpsLugar(){
  var ov = document.getElementById('zmOv'), t = document.getElementById('zmTop'), m = document.getElementById('zmMapa'), a = document.getElementById('zmAbajo'); if(!ov || !t || !m || !a) return;
  var ancho = !!ZM.gps && window.innerWidth >= 900 && a.style.display !== 'none';
  if(ancho){ ov.style.display = 'grid'; ov.style.gridTemplateColumns = 'minmax(0,60fr) minmax(0,40fr)'; ov.style.gridTemplateRows = 'auto minmax(0,1fr)'; t.style.gridColumn = '1 / span 2'; m.style.minHeight = '0'; a.style.borderLeft = '1px solid #dde3ea'; }
  else { ov.style.display = 'flex'; ov.style.gridTemplateColumns = ''; ov.style.gridTemplateRows = ''; t.style.gridColumn = ''; m.style.minHeight = '200px'; a.style.borderLeft = ''; }
  setTimeout(function(){ if(ZM.map) ZM.map.invalidateSize(); }, 80);
}
window.addEventListener('resize', function(){ if(ZM.gps) zmGpsLugar(); });
function zmGpsTop(){
  var Z = zmD(), v = Z.V[ZM.v] || ['', ''];
  var B = 'border:1px solid #c9d3dd;background:#fff;border-radius:16px;padding:5px 10px;font-size:13px;margin:2px 3px 2px 0;';
  var h = '<div style="display:flex;align-items:center;gap:6px"><b style="font-size:16px;flex:1">📍 ' + zmEsc(v[1]) + ' · ' + zmFechaTxt(ZM.gps) + '</b>'
    + '<button style="' + B + '" onclick="zmSoloMapa()">' + (document.getElementById('zmAbajo') && document.getElementById('zmAbajo').style.display === 'none' ? 'Ver detalle' : 'Solo mapa') + '</button>'
    + '<button style="' + B + '" onclick="zmGrande()" title="Pantalla completa">⛶</button>'
    + '<button style="' + B + 'font-weight:700" onclick="zmCerrar()">✕</button></div>';
  h += '<div style="display:flex;flex-wrap:wrap;align-items:center;margin-top:4px">'
    + '<button style="' + B + '" onclick="zmGpsSalir()">← Mapa de zonas</button>'
    + '<button style="' + B + 'font-weight:700" onclick="zmGpsOtro(-1)" title="Vendedor anterior">◀</button>'
    + '<select onchange="zmGpsVendSel(this.value)" style="font-size:14px;padding:4px;margin-right:3px;max-width:44%">';
  var L = Object.keys(zmGD()).map(Number).sort(function(a, b){ return Number(Z.V[a][0]) - Number(Z.V[b][0]); });
  L.forEach(function(i){ var hay = !!zmGD()[i][ZM.gps]; h += '<option value="' + i + '"' + (i === ZM.v ? ' selected' : '') + '>' + zmEsc(Z.V[i][0] + ' · ' + Z.V[i][1]) + (hay ? '' : ' (sin ese día)') + '</option>'; });
  h += '</select><button style="' + B + 'font-weight:700" onclick="zmGpsOtro(1)" title="Vendedor siguiente">▶</button>'
    + '<select onchange="zmGpsFecha(this.value)" style="font-size:14px;padding:4px;background:#111827;color:#fff">';
  var F = {}; Object.keys(zmGD()).forEach(function(i){ Object.keys(zmGD()[i]).forEach(function(f){ F[f] = 1; }); });
  Object.keys(F).sort().reverse().forEach(function(f){ h += '<option value="' + f + '"' + (f === ZM.gps ? ' selected' : '') + '>' + zmFechaTxt(f) + '</option>'; });
  return h + '</select></div>';
}
function zmGpsCol(w){ return w[6] ? (w[8] === 'dist' ? '#e67e22' : '#1f9d55') : '#9aa5b1'; }
function zmGpsDibujar(enc){
  var LF = window.L, o = zmGpsDia(); if(!ZM.map || !LF || !o) return;
  var todo = [], vis = [];
  zmP(o.zp || []).forEach(function(q){ LF.circle(q, {renderer:ZM.rend, radius:o.zr || 1000, stroke:false, fillColor:'#1f9d55', fillOpacity:0.05, interactive:false}).addTo(ZM.cZ); });
  var zb = o.zbd ? ((zmD().ZB || {})[ZM.v] || {})[o.zbd] : null;
  if(zb){
    zmGpsLineas(zb.Ln, zb.L).forEach(function(q){ LF.polyline(q, {renderer:ZM.rend, color:'#fff', weight:8, opacity:0.9, interactive:false}).addTo(ZM.cZ); LF.polyline(q, {renderer:ZM.rend, color:'#111827', weight:4.5, interactive:false}).addTo(ZM.cZ); });
    zmGpsLineas(zb.Xn, zb.X).forEach(function(q){ LF.polyline(q, {renderer:ZM.rend, color:'#fff', weight:8, opacity:0.9, interactive:false}).addTo(ZM.cZ); LF.polyline(q, {renderer:ZM.rend, color:'#111827', weight:4.5, dashArray:'10 7', interactive:false}).addTo(ZM.cZ); });
    zb.T.forEach(function(t){ LF.marker([t[1] / 1e5, t[2] / 1e5], {interactive:false, icon:LF.divIcon({className:'', iconSize:null, html:'<div style="transform:translate(-50%,-50%);display:inline-block;white-space:nowrap;background:#111827;color:#fff;font:700 12px Arial;padding:3px 8px;border-radius:12px;border:2px solid #fff;box-shadow:0 1px 4px rgba(0,0,0,.4)">Zona ' + zmEsc(t[0]) + ' · ' + zmEsc(zb.d) + '</div>'})}).addTo(ZM.cC); });
  }
  var R = zmP(o.t || []);
  if(R.length > 1) LF.polyline(R, {renderer:ZM.rend, color:'#2563eb', weight:3, opacity:0.75, interactive:false}).addTo(ZM.cZ);
  (o.tf || []).forEach(function(t){ var a = zmGpsMin(t[0]), b = t[1] ? zmGpsMin(t[1]) : 9999;
    var seg = R.filter(function(p, i){ var m = (o.m || [])[i]; return m !== null && m !== undefined && m >= a && m <= b; });
    if(seg.length > 1) LF.polyline(seg, {renderer:ZM.rend, color:'#d92d20', weight:5, opacity:0.85, interactive:false}).addTo(ZM.cZ); });
  (o.nc || []).forEach(function(q){ var ll = [q[0] / 1e5, q[1] / 1e5]; todo.push(ll);
    LF.marker(ll, {icon:LF.divIcon({className:'', iconSize:null, html:'<div style="transform:translate(-50%,-50%);background:' + (q[5] ? '#475569' : '#111827') + ';color:#fff;font:700 10px Arial;padding:2px 4px;border-radius:3px;border:1px solid #fff">' + (q[5] ? '🏠' : 'P') + '</div>'})}).addTo(ZM.cC)
      .bindPopup('<b>' + (q[5] ? '🏠 ' : 'Parada sin cliente') + '</b> ' + zmEsc(q[6]) + '<br>' + zmEsc(q[2]) + ' a ' + zmEsc(q[3]) + ' · ' + q[4] + ' min'); });
  (o.V || []).forEach(function(w, j){ if(w[12] === null) return; var ll = [w[12] / 1e5, w[13] / 1e5]; todo.push(ll); vis.push(ll);
    var mk = LF.marker(ll, {icon:LF.divIcon({className:'', iconSize:null, html:'<div style="transform:translate(-50%,-50%);width:24px;height:24px;border-radius:50%;background:' + zmGpsCol(w) + ';color:#fff;font:700 11px Arial;display:flex;align-items:center;justify-content:center;border:' + (w[11] ? '3px solid #7b3fbf' : '2px solid #fff') + ';box-shadow:0 1px 3px rgba(0,0,0,.4)">' + w[0] + '</div>'})});
    mk.bindPopup(zmGpsPop(w)); mk.addTo(ZM.cC); ZM.mk['g' + j] = mk; });
  if(enc){ var P = vis.length ? vis : (todo.length ? todo : R); if(P.length) ZM.map.fitBounds(P, {padding:[30, 30], maxZoom:15}); }
}
function zmGpsLineas(n, L){ var P = zmP(L || []), o = [], i = 0; (n || []).forEach(function(k){ o.push(P.slice(i, i + k)); i += k; }); return o; }
function zmGpsMin(hm){ hm = String(hm || ''); if(hm.length < 4) return null; var p = hm.split(':'); return Number(p[0]) * 60 + Number(p[1]); }
function zmGpsDonde(w){
  if(w[8] === 'local') return '<span style="color:#1d6b3f">en el local</span>';
  if(w[8] === 'dist') return '<b style="color:#b45309">a distancia</b>' + (w[9] ? '<br><small style="color:#5b6b7a">desde ' + zmEsc(w[9]) + '</small>' : '');
  if(w[8] === 'sinpos') return '<small style="color:#5b6b7a">sin posición</small>';
  return '<small style="color:#5b6b7a">el cliente no tiene ubicación</small>';
}
function zmGpsPop(w){
  return '<b>' + w[0] + '. ' + zmEsc(w[1]) + '</b> · ' + zmEsc(w[2]) + ' · ' + zmEsc(w[3]) + '<br>' + zmEsc(w[5]) + (w[6] ? ' · $ ' + zmGpsN(w[7]) : '')
    + '<br>' + zmGpsDonde(w) + (w[10] !== null && w[8] !== 'local' ? ' <small>(a ' + zmGpsN(w[10]) + ' m del local)</small>' : '')
    + (w[11] ? '<br><b style="color:#7b3fbf">fuera de zona (' + (w[11] / 1000).toLocaleString('es-AR', {maximumFractionDigits:1}) + ' km)</b>' : '');
}
function zmGpsIr(j){
  var o = zmGpsDia(), w = o && o.V[j]; if(!w || w[12] === null || !ZM.map) return;
  ZM.map.setView([w[12] / 1e5, w[13] / 1e5], Math.max(ZM.map.getZoom(), 16));
  var mk = ZM.mk['g' + j]; if(mk) mk.openPopup();
  if(window.innerWidth < 900){ var a = document.getElementById('zmMapa'); if(a) a.scrollIntoView({block:'start'}); }
}
function zmGpsHtml(){
  var Z = zmD(), o = zmGpsDia(), v = Z.V[ZM.v] || ['', ''];
  if(!o) return zmCaja('', 'No hay datos de ese día para este vendedor.');
  function num(n, t, col){ return '<span style="margin-right:14px;white-space:nowrap"><b style="font-size:20px' + (col ? ';color:' + col : '') + '">' + n + '</b> <span style="font-size:12px;color:#5b6b7a">' + t + '</span></span>'; }
  var h = '';
  h += zmCaja('📍 ' + zmEsc(v[1]) + ' · ' + zmFechaTxt(ZM.gps),
      '<div style="display:flex;flex-wrap:wrap;align-items:baseline;row-gap:4px">'
    + num(zmEsc(o.s || '—'), 'salió') + num(o.ec ? 'en la calle' : zmEsc(o.l || '—'), o.ec ? '' : 'última posición')
    + num(String(o.h).replace('.', ','), 'horas') + num(String(o.km).replace('.', ','), 'km')
    + num((o.V || []).length, 'visitas') + num(o.pl[0], 'pedidos en el local · $ ' + zmGpsN(o.pl[1]), '#1f9d55')
    + num(o.pd[0], 'a distancia' + (o.pd[0] ? ' · $ ' + zmGpsN(o.pd[1]) : ''), o.pd[0] ? '#b45309' : '') + num(o.pf[0], 'fuera de zona', o.pf[0] ? '#7b3fbf' : '')
    + num((o.tf || []).length, (o.tf || []).length === 1 ? 'salida de zona' : 'salidas de zona', (o.tf || []).length ? '#b42318' : '') + '</div>'
    + '<div style="font-size:13px;margin-top:4px">' + (o.so ? 'Gira, sin zona fija: no se controla la zona.' : (o.zd ? 'Ruta del ' + zmEsc(o.zd) + (o.zl ? ' · llegó a la zona a las <b>' + zmEsc(o.zl) + '</b>' : ' · <b style="color:#b45309">no llegó a la zona</b>') : 'Sin ruta ese día.')) + '</div>');
  if((o.tf || []).length){
    var t = '';
    o.tf.forEach(function(x){ t += '<div style="display:flex;gap:10px;padding:5px 2px;border-top:1px solid #e3e8ee;font-size:14px"><b style="min-width:110px">' + (x[1] ? zmEsc(x[0]) + ' a ' + zmEsc(x[1]) : 'desde ' + zmEsc(x[0]) + ' · <span style="color:#b42318">no volvió</span>') + '</b><span>' + (x[2] >= 60 ? Math.floor(x[2] / 60) + ' h ' + ('0' + (x[2] % 60)).slice(-2) : x[2] + ' min') + ' afuera · hasta ' + (x[3] / 1000).toLocaleString('es-AR', {maximumFractionDigits:1}) + ' km de su ruta</span><small style="margin-left:auto;color:#5b6b7a">' + (x[4] ? 'tarde' : 'mañana') + '</small></div>'; });
    h += zmCaja('⚠ Salidas de zona', t);
  }
  var f = '';
  (o.V || []).forEach(function(w, j){
    f += '<div onclick="zmGpsIr(' + j + ')" style="display:flex;gap:8px;align-items:flex-start;padding:6px 2px;border-top:1px solid #e3e8ee;font-size:14px;cursor:pointer' + (w[8] === 'dist' && w[6] ? ';background:#fff7ed' : '') + '">'
      + '<span style="min-width:24px;height:24px;border-radius:12px;background:' + zmGpsCol(w) + ';color:#fff;font:700 11px Arial;display:inline-flex;align-items:center;justify-content:center;' + (w[11] ? 'box-shadow:0 0 0 2px #7b3fbf' : '') + '">' + w[0] + '</span>'
      + '<b style="min-width:44px">' + zmEsc(w[1]) + '</b>'
      + '<span style="flex:1;min-width:0">' + zmEsc(w[2]) + ' · ' + zmEsc(w[3]) + (w[11] ? ' <b style="color:#7b3fbf">· fuera de zona</b>' : '') + '<br><small style="color:#5b6b7a">' + zmEsc(w[4]) + '</small>'
      + '<br><small>' + zmEsc(w[5]) + (w[6] ? ' · ' + zmEsc(w[6]) + ' · <b>$ ' + zmGpsN(w[7]) + '</b>' : '') + '</small></span>'
      + '<span style="text-align:right;max-width:40%">' + zmGpsDonde(w) + (w[10] !== null && w[8] !== 'local' ? '<br><small style="color:#5b6b7a">a ' + zmGpsN(w[10]) + ' m del local</small>' : '') + '</span></div>'; });
  h += zmCaja('Visitas en orden de hora (' + (o.V || []).length + ') · tocá una para verla en el mapa', f || 'Sin visitas.');
  if((o.nc || []).length){ var p = '';
    o.nc.forEach(function(q){ p += '<div style="display:flex;gap:10px;padding:5px 2px;border-top:1px solid #e3e8ee;font-size:14px"><b style="min-width:110px">' + zmEsc(q[2]) + ' a ' + zmEsc(q[3]) + '</b><span>' + q[4] + ' min · ' + (q[5] ? '🏠 ' : '') + zmEsc(q[6]) + '</span></div>'; });
    h += zmCaja('Paradas sin cliente', p); }
  h += '<div style="font-size:11px;color:#5b6b7a;padding:2px 4px 40px">● verde = pedido en el local · ● naranja = pedido a distancia (teléfono o WhatsApp) · ● gris = visita sin pedido · borde violeta = cliente fuera de su zona · línea azul = recorrido del GPS, en rojo fuera de zona · línea negra = límite de su zona de ese día (cortada = borde de afuera sin marcar) · sombra verde = clientes de su ruta del día · P = parada sin cliente · 🏠 base. Datos de «Vendedores en la calle» de la oficina, hasta la última publicación.</div>';
  return h;
}

/* ===== 3.67 HACIENDA en el telefono de los 800 (pestaña Campo) =====
   PAN.hac lo arma la oficina (hacParaDuenio) de la planilla de Colombo y Magliano que deja Facundo.
   {al, mt, hoy, fneto, fco, fpa, vneto, tot, V:[vencido sin confirmar], F:[desde hoy], M:[mes por mes]}
   cada fecha: [f, cobros, compras, texto, [[comprobante, detalle, importe(+cobro/-compra)]]] */
var HAC_DS = ['dom','lun','mar','mié','jue','vie','sáb'];
var HAC_MS = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
function phacDia(f){ var d = new Date(f + 'T12:00:00'); return HAC_DS[d.getDay()] + ' ' + f.slice(8, 10) + '/' + f.slice(5, 7); }
function phacFila(g){
  return '<div style="padding:9px 0;border-top:1px solid #eef1f4">'
    + '<div style="display:flex;justify-content:space-between;gap:8px;align-items:baseline"><b style="font-size:16px">' + esc(phacDia(g[0])) + '</b>'
    + '<span style="text-align:right">' + (g[1] ? '<b style="font-size:17px;color:#1f6b3b">' + pcamPlata(g[1]) + '</b>' : '')
    + (g[2] > 0 ? '<div style="color:#b42318;font-weight:700">−' + pcamPlata(g[2]) + '</div>' : g[2] < 0 ? '<div style="color:#1f6b3b;font-weight:700">+' + pcamPlata(-g[2]) + ' a favor</div>' : '') + '</span></div>'
    + '<div class="phint" style="margin:0">' + esc(g[3]) + '</div>'
    + (g[4] && g[4].length ? '<details><summary style="cursor:pointer;color:#1d4ed8;font-size:13px">ver comprobantes (' + g[4].length + ')</summary>'
      + g[4].map(function(c){ return '<div style="font-size:13px;padding:2px 0">' + esc(c[0]) + ' · ' + esc(c[1]) + ' · <b style="color:' + (c[2] < 0 ? '#b42318' : '#1f6b3b') + '">' + (c[2] < 0 ? '−' + pcamPlata(-c[2]) : pcamPlata(c[2])) + '</b></div>'; }).join('') + '</details>' : '')
    + '</div>';
}
function ppanHac(){
  var H = PAN.hac;
  if(!H) return '';
  var h = '<div class="pcard"><div class="pct">\ud83d\udcb0 HACIENDA \u00b7 COLOMBO Y MAGLIANO</div>'
    + '<div style="display:flex;gap:14px;flex-wrap:wrap;margin:6px 0 4px">'
    + '<div><div class="phint" style="margin:0">Neto a cobrar desde hoy</div><div style="font-size:26px;font-weight:800;color:#1f6b3b">' + pcamPlata(H.fneto) + '</div>'
    + '<div class="phint" style="margin:0">cobros ' + pcamPlata(H.fco) + ' \u00b7 compras \u2212' + pcamPlata(H.fpa) + '</div></div>'
    + (H.V && H.V.length ? '<div><div class="phint" style="margin:0">Vencido sin confirmar</div><div style="font-size:22px;font-weight:800;color:#b42318">' + pcamPlata(H.vneto) + '</div></div>' : '')
    + '</div>';
  if(H.V && H.V.length) h += '<div style="border:2px solid #b42318;border-radius:8px;padding:4px 10px;margin:8px 0"><b style="color:#b42318">\u26a0 Ya venci\u00f3 y la planilla no lo da por cobrado</b>' + H.V.map(phacFila).join('') + '</div>';
  if(H.M && H.M.length) h += '<div class="pct" style="margin-top:10px">MES POR MES</div>'
    + H.M.map(function(m){ return '<div style="display:flex;justify-content:space-between;padding:6px 0;border-top:1px solid #eef1f4;font-size:15px"><span>' + esc(HAC_MS[Number(m[0].slice(5, 7)) - 1] + ' ' + m[0].slice(0, 4)) + '</span>'
      + '<span style="text-align:right"><b>' + pcamPlata(m[3]) + '</b>' + (m[2] || m[4] ? '<div class="phint" style="margin:0">cobros ' + pcamPlata(m[1]) + ' \u2212 compras ' + pcamPlata(m[2] + m[4]) + '</div>' : '') + '</span></div>'; }).join('');
  if(H.F && H.F.length) h += '<div class="pct" style="margin-top:10px">FECHA POR FECHA</div>' + H.F.map(phacFila).join('');
  return h + '<div class="phint">Sale de la planilla de Colombo y Magliano que deja Facundo en la carpeta Hacienda. Le\u00edda en la oficina el ' + esc(String(H.al || '').slice(8, 10) + '/' + String(H.al || '').slice(5, 7)) + '.</div></div>' + phocHtml();
}

/* 4.05: [stated] 22/12/2026 los vencimientos de la hacienda que vendemos a terceros (ventas directas y remates de la Soc. Rural),
   al lado de los de Colombo. PAN.hac.oc lo arma la oficina (hocParaApp): {debe, ven, nVen, nDebe, L:[[comp, cli, venc, neto, cobrado, saldo, est, detalle, fecha]]}.
   El cobro se anota en la División Ganadera (💵 Otros clientes), que viaja por la cola segura de la hacienda. */
function phocHtml(){
  var O = PAN.hac && PAN.hac.oc; if(!O || !O.L) return '';
  var deb = O.L.filter(function(r){ return r[6] === 'ven' || r[6] === 'pen'; });
  var puede = !!(PAN.hda && PAN.hda.link);
  var h = '<div class="pcard" style="border-left:6px solid #2e6b34"><div class="pct">\ud83d\udc02 HACIENDA \u00b7 OTROS CLIENTES</div><div class="phint" style="margin:0">Ventas directas y remates de la Soc. Rural.</div>'
    + '<div style="display:flex;gap:14px;flex-wrap:wrap;margin:6px 0 4px">'
    + '<div><div class="phint" style="margin:0">Nos deben</div><div style="font-size:26px;font-weight:800;color:#1f6b3b">' + pcamPlata(O.debe) + '</div><div class="phint" style="margin:0">' + O.nDebe + ' comprobante' + (O.nDebe === 1 ? '' : 's') + '</div></div>'
    + '<div><div class="phint" style="margin:0">Vencido</div><div style="font-size:22px;font-weight:800;color:' + (O.nVen ? '#b42318' : '#1f6b3b') + '">' + pcamPlata(O.ven) + '</div></div></div>';
  if(puede) h += '<button onclick="hdaAbrir(\'cob\')" style="display:block;width:100%;background:#2e6b34;color:#fff;border:0;border-radius:12px;padding:12px;font-weight:800;font-size:17px;margin:6px 0">\ud83d\udcb5 Anotar un cobro \u203a</button>';
  h += deb.map(function(r){
    var v = r[6] === 'ven';
    return '<div style="padding:8px 0;border-top:1px solid #eef1f4"><div style="display:flex;justify-content:space-between;gap:8px"><b>' + esc(r[1]) + '</b><b style="color:' + (v ? '#b42318' : '#14212e') + ';white-space:nowrap">' + pcamPlata(r[5]) + '</b></div>'
      + '<div class="phint" style="margin:0">' + esc(r[0]) + ' \u00b7 vence ' + (r[2] ? esc(phacDia(r[2])) + '/' + r[2].slice(2, 4) : '\u2014') + (v ? ' \u00b7 <b style="color:#b42318">VENCIDO</b>' : '') + (r[4] > 0 ? ' \u00b7 cobrado ' + pcamPlata(r[4]) + ' de ' + pcamPlata(r[3]) : '') + '</div></div>';
  }).join('');
  if(!deb.length) h += '<div class="phint">No nos debe nadie.</div>';
  return h + (puede ? '' : '<div class="phint">Para anotar un cobro entrá a la División Ganadera.</div>') + '</div>';
}

/* ===== HACIENDA (etapa 1) · núcleo común =====================================
   [stated] 19/12/2026 pedido «HACIENDA (etapa 1)» v3 y la muestra v6 aprobada para arrancar.
   Este bloque va IGUAL en tres lugares: el programa de la oficina, la app del campo
   (capataces y encargado) y la app de Dirección. Solo listas fijas y cuentas:
   el stock NO se carga a mano, sale del cuaderno del 18/12/2026 + los movimientos. */
var HD_CAMPOS = [{id:"CB", n:"Casablanca"}, {id:"TQ", n:"Tres Quebrachos"}, {id:"FS", n:"Fortín Soledad"}, {id:"LE", n:"La Estela"}];
var HD_CATS = ["Vaca", "Vaquillona", "Vaquillita", "Ternero/a al pie", "Novillo", "Novillito", "Torito", "Toro", "Vaca de descarte"];
var HD_RAZAS = ["Braford", "Brahman", "Brangus", "Brangus negro", "Brangus colorado", "Sin definir"];   /* 3.82: [stated] 19/12/2026 suma Brangus negro y colorado */
var HD_MARCAS = ["preñada", "entorada", "en servicio", "servicio 2027", "receptora", "transferida", "abierta", "donante", "padre", "élite", "criando guacho", "último parto", "venta 27/28", "macho", "hembra", "con cría", "sembrada"];
/* 3.86: [stated] 19/12/2026 «poner aguadas, puestos, bombas etc tb, dejame la opción desde la app»: marcas en el mapa */
var HD_MARCAS_MAPA = [["Aguada", "💧"], ["Bebedero", "🚰"], ["Bomba", "⛽"], ["Molino", "🌀"], ["Tanque", "🛢️"], ["Puesto", "🏠"], ["Casa", "🏡"], ["Galpón", "🏚️"], ["Corral / manga", "🐄"], ["Tranquera", "🚪"], ["Otro", "📍"]];
function hdMarIco(t){ for(var i = 0; i < HD_MARCAS_MAPA.length; i++) if(HD_MARCAS_MAPA[i][0] === t) return HD_MARCAS_MAPA[i][1]; return "📍"; }
/* 3.88: equivalencias ganaderas (EV) por categoría para la carga. Referencia: Cocimano, Lange y Menvielle (1975) / CREA:
   vaca de cría 1 (incluye su ternero hasta el destete), toro 1,3, vaquillona 2-3 años 0,8, 1-2 años 0,7. Se corrigen en la oficina. */
var HD_EV_BASE = {"Vaca":1, "Vaquillona":0.8, "Vaquillita":0.7, "Ternero/a al pie":0, "Novillo":0.8, "Novillito":0.7, "Torito":0.9, "Toro":1.3, "Vaca de descarte":0.8};
var HD_EV = JSON.parse(JSON.stringify(HD_EV_BASE));
function hdEvPoner(o){ HD_EV = JSON.parse(JSON.stringify(HD_EV_BASE)); if(o && typeof o === "object") for(var k in o) if(HD_EV_BASE.hasOwnProperty(k) && isFinite(Number(o[k]))) HD_EV[k] = Number(o[k]); }
/* un lote: cabezas, EV, días en el potrero actual */
function hdLotCab(l){ return (l.comp || []).reduce(function(a, r){ return a + (Number(r.q) || 0); }, 0); }
function hdLotEv(l){ return Math.round((l.comp || []).reduce(function(a, r){ return a + (Number(r.q) || 0) * (HD_EV[r.cat] == null ? 1 : HD_EV[r.cat]); }, 0) * 10) / 10; }
function hdLotTxt(l){ return (l.comp || []).map(function(r){ return r.q + " " + r.cat + (r.raza && r.raza !== "Sin definir" ? " " + r.raza : ""); }).join(" + "); }
/* estado de un potrero según los lotes: ocupado desde cuándo, o en descanso desde cuándo */
function hdPotEstado(pid, lotes, hoy){
  var ad = (lotes || []).filter(function(l){ return !l.baja && l.pot === pid; });
  if(ad.length){ var d = ad.map(function(l){ return l.desde; }).sort()[0]; return {ocup:1, lotes:ad, desde:d, dias:hdDias(d, hoy), cab:ad.reduce(function(a, l){ return a + hdLotCab(l); }, 0), ev:Math.round(ad.reduce(function(a, l){ return a + hdLotEv(l); }, 0) * 10) / 10}; }
  var ult = "";
  (lotes || []).forEach(function(l){ (l.hist || []).forEach(function(h){ if(h.pot === pid && h.hasta && h.hasta > ult) ult = h.hasta; }); });
  return {ocup:0, lotes:[], hasta:ult, dias:ult ? hdDias(ult, hoy) : null, cab:0, ev:0};
}
/* 3.89: aviso de rotación. [stated] 20/12/2026 «Sí, aviso rotación, lluvia para poder cargar a mano».
   Descanso objetivo y ocupación máxima en días (editables en la oficina; los valores de arranque son para corregir). */
var HD_ROT_BASE = {desc:45, ocup:20};
var HD_ROT = JSON.parse(JSON.stringify(HD_ROT_BASE));
function hdRotPoner(o){ HD_ROT = JSON.parse(JSON.stringify(HD_ROT_BASE)); if(o && typeof o === "object"){ if(Number(o.desc) > 0) HD_ROT.desc = Number(o.desc); if(Number(o.ocup) > 0) HD_ROT.ocup = Number(o.ocup); } }
/* qué dice el aviso para un potrero según su estado (hdPotEstado): listo, falta, pasado de días, o nada */
function hdRotAviso(e){
  if(!e) return null;
  if(e.ocup){ if(e.dias >= HD_ROT.ocup) return {t:"ocup", d:e.dias, txt:"lleva " + e.dias + " días ocupado (máximo " + HD_ROT.ocup + "): ver de pasar el lote"}; return null; }
  if(e.dias == null) return null;
  if(e.dias >= HD_ROT.desc) return {t:"listo", d:e.dias, txt:"listo para entrar: " + e.dias + " días de descanso (objetivo " + HD_ROT.desc + ")"};
  return {t:"falta", d:e.dias, txt:"en descanso: " + e.dias + " de " + HD_ROT.desc + " días (faltan " + (HD_ROT.desc - e.dias) + ")"};
}
/* lluvias: sumas por campo */
/* 3.91: 🛰 estaciones Ecowitt. [stated] 20/12/2026: cuenta compartida (10–12 estaciones de la provincia, la vendió una persona que las instaló);
   claves «Casablanca» creadas por Mariano; la de Casablanca es «CASA BLANCA ROCA CHACO» (MAC BC:FF:4D:F8:38:0E); las que dicen Tres Quebrachos «son otros campos». */
var HD_EW_DEF = {app:"87A14170C3FE4E2182BDC0EC3DDE49B3", api:"9e6e11e3-ea68-4ef3-9aab-8e8de64b81ad", macs:{CB:"BC:FF:4D:F8:38:0E"}};
function hdEwCfg(o){ o = o || {}; var m = {}; (o.macs && typeof o.macs === "object" ? Object.keys(o.macs) : Object.keys(HD_EW_DEF.macs)).forEach(function(c){ var v = (o.macs || HD_EW_DEF.macs)[c]; if(v) m[c] = String(v).toUpperCase().trim(); }); return {app:String(o.app === undefined ? HD_EW_DEF.app : (o.app || "")).trim(), api:String(o.api === undefined ? HD_EW_DEF.api : (o.api || "")).trim(), macs:m}; }
function hdKm(a1, o1, a2, o2){ var r = Math.PI / 180, x = Math.sin((a2 - a1) * r / 2), y = Math.sin((o2 - o1) * r / 2), h = x * x + Math.cos(a1 * r) * Math.cos(a2 * r) * y * y; return 12742 * Math.asin(Math.sqrt(h)); }
/* tabla de lluvias de la zona (estaciones): Z = {mac:{n, la, lo, d:{fecha:mm}}}; cen = {campo:[lat, lng]} */
function hdLluZonaHtml(Z, cen, campos, tel){
  var K = Object.keys(Z || {}); if(!K.length) return "";
  var hoy = hdHoy(), D7 = [], i; for(i = 6; i >= 0; i--) D7.push(hdMasDias(hoy, -i));
  var F = K.map(function(m){ var s = Z[m], best = null; (campos || []).forEach(function(c){ var p = cen && cen[c]; if(!p || s.la == null) return; var km = hdKm(p[0], p[1], s.la, s.lo); if(!best || km < best.km) best = {c:c, km:km}; }); return {m:m, s:s, b:best}; })
    .sort(function(a, b){ return (a.b ? a.b.km : 9e9) - (b.b ? b.b.km : 9e9); });
  var f = function(v){ return v ? String(Math.round(v * 10) / 10).replace(".", ",") : '<span class="hd-sua">—</span>'; };
  var h = '<div class="hd-caja"><h2>🛰 Lluvias de la zona (estaciones Ecowitt)</h2><div class="hd-sua" style="margin-bottom:6px">Las estaciones de la cuenta compartida, de la más cercana a sus campos a la más lejana. Milímetros por día; «hoy» es lo que va del día.</div>';
  if(tel){
    h += F.map(function(r){ var t7 = D7.reduce(function(a, d){ return a + (Number(r.s.d && r.s.d[d]) || 0); }, 0);
      return '<div style="border-top:1px solid var(--hb);padding:6px 0"><b>' + hdEsc(r.s.n) + '</b>' + (r.b ? ' <span class="hd-sua">· ' + Math.round(r.b.km) + ' km de ' + hdEsc(hdNomCampo(r.b.c)) + '</span>' : '') + '<div>Ayer ' + f(r.s.d && r.s.d[D7[5]]) + ' · hoy ' + f(r.s.d && r.s.d[hoy]) + ' · 7 días <b>' + f(t7) + '</b> mm</div></div>'; }).join("");
  } else {
    h += '<div style="overflow-x:auto"><table><tr><th>Estación</th><th>Cerca de</th>' + D7.map(function(d, j){ return '<th class="n">' + (j === 6 ? 'hoy' : hdFF(d).slice(0, 5)) + '</th>'; }).join("") + '<th class="n">7 días</th></tr>'
      + F.map(function(r){ var t7 = 0; return '<tr><td><b>' + hdEsc(r.s.n) + '</b></td><td>' + (r.b ? Math.round(r.b.km) + ' km de ' + hdEsc(hdNomCampo(r.b.c)) : '') + '</td>' + D7.map(function(d){ var v = Number(r.s.d && r.s.d[d]) || 0; t7 += v; return '<td class="n">' + f(v) + '</td>'; }).join("") + '<td class="n"><b>' + f(t7) + '</b></td></tr>'; }).join("") + '</table></div>';
  }
  return h + '</div>';
}
function hdLluSum(L, c, desde, hasta){ return Math.round((L || []).filter(function(x){ return !x.anul && x.c === c && x.f >= desde && x.f <= hasta; }).reduce(function(a, x){ return a + (Number(x.mm) || 0); }, 0) * 10) / 10; }
/* 3.89: 🌱 el pasto desde el satélite (NDVI de Sentinel-2) por el servicio WMS de Copernicus Data Space, con el código
   («Instance ID») de la cuenta gratis de ellos. cfg = {id, capa, dias, nubes}. Devuelve la URL y los parámetros para Leaflet. */
/* 3.90: [stated] 20/12/2026 Mariano creó la cuenta (configuración «Campos castro», plantilla Full WMS) y la capa NDVI-CALCULO
   (evalscript propio: NDVI 0–1 en gris, nubes/sombras transparentes). Viene cargado de fábrica; si en la oficina se borra el ID, queda desconectado. */
var HD_SH_DEF = {id:"a8984d68-d20c-4024-8b8a-3a4a7cc92a6b", capa:"NDVI", calc:"NDVI-CALCULO"};
function hdNdviCfg(o){ o = o || {}; return {id:String(o.id === undefined ? HD_SH_DEF.id : (o.id || "")).trim(), capa:String(o.capa || HD_SH_DEF.capa).trim() || "NDVI", calc:String(o.calc || HD_SH_DEF.calc).trim(), color:String(o.color || "").trim(), dias:Number(o.dias) > 0 ? Number(o.dias) : 30, nubes:Number(o.nubes) >= 0 ? Number(o.nubes) : 20}; }
/* 3.90: 📅 foto reciente en colores (la capa de color real de la misma configuración; el nombre lo encuentra la oficina en la lista de capas) */
function hdColorCapa(LF, o){
  var c = hdNdviCfg(o); if(!c.id || !c.color || !/^[A-Za-z0-9-]{8,80}$/.test(c.id)) return null;
  var hoy = hdHoy();
  return LF.tileLayer.wms("https://sh.dataspace.copernicus.eu/ogc/wms/" + c.id, {layers:c.color, format:"image/jpeg", transparent:false, maxZoom:19,
    MAXCC:c.nubes, TIME:hdMasDias(hoy, -c.dias) + "/" + hoy, PRIORITY:"mostRecent", attribution:"Copernicus Sentinel-2"});
}
/* 3.90: 🌱 kilos de pasto (Gatton Panic) desde el NDVI. [stated] 20/12/2026 escala de Mariano:
   0,20–0,32 = 700–1.200 kg MS/ha (descanso) · 0,33–0,48 = 1.500–2.600 (rebrote) · 0,49–0,68 = 3.000–5.200 (punto óptimo de entrada)
   · 0,69+ = 5.500–8.000+ (muy cerrado / riesgo de encañado). Adentro de cada franja, en línea recta; entre franjas, recta de una a la otra;
   arriba de 0,85 queda en 8.000 («+»); debajo de 0,20 no hay número (suelo o pasto seco). Aprovechable: 55 %. Todo editable en la oficina. */
/* 3.90: «alcanza para X días»: [stated] 20/12/2026 «lo de alcanza para tantos días ... podemos dejar armado». Consumo de referencia: 10 kg MS por EV por día
   (vaca de 400 kg ≈ 2,5 % de su peso); editable en la oficina, a confirmar con el veterinario o el ingeniero. */
var HD_PAS_BASE = {apr:55, cons:10, esc:[{a:.20, b:.32, ka:700, kb:1200, n:"Descanso"}, {a:.33, b:.48, ka:1500, kb:2600, n:"Rebrote"}, {a:.49, b:.68, ka:3000, kb:5200, n:"Punto óptimo de entrada"}, {a:.69, b:.85, ka:5500, kb:8000, n:"Muy cerrado / riesgo de encañado"}]};
var HD_PAS_REC = [["desc", "Descansar"], ["esp", "Esperar"], ["ent", "Entrar"], ["ya", "Entrar ya"]];
function hdPasCfg(o){
  var B = JSON.parse(JSON.stringify(HD_PAS_BASE)); if(!o || typeof o !== "object") return B;
  if(Number(o.apr) > 0 && Number(o.apr) <= 100) B.apr = Number(o.apr);
  if(Number(o.cons) >= 1 && Number(o.cons) <= 30) B.cons = Number(o.cons);
  if(Array.isArray(o.esc) && o.esc.length === 4 && o.esc.every(function(e, i){ return e && Number(e.a) >= 0 && Number(e.b) > Number(e.a) && Number(e.kb) >= Number(e.ka) && Number(e.ka) >= 0 && (!i || Number(e.a) >= Number(o.esc[i - 1].b)); }))
    B.esc = o.esc.map(function(e, i){ return {a:Number(e.a), b:Number(e.b), ka:Number(e.ka), kb:Number(e.kb), n:HD_PAS_BASE.esc[i].n}; });
  return B;
}
/* NDVI → {kg (o null), fr (0..3 franja, -1 debajo), mas (1 si pasó el tope), rec:[clave, texto]} */
function hdPasKg(nd, cfg){
  var E = hdPasCfg(cfg).esc, n = Number(nd); if(!(n >= -1)) return {kg:null, fr:-1, mas:0, rec:null};
  if(n < E[0].a) return {kg:null, fr:-1, mas:0, rec:HD_PAS_REC[0]};
  for(var i = 0; i < E.length; i++){
    var e = E[i];
    if(n <= e.b || i === E.length - 1){
      if(n >= e.a){ var t = Math.min(1, (n - e.a) / (e.b - e.a)); return {kg:Math.round(e.ka + t * (e.kb - e.ka)), fr:i, mas:n > e.b ? 1 : 0, rec:HD_PAS_REC[i]}; }
      var p = E[i - 1], u = (n - p.b) / (e.a - p.b); return {kg:Math.round(p.kb + u * (e.ka - p.kb)), fr:u < .5 ? i - 1 : i, mas:0, rec:HD_PAS_REC[u < .5 ? i - 1 : i]};
    }
  }
  return {kg:null, fr:-1, mas:0, rec:null};
}
/* una fila de la tabla de pasto: kg/ha, t totales y t aprovechables según las hectáreas */
function hdPasFila(nd, ha, cfg){ var k = hdPasKg(nd, cfg), C = hdPasCfg(cfg); return {nd:nd, kg:k.kg, mas:k.mas, rec:k.rec, fr:k.fr, tt:k.kg == null ? null : Math.round(k.kg * ha / 100) / 10, ta:k.kg == null ? null : Math.round(k.kg * ha * C.apr / 100 / 100) / 10}; }
function hdPasRecHtml(r){ if(!r) return '<span class="hd-sua">—</span>'; var col = {desc:"#eee;color:#555", esp:"#faeeda;color:#633806", ent:"#eaf3de;color:#27500a", ya:"#fcebeb;color:#791f1f"}[r[0]]; return '<span style="background:' + col + ';padding:1px 7px;border-radius:6px;white-space:nowrap">' + hdEsc(r[1]) + '</span>'; }
/* cuántos días alcanza el pasto aprovechable (t) para un lote de «ev» EV. Si el lote ya está adentro, descuenta lo que comió desde la foto (o desde que entró, si entró después). */
function hdPasDias(taT, ev, cfg, f, desde, hoy){
  if(!(taT > 0) || !(ev > 0)) return null; var C = hdPasCfg(cfg), tot = taT * 1000 / (ev * C.cons);
  var usado = desde ? hdDias((f && f > desde) ? f : desde, hoy || hdHoy()) : 0;
  return Math.max(0, Math.floor(tot - Math.max(0, usado)));
}
function hdPasDiasTxt(d, adentro){ if(d == null) return ""; if(adentro && d <= 0) return "⚠️ ya no le queda pasto: conviene sacarlo"; return "alcanza ~" + d + " día" + (d === 1 ? "" : "s") + (adentro ? " más" : ""); }
function hdNd2(n){ return n == null ? "—" : (Math.round(n * 100) / 100).toLocaleString("es-AR", {minimumFractionDigits:2}); }
function hdNdviCapa(LF, o){
  var c = hdNdviCfg(o); if(!c.id || !/^[A-Za-z0-9-]{8,80}$/.test(c.id)) return null;
  var hoy = hdHoy();
  return LF.tileLayer.wms("https://sh.dataspace.copernicus.eu/ogc/wms/" + c.id, {layers:c.capa, format:"image/png", transparent:true, opacity:.8, maxZoom:19,
    MAXCC:c.nubes, TIME:hdMasDias(hoy, -c.dias) + "/" + hoy, PRIORITY:"mostRecent", attribution:"Copernicus Sentinel-2"});
}
var HD_NDVI_LEYENDA = "🌱 Pasto (satélite): verde fuerte = mucho pasto activo · amarillo o marrón = poco o seco · sin color = nubes o sin foto en esos días.";
var HD_CAUSAS = ["Parto", "Enfermedad", "Accidente", "Ahogado / pantano", "Rayo", "Desconocida", "Otra"];
var HD_DESTINOS = ["Colombo y Magliano", "Frigorífico", "Particular", "Otro"];
var HD_TIPOS = {nac:{n:"Nació", i:"🐮"}, mue:{n:"Murió", i:"✝️"}, ven:{n:"Venta (sale el camión)", i:"🚚"}, com:{n:"Compra (entra)", i:"📥"},
                tra:{n:"Traslado a otro campo", i:"↔️"}, cam:{n:"Cambio de categoría", i:"🔁"}, aju:{n:"Ajuste por conteo", i:"🔢"}};
/* el cuaderno del 18/12/2026: [campo, texto del cuaderno, cabezas, categoría, raza, marcas] */
var HD_CUADERNO = [
["LE","Vacas Braford",45,"Vaca","Braford",[]],
["LE","Vacas Brangus",174,"Vaca","Brangus",[]],
["LE","Vaquillonas en servicio",185,"Vaquillona","Sin definir",["en servicio"]],
["LE","Vaquillitas Brangus para servicio 2027",75,"Vaquillita","Brangus",["servicio 2027"]],
["LE","Terneros Braford al pie de la madre",44,"Ternero/a al pie","Braford",[]],
["LE","Terneros Brangus al pie de la madre",156,"Ternero/a al pie","Brangus",[]],
["LE","Toros Brangus",20,"Toro","Brangus",[]],
["LE","Toros Braford",3,"Toro","Braford",[]],
["FS","Vacas Brangus y vaquillonas",344,"Vaca","Brangus",[]],
["FS","Terneros",185,"Ternero/a al pie","Sin definir",[]],
["FS","Toros Brangus",13,"Toro","Brangus",[]],
["TQ","Vacas",481,"Vaca","Sin definir",[]],
["TQ","Vaquillas preñadas",580,"Vaquillona","Sin definir",["preñada"]],
["TQ","Vaquillitas para servicio 2027",848,"Vaquillita","Sin definir",["servicio 2027"]],
["TQ","Toritos venta 27/28",108,"Torito","Sin definir",["venta 27/28"]],
["TQ","Toros padres",15,"Toro","Sin definir",["padre"]],
["TQ","Terneros al pie de la madre",449,"Ternero/a al pie","Sin definir",[]],
["TQ","Vacas receptoras preñadas",123,"Vaca","Sin definir",["receptora","preñada"]],
["TQ","Vacas transferidas",72,"Vaca","Sin definir",["receptora","transferida"]],
["TQ","Receptoras abiertas",60,"Vaca","Sin definir",["receptora","abierta"]],
["TQ","Novillos",7,"Novillo","Sin definir",[]],
["TQ","Novillitos",14,"Novillito","Sin definir",[]],
["TQ","Donantes",31,"Vaca","Sin definir",["donante"]],
["CB","Vacas preñadas y entoradas",1316,"Vaca","Sin definir",["preñada","entorada"]],
["CB","Vaquillas para servicio 2027",443,"Vaquillita","Sin definir",["servicio 2027"]],
["CB","Novillitos",45,"Novillito","Sin definir",[]],
["CB","Vacas descarte",52,"Vaca de descarte","Sin definir",[]],
["CB","Torillos venta 27/28",68,"Torito","Sin definir",["venta 27/28"]],
["CB","Vacas Brahman",25,"Vaca","Brahman",[]],
["CB","Vacas Brangus élite",24,"Vaca","Brangus",["élite"]],
["CB","Receptoras preñadas último parto",20,"Vaca","Sin definir",["receptora","preñada","último parto"]],
["CB","Toros padres",12,"Toro","Sin definir",["padre"]],
["CB","Donantes",10,"Vaca","Sin definir",["donante"]],
["CB","Vacas criando guachos",20,"Vaca","Sin definir",["criando guacho"]],
["CB","Terneros al pie de la madre",940,"Ternero/a al pie","Sin definir",[]]
];
/* 3.80: [stated] 19/12/2026 «CAMBIO AL PEDIDO HACIENDA»: el total del cuaderno es 7.012 (Martín corrigió 7.043 − 31);
   Casablanca tendría que dar 2.980 (el cuaderno dice 2.880, los renglones suman 2.975). Se cargan los renglones como están. */
var HD_ANOTADO = {LE:702, FS:542, TQ:2788, CB:2980, TOTAL:7012};
var HD_INI_F = "2026-12-18";

/* 3.78: [stated] 19/12/2026 «se puede sumar más empleados que solo hagan cosas específicas no todas para no romper los datos».
   Cada persona tiene permisos por tilde; Capataz, Encargado y Dirección son modelos que tildan de una vez. */
var HD_PERM = [["nac","Cargar nacimientos"],["mue","Cargar muertes"],["ven","Cargar ventas (sale el camión)"],["com","Cargar compras"],["tra","Cargar traslados"],["cam","Cargar cambios de categoría"],
               ["aju","Conteo (con candado)"],["ia","Inseminación y ecografía"],["verVen","Ver ventas"],["verMov","Ver movimientos"],["plata","Ver la plata (facturado, importes, $ por kilo)"],["fac","Cargar la factura"],["anu","Anular movimientos"],["pot","Cambiar los potreros en el mapa (nombre, dibujo, nuevos)"],["san","Sanidad: ver los avisos y registrar aplicaciones"],["lot","Lotes: armarlos y pasarlos de potrero"],["llu","Lluvias: cargarlas"]];   /* 3.85 · 3.88 lotes */
var HD_MODELOS = {cap:{n:"Capataz", p:["nac","mue","ven","com","tra","cam","aju","ia"]}, enc:{n:"Encargado", p:["nac","mue","ven","com","tra","cam","aju","ia","verVen","verMov"]},
                  dir:{n:"Dirección", p:HD_PERM.map(function(x){ return x[0]; })}};
function hdPermDe(u){
  var P = {}; if(!u) return P;
  var L = (u.p && typeof u.p === "object") ? Object.keys(u.p).filter(function(k){ return u.p[k]; }) : ((HD_MODELOS[u.rol] || HD_MODELOS.cap).p);
  L.forEach(function(k){ P[k] = 1; });
  /* 3.85: [stated] 19/12/2026 «eso solo los 800» → «o poner permisos para ir viendo tb quién hace qué»: Dirección lo tiene salvo que se lo saquen */
  if(u.rol === "dir" && !(u.p && typeof u.p === "object" && u.p.pot === 0)) P.pot = 1;
  if(u.rol === "dir" && !(u.p && typeof u.p === "object" && u.p.san === 0)) P.san = 1;   /* 3.86: sanidad en el teléfono */
  if(u.rol === "dir" && !(u.p && typeof u.p === "object" && u.p.lot === 0)) P.lot = 1;   /* 3.88: lotes */
  if(u.rol === "dir" && !(u.p && typeof u.p === "object" && u.p.llu === 0)) P.llu = 1;   /* 3.89: lluvias */
  return P;
}
function hdPermTodos(){ var P = {}; HD_PERM.forEach(function(x){ P[x[0]] = 1; }); return P; }
function hdPermDeX(x){ if(!x) return ""; if(x.t === "mov") return (x.m || {}).t || ""; if(x.t === "ia" || x.t === "eco") return "ia"; if(x.t === "fac") return "fac"; if(x.t === "anu") return "anu"; if(x.t === "pot") return "pot"; if(x.t === "san") return "san"; if(x.t === "lot") return "lot"; if(x.t === "llu") return "llu"; if(x.t === "cob") return "plata"; return ""; }
function hdPermNom(k){ for(var i = 0; i < HD_PERM.length; i++) if(HD_PERM[i][0] === k) return HD_PERM[i][1]; return k; }
function hdEsc(s){ return String(s == null ? "" : s).replace(/[&<>"']/g, function(x){ return {"&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"}[x]; }); }
function hdJs(s){ return "'" + String(s == null ? "" : s).replace(/\\/g, "\\\\").replace(/'/g, "\\'").replace(/\n/g, " ") + "'"; }
function hdFmt(n){ return Math.round(Number(n) || 0).toLocaleString("es-AR"); }
function hdHoy(){ var d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
function hdFH(iso){ try{ var d = new Date(iso); if(isNaN(d)) return ""; return String(d.getDate()).padStart(2, "0") + "/" + String(d.getMonth() + 1).padStart(2, "0") + " " + String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0"); }catch(e){ return ""; } }
function hdFF(f){ var p = String(f || "").split("-"); return p.length === 3 ? p[2] + "/" + p[1] + "/" + p[0].slice(2) : String(f || ""); }
function hdMasDias(f, n){ var d = new Date(f + "T12:00:00"); d.setDate(d.getDate() + n); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
function hdDias(a, b){ return Math.round((Date.parse(b + "T12:00:00") - Date.parse(a + "T12:00:00")) / 864e5); }
function hdNomCampo(id){ for(var i = 0; i < HD_CAMPOS.length; i++) if(HD_CAMPOS[i].id === id) return HD_CAMPOS[i].n; return String(id || ""); }
function hdId(p){ return String(p || "h") + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
/* un renglón de stock = campo | categoría | raza | marcas (ordenadas) */
/* 3.82: [stated] 19/12/2026 «tiene que ir todo separado… dentro de vaca hay subdivisiones… y dividido por raza» → «armalo así y vamos viendo
   qué falta». Cada categoría tiene sus SUBDIVISIONES; por dentro siguen siendo marcas (lo cargado no cambia). La subdivisión de un renglón
   es la que más marcas tiene en común con las suyas; las marcas que sobran (ej. «último parto») quedan como dato aparte. */
var HD_SUBS = {
  "Vaca":[["Sin detalle", []], ["Preñada", ["preñada"]], ["Entorada", ["entorada"]], ["Preñada/entorada (sin separar)", ["preñada", "entorada"]],
          ["Receptora preñada", ["receptora", "preñada"]], ["Receptora con cría", ["receptora", "con cría"]], ["Receptora sembrada", ["receptora", "sembrada"]], ["Receptora transferida", ["receptora", "transferida"]], ["Receptora abierta", ["receptora", "abierta"]],   /* 3.83: [stated] «Receptoras preñadas, con cría, sembrada, abierta: 4 categorías por raza» */
          ["Donante", ["donante"]], ["Élite", ["élite"]], ["Criando guacho", ["criando guacho"]]],
  "Vaquillona":[["Sin detalle", []], ["En servicio", ["en servicio"]], ["Preñada", ["preñada"]]],
  "Vaquillita":[["Sin detalle", []], ["Servicio 2027", ["servicio 2027"]]],
  "Ternero/a al pie":[["Sin separar", []], ["Macho", ["macho"]], ["Hembra", ["hembra"]]],
  "Novillo":[["Sin detalle", []]], "Novillito":[["Sin detalle", []]],
  "Torito":[["Sin detalle", []], ["Venta 27/28", ["venta 27/28"]]],
  "Toro":[["Sin detalle", []], ["Padre", ["padre"]]],
  "Vaca de descarte":[["Sin detalle", []]]
};
/* 3.83: [stated] 19/12/2026 «dejá para editar eso desde la app»: las subdivisiones y las razas se pueden cambiar desde la oficina
   (🏷 Categorías). Lo que se edita viaja con los datos a los teléfonos; si nunca se tocó, vale la lista de arriba. */
var HD_SUBS_BASE = JSON.parse(JSON.stringify(HD_SUBS)), HD_RAZAS_BASE = HD_RAZAS.slice();
function hdCfgPoner(subs, razas){
  HD_SUBS = (subs && typeof subs === "object" && Object.keys(subs).length) ? subs : HD_SUBS_BASE;
  HD_RAZAS = (razas && razas.length) ? razas : HD_RAZAS_BASE;
}
function hdSubs(cat){ return (HD_SUBS[cat] || [["Sin detalle", []]]).map(function(x){ return x[0]; }); }
function hdSubMar(cat, sub){ var r = []; (HD_SUBS[cat] || []).forEach(function(x){ if(x[0] === sub) r = x[1].slice(); }); return r; }
function hdSubDe(cat, mar){
  var best = (HD_SUBS[cat] || [["Sin detalle", []]])[0], M = mar || [];
  (HD_SUBS[cat] || []).forEach(function(x){ if(x[1].every(function(y){ return M.indexOf(y) > -1; }) && x[1].length > best[1].length) best = x; });
  return {n:best[0], extra:M.filter(function(y){ return best[1].indexOf(y) < 0; })};
}
function hdClave(c, cat, raza, mar){ return [c, cat, raza, (mar || []).slice().sort().join("+")].join("|"); }
function hdParte(k){ var p = String(k || "").split("|"); return {c:p[0] || "", cat:p[1] || "", raza:p[2] || "", mar:p[3] ? p[3].split("+") : []}; }
function hdNomK(k, conCampo){ var g = hdParte(k), s = hdSubDe(g.cat, g.mar); return (conCampo ? hdNomCampo(g.c) + " · " : "") + g.cat + (s.n !== "Sin detalle" ? " " + s.n.toLowerCase() : "") + " · " + g.raza + (s.extra.length ? " · " + s.extra.join(", ") : ""); }
function hdChips(k){ var g = hdParte(k), s = hdSubDe(g.cat, g.mar); return (s.n !== "Sin detalle" ? '<span class="hd-chip">' + hdEsc(s.n) + '</span>' : '') + '<span class="hd-chip r">' + hdEsc(g.raza) + '</span>' + s.extra.map(function(m){ return '<span class="hd-chip m">' + hdEsc(m) + '</span>'; }).join(""); }
function hdIniStock(){ var st = {}; HD_CUADERNO.forEach(function(r){ var k = hdClave(r[0], r[3], r[4], r[5]); st[k] = (st[k] || 0) + r[2]; }); return st; }
function hdSumaCuaderno(c){ return HD_CUADERNO.filter(function(r){ return r[0] === c; }).reduce(function(a, r){ return a + r[2]; }, 0); }
/* aplicar UN movimiento sobre el stock. Devuelve "" si entró, o por qué no. No toca el stock si no entra. */
function hdAplicar(st, m){
  var cab = Math.round(Number(m.cab) || 0), k = String(m.k || "");
  function hay(x){ return Math.round(Number(st[x]) || 0); }
  if(m.t === "nac"){
    var n = (Number(m.mac) || 0) + (Number(m.hem) || 0); if(!(n > 0)) return "sin cabezas";
    if(m.sep){   /* 3.82: machos y hembras cada uno en su subdivisión */
      var kM = hdClave(m.c, "Ternero/a al pie", m.raza || "Sin definir", ["macho"]), kH = hdClave(m.c, "Ternero/a al pie", m.raza || "Sin definir", ["hembra"]);
      if(Number(m.mac) > 0) st[kM] = hay(kM) + Math.round(Number(m.mac)); if(Number(m.hem) > 0) st[kH] = hay(kH) + Math.round(Number(m.hem)); return "";
    }
    var kk = hdClave(m.c, "Ternero/a al pie", m.raza || "Sin definir", []);
    st[kk] = hay(kk) + n; return "";
  }
  if(m.t === "com"){ if(!(cab > 0) || !k) return "sin cabezas"; st[k] = hay(k) + cab; return ""; }
  if(m.t === "aju"){
    var v = hay(k) + Math.round(Number(m.dif) || 0);
    if(v < 0) return "el conteo deja " + hdFmt(v) + " (había " + hdFmt(hay(k)) + ")";
    st[k] = v; return "";
  }
  if(!(cab > 0)) return "sin cabezas";
  if(hay(k) < cab) return "había " + hdFmt(hay(k)) + " de «" + hdNomK(k) + "» y salían " + hdFmt(cab);
  if(m.t === "mue" || m.t === "ven"){ st[k] = hay(k) - cab; return ""; }
  if(m.t === "tra"){
    var g = hdParte(k); if(!m.c2 || m.c2 === g.c) return "traslado al mismo campo";
    var k2 = hdClave(m.c2, g.cat, g.raza, g.mar); st[k] = hay(k) - cab; st[k2] = hay(k2) + cab; return "";
  }
  if(m.t === "cam"){
    if(!m.k2 || m.k2 === k) return "el cambio deja todo igual";
    st[k] = hay(k) - cab; st[m.k2] = hay(m.k2) + cab; return "";
  }
  return "tipo desconocido";
}
/* el stock de hoy: cuaderno + movimientos en el orden en que se cargaron. Los anulados no cuentan. */
function hdStock(movs){
  var st = hdIniStock(), err = {};
  (movs || []).forEach(function(m){ if(m.anul) return; var e = hdAplicar(st, m); if(e) err[m.id] = e; });
  return {st:st, err:err};
}
function hdTotCampo(st, c){ var t = 0; Object.keys(st).forEach(function(k){ if(!c || k.split("|")[0] === c) t += Math.max(0, st[k] || 0); }); return t; }
/* el texto corto de un movimiento (para listas y para «Lo que llega») */
function hdDescMov(m){
  var t = HD_TIPOS[m.t] || {n:m.t, i:""}, d = t.i + " " + t.n + " · " + hdNomCampo(m.c) + " · ";
  if(m.t === "nac") return d + hdFmt((Number(m.mac) || 0) + (Number(m.hem) || 0)) + " (" + hdFmt(m.mac) + " M / " + hdFmt(m.hem) + " H) · " + (m.raza || "");
  if(m.t === "aju") return d + hdNomK(m.k) + " · había " + hdFmt(m.antes) + ", se contaron " + hdFmt(m.contado);
  d += hdFmt(m.cab) + " · " + hdNomK(m.k);
  if(m.t === "tra") d += " → " + hdNomCampo(m.c2);
  if(m.t === "cam") d += " → " + hdNomK(m.k2);
  if(m.t === "mue" && m.causa) d += " · " + m.causa;
  if(m.t === "ven"){ if(m.kg) d += " · " + hdFmt(m.kg) + " kg"; if(m.dest) d += " · " + m.dest; }
  if(m.t === "com" && m.ori) d += " · de " + m.ori;
  return d;
}
/* lo que llega del teléfono: se controla todo antes de entrar */
function hdValidoX(x){
  if(!x || !x.id || !x.t) return false;
  /* 4.05: un cobro de «Otros clientes» (hacienda vendida a terceros), total o parcial */
  if(x.t === "cob") return !!String(x.comp || "").trim() && String(x.comp).length <= 40 && /^\d{4}-\d{2}-\d{2}$/.test(String(x.f || "")) && Number(x.imp) > 0 && Number(x.imp) < 1e11 && String(x.nota || "").length <= 300 && String(x.ban || "").length <= 80;
  var okC = function(c){ return HD_CAMPOS.some(function(z){ return z.id === c; }); };
  if(x.t === "ia"){ var L = x.lot || {}; return !!L.id && okC(L.c) && /^\d{4}-\d{2}-\d{2}$/.test(String(L.f || "")) && Number(L.cab) > 0 && !!L.k; }
  if(x.t === "eco"){ return !!x.lot && /^\d{4}-\d{2}-\d{2}$/.test(String(x.f || "")) && Number(x.pr) >= 0; }
  /* 3.78: Dirección también corrige desde el teléfono: anular y cargar la factura */
  if(x.t === "fac"){ var F = x.fac || {}; return !!x.mov && !!String(F.n || "").trim() && /^\d{4}-\d{2}-\d{2}$/.test(String(F.f || "")); }
  if(x.t === "anu"){ return !!x.ref; }
  /* 3.89: lluvia cargada en el teléfono (alta) o anulada (anul, con el id de la que se anula) */
  if(x.t === "llu"){
    if(x.acc === "anul") return !!x.ref;
    return x.acc === "alta" && okC(x.c) && /^\d{4}-\d{2}-\d{2}$/.test(String(x.f || "")) && Number(x.mm) >= 0 && Number(x.mm) <= 500 && String(x.nota || "").length <= 200;
  }
  /* 3.88: lotes desde el teléfono: alta, mover (de potrero), edit (nombre, renglones, notas), baja, undo (volver atrás) */
  if(x.t === "lot"){
    var fOk = function(f){ return /^\d{4}-\d{2}-\d{2}$/.test(String(f || "")); };
    var compOk = function(L){ return Array.isArray(L) && L.length >= 1 && L.length <= 30 && L.every(function(r){ return r && HD_CATS.indexOf(r.cat) > -1 && Number(r.q) > 0 && Number(r.q) <= 20000; }); };
    if(!x.lid || ["lalta", "lmover", "ledit", "lbaja", "lundo"].indexOf(x.acc) < 0) return false;
    if(x.acc === "lalta") return okC(x.c) && compOk(x.comp) && fOk(x.f) && String(x.n || "").length <= 50;
    if(x.acc === "lmover") return fOk(x.f) && typeof (x.pot == null ? "" : x.pot) === "string";
    if(x.acc === "ledit") return (x.comp == null || compOk(x.comp)) && String(x.n == null ? "" : x.n).length <= 50 && String(x.nota == null ? "" : x.nota).length <= 300;
    return true;
  }
  /* 3.86: una aplicación sanitaria cargada en el teléfono */
  if(x.t === "san"){ var A = x.a || {}; return x.acc === "apl" && okC(A.c) && /^\d{4}-\d{2}-\d{2}$/.test(String(A.f || "")) && Number(A.cab || 0) >= 0 && String(A.nota || "").length <= 300; }
  /* 3.85: potreros desde el teléfono: alta (dibujo nuevo), ficha (nombre, tipo, notas) y geo (mover esquinas) */
  if(x.t === "pot"){
    var geoOk = function(g){ return Array.isArray(g) && g.length >= 3 && g.length <= 400 && g.every(function(q){ return Array.isArray(q) && Math.abs(Number(q[0])) <= 90 && Math.abs(Number(q[1])) <= 180 && isFinite(Number(q[0])) && isFinite(Number(q[1])); }); };
    var llOk = function(q){ return Array.isArray(q) && q.length === 2 && Math.abs(Number(q[0])) <= 90 && Math.abs(Number(q[1])) <= 180 && isFinite(Number(q[0])) && isFinite(Number(q[1])); };
    if(!x.pid || ["alta", "ficha", "geo", "palta", "pficha", "pmover", "pbaja", "undo", "pundo"].indexOf(x.acc) < 0) return false;
    if(x.acc === "undo" || x.acc === "pundo") return true;
    if(x.acc === "palta") return okC(x.c) && llOk(x.ll) && String(x.n || "").length <= 40;
    if(x.acc === "pmover") return llOk(x.ll);
    if(x.acc === "pbaja") return true;
    if(x.acc === "pficha") return String(x.n == null ? "" : x.n).length <= 40 && String(x.nota == null ? "" : x.nota).length <= 300;
    if(x.acc === "alta") return okC(x.c) && geoOk(x.geo);
    if(x.acc === "geo") return geoOk(x.geo);
    return String(x.n == null ? "" : x.n).length <= 40 && String(x.nota == null ? "" : x.nota).length <= 300;
  }
  var m = x.m || {};
  if(!HD_TIPOS[m.t] || !okC(m.c) || !/^\d{4}-\d{2}-\d{2}$/.test(String(m.f || ""))) return false;
  if(m.t === "nac") return (Number(m.mac) || 0) + (Number(m.hem) || 0) > 0 && (Number(m.mac) || 0) >= 0 && (Number(m.hem) || 0) >= 0;
  if(m.t === "aju") return !!m.k && isFinite(Number(m.dif));
  if(!(Number(m.cab) > 0) || !m.k) return false;
  if(m.t === "tra") return okC(m.c2) && m.c2 !== m.c;
  if(m.t === "cam") return !!m.k2 && m.k2 !== m.k;
  return true;
}
function hdResumenX(x){
  if(!x) return "hacienda";
  if(x.t === "cob") return "💵 cobro " + String(x.comp || "") + (x.cli ? " · " + x.cli : "") + " · $ " + (Math.round((Number(x.imp) || 0) * 100) / 100).toLocaleString("es-AR");   /* 4.05 */
  if(x.t === "ia") return "🐄 inseminación · " + hdNomCampo((x.lot || {}).c) + " · " + hdFmt((x.lot || {}).cab) + " cab.";
  if(x.t === "eco") return "🐄 ecografía · " + hdFmt(x.pr) + " preñadas";
  if(x.t === "fac") return "🐄 factura " + String((x.fac || {}).n || "") + " de una venta";
  if(x.t === "anu") return "🐄 anulación de un movimiento" + (x.mot ? " · " + x.mot : "");
  if(x.t === "llu") return x.acc === "anul" ? "🌧 anular una lluvia" : "🌧 lluvia " + hdNomCampo(x.c) + " " + hdFF(x.f) + ": " + String(x.mm).replace(".", ",") + " mm";
  if(x.t === "lot") return "🐄 lote " + (x.n ? "«" + x.n + "» " : "") + ({lalta:"nuevo", lmover:"pasa de potrero", ledit:"(datos)", lbaja:"terminado", lundo:"(volver atrás)"}[x.acc] || "");
  if(x.t === "san") return "🩺 " + String((x.a || {}).tn || "aplicación sanitaria") + " · " + hdNomCampo((x.a || {}).c) + ((x.a || {}).cab ? " · " + hdFmt(x.a.cab) + " cab." : "");
  if(x.t === "pot" && /^p/.test(String(x.acc || "")) && x.acc !== "pot") return (x.mt ? hdMarIco(x.mt) + " " + x.mt : "📍 marca") + (x.n ? " «" + x.n + "»" : "") + ({palta:" nueva", pficha:" (datos)", pmover:" movida", pbaja:" sacada", pundo:" (volver atrás)"}[x.acc] || "");
  if(x.t === "pot" && x.acc === "undo") return "🗺 potrero " + (x.n || "") + " (volver atrás)";
  if(x.t === "pot") return "🗺 potrero " + (x.acc === "alta" ? "nuevo en " + hdNomCampo(x.c) + (x.n ? ": " + x.n : "") : (x.acc === "geo" ? "corregido (esquinas)" : "· " + (x.n || "ficha")));
  return "🐄 " + hdDescMov(x.m || {});
}

/* 3.81: [stated] 19/12/2026 el logo de la División Ganadera (el logo nuevo de la empresa con «DIVISIÓN GANADERA», banda verde)
   y el verde campo que eligió para todo lo de la hacienda («pongamos el verde campo»). */
var HD_VERDE = "#2e6b34";
var HD_LOGO = "data:image/jpeg;base64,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";
function hdLogoHtml(mx){ return '<img src="' + HD_LOGO + '" alt="Martín Castro y Cía · División Ganadera" style="display:block;width:100%;max-width:' + (mx || 440) + 'px;height:auto;border-radius:10px;margin:0 0 10px">'; }
/* ===== 3.92: 📷 Foto HD propia (mapa HD guardado en el aparato, anda sin señal) =====
   [stated] 20/12/2026: «no vamos a arriesgar la IP de la oficina» (nada de bajar teselas de Esri); «el mapa se va a usar una sola vez
   para marcar los potreros»; «necesito que viaje al teléfono una vez, a un teléfono, que es el que va a cargar los datos ... o un aparato»;
   «en la parte de Tres Quebrachos tiene que ser más grande para poder extenderlo».
   La oficina corta la foto (drone o satelital propia) en teselas WebP y las guarda en IndexedDB «castro_hd»; arma un archivo .mchd
   que se pasa a mano (AirDrop, WhatsApp documento, Drive, cable) al teléfono o tablet que dibuja; la app lo importa a su IndexedDB.
   No pasa por Firebase ni por internet. Formato .mchd: "MCHD1\n" + uint32 LE largo del encabezado + encabezado JSON
   {v, c, n, b:[[s,o],[n,e]], z0, z1, sello, f, t:[[clave, desde, largo]...]} + teselas una atrás de otra. */
var HDHD = {db:null, meta:{}, listo:0};
function hdHdDb(){
  if(HDHD.db) return HDHD.db;
  HDHD.db = new Promise(function(ok, mal){
    try{ var r = indexedDB.open("castro_hd", 1);
      r.onupgradeneeded = function(){ var d = r.result; if(!d.objectStoreNames.contains("t")) d.createObjectStore("t"); if(!d.objectStoreNames.contains("m")) d.createObjectStore("m"); };
      r.onsuccess = function(){ ok(r.result); }; r.onerror = function(){ HDHD.db = null; mal(r.error || new Error("este navegador no deja guardar el mapa")); };
    }catch(e){ HDHD.db = null; mal(e); }
  });
  return HDHD.db;
}
function hdHdTx(st, modo, fn){ return hdHdDb().then(function(d){ return new Promise(function(ok, mal){ var tx = d.transaction(st, modo), r = fn(tx.objectStore(st)); tx.oncomplete = function(){ ok(r && r.result !== undefined ? r.result : r); }; tx.onerror = tx.onabort = function(){ mal(tx.error || new Error("no se pudo guardar (¿lugar en el aparato?)")); }; }); }); }
function hdHdMetas(){ return hdHdDb().then(function(d){ return new Promise(function(ok){ var o = {}, tx = d.transaction("m", "readonly"), cu = tx.objectStore("m").openCursor(); cu.onsuccess = function(){ var c = cu.result; if(c){ o[c.key] = c.value; c["continue"](); } }; tx.oncomplete = function(){ HDHD.meta = o; HDHD.listo = 1; ok(o); }; tx.onerror = function(){ HDHD.listo = 1; ok(o); }; }); }); }
function hdHdGet(k){ return hdHdDb().then(function(d){ return new Promise(function(ok){ try{ var r = d.transaction("t", "readonly").objectStore("t").get(k); r.onsuccess = function(){ ok(r.result || null); }; r.onerror = function(){ ok(null); }; }catch(e){ ok(null); } }); }); }
/* borra las teselas y el dato de un campo (es una copia del aparato: la foto original y los potreros no se tocan) */
function hdHdBorrar(c){ return hdHdTx("t", "readwrite", function(s){ s["delete"](IDBKeyRange.bound(c + "/", c + "/\uffff")); }).then(function(){ return hdHdTx("m", "readwrite", function(s){ s["delete"](c); }); }).then(function(){ delete HDHD.meta[c]; }); }
/* la capa para Leaflet: lee cada tesela del aparato; más allá del último zoom agranda la del zoom máximo */
function hdHdCapa(LF, c){
  var m = HDHD.meta[c]; if(!m || !LF || !LF.GridLayer) return null;
  var G = LF.GridLayer.extend({ createTile:function(co, done){
    var img = document.createElement("img"); img.alt = ""; img.setAttribute("role", "presentation");
    hdHdGet(c + "/" + co.z + "/" + co.x + "/" + co.y).then(function(ab){
      if(!ab){ done(null, img); return; }
      var u = URL.createObjectURL(new Blob([ab], {type:"image/webp"}));
      img.onload = function(){ URL.revokeObjectURL(u); done(null, img); }; img.onerror = function(){ URL.revokeObjectURL(u); done(null, img); }; img.src = u;
    });
    return img;
  }});
  return new G({minZoom:0, maxZoom:22, minNativeZoom:m.z0, maxNativeZoom:m.z1, bounds:LF.latLngBounds(m.b), zIndex:4, attribution:"Foto HD propia"});
}
/* importar un archivo .mchd (en el teléfono, la tablet u otra PC) */
function hdHdImportar(file, avance){
  var leer = function(b){ return new Promise(function(ok, mal){ if(b.arrayBuffer) return b.arrayBuffer().then(ok, mal); var fr = new FileReader(); fr.onload = function(){ ok(fr.result); }; fr.onerror = function(){ mal(fr.error); }; fr.readAsArrayBuffer(b); }); };
  return leer(file.slice(0, 10)).then(function(ab){
    var u = new Uint8Array(ab); if(String.fromCharCode.apply(null, Array.prototype.slice.call(u, 0, 6)) !== "MCHD1\n") throw new Error("ese archivo no es un mapa HD del programa (.mchd)");
    var L = new DataView(ab).getUint32(6, true); if(!(L > 10 && L < 64e6)) throw new Error("el archivo está dañado");
    return leer(file.slice(10, 10 + L)).then(function(hb){ var H = JSON.parse(new TextDecoder().decode(hb)); H.base = 10 + L; return H; });
  }).then(function(H){
    if(!H || H.v !== 1 || !H.c || !Array.isArray(H.t) || !H.b) throw new Error("el archivo está dañado");
    if(H.base + H.t.reduce(function(a, t){ return Math.max(a, t[1] + t[2]); }, 0) > file.size) throw new Error("el archivo está incompleto (¿se cortó al pasarlo?)");
    return hdHdBorrar(H.c).then(function(){
      var i = 0, N = H.t.length;
      var lote = function(){
        if(i >= N) return Promise.resolve();
        var T = H.t.slice(i, i + 150); i += T.length;
        var d0 = H.base + T[0][1], d1 = H.base + T[T.length - 1][1] + T[T.length - 1][2];
        return leer(file.slice(d0, d1)).then(function(ab){
          return hdHdTx("t", "readwrite", function(s){ T.forEach(function(t){ s.put(ab.slice(H.base + t[1] - d0, H.base + t[1] - d0 + t[2]), H.c + "/" + t[0]); }); });
        }).then(function(){ if(avance) avance(i, N); return lote(); });
      };
      return lote();
    }).then(function(){
      var m = {c:H.c, n:H.n || "", b:H.b, z0:H.z0, z1:H.z1, sello:H.sello, f:H.f, nt:H.t.length, mb:Math.round(file.size / 1048576), imp:new Date().toISOString()};
      return hdHdTx("m", "readwrite", function(s){ s.put(m, H.c); }).then(function(){ HDHD.meta[H.c] = m; return m; });
    });
  });
}
function hdHdTxt(m){ return m ? "Foto HD de " + hdNomCampo(m.c) + (m.n ? " («" + m.n + "»)" : "") + " · zoom " + m.z0 + " a " + m.z1 + " · " + hdFmt(m.nt) + " partes · " + m.mb + " MB · " + (m.f ? hdFF(String(m.f).slice(0, 10)) : "") : ""; }

/* ===== HACIENDA · la app de Dirección (800/802/804), pestaña Campo =====
   [stated] 19/12/2026: Dirección ve TODO: total de los 4 campos y cada uno por separado, ventas, kilos,
   facturación y producción. Solo para mirar: los datos los arma la oficina (PAN.hda). */
/* 3.98: precios de hacienda y valor del stock, SOLO en la app de Dirección (H.hp viene solo en el paquete de 800/802/804) */
var PHP = {v:0};
function hpTN(v, d){ if(v === null || v === undefined || isNaN(Number(v))) return '\u2014'; return Number(v).toLocaleString('es-AR', {minimumFractionDigits:d || 0, maximumFractionDigits:d || 0}); }
function hpTVar(v){ if(v === null || v === undefined) return ''; var c = v > 0.05 ? '#1f6b3b' : (v < -0.05 ? '#b42318' : '#666'); return ' <span style="color:' + c + ';font-size:12px">' + (v > 0.05 ? '\u25b2' : (v < -0.05 ? '\u25bc' : '=')) + hpTN(Math.abs(v), 1) + '%</span>'; }
function clTN(v, d){ return v === null || v === undefined ? '—' : Number(v).toLocaleString('es-AR', {minimumFractionDigits:d || 0, maximumFractionDigits:d || 0}); }
function clTelHtml(C){
  if(!C || !C.length) return '';
  var h = '<div class="psb" style="margin-top:10px;color:#2e6b34;font-weight:700">🌡 Clima de la estación</div>';
  C.forEach(function(x){
    h += '<div style="font-weight:700;margin-top:6px">' + esc(x.n) + '</div>';
    var mal = x.d.filter(function(r){ return (r[7] || 0) >= 79; });
    if(mal.length) h += '<div style="background:#fee4e2;color:#b42318;border-radius:8px;padding:6px 8px;font-size:13px;margin:4px 0">⚠ Estrés por calor de la hacienda (ITH de peligro): ' + mal.map(function(r){ return r[0].slice(8, 10) + '/' + r[0].slice(5, 7); }).join(', ') + '. Sombra y agua; no trabajar en manga en las horas de calor.</div>';
    h += '<table style="width:100%;border-collapse:collapse;font-size:12.5px;margin-top:4px"><tr style="color:#666"><td>Día</td><td style="text-align:right">Máx</td><td style="text-align:right">Mín</td><td style="text-align:right">Sens.</td><td style="text-align:right">Ráfaga</td><td style="text-align:right">Lluvia</td><td style="text-align:right">ITH</td></tr>'
      + x.d.map(function(r){ var i = r[7], c = i === null ? '#666' : (i >= 84 ? '#7f1d1d' : (i >= 79 ? '#b42318' : (i >= 75 ? '#b45309' : '#1d6b3f')));
        return '<tr><td style="padding:3px 0;border-top:1px solid #eee">' + r[0].slice(8, 10) + '/' + r[0].slice(5, 7) + '</td><td style="text-align:right;border-top:1px solid #eee;color:#b42318">' + clTN(r[1], 1) + '°</td><td style="text-align:right;border-top:1px solid #eee;color:#1d4ed8">' + clTN(r[2], 1) + '°</td><td style="text-align:right;border-top:1px solid #eee">' + clTN(r[3], 1) + '°</td><td style="text-align:right;border-top:1px solid #eee">' + clTN(r[5], 0) + '</td><td style="text-align:right;border-top:1px solid #eee">' + (r[6] ? clTN(r[6], 1) + ' mm' : '') + '</td><td style="text-align:right;border-top:1px solid #eee;color:' + c + ';font-weight:700">' + clTN(i, 0) + '</td></tr>'; }).join('') + '</table>';
    if(x.mes) h += '<div style="font-size:12.5px;margin-top:4px">Este mes: máximas ' + clTN(x.mes[0], 1) + '° · mínimas ' + clTN(x.mes[1], 1) + '° · lluvia ' + clTN(x.mes[2], 0) + ' mm · ' + x.mes[3] + ' días de ITH de peligro'
      + (x.ant ? '<br><span style="color:#666">Los mismos días del año pasado: máximas ' + clTN(x.ant[0], 1) + '° · mínimas ' + clTN(x.ant[1], 1) + '° · lluvia ' + clTN(x.ant[2], 0) + ' mm · ' + x.ant[3] + ' días de ITH de peligro</span>' : '') + '</div>';
  });
  return h + '<div style="font-size:11px;color:#666;margin-top:4px">Ráfaga en km/h. ITH: hasta 74 normal · 75–78 alerta · 79–83 peligro · 84 o más emergencia.</div>';
}
function hpTelHtml(P){
  if(!P) return '';
  var h = '<div class="psb" style="margin-top:10px;color:#2e6b34;font-weight:700">\ud83d\udcb2 Precios de hacienda \u00b7 semana al ' + esc(String(P.dom).slice(8, 10) + '/' + String(P.dom).slice(5, 7)) + '</div>';
  h += '<div style="background:#eef6ec;border-radius:8px;padding:8px;margin:4px 0"><div style="font-size:13px;color:#555">Valor del stock (' + esc(P.dif) + ')</div><div style="font-size:24px;font-weight:800;color:#2e6b34">$ ' + hpTN(P.tot) + '</div>'
    + '<div style="font-size:12px;color:#666">' + hpTN(P.cabV) + ' de ' + hpTN(P.cab) + ' cabezas con precio y kilos cargados</div>'
    + P.cam.map(function(c){ return '<div style="display:flex;justify-content:space-between;font-size:14px"><span>' + esc(c[0]) + '</span><b>$ ' + hpTN(c[1]) + '</b></div>'; }).join('') + '</div>';
  if(P.can) h += '<div style="font-size:13px;color:#555;margin-top:6px">Ca\u00f1uelas \u00b7 ' + esc(String(P.can.f).slice(8, 10) + '/' + String(P.can.f).slice(5, 7)) + ' \u00b7 ' + esc(P.can.est || '') + (P.can.prov === 1 ? ' (provisorio)' : '') + ' \u00b7 $/kg</div><table style="width:100%;border-collapse:collapse;font-size:14px">'
    + P.can.cats.map(function(x){ return '<tr><td style="padding:3px 0;border-bottom:1px solid #eee"><b>' + esc(x[0]) + '</b> <span style="color:#888;font-size:12px">' + hpTN(x[1]) + ' cab.</span></td><td style="text-align:right;border-bottom:1px solid #eee"><b>' + hpTN(x[2], 0) + '</b>' + hpTVar(x[5]) + '<br><span style="color:#888;font-size:12px">' + hpTN(x[3]) + ' a ' + hpTN(x[4]) + '</span></td></tr>'; }).join('') + '</table>';
  else h += '<div style="font-size:13px;color:#888">Sin datos de Ca\u00f1uelas esta semana.</div>';
  h += '<div style="margin-top:6px"><button class="tab' + (PHP.v ? ' act' : '') + '" onclick="PHP.v=PHP.v?0:1;pintar()">' + (PHP.v ? 'Ocultar Colombo e historial' : 'Ver Colombo y el historial') + '</button></div>';
  if(PHP.v){
    if(!P.col.length) h += '<div style="font-size:13px;color:#888;margin-top:4px">No hubo remates de Colombo y Magliano esta semana.</div>';
    P.col.forEach(function(r){ h += '<div style="font-size:13px;color:#555;margin-top:6px"><b>Colombo \u00b7 ' + esc(String(r.f).slice(8, 10) + '/' + String(r.f).slice(5, 7)) + ' \u00b7 ' + esc(r.lug) + '</b></div><table style="width:100%;border-collapse:collapse;font-size:13px">'
      + r.fi.map(function(x){ return '<tr><td style="padding:2px 0;border-bottom:1px solid #f0f0f0">' + esc(x[0]) + '</td><td style="text-align:right;border-bottom:1px solid #f0f0f0">$ ' + hpTN(x[2]) + (x[5] === 'cab' ? ' /cab' : '') + '</td></tr>'; }).join('') + '</table>'; });
    h += '<div style="font-size:13px;color:#555;margin-top:8px"><b>Ca\u00f1uelas, semana por semana</b> (novillos \u00b7 novillitos \u00b7 vaquillonas \u00b7 vacas)</div><table style="width:100%;border-collapse:collapse;font-size:12px">'
      + P.his.map(function(w){ return '<tr><td style="padding:2px 0;border-bottom:1px solid #f0f0f0">' + esc(String(w[0]).slice(8, 10) + '/' + String(w[0]).slice(5, 7)) + '</td>' + [0, 1, 2, 3].map(function(i){ return '<td style="text-align:right;border-bottom:1px solid #f0f0f0">' + hpTN(w[1][i]) + '</td>'; }).join('') + '</tr>'; }).join('') + '</table>';
  }
  return h;
}
var PHDA = {c:'', det:0};
function ppanHda(){
  var H = PAN && PAN.hda; if(!H) return '';
  try{ hdCfgPoner(H.subs, H.razas); }catch(e){}   /* 3.83 */
  /* 3.79: [stated] 19/12/2026 «Hacienda-división ganadera cambiaría por Martín Castro-división ganadera y el color marrón en algún detalle» */
  /* 3.96: [stated] 21/12/2026 «Esa parte de cargar o corregir tenemos que cambiar para ingresar»: la entrada a la app de la División Ganadera va arriba
     (botón grande debajo del total, y el logo también la abre); el botón de abajo dice lo mismo. Sigue abriendo igual (hdaAbrir, sin código). */
  var ent = H.link ? '<button onclick="hdaAbrir()" style="display:block;width:100%;text-align:center;background:#2e6b34;color:#fff;border:0;border-radius:12px;padding:14px;font-weight:800;font-size:18px;margin:6px 0 2px">\ud83d\udc04 Entrar a la Divisi\u00f3n Ganadera \u203a</button><div class="phint" style="margin-bottom:6px">Stock, mapa y potreros, pasto, lluvias, sanidad, lotes, y para cargar o corregir.</div>' : '';
  var h = '<div class="pcard" style="border-left:6px solid #2e6b34">' + (H.link ? '<div onclick="hdaAbrir()" style="cursor:pointer">' + hdLogoHtml(440) + '</div>' : hdLogoHtml(440))
    + '<div style="font-size:30px;font-weight:800;color:#2e6b34;margin:4px 0">' + hdFmt(H.tot) + ' <span style="font-size:15px;font-weight:600;color:#666">cabezas en los 4 campos</span></div>' + ent;
  if(H.nErr) h += '<div style="background:#fbe4e2;border-radius:8px;padding:6px 8px;margin:4px 0">\u2757 ' + H.nErr + ' movimiento' + (H.nErr === 1 ? '' : 's') + ' sin aplicar: lo revisa la oficina.</div>';
  h += '<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin:8px 0">' + H.c.map(function(c){
    var on = PHDA.c === c.id;
    return '<div onclick="PHDA.c=(PHDA.c===\'' + c.id + '\'?\'\':\'' + c.id + '\');PHDA.det=0;pintar()" style="border:' + (on ? '3px solid #2e6b34' : '1px solid #d3ddd0') + ';border-radius:10px;padding:8px;background:#fff;cursor:pointer">'
      + '<div style="font-size:13px;color:#666">' + esc(c.n) + '</div><div style="font-size:22px;font-weight:800">' + hdFmt(c.tot) + '</div></div>';
  }).join('') + '</div>';
  var C = PHDA.c ? H.c.filter(function(c){ return c.id === PHDA.c; }) : H.c;
  var cats = {};
  C.forEach(function(c){ c.cats.forEach(function(x){ cats[x[0]] = (cats[x[0]] || 0) + x[1]; }); });
  var subs = {}; C.forEach(function(c){ (c.subs || []).forEach(function(x){ subs[x[0]] = (subs[x[0]] || 0) + x[1]; }); });
  h += '<div class="psb">' + (PHDA.c ? esc(hdNomCampo(PHDA.c)) : 'Los 4 campos') + ' por categor\u00eda</div><table style="width:100%;border-collapse:collapse;font-size:14px">'
    + HD_CATS.filter(function(x){ return cats[x]; }).map(function(x){
        var S = hdSubs(x).filter(function(n){ return subs[x + '|' + n]; });
        return '<tr><td style="padding:3px 0;border-bottom:1px solid #eee"><b>' + esc(x) + '</b></td><td style="text-align:right;border-bottom:1px solid #eee"><b>' + hdFmt(cats[x]) + '</b></td></tr>'
          + ((S.length > 1 || (S.length === 1 && S[0] !== 'Sin detalle')) ? S.map(function(n){ return '<tr><td style="padding:2px 0 2px 1.2em;border-bottom:1px solid #f3f3f3;color:#555">' + esc(n) + '</td><td style="text-align:right;border-bottom:1px solid #f3f3f3;color:#555">' + hdFmt(subs[x + '|' + n]) + '</td></tr>'; }).join('') : ''); }).join('') + '</table>';
  if(PHDA.c){
    h += '<div style="margin-top:6px"><button class="tab' + (PHDA.det ? ' act' : '') + '" onclick="PHDA.det=PHDA.det?0:1;pintar()">' + (PHDA.det ? 'Ocultar el detalle' : 'Ver el detalle (raza y marcas)') + '</button></div>';
    if(PHDA.det) h += '<table style="width:100%;border-collapse:collapse;font-size:13px;margin-top:6px">' + C[0].det.map(function(d){
      return '<tr><td style="padding:3px 0;border-bottom:1px solid #eee">' + esc(hdNomK(d[0])) + '</td><td style="text-align:right;border-bottom:1px solid #eee">' + hdFmt(d[1]) + '</td></tr>'; }).join('') + '</table>';
  }
  try{ h += hpTelHtml(H.hp); }catch(e){}   /* 3.98 */
  try{ h += clTelHtml(H.clima); }catch(e){}   /* 4.01 */
  var V = H.ven;
  h += '<div class="psb" style="margin-top:10px;color:#2e6b34;font-weight:700">\ud83d\ude9a Ventas cargadas</div>'
    + '<div style="font-size:14px">' + hdFmt(V.cab) + ' cab. \u00b7 ' + hdFmt(V.kg) + ' kg' + (V.cab && V.kg ? ' (' + hdFmt(V.kg / V.cab) + ' kg prom.)' : '')
    + ' \u00b7 facturado <b>$ ' + hdFmt(V.fac) + '</b>' + (V.kgF ? ' \u00b7 $ ' + hdFmt(V.fac / V.kgF) + ' por kilo' : '') + '</div>';
  if(V.p.length) h += '<div style="background:#fff4cc;border-radius:8px;padding:6px 8px;margin-top:4px"><b>Salieron y falta la factura (' + V.p.length + ')</b>' + V.p.map(function(p){
      return '<div style="font-size:13px">' + hdFF(p[0]) + ' \u00b7 ' + esc(hdNomCampo(p[1])) + ' \u00b7 ' + hdFmt(p[3]) + ' cab.' + (p[4] ? ' \u00b7 ' + hdFmt(p[4]) + ' kg' : '') + ' \u00b7 ' + esc(p[5]) + ' \u00b7 hace ' + hdDias(p[0], hdHoy()) + ' d\u00edas</div>'; }).join('') + '</div>';
  var IA = (H.ia || []).filter(function(x){ return x[1] > 0; });
  if(IA.length) h += '<div class="psb" style="margin-top:10px">\ud83d\udc89 Inseminaci\u00f3n</div>' + IA.map(function(x){
      return '<div style="font-size:14px">' + esc(hdNomCampo(x[0])) + ': ' + hdFmt(x[1]) + ' inseminadas \u00b7 ' + (x[2] ? '<b>' + Math.round(x[3] * 100 / x[2]) + '% de pre\u00f1ez</b>' + (x[2] < x[1] ? ' (' + hdFmt(x[1] - x[2]) + ' sin ecograf\u00eda)' : '') : 'sin ecograf\u00eda todav\u00eda') + '</div>'; }).join('');
  if(H.mov && H.mov.length) h += '<details style="margin-top:10px"><summary class="psb" style="cursor:pointer">\ud83d\udd58 \u00daltimos movimientos</summary>' + H.mov.map(function(m){
      return '<div style="font-size:13px;border-bottom:1px solid #eee;padding:3px 0' + (m[3] ? ';color:#b3261e' : '') + '">' + hdFF(m[0]) + ' \u00b7 ' + esc(m[1]) + (m[2] ? ' \u00b7 <i>' + esc(m[2]) + '</i>' : '') + '</div>'; }).join('') + '</details>';
  if(H.link){
    var np = HDA_PEND.cola, nc = HDA_PEND.sc;
    if(np) h += '<div style="background:#fff4cc;border-radius:8px;padding:6px 8px;margin-top:8px">\u23f3 ' + np + (np === 1 ? ' carga tuya de la hacienda est\u00e1 esperando para salir' : ' cargas tuyas de la hacienda est\u00e1n esperando para salir') + '. Se mandan solas cuando hay se\u00f1al.</div>';
    if(nc) h += '<div style="background:#fbe4e2;border-radius:8px;padding:6px 8px;margin-top:8px">\u26a0 ' + nc + (nc === 1 ? ' carga tuya todav\u00eda no la confirm\u00f3' : ' cargas tuyas todav\u00eda no las confirm\u00f3') + ' la oficina (m\u00e1s de un d\u00eda). Se vuelven a mandar solas; si sigue, avis\u00e1 en la oficina.</div>';
    h += '<div style="margin-top:10px"><button onclick="hdaAbrir()" style="display:block;width:100%;text-align:center;background:#2e6b34;color:#fff;border:0;border-radius:10px;padding:12px;font-weight:700;font-size:16px">\ud83d\udc04 Entrar a la Divisi\u00f3n Ganadera \u203a</button>'
      + '<div class="phint" style="margin-top:4px">' + (H.cod ? 'Se abre ac\u00e1 mismo, sin pedir c\u00f3digo. Para salir, toc\u00e1 Volver arriba.' : 'Abre la app de la hacienda. Te pide tu c\u00f3digo de Direcci\u00f3n (te lo da la oficina).') + ' Todo lo que cargues o anules queda con tu nombre, la fecha y la hora.</div></div>';
  }
  h += '<div class="phint" style="margin-top:8px">El stock arranca del cuaderno del 18/12/2026 y se acomoda solo con lo que cargan los capataces y la oficina.</div></div>';
  return h;
}

/* 3.81: [stated] 19/12/2026 «para la nuestra no se puede abrir como si fuera otra ventana y no la app para descargar?» → «si así mejor»;
   «los nuestros sin código aparte se abren en otra pestaña y verifica las conexiones». La hacienda se abre ADENTRO de la app de ventas
   (mismo sitio: hacienda.html queda al lado de la carpeta de la app), con el código de Dirección que viaja cifrado en su archivo.
   «Que viaje sí o sí»: lo que se cargó ahí queda en el teléfono (la misma cola de siempre) y, si al abrir la app de ventas queda algo
   sin mandar o sin confirmar, se abre la hacienda escondida un rato para que salga sola. */
var HDA_PEND = {cola:0, sc:0};
function hdaUrl(H, modo){ return String(H.link) + (H.cod ? '#k=' + encodeURIComponent(H.cod) + '&' + modo + '=1' : ''); }
function hdaMismoSitio(H){ try{ return new URL(String(H.link), location.href).origin === location.origin; }catch(e){ return false; } }
function hdaAbrir(v){
  var H = PAN && PAN.hda; if(!H || !H.link) return;
  v = (typeof v === 'string' && /^[a-z]+$/.test(v)) ? v : '';   /* 4.05: abrir en una pantalla (cob = 💵 Otros clientes) */
  if(!H.cod || !hdaMismoSitio(H)){ window.open(hdaUrl(H, 'e') + (v && H.cod ? '&v=' + v : ''), '_blank', 'noopener'); return; }
  var ov = document.getElementById('hdaOv');
  if(!ov){
    ov = document.createElement('div'); ov.id = 'hdaOv';
    ov.style.cssText = 'position:fixed;inset:0;z-index:99999;background:#f6f9f4;display:flex;flex-direction:column';
    ov.innerHTML = '<div style="background:#2e6b34;color:#fff;padding:calc(env(safe-area-inset-top,0px) + 8px) 10px 8px;display:flex;align-items:center;gap:10px;flex:none">'
      + '<button id="hdaOvVolver" style="background:#fff;color:#2e6b34;border:0;border-radius:18px;padding:8px 14px;font-weight:700;font-size:16px">\u2190 Volver</button>'
      + '<b style="font-size:15px">\ud83d\udc04 Divisi\u00f3n Ganadera</b></div>'
      + '<iframe id="hdaOvIf" title="Divisi\u00f3n Ganadera" style="flex:1;border:0;width:100%;background:#fff"></iframe>';
    document.documentElement.appendChild(ov);   /* fuera del body: pintar() rehace el body entero y la hacienda no se tiene que cerrar */
    document.getElementById('hdaOvVolver').onclick = hdaCerrar;
  }
  var bg = document.getElementById('hdaBg'); if(bg) bg.parentNode.removeChild(bg);   /* la de fondo no hace falta: esta manda igual */
  var fr = document.getElementById('hdaOvIf');
  var nuevo = !fr.getAttribute('src') || ov.getAttribute('data-k') !== H.cod;
  if(nuevo){ fr.setAttribute('src', hdaUrl(H, 'e') + (v ? '&v=' + v : '')); ov.setAttribute('data-k', H.cod); }
  else if(v){ var n4 = 0, ir = function(){ try{ var w = fr.contentWindow; if(w && typeof w.hdIr === 'function' && typeof w.hdaOn === 'function' && w.hdaOn()){ w.HDA_V = v; w.hdIr(v); return true; } }catch(e){} return false; };
    if(!ir()){ var iv4 = setInterval(function(){ n4++; if(ir() || n4 > 40) clearInterval(iv4); }, 500); } }
  ov.style.display = 'flex';
  HDA_PEND.scroll = window.scrollY || 0;
  document.documentElement.style.overflow = 'hidden'; document.body.style.overflow = 'hidden';
}
/* 3.97: [stated] 21/12/2026 «en la app de ventas castro a los 800 habilitame en un lugar chiquito para poder cargar gasoil, en nuestros
   vehiculos». Abre la app de flota (flota.html, la misma que usa el depósito) con su código, directo en «Combustible», adentro de la
   app de ventas. La carga viaja por la misma cola y el mismo buzón que las de Fredi y Joaquín. */
function fgUrl(H){ return String(H.link).replace(/hacienda\.html/, 'flota.html') + '#k=' + encodeURIComponent(H.cod) + '&e=1&t=com'; }
function fgBoton(){
  var H = PAN && PAN.hda; if(!H || !H.cod || !H.link || !H.fg) return '';
  return '<div style="margin:4px 10px 6px;text-align:right"><button onclick="fgAbrir()" style="background:#fff;color:#1b4f8a;border:1px solid #b9cde4;border-radius:16px;padding:6px 12px;font-weight:700;font-size:14px">\u26fd Cargar gasoil</button></div>';
}
function fgAbrir(){
  var H = PAN && PAN.hda; if(!H || !H.cod || !H.link) return;
  if(!hdaMismoSitio(H)){ window.open(fgUrl(H), '_blank', 'noopener'); return; }
  var ov = document.getElementById('fgOv');
  if(!ov){
    ov = document.createElement('div'); ov.id = 'fgOv';
    ov.style.cssText = 'position:fixed;inset:0;z-index:99999;background:#f4f7fb;display:flex;flex-direction:column';
    ov.innerHTML = '<div style="background:#1b4f8a;color:#fff;padding:calc(env(safe-area-inset-top,0px) + 8px) 10px 8px;display:flex;align-items:center;gap:10px;flex:none">'
      + '<button id="fgOvVolver" style="background:#fff;color:#1b4f8a;border:0;border-radius:18px;padding:8px 14px;font-weight:700;font-size:16px">\u2190 Volver</button>'
      + '<b style="font-size:15px">\u26fd Cargar gasoil</b></div>'
      + '<iframe id="fgOvIf" title="Cargar gasoil" style="flex:1;border:0;width:100%;background:#fff"></iframe>';
    document.documentElement.appendChild(ov);
    document.getElementById('fgOvVolver').onclick = fgCerrar;
  }
  var fr = document.getElementById('fgOvIf');
  if(!fr.getAttribute('src') || ov.getAttribute('data-k') !== H.cod){ fr.setAttribute('src', fgUrl(H)); ov.setAttribute('data-k', H.cod); }
  ov.style.display = 'flex';
  HDA_PEND.scroll = window.scrollY || 0;
  document.documentElement.style.overflow = 'hidden'; document.body.style.overflow = 'hidden';
}
function fgCerrar(){
  var ov = document.getElementById('fgOv'); if(ov) ov.style.display = 'none';
  document.documentElement.style.overflow = ''; document.body.style.overflow = '';
  try{ window.scrollTo(0, HDA_PEND.scroll || 0); }catch(e){}
}
/* volver: la pantalla se esconde pero NO se cierra, así lo que quedó en la cola se sigue mandando mientras la app esté abierta */
function hdaCerrar(){
  var ov = document.getElementById('hdaOv'); if(ov) ov.style.display = 'none';
  document.documentElement.style.overflow = ''; document.body.style.overflow = '';
  try{ window.scrollTo(0, HDA_PEND.scroll || 0); }catch(e){}
  setTimeout(hdaRevisarPend, 1500);
}
/* lo pendiente de este teléfono: la cola (IndexedDB castro_flota/pend, la misma que usa la app) y lo cargado que la oficina no confirmó */
function hdaContarCola(){
  return new Promise(function(res){
    try{
      if(!window.indexedDB){ res(0); return; }
      var r = indexedDB.open('castro_flota', 1);
      r.onupgradeneeded = function(){ var d = r.result; if(!d.objectStoreNames.contains('pend')) d.createObjectStore('pend', {keyPath:'id'}); };
      r.onsuccess = function(){ try{ var db = r.result, q = db.transaction('pend', 'readonly').objectStore('pend').count(); q.onsuccess = function(){ var n = q.result || 0; db.close(); res(n); }; q.onerror = function(){ db.close(); res(0); }; }catch(e){ res(0); } };
      r.onerror = function(){ res(0); };
    }catch(e){ res(0); }
  });
}
function hdaSinConfirmarDue(H){
  try{
    var o = JSON.parse(localStorage.getItem('castro_hda_loc') || '{}'); if(!o.x || (H.hid && String(o.v) !== String(H.hid))) return 0;
    var ok = {}; (H.ok || []).forEach(function(id){ ok[id] = 1; });
    var desde = Date.now() - 30 * 86400000, hasta = Date.now() - 24 * 3600000;
    return o.x.filter(function(x){ var t = Number(x.ts || 0); return !ok[x.id] && t > desde && t < hasta; }).length;
  }catch(e){ return 0; }
}
async function hdaRevisarPend(){
  var H = PAN && PAN.hda; if(!H || !H.cod || !hdaMismoSitio(H)) return;
  var c = await hdaContarCola(), sc = hdaSinConfirmarDue(H), n = c + sc;
  var cambio = c !== HDA_PEND.cola || sc !== HDA_PEND.sc; HDA_PEND.cola = c; HDA_PEND.sc = sc;
  if(cambio){ try{ var ov0 = document.getElementById('hdaOv'); if(!ov0 || ov0.style.display === 'none') pintar(); }catch(e){} }
  var ov = document.getElementById('hdaOv');
  if(n && !document.getElementById('hdaBg') && !(ov && ov.querySelector('iframe[src]'))){
    var f = document.createElement('iframe'); f.id = 'hdaBg'; f.setAttribute('aria-hidden', 'true'); f.tabIndex = -1;
    f.style.cssText = 'position:fixed;left:-10px;top:-10px;width:1px;height:1px;opacity:0;border:0;pointer-events:none';
    f.src = hdaUrl(H, 'bg'); document.documentElement.appendChild(f);
  }
}
(function hdaArranque(){
  var t = 0, iv = setInterval(function(){
    t++;
    if(typeof PAN !== 'undefined' && PAN && PAN.hda){ clearInterval(iv); hdaRevisarPend(); setInterval(hdaRevisarPend, 60000); }
    else if(t > 60) clearInterval(iv);
  }, 3000);
})();

try{ pintar(); }catch(e){ document.body.innerHTML = '<div style=\'padding:20px;color:#c0392b;font-size:16px\'>No se pudo abrir el archivo en este tel\u00e9fono.<br><br>Prob\u00e1 abrirlo con <b>Safari</b> o <b>Chrome</b>: toc\u00e1 el archivo, despu\u00e9s el bot\u00f3n de compartir y \'Abrir en Safari\'.<br><br>(' + (e && e.message ? e.message : e) + ')</div>'; }
