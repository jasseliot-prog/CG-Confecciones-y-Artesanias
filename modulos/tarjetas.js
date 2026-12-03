(function () {
  "use strict";

  const categorias = [
    ["Sandalias", "Chalas"],
    ["Cinturones", "Correas"],
    ["Carteras", "Carteras"],
    ["Bolsos", "Bolsos"],
    ["Billeteras", "Billeteras"],
    ["Monederos", "Monederos"],
    ["Pecheras", "Pecheras"],
    ["Otras artesanías", "Otras artesanías"],
    ["Mano de obra", "Mano de obra"],
["Trabajos personalizados", "Trabajos personalizados"],
["Clientes felices", "Clientes felices"],
["Ferias y exposiciones", "Ferias y exposiciones"]
  ];

  const estilo = `
    .cg-categorias {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 12px;
      padding: 12px;
      max-width: 1100px;
      margin: auto;
    }

    .cg-tarjeta {
      position: relative;
      background: #fff6e9;
      border: 2px solid #986b48;
      border-radius: 16px;
      padding: 9px;
      box-shadow: 0 4px 10px #60432e30;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .cg-tarjeta::before {
      content: "";
      position: absolute;
      inset: 3px;
      border: 1px dashed #b88c65;
      border-radius: 12px;
      pointer-events: none;
    }

    .cg-portada {
      width: 100%;
      aspect-ratio: 16/11;
      background: #ead8bd;
      border-radius: 9px;
      overflow: hidden;
    }

    .cg-portada img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }

    .cg-titulo {
      margin: 0;
      background: linear-gradient(
        135deg, #986b48, #69462f
      );
      color: #fff9ef;
      padding: 10px 4px;
      border-radius: 7px;
      text-align: center;
      font-family: Georgia, serif;
      font-size: 16px;
    }

    .cg-tarjeta button {
      width: 100%;
      min-height: 42px;
      padding: 10px 4px;
      border: 1px solid #986b48;
      border-radius: 8px;
      font-family: Georgia, serif;
      font-size: 13px;
      font-weight: bold;
      cursor: pointer;
    }

    .cg-subir {
      background: #986b48;
      color: #fff9ef;
    }

    .cg-editar {
      background: #fff9ef;
      color: #69462f;
    }

    .cg-tarjeta button:disabled {
      opacity: 0.6;
      cursor: default;
    }

    @media (min-width: 850px) {
      .cg-categorias {
        grid-template-columns: repeat(3, 1fr);
        gap: 18px;
      }

      .cg-titulo {
        font-size: 20px;
      }
    }
  `;

  function cargarEstilo() {
    if (document.getElementById("cg-estilo-tarjetas")) {
      return;
    }

    const css = document.createElement("style");
    css.id = "cg-estilo-tarjetas";
    css.textContent = estilo;
    document.head.appendChild(css);
  }

  function crearBoton(texto, clase, accion, categoria) {
    const boton = document.createElement("button");

    boton.type = "button";
    boton.className = clase;
    boton.textContent = texto;

    if (typeof accion === "function") {
      boton.addEventListener("click", function () {
        accion(categoria);
      });
    } else {
      boton.disabled = true;
    }

    return boton;
  }

  function montar(contenedor, acciones = {}) {
    const raiz = typeof contenedor === "string"
      ? document.getElementById(contenedor)
      : contenedor;

    if (!raiz) {
      throw new Error("Contenedor no encontrado");
    }

    cargarEstilo();

    const portadas = acciones.portadas || {};

    const rejilla = document.createElement("div");
    rejilla.className = "cg-categorias";

    categorias.forEach(function ([categoria, nombre]) {

      const tarjeta = document.createElement("article");
      tarjeta.className = "cg-tarjeta";

      const portada = document.createElement("div");
      portada.className = "cg-portada";

      if (portadas[categoria]) {
        const imagen = document.createElement("img");

        imagen.src = portadas[categoria];
        imagen.alt = nombre;
        imagen.loading = "lazy";

        portada.appendChild(imagen);
      }

      const titulo = document.createElement("h3");
      titulo.className = "cg-titulo";
      titulo.textContent = nombre;

      const subir = crearBoton(
        "Subir fotos",
        "cg-subir",
        acciones.subirFotos,
        categoria
      );

      const editar = crearBoton(
        categoria === "Mano de obra" ||
categoria === "Trabajos personalizados" ||
categoria === "Clientes felices"
          ? "Ver / Editar trabajos"
          : "Ver / Editar productos",
        "cg-editar",
        acciones.editarProductos,
        categoria
      );

      tarjeta.append(portada, titulo, subir, editar);
      rejilla.appendChild(tarjeta);

    });

    raiz.replaceChildren(rejilla);

    return rejilla;
  }

  window.CGTarjetas = Object.freeze({
    montar
  });

})();
