(function () {
  "use strict";

  const nombres = {
    Sandalias: "Chalas",
    Cinturones: "Correas"
  };

  function abrir(categoria, servicios) {

    if (document.getElementById("cg-productos")) return;

    const {
      auth, db, collection, doc,
      getDocs, updateDoc, runTransaction,
      serverTimestamp
    } = servicios;

    const usuario = auth.currentUser;

    if (!usuario) {
      alert("Debes iniciar sesión.");
      return;
    }

    const mano = categoria === "Mano de obra" ||
categoria === "Trabajos personalizados" ||
categoria === "Clientes felices" ||
categoria === "Ferias y exposiciones";

    const ventana = document.createElement("dialog");

    ventana.id = "cg-productos";

    ventana.style.cssText = `
      width:90%;
      max-width:480px;
      max-height:85vh;
      overflow:auto;
      background:#fff6e9;
      color:#69462f;
      border:3px solid #986b48;
      border-radius:18px;
      padding:18px;
      font-family:Georgia,serif;
    `;

    document.body.appendChild(ventana);

    let ocupado = false;

    function nodo(tipo, texto) {

      const e = document.createElement(tipo);

      if (texto != null) e.textContent = texto;

      return e;
    }

    function boton(texto, accion) {

      const b = nodo("button", texto);

      b.type = "button";

      b.style.cssText = `
        width:100%;
        padding:12px;
        margin-top:8px;
        background:#986b48;
        color:#fff9ef;
        border:1px solid #69462f;
        border-radius:9px;
        font-family:Georgia,serif;
        font-weight:bold;
        cursor:pointer;
      `;

      b.onclick = () => {
        if (!ocupado) accion();
      };

      return b;
    }

    function imagen(url) {

      const img = document.createElement("img");

      img.src = url;
      img.alt = "Fotografía de la creación";
      img.loading = "lazy";

      img.style.cssText = `
        width:100%;
        max-height:220px;
        object-fit:cover;
        border-radius:10px;
      `;

      return img;
    }

    function listaTexto(valor) {

      if (Array.isArray(valor)) {
        return valor.join(", ");
      }

      return valor || "";
    }

    function separar(valor) {

      return [...new Set(
        valor.split(",")
          .map(v => v.trim())
          .filter(Boolean)
      )];
    }

    function verificarSesion() {

      if (auth.currentUser?.uid !== usuario.uid) {
        throw new Error("La sesión cambió.");
      }
    }

    function titulo(texto) {

      ventana.replaceChildren();

      ventana.append(
        nodo("h2", texto)
      );
    }

    async function cargar() {

      titulo(nombres[categoria] || categoria);

      const estado = nodo("p", "Cargando creaciones...");

      ventana.append(estado);

      try {

        verificarSesion();

        const resultados = await Promise.all([
          getDocs(collection(db, "pendientes")),
          getDocs(collection(db, "productos"))
        ]);

        verificarSesion();

        estado.remove();

        const secciones = [
          "Fotografías pendientes",
          "Creaciones publicadas"
        ];

        resultados.forEach((resultado, i) => {

          ventana.append(nodo("h3", secciones[i]));

          const registros = resultado.docs
            .map(d => ({
              ...d.data(),
              id: d.id
            }))
            .filter(p => p.categoria === categoria);

          if (!registros.length) {

            ventana.append(
              nodo("p", "No hay creaciones.")
            );

          }

          registros.forEach(p => {

            const tarjeta = nodo("article");

            tarjeta.style.cssText = `
              background:#fffaf2;
              border:1px dashed #986b48;
              border-radius:12px;
              padding:12px;
              margin-bottom:12px;
            `;

            const foto = p.foto || p.fotos?.[0];

            if (
              typeof foto === "string" &&
              foto.startsWith("https://")
            ) {
              tarjeta.append(imagen(foto));
            }

            tarjeta.append(
              nodo("h3", p.nombre || "Sin nombre")
            );

            tarjeta.append(
              nodo(
                "p",
                i === 0
                  ? "Pendiente de publicar"
                  : "Publicado"
              )
            );

            tarjeta.append(
              boton(
                i === 0
                  ? "Completar información"
                  : "Editar información",
                () => editar(p, i === 0)
              )
            );

            ventana.append(tarjeta);
          });

        });

      } catch (error) {

        estado.textContent =
          "Error: " + error.message;

        ventana.append(
          boton("Volver a intentar", cargar)
        );
      }

      ventana.append(
        boton("Cerrar", () => ventana.close())
      );
    }

    function editar(p, pendiente) {

      titulo(
        pendiente
          ? "Completar creación"
          : "Editar información"
      );

      const fotos = [...new Set(
        [p.foto, ...(Array.isArray(p.fotos)
          ? p.fotos : [])]
          .filter(url =>
            typeof url === "string" &&
            url.startsWith("https://")
          )
      )];

      fotos.forEach(url => {
        ventana.append(imagen(url));
      });

      const campos = {};

      function campo(id, texto, valor, tipo = "text") {

        const etiqueta = nodo("label", texto);

        etiqueta.style.cssText = `
          display:block;
          margin-top:12px;
          font-weight:bold;
        `;

        const entrada = document.createElement(
          tipo === "textarea" ? "textarea" : "input"
        );

        if (tipo !== "textarea") entrada.type = tipo;

        entrada.value = valor ?? "";

        if (tipo === "number") {
          entrada.min = "0";
          entrada.step = "1";
        }

        entrada.style.cssText = `
          box-sizing:border-box;
          display:block;
          width:100%;
          padding:12px;
          margin-top:5px;
          border:1px solid #986b48;
          border-radius:8px;
          background:#fffdf8;
          color:#69462f;
          font-size:16px;
        `;

        campos[id] = entrada;

        etiqueta.append(entrada);
        ventana.append(etiqueta);
      }

      campo(
        "nombre",
        mano ? "Título del trabajo" : "Nombre",
        p.nombre
      );

      campo(
        "descripcion",
        "Descripción",
        p.descripcion,
        "textarea"
      );

      if (!mano) {

        campo(
          "colores",
          "Colores de cuero (separados por comas)",
          listaTexto(p.colores)
        );

                campo(
          "precio",
          "Precio normal ($ CLP)",
          p.precio ?? "",
          "number"
        );

        if (pendiente) {

          campo(
            "stock",
            "Cantidad (opcional)",
            p.stockRegistrado ? p.stock : "",
            "number"
          );

        }

        if (
          ["Sandalias", "Pecheras"].includes(categoria)
        ) {

          campo(
            "tallas",
            "Tallas disponibles",
            listaTexto(p.tallas)
          );

        }

        if (
          ["Cinturones", "Carteras", "Bolsos"]
            .includes(categoria)
        ) {

          campo(
            "medidas",
            "Medidas disponibles",
            listaTexto(p.medidas)
          );

        }

        if (
          ["Billeteras", "Otras artesanías"]
            .includes(categoria)
        ) {

          campo(
            "modelos",
            "Modelos",
            listaTexto(p.modelos)
          );

        }

        if (categoria === "Cinturones") {

          campo(
            "publico",
            "Hombre, mujer o ambos",
            listaTexto(p.publico)
          );

          campo(
            "hebillas",
            "Hebillas gruesas o delgadas",
            listaTexto(p.hebillas)
          );

        }
      }

      const estado = nodo("p", "");

      ventana.append(estado);

      async function guardar(publicar) {

        if (ocupado) return;

        const datos = {

          categoria,

          nombre: campos.nombre.value.trim(),

          descripcion:
            campos.descripcion.value.trim(),

          actualizado: serverTimestamp()

        };

        if (publicar && !datos.nombre) {

          if (mano) {

            datos.nombre = "Proceso artesanal";

          } else {

            estado.textContent =
              "Escribe el nombre de la creación.";

            return;
          }

        }

        for (const k of [
          "colores", "tallas", "medidas",
          "modelos", "publico", "hebillas"
        ]) {

          if (campos[k]) {
            datos[k] = separar(campos[k].value);
          }

        }

                if (!pendiente && !mano) {

          const precio = Number(campos.precio.value);

          if (
            campos.precio.value === "" ||
            !Number.isSafeInteger(precio) ||
            precio < 0
          ) {
            estado.textContent =
              "Introduce un precio válido.";
            return;
          }

          datos.precio = precio;
        }

        if (pendiente) {

          const precio = mano
            ? 0
            : campos.precio.value === ""
              ? null
              : Number(campos.precio.value);

          if (
            (publicar && precio === null) ||
            (precio !== null &&
              (!Number.isSafeInteger(precio) ||
                precio < 0))
          ) {

            estado.textContent =
              "Introduce un precio válido.";

            return;
          }

          const stock =
            mano || campos.stock.value === ""
              ? null
              : Number(campos.stock.value);

          if (
            stock !== null &&
            (!Number.isSafeInteger(stock) || stock < 0)
          ) {

            estado.textContent =
              "Revisa la cantidad.";

            return;
          }

          Object.assign(datos, {
            precio,
            stock: stock ?? 0,
            stockRegistrado: stock !== null
          });

          if (publicar) {

            if (!fotos.length) {

              estado.textContent =
                "Falta una fotografía.";

              return;
            }

            Object.assign(datos, {
              foto: fotos[0],
              fotos,
              oferta: null,
              disponible:
                mano || stock === null || stock > 0
            });

          }
        }

        ocupado = true;

        ventana.querySelectorAll(
          "button,input,textarea"
        ).forEach(e => e.disabled = true);

        estado.textContent = "Guardando...";

        try {

          verificarSesion();

          if (pendiente && publicar) {

            const origen = doc(
              db, "pendientes", p.id
            );

            const destino = doc(
              db, "productos", p.id
            );

            await runTransaction(db, async tx => {

              const actual = await tx.get(origen);
              const publicado = await tx.get(destino);

              if (!actual.exists()) {
                throw new Error(
                  "El pendiente ya no existe."
                );
              }

              if (publicado.exists()) {
                throw new Error(
                  "La creación ya fue publicada."
                );
              }

              verificarSesion();

              tx.set(destino, {
                ...actual.data(),
                ...datos,
                creado: serverTimestamp()
              });

              tx.delete(origen);
            });

            alert("Creación publicada correctamente.");

          } else {

            await updateDoc(
              doc(
                db,
                pendiente ? "pendientes" : "productos",
                p.id
              ),
              datos
            );

            alert("Información guardada.");

          }

          ocupado = false;

          await cargar();

        } catch (error) {

          estado.textContent =
            "Error: " + error.message;

        } finally {

          ocupado = false;

          ventana.querySelectorAll(
            "button,input,textarea"
          ).forEach(e => e.disabled = false);

        }
      }

      if (pendiente) {

        ventana.append(
          boton(
            "Guardar como pendiente",
            () => guardar(false)
          ),

          boton(
            mano
              ? "Publicar trabajo"
              : "Publicar producto",
            () => guardar(true)
          )
        );

      } else {

        ventana.append(
          boton(
            "Guardar cambios",
            () => guardar(false)
          )
        );

      }

      ventana.append(
        boton("Volver", cargar)
      );

    }

    ventana.addEventListener("cancel", e => {
      if (ocupado) e.preventDefault();
    });

    ventana.addEventListener("close", () => {
      ventana.remove();
    });

    ventana.showModal();

    cargar();

  }

  window.CGProductos = Object.freeze({
    abrir
  });

})();
            
