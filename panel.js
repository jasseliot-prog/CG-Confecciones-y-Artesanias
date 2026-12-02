
(function(){

  "use strict";

  const base = new URL(
    "./", document.currentScript.src
  );

  let cargando = false;

  async function cargarPanel(){

    const panel =
      document.getElementById("panel");

    if(!panel || cargando) return;

    if(panel.querySelector("#categorias")){
      return;
    }

    cargando = true;

    const seccion =
      document.createElement("section");

    seccion.id = "categorias";

    const estado =
      document.createElement("p");

    estado.textContent =
      "Cargando mis creaciones...";

    const contenedor =
      document.createElement("div");

    seccion.append(estado,contenedor);

    panel.appendChild(seccion);

    try{

      const {auth,db} = await import(
        new URL("js/firebase.js",base).href
      );

      const firestore = await import(
        "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js"
      );

      await auth.authStateReady();

      if(!auth.currentUser || !panel.isConnected){
        return;
      }

      await Promise.all([

        import(new URL(
          "modulos/tarjetas.js?v=7",base
        ).href),

        import(new URL(
          "modulos/fotos.js?v=7",base
        ).href),

        import(new URL(
          "modulos/productos.js?v=7",base
        ).href)

      ]);

      if(!auth.currentUser || !panel.isConnected){
        return;
      }

      const servicios = {
        ...firestore,
        auth,
        db
      };

      const portadas = {

        "Sandalias":
          new URL("portada-chalas.jpg",base).href,

        "Cinturones":
          new URL("portada-correas.jpg",base).href,

        "Carteras":
          new URL("portada-carteras.jpg",base).href,

        "Bolsos":
          new URL("portada-bolsos.jpg",base).href,

        "Billeteras":
          new URL("portada-billeteras.jpg",base).href,

        "Monederos":
          new URL("portada-monederos.jpg",base).href,

        "Pecheras":
          new URL("portada-pecheras.jpg",base).href,

        "Otras artesanías":
          new URL("portada-otras-artesanias.jpg",base).href,

        "Mano de obra":
          new URL("portada-mano-de-obra.jpg",base).href

      };

      window.CGTarjetas.montar(
        contenedor,{

          portadas,

          subirFotos: categoria => {

            if(!auth.currentUser) return;

            window.CGFotos.abrir(
              categoria,
              servicios
            );

          },

          editarProductos: categoria => {

            if(!auth.currentUser) return;

            window.CGProductos.abrir(
              categoria,
              servicios
            );

          }

        }
      );

      estado.remove();

    }catch(error){

      estado.textContent =
        "Error al cargar las tarjetas: " +
        error.message;

      const reintentar =
        document.createElement("button");

      reintentar.type = "button";

      reintentar.className =
        "boton-taller";

      reintentar.textContent =
        "Volver a intentar";

      reintentar.onclick = () => {

        seccion.remove();
        cargarPanel();

      };

      seccion.appendChild(reintentar);

    }finally{

      cargando = false;

    }

  }

  const observador =
    new MutationObserver(cargarPanel);

  observador.observe(document.body,{

    childList:true,
    subtree:true

  });

  cargarPanel();

})();
