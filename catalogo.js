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
