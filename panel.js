(function () {

const estilo = document.createElement("link");
estilo.rel = "stylesheet";
estilo.href = "./panel.css";
document.head.appendChild(estilo);

const categorias = [
  "Chalas",
  "Correas",
  "Carteras",
  "Bolsos",
  "Billeteras",
  "Monederos",
  "Pecheras",
  "Otras artesanías",
  "Mano de obra"
];

function cargarPanel() {

  const panel = document.getElementById("panel");

  if (!panel) return;

  if (document.getElementById("categorias")) return;

  const seccion = document.createElement("section");
  seccion.id = "categorias";

  const titulo = document.createElement("h2");
  titulo.textContent = "Mis creaciones";

  seccion.appendChild(titulo);

  const lista = document.createElement("div");
  lista.className = "lista-categorias";

  const detalle = document.createElement("section");
  detalle.id = "detalleCategoria";

  categorias.forEach(nombre => {

    const boton = document.createElement("button");

    boton.textContent = nombre;
    boton.className = "categoria";
    boton.type = "button";

    boton.onclick = () => {
      detalle.textContent = "Categoría: " + nombre;
    };

    lista.appendChild(boton);

  });

  seccion.appendChild(lista);
  seccion.appendChild(detalle);
  panel.appendChild(seccion);

}

const observador = new MutationObserver(cargarPanel);

observador.observe(document.body, {
  childList: true,
  subtree: true
});

cargarPanel();

})();
