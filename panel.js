
(function () {
  "use strict";

  const base = new URL(
    "./", document.currentScript.src
  );

  let cargando = false;

  async function cargarPanel() {

    const panel =
      document.getElementById("panel");

    if (!panel || cargando) return;

    if (
      document.getElementById("categorias")
    ) return;

    cargando = true;

    const seccion =
      document.createElement("section");

    seccion.id = "categorias";

    const titulo =
      document.createElement("h2");

    titulo.textContent = "Mis creaciones";

    const tarjetas =
      document.createElement("div");

    tarjetas.id = "cg-contenedor";

    const estado =
      document.createElement("p");

    estado.textContent =
      "Cargando categorías...";

    seccion.append(
      titulo, estado, tarjetas
    );

    panel.appendChild(seccion);

    try {

      const { auth, db } = await import(
        new URL("js/firebase.js", base).href
      );

      const firestore = await import(
        "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js"
      );

      await Promise.all([
        import(new URL(
          "modulos/tarjetas.js", base
        ).href),

        import(new URL(
          "modulos/fotos.js", base
        ).href),

        import(new URL(
          "modulos/productos.js", base
        ).href)
      ]);

      const servicios = {
        ...firestore,
        auth,
        db
      };

      if (!document.getElementById(
        "cg-panel-css"
      )) {

        const estilo =
          document.createElement("link");

        estilo.id = "cg-panel-css";
        estilo.rel = "stylesheet";

        estilo.href = new URL(
          "panel.css?v=5", base
        ).href;

        document.head.appendChild(estilo);

      }

      if (!auth.currentUser) {
        throw new Error(
          "Debes iniciar sesión."
        );
      }

      window.CGTarjetas.montar(tarjetas, {

        portadas: {},

        subirFotos: categoria => {

          if (!auth.currentUser) return;

          window.CGFotos.abrir(
            categoria, servicios
          );

        },

        editarProductos: categoria => {

          if (!auth.currentUser) return;

          window.CGProductos.abrir(
            categoria, servicios
          );

        }

      });

      estado.remove();

    } catch (error) {

      estado.textContent =
        "Error al cargar el panel: " +
        error.message;

      const reintentar =
        document.createElement("button");

      reintentar.textContent =
        "Volver a intentar";

      reintentar.onclick = () => {
        seccion.remove();
        cargarPanel();
      };

      seccion.appendChild(reintentar);

    } finally {

      cargando = false;

    }

  }

  const observador =
    new MutationObserver(cargarPanel);

  observador.observe(document.body, {
    childList: true,
    subtree: true
  });

  cargarPanel();

})();
