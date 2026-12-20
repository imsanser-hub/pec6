// IA
"use strict";

// MENU
(function () {
  const boton = document.querySelector(".cabecera__menu-boton, .site-header__menu-boton");
  const menu = document.querySelector("#menu-principal");

  if (!boton || !menu) {
    return;
  }

  const texto = boton.querySelector(".cabecera__menu-texto, .site-header__menu-texto");
  const iconoAbrir = boton.querySelector(".cabecera__menu-icono--abrir, .site-header__menu-icono--abrir");
  const iconoCerrar = boton.querySelector(".cabecera__menu-icono--cerrar, .site-header__menu-icono--cerrar");
  const esHome = boton.classList.contains("cabecera__menu-boton");
  const movil = window.matchMedia("(max-width: 768px)");

  function pintar(abierto) {
    boton.setAttribute("aria-expanded", abierto ? "true" : "false");

    if (texto) {
      texto.textContent = abierto ? "Cerrar" : "Menú";
    }

    if (iconoAbrir) {
      iconoAbrir.hidden = abierto;
    }

    if (iconoCerrar) {
      iconoCerrar.hidden = !abierto;
    }
  }

  function cerrar(devolverFoco) {
    menu.hidden = true;
    pintar(false);

    if (devolverFoco) {
      boton.focus();
    }
  }

  function abrir() {
    menu.hidden = false;
    pintar(true);
  }

  if (esHome) {
    cerrar(false);
  } else if (movil.matches) {
    cerrar(false);
  } else {
    menu.hidden = false;
    pintar(false);
  }

  boton.addEventListener("click", function () {
    if (menu.hidden) {
      abrir();
    } else {
      cerrar(false);
    }
  });

  const enlaces = menu.querySelectorAll("a");

  enlaces.forEach(function (enlace) {
    enlace.addEventListener("click", function () {
      cerrar(false);
    });
  });

  document.addEventListener("click", function (evento) {
    if (!menu.hidden && !boton.contains(evento.target) && !menu.contains(evento.target)) {
      cerrar(false);
    }
  });

  document.addEventListener("keydown", function (evento) {
    if (evento.key === "Escape" && !menu.hidden) {
      cerrar(true);
    }
  });

  function alCambiarPantalla(evento) {
    if (evento.matches) {
      cerrar(false);
    } else {
      menu.hidden = false;
      pintar(false);
    }
  }

  if (typeof movil.addEventListener === "function") {
    movil.addEventListener("change", alCambiarPantalla);
  } else if (typeof movil.addListener === "function") {
    movil.addListener(alCambiarPantalla);
  }
})();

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
