(function () {
  "use strict";

  const clave = "cg.carrito.v1";

  function leer() {
    try {
      const datos = JSON.parse(
        localStorage.getItem(clave) || "[]"
      );

      return Array.isArray(datos) ? datos : [];
    } catch {
      return [];
    }
  }

  function guardar(productos) {
    localStorage.setItem(
      clave,
      JSON.stringify(productos)
    );

    window.dispatchEvent(
      new Event("carritoActualizado")
    );
  }

  function agregar(producto) {
    const productos = leer();

    const claveProducto = JSON.stringify([
      producto.id,
      producto.color || "",
      producto.talla || "",
      producto.medida || "",
      producto.modelo || ""
    ]);

    const existente = productos.find(
      p => p.clave === claveProducto
    );

    if (existente) {
      existente.cantidad += 1;
    } else {
      productos.push({
        ...producto,
        clave: claveProducto,
        cantidad: 1
      });
    }

    guardar(productos);
  }

  function eliminar(id) {
    guardar(
      leer().filter(p => p.clave !== id)
    );
  }

  function cambiarCantidad(id, cantidad) {
    const productos = leer();

    const producto = productos.find(
      p => p.clave === id
    );

    if (!producto) return;

    if (cantidad <= 0) {
      eliminar(id);
      return;
    }

    if (!Number.isSafeInteger(cantidad)) return;

    producto.cantidad = cantidad;

    guardar(productos);
  }

  function cantidad() {
    return leer().reduce(
      (total, p) => total + p.cantidad,
      0
    );
  }

  function total() {
    return leer().reduce(
      (total, p) =>
        total + Number(p.precio) * p.cantidad,
      0
    );
  }

  function vaciar() {
    guardar([]);
  }

  window.CGCarrito = Object.freeze({
    leer,
    agregar,
    eliminar,
    cambiarCantidad,
    cantidad,
    total,
    vaciar
  });

})();
