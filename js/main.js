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

// IA
// APARECER
(function () {
  const reduce = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : { matches: false };

  if (reduce.matches || !("IntersectionObserver" in window)) {
    return;
  }

  const objetivos = document.querySelectorAll("img:not(.site-header__logo):not(.cabecera__logo):not(.pie__logo), h1, h2, h3");

  if (!objetivos.length) {
    return;
  }

  document.documentElement.classList.add("js-aparecer");

  const observador = new IntersectionObserver(function (entradas, observadorActual) {
    entradas.forEach(function (entrada) {
      if (entrada.isIntersecting) {
        entrada.target.classList.add("aparecer--visible");
        observadorActual.unobserve(entrada.target);
      }
    });
  }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });

  objetivos.forEach(function (elemento) {
    elemento.classList.add("aparecer");
    observador.observe(elemento);
  });
})();

// IA
// VOLVER ARRIBA
(function () {
  const enlaces = document.querySelectorAll(".site-footer__top");

  if (!enlaces.length) {
    return;
  }

  const reduce = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : { matches: false };

  enlaces.forEach(function (enlace) {
    enlace.addEventListener("click", function (evento) {
      if (reduce.matches) {
        return;
      }

      const href = enlace.getAttribute("href") || "";
      const destino = href.charAt(0) === "#" ? document.getElementById(href.slice(1)) : null;

      if (!destino) {
        return;
      }

      evento.preventDefault();
      destino.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
})();
