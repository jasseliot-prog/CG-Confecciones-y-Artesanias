(function () {
  "use strict";

  const WORKER =
    "https://cg-fotografias.jasse-liot.workers.dev/";

  const CATEGORIAS_WORKER = {
    "Sandalias": "Sandalias",
    "Chalas": "Chalas",
    "Cinturones": "Cinturones",
    "Correas": "Correas",
    "Carteras": "Carteras",
    "Bolsos": "Bolsos",
    "Billeteras": "Billeteras",
    "Monederos": "Monederos",
    "Pecheras": "Pecheras",
    "Otras artesanías": "Otras artesanías",
    "Mano de obra": "Mano de obra",
"Trabajos personalizados": "Trabajos personalizados",
"Clientes felices": "Clientes felices",
"Ferias y exposiciones": "Ferias y exposiciones"
  };

  let ocupado = false;

  function abrir(categoria, servicios) {

    if (document.getElementById("cg-ventana-fotos")) {
      return;
    }

    const {
      auth, db, collection,
      addDoc, serverTimestamp
    } = servicios;

    const ventana = document.createElement("dialog");

    ventana.id = "cg-ventana-fotos";

    ventana.style.cssText = `
      width:90%;
      max-width:420px;
      background:#fff6e9;
      color:#69462f;
      border:3px solid #986b48;
      border-radius:18px;
      padding:20px;
      font-family:Georgia,serif;
      box-shadow:0 8px 35px #0005;
    `;

    ventana.innerHTML = `
      <h2 id="cg-titulo-fotos"></h2>

      <p>Selecciona fotografías desde tu celular.</p>

      <input
        id="cg-archivos"
        type="file"
        accept="image/jpeg,image/png,image/webp"
        multiple
        style="width:100%"
      >

      <div id="cg-vistas" style="
        display:grid;
        grid-template-columns:repeat(2,1fr);
        gap:10px;
        margin:16px 0;
      "></div>

      <p id="cg-estado-fotos"></p>

      <button id="cg-guardar-fotos">
        Guardar fotografías
      </button>

      <button id="cg-cancelar-fotos">
        Cancelar
      </button>

      <p style="font-size:13px">
        Podrás completar los datos después.
        Las fotografías no se publicarán
        automáticamente en el catálogo.
      </p>
    `;

    document.body.appendChild(ventana);

    const $ = id => document.getElementById(id);

    $("cg-titulo-fotos").textContent =
      "Subir fotos · " + ({
        Sandalias: "Chalas",
        Cinturones: "Correas"
      }[categoria] || categoria);

    const entrada = $("cg-archivos");
    const vistas = $("cg-vistas");
    const estado = $("cg-estado-fotos");
    const guardar = $("cg-guardar-fotos");
    const cancelar = $("cg-cancelar-fotos");

    let archivos = [];
    let miniaturas = [];
    let subidas = [];

    guardar.disabled = true;

    [guardar, cancelar].forEach(boton => {
      boton.style.cssText = `
        width:100%;
        padding:13px;
        margin-top:8px;
        border:1px solid #986b48;
        border-radius:9px;
        font-family:Georgia,serif;
        font-weight:bold;
        cursor:pointer;
      `;
    });

    guardar.style.background = "#986b48";
    guardar.style.color = "#fff9ef";

    cancelar.style.background = "#fff9ef";
    cancelar.style.color = "#69462f";

    function limpiarVistas() {

      miniaturas.forEach(url => {
        URL.revokeObjectURL(url);
      });

      miniaturas = [];
      vistas.replaceChildren();
    }

    entrada.onchange = function () {

      limpiarVistas();

      archivos = Array.from(entrada.files).filter(f =>
        ["image/jpeg", "image/png", "image/webp"]
          .includes(f.type) &&
        f.size > 0 &&
        f.size <= 5 * 1024 * 1024
      );

      subidas = [];

      archivos.forEach(archivo => {

        const url = URL.createObjectURL(archivo);

        miniaturas.push(url);

        const imagen = document.createElement("img");

        imagen.src = url;
        imagen.alt = "Fotografía seleccionada";

        imagen.style.cssText = `
          width:100%;
          aspect-ratio:1;
          object-fit:cover;
          border-radius:10px;
          border:1px solid #986b48;
        `;

        vistas.appendChild(imagen);
      });

      guardar.disabled = !archivos.length;

      estado.textContent =
        archivos.length +
        " fotografías válidas seleccionadas.";

      if (archivos.length !== entrada.files.length) {

        estado.textContent +=
          " Algunas fotos están vacías, superan 5 MB o tienen un formato no admitido.";
      }
    };

    guardar.onclick = async function () {

      if (ocupado || !archivos.length) return;

      const usuario = auth.currentUser;

      if (!usuario) {

        estado.textContent = "Debes iniciar sesión.";

        return;
      }

      const categoriaWorker =
        CATEGORIAS_WORKER[categoria];

      if (!categoriaWorker) {

        estado.textContent =
          "Categoría no reconocida: " + categoria;

        return;
      }

      ocupado = true;
      guardar.disabled = true;
      cancelar.disabled = true;
      entrada.disabled = true;

      try {

        for (let i = 0; i < archivos.length; i++) {

          if (subidas[i]) continue;

          estado.textContent =
            "Subiendo fotografía " +
            (i + 1) + " de " + archivos.length;

          const datos = new FormData();

          datos.append("file", archivos[i]);

          datos.append(
            "categoria",
            categoriaWorker
          );

          const token = await usuario.getIdToken();

          const respuesta = await fetch(WORKER, {

            method: "POST",

            headers: {
              Authorization: "Bearer " + token
            },

            body: datos

          });

          const resultado = await respuesta.json();

          if (
            !respuesta.ok ||
            !resultado.success ||
            typeof resultado.url !== "string" ||
            !resultado.url.startsWith("https://")
          ) {

            throw new Error(
              resultado.error || "Error al subir foto."
            );
          }

          subidas[i] = resultado.url;
        }

        if (auth.currentUser?.uid !== usuario.uid) {

          throw new Error("La sesión cambió.");
        }

        estado.textContent =
          "Guardando fotografías como pendientes...";

        try {

          await addDoc(

            collection(db, "pendientes"),

            {
              categoria: categoria,
              nombre: "",
              descripcion: "",
              precio: 0,
              oferta: 0,
              stock: 0,
              stockRegistrado: false,
              foto: subidas[0],
              fotos: [...subidas],
              colores: [],
              tallas: [],
              medidas: [],
              modelos: [],
              publico: [],
              hebillas: [],
              variantes: [],
              creado: serverTimestamp(),
              actualizado: serverTimestamp()
            }

          );

        } catch (error) {

          throw new Error(
            "Las fotos llegaron a Cloudinary, " +
            "pero Firebase no pudo guardar el pendiente: " +
            error.message
          );

        }

        ventana.close();

        alert(
          "Fotografías guardadas correctamente. " +
          "Puedes completar la información después."
        );

      } catch (error) {

        estado.textContent =
          "Error: " + error.message;

      } finally {

        ocupado = false;
        guardar.disabled = !archivos.length;
        cancelar.disabled = false;
        entrada.disabled = false;

      }
    };

    cancelar.onclick = function () {

      if (!ocupado) ventana.close();

    };

    ventana.addEventListener("cancel", e => {

      if (ocupado) e.preventDefault();

    });

    ventana.addEventListener("close", () => {

      limpiarVistas();

      ventana.remove();

    });

    ventana.showModal();
  }

  window.CGFotos = Object.freeze({
    abrir
  });

})();
