// IA
"use strict";

// IA
// MENU
(function () {
  const boton = document.querySelector(".site-header__menu-boton");
  const nav = document.getElementById("menu-principal");

  if (!boton || !nav) {
    return;
  }

  const texto = boton.querySelector(".site-header__menu-texto");
  const iconoAbrir = boton.querySelector(".site-header__menu-icono--abrir");
  const iconoCerrar = boton.querySelector(".site-header__menu-icono--cerrar");
  const media = window.matchMedia ? window.matchMedia("(max-width: 768px)") : { matches: false };

  function actualizar(abierto) {
    boton.setAttribute("aria-expanded", abierto ? "true" : "false");
    nav.hidden = !abierto;

    if (iconoAbrir) {
      iconoAbrir.hidden = abierto;
    }

    if (iconoCerrar) {
      iconoCerrar.hidden = !abierto;
    }

    if (texto) {
      texto.textContent = abierto ? "Cerrar menú" : "Menú";
    }
  }

  function aplicar() {
    if (media.matches) {
      actualizar(false);
    } else {
      boton.setAttribute("aria-expanded", "false");
      nav.hidden = false;

      if (iconoAbrir) {
        iconoAbrir.hidden = false;
      }

      if (iconoCerrar) {
        iconoCerrar.hidden = true;
      }

      if (texto) {
        texto.textContent = "Menú";
      }
    }
  }

  aplicar();

  boton.addEventListener("click", function () {
    actualizar(boton.getAttribute("aria-expanded") !== "true");
  });

  document.addEventListener("keydown", function (evento) {
    if (evento.key === "Escape" && boton.getAttribute("aria-expanded") === "true") {
      actualizar(false);
      boton.focus();
    }
  });

  if (media.addEventListener) {
    media.addEventListener("change", aplicar);
  } else if (media.addListener) {
    media.addListener(aplicar);
  }
})();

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
  const proyectos = rejilla.querySelectorAll("[data-tipo]");
  const estado = document.querySelector("[data-filtros-estado]");

  if (!botones.length || !elementos.length) {
    return;
  }

  function anunciar(valor) {
    if (!estado) {
      return;
    }

    const visibles = Array.prototype.slice.call(proyectos).filter(function (proyecto) {
      return valor === "todos" || proyecto.dataset.tipo === valor;
    }).length;

    estado.textContent = "Mostrando " + visibles + " de " + proyectos.length + " proyectos";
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

      anunciar(valor);
    });
  });

  anunciar("todos");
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
