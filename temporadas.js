
(function(){

"use strict";

const temas = {

  normal:{
    logo:"logo-normal.jpg",
    titulo:"Tradición artesanal",
    mensaje:"",
    texto:"Creaciones artesanales durante todo el año.",
    color:"#d6ac78"
  },

  verano:{
    logo:"logo-verano.png",
    titulo:"Colección de verano",
    mensaje:"☀️ Disfrutemos el verano",
    texto:"Sandalias, bolsos y accesorios artesanales.",
    color:"#efc47f"
  },

  otono:{
    logo:"logo-otono.png",
    titulo:"Colección de otoño",
    mensaje:"🍂 Bienvenido otoño",
    texto:"Descubre nuestras creaciones en cuero.",
    color:"#d49351"
  },

  invierno:{
    logo:"logo-invierno.png",
    titulo:"Colección de invierno",
    mensaje:"❄️ Bienvenido invierno",
    texto:"Creaciones artesanales para esta temporada.",
    color:"#c5d8e9"
  },

  primavera:{
    logo:"logo-primavera.png",
    titulo:"Colección de primavera",
    mensaje:"🌸 Bienvenida primavera",
    texto:"Nuevos colores y creaciones artesanales.",
    color:"#ebc8a0"
  },

  navidad:{
    logo:"logo-navidad.png",
    titulo:"Especial de Navidad",
    mensaje:"🎄 Feliz Navidad",
    texto:"Regalos artesanales para compartir en familia.",
    color:"#e4be82"
  },

  anoNuevo:{
    logo:"logo-ano-nuevo.png",
    titulo:"Especial de Año Nuevo",
    mensaje:"✨ Feliz Año Nuevo",
    texto:"Gracias por acompañarnos un año más.",
    color:"#ffdc91"
  },

  sanValentin:{
    logo:"logo-san-valentin.png",
    titulo:"Especial de San Valentín",
    mensaje:"💝 Feliz San Valentín",
    texto:"Detalles artesanales para regalar con cariño.",
    color:"#eda8ab"
  },

  madre:{
    logo:"logo-dia-madre.png",
    titulo:"Especial Día de la Madre",
    mensaje:"🌷 Feliz Día de la Madre",
    texto:"Regalos especiales elaborados con dedicación.",
    color:"#e7b2c5"
  },

  padre:{
    logo:"logo-dia-padre.png",
    titulo:"Especial Día del Padre",
    mensaje:"🤎 Feliz Día del Padre",
    texto:"Billeteras, cinturones y regalos artesanales.",
    color:"#c7b095"
  },

  fiestasPatrias:{
    logo:"logo-fiestas-patrias.png",
    titulo:"Especial Fiestas Patrias",
    mensaje:"🇨🇱 Felices Fiestas Patrias",
    texto:"Celebremos nuestras tradiciones chilenas.",
    color:"#f0c7a0"
  },

  halloween:{
    logo:"logo-halloween.png",
    titulo:"Especial Halloween",
    mensaje:"🎃 Feliz Halloween",
    texto:"Descubre nuestras creaciones de temporada.",
    color:"#f4a35c"
  },

  aniversario:{
    logo:"logo-normal.jpg",
    titulo:"Nuestro aniversario",
    mensaje:"🎉 Celebramos nuestra historia",
    texto:"Desde 2018, creando con nuestras manos y creciendo en familia.",
    color:"#ffda87"
  }

};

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
    Number(partes.find(p => p.type === tipo).value);

  return {
    anio:obtener("year"),
    mes:obtener("month"),
    dia:obtener("day")
  };

}

function domingoDelMes(anio,mes,numero){

  const primero = new Date(
    Date.UTC(anio,mes-1,1)
  ).getUTCDay();

  return 1 + ((7-primero)%7)
    + ((numero-1)*7);

}

function elegirTema(){

  const {anio,mes,dia} = fechaChile();

  const fecha = mes*100 + dia;

  const diaMadre = domingoDelMes(anio,5,2);
  const diaPadre = domingoDelMes(anio,6,3);

  /* CELEBRACIONES PRIORITARIAS */

  if(mes===12 && dia===13){
    return "aniversario";
  }

  /* Año Nuevo: 30 diciembre al 2 enero */

  if(fecha>=1230 || fecha<=102){
    return "anoNuevo";
  }

  /* Navidad: 1 al 24 diciembre */

  if(mes===12 && dia<=24){
    return "navidad";
  }

  /* Logo normal: 25 al 29 diciembre */

  if(mes===12 && dia>=25 && dia<=29){
    return "normal";
  }

  /* San Valentín */

  if(mes===2 && dia>=7 && dia<=14){
    return "sanValentin";
  }

  /* Día de la Madre */

  if(mes===5 &&
     dia>=diaMadre-6 &&
     dia<=diaMadre){
    return "madre";
  }

  /* Día del Padre */

  if(mes===6 &&
     dia>=diaPadre-6 &&
     dia<=diaPadre){
    return "padre";
  }

  /* Fiestas Patrias */

  if(mes===9 && dia>=1 && dia<=19){
    return "fiestasPatrias";
  }

  /* Halloween */

  if(mes===10 && dia>=25){
    return "halloween";
  }

  /* ESTACIONES DEL AÑO */

  if(mes===12 || mes===1 || mes===2){
    return "verano";
  }

  if(mes>=3 && mes<=5){
    return "otono";
  }

  if(mes>=6 && mes<=8){
    return "invierno";
  }

  if(mes>=9 && mes<=11){
    return "primavera";
  }

  return "normal";

}

function actualizarTema(){

  const clave = elegirTema();
  const tema = temas[clave];

  const logo = document.getElementById("logo");

  if(logo &&
     logo.getAttribute("src")!==tema.logo){
    logo.src = tema.logo;
  }

  document.documentElement.style.setProperty(
    "--dorado",tema.color
  );

  document.body.dataset.tema = clave;

  const actualizar = (id,valor) => {
    const elemento = document.getElementById(id);
    if(elemento) elemento.textContent = valor;
  };

  actualizar("celebracion",tema.mensaje);

  actualizar("titulo-temporada",tema.titulo);

  actualizar("texto-temporada",tema.texto);

  const aniversario =
    document.getElementById("aniversario");

  if(aniversario){

    aniversario.hidden = clave!=="aniversario";

    if(clave==="aniversario"){

      const anos = fechaChile().anio-2018;

      actualizar(
        "numero-aniversario",
        anos + " años"
      );

    }

  }

}

function iniciar(){

  actualizarTema();

  /* Revisión automática cada minuto */

  setInterval(actualizarTema,60000);

  document.addEventListener(
    "visibilitychange",()=>{
      if(!document.hidden) actualizarTema();
    }
  );

}

if(document.readyState==="loading"){

  document.addEventListener(
    "DOMContentLoaded",iniciar
  );

}else{
  iniciar();
}

})();
