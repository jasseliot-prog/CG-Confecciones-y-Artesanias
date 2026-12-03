import { db } from "./js/firebase.js";

import {
  collection,
  getDocs
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

const categoria = document.body.dataset.categoria;

const contenedor = document.getElementById("productos");

let productos = [];

function moneda(valor) {
  return new Intl.NumberFormat("es-CL", {
    style: "currency",
    currency: "CLP"
  }).format(valor);
}

function nodo(tipo, texto) {
  const elemento = document.createElement(tipo);

  if (texto != null) {
    elemento.textContent = texto;
  }

  return elemento;
}

function mensaje(texto) {
  const aviso = nodo("div", texto);
  aviso.className = "estado";
  contenedor.replaceChildren(aviso);
}

function normalizar(texto) {
  return String(texto || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}
function precioProducto(p) {

  const normal = Number(p.precio);
  const oferta = Number(p.oferta);

  if (
    oferta > 0 &&
    oferta < normal
  ) {
    return oferta;
  }

  return normal;
}

function opciones(valor) {

  if (Array.isArray(valor)) {
    return valor.filter(Boolean);
  }

  return String(valor || "")
    .split(",")
    .map(v => v.trim())
    .filter(Boolean);
}

function selector(tarjeta, titulo, valores) {

  const lista = opciones(valores);

  if (!lista.length) return null;

  const etiqueta = nodo("label", titulo);

  const entrada = nodo("select");

  const inicial = nodo("option", "Seleccionar");

  inicial.value = "";

  entrada.append(inicial);

  lista.forEach(valor => {

    const opcion = nodo("option", valor);

    opcion.value = valor;

    entrada.append(opcion);

  });

  etiqueta.append(entrada);

  tarjeta.append(etiqueta);

  return entrada;
}
function mostrarProductos(lista) {

  contenedor.replaceChildren();

  if (!lista.length) {
    mensaje("Próximamente, nuevas creaciones.");
    return;
  }

  lista.forEach(p => {

    const tarjeta = nodo("article");

    tarjeta.className = "producto";

    const foto =
      p.foto || p.fotos?.[0] || p.imagen;

    if (foto) {

      const img = nodo("img");

      img.src = foto;
      img.alt = p.nombre || "Creación artesanal";
      img.loading = "lazy";

      tarjeta.append(img);
    }

    tarjeta.append(
      nodo("h3", p.nombre || "Creación artesanal"),
      nodo("p", p.descripcion || "")
    );
if (
  categoria === "Mano de obra" ||
  categoria === "Clientes felices" ||
  categoria === "Trabajos personalizados" ||
  categoria === "Ferias y exposiciones"
) {

  if (categoria === "Trabajos personalizados") {

    const consultar = nodo(
      "button",
      "Consultar valor por WhatsApp"
    );

    consultar.type = "button";

    consultar.onclick = () => {

  const opcion = prompt(
    "Selecciona un contacto:\n\n" +
    "1. WhatsApp 1\n" +
    "2. WhatsApp 2"
  );

  if (opcion === null) return;

  const numeros = {
    "1": "56990415506",
    "2": "56975744436"
  };

  const numero = numeros[opcion.trim()];

  if (!numero) {
    alert("Selecciona 1 o 2.");
    return;
  }

  const texto =
    "Hola, quisiera consultar el valor de: " +
    p.nombre;

  window.open(
    "https://wa.me/" + numero + "?text=" +
    encodeURIComponent(texto),
    "_blank",
    "noopener,noreferrer"
  );

};

    tarjeta.append(consultar);

  }

  contenedor.append(tarjeta);
  return;

}
    const precio = nodo(
      "p",
      moneda(precioProducto(p))
    );

    precio.className = "precio";

    if (precioProducto(p) < Number(p.precio)) {

      const anterior = nodo("del", moneda(p.precio));

      tarjeta.append(anterior);

      precio.classList.add("oferta");
    }

    tarjeta.append(precio);

    const color = selector(
      tarjeta, "Color", p.colores
    );

    const talla = selector(
      tarjeta, "Talla", p.tallas
    );

    const medida = selector(
      tarjeta, "Medida", p.medidas
    );

    const modelo = selector(
      tarjeta, "Modelo", p.modelos
    )
        const publico = selector(
      tarjeta, "Modelo para", p.publico
    );

    const hebilla = selector(
      tarjeta, "Hebilla", p.hebillas
    );

    const agregar = nodo(
      "button", "Agregar al carrito"
    );

    agregar.type = "button";

    agregar.onclick = () => {

      const variantes = [
        color, talla, medida,
        modelo, publico, hebilla
      ];

      if (variantes.some(
        v => v && !v.value
      )) {

        alert("Selecciona las opciones del producto.");

        return;
      }

      window.CGCarrito.agregar({

        id: JSON.stringify([
          p.id,
          publico?.value || "",
          hebilla?.value || ""
        ]),

        categoria: p.categoria,

        nombre: p.nombre,

        foto: foto || "",

        precio: precioProducto(p),

        color: color?.value || "",

        talla: talla?.value || "",

        medida: medida?.value || "",

        modelo: modelo?.value || "",

        publico: publico?.value || "",

        hebilla: hebilla?.value || ""

      });

      agregar.textContent = "✓ Agregado al carrito";

      setTimeout(() => {

        agregar.textContent = "Agregar al carrito";

      }, 1500);

    };

    if (categoria !== "Mano de obra") {

      tarjeta.append(agregar);

    }

    contenedor.append(tarjeta);

  });

}
function filtrarProductos() {

  const buscador =
    document.getElementById("buscador");

  const texto = normalizar(
    buscador?.value || ""
  );

  const resultado = productos.filter(p => {

    const contenido = normalizar([
      p.nombre,
      p.descripcion,
      p.modelos,
      p.colores
    ].join(" "));

    return contenido.includes(texto);

  });

  mostrarProductos(resultado);

}

async function cargarProductos() {

  mensaje("Cargando creaciones...");

  try {

    const resultado = await getDocs(
      collection(db, "productos")
    );

    productos = resultado.docs
      .map(d => ({
        ...d.data(),
        id: d.id
      }))
      .filter(p =>
        normalizar(p.categoria) ===
        normalizar(categoria)
      );

    filtrarProductos();

  } catch (error) {

    console.error(error);

    mensaje(
      "No se pudieron cargar las creaciones."
    );

  }

}

document.getElementById("buscador")
  ?.addEventListener("input", filtrarProductos);
function abrirCarrito() {

  const ventana =
    document.getElementById("ventanaCarrito");

  if (!ventana) return;

  mostrarCarrito();

  if (!ventana.open) {
    ventana.showModal();
  }

}

function mostrarCarrito() {

  const lista =
    document.getElementById("listaCarrito");

  if (!lista) return;

  lista.replaceChildren();

  const carrito = window.CGCarrito.leer();

  if (!carrito.length) {

    lista.append(
      nodo("p", "Tu carrito está vacío.")
    );

  }

  carrito.forEach(p => {

    const tarjeta = nodo("article");

    tarjeta.className = "producto";

    if (p.foto) {

      const img = nodo("img");

      img.src = p.foto;

      img.alt = p.nombre;

      img.style.maxWidth = "100px";

      tarjeta.append(img);

    }

    tarjeta.append(
      nodo("h3", p.nombre)
    );

    const variantes = [
      p.color,
      p.talla,
      p.medida,
      p.modelo,
      p.publico,
      p.hebilla
    ].filter(Boolean).join(" · ");

    tarjeta.append(
      nodo("p", variantes),
      nodo("p", moneda(p.precio))
    );

    const cantidad = nodo("input");

    cantidad.type = "number";

    cantidad.min = "1";

    cantidad.step = "1";

    cantidad.value = p.cantidad;

    cantidad.onchange = () => {

      window.CGCarrito.cambiarCantidad(
        p.clave,
        Number(cantidad.value)
      );

    };

    const eliminar = nodo(
      "button", "Eliminar"
    );

    eliminar.onclick = () => {

      window.CGCarrito.eliminar(p.clave);

    };

    tarjeta.append(cantidad, eliminar);

    lista.append(tarjeta);

  });

  lista.append(
    nodo(
      "h3",
      "Total: " +
      moneda(window.CGCarrito.total())
    )
  );

}
function actualizarCarrito() {

  const contador =
    document.getElementById("contadorCarrito");

  if (contador) {

    contador.textContent =
      window.CGCarrito.cantidad();

  }

  mostrarCarrito();

}

document.getElementById("abrirCarrito")
  ?.addEventListener("click", abrirCarrito);

document.getElementById("cerrarCarrito")
  ?.addEventListener("click", () => {

    document.getElementById("ventanaCarrito")
      ?.close();

  });

window.addEventListener(
  "carritoActualizado",
  actualizarCarrito
);

window.addEventListener(
  "storage",
  actualizarCarrito
);

function enviarPedido() {

  const carrito = window.CGCarrito.leer();

  if (!carrito.length) {

    alert("Tu carrito está vacío.");

    return;

  }

  const lineas = carrito.map(p => {

    const variantes = [
      p.color,
      p.talla,
      p.medida,
      p.modelo,
      p.publico,
      p.hebilla
    ].filter(Boolean).join(" / ");

    return [
      p.nombre,
      variantes,
      "Cantidad: " + p.cantidad,
      "Subtotal: " +
        moneda(p.precio * p.cantidad)
    ].filter(Boolean).join("\n");

  });

  const mensajePedido = [
    "Hola, C & G.",
    "Quisiera consultar por este pedido:",
    ...lineas,
    "Total: " +
      moneda(window.CGCarrito.total())
  ].join("\n\n");

    const contacto = prompt(
    "¿A qué WhatsApp deseas enviar tu pedido?\n\n" +
    "1. +56 9 9041 5506\n" +
    "2. +56 9 7574 4436\n\n" +
    "Escribe 1 o 2:"
  );

  if (contacto === null) return;

  const numeros = {
    "1": "56990415506",
    "2": "56975744436"
  };

  const numero = numeros[contacto.trim()];

  if (!numero) {
    alert("Selecciona la opción 1 o 2.");
    return;
  }

  window.open(
    "https://wa.me/" + numero +
    "?text=" + encodeURIComponent(mensajePedido),
    "_blank",
    "noopener,noreferrer"
  );

}

document.getElementById("enviarPedido")
  ?.addEventListener("click", enviarPedido);

actualizarCarrito();

cargarProductos();
