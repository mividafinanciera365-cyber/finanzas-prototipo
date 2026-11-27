/* Mi Mes — prototipo clickeable. TODOS LOS DATOS SON DE EJEMPLO. Sin backend. */
(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)}, $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
/* ---------- Formatos ---------- */
var MESES=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
function miles(n){n=Math.round(Math.abs(n));return String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'.')}
function ars(n){return (n<0?'−':'')+'$'+miles(n)}
function usd(n){return (n<0?'−':'')+'USD '+miles(n)}
function fecha(d){return String(d.getDate()).padStart(2,'0')+'/'+String(d.getMonth()+1).padStart(2,'0')+'/'+d.getFullYear()}
function D(s){var p=s.split('/');return new Date(+p[2],+p[1]-1,+p[0])}
function mesLargo(d){return MESES[d.getMonth()]+' de '+d.getFullYear()}
function diaLargo(d){return ['domingo','lunes','martes','miércoles','jueves','viernes','sábado'][d.getDay()]+' '+d.getDate()+' de '+MESES[d.getMonth()]}
function parseMonto(s){var t=String(s||'').replace(/[^\d]/g,'');return t?parseInt(t,10):NaN}
function validFecha(s){if(!/^\d{2}\/\d{2}\/\d{4}$/.test(s))return false;var d=D(s);return d.getDate()==+s.slice(0,2)&&d.getMonth()+1==+s.slice(3,5)}

/* ---------- Datos de ejemplo ---------- */
var HOY=D('27/11/2026'), INI=D('05/11/2026'), FIN=D('04/12/2026');
var DATA={
  nombre:'Ana',
  ingreso:1850000, gastado:1214300, comprometido:310000, ahorroPct:10,
  fondo:{actual:1110000,meta:1800000},
  deuda:{nombre:'Préstamo familiar',total:3000,pagado:1500,cuota:250},
  comps:[
    {n:'Supermercado',e:'🛒',p:420000,g:318400,c:'#0F8C7E'},
    {n:'Casa y servicios',e:'🏠',p:380000,g:352000,c:'#4F46E5'},
    {n:'Transporte',e:'🚗',p:160000,g:98500,c:'#0284C7'},
    {n:'Salud',e:'🩺',p:120000,g:64200,c:'#DB2777'},
    {n:'Salidas',e:'🍽️',p:140000,g:151200,c:'#D97706'},
    {n:'Educación',e:'📚',p:90000,g:90000,c:'#7C3AED'},
    {n:'Varios',e:'🧩',p:140000,g:140000,c:'#6B7189'}
  ],
  movs:[
    {id:'m1',d:'27/11/2026',t:'Supermercado del barrio',c:'Supermercado',e:'🛒',m:-48250,medio:'Visa Banco A'},
    {id:'m2',d:'26/11/2026',t:'Farmacia',c:'Salud',e:'🩺',m:-18900,medio:'Débito'},
    {id:'m3',d:'26/11/2026',t:'Combustible',c:'Transporte',e:'🚗',m:-42000,medio:'Visa Banco B'},
    {id:'m4',d:'25/11/2026',t:'Cena de cumpleaños',c:'Salidas',e:'🍽️',m:-36700,medio:'Billetera digital'},
    {id:'m5',d:'24/11/2026',t:'Internet hogar',c:'Casa y servicios',e:'🏠',m:-27999,medio:'Débito'},
    {id:'m6',d:'23/11/2026',t:'Carga SUBE',c:'Transporte',e:'🚌',m:-10000,medio:'Billetera digital'},
    {id:'m7',d:'23/11/2026',t:'Verdulería',c:'Supermercado',e:'🥬',m:-14300,medio:'Efectivo'},
    {id:'m8',d:'05/11/2026',t:'Sueldo',c:'Ingreso',e:'💼',m:1850000,medio:'Banco Ejemplo',ing:true}
  ],
  cuentas:[
    {n:'Banco Ejemplo · caja de ahorro',e:'🏦',s:412300,tipo:'Cuenta'},
    {n:'Billetera digital',e:'📱',s:96400,tipo:'Billetera'},
    {n:'Efectivo',e:'💵',s:38000,tipo:'Efectivo'},
    {n:'Dólares',e:'🇺🇸',s:2150,usd:true,tipo:'Cuenta en USD'}
  ],
  tarjetas:[
    {n:'Visa Banco A',ult:'4821',cierre:'21/11/2026',vence:'03/12/2026',s:286900,c1:'#1E1B4B',c2:'#4F46E5'},
    {n:'Visa Banco B',ult:'0937',cierre:'28/11/2026',vence:'10/12/2026',s:142300,c1:'#064E3B',c2:'#0F8C7E'},
    {n:'Mastercard Billetera',ult:'5510',cierre:'30/11/2026',vence:'12/12/2026',s:61800,c1:'#3B0764',c2:'#DB2777'}
  ],
  venc:[
    {d:'01/12/2026',t:'Expensas',m:98000,e:'🏢',k:'warn'},
    {d:'03/12/2026',t:'Visa Banco A · pago total',m:286900,e:'💳',k:'bad'},
    {d:'04/12/2026',t:'Cuota préstamo familiar',m:250,usd:true,e:'🤝',k:'warn'},
    {d:'10/12/2026',t:'Visa Banco B · pago total',m:142300,e:'💳',k:'brand'},
    {d:'12/12/2026',t:'Mastercard Billetera · pago total',m:61800,e:'💳',k:'brand'}
  ],
  hist:[{m:'junio',v:1610000},{m:'julio',v:1705000},{m:'agosto',v:1580000},{m:'septiembre',v:1690000},{m:'octubre',v:1745000},{m:'noviembre',v:1214300}]
};
var MEDIOS=['Visa Banco A','Visa Banco B','Mastercard Billetera','Débito','Billetera digital','Efectivo'];
var LS_DEMO='mimes_demo_v1';
function clone(o){return JSON.parse(JSON.stringify(o))}
var SEED_MOVS=clone(DATA.movs), SEED_GASTADO=DATA.gastado, SEED_COMPS=DATA.comps.map(function(c){return {n:c.n,g:c.g}});
var SEED_REVIEW=[
  {id:'r1',d:'02/11/2026',t:'Supermercado del barrio',m:64300,c:'Supermercado',e:'🛒',st:'ok'},
  {id:'r2',d:'05/11/2026',t:'Tienda de ropa · C.02/06',m:28500,c:'Varios',e:'🧩',st:'ok',cuota:'Cuota 2 de 6'},
  {id:'r3',d:'08/11/2026',t:'Streaming mensual',m:12900,c:'Casa y servicios',e:'🏠',st:'ok'},
  {id:'r4',d:'12/11/2026',t:'Combustible',m:42000,c:'Transporte',e:'🚗',st:'dup'},
  {id:'r5',d:'15/11/2026',t:'Restaurante',m:58200,c:'Salidas',e:'🍽️',st:'ok'},
  {id:'r6',d:'18/11/2026',t:'Farmacia',m:39000,c:'Salud',e:'🩺',st:'ok'},
  {id:'r7',d:'19/11/2026',t:'Suscripción de app · USD 12',m:42000,c:'Varios',e:'🧩',st:'ok',usd:1},
  {id:'r8',d:'21/11/2026',t:'Su pago — gracias',m:-312400,c:'Pago del resumen',e:'💳',st:'skip'}
];
DATA.review=clone(SEED_REVIEW);
function saveDemo(){try{localStorage.setItem(LS_DEMO,JSON.stringify({movs:DATA.movs,gastado:DATA.gastado,comps:DATA.comps.map(function(c){return {n:c.n,g:c.g}}),review:DATA.review}))}catch(e){}}
function loadDemo(){
  DATA.movs=clone(SEED_MOVS);DATA.gastado=SEED_GASTADO;DATA.review=clone(SEED_REVIEW);
  SEED_COMPS.forEach(function(s){DATA.comps.forEach(function(c){if(c.n===s.n)c.g=s.g})});
  try{var s=JSON.parse(localStorage.getItem(LS_DEMO)||'null');if(!s)return;
    if(Array.isArray(s.movs)&&s.movs.length)DATA.movs=s.movs;
    if(typeof s.gastado==='number')DATA.gastado=s.gastado;
    if(Array.isArray(s.comps))s.comps.forEach(function(x){DATA.comps.forEach(function(c){if(c.n===x.n&&typeof x.g==='number')c.g=x.g})});
    if(Array.isArray(s.review)&&s.review.length)DATA.review=s.review;
  }catch(e){}}
function findMov(id){for(var i=0;i<DATA.movs.length;i++) if(DATA.movs[i].id===id) return DATA.movs[i]}
function findReview(id){for(var i=0;i<DATA.review.length;i++) if(DATA.review[i].id===id) return DATA.review[i]}
function isGasto(m){return m&&!m.ing&&m.m<=0}
function nextMovId(){var max=0;DATA.movs.forEach(function(m){var n=parseInt(String(m.id||'').replace(/\D/g,''),10);if(n>max)max=n});return 'm'+(max+1)}
function adjComp(name,delta){DATA.comps.forEach(function(c){if(c.n===name)c.g=Math.max(0,c.g+delta)})}
function applyGasto(oldM,newM){
  var oldAmt=oldM&&isGasto(oldM)?Math.abs(oldM.m):0, newAmt=newM&&isGasto(newM)?Math.abs(newM.m):0;
  DATA.gastado=Math.max(0,DATA.gastado-oldAmt+newAmt);
  if(oldM&&isGasto(oldM))adjComp(oldM.c,-oldAmt);
  if(newM&&isGasto(newM))adjComp(newM.c,newAmt);
  saveDemo();
}
function parseComp(s){s=String(s||'');var i=s.indexOf(' ');return i>0?{e:s.slice(0,i),n:s.slice(i+1)}:{e:'🧩',n:s||'Varios'}}
function formValues(fm){var o={};Array.prototype.forEach.call(fm.querySelectorAll('[name]'),function(el){o[el.name]=el.type==='checkbox'?el.checked:el.value.trim()});return o}
var undoStack=null;
function deleteGasto(id,isRev){
  if(isRev){var idx=-1,r=null;DATA.review.forEach(function(x,i){if(x.id===id){idx=i;r=x}});if(!r)return;undoStack={type:'review',item:clone(r),index:idx};DATA.review.splice(idx,1);saveDemo();return r}
  var idx=-1,m=null;DATA.movs.forEach(function(x,i){if(x.id===id){idx=i;m=x}});if(!m)return;
  undoStack={type:'mov',item:clone(m),index:idx,gastado:DATA.gastado,comps:DATA.comps.map(function(c){return {n:c.n,g:c.g}})};
  DATA.movs.splice(idx,1);applyGasto(m,null);return m;
}
function undoDelete(){
  if(!undoStack)return;var u=undoStack;undoStack=null;
  if(u.type==='review'){DATA.review.splice(u.index,0,u.item);saveDemo()}
  else{DATA.movs.splice(u.index,0,u.item);DATA.gastado=u.gastado;u.comps.forEach(function(s){DATA.comps.forEach(function(c){if(c.n===s.n)c.g=s.g})});saveDemo()}
  var back=u.type==='review'?'revision':'movimientos';
  if(location.hash.slice(1).split('?')[0]===back){history.replaceState(null,'','#'+back+'?ok='+encodeURIComponent('Gasto restaurado.'));route()}
  else location.hash=back+'?ok='+encodeURIComponent('Gasto restaurado.');
}
function delModal(show){return '<div class="backdrop'+(show?' show':'')+'" id="confirmDel" role="dialog" aria-modal="true" aria-labelledby="delTitle"><div class="sheet"><div class="h2" id="delTitle">¿Borrar este gasto?</div><p class="muted small">Se saca de tu mes. Si te arrepentís, lo podés deshacer.</p><button class="btn danger tap" type="button" id="confirmarBorrar">Sí, borrar</button><button class="btn secondary tap" type="button" id="cancelarBorrar">Cancelar</button></div></div>'}
function saveGastoFromForm(fm,spec){
  var v=formValues(fm),comp=parseComp(v.comp),amt=parseMonto(v.monto);
  if(spec.revId){var r=findReview(spec.revId);if(!r)return;r.d=v.fecha;r.t=v.desc;r.c=comp.n;r.e=comp.e;r.m=r.st==='skip'?-amt:amt;r.medio=v.medio;r.cuotas=v.cuotas||'';r.nota=v.nota||'';saveDemo();return}
  var rec={id:spec.editId||nextMovId(),d:v.fecha,t:v.desc,c:comp.n,e:comp.e,m:-amt,medio:v.medio,cuotas:v.cuotas||'1',nota:v.nota||''};
  var old=spec.editId?clone(findMov(spec.editId)):null;
  if(spec.editId){var cur=findMov(spec.editId);if(cur){rec.id=cur.id;['d','t','c','e','m','medio','cuotas','nota'].forEach(function(k){cur[k]=rec[k]})}}
  else DATA.movs.unshift(rec);
  applyGasto(old,rec);
}


/* ---------- Iconos ---------- */
var IC={
 home:'<path d="M3 11.5 12 4l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
 doc:'<path d="M7 3h7l5 5v12a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>',
 chart:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
 more:'<circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',
 bell:'<path d="M6 16V11a6 6 0 1 1 12 0v5l2 2H4z"/><path d="M10 20a2 2 0 0 0 4 0"/>',
 back:'<path d="M15 5l-7 7 7 7"/>',
 cam:'<path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13.5" r="3.5"/>',
 pdf:'<path d="M7 3h7l5 5v12a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"/><path d="M14 3v5h5"/><path d="M9 15h1.5a1.5 1.5 0 0 0 0-3H9v5"/>',
 check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',
 lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 1 1 8 0v3"/>',
 alert:'<path d="M12 4 2.5 20h19z"/><path d="M12 10v4M12 17.5v.01"/>',
 spark:'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/>',
 chev:'<path d="M9 5l7 7-7 7"/>',
 mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>'
};
function ic(n,w){return '<svg viewBox="0 0 24 24" width="'+(w||22)+'" height="'+(w||22)+'" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+IC[n]+'</svg>'}

/* ---------- Utilidades UI ---------- */
function buzz(){try{if(navigator.vibrate)navigator.vibrate(8)}catch(e){}}
function toast(msg,act){var t=$('#toast');t.innerHTML='<span class="ic">'+ic('check',16)+'</span><span class="grow">'+msg+'</span>'+(act?'<button type="button" class="toast-act" id="toastAct">'+act.label+'</button>':'');t.classList.add('show');clearTimeout(toast._t);toast._fn=act&&act.fn;toast._t=setTimeout(function(){t.classList.remove('show');toast._fn=null},act?5500:2600)}
function demo(){return '<div class="demo">PROTOTIPO · DATOS DE EJEMPLO · no son datos reales</div>'}
function top(title,opts){opts=opts||{};return '<header class="top">'+(opts.back?'<button class="iconbtn tap" data-go="'+opts.back+'" aria-label="Volver">'+ic('back')+'</button>':'')+'<div class="grow"><div class="'+(opts.small?'h2':'title')+'">'+title+'</div>'+(opts.sub?'<div class="small muted">'+opts.sub+'</div>':'')+'</div>'+(opts.right||'')+'</header>'}
function bar(pct,color){pct=Math.max(0,Math.min(100,pct));return '<div class="bar" role="progressbar" aria-valuenow="'+Math.round(pct)+'" aria-valuemin="0" aria-valuemax="100"><i style="--w:'+pct+'%;--c:'+(color||'var(--brand)')+'"></i></div>'}
function periodo(){return 'Del '+fecha(INI)+' al '+fecha(FIN)}
function sk(h,w,mt){return '<div class="sk" style="height:'+h+'px;width:'+(w||'100%')+';margin-top:'+(mt||0)+'px"></div>'}
function params(){var h=location.hash.slice(1),q={};var i=h.indexOf('?');if(i>=0){h.slice(i+1).split('&').forEach(function(kv){var p=kv.split('=');q[p[0]]=decodeURIComponent(p[1]||'1')})}return q}

/* ---------- Charts (SVG) ---------- */
function donut(items,size,l1,l2){size=size||168;var r=60,c=2*Math.PI*r,tot=items.reduce(function(a,b){return a+b.v},0),off=0;
 var segs=items.map(function(it){var len=c*it.v/tot,s='<circle class="seg2" r="'+r+'" cx="84" cy="84" fill="none" stroke="'+it.c+'" stroke-width="22" stroke-dasharray="'+Math.max(0,len-2)+' '+(c-len+2)+'" stroke-dashoffset="'+(-off)+'" transform="rotate(-90 84 84)"/>';off+=len;return s}).join('');
 return '<svg class="donut" viewBox="0 0 168 168" width="'+size+'" height="'+size+'" role="img" aria-label="'+(l1||'Gastado')+'"><circle r="'+r+'" cx="84" cy="84" fill="none" stroke="var(--surface-2)" stroke-width="22"/>'+segs+'<text x="84" y="80" text-anchor="middle" font-size="11" fill="var(--text-2)" font-weight="600">'+(l1||'Gastado')+'</text><text x="84" y="99" text-anchor="middle" font-size="16" fill="var(--text)" font-weight="800">'+(l2||ars(tot))+'</text></svg>'}
function bars(h){var max=Math.max.apply(null,h.map(function(x){return x.v})),W=350,H=170,bw=34,gap=(W-bw*h.length)/(h.length+1);
 var out=h.map(function(x,i){var bh=(x.v/max)*(H-40),X=gap+i*(bw+gap),last=i==h.length-1;return '<g><rect class="barcol" style="animation-delay:'+(i*70)+'ms" x="'+X+'" y="'+(H-20-bh)+'" width="'+bw+'" height="'+bh+'" rx="9" fill="'+(last?'var(--brand)':'var(--brand-soft)')+'"/><text x="'+(X+bw/2)+'" y="'+(H-4)+'" text-anchor="middle" font-size="10.5" fill="var(--text-3)" font-weight="600">'+x.m.slice(0,3)+'</text>'+(last?'<text x="'+(X+bw/2)+'" y="'+(H-26-bh)+'" text-anchor="middle" font-size="10.5" fill="var(--brand)" font-weight="800">'+ars(x.v)+'</text>':'')+'</g>'}).join('');
 return '<svg viewBox="0 0 '+W+' '+H+'" width="100%" role="img" aria-label="Gasto de los últimos seis meses">'+out+'</svg>'}
function spark(pts,color){var W=350,H=120,max=Math.max.apply(null,pts),min=Math.min.apply(null,pts),dx=W/(pts.length-1);
 var P=pts.map(function(v,i){return [i*dx,H-10-((v-min)/(max-min||1))*(H-30)]});var d='M'+P.map(function(p){return p[0].toFixed(1)+' '+p[1].toFixed(1)}).join(' L');
 return '<svg class="spark" viewBox="0 0 '+W+' '+H+'" width="100%" role="img" aria-label="Evolución del saldo"><defs><linearGradient id="sg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+color+'" stop-opacity=".25"/><stop offset="1" stop-color="'+color+'" stop-opacity="0"/></linearGradient></defs><path d="'+d+' L'+W+' '+H+' L0 '+H+'Z" fill="url(#sg)" style="animation:none;stroke-dasharray:none"/><path d="'+d+'" fill="none" stroke="'+color+'" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><circle cx="'+P[P.length-1][0]+'" cy="'+P[P.length-1][1]+'" r="5" fill="'+color+'" stroke="#fff" stroke-width="2"/></svg>'}

/* ---------- Pantallas principales ---------- */
var S={};
function disponible(){var ah=DATA.ingreso*DATA.ahorroPct/100;return DATA.ingreso-DATA.gastado-DATA.comprometido-ah}
function diasRestantes(){return Math.round((FIN-HOY)/864e5)+1}
function emptyArt(k){var e={wallet:'👛',doc:'📄',chart:'📊',bell:'🔔',card:'💳'}[k]||'✨';return '<div class="art" style="width:120px;height:120px;margin:0 auto 16px;display:grid;place-items:center;border-radius:36px;background:radial-gradient(circle at 30% 30%,var(--brand-soft),var(--surface-2));font-size:56px">'+e+'</div>'}
function goal(e,t,s,p,c,sub,go){return '<div class="card tap" data-go="'+go+'"><div class="row"><div class="avatar">'+e+'</div><div class="grow"><div class="row between"><span style="font-weight:650">'+t+'</span><span class="small" style="font-weight:700;color:'+c+'">'+Math.round(p)+'%</span></div><div class="small muted num">'+s+'</div></div></div><div style="margin-top:10px">'+bar(p,c)+'</div><div class="xs faint" style="margin-top:6px">'+sub+'</div></div>'}
function compRow(c){var p=c.g/c.p*100,over=c.g>c.p,rest=c.p-c.g;return '<div class="item" data-go="f-compartimento"><div class="avatar" style="background:'+c.c+'1A">'+c.e+'</div><div class="grow"><div class="row between"><span class="t">'+c.n+'</span><span class="small num '+(over?'bad':'muted')+'" style="font-weight:650">'+(over?'Te pasaste '+ars(-rest):rest===0?'Completo':'Quedan '+ars(rest))+'</span></div><div style="margin-top:8px">'+bar(p,over?'var(--bad)':c.c)+'</div><div class="xs faint num" style="margin-top:4px">'+ars(c.g)+' de '+ars(c.p)+'</div></div></div>'}
function movRow(m,from){var pos=m.m>0||m.ing,go=(!pos&&m.id)?' data-go="f-gasto?id='+encodeURIComponent(m.id)+'&from='+(from||'mes')+'"':'';return '<div class="item'+(go?'':' locked')+'"'+go+'><div class="avatar">'+m.e+'</div><div class="grow"><div class="t">'+m.t+'</div><div class="s">'+m.c+' · '+m.medio+'</div></div><div><div class="amt num'+(pos?' ok':'')+'">'+(pos?'+':'')+ars(m.m)+'</div><div class="xs faint" style="text-align:right">'+m.d+'</div></div></div>'}

S.mes=function(q){
 if(q.estado==='cargando')return demo()+top('Mi mes',{sub:periodo()})+'<div class="screen">'+sk(188)+'<div class="grid2" style="margin-top:12px">'+sk(92)+sk(92)+'</div>'+sk(22,'40%',28)+sk(76,'100%',12)+sk(76,'100%',10)+sk(76,'100%',10)+'</div>';
 if(q.estado==='vacio')return demo()+top('Mi mes',{sub:periodo()})+'<div class="screen"><div class="card empty">'+emptyArt('wallet')+'<div class="h2">Arranquemos tu mes</div><p class="muted">Cargá lo que cobraste y vas a ver, día por día, si te alcanza hasta el próximo cobro.</p><button class="btn primary tap" data-go="ingreso">Cargar mi ingreso</button><button class="btn ghost tap" data-go="papeles">O subí un resumen de tarjeta</button></div></div>';
 if(q.estado==='error')return demo()+top('Mi mes',{sub:periodo()})+'<div class="screen"><div class="state bad"><span class="ic">'+ic('alert',18)+'</span><div class="grow"><div style="font-weight:700">Sin conexión</div><div class="small">Te mostramos lo último guardado (hoy 09:12). Lo que cargues se sube solo cuando vuelva internet.</div></div></div><button class="btn secondary tap" style="margin-top:12px" data-go="mes">Reintentar</button></div>';
 var disp=disponible(),dias=diasRestantes(),porDia=disp/dias,ah=DATA.ingreso*DATA.ahorroPct/100,usado=(DATA.gastado+DATA.comprometido)/(DATA.ingreso-ah)*100;
 var estado=porDia>15000?'Te alcanza':porDia>0?'Justo':'No te alcanza';
 var h=demo()+top('Hola, '+DATA.nombre,{sub:'Tu mes · '+periodo(),right:'<button class="iconbtn tap" data-go="vencimientos" aria-label="Vencimientos, 2 alertas">'+ic('bell')+'</button>'});
 h+='<div class="screen"><section class="hero"><div class="row between"><span class="label">¿Me alcanza hasta el '+fecha(FIN)+'?</span><span class="pill glass">'+estado+'</span></div><div class="big num" data-count="'+disp+'">'+ars(disp)+'</div><div class="small" style="opacity:.9">libres después de gastos, vencimientos y tu 10%</div><div style="margin:16px 0 8px">'+bar(usado)+'</div><div class="row between small" style="opacity:.92"><span>'+ars(porDia)+' por día · quedan '+dias+' días</span><span>'+Math.round(usado)+'% usado</span></div></section>';
 h+='<div class="grid2" style="margin-top:12px"><div class="card kpi tap" data-go="movimientos"><div class="k">Gastado</div><div class="v num">'+ars(DATA.gastado)+'</div><div class="xs faint">de '+ars(DATA.ingreso)+' cobrados</div></div><div class="card kpi tap" data-go="vencimientos"><div class="k">Por pagar</div><div class="v num">'+ars(DATA.comprometido)+'</div><div class="xs warn" style="font-weight:650">2 vencen esta semana</div></div></div>';
 h+='<div class="section"><div class="section-h"><h2 class="h3">Tus objetivos</h2><a href="#metas">Ver todo</a></div>';
 h+=goal('🎯','Ahorro del mes (10%)',ars(ah)+' separado',100,'var(--ok)','Listo: 50% fondo de emergencia, 50% inversión','metas');
 h+=goal('🛟','Fondo de emergencia',ars(DATA.fondo.actual)+' de '+ars(DATA.fondo.meta),DATA.fondo.actual/DATA.fondo.meta*100,'var(--teal)','Cubre 4 meses de gastos fijos · meta: 6','metas');
 h+=goal('🤝',DATA.deuda.nombre,usd(DATA.deuda.pagado)+' de '+usd(DATA.deuda.total)+' devueltos',DATA.deuda.pagado/DATA.deuda.total*100,'var(--violet)','Próxima cuota: '+usd(DATA.deuda.cuota)+' el 04/12/2026','deudas');
 h+='</div><div class="section"><div class="section-h"><h2 class="h3">Compartimentos</h2><a href="#compartimentos">Ver los 7</a></div><div class="list">'+DATA.comps.slice(0,3).map(compRow).join('')+'</div></div>';
 h+='<div class="section"><div class="section-h"><h2 class="h3">Últimos movimientos</h2><a href="#movimientos">Ver todos</a></div><div class="list">'+DATA.movs.filter(isGasto).slice(0,4).map(function(m){return movRow(m,'mes')}).join('')+'</div></div>';
 h+='<div class="section"><div class="card row tap" data-go="reportes" style="background:var(--brand-soft);border-color:transparent"><div class="avatar" style="background:var(--surface)">📬</div><div class="grow"><div style="font-weight:700">Resumen del lunes 23/11/2026</div><div class="small muted">Salidas bajó 8% contra la semana anterior.</div></div>'+ic('chev')+'</div></div></div>';
 return h};

S.movimientos=function(q){
 var h=demo()+top('Movimientos',{back:'mes',small:true,sub:mesLargo(HOY)});
 if(q.estado==='vacio')return h+'<div class="screen"><div class="card empty">'+emptyArt('wallet')+'<div class="h3">Todavía no hay movimientos</div><p class="muted small">Tocá + para cargar el primero o subí el PDF de un resumen.</p><button class="btn primary tap" data-go="carga">Cargar un gasto</button></div></div>';
 var grupos={},orden=[];DATA.movs.forEach(function(m){if(!grupos[m.d]){grupos[m.d]=[];orden.push(m.d)}grupos[m.d].push(m)});
 h+='<div class="screen"><input class="input" placeholder="Buscar comercio, compartimento o monto" aria-label="Buscar movimientos"><div class="chips" style="margin-top:12px" data-chips="filtro"><button class="chip" aria-pressed="true">Todos</button><button class="chip" aria-pressed="false">Gastos</button><button class="chip" aria-pressed="false">Ingresos</button><button class="chip" aria-pressed="false">Tarjetas</button></div>';
 orden.forEach(function(d){h+='<div class="section" style="margin-top:20px"><div class="xs faint" style="font-weight:700;text-transform:uppercase;letter-spacing:.05em;margin-bottom:8px">'+diaLargo(D(d))+' · '+d+'</div><div class="list">'+grupos[d].map(function(m){return movRow(m,'movimientos')}).join('')+'</div></div>'});
 return h+'</div>'};

/* ---------- Motor de formularios ---------- */
function fieldHTML(f){
 var id='f_'+f.id,req=f.req!==false;
 if(f.type==='html')return f.html;
 if(f.type==='switch')return '<div class="field row between" style="min-height:52px"><div class="grow"><div style="font-weight:650">'+f.label+'</div>'+(f.help?'<div class="help" style="margin-top:2px">'+f.help+'</div>':'')+'</div><label class="switch"><input type="checkbox" name="'+f.id+'" aria-label="'+f.label+'"'+(f.value?' checked':'')+'><span></span></label></div>';
 var lab='<label for="'+id+'">'+f.label+(req?'':' <span class="opt">(opcional)</span>')+'<span class="okmark">✓</span></label>',
     err='<div class="err" id="'+id+'_e">'+ic('alert',14)+'<span>'+(f.err||'Completá este dato')+'</span></div>',
     help=f.help?'<div class="help">'+f.help+'</div>':'',inner='';
 switch(f.type){
  case 'money':inner='<div class="money'+(f.big?' big':'')+((f.cur||'$').length>1?' wide':'')+'"><span class="cur">'+(f.cur||'$')+'</span><input class="input num" id="'+id+'" name="'+f.id+'" inputmode="numeric" autocomplete="off" placeholder="0" value="'+(f.value||'')+'" data-money aria-describedby="'+id+'_e"></div>';break;
  case 'date':inner='<input class="input num" id="'+id+'" name="'+f.id+'" inputmode="numeric" placeholder="dd/mm/aaaa" maxlength="10" data-date value="'+(f.value||'')+'" aria-describedby="'+id+'_e">';break;
  case 'select':inner='<select class="input" id="'+id+'" name="'+f.id+'" aria-describedby="'+id+'_e"><option value="">'+(f.ph||'Elegí una opción')+'</option>'+f.opts.map(function(o){return '<option'+(o===f.value?' selected':'')+'>'+o+'</option>'}).join('')+'</select>';break;
  case 'chips':inner='<div class="chips" role="radiogroup" id="'+id+'" data-chips="'+f.id+'" aria-label="'+f.label+'">'+f.opts.map(function(o){return '<button type="button" class="chip" role="radio" aria-pressed="'+(o===f.value?'true':'false')+'">'+o+'</button>'}).join('')+'</div><input type="hidden" name="'+f.id+'" value="'+(f.value||'')+'">';break;
  case 'seg':inner='<div class="seg" data-chips="'+f.id+'">'+f.opts.map(function(o){return '<button type="button" aria-pressed="'+(o===f.value?'true':'false')+'">'+o+'</button>'}).join('')+'</div><input type="hidden" name="'+f.id+'" value="'+(f.value||'')+'">';break;
  default:inner='<input class="input" id="'+id+'" name="'+f.id+'" placeholder="'+(f.ph||'')+'" '+(f.num?'inputmode="numeric"':'')+' maxlength="'+(f.max||60)+'" value="'+(f.value||'')+'" aria-describedby="'+id+'_e">';
 }
 return '<div class="field" data-field="'+f.id+'">'+lab+inner+help+err+'</div>'}
function validate(f,v){
 if(!v)return f.req===false;
 if(f.type==='money'&&!(parseMonto(v)>0))return false;
 if(f.type==='date'&&!validFecha(v))return false;
 if(f.check&&!f.check(v))return false;
 return true}
var FORMS={};
function form(key,spec){
 FORMS[key]=spec;
 return demo()+top(spec.title,{back:spec.back||'mes',small:true,sub:spec.sub})+'<div class="screen"><form novalidate data-form="'+key+'" id="form" data-edit="'+(spec.editId||'')+'" data-rev="'+(spec.revId||'')+'" data-back="'+(spec.back||'mes')+'">'+(spec.intro||'')+spec.fields.map(fieldHTML).join('')+'<div class="summary-err" role="alert"></div><div class="formbar"><button class="btn primary tap" type="submit">'+spec.cta+'</button>'+(spec.extra||'')+'</div></form></div>'+(spec.modal||'')}
function runValidation(fm,show){
 var spec=FORMS[fm.dataset.form],bad=[];
 spec.fields.forEach(function(f){if(f.type==='html'||f.type==='switch')return;var w=fm.querySelector('[data-field="'+f.id+'"]');if(!w)return;var el=fm.querySelector('[name="'+f.id+'"]'),v=el?el.value.trim():'',ok=validate(f,v);
  if(show){w.classList.toggle('invalid',!ok);w.classList.toggle('valid',ok&&!!v)}
  if(!ok)bad.push(f.label)});
 if(show){fm.classList.add('tried');var se=fm.querySelector('.summary-err');se.classList.toggle('show',bad.length>0);se.textContent=bad.length?('Revisá '+(bad.length===1?'1 dato':bad.length+' datos')+': '+bad.join(' · ')+'.'):''}
 return bad.length===0}
var len3=function(v){return v.length>=3},dia=function(v){return /^\d{1,2}$/.test(v)&&+v>=1&&+v<=31};

/* ---------- Especificación de formularios ---------- */
var SPEC={};
SPEC['f-gasto']=function(q){q=q||{};
 var mov=q.id?findMov(q.id):null, rev=q.rev?findReview(q.rev):null, src=mov||rev, edit=!!src;
 var compVal=src?(src.e+' '+src.c):'', medioVal=(src&&src.medio)?src.medio:'', montoVal=src?miles(Math.abs(src.m)):'';
 var back=q.from|| (rev?'revision':edit?'movimientos':'carga');
 return {title:edit?'Editar gasto':'Cargar gasto',sub:edit?'Cambiás este consumo de tu mes':'Va al mes '+periodo().toLowerCase(),back:back,cta:edit?'Guardar cambios':'Guardar gasto',
  editId:mov?mov.id:'',revId:rev?rev.id:'',
  extra:edit?'<button class="btn danger tap" type="button" id="borrarGasto">Borrar gasto</button>':'',
  modal:edit?delModal(!!q.borrar):'',
  fields:[
 {id:'monto',label:'Monto',type:'money',big:true,err:'Poné un monto mayor a $0',value:montoVal},
 {id:'desc',label:'¿En qué?',ph:'Ej.: verdulería, nafta, farmacia',err:'Escribí una descripción corta (mínimo 3 letras)',check:len3,value:src?src.t:''},
 {id:'fecha',label:'Fecha',type:'date',value:src?src.d:'27/11/2026',err:'Usá el formato dd/mm/aaaa, por ejemplo 27/11/2026',help:'Hoy es viernes 27 de noviembre de 2026'},
 {id:'comp',label:'Compartimento',type:'chips',opts:DATA.comps.map(function(c){return c.e+' '+c.n}),err:'Elegí un compartimento',value:compVal},
 {id:'medio',label:'Medio de pago',type:'chips',opts:MEDIOS,err:'Elegí con qué pagaste',help:'Nunca lo elegimos por vos.',value:medioVal},
 {id:'cuotas',label:'Cuotas',type:'seg',opts:['1','3','6','12'],value:(src&&src.cuotas)?String(src.cuotas).split(' ')[0]:'1',req:false},
 {id:'nota',label:'Nota',req:false,ph:'Algo para acordarte',value:src&&src.nota?src.nota:''}]}};
SPEC.ingreso=function(){return {title:'Cargar ingreso',sub:'Tu mes va de cobro a cobro',back:'carga',cta:'Guardar ingreso',fields:[
 {id:'monto',label:'Monto cobrado',type:'money',big:true,err:'Poné un monto mayor a $0'},
 {id:'moneda',label:'Moneda',type:'seg',opts:['Pesos','Dólares'],value:'Pesos'},
 {id:'tipo',label:'Tipo de ingreso',type:'chips',opts:['Sueldo','Aguinaldo','Extra','Alquiler','Otro'],err:'Elegí el tipo de ingreso'},
 {id:'fecha',label:'Fecha de cobro',type:'date',err:'Usá el formato dd/mm/aaaa'},
 {id:'cuenta',label:'¿A qué cuenta entró?',type:'select',opts:DATA.cuentas.map(function(c){return c.n}),err:'Elegí la cuenta'},
 {id:'nuevo',label:'Este cobro abre un mes nuevo',type:'switch',value:true,help:'El mes va del día de cobro hasta el día anterior al próximo.'},
 {type:'html',html:'<div class="state info" style="margin-top:16px"><span class="ic">'+ic('spark',18)+'</span><div class="small"><b>Tu 10% primero:</b> al guardar te proponemos mitad al fondo de emergencia y mitad a inversión. Vos confirmás.</div></div>'}]}};
SPEC['f-cuenta']=function(){return {title:'Cuenta o tarjeta nueva',back:'cuentas',cta:'Agregar',fields:[
 {id:'tipo',label:'¿Qué querés agregar?',type:'seg',opts:['Cuenta','Tarjeta','Efectivo'],err:'Elegí un tipo'},
 {id:'nombre',label:'Nombre',ph:'Ej.: Visa del banco',err:'Poné un nombre (mínimo 3 letras)',check:len3},
 {id:'ult',label:'Últimos 4 números',num:true,max:4,req:false,ph:'0000',err:'Tienen que ser 4 números',check:function(v){return /^\d{4}$/.test(v)},help:'Solo para reconocerla. Nunca pedimos el número completo ni el código de seguridad.'},
 {id:'moneda',label:'Moneda',type:'seg',opts:['Pesos','Dólares','Ambas'],value:'Pesos'},
 {id:'saldo',label:'Saldo actual',type:'money',err:'Poné el saldo actual',help:'Tiene que coincidir con lo que ves en el banco.'},
 {id:'cierre',label:'Día de cierre',num:true,max:2,ph:'1 a 31',err:'Un día entre 1 y 31',check:dia,req:false},
 {id:'vence',label:'Día de vencimiento',num:true,max:2,ph:'1 a 31',err:'Un día entre 1 y 31',check:dia,req:false},
 {id:'total',label:'La pago completa cada mes',type:'switch',value:true,help:'Tu método: las tarjetas se pagan completas. Te avisamos antes del vencimiento.'}]}};
SPEC['f-compartimento']=function(){return {title:'Compartimento',sub:'Un sobre para cada tipo de gasto',back:'compartimentos',cta:'Guardar compartimento',fields:[
 {id:'emoji',label:'Ícono',type:'chips',opts:['🛒','🏠','🚗','🩺','🍽️','📚','🐶','🎁','🧩'],err:'Elegí un ícono'},
 {id:'nombre',label:'Nombre',ph:'Ej.: Mascotas',err:'Poné un nombre (mínimo 3 letras)',check:len3},
 {id:'monto',label:'Presupuesto por mes',type:'money',err:'Poné un monto mayor a $0',help:'Te quedan '+ars(215000)+' sin asignar este mes.'},
 {id:'aviso',label:'Avisarme al llegar al',type:'seg',opts:['75%','90%','100%'],value:'90%'},
 {id:'pasa',label:'Lo que sobra pasa al mes siguiente',type:'switch',value:false},
 {id:'fijo',label:'Es un gasto fijo',type:'switch',value:false,help:'Los fijos cuentan para saber cuántos meses cubre tu fondo de emergencia.'}]}};
SPEC['f-deuda']=function(){return {title:'Deuda',sub:'Para verla bajar mes a mes',back:'deudas',cta:'Guardar deuda',fields:[
 {id:'nombre',label:'¿A quién le debés?',ph:'Ej.: Préstamo familiar',err:'Poné un nombre (mínimo 3 letras)',check:len3},
 {id:'moneda',label:'Moneda',type:'seg',opts:['Pesos','Dólares'],value:'Dólares'},
 {id:'total',label:'Monto total',type:'money',cur:'USD',err:'Poné el total de la deuda'},
 {id:'pagado',label:'Ya devuelto',type:'money',cur:'USD',req:false,err:'No puede ser mayor que el total'},
 {id:'cuota',label:'Cuota',type:'money',cur:'USD',err:'Poné el monto de la cuota'},
 {id:'freq',label:'Frecuencia',type:'chips',opts:['Mensual','Quincenal','Cuando pueda'],err:'Elegí la frecuencia'},
 {id:'prox',label:'Próximo pago',type:'date',err:'Usá el formato dd/mm/aaaa'},
 {id:'interes',label:'Tiene interés',type:'switch',value:false}]}};
SPEC['f-meta']=function(){return {title:'Meta de ahorro',back:'metas',cta:'Crear meta',fields:[
 {id:'tipo',label:'Tipo',type:'chips',opts:['🛟 Fondo de emergencia','📈 Inversión','✈️ Viaje','🎓 Estudio','🏡 Casa','✨ Otra'],err:'Elegí un tipo de meta'},
 {id:'nombre',label:'Nombre',ph:'Ej.: Vacaciones de enero',err:'Poné un nombre (mínimo 3 letras)',check:len3},
 {id:'monto',label:'¿Cuánto querés juntar?',type:'money',err:'Poné un monto mayor a $0'},
 {id:'fecha',label:'¿Para cuándo?',type:'date',req:false,err:'Tiene que ser una fecha futura (dd/mm/aaaa)',check:function(v){return validFecha(v)&&D(v)>HOY}},
 {id:'aporte',label:'Parte de tu 10% mensual',type:'seg',opts:['0%','25%','50%','100%'],value:'50%'},
 {type:'html',html:'<div class="state ok" style="margin-top:16px"><span class="ic">'+ic('check',18)+'</span><div class="small">Con '+ars(92500)+' por mes llegás a '+ars(1800000)+' en <b>20 meses</b> (julio de 2028).</div></div>'}]}};
SPEC.ajustes=function(){return {title:'Ajustes',back:'mas',cta:'Guardar cambios',fields:[
 {id:'nombre',label:'¿Cómo te llamamos?',value:'Ana',err:'Poné tu nombre',check:function(v){return v.length>=2}},
 {id:'cobro',label:'Día de cobro',num:true,max:2,value:'5',err:'Un día entre 1 y 31',check:dia,help:'Tu mes va del 05 al 04 del mes siguiente.'},
 {id:'pct',label:'Porcentaje para ahorrar',type:'seg',opts:['5%','10%','15%','20%'],value:'10%'},
 {id:'reparto',label:'Reparto del ahorro',type:'seg',opts:['Todo al fondo','50 / 50','Todo a inversión'],value:'50 / 50'},
 {type:'html',html:'<div class="divider"></div><div class="h3">Avisos</div>'},
 {id:'lunes',label:'Resumen semanal los lunes',type:'switch',value:true,help:'Lunes a las 09:00'},
 {id:'venc',label:'Aviso de vencimientos',type:'switch',value:true,help:'Dos días antes, a las 10:00'},
 {type:'html',html:'<div class="divider"></div><div class="h3">Apariencia y formatos</div>'},
 {id:'tema',label:'Tema',type:'seg',opts:['Claro','Oscuro','Automático'],value:'Claro'},
 {type:'html',html:'<div class="card" style="margin-top:12px"><div class="xs faint" style="font-weight:700">ASÍ SE VEN TUS NÚMEROS</div><div class="row between" style="margin-top:8px"><span class="muted small">Pesos</span><b class="num">'+ars(1250000)+'</b></div><div class="row between"><span class="muted small">Dólares</span><b class="num">'+usd(1250)+'</b></div><div class="row between"><span class="muted small">Fecha</span><b class="num">'+fecha(HOY)+'</b></div><div class="row between"><span class="muted small">Mes</span><b>'+mesLargo(HOY)+'</b></div></div>'},
 {type:'html',html:'<div class="divider"></div><div class="h3">Seguridad</div>'},
 {id:'bio',label:'Bloquear con huella o rostro',type:'switch',value:true},
 {id:'ocultar',label:'Ocultar montos al abrir',type:'switch',value:false,help:'Útil si mirás la app en público.'},
 {type:'html',html:'<div class="list" style="margin-top:16px"><div class="item" data-go="premium"><div class="avatar">⭐</div><div class="grow"><div class="t">Tu plan</div><div class="s">Gratis · probá Premium 14 días</div></div>'+ic('chev')+'</div><div class="item"><div class="avatar">⬇️</div><div class="grow"><div class="t">Exportar mis datos</div><div class="s">Planilla o CSV, cuando quieras</div></div>'+ic('chev')+'</div><div class="item"><div class="avatar">🛡️</div><div class="grow"><div class="t">Privacidad</div><div class="s">Tus datos son solo tuyos</div></div>'+ic('chev')+'</div><div class="item"><div class="avatar" style="background:var(--bad-soft)">🗑️</div><div class="grow"><div class="t bad">Borrar mi cuenta</div><div class="s">Borra todo, sin vuelta atrás</div></div></div></div>'}]}};
Object.keys(SPEC).forEach(function(k){S[k]=function(q){return form(k,SPEC[k](q||{}))}});

/* ---------- Carga rápida ---------- */
function quickParse(t){var m=t.match(/(\d[\d\.]*)/),monto=m?parseMonto(m[1]):NaN,d=new Date(HOY);if(/ayer/i.test(t))d.setDate(d.getDate()-1);
 var comp=/s[uú]per|verdu|carni/i.test(t)?'Supermercado':/nafta|sube|colectivo|remis/i.test(t)?'Transporte':/farma|m[eé]dic/i.test(t)?'Salud':/cena|bar|caf[eé]/i.test(t)?'Salidas':null;return {monto:monto,fecha:fecha(d),comp:comp}}
S.carga=function(q){
 var h=demo()+top('Cargar',{sub:'Escribilo como lo dirías'});
 h+='<div class="screen"><div class="card" style="padding:8px 8px 8px 12px"><div class="row"><input class="input" id="quick" style="border:none;box-shadow:none;min-height:48px;padding:0 4px;background:transparent" placeholder="Ej.: 48250 súper ayer" aria-label="Carga rápida en una frase" value="'+(q.demo?'48250 súper ayer':'')+'"><button class="iconbtn tap" aria-label="Dictar">'+ic('mic',20)+'</button></div></div><div id="quickout" style="margin-top:12px"></div>';
 h+='<div class="section"><div class="grid2">'+[['💸','Gasto','Con monto, compartimento y medio','f-gasto'],['💼','Ingreso','Abre tu mes nuevo','ingreso'],['📄','Resumen PDF','Toda la tarjeta de una','papeles'],['📷','Foto de ticket','Con la cámara','papeles']].map(function(x){return '<button class="card tap" data-go="'+x[3]+'" style="text-align:left;font:inherit;cursor:pointer;min-height:112px;margin:0"><div style="font-size:26px">'+x[0]+'</div><div style="font-weight:700;margin-top:6px;color:var(--text)">'+x[1]+'</div><div class="xs muted">'+x[2]+'</div></button>'}).join('')+'</div></div>';
 h+='<div class="section"><div class="section-h"><h2 class="h3">Frecuentes</h2></div><div class="chips">'+['🛒 Súper','⛽ Nafta','🥬 Verdulería','💊 Farmacia','🚌 SUBE','☕ Café'].map(function(c){return '<button class="chip tap" data-go="f-gasto">'+c+'</button>'}).join('')+'</div></div></div>';
 return h};
function quick(v){var o=$('#quickout');if(!o)return;if(!v.trim()){o.innerHTML='';return}var r=quickParse(v);
 o.innerHTML='<div class="card" style="animation:enter 240ms var(--ease) both"><div class="xs faint" style="font-weight:700">ENTENDÍ ESTO</div><div class="row between" style="margin-top:8px;min-height:30px"><span class="muted small">Monto</span><b class="num">'+(r.monto>0?ars(r.monto):'<span class="bad">falta</span>')+'</b></div><div class="row between" style="min-height:30px"><span class="muted small">Fecha</span><b class="num">'+r.fecha+'</b></div><div class="row between" style="min-height:30px"><span class="muted small">Compartimento</span><b>'+(r.comp||'<span class="warn">elegilo vos</span>')+'</b></div><div class="row between" style="min-height:30px"><span class="muted small">Medio de pago</span><span class="pill warn">Elegilo vos</span></div><button class="btn primary tap" style="margin-top:12px" data-go="f-gasto">Completar y guardar</button></div>'}

/* ---------- Papeles ---------- */
function uploadCards(){return '<div class="grid2" style="margin-top:8px"><label class="card tap" style="margin:0;cursor:pointer;min-height:132px;display:flex;flex-direction:column;justify-content:space-between;background:linear-gradient(160deg,var(--brand-soft),var(--surface))"><span class="avatar" style="background:var(--brand);color:#fff">'+ic('pdf',22)+'</span><span><b>Resumen PDF</b><br><span class="xs muted">Desde Archivos o Drive</span></span><input type="file" accept="application/pdf" hidden data-upload="pdf"></label><label class="card tap" style="margin:0;cursor:pointer;min-height:132px;display:flex;flex-direction:column;justify-content:space-between;background:linear-gradient(160deg,var(--ok-soft),var(--surface))"><span class="avatar" style="background:var(--ok);color:#fff">'+ic('cam',22)+'</span><span><b>Foto de ticket</b><br><span class="xs muted">Con la cámara</span></span><input type="file" accept="image/*" capture="environment" hidden data-upload="foto"></label></div>'}
S.papeles=function(q){
 var h=demo()+top('Papeles',{sub:'Resúmenes de tarjeta y tickets'});
 if(q.estado==='procesando')return h+'<div class="screen"><div class="card" style="text-align:center;padding:28px 20px"><div style="width:56px;height:56px;margin:0 auto 16px;border-radius:50%;border:5px solid var(--brand-soft);border-top-color:var(--brand);animation:spin 900ms linear infinite"></div><div class="h3">Leyendo tu resumen…</div><p class="small muted">resumen-noviembre.pdf · 3 páginas</p><div class="loaded">'+bar(64)+'</div><p class="xs faint" style="margin-top:8px">Paso 2 de 3: buscando movimientos y cuotas</p></div>'+sk(110,'100%',16)+sk(110,'100%',10)+'<style>@keyframes spin{to{transform:rotate(360deg)}}</style></div>';
 if(q.estado==='error')return h+'<div class="screen"><div class="state bad"><span class="ic">'+ic('lock',18)+'</span><div><div style="font-weight:700">Este PDF tiene contraseña</div><div class="small" style="margin-top:4px">No la necesitamos ni la guardamos. Abrilo vos en el celular, guardalo como PDF sin clave y subí esa copia.</div></div></div><ol class="small" style="line-height:1.9;padding-left:20px;margin-top:16px"><li>Abrí el PDF con tu visor y poné la clave.</li><li>Tocá <b>Compartir → Imprimir → Guardar como PDF</b>.</li><li>Volvé acá y subí la copia nueva.</li></ol><button class="btn primary tap" data-go="papeles">Subir otra vez</button><div class="state warn" style="margin-top:16px"><span class="ic">'+ic('alert',18)+'</span><div class="small"><b>¿Una foto que no se lee?</b> Probá con más luz y el papel derecho, sin sombra.</div></div></div>';
 if(q.estado==='vacio')return h+'<div class="screen"><div class="card empty">'+emptyArt('doc')+'<div class="h3">Ningún papel todavía</div><p class="small muted">Subí el PDF del resumen o sacale foto a un ticket. Antes de guardar, revisás todo.</p></div>'+uploadCards()+'</div>';
 h+='<div class="screen">'+uploadCards()+'<div class="section"><div class="section-h"><h2 class="h3">Recientes</h2></div><div class="list">'+
  [['📄','Visa Banco A · noviembre de 2026','8 renglones · cuadró','ok','Cuadró','revision'],['🧾','Ticket de farmacia','26/11/2026 · '+ars(18900),'ok','Guardado','ticket'],['📄','Visa Banco B · noviembre de 2026','No cuadra por '+ars(15300),'warn','Revisar','revision?dif=1'],['🔒','Resumen con clave','No se pudo abrir','bad','Error','papeles?estado=error']].map(function(r){return '<div class="item" data-go="'+r[5]+'"><div class="avatar">'+r[0]+'</div><div class="grow"><div class="t">'+r[1]+'</div><div class="s">'+r[2]+'</div></div><span class="pill '+r[3]+'">'+r[4]+'</span></div>'}).join('')+'</div></div>';
 h+='<div class="section"><div class="state info"><span class="ic">'+ic('lock',18)+'</span><div class="small">Los papeles se leen <b>en tu teléfono</b>. Nunca te pedimos la contraseña del PDF.</div></div></div></div>';
 return h};
function medioPick(label){return '<div class="field" data-field="medio" style="margin-top:16px"><label class="flabel">'+label+' <span class="faint" style="font-weight:500">(obligatorio)</span></label><div class="chips" data-chips="medio" role="radiogroup">'+MEDIOS.map(function(t){return '<button type="button" class="chip" aria-pressed="false">'+t+'</button>'}).join('')+'</div><div class="err" id="medioerr">'+ic('alert',14)+'<span>Elegí el medio de pago: nunca lo completamos solos.</span></div></div>'}
S.revision=function(q){
 var rows=DATA.review.slice(), total=286900,dif=!!q.dif;
 var okN=rows.filter(function(r){return r.st==='ok'}).length, dupN=rows.filter(function(r){return r.st==='dup'}).length, skipN=rows.filter(function(r){return r.st==='skip'}).length;
 var guardar=rows.filter(function(r){return r.st==='ok'}).reduce(function(a,r){return a+Math.max(0,r.m)},0);
 if(dif)guardar=total-15300;
 var h=demo()+top('Revisar resumen',{back:'papeles',small:true,sub:(dif?'Visa Banco B':'Visa Banco A')+' · cierre 21/11/2026'});
 h+='<div class="screen"><div class="state '+(dif?'warn':'ok')+'"><span class="ic">'+ic(dif?'alert':'check',18)+'</span><div class="grow"><div style="font-weight:700">'+(dif?'No cuadra por '+ars(15300):'Cuadra con el resumen')+'</div><div class="small num">Total del papel '+ars(total)+' · Vas a guardar '+ars(guardar)+'</div>'+(dif?'<div class="xs" style="margin-top:4px">Puede faltar un renglón: revisá la página 2.</div>':'')+'</div></div>';
 h+=medioPick('¿Con qué tarjeta se pagó?');
 h+='<div class="row between" style="margin-top:20px"><b>'+rows.length+' renglón'+(rows.length===1?'':'es')+'</b><span class="small muted">'+okN+' nuevo'+(okN===1?'':'s')+' · '+dupN+' repetido'+(dupN===1?'':'s')+' · '+skipN+' se saltea</span></div>';
 rows.forEach(function(r){var on=r.st==='ok',go=r.st!=='skip'?' data-go="f-gasto?rev='+encodeURIComponent(r.id)+'&from=revision"':'';
  h+='<div class="card review '+(r.st==='dup'?'dup':r.st==='skip'?'skip':'')+'" style="margin-top:10px"'+go+'><div class="row" style="align-items:flex-start"><span class="check '+(on?'on':'')+'" role="checkbox" aria-checked="'+on+'" aria-label="Incluir '+r.t+'" tabindex="0" data-toggle>'+(on?ic('check',16):'')+'</span><div class="grow"><div class="row between" style="align-items:flex-start"><b style="line-height:1.3">'+r.t+'</b><b class="num">'+ars(r.m)+'</b></div><div class="small muted" style="margin-top:2px">'+r.d+' · '+(r.e?r.e+' ':'')+r.c+'</div>'+((r.cuota||r.st!=='ok'||r.usd)?'<div class="chips" style="margin-top:8px;gap:6px">'+(r.cuota?'<span class="pill brand">'+r.cuota+'</span>':'')+(r.st==='dup'?'<span class="pill warn">Parece repetido: ya está el 12/11/2026</span>':'')+(r.st==='skip'?'<span class="pill">Pago del resumen: no se carga</span>':'')+(r.usd?'<span class="pill brand">Dólares convertidos según el resumen</span>':'')+'</div>':'')+'</div></div></div>'});
 h+='<div class="formbar"><button class="btn primary tap" id="saveReview">Guardar '+okN+' movimiento'+(okN===1?'':'s')+'</button></div></div>';
 return h};
S.ticket=function(q){
 var h=demo()+top('Revisar ticket',{back:'papeles',small:true,sub:'Leído de la foto · revisá antes de guardar'});
 h+='<div class="screen"><div class="card row" style="gap:14px"><div style="width:84px;height:110px;border-radius:12px;background:repeating-linear-gradient(180deg,var(--surface) 0 10px,var(--surface-2) 10px 12px);border:1px solid var(--line);flex:none;display:grid;place-items:center;font-size:28px">🧾</div><div class="grow"><div class="xs faint" style="font-weight:700">LEÍMOS</div><div class="row between small" style="min-height:28px"><span class="muted">Comercio</span><b>Farmacia</b></div><div class="row between small" style="min-height:28px"><span class="muted">Fecha</span><b class="num">26/11/2026</b></div><div class="row between small" style="min-height:28px"><span class="muted">Total</span><b class="num">'+ars(18900)+'</b></div></div></div>';
 h+='<form novalidate data-form="ticket">'+fieldHTML({id:'monto',label:'Total',type:'money',value:miles(18900)})+fieldHTML({id:'comp',label:'Compartimento',type:'chips',opts:['🩺 Salud','🛒 Supermercado','🧩 Varios'],value:'🩺 Salud',help:'Sugerido: lo podés cambiar.'})+fieldHTML({id:'medio',label:'Medio de pago',type:'chips',opts:MEDIOS,err:'Elegí con qué pagaste: nunca lo completamos solos.'})+'<div class="summary-err" role="alert"></div><div class="formbar"><button class="btn primary tap" type="submit">Guardar ticket</button></div></form></div>';
 FORMS.ticket={back:'papeles',fields:[{id:'monto',label:'Total',type:'money'},{id:'comp',label:'Compartimento',type:'chips'},{id:'medio',label:'Medio de pago',type:'chips'}]};
 return h};

/* ---------- Cuentas, compartimentos, deudas, metas ---------- */
S.cuentas=function(q){
 var h=demo()+top('Cuentas y tarjetas',{right:'<button class="iconbtn tap" data-go="f-cuenta" aria-label="Agregar cuenta">'+ic('plus')+'</button>'});
 if(q.estado==='vacio')return h+'<div class="screen"><div class="card empty">'+emptyArt('card')+'<div class="h3">Sumá tu primera cuenta</div><p class="small muted">Banco, billetera, efectivo o tarjeta. Así el saldo coincide con la realidad.</p><button class="btn primary tap" data-go="f-cuenta">Agregar cuenta o tarjeta</button></div></div>';
 var totArs=DATA.cuentas.filter(function(c){return !c.usd}).reduce(function(a,c){return a+c.s},0);
 h+='<div class="screen"><div class="card"><div class="xs faint" style="font-weight:700">SALDO EN CUENTAS</div><div class="h1 num" style="margin-top:4px">'+ars(totArs)+'</div><div class="small muted num">+ '+usd(2150)+' · actualizado hoy 09:12</div><div class="state ok" style="margin-top:12px;padding:10px 12px"><span class="ic" style="width:28px;height:28px">'+ic('check',16)+'</span><div class="small"><b>Coincide con la realidad.</b> Controlaste tus saldos el 26/11/2026.</div></div></div>';
 h+='<div class="section"><div class="section-h"><h2 class="h3">Tarjetas</h2><span class="small muted">se pagan completas</span></div><div style="display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;margin:0 -20px;padding:0 20px 8px">'+DATA.tarjetas.map(function(t){return '<div style="scroll-snap-align:start;flex:none;width:290px;height:172px;border-radius:22px;padding:18px;color:#fff;background:linear-gradient(135deg,'+t.c1+','+t.c2+');box-shadow:var(--shadow-2);display:flex;flex-direction:column;justify-content:space-between"><div class="row between"><b>'+t.n+'</b><span class="pill glass">•••• '+t.ult+'</span></div><div><div class="xs" style="opacity:.85">A pagar el '+t.vence+'</div><div class="num" style="font-size:26px;font-weight:800">'+ars(t.s)+'</div></div><div class="row between xs" style="opacity:.9"><span>Cierre '+t.cierre+'</span><span>Pago total ✓</span></div></div>'}).join('')+'</div></div>';
 h+='<div class="section"><div class="section-h"><h2 class="h3">Cuentas</h2></div><div class="list">'+DATA.cuentas.map(function(c){return '<div class="item"><div class="avatar">'+c.e+'</div><div class="grow"><div class="t">'+c.n+'</div><div class="s">'+c.tipo+'</div></div><b class="num">'+(c.usd?usd(c.s):ars(c.s))+'</b></div>'}).join('')+'</div><button class="btn secondary tap" style="margin-top:12px" data-go="f-cuenta">'+ic('plus',18)+' Agregar cuenta o tarjeta</button></div></div>';
 return h};
S.compartimentos=function(){
 var tot=DATA.comps.reduce(function(a,c){return a+c.p},0),g=DATA.comps.reduce(function(a,c){return a+c.g},0);
 var h=demo()+top('Compartimentos',{back:'mas',small:true,sub:'Presupuesto de '+mesLargo(HOY),right:'<button class="iconbtn tap" data-go="f-compartimento" aria-label="Nuevo compartimento">'+ic('plus')+'</button>'});
 h+='<div class="screen"><div class="card"><div class="row between"><div class="kpi"><div class="k">Asignado</div><div class="v num">'+ars(tot)+'</div></div><div class="kpi" style="text-align:right"><div class="k">Sin asignar</div><div class="v num ok">'+ars(215000)+'</div></div></div><div style="margin-top:12px">'+bar(g/tot*100)+'</div><div class="xs faint num" style="margin-top:6px">'+ars(g)+' gastado · 1 compartimento pasado</div></div><div class="list" style="margin-top:12px">'+DATA.comps.map(compRow).join('')+'</div><button class="btn secondary tap" style="margin-top:12px" data-go="f-compartimento">'+ic('plus',18)+' Nuevo compartimento</button></div>';
 return h};
S.deudas=function(){var d=DATA.deuda,p=d.pagado/d.total*100;
 var h=demo()+top('Deudas',{back:'mas',small:true,sub:'1 deuda activa',right:'<button class="iconbtn tap" data-go="f-deuda" aria-label="Nueva deuda">'+ic('plus')+'</button>'});
 h+='<div class="screen"><div class="card" style="text-align:center">'+donut([{v:d.pagado,c:'var(--violet)'},{v:d.total-d.pagado,c:'var(--surface-2)'}],180,'Devuelto',usd(d.pagado))+'<div class="h3" style="margin-top:8px">'+d.nombre+'</div><div class="small muted num">'+usd(d.pagado)+' de '+usd(d.total)+' · '+Math.round(p)+'%</div><div class="state info" style="margin-top:14px;text-align:left"><span class="ic">'+ic('spark',18)+'</span><div class="small">A '+usd(d.cuota)+' por mes terminás en <b>mayo de 2027</b> (6 cuotas).</div></div></div>';
 h+='<div class="section"><div class="section-h"><h2 class="h3">Pagos</h2></div><div class="list">'+['04/11/2026','04/10/2026','04/09/2026'].map(function(x){return '<div class="item"><div class="avatar">✅</div><div class="grow"><div class="t">Cuota pagada</div><div class="s">'+x+'</div></div><b class="num">'+usd(250)+'</b></div>'}).join('')+'</div><button class="btn secondary tap" style="margin-top:12px" data-go="f-deuda">'+ic('plus',18)+' Nueva deuda</button></div></div>';return h};
S.metas=function(){
 var h=demo()+top('Metas de ahorro',{back:'mas',small:true,right:'<button class="iconbtn tap" data-go="f-meta" aria-label="Nueva meta">'+ic('plus')+'</button>'});
 h+='<div class="screen"><div class="hero" style="background:radial-gradient(120% 140% at 0% 0%,#14B8A6,#0F8C7E 50%,#0B6B60);box-shadow:0 16px 40px rgba(15,140,126,.3)"><div class="label">Tu 10% de '+mesLargo(HOY)+'</div><div class="big num">'+ars(185000)+'</div><div class="small" style="opacity:.9">Separado el 05/11/2026 ✓</div><div class="grid2" style="margin-top:14px"><div><div class="xs" style="opacity:.85">Fondo de emergencia</div><b class="num">'+ars(92500)+'</b></div><div><div class="xs" style="opacity:.85">Inversión</div><b class="num">'+ars(92500)+'</b></div></div></div><div class="section">';
 h+=goal('🛟','Fondo de emergencia',ars(1110000)+' de '+ars(1800000),61.7,'var(--teal)','Cubre 4 de 6 meses de gastos fijos','f-meta');
 h+=goal('📈','Inversión',ars(740000)+' acumulado',100,'var(--brand)','Aportes de 8 meses seguidos','f-meta');
 h+=goal('✈️','Vacaciones de enero',ars(210000)+' de '+ars(600000),35,'var(--amber)','Para el 05/01/2027 · faltan '+ars(390000),'f-meta');
 return h+'<button class="btn secondary tap" style="margin-top:12px" data-go="f-meta">'+ic('plus',18)+' Nueva meta</button></div></div>'};

/* ---------- Reportes y vencimientos ---------- */
S.reportes=function(q){
 var h=demo()+top('Reportes',{sub:mesLargo(HOY)});
 if(q.estado==='cargando')return h+'<div class="screen">'+sk(48)+sk(230,'100%',14)+sk(200,'100%',14)+'</div>';
 if(q.estado==='vacio')return h+'<div class="screen"><div class="card empty">'+emptyArt('chart')+'<div class="h3">Faltan datos para graficar</div><p class="small muted">Con una semana de movimientos ya vas a ver tus gráficos.</p><button class="btn primary tap" data-go="carga">Cargar movimientos</button></div></div>';
 var items=DATA.comps.map(function(c){return {v:c.g,c:c.c,n:c.n}}),tot=DATA.gastado;
 h+='<div class="screen"><div class="seg" data-chips="per"><button aria-pressed="false">Semana</button><button aria-pressed="true">Mes</button><button aria-pressed="false">6 meses</button><button aria-pressed="false">Año</button></div>';
 h+='<div class="card" style="margin-top:14px"><div class="row between"><div><div class="xs faint" style="font-weight:700">GASTO POR COMPARTIMENTO</div><div class="small muted">'+periodo()+'</div></div><span class="pill ok">−6% vs octubre</span></div><div class="row" style="margin-top:12px;gap:14px"><div style="flex:none">'+donut(items,148)+'</div><div class="grow" style="display:grid;gap:7px">'+items.map(function(i){return '<div class="row between xs"><span style="white-space:nowrap"><i style="display:inline-block;width:9px;height:9px;border-radius:3px;background:'+i.c+';margin-right:6px"></i>'+i.n+'</span><b class="num">'+Math.round(i.v/tot*100)+'%</b></div>'}).join('')+'</div></div></div>';
 h+='<div class="card" style="margin-top:12px"><div class="row between"><div><div class="xs faint" style="font-weight:700">GASTO POR MES</div><div class="small muted">junio a noviembre de 2026</div></div><b class="num small">Promedio jun–oct '+ars(1666000)+'</b></div><div style="margin-top:10px">'+bars(DATA.hist)+'</div></div>';
 h+='<div class="card" style="margin-top:12px"><div class="row between"><div><div class="xs faint" style="font-weight:700">SALDO DEL MES, DÍA POR DÍA</div><div class="small muted">Del 05/11/2026 a hoy</div></div><span class="pill brand num">'+ars(546700)+'</span></div><div style="margin-top:8px">'+spark([1850000,1720000,1610000,1580000,1402000,1310000,1250000,1090000,980000,910000,860000,760000,700000,640000,610000,546700],'#4F46E5')+'</div></div>';
 h+='<div class="card" style="margin-top:12px"><div class="xs faint" style="font-weight:700">RESUMEN DEL LUNES 23/11/2026</div><div class="feat"><span class="ck">↓</span><div class="small">Salidas: <b>8% menos</b> que la semana anterior.</div></div><div class="feat"><span class="ck" style="background:var(--warn-soft);color:var(--warn)">!</span><div class="small">Salidas pasó su presupuesto por <b class="num">'+ars(11200)+'</b>.</div></div><div class="feat"><span class="ck">✓</span><div class="small">Tus saldos coinciden con la realidad.</div></div><button class="btn secondary tap" style="margin-top:8px">⬇️ Exportar a planilla</button></div></div>';
 return h};
S.vencimientos=function(q){
 var h=demo()+top('Vencimientos',{back:'mes',small:true,sub:'Avisos y pagos que vienen'});
 if(q.estado==='vacio')return h+'<div class="screen"><div class="card empty">'+emptyArt('bell')+'<div class="h3">Nada vence pronto</div><p class="small muted">Cuando cargues tarjetas o deudas, sus fechas aparecen acá.</p></div></div>';
 var days=[];for(var i=0;i<35;i++)days.push(new Date(2026,10,30+i));
 var marks={'01/12/2026':'var(--warn)','03/12/2026':'var(--bad)','04/12/2026':'var(--violet)','10/12/2026':'var(--brand)','12/12/2026':'var(--brand)'};
 h+='<div class="screen"><div class="state bad"><span class="ic">'+ic('alert',18)+'</span><div class="grow"><div style="font-weight:700">Visa Banco A vence en 6 días</div><div class="small num">Pago total '+ars(286900)+' · jueves 3 de diciembre</div></div></div>';
 h+='<div class="card" style="margin-top:12px"><div class="row between" style="margin-bottom:10px"><b>diciembre de 2026</b><span class="small muted">5 vencimientos</span></div><div class="calendar">'+['L','M','M','J','V','S','D'].map(function(x){return '<div class="h">'+x+'</div>'}).join('')+days.map(function(d){var k=fecha(d);return '<div class="d'+(marks[k]?' dot':'')+(d.getMonth()!==11?' faint':'')+'" style="'+(marks[k]?'--c:'+marks[k]:'')+'">'+d.getDate()+'</div>'}).join('')+'</div></div>';
 h+='<div class="section"><div class="list">'+DATA.venc.map(function(v){return '<div class="item"><div class="avatar">'+v.e+'</div><div class="grow"><div class="t">'+v.t+'</div><div class="s">'+diaLargo(D(v.d))+' · '+v.d+'</div></div><div style="text-align:right"><b class="num">'+(v.usd?usd(v.m):ars(v.m))+'</b><div><span class="pill '+v.k+'" style="margin-top:4px">'+(v.k==='bad'?'Urgente':v.k==='warn'?'Esta semana':'Próximo')+'</span></div></div></div>'}).join('')+'</div></div></div>';
 return h};

/* ---------- Más, Premium, Formatos ---------- */
S.mas=function(){
 var h=demo()+top('Más');
 h+='<div class="screen"><div class="card row tap" data-go="premium" style="background:linear-gradient(135deg,#1E1B4B,#4F46E5);color:#fff;border:none;box-shadow:0 14px 30px rgba(79,70,229,.3)"><div class="avatar" style="background:rgba(255,255,255,.15)">⭐</div><div class="grow"><b>Mi Mes Premium</b><div class="small" style="opacity:.88">Papeles sin límite, familia y reportes</div></div>'+ic('chev')+'</div><div class="list" style="margin-top:14px">'+[['💳','Cuentas y tarjetas','cuentas'],['🗂️','Compartimentos','compartimentos'],['🎯','Metas de ahorro','metas'],['🤝','Deudas','deudas'],['🔔','Vencimientos','vencimientos'],['🧾','Movimientos','movimientos'],['⚙️','Ajustes','ajustes'],['🔤','Formatos y estados','formatos'],['👋','Ver la bienvenida','onb']].map(function(x){return '<div class="item" data-go="'+x[2]+'"><div class="avatar">'+x[0]+'</div><div class="grow t">'+x[1]+'</div><span class="faint">'+ic('chev',18)+'</span></div>'}).join('')+'</div><p class="xs faint" style="text-align:center;margin-top:16px">Mi Mes · prototipo v0.2 · 27/11/2026</p></div>';
 return h};
S.premium=function(q){
 var plan=q.plan||'anual';
 var h=demo()+top('',{back:'mas'});
 h+='<div class="screen"><div style="text-align:center"><div style="width:72px;height:72px;margin:0 auto;border-radius:22px;background:linear-gradient(135deg,#6366F1,#0F8C7E);display:grid;place-items:center;color:#fff;box-shadow:0 14px 30px rgba(79,70,229,.35)">'+ic('spark',34)+'</div><h1 class="h1" style="margin-top:14px">Mi Mes Premium</h1><p class="muted" style="margin:6px 0 0">Todo tu mes claro, sin cargar a mano.</p></div>';
 h+='<div class="card" style="margin-top:16px">'+[['Papeles sin límite','PDF de resúmenes y fotos de tickets'],['Plan familia','Hasta 5 personas, cada una con lo suyo'],['Reportes completos','6 meses, año y exportar a planilla'],['Metas y compartimentos sin tope','Gratis: 3 metas y 5 compartimentos'],['Avisos de vencimientos','Y de presupuestos pasados']].map(function(f){return '<div class="feat"><span class="ck">✓</span><div><b>'+f[0]+'</b><div class="small muted">'+f[1]+'</div></div></div>'}).join('')+'</div>';
 h+='<div style="display:grid;gap:12px;margin-top:16px">'+[['anual','Anual',ars(49900)+' por año','Equivale a '+ars(4158)+' por mes · 2 meses de regalo'],['mensual','Mensual',ars(4990)+' por mes','Cancelás cuando quieras'],['familia','Familia anual',ars(79900)+' por año','Hasta 5 personas']].map(function(p){return '<button type="button" class="price tap" data-plan="'+p[0]+'" aria-pressed="'+(p[0]===plan)+'" style="text-align:left;font:inherit;color:var(--text)">'+(p[0]==='anual'?'<span class="pill" style="position:absolute;right:12px;top:-11px;background:var(--brand);color:#fff">Recomendado</span>':'')+'<div class="row between"><b>'+p[1]+'</b><b class="num">'+p[2]+'</b></div><div class="small muted">'+p[3]+'</div></button>'}).join('')+'</div>';
 h+='<div class="card soon" aria-disabled="true" style="margin-top:16px"><div class="row"><div class="avatar">📈</div><div class="grow"><b>Plus (Inversiones)</b><div class="small muted">Próximamente</div></div><span class="tag">Pronto</span></div></div>';
 h+='<div class="formbar" style="position:static"><button class="btn primary tap" id="trial">Probar 14 días gratis</button><p class="xs faint" style="text-align:center;margin:10px 0 0">Precios de ejemplo, a definir. Este prototipo no cobra nada. El cobro real sería con Mercado Pago, con aviso 2 días antes de que termine la prueba.</p></div></div>';
 return h};
S.formatos=function(){
 var h=demo()+top('Formatos y estados',{back:'mas',small:true,sub:'Cómo se ve cada dato y cada estado'});
 h+='<div class="screen"><div class="card"><div class="xs faint" style="font-weight:700;margin-bottom:4px">FORMATOS</div>'+[['Pesos',ars(1250000)],['Pesos, gasto',ars(-48250)],['Dólares',usd(1250)],['Fecha',fecha(HOY)],['Mes',mesLargo(HOY)],['Día',diaLargo(HOY)],['Período',periodo()]].map(function(r){return '<div class="row between" style="min-height:42px;border-top:1px solid var(--line)"><span class="small muted">'+r[0]+'</span><b class="num">'+r[1]+'</b></div>'}).join('')+'</div>';
 h+='<div class="section"><div class="xs faint" style="font-weight:700;margin-bottom:8px">ESTADOS</div><div class="state ok"><span class="ic">'+ic('check',18)+'</span><div class="small"><b>Éxito.</b> Guardamos 6 movimientos.</div></div><div class="state bad" style="margin-top:10px"><span class="ic">'+ic('alert',18)+'</span><div class="small"><b>Error.</b> Sin conexión: lo guardamos en el teléfono y lo subimos después.</div></div><div class="state warn" style="margin-top:10px"><span class="ic">'+ic('alert',18)+'</span><div class="small"><b>Atención.</b> Este gasto parece repetido.</div></div><div class="card" style="margin-top:10px"><div class="xs faint" style="font-weight:700;margin-bottom:8px">CARGANDO</div>'+sk(16,'60%')+sk(16,'90%',8)+sk(16,'40%',8)+'</div><div class="card" style="margin-top:10px;text-align:center"><div style="font-size:36px">👛</div><b>Vacío</b><div class="small muted">Cada pantalla vacía trae una acción para empezar.</div></div></div>';
 h+='<div class="section"><div class="xs faint" style="font-weight:700;margin-bottom:8px">CAMPOS</div>'+fieldHTML({id:'x1',label:'Campo normal',ph:'Escribí acá'})+'<div class="field valid"><label>Campo correcto<span class="okmark">✓</span></label><input class="input" value="Verdulería"></div><div class="field invalid"><label>Campo con error</label><div class="money"><span class="cur">$</span><input class="input num" value="0"></div><div class="err">'+ic('alert',14)+'<span>Poné un monto mayor a $0</span></div></div></div>';
 h+='<div class="section"><div class="xs faint" style="font-weight:700;margin-bottom:8px">BOTONES</div><button class="btn primary">Principal</button><button class="btn secondary" style="margin-top:8px">Secundario</button><button class="btn primary" disabled style="margin-top:8px">Deshabilitado</button><button class="btn danger" style="margin-top:8px">Borrar</button></div></div>';
 return h};

/* ---------- Onboarding ---------- */
S.onb=function(q){
 var st=+(q.step||1),dots='<div class="stepper" aria-label="Paso '+st+' de 4">'+[1,2,3,4].map(function(i){return '<i class="'+(i<=st?'on':'')+'"></i>'}).join('')+'</div>',h=demo();
 if(st===1)return h+'<div class="screen" style="min-height:calc(100vh - 30px);display:flex;flex-direction:column;padding-top:32px">'+dots+'<div style="flex:1;display:grid;place-items:center"><div style="text-align:center"><div style="width:176px;height:176px;margin:0 auto 28px;border-radius:56px;background:radial-gradient(circle at 30% 25%,#A5B4FC,#4F46E5 60%,#312E81);display:grid;place-items:center;box-shadow:0 24px 60px rgba(79,70,229,.4)"><img src="icon.svg" alt="" width="132" height="132" style="border-radius:40px"></div><h1 class="h1">Tu mes, de cobro a cobro</h1><p class="muted" style="font-size:var(--t-lg);margin:12px 8px 0">Sabé cada día si te alcanza, separá tu 10% primero y mirá cómo bajan tus deudas.</p></div></div><button class="btn primary tap" data-go="onb?step=2">Empezar</button><button class="btn ghost tap" data-go="mes" style="margin-top:4px">Ya tengo cuenta</button></div>';
 if(st===2){FORMS.onb2={back:'onb?step=3',next:'onb?step=3',fields:[{id:'nombre',label:'Tu nombre',check:function(v){return v.length>=2}},{id:'cobro',label:'Día de cobro',check:dia},{id:'monto',label:'Ingreso por mes',type:'money'},{id:'moneda',label:'Moneda',type:'seg'}]};
  return h+'<div class="screen" style="padding-top:24px">'+dots+'<h1 class="h2">Contanos lo básico</h1><p class="muted small">Con esto armamos tu primer mes. Lo cambiás cuando quieras.</p><form novalidate data-form="onb2">'+fieldHTML({id:'nombre',label:'¿Cómo te llamás?',ph:'Tu nombre',err:'Poné tu nombre'})+fieldHTML({id:'cobro',label:'¿Qué día cobrás?',num:true,max:2,ph:'1 a 31',err:'Un día entre 1 y 31',help:'Tu mes va de ese día hasta el anterior del mes siguiente.'})+fieldHTML({id:'monto',label:'¿Cuánto cobrás por mes?',type:'money',err:'Poné un monto mayor a $0',help:'Aproximado está bien. Lo ve solo tu cuenta.'})+fieldHTML({id:'moneda',label:'Cobrás en',type:'seg',opts:['Pesos','Dólares'],value:'Pesos'})+'<div class="summary-err" role="alert"></div><div class="formbar"><button class="btn primary tap" type="submit">Seguir</button></div></form></div>'}
 if(st===3)return h+'<div class="screen" style="padding-top:24px">'+dots+'<h1 class="h2">Elegí tus compartimentos</h1><p class="muted small">Un sobre por tipo de gasto. Después ponés cuánto va a cada uno.</p><div class="chips" style="margin-top:16px" data-multi>'+DATA.comps.concat([{e:'🐶',n:'Mascotas'},{e:'🎁',n:'Regalos'},{e:'💪',n:'Deporte'}]).map(function(c,i){return '<button type="button" class="chip tap" aria-pressed="'+(i<7)+'">'+c.e+' '+c.n+'</button>'}).join('')+'</div><div class="state ok" style="margin-top:20px"><span class="ic">🎯</span><div class="small"><b>Tu 10% primero.</b> Antes de repartir, separamos '+ars(185000)+': mitad al fondo de emergencia y mitad a inversión.</div></div><div class="state info" style="margin-top:10px"><span class="ic">💳</span><div class="small"><b>Tarjetas completas.</b> Te avisamos antes de cada vencimiento para pagarlas enteras.</div></div><div class="formbar"><button class="btn primary tap" data-go="onb?step=4">Seguir</button></div></div>';
 return h+'<div class="screen" style="padding-top:24px">'+dots+'<h1 class="h2">Tus datos, solo tuyos</h1><div class="card" style="margin-top:16px">'+[['🔒','Cada cuenta ve solo lo suyo','Tus datos están separados y cifrados.'],['📄','Los PDF se leen en tu teléfono','Nunca te pedimos la contraseña del resumen.'],['👆','Bloqueo con huella o rostro','Y podés ocultar los montos al abrir.'],['⬇️','Te los llevás cuando quieras','Exportá a planilla o borrá todo.']].map(function(f){return '<div class="feat"><span class="avatar" style="width:36px;height:36px">'+f[0]+'</span><div><b>'+f[1]+'</b><div class="small muted">'+f[2]+'</div></div></div>'}).join('')+'</div><div class="field'+(q.val?' invalid':'')+'" data-field="acepto"><div class="row between" style="min-height:52px"><div class="grow small">Leí y acepto la <a href="#formatos" style="color:var(--brand)">política de privacidad</a> y los <a href="#formatos" style="color:var(--brand)">términos</a></div><label class="switch"><input type="checkbox" id="acepto" aria-label="Acepto la política y los términos"><span></span></label></div><div class="err">'+ic('alert',14)+'<span>Para seguir, aceptá la política y los términos.</span></div></div><div class="formbar"><button class="btn primary tap" id="fin">Crear mi mes</button></div></div>'};

/* ---------- Router ---------- */
var NAV=[['mes','Mi mes','home'],['papeles','Papeles','doc'],['carga','Cargar','plus'],['reportes','Reportes','chart'],['mas','Más','more']];
var NAVOF={mes:'mes',movimientos:'mes',vencimientos:'mes',papeles:'papeles',revision:'papeles',ticket:'papeles',carga:'carga','f-gasto':'carga',ingreso:'carga',reportes:'reportes'};
function renderNav(cur){var on=NAVOF[cur]||'mas';var n=$('#nav');n.innerHTML=NAV.map(function(x){return x[0]==='carga'?'<button class="navbtn fab" data-go="carga" aria-label="Cargar"><span class="plus">'+ic('plus')+'</span></button>':'<button class="navbtn" data-go="'+x[0]+'" '+(on===x[0]?'aria-current="page"':'')+'>'+ic(x[2])+'<span>'+x[1]+'</span></button>'}).join('');n.style.display=cur==='onb'?'none':''}
function fill(fm){var spec=FORMS[fm.dataset.form];spec.fields.forEach(function(f){var w=fm.querySelector('[data-field="'+f.id+'"]');if(!w)return;
 if(f.type==='chips'||f.type==='seg'){if(!w.querySelector('[aria-pressed="true"]')){var b=w.querySelector('[aria-pressed]');if(b)b.click()}}
 else{var el=w.querySelector('input,select');if(el&&!el.value){if(f.type==='money')el.value=miles(f.cur==='USD'?(f.id==='total'?3000:250):48250);else if(f.type==='date')el.value=f.id==='fecha'&&fm.dataset.form==='f-meta'?'05/01/2027':'04/12/2026';else if(el.tagName==='SELECT')el.selectedIndex=1;else if(f.num)el.value=f.max===4?'4821':'5';else el.value=f.ph?f.ph.replace(/^Ej\.: /,'').split(',')[0].replace(/^./,function(c){return c.toUpperCase()}):'Ana'}}});runValidation(fm,true)}
function countUp(){$$('[data-count]').forEach(function(el){var to=+el.dataset.count,t0=performance.now();function f(t){var p=Math.min(1,(t-t0)/700),e=1-Math.pow(1-p,3);el.textContent=ars(to*e);if(p<1)requestAnimationFrame(f)}requestAnimationFrame(f)})}
function route(){
 var raw=location.hash.slice(1)||(localStorage.getItem('mimes_onb')?'mes':'onb'),name=raw.split('?')[0],q=params();
 if(!S[name])name='mes';
 $('#app').innerHTML=S[name](q);renderNav(name);window.scrollTo(0,0);
 requestAnimationFrame(function(){setTimeout(function(){$$('.screen').forEach(function(s){s.classList.add('loaded')});if(!q.estatico)countUp()},40)});
 var fm=$('form[data-form]');
 if(fm&&q.lleno)fill(fm);
 if(fm&&q.val)runValidation(fm,true);
 if(q.val&&name==='revision')$('[data-field="medio"]').classList.add('invalid');
 if(q.ok==='deleted')setTimeout(function(){toast('Gasto borrado.',{label:'Deshacer',fn:undoDelete})},350);
 else if(q.ok)setTimeout(function(){toast(q.ok==='1'?'Guardado. Ya lo ves en tu mes.':q.ok)},350);
 if(name==='carga'&&q.demo)quick($('#quick').value);
 if(q.estatico)document.documentElement.classList.add('noanim');
 if(q.tema==='oscuro')document.documentElement.dataset.theme='dark';
}
window.MiMes={route:route,ars:ars,usd:usd,fecha:fecha,mesLargo:mesLargo,validFecha:validFecha,parseMonto:parseMonto,screens:Object.keys(S)};

/* ---------- Eventos ---------- */
document.addEventListener('click',function(e){
 if(e.target.closest('#toastAct')){e.preventDefault();if(toast._fn)toast._fn();return}
 if(e.target.closest('#borrarGasto')){e.preventDefault();var b=$('#confirmDel');if(b)b.classList.add('show');buzz();return}
 if(e.target.closest('#cancelarBorrar')||e.target.id==='confirmDel'){e.preventDefault();var b=$('#confirmDel');if(b)b.classList.remove('show');return}
 if(e.target.closest('#confirmarBorrar')){e.preventDefault();var fm=$('form[data-form="f-gasto"]');if(!fm)return;var isRev=!!fm.dataset.rev,id=isRev?fm.dataset.rev:fm.dataset.edit,back=fm.dataset.back||'mes';deleteGasto(id,isRev);buzz();location.hash=back+'?ok=deleted';return}
 var t=e.target.closest('[data-toggle]');if(t){e.preventDefault();var on=!t.classList.contains('on');t.classList.toggle('on',on);t.setAttribute('aria-checked',on);t.innerHTML=on?ic('check',16):'';buzz();return}
 var g=e.target.closest('[data-go]');if(g){e.preventDefault();buzz();location.hash=g.dataset.go;return}
 var c=e.target.closest('[data-chips] > button');
 if(c){var grp=c.closest('[data-chips]');$$('button',grp).forEach(function(b){b.setAttribute('aria-pressed',b===c?'true':'false')});var hid=grp.parentNode.querySelector('input[type=hidden]');if(hid)hid.value=c.textContent.trim();buzz();
  var fm=c.closest('form');if(fm&&fm.classList.contains('tried'))runValidation(fm,true);
  if(grp.dataset.chips==='medio'&&!fm){var w=grp.closest('[data-field]');if(w){w.classList.remove('invalid');w.classList.add('valid')}}
  if(grp.dataset.chips==='tema')document.documentElement.dataset.theme=c.textContent==='Oscuro'?'dark':'light';return}
 var m=e.target.closest('[data-multi] .chip');if(m){m.setAttribute('aria-pressed',m.getAttribute('aria-pressed')==='true'?'false':'true');buzz();return}
 var p=e.target.closest('[data-plan]');if(p){$$('[data-plan]').forEach(function(b){b.setAttribute('aria-pressed',b===p)});buzz();return}
 if(e.target.closest('#saveReview')){var sel=$('[data-chips="medio"] [aria-pressed="true"]'),w=$('[data-field="medio"]');if(!sel){w.classList.add('invalid');w.scrollIntoView({behavior:'smooth',block:'center'});buzz();return}toast('Guardamos 6 movimientos con '+sel.textContent.trim()+'.');return}
 if(e.target.closest('#trial')){toast('Prototipo: acá se abriría el cobro. No se cobra nada.');return}
 if(e.target.closest('#fin')){if(!$('#acepto').checked){$('[data-field="acepto"]').classList.add('invalid');buzz();return}localStorage.setItem('mimes_onb','1');location.hash='mes?ok=¡Listo! Tu mes ya está armado.';return}
});
document.addEventListener('change',function(e){if(e.target.id==='acepto'&&e.target.checked)$('[data-field="acepto"]').classList.remove('invalid');
 if(e.target.matches('[data-upload]')){location.hash=e.target.dataset.upload==='pdf'?'papeles?estado=procesando':'ticket';setTimeout(function(){if(location.hash.indexOf('procesando')>0)location.hash='revision'},2200)}});
document.addEventListener('submit',function(e){e.preventDefault();var fm=e.target,spec=FORMS[fm.dataset.form];
 if(runValidation(fm,true)){buzz();if(fm.dataset.form==='f-gasto'){saveGastoFromForm(fm,spec);location.hash=(spec.back||'mes')+'?ok='+(spec.editId||spec.revId?'Cambios guardados.':'1');return}location.hash=spec.next||((spec.back||'mes')+'?ok=1')}else{buzz();var first=fm.querySelector('.invalid');if(first)first.scrollIntoView({behavior:'smooth',block:'center'})}});
document.addEventListener('input',function(e){var el=e.target;
 if(el.hasAttribute('data-money')){var n=parseMonto(el.value);el.value=isNaN(n)?'':miles(n)}
 if(el.hasAttribute('data-date')){var d=el.value.replace(/\D/g,'').slice(0,8);el.value=d.length>4?d.slice(0,2)+'/'+d.slice(2,4)+'/'+d.slice(4):d.length>2?d.slice(0,2)+'/'+d.slice(2):d}
 if(el.id==='quick')quick(el.value);
 var fm=el.closest('form');if(fm&&fm.classList.contains('tried'))runValidation(fm,true)});
window.addEventListener('hashchange',route);
document.addEventListener('keydown',function(e){if(e.key==='Escape'){var b=$('#confirmDel');if(b&&b.classList.contains('show'))b.classList.remove('show')}});
if('serviceWorker' in navigator&&location.protocol!=='file:'){navigator.serviceWorker.register('sw.js').catch(function(){})}
loadDemo();
route();
})();
