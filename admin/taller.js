(function(){
window.tallerScriptEjecutado=true;
clearTimeout(window.tallerInicio);
const formulario = document.getElementById("formLogin");
const entrada = document.getElementById("entrar");
const estado = document.getElementById("estadoLogin");
formulario.addEventListener("submit", e => e.preventDefault());
const avisoInicial = setTimeout(() => { estado.textContent = "La conexión está tardando. Comprueba Internet y actualiza la página si no avanza."; }, 15000);
(async function iniciarTaller(){
try {
const {db,auth} = await import(new URL("js/firebase.js", document.baseURI).href);
const {signInWithEmailAndPassword,onAuthStateChanged,signOut} = await import("https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js");
const {collection,addDoc,updateDoc,deleteDoc,doc,onSnapshot,serverTimestamp,runTransaction} = await import("https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js");
const WORKER="https://cg-fotografias.jasse-liot.workers.dev/";
const ADMIN=new Set(["oygQ4j4pciYeQv9d3XhWyv5FjFz2","dZk65AZx6vbFa51DKsoDqc5fUoH3"]);
const CATEGORIAS=[["Sandalias"], ["Cinturones"], ["Carteras"], ["Bolsos"], ["Billeteras"], ["Monederos"], ["Pecheras"], ["Otras artesanías"], ["Mano de obra"]];
const NOMBRES={Sandalias:"Chalas",Cinturones:"Correas"};
const PORTADAS={
"Sandalias":
"data:image/webp;base64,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" +
"JvK70zwSRmWT4QLI98fCrQgTibqMR/qLgAAAA==",
"Cinturones":
"data:image/webp;base64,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",
"Carteras":
"data:image/webp;base64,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",
"Bolsos":
"data:image/webp;base64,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" +
"kwhQk/Z+UGIFDYyB4GCsn8qU36i0pk8gAAA",
"Billeteras":
"data:image/webp;base64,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",
"Monederos":
"data:image/webp;base64,UklGRngMAABXRUJQVlA4IGwMAAAQSQCdASrwAIIAPvVsq0+qpiOiLFRdAVAeiWMAxJToE3Trp9nqN" +
"/Q9oT8VuXO3v9tziauxbRGzvTzfPEMsnme6deTZL5npdu9iTfnQ+RL/yClxgkKbzqPAmwuP9TCV3Yk+BrXr8C67QHSjebPJZmuyZ" +
"lhIZ1JmGHe/6IbUWuvTaTzRRPo3dhnRIcEk+nnK8U1Q1bo/rlQfUI+vmWg/0hsZaYzsXp9ElY/T5MXf/iMRn60/AeqWKoLWGwkCZ" +
"zyB3RuZgXRyJ74YgKGCr/Jl7DTP5b/OoHSvKateH6xuAKN4Wy1855dySfMrnOXsS2lk7wRYEw1vDbeC19s928FLBuoxvKVGsdbei" +
"/Kf346qIy8n8X0TALgnBOzdOH4epthDCWRTRU0OVRM3tnfTioIuZ1LAsQK5Ietgrnkut1JjOW7hLl9xIKg9CPEDuIc+p1YqLh5Hl" +
"gc8hhFaPJJGUJY/b1aTLGt5eHEnpBDi4c17/lYm4WXIu17xHkaRhxDBn/cNA81DrXAf4rgorqgO+Z2+UPcV7FL86LENOqEcyx7Gr" +
"LKl1aWx3dk2IQuM9kjKOe8gGGrkluz/S6Z6yorfq5kbosXKjqTNZJap/xFuolHpgTfCAIxtFWybiXTKrUv+ZcyAWQoz+OIRN2847" +
  // Creaciones pendientes: se mantienen fuera del catálogo público.
const pendientesRef=collection(db,"pendientes");
let pendientes=[],pendienteActivo=null,escuchaPendientes=null;
const botonPendiente=boton("Guardar como pendiente",guardarPendiente,"secundario");
$("guardar").before(botonPendiente);
botonPendiente.hidden=true;

const panelPendientes=nodo("section",null,"panel");
const tituloPendientes=nodo("h2","Creaciones pendientes (0)");
const listaPendientes=nodo("div",null,"lista");
panelPendientes.append(tituloPendientes,nodo("p","Guarda las fotos y completa la información cuando puedas."),listaPendientes);
$("seccionLista").before(panelPendientes);

const accesoPendientes=boton("Creaciones pendientes (0)",()=>panelPendientes.scrollIntoView({behavior:"smooth"}),"secundario");
$("panelCategorias").append(accesoPendientes);

const abrirOriginal=abrirEditor,cerrarOriginal=cerrarEditor;

abrirEditor=function(cat,p,m){
 if(!autorizado()||ocupado)return;
 pendienteActivo=null;
 abrirOriginal(cat,p,m);
 botonPendiente.hidden=modo!=="nuevo"||!!editando;
 if(!botonPendiente.hidden)$("ayudaFotos").textContent="Puedes guardar solo las fotos y completar los datos después.";
};

cerrarEditor=function(){
 pendienteActivo=null;
 botonPendiente.hidden=true;
 cerrarOriginal();
};

function abrirPendiente(p){
 if(!autorizado()||ocupado)return;
 abrirEditor(p.categoria,p,"nuevo");
 editando=null;
 pendienteActivo=p.id;
 botonPendiente.hidden=false;
 $("tituloEditor").textContent="Completar pendiente · "+nombreCat(p.categoria);
 $("ayudaFotos").textContent="Completa los datos y publica, o guarda nuevamente como pendiente.";
}

async function guardarPendiente(){
 if(!autorizado()||ocupado||modo!=="nuevo"||editando)return;

 if(!actuales.length&&!nuevas.length){
 mensaje("Selecciona al menos una fotografía.");
 return;
 }

 const usuario=auth.currentUser,cat=$("categoria").value,id=pendienteActivo;

 const datos={
 ...datosDetalles(cat),
 nombre:$("nombre").value.trim(),
 precio:dinero($("precio").value),
 oferta:dinero($("oferta").value),
 stock:dinero($("stock").value),
 stockRegistrado:$("stock").value!=="",
 variantes:variantes.map(v=>({...v})),
 actualizado:serverTimestamp()
 };

 bloquear(true);

 try{
 const fotos=[...actuales];

 for(let i=0;i<nuevas.length;i++){
 mensaje("Subiendo foto "+(i+1)+" de "+nuevas.length+"…");
 fotos.push(await subirFoto(nuevas[i],cat,usuario));
 }

 if(auth.currentUser?.uid!==usuario.uid||!autorizado())
 throw new Error("La sesión cambió. Vuelve a ingresar.");

 Object.assign(datos,{foto:fotos[0],fotos});

 if(id)await updateDoc(doc(pendientesRef,id),datos);
 else await addDoc(pendientesRef,{...datos,creado:serverTimestamp()});

 cerrarEditor();
 panelPendientes.scrollIntoView({behavior:"smooth"});
 mensaje("Fotografías guardadas como pendiente. Todavía no están publicadas.");

 }catch(err){
 mensaje("No se pudo guardar el pendiente: "+(err.message||err.code));
 }finally{
 bloquear(false);
 }
}

function renderPendientes(){
 tituloPendientes.textContent=accesoPendientes.textContent="Creaciones pendientes ("+pendientes.length+")";
 listaPendientes.replaceChildren();

 if(!pendientes.length){
 listaPendientes.append(nodo("p","No hay creaciones pendientes."));
 return;
 }

 const orden=[...pendientes].sort((a,b)=>a.categoria.localeCompare(b.categoria,"es")||(b.creado?.seconds||0)-(a.creado?.seconds||0));

 for(const p of orden){
 const tarjeta=nodo("article",null,"producto"),fotos=fotosDe(p);

 if(fotos.length)tarjeta.append(imagen(fotos[0],nombreCat(p.categoria)));

 tarjeta.append(
 nodo("h3",p.nombre||"Sin nombre"),
 nodo("p",nombreCat(p.categoria),"etiqueta"),
 nodo("p",fotos.length+" fotografías · Pendiente de publicar")
 );

 const acciones=nodo("div",null,"acciones");

 acciones.append(
 boton("Completar / editar",()=>abrirPendiente(p)),
 boton("Eliminar pendiente",async()=>{
 if(!autorizado()||ocupado||!confirm("¿Eliminar esta creación pendiente?"))return;

 try{
 await deleteDoc(doc(pendientesRef,p.id));
 if(pendienteActivo===p.id)cerrarEditor();
 mensaje("Pendiente eliminado.");
 }catch(err){
 mensaje("No se pudo eliminar: "+err.message);
 }
 },"eliminar"));

 tarjeta.append(acciones);
 listaPendientes.append(tarjeta);
 }
}

onAuthStateChanged(auth,usuario=>{
 if(escuchaPendientes){
 escuchaPendientes();
 escuchaPendientes=null;
 }

 pendientes=[];
 renderPendientes();

 if(usuario&&ADMIN.has(usuario.uid))
 escuchaPendientes=onSnapshot(pendientesRef,s=>{
 pendientes=s.docs.map(d=>({...d.data(),id:d.id}));
 renderPendientes();
 },err=>mensaje("No se pudieron cargar los pendientes: "+err.code));
});

clearTimeout(avisoInicial);
entrada.disabled = false;

if(!auth.currentUser) estado.textContent = "Ingresa tu correo y contraseña.";

} catch(error) {
clearTimeout(avisoInicial);
entrada.disabled = true;
estado.textContent = "No se pudo cargar el taller: " + (error.code || error.name || "error") + ". " + (error.message || "");
console.error("Error al cargar el taller", error);
}
})();
})();
"Oi5+D5hbZvReihxLhD3OSCgwfmTCtQePzNF3yucVbKwthVvf0qcuqFq/ikvbdXkxa4rtYtjEzJhtFAvhf/BtCB/ppmxX2MHMFpmx" +
"TnbKK4ro+evItLqNRy1BbAK2F9G6Tdy908uWVjPJTlh/8llVWgp7L+iwNm1D1bADJbit4+Gl3t2uvrlbgUImw7EGwXqCMJ+eZVEt" +
"sGnBvv+vKCemH2s0NnsDuR/JXyaGlc300Y2M/cBAGQTXIeZnZtlayJ8u7EE5fgbSBq7HUmxXACWaBK5woE9l8Kepx4nPtK29lfcg" +
"uTyNrMqWCzSU85jJQj+rV4P8KLFOZSOsPK36lbcfb4snCd3OIPnJKiqauwDx8YVb3O/Xk8amGkdee4k4Bgc4fo6RBAnuiEzaWt8u" +
"qn0l9eXc/5zzl9W0NvmPvoct5TwEq+MBBAUeu/cl7Rv5z2rxZvKj50X5k0TgO4DePuc7xdq6kamEx0wUhsOWr4qJI1DRGFMqQVpi" +
"LCu2SzjPHxWgpgS2uHtJZZBTIyV0yifPLwd8geWH+QUJ80NCXanNJs1X73fCCun8Acuca4hHm47m2kh/TlEPwyVWv4+hvTgqq3Cc" +
"9dJu1ccwnl/PXuUxmfqVYfKwwDXe9dU2E0thWxv2k/b7X2tpf90U4Cch3wVab3C3fntsia1Iji4l5YpViufcIQzy4IpPmbo7uUBE" +
"7ovMqFhxC2H/jh/nWusHWMuHEFl89VTRmI0xaq79aK6RF2WgQcdHEtbVvaBgfECHNVv3ZtaUAHdm9DVaO5JNvm2k80MsOIKNG7DM" +
"68NrzAUpu9ANzSzZz10/ELelq3rQJ7zm/4axaQQ0kqiDJBVYza9UTlw4Krk/D1Osv/pVl0ozRze7rY8mCbXtjPT8+avtCpIuxqcQ" +
"dPYfI8gtzpgb2ZnpqXc0PalJZxXwIUAoX5i9nrM/KfXq1GElzR5pYD4RAa+XM2bRQHj2hi3TtnUWaybozVdAUVghfrNjZ0v4BkuN" +
"bWj6KT3L/NKQe+qP6El6a7P10mlNK2FQNsh+jUTbSYDnBegbo0Ntiijr+st6oOLtwXpuzomr6elADm7Q8dyeZ7pUVMnQ6gHeJLPp" +
"Dpm6WZH3JDHGnTJuagiko8r+COCYAsNkQUSpW/I1D+qgrPwddJVKOITnzynRqkOVQFOgF4rcEs4vNK6WOrl83Idx3Bcakg0xNyF8" +
"1AvReJpDAMwuFlwnsmPJhRM1PqQktEnQfzUKF7KK8WLzLng134kXOD898BheoanJGotYjxqp36LVaHiye7EVTSLaUNS23jbmoU5C" +
"ymkKmsKede0lXQ4dxDdk0OqtJ5MmdwGNDbp7uAKNE0rV3tBde6SaTgHqw2TuEI9nRwkVwrJ42VNFOSCJ9RaFbvzBtUWLVAgbjYra" +
"bE7Co1wm07g7YdAPOorfIm/I42Mqt1gtYwLwIEqgTFU1wHYCsqYluRYDHBjMb+XYmwVwwoTvLZ2Lg8lsxL53xWGY4wohFhKIFN3m" +
"JIl0AAAAA=="
};
const nombreCat=c=>NOMBRES[c]||c;
const MANO="Mano de obra",$=id=>document.getElementById(id),coleccion=collection(db,"productos");
const autorizado=()=>!!auth.currentUser&&ADMIN.has(auth.currentUser.uid);
const moneda=n=>Number(n).toLocaleString("es-CL",{style:"currency",currency:"CLP"});
const mensaje=t=>{$("mensaje").textContent=t; if(!$("login").hidden) estado.textContent=t;};
const nodo=(tag,texto,clase)=>{const e=document.createElement(tag);if(texto!=null)e.textContent=texto;if(clase)e.className=clase;return e;};
const boton=(texto,accion,clase)=>{const b=nodo("button",texto,clase);b.type="button";b.onclick=accion;return b;};

const trazos={camera:["M14 4h-4L8 7H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3z","M16 13a4 4 0 1 1-8 0 4 4 0 0 1 8 0"],edit:["M12 20h9","M16 4l4 4L8 20H4v-4z"],home:["M3 10l9-7 9 7v10h-6v-7H9v7H3z"],box:["M3 7l9-4 9 4v10l-9 4-9-4z","M3 7l9 5 9-5M12 12v9"],tag:["M3 3h8l10 10-8 8L3 11z","M7 7h.1"],grid:["M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z"]};
function ponerIcono(b,k){const ns="http://www.w3.org/2000/svg",svg=document.createElementNS(ns,"svg");for(const [a,v] of Object.entries({viewBox:"0 0 24 24",width:"17",height:"17",fill:"none",stroke:"currentColor","stroke-width":"1.8","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"}))svg.setAttribute(a,v);for(const d of trazos[k]){const p=document.createElementNS(ns,"path");p.setAttribute("d",d);svg.append(p);}b.prepend(svg);return b;}

const urlValida=u=>typeof u==="string"&&u.startsWith("https://");
const fotosDe=p=>{const arr=Array.isArray(p.fotos)?p.fotos.filter(urlValida):[];return [...new Set([p.foto,...arr].filter(urlValida))];};
let productos=[],editando=null,actuales=[],nuevas=[],filtro="todos",desuscribir=null,ocupado=false;
let modo="nuevo", variantes=[];
const partes=v=>Array.isArray(v)?v.map(String):typeof v==="string"?v.split(",").map(x=>x.trim()).filter(Boolean):[];
const listaTexto=id=>[...new Set($(id).value.split(",").map(x=>x.trim()).filter(Boolean))];
const dinero=v=>v===""||v==null?null:Number(v);
const esDinero=n=>Number.isSafeInteger(n)&&n>=0;
const ofertaValida=(o,p)=>o===null||(esDinero(o)&&o<p);
const leerVariantes=p=>Array.isArray(p?.variantes)?p.variantes.map((v,i)=>({id:String(v.id||"v"+i),nombre:String(v.nombre||""),precio:dinero(v.precio),oferta:dinero(v.oferta)})):[];
const tieneOferta=p=>(p.oferta!=null&&p.oferta<p.precio)||leerVariantes(p).some(v=>v.oferta!=null&&v.oferta<(v.precio??p.precio));
function visible(id,si){$(id).hidden=!si;}
function abrirEditor(cat=CATEGORIAS[0][0],p=null,m="nuevo"){
 if(!autorizado()||ocupado)return;
 $("formProducto").reset();limpiarNuevas();modo=p?m:"nuevo";editando=p?.id||null;actuales=p?fotosDe(p):[];variantes=leerVariantes(p);
 const sel=$("categoria");if(![...sel.options].some(o=>o.value===cat)){const o=nodo("option",nombreCat(cat));o.value=cat;sel.append(o);}sel.value=cat;
 const tit={nuevo:"Subir fotos",detalles:"Editar características",fotos:"Editar fotos",precio:"Editar precios",oferta:"Editar ofertas",stock:"Editar cantidad"};
 $("tituloEditor").textContent=tit[modo]+" · "+nombreCat(cat);
 $("nombre").value=p?.nombre||"";
 $("descripcion").value=p?.descripcion||"";
 $("precio").value=p?.precio??"";
 $("oferta").value=p?.oferta??"";
 $("stock").value=p?.stockRegistrado===false?"":p?.stock??"";
 for(const k of ["colores","tallas","medidas","modelos"])$(k).value=partes(p?.[k]).join(", ");
 for(const [k,valor,campo] of [["hombre","Hombre","publico"],["mujer","Mujer","publico"],["gruesa","Gruesa","hebillas"],["delgada","Delgada","hebillas"]])$(k).checked=partes(p?.[campo]).includes(valor);
 ajustarCampos();renderFotos();
 $("editor").hidden=false;
 $("editor").scrollIntoView({behavior:"smooth",block:"start"});
 mensaje("");
}

$("elegirFotos").onclick=()=>$("archivos").click();

$("archivos").onchange=()=>{
 const errores=[];
 for(const archivo of $("archivos").files){
 if(!["image/jpeg","image/png","image/webp"].includes(archivo.type)||archivo.size>5*1024*1024){
 errores.push(archivo.name+": formato o tamaño no permitido.");
 continue;
 }
 nuevas.push({archivo,vista:URL.createObjectURL(archivo),subida:null});
 }
 $("archivos").value="";
 renderFotos();
 mensaje(errores.join("\n"));
};

function cerrarEditor(){
 limpiarNuevas();actuales=[];editando=null;variantes=[];
 $("editor").hidden=true;
 renderFotos();
}

$("cancelar").onclick=()=>{if(!ocupado)cerrarEditor();};
$("inicioTaller").onclick=()=>$("panelCategorias").scrollIntoView({behavior:"smooth"});

for(const [id,k] of [["inicioTaller","home"],["verStock","box"],["verOfertas","tag"],["verProductos","grid"]])ponerIcono($(id),k);

async function subirFoto(n,cat,usuario){
 if(n.subida?.cat===cat)return n.subida.url;
 const datos=new FormData();
 datos.append("file",n.archivo);
 datos.append("categoria",cat);
 const token=await usuario.getIdToken();
 const r=await fetch(WORKER,{method:"POST",headers:{Authorization:"Bearer "+token},body:datos});
 let j;
 try{j=await r.json();}catch{throw new Error("El servidor no devolvió una respuesta válida.");}
 if(!r.ok||!j.correcto||!urlValida(j.foto))throw new Error(j.error||"No se pudo subir la foto ("+r.status+").");
 n.subida={cat,url:j.foto};
 return j.foto;
}

function bloquear(si){
 ocupado=si;
 $("formProducto").querySelectorAll("input,textarea,select,button").forEach(e=>e.disabled=si);
 $("salir").disabled=si;
 if(!si)$("categoria").disabled=true;
}
function datosDetalles(cat){
 const mano=cat===MANO;
 return {
 nombre:$("nombre").value.trim()||(mano?"Proceso artesanal":""),
 categoria:cat,
 descripcion:$("descripcion").value.trim(),
 colores:mano?[]:listaTexto("colores"),
 tallas:["Sandalias","Pecheras"].includes(cat)?listaTexto("tallas"):[],
 medidas:["Cinturones","Carteras","Bolsos"].includes(cat)?listaTexto("medidas"):[],
 modelos:["Billeteras","Otras artesanías"].includes(cat)?listaTexto("modelos"):[],
 publico:cat==="Cinturones"?[["hombre","Hombre"],["mujer","Mujer"]].filter(([k])=>$(k).checked).map(([,v])=>v):[],
 hebillas:cat==="Cinturones"?[["gruesa","Gruesa"],["delgada","Delgada"]].filter(([k])=>$(k).checked).map(([,v])=>v):[]
 };
}

$("formProducto").onsubmit=async e=>{
 e.preventDefault();
 if(!autorizado()||ocupado)return;

 const usuario=auth.currentUser,cat=$("categoria").value,mano=cat===MANO,id=editando,m=modo;
 const p=id?productos.find(x=>x.id===id):null;

 if(id&&!p){
 mensaje("Esta publicación ya no está disponible.");
 return;
 }

 const datos={actualizado:serverTimestamp()};
 const precio=mano?0:(["nuevo","precio"].includes(m)?dinero($("precio").value):dinero(p?.precio));
 const oferta=mano?null:(["nuevo","oferta"].includes(m)?dinero($("oferta").value):dinero(p?.oferta));

 if(["nuevo","detalles"].includes(m)){
 Object.assign(datos,datosDetalles(cat));
 if(!datos.nombre){
 mensaje("Escribe el nombre del modelo.");
 return;
 }
 }

 if(!mano&&["nuevo","precio","oferta","detalles"].includes(m)){
 if(!esDinero(precio)||!ofertaValida(oferta,precio)){
 mensaje("Revisa el precio y la oferta. La oferta debe ser menor al precio normal.");
 return;
 }

 const prev=leerVariantes(p);
 let vs=variantes.map(v=>({...v,nombre:v.nombre.trim()}));

 if(m!=="nuevo"){
 if(m==="detalles")vs=vs.map(v=>({...v,precio:prev.find(x=>x.id===v.id)?.precio??null,oferta:prev.find(x=>x.id===v.id)?.oferta??null}));
 else vs=prev.map(v=>({...v,[m]:vs.find(x=>x.id===v.id)?.[m]??(vs.some(x=>x.id===v.id)?null:v[m])}));
 }

 if(vs.some(v=>!v.nombre||(v.precio!==null&&!esDinero(v.precio))||!ofertaValida(v.oferta,v.precio??precio))){
 mensaje("Revisa las variantes: necesitan nombre y una oferta inferior a su precio. Si bajaste el precio, retira primero la oferta incompatible.");
 return;
 }

 datos.variantes=vs;
 if(m==="nuevo"||m==="precio")datos.precio=precio;
 if(m==="nuevo"||m==="oferta")datos.oferta=oferta;
 }

 if(m==="nuevo"||m==="stock"){
 const stock=mano?null:dinero($("stock").value);
 if(stock!==null&&!esDinero(stock)){
 mensaje("Revisa la cantidad registrada.");
 return;
 }
 Object.assign(datos,{stock:stock??0,stockRegistrado:stock!==null,disponible:mano||stock===null||stock>0});
 }

 if(mano&&m==="nuevo")Object.assign(datos,{precio:0,oferta:null,variantes:[]});

 if(["nuevo","fotos"].includes(m)&&!actuales.length&&!nuevas.length){
 mensaje("Selecciona al menos una fotografía.");
 return;
 }

 bloquear(true);

 try{
 if(["nuevo","fotos"].includes(m)){
 const fotos=[...actuales];
 for(let i=0;i<nuevas.length;i++){
 mensaje("Subiendo foto "+(i+1)+" de "+nuevas.length+"…");
 fotos.push(await subirFoto(nuevas[i],cat,usuario));
 }
 Object.assign(datos,{foto:fotos[0],fotos});
 }

 if(auth.currentUser?.uid!==usuario.uid||!autorizado())throw new Error("La sesión cambió. Vuelve a ingresar.");

 mensaje("Guardando publicación…");

 if(pendienteActivo&&m==="nuevo"){
 const origen=doc(pendientesRef,pendienteActivo),destino=doc(coleccion,pendienteActivo);
 await runTransaction(db,async tx=>{
 const snap=await tx.get(origen);
 if(!snap.exists())throw new Error("Este pendiente ya no existe o ya fue publicado.");
 tx.set(destino,{...datos,creado:serverTimestamp()});
 tx.delete(origen);
 });
 }else if(id)await updateDoc(doc(db,"productos",id),datos);
 else await addDoc(coleccion,{...datos,creado:serverTimestamp()});

 cerrarEditor();
 verLista(cat);
 mensaje("Guardado correctamente en "+nombreCat(cat)+".");

 }catch(error){
 mensaje("No se pudo guardar: "+(error.message||error.code||"Error desconocido")+". Puedes volver a intentar.");
 }finally{
 bloquear(false);
 }
};
function verLista(f,desplazar=true){
 filtro=f;
 $("buscar").value="";
 renderizar();
 if(desplazar)$("seccionLista").scrollIntoView({behavior:"smooth"});
}

$("verProductos").onclick=()=>$("resumenTaller").scrollIntoView({behavior:"smooth"});
$("verOfertas").onclick=()=>verLista("ofertas");
$("verStock").onclick=()=>verLista("stock");
$("buscar").oninput=renderizar;

function renderCategorias(){
 const root=$("categorias");
 root.replaceChildren();

 for(const [cat] of CATEGORIAS){
 const d=nodo("article",null,"categoria");
 const lista=productos.filter(p=>p.categoria===cat);
 const orden=[...lista].sort((a,b)=>(b.creado?.seconds||0)-(a.creado?.seconds||0));
 const fotoReal=orden.map(p=>fotosDe(p)[0]).find(Boolean);

 const img=imagen(PORTADAS[cat],nombreCat(cat));
 img.className="foto-categoria";

 if(fotoReal){
 const prueba=new Image();
 prueba.onload=()=>{img.src=fotoReal;};
 prueba.onerror=()=>{img.onerror=null;img.src=PORTADAS[cat];};
 prueba.src=fotoReal;
 }

 d.append(img,nodo("h3",nombreCat(cat)),nodo("small",lista.length+" publicaciones"));

 if(!fotoReal&&cat!=="Sandalias")d.append(nodo("small","Imagen referencial","referencia"));

 const subir=ponerIcono(boton("Subir fotos",()=>{
 if(!autorizado()||ocupado)return;
 abrirEditor(cat);
 $("archivos").click();
 }),"camera");

 const ver=ponerIcono(boton(cat===MANO?"Ver / Editar galería":"Ver / Editar productos",()=>verLista(cat),"secundario"),"edit");

 d.append(subir,ver);
 root.append(d);
 }
}

function renderizar(){
 const normales=productos.filter(p=>p.categoria!==MANO);
 $("total").textContent=normales.length;
 $("totalOfertas").textContent=normales.filter(tieneOferta).length;
 $("totalTrabajo").textContent=productos.filter(p=>p.categoria===MANO).reduce((s,p)=>s+fotosDe(p).length,0);

 renderCategorias();

 let lista=filtro==="todos"?normales:filtro==="ofertas"?normales.filter(tieneOferta):filtro==="stock"?[...normales].sort((a,b)=>(a.stock||0)-(b.stock||0)):productos.filter(p=>p.categoria===filtro);

 if(filtro!=="stock")lista=[...lista].sort((a,b)=>(b.creado?.seconds||0)-(a.creado?.seconds||0)||String(a.nombre).localeCompare(String(b.nombre),"es"));

 const q=$("buscar").value.toLowerCase().trim();
 lista=lista.filter(p=>(p.nombre+" "+p.categoria+" "+(p.descripcion||"")).toLowerCase().includes(q));

 $("tituloLista").textContent=({todos:"Mis creaciones",ofertas:"Mis ofertas",stock:"Mi inventario"})[filtro]||nombreCat(filtro);

 const root=$("lista");
 root.replaceChildren();

 if(!lista.length){
 root.append(nodo("p","Aún no hay publicaciones en esta sección."));
 return;
 }

 for(const p of lista){
 const d=nodo("article",null,"producto"),fotos=fotosDe(p);

 if(fotos.length){
 const portada=imagen(fotos[0],p.nombre||p.categoria);
 d.append(portada);
 if(fotos.length>1)d.append(nodo("p",fotos.length+" fotografías","aviso"));
 }

 d.append(nodo("h3",p.nombre),nodo("p",nombreCat(p.categoria),"etiqueta"),nodo("p",p.descripcion||""));

 if(p.categoria!==MANO){
 d.append(nodo("p",p.oferta!=null&&p.oferta<p.precio?moneda(p.oferta)+" · Antes "+moneda(p.precio):moneda(p.precio),"precio"));

 for(const [k,et] of [["colores","Colores"],["tallas","Tallas"],["medidas","Medidas"],["modelos","Modelos"],["publico","Para"],["hebillas","Hebillas"]]){
 const a=partes(p[k]);
 if(a.length)d.append(nodo("p",et+": "+a.join(", ")));
 }

 for(const v of leerVariantes(p)){
 const pr=v.precio??p.precio;
 d.append(nodo("p",v.nombre+" · "+(v.oferta!=null&&v.oferta<pr?moneda(v.oferta)+" (antes "+moneda(pr)+")":moneda(pr))));
 }

 if(filtro==="stock")d.append(nodo("p",p.stockRegistrado===false?"Sin cantidad registrada":"Cantidad registrada: "+(p.stock||0)));
 }

 const acciones=nodo("div",null,"acciones");

 acciones.append(
 boton("Editar fotos",()=>abrirEditor(p.categoria,p,"fotos")),
 boton("Editar características",()=>abrirEditor(p.categoria,p,"detalles"))
 );

 if(p.categoria!==MANO)acciones.append(
 boton("Editar precios",()=>abrirEditor(p.categoria,p,"precio")),
 boton("Editar ofertas",()=>abrirEditor(p.categoria,p,"oferta")),
 boton("Editar cantidad",()=>abrirEditor(p.categoria,p,"stock"))
 );

 acciones.append(boton("Eliminar",async()=>{
 if(!autorizado()||ocupado||!confirm("¿Quitar esta publicación del catálogo?"))return;

 try{
 await deleteDoc(doc(db,"productos",p.id));
 mensaje("Publicación retirada del catálogo.");
 }catch(err){
 mensaje("No se pudo eliminar: "+err.message);
 }
 },"eliminar"));

 d.append(acciones);
 root.append(d);
 }
}
$("formLogin").onsubmit=async e=>{
 e.preventDefault();
 $("entrar").disabled=true;
 mensaje("Abriendo el taller…");

 try{
 await signInWithEmailAndPassword(
 auth,
 $("correo").value.trim(),
 $("clave").value
 );

 $("clave").value="";

 }catch(error){
 console.error("Error de inicio de sesión",error.code||error.name);
 mensaje("No se pudo iniciar sesión ("+(error.code||error.name||"error")+").");

 }finally{
 $("entrar").disabled=false;
 }
};

onAuthStateChanged(auth,async usuario=>{
 if(desuscribir){
 desuscribir();
 desuscribir=null;
 }

 productos=[];

 if(!usuario){
 $("login").hidden=false;
 $("taller").hidden=true;
 cerrarEditor();
 $("lista").replaceChildren();

 if(!estado.textContent||estado.textContent==="Conectando con Firebase…")
 estado.textContent="Ingresa tu correo y contraseña.";

 return;
 }

 if(!ADMIN.has(usuario.uid)){
 $("login").hidden=false;
 $("taller").hidden=true;

 try{
 await signOut(auth);
 }catch(error){
 console.error("Error al cerrar sesión",error.code||error.name);
 }

 mensaje("Esta cuenta no tiene acceso administrativo.");
 return;
 }

 $("login").hidden=true;
 $("taller").hidden=false;
 $("cuenta").textContent=usuario.email||"";
 mensaje("");
 renderizar();

 desuscribir=onSnapshot(coleccion,s=>{
 productos=s.docs.map(d=>({...d.data(),id:d.id}));
 renderizar();
 },err=>mensaje("No se pudo cargar el catálogo: "+err.code));
});

$("salir").onclick=async()=>{
 if(ocupado)return;

 try{
 await signOut(auth);
 mensaje("Sesión cerrada.");
 }catch{
 mensaje("No se pudo cerrar sesión.");
 }
};
// Creaciones pendientes privadas.
const pendientesRef=collection(db,"pendientes");
let pendientes=[],pendienteActivo=null,escuchaPendientes=null;

const botonPendiente=boton("Guardar como pendiente",guardarPendiente,"secundario");
$("guardar").before(botonPendiente);
botonPendiente.hidden=true;

const panelPendientes=nodo("section",null,"panel");
const tituloPendientes=nodo("h2","Creaciones pendientes (0)");
const listaPendientes=nodo("div",null,"lista");

panelPendientes.append(
 tituloPendientes,
 nodo("p","Guarda las fotos y completa la información cuando puedas."),
 listaPendientes
);

$("seccionLista").before(panelPendientes);

const accesoPendientes=boton("Creaciones pendientes (0)",()=>panelPendientes.scrollIntoView({behavior:"smooth"}),"secundario");

$("panelCategorias").append(accesoPendientes);

const abrirOriginal=abrirEditor,cerrarOriginal=cerrarEditor;

abrirEditor=function(cat,p,m){
 if(!autorizado()||ocupado)return;
 pendienteActivo=null;
 abrirOriginal(cat,p,m);
 botonPendiente.hidden=modo!=="nuevo"||!!editando;

 if(!botonPendiente.hidden)
 $("ayudaFotos").textContent="Puedes guardar solo las fotos y completar los datos después.";
};

cerrarEditor=function(){
 pendienteActivo=null;
 botonPendiente.hidden=true;
 cerrarOriginal();
};

function abrirPendiente(p){
 if(!autorizado()||ocupado)return;

 abrirEditor(p.categoria,p,"nuevo");
 editando=null;
 pendienteActivo=p.id;
 botonPendiente.hidden=false;

 $("tituloEditor").textContent="Completar pendiente · "+nombreCat(p.categoria);
 $("ayudaFotos").textContent="Completa los datos y publica, o guarda nuevamente como pendiente.";
}

async function guardarPendiente(){
 if(!autorizado()||ocupado||modo!=="nuevo"||editando)return;

 if(!actuales.length&&!nuevas.length){
 mensaje("Selecciona al menos una fotografía.");
 return;
 }

 const usuario=auth.currentUser,cat=$("categoria").value,id=pendienteActivo;

 const datos={
 ...datosDetalles(cat),
 nombre:$("nombre").value.trim(),
 precio:dinero($("precio").value),
 oferta:dinero($("oferta").value),
 stock:dinero($("stock").value),
 stockRegistrado:$("stock").value!=="",
 variantes:variantes.map(v=>({...v})),
 actualizado:serverTimestamp()
 };

 bloquear(true);

 try{
 const fotos=[...actuales];

 for(let i=0;i<nuevas.length;i++){
 mensaje("Subiendo foto "+(i+1)+" de "+nuevas.length+"…");
 fotos.push(await subirFoto(nuevas[i],cat,usuario));
 }

 if(auth.currentUser?.uid!==usuario.uid||!autorizado())
 throw new Error("La sesión cambió. Vuelve a ingresar.");

 Object.assign(datos,{foto:fotos[0],fotos});

 if(id)await updateDoc(doc(pendientesRef,id),datos);
 else await addDoc(pendientesRef,{...datos,creado:serverTimestamp()});

 cerrarEditor();
 panelPendientes.scrollIntoView({behavior:"smooth"});

 mensaje("Fotografías guardadas como pendiente. Todavía no están publicadas.");

 }catch(err){
 mensaje("No se pudo guardar el pendiente: "+(err.message||err.code));
 }finally{
 bloquear(false);
 }
}
function renderPendientes(){
 tituloPendientes.textContent=accesoPendientes.textContent="Creaciones pendientes ("+pendientes.length+")";

 listaPendientes.replaceChildren();

 if(!pendientes.length){
 listaPendientes.append(nodo("p","No hay creaciones pendientes."));
 return;
 }

 const orden=[...pendientes].sort((a,b)=>a.categoria.localeCompare(b.categoria,"es")||(b.creado?.seconds||0)-(a.creado?.seconds||0));

 for(const p of orden){
 const tarjeta=nodo("article",null,"producto"),fotos=fotosDe(p);

 if(fotos.length)
 tarjeta.append(imagen(fotos[0],nombreCat(p.categoria)));

 tarjeta.append(
 nodo("h3",p.nombre||"Sin nombre"),
 nodo("p",nombreCat(p.categoria),"etiqueta"),
 nodo("p",fotos.length+" fotografías · Pendiente de publicar")
 );

 const acciones=nodo("div",null,"acciones");

 acciones.append(
 boton("Completar / editar",()=>abrirPendiente(p)),
 boton("Eliminar pendiente",async()=>{

 if(!autorizado()||ocupado||!confirm("¿Eliminar esta creación pendiente?"))return;

 try{
 await deleteDoc(doc(pendientesRef,p.id));

 if(pendienteActivo===p.id)cerrarEditor();

 mensaje("Pendiente eliminado.");

 }catch(err){
 mensaje("No se pudo eliminar: "+err.message);
 }

 },"eliminar")
 );

 tarjeta.append(acciones);
 listaPendientes.append(tarjeta);
 }
}

onAuthStateChanged(auth,usuario=>{

 if(escuchaPendientes){
 escuchaPendientes();
 escuchaPendientes=null;
 }

 pendientes=[];
 renderPendientes();

 if(usuario&&ADMIN.has(usuario.uid))
 escuchaPendientes=onSnapshot(pendientesRef,s=>{
 pendientes=s.docs.map(d=>({...d.data(),id:d.id}));
 renderPendientes();
 },err=>mensaje("No se pudieron cargar los pendientes: "+err.code));

});

clearTimeout(avisoInicial);
entrada.disabled=false;

if(!auth.currentUser)
 estado.textContent="Ingresa tu correo y contraseña.";

}catch(error){

 clearTimeout(avisoInicial);
 entrada.disabled=true;

 estado.textContent="No se pudo cargar el taller: "+(error.code||error.name||"error")+". "+(error.message||"");

 console.error("Error al cargar el taller",error);

}
})();
})();
