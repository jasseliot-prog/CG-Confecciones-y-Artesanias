
(function(){

"use strict";

/* =================================
   ESTACIONES Y LOGOS ORIGINALES
================================= */

const estaciones = {

 primavera:{

  logo:"logo-primavera.png",
  titulo:"Florece la artesanía",
  texto:"Una temporada llena de color y creatividad.",

  fondo:"#f7e9e7",
  suave:"#dce9c4",
  panel:"#fffaf8",
  tituloColor:"#8d5d55",
  boton:"#8d5d55",
  menu:"#443138",
  borde:"#e5cfc0",

  adornos:["🌸","🌼","🦋","🌷"],

  categorias:[
   "Sandalias","Carteras","Bolsos"
  ]

 },

 verano:{

  logo:"logo-verano.png",
  titulo:"Un verano artesanal",
  texto:"Disfruta el sol con nuestras creaciones.",

  fondo:"#fff1d9",
  suave:"#d6efec",
  panel:"#fffaf0",
  tituloColor:"#92633e",
  boton:"#a8794e",
  menu:"#694a36",
  borde:"#e6d2b0",

  adornos:["☀️","🐚","🌴","🌊"],

  categorias:[
   "Sandalias","Bolsos","Carteras"
  ]

 },

 otono:{

  logo:"logo-otono.png",
  titulo:"La calidez del otoño",
  texto:"Tradición artesanal en cada detalle.",

  fondo:"#f4e4d4",
  suave:"#ead1aa",
  panel:"#fff8ef",
  tituloColor:"#95613e",
  boton:"#a6754e",
  menu:"#634735",
  borde:"#dfc3a7",

  adornos:["🍂","🍁","🍃"],

  categorias:[
   "Carteras","Billeteras","Cinturones"
  ]

 },

 invierno:{

  logo:"logo-invierno.png",
  titulo:"La calidez de lo artesanal",
  texto:"Creaciones que acompañan cada temporada.",

  fondo:"#edf1f5",
  suave:"#d5e1e9",
  panel:"#fafcff",
  tituloColor:"#626d82",
  boton:"#78859b",
  menu:"#495364",
  borde:"#d2dce5",

  adornos:["❄️","🤍","✨"],

  categorias:[
   "Pecheras","Cinturones","Bolsos"
  ]

 }

};

/* =================================
   CELEBRACIONES INDEPENDIENTES
================================= */

const celebraciones = {

 navidad:{

  logo:"logo-navidad.png",

  mensaje:"Una Navidad llena de tradición artesanal.",

  adornos:["🎄","⭐","🎁","❄️"]

 },

 anoNuevo:{

  logo:"logo-ano-nuevo.png",

  mensaje:"¡Feliz Año Nuevo!",

  adornos:["✨","🎉","⭐"]

 },

 sanValentin:{

  logo:"logo-san-valentin.png",

  mensaje:"Detalles artesanales hechos con cariño.",

  adornos:["💗","🌹","💕"]

 },

 madre:{

  logo:"logo-dia-madre.png",

  mensaje:"Un regalo especial para mamá.",

  adornos:["🌷","💐","💗"]

 },

 padre:{

  logo:"logo-dia-padre.png",

  mensaje:"Creaciones especiales para papá.",

  adornos:["🤎","⭐","✨"]

 },

 fiestasPatrias:{

  logo:"logo-fiestas-patrias.png",

  mensaje:"¡Felices Fiestas Patrias!",

  adornos:["🇨🇱","⭐","🎉"]

 },

 halloween:{

  logo:"logo-halloween.png",

  mensaje:"Una temporada llena de creatividad.",

  adornos:["🎃","🍂","👻"]

 },

 aniversario:{

  logo:"logo-aniversario.png",

  mensaje:"Celebramos nuestra historia familiar.",

  adornos:["🎉","✨","🤎","⭐"]

 }

};

/* =================================
   FECHA OFICIAL DE CHILE
================================= */

function fechaChile(){

 const partes = new Intl.DateTimeFormat(
  "es-CL",{
   timeZone:"America/Santiago",
   year:"numeric",
   month:"numeric",
   day:"numeric"
  }
 ).formatToParts(new Date());

 const obtener = tipo =>
  Number(partes.find(p=>p.type===tipo).value);

 return {

  anio:obtener("year"),
  mes:obtener("month"),
  dia:obtener("day")

 };

}

/* =================================
   ESTACIONES EN CHILE
================================= */

function obtenerEstacion(fecha){

 const {mes,dia} = fecha;

 /* VERANO */

 if(
  (mes===12 && dia>=21) ||
  mes===1 ||
  mes===2
 ){

  return "verano";

 }

 /* OTOÑO */

 if(mes>=3 && mes<=5){

  return "otono";

 }

 /* INVIERNO */

 if(mes>=6 && mes<=8){

  return "invierno";

 }

 /* PRIMAVERA */

 return "primavera";

}

/* =================================
   CÁLCULO DE DOMINGOS
================================= */

function domingoDelMes(anio,mes,numero){

 const primero = new Date(
  Date.UTC(anio,mes-1,1)
 ).getUTCDay();

 return 1 + ((7-primero)%7)
  + ((numero-1)*7);

}

/* =================================
   CALENDARIO DE CELEBRACIONES
================================= */

function obtenerCelebracion(fecha){

 const {anio,mes,dia} = fecha;

 const diaMadre =
  domingoDelMes(anio,5,2);

 const diaPadre =
  domingoDelMes(anio,6,3);

 /* ANIVERSARIO C & G
    13 DE DICIEMBRE */

 if(mes===12 && dia===13){

  return "aniversario";

 }

 /* AÑO NUEVO
    30 DICIEMBRE AL 2 ENERO */

 if(
  (mes===12 && dia>=30) ||
  (mes===1 && dia<=2)
 ){

  return "anoNuevo";

 }

 /* NAVIDAD
    1 AL 24 DE DICIEMBRE */

 if(mes===12 && dia<=24){

  return "navidad";

 }

 /* 25 AL 29 DE DICIEMBRE
    SOLO LOGO DE ESTACIÓN */

 if(
  mes===12 &&
  dia>=25 &&
  dia<=29
 ){

  return null;

 }

 /* SAN VALENTÍN
    7 AL 14 DE FEBRERO */

 if(
  mes===2 &&
  dia>=7 &&
  dia<=14
 ){

  return "sanValentin";

 }

 /* DÍA DE LA MADRE */

 if(
  mes===5 &&
  dia>=diaMadre-6 &&
  dia<=diaMadre
 ){

  return "madre";

 }

 /* DÍA DEL PADRE */

 if(
  mes===6 &&
  dia>=diaPadre-6 &&
  dia<=diaPadre
 ){

  return "padre";

 }

 /* FIESTAS PATRIAS
    1 AL 19 DE SEPTIEMBRE */

 if(
  mes===9 &&
  dia<=19
 ){

  return "fiestasPatrias";

 }

 /* HALLOWEEN
    25 OCTUBRE AL 30 NOVIEMBRE */

 if(
  (mes===10 && dia>=25) ||
  mes===11
 ){

  return "halloween";

 }

 /* SIN CELEBRACIÓN ACTIVA */

 return null;

}

/* =================================
   ADORNOS ANIMADOS
================================= */

let decoracionActual = "";

function crearAdornos(adornos,clave){

 if(decoracionActual===clave){

  return;

 }

 decoracionActual = clave;

 const contenedor =
  document.getElementById("decoracion");

 if(!contenedor) return;

 contenedor.replaceChildren();

 for(let i=0;i<20;i++){

  const adorno =
   document.createElement("span");

  adorno.className = "adorno";

  adorno.textContent =
   adornos[i%adornos.length];

  adorno.style.left =
   Math.random()*100+"%";

  adorno.style.animationDuration =
   (12+Math.random()*12)+"s";

  adorno.style.animationDelay =
   (-Math.random()*24)+"s";

  adorno.style.opacity =
   0.45+Math.random()*0.4;

  contenedor.append(adorno);

 }

}

/* =================================
   CARGA SEGURA DE LOGOS
================================= */

function cargarLogo(elemento,archivo){

 if(!elemento) return;

 if(elemento.dataset.archivo===archivo){

  return;

 }

 elemento.dataset.archivo = archivo;

 elemento.onerror = function(){

  console.warn(
   "No se encontró el logo:",
   archivo
  );

  this.onerror = null;

  this.src = "logo-normal.jpg";

 };

 elemento.src = archivo;

}

/* =================================
   ACTUALIZAR TEMPORADA
================================= */

function actualizarTemporada(){

 const fecha = fechaChile();

 const nombreEstacion =
  obtenerEstacion(fecha);

 const nombreCelebracion =
  obtenerCelebracion(fecha);

 const estacion =
  estaciones[nombreEstacion];

 const celebracion =
  nombreCelebracion
  ? celebraciones[nombreCelebracion]
  : null;

 const raiz =
  document.documentElement;

 /* COLORES CÁLIDOS DE ESTACIÓN */

 raiz.style.setProperty(
  "--fondo",estacion.fondo
 );

 raiz.style.setProperty(
  "--suave",estacion.suave
 );

 raiz.style.setProperty(
  "--panel",estacion.panel
 );

 raiz.style.setProperty(
  "--titulo",estacion.tituloColor
 );

 raiz.style.setProperty(
  "--boton",estacion.boton
 );

 raiz.style.setProperty(
  "--menu",estacion.menu
 );

 raiz.style.setProperty(
  "--borde",estacion.borde
 );

 /* PRIMER LOGO
    ESTACIÓN DEL AÑO */

 const logoEstacion =
  document.getElementById("logo-estacion");

 cargarLogo(
  logoEstacion,
  estacion.logo
 );

 /* SEGUNDO LOGO
    CELEBRACIÓN ACTIVA */

 const logoCelebracion =
  document.getElementById("logo-celebracion");

 const contenedorLogos =
  document.getElementById("contenedor-logos");

 if(celebracion){

  cargarLogo(
   logoCelebracion,
   celebracion.logo
  );

  logoCelebracion.hidden = false;

  contenedorLogos.classList.remove(
   "unico"
  );

 }else{

  logoCelebracion.hidden = true;

  contenedorLogos.classList.add(
   "unico"
  );

 }

 /* TEXTOS DE TEMPORADA */

 document.getElementById(
  "titulo-temporada"
 ).textContent = estacion.titulo;

 document.getElementById(
  "texto-temporada"
 ).textContent = estacion.texto;

 const mensaje =
  document.getElementById(
   "mensaje-celebracion"
  );

 mensaje.hidden = !celebracion;

 mensaje.textContent =
  celebracion
  ? celebracion.mensaje
  : "";

 /* =================================
    ANIVERSARIO AUTOMÁTICO
    FUNDACIÓN: 13 DICIEMBRE 2018
 ================================= */

 const aniversario =
  document.getElementById("aniversario");

 aniversario.hidden =
  nombreCelebracion!=="aniversario";

 const anos =
  fecha.anio-2018;

 document.getElementById(
  "numero-aniversario"
 ).textContent =
  anos+" años";
let numeroLogo = document.getElementById("numero-logo-cg");

if (!numeroLogo) {
  numeroLogo = document.createElement("span");
  numeroLogo.id = "numero-logo-cg";
  contenedorLogos.appendChild(numeroLogo);
}

contenedorLogos.style.position = "relative";

numeroLogo.textContent = anos;

numeroLogo.style.cssText = `
  position:absolute;
  color:#ffe19a;
  font-family:Georgia,serif;
  font-weight:bold;
  text-shadow:1px 2px 3px #542400;
  pointer-events:none;
  z-index:5;
`;

numeroLogo.hidden = nombreCelebracion !== "aniversario";

if (!numeroLogo.hidden) {
  numeroLogo.style.left =
    (logoCelebracion.offsetLeft +
    logoCelebracion.offsetWidth * 0.49) + "px";

  numeroLogo.style.top =
    (logoCelebracion.offsetTop +
    logoCelebracion.offsetHeight * 0.15) + "px";

  numeroLogo.style.fontSize =
    (logoCelebracion.offsetWidth * 0.065) + "px";

  numeroLogo.style.transform = "translate(-50%,-50%)";
}
 let antiguedad = anos;

 if(
  fecha.mes<12 ||
  (fecha.mes===12 && fecha.dia<13)
 ){

  antiguedad--;

 }

 document.getElementById(
  "antiguedad"
 ).textContent =
  antiguedad+" años de tradición artesanal.";

 document.getElementById(
  "anio"
 ).textContent =
  fecha.anio;

 /* =================================
    ADORNOS DE ESTACIÓN Y CELEBRACIÓN
 ================================= */

 const adornos = celebracion
  ? [
     ...estacion.adornos,
     ...celebracion.adornos
    ]
  : estacion.adornos;

 crearAdornos(
  adornos,
  nombreEstacion+"-"+nombreCelebracion
 );

 /* =================================
    PRODUCTOS DESTACADOS
 ================================= */

 document.getElementById(
  "texto-destacados"
 ).textContent =
  estacion.categorias.join(" · ");

 if(
  typeof actualizarDestacados==="function"
 ){

  actualizarDestacados(
   estacion.categorias
  );

 }

}

/* =================================
   FUNCIONAMIENTO AUTOMÁTICO
================================= */

window.actualizarTemporadaCG =
 actualizarTemporada;

function iniciar(){

 actualizarTemporada();

 /* REVISAR CADA MINUTO */

 setInterval(
  actualizarTemporada,
  60000
 );

 /* ACTUALIZAR AL VOLVER A LA PÁGINA */

 document.addEventListener(
  "visibilitychange",()=>{

   if(!document.hidden){

    actualizarTemporada();

   }

  }
 );

}

if(document.readyState==="loading"){

 document.addEventListener(
  "DOMContentLoaded",
  iniciar
 );

}else{

 iniciar();

}

})();
