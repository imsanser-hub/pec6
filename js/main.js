// IA
"use strict";

// IA
// CARRUSEL
(function () {
  const carrusel = document.querySelector(".carrusel");

  if (!carrusel) {
    return;
  }

  const diapositivas = Array.prototype.slice.call(carrusel.querySelectorAll("[data-carrusel-diapositiva]"));
  const botonAnterior = carrusel.querySelector("[data-carrusel-anterior]");
  const botonSiguiente = carrusel.querySelector("[data-carrusel-siguiente]");
  const titulo = carrusel.querySelector("[data-carrusel-titulo]");
  const lugar = carrusel.querySelector("[data-carrusel-lugar]");
  const aviso = carrusel.querySelector("[data-carrusel-aviso]");

  if (!diapositivas.length || !botonAnterior || !botonSiguiente || !titulo || !lugar || !aviso) {
    return;
  }

  let indice = 0;

  function mostrar(posicion) {
    indice = (posicion + diapositivas.length) % diapositivas.length;

    diapositivas.forEach(function (diapositiva, posicionActual) {
      diapositiva.hidden = posicionActual !== indice;
    });

    const actual = diapositivas[indice];
    const nombre = actual.dataset.titulo || "";
    const sitio = actual.dataset.lugar || "";

    titulo.textContent = nombre;
    lugar.textContent = sitio ? " · " + sitio : "";
    aviso.textContent = nombre + ", " + sitio;
  }

  botonAnterior.addEventListener("click", function () {
    mostrar(indice - 1);
  });

  botonSiguiente.addEventListener("click", function () {
    mostrar(indice + 1);
  });

  carrusel.addEventListener("keydown", function (evento) {
    if (evento.key === "ArrowLeft") {
      evento.preventDefault();
      mostrar(indice - 1);
    } else if (evento.key === "ArrowRight") {
      evento.preventDefault();
      mostrar(indice + 1);
    }
  });

  let inicioX = null;

  carrusel.addEventListener("touchstart", function (evento) {
    inicioX = evento.changedTouches[0].screenX;
  }, { passive: true });

  carrusel.addEventListener("touchend", function (evento) {
    if (inicioX === null) {
      return;
    }

    const finalX = evento.changedTouches[0].screenX;
    const distancia = finalX - inicioX;

    if (Math.abs(distancia) > 48) {
      mostrar(indice + (distancia < 0 ? 1 : -1));
    }

    inicioX = null;
  }, { passive: true });
})();

// IA
// FILTROS
(function () {
  const filtros = document.querySelector(".filtros");
  const rejilla = document.querySelector(".proyectos-rejilla");
  const indice = document.querySelector(".indice");

  if (!filtros || !rejilla || !indice) {
    return;
  }

  const botones = filtros.querySelectorAll("[data-filtro]");
  const elementos = document.querySelectorAll("[data-tipo]");

  if (!botones.length || !elementos.length) {
    return;
  }

  botones.forEach(function (boton) {
    boton.addEventListener("click", function () {
      const valor = boton.dataset.filtro;

      botones.forEach(function (otroBoton) {
        otroBoton.setAttribute("aria-pressed", otroBoton === boton ? "true" : "false");
      });

      rejilla.classList.toggle("rejilla--filtrada", valor !== "todos");

      elementos.forEach(function (elemento) {
        elemento.classList.toggle("oculto", valor !== "todos" && elemento.dataset.tipo !== valor);
      });
    });
  });
})();
