import './assets/estilos.css';
import { CONTACTO_EMAIL, tecnologias, proyectos, obtenerProyectoLocalizado } from './data.js';
import { traducciones } from './i18n.js';
import { renderProyectosHTML, renderTecnologiasSeccion } from './render.js';

// Estado global
let idiomaActual = 'es';
let filtroActivo = 'todos';
const estadoGaleria = {
  galeriaActual: null,
  indexActual: 0,
  elementoOrigen: null,
};

const t = (clave) => (traducciones[idiomaActual] || traducciones.es)[clave] || clave;

// Elementos del DOM
const modal = document.getElementById('modal-galeria');
const modalImagen = document.getElementById('modal-imagen');
const modalVideo = document.getElementById('modal-video');
const modalVideoSource = document.getElementById('modal-video-source');
const modalEstado = document.getElementById('modal-estado');
const modalTitulo = document.getElementById('modal-titulo');
const modalDescripcion = document.getElementById('modal-descripcion');
const modalHighlights = document.getElementById('modal-highlights');
const modalEnlaces = document.getElementById('modal-enlaces');
const modalThumbnails = document.getElementById('modal-thumbnails');
const btnAnterior = document.querySelector('.modal-anterior');
const btnSiguiente = document.querySelector('.modal-siguiente');
const btnCerrar = document.querySelector('.modal-cerrar');
const modalTecnologias = document.querySelector('.tecnologias-usadas');

const formularioContacto = document.getElementById('formulario-contacto');
const estadoFormulario = document.getElementById('estado-formulario');
const botonEnviar = formularioContacto.querySelector('.boton-enviar');
const btnCopiarCorreo = document.getElementById('btn-copiar-correo');
const turnstileSiteKey = import.meta.env.VITE_TURNSTILE_SITE_KEY || '0x4AAAAAAE06T2jhBNboUcbu';
const urlContacto = import.meta.env.VITE_CONTACT_API_URL || (
  import.meta.env.DEV
    ? 'http://localhost:8080/enviar-correo'
    : 'https://us-central1-portafolio-de-cristian-gamez.cloudfunctions.net/enviarCorreo'
);
let turnstileWidgetId;

function mostrarEstadoFormulario(mensaje, tipo = '') {
  estadoFormulario.textContent = mensaje;
  estadoFormulario.dataset.tipo = tipo;
}

function inicializarTurnstile() {
  if (!turnstileSiteKey) {
    mostrarEstadoFormulario('Falta configurar VITE_TURNSTILE_SITE_KEY.', 'error');
    botonEnviar.disabled = true;
    return;
  }

  const contenedorTurnstile = formularioContacto.querySelector('.cf-turnstile');
  contenedorTurnstile.dataset.sitekey = turnstileSiteKey;

  if (window.turnstile) {
    turnstileWidgetId = window.turnstile.render(contenedorTurnstile, {
      sitekey: turnstileSiteKey,
      action: 'contact',
      callback: () => mostrarEstadoFormulario(''),
      'expired-callback': () => mostrarEstadoFormulario(t('contacto.turnstileExpirado'), 'error'),
      'error-callback': () => mostrarEstadoFormulario(t('contacto.turnstileError'), 'error'),
    });
    return;
  }

  window.addEventListener('load', inicializarTurnstile, { once: true });
}

formularioContacto.addEventListener('submit', (e) => {
  e.preventDefault();
  const tokenTurnstile = window.turnstile?.getResponse(turnstileWidgetId);

  if (!tokenTurnstile) {
    mostrarEstadoFormulario(t('contacto.faltaTurnstile'), 'error');
    return;
  }

  const formData = new FormData(formularioContacto);
  const data = {
    nombre: formData.get('nombre'),
    correo: formData.get('correo'),
    contenido: formData.get('contenido'),
    'cf-turnstile-response': tokenTurnstile,
  };
  enviarCorreo(data);
});

async function enviarCorreo(data) {
  botonEnviar.disabled = true;
  mostrarEstadoFormulario(t('contacto.enviando'));

  try {
    const respuesta = await fetch(urlContacto, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams(data),
    });

    if (!respuesta.ok) {
      const mensaje = (await respuesta.text()).trim();
      throw new Error(mensaje || `Error (${respuesta.status}).`);
    }
    formularioContacto.reset();
    mostrarEstadoFormulario(t('contacto.exito'), 'exito');
  } catch (error) {
    mostrarEstadoFormulario(error.message, 'error');
  } finally {
    botonEnviar.disabled = false;
    window.turnstile?.reset(turnstileWidgetId);
  }
}

inicializarTurnstile();

function inicializarCopiarCorreo() {
  if (!btnCopiarCorreo) return;
  let timer;
  btnCopiarCorreo.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(CONTACTO_EMAIL);
    } catch {
      const tmp = document.createElement('input');
      tmp.value = CONTACTO_EMAIL;
      document.body.appendChild(tmp);
      tmp.select();
      document.execCommand('copy');
      tmp.remove();
    }
    btnCopiarCorreo.textContent = t('contacto.copiado');
    btnCopiarCorreo.classList.add('copiado');
    clearTimeout(timer);
    timer = setTimeout(() => {
      btnCopiarCorreo.textContent = t('contacto.copiar');
      btnCopiarCorreo.classList.remove('copiado');
    }, 2200);
  });
}

function asegurarContenidoInicial() {
  Object.keys(tecnologias).forEach((seccion) => {
    const contenedor = document.querySelector(`[data-seccion="${seccion}"]`);
    if (contenedor && contenedor.children.length === 0) {
      contenedor.innerHTML = renderTecnologiasSeccion(seccion);
    }
  });

  const contenedorProyectos = document.querySelector('.contenedorproyectos');
  if (contenedorProyectos && contenedorProyectos.children.length === 0) {
    contenedorProyectos.innerHTML = renderProyectosHTML(idiomaActual);
  }
}

function actualizarEtiquetasFiltros() {
  const todos = Object.values(proyectos);
  const conteos = {
    todos: todos.length,
    software: todos.filter((p) => p.categoria === 'software').length,
    videojuegos: todos.filter((p) => p.categoria === 'videojuegos').length,
  };
  const etiquetas = {
    todos: t('proyectos.filtroTodos'),
    software: t('proyectos.filtroSoftware'),
    videojuegos: t('proyectos.filtroVideojuegos'),
  };

  document.querySelectorAll('.filtro-btn').forEach((btn) => {
    const key = btn.dataset.filtro;
    if (etiquetas[key] && conteos[key] !== undefined) {
      btn.textContent = `${etiquetas[key]} (${conteos[key]})`;
    }
  });
}

function aplicarFiltroProyectos(filtro = filtroActivo) {
  document.querySelectorAll('.contenedorproyectos .proyecto').forEach((card) => {
    const visible = filtro === 'todos' || card.dataset.categoria === filtro;
    card.hidden = !visible;
  });
}

function aplicarIdioma(nuevoIdioma, rerenderProyectos = true) {
  idiomaActual = nuevoIdioma === 'en' ? 'en' : 'es';
  document.documentElement.lang = idiomaActual;
  document.title = t('meta.title');

  try {
    localStorage.setItem('portafolio-lang', idiomaActual);
  } catch {
    // Ignorar en entornos sin storage
  }

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (traducciones[idiomaActual][key]) {
      el.textContent = traducciones[idiomaActual][key];
    }
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.dataset.i18nPlaceholder;
    if (traducciones[idiomaActual][key]) {
      el.placeholder = traducciones[idiomaActual][key];
      el.setAttribute('aria-label', traducciones[idiomaActual][key]);
    }
  });

  document.querySelectorAll('[data-cv-link]').forEach((a) => {
    a.setAttribute('href', t('cv.href'));
    a.setAttribute('download', t('cv.download'));
  });

  document.querySelectorAll('.idioma-btn').forEach((btn) => {
    const activo = btn.dataset.idioma === idiomaActual;
    btn.classList.toggle('activo', activo);
    btn.setAttribute('aria-pressed', activo ? 'true' : 'false');
  });

  actualizarEtiquetasFiltros();

  if (rerenderProyectos) {
    const contenedorProyectos = document.querySelector('.contenedorproyectos');
    if (contenedorProyectos) {
      contenedorProyectos.innerHTML = renderProyectosHTML(idiomaActual);
      aplicarFiltroProyectos(filtroActivo);
      inicializarGaleria();
    }
  }

  if (modal.classList.contains('activo') && estadoGaleria.galeriaActual) {
    mostrarItem();
  }
}

function inicializarSelectorIdioma() {
  document.querySelectorAll('.idioma-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.dataset.idioma !== idiomaActual) {
        aplicarIdioma(btn.dataset.idioma, true);
      }
    });
  });

  let guardado = null;
  try {
    guardado = localStorage.getItem('portafolio-lang');
  } catch {
    // Ignorar
  }
  if (guardado === 'en') {
    aplicarIdioma('en', true);
  } else {
    actualizarEtiquetasFiltros();
  }
}

function inicializarFiltros() {
  const botones = document.querySelectorAll('.filtro-btn');
  botones.forEach((btn) => {
    btn.addEventListener('click', () => {
      filtroActivo = btn.dataset.filtro;
      botones.forEach((b) => {
        const activo = b === btn;
        b.classList.toggle('activo', activo);
        b.setAttribute('aria-pressed', activo ? 'true' : 'false');
      });
      aplicarFiltroProyectos(filtroActivo);
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  asegurarContenidoInicial();
  inicializarFiltros();
  inicializarGaleria();
  inicializarCopiarCorreo();
  inicializarSelectorIdioma();
});

function inicializarGaleria() {
  document.querySelectorAll('[data-galeria]').forEach((proyecto) => {
    proyecto.addEventListener('click', () => abrirGaleria(proyecto.dataset.galeria, proyecto));
    proyecto.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        abrirGaleria(proyecto.dataset.galeria, proyecto);
      }
    });
    proyecto.querySelectorAll('a').forEach((enlace) => {
      enlace.addEventListener('click', (e) => e.stopPropagation());
    });
    proyecto.style.cursor = 'pointer';
  });
}

btnAnterior.addEventListener('click', () => mostrarAnterior());
btnSiguiente.addEventListener('click', () => mostrarSiguiente());
btnCerrar.addEventListener('click', () => cerrarModal());

modal.addEventListener('click', (e) => {
  if (e.target === modal) cerrarModal();
});

document.addEventListener('keydown', (e) => {
  if (!modal.classList.contains('activo')) return;

  if (e.key === 'ArrowLeft') mostrarAnterior();
  if (e.key === 'ArrowRight') mostrarSiguiente();
  if (e.key === 'Escape') cerrarModal();
});

function abrirGaleria(galeriaId, elementoOrigen = null) {
  const galeria = obtenerProyectoLocalizado(galeriaId, idiomaActual);

  if (!galeria || galeria.items.length === 0) {
    return;
  }

  estadoGaleria.galeriaActual = galeriaId;
  estadoGaleria.indexActual = 0;
  estadoGaleria.elementoOrigen = elementoOrigen;

  const tieneMultiples = galeria.items.length > 1;
  btnAnterior.style.display = tieneMultiples ? 'flex' : 'none';
  btnSiguiente.style.display = tieneMultiples ? 'flex' : 'none';

  modal.classList.add('activo');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';

  mostrarItem();
  btnCerrar.focus();
}

function cerrarModal() {
  modal.classList.remove('activo');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = 'auto';
  modalImagen.style.display = 'none';
  modalVideo.style.display = 'none';
  modalVideo.pause();

  if (estadoGaleria.elementoOrigen) {
    estadoGaleria.elementoOrigen.focus();
    estadoGaleria.elementoOrigen = null;
  }
}

function mostrarAnterior() {
  const galeria = proyectos[estadoGaleria.galeriaActual];
  estadoGaleria.indexActual = (estadoGaleria.indexActual - 1 + galeria.items.length) % galeria.items.length;
  mostrarItem();
}

function mostrarSiguiente() {
  const galeria = proyectos[estadoGaleria.galeriaActual];
  estadoGaleria.indexActual = (estadoGaleria.indexActual + 1) % galeria.items.length;
  mostrarItem();
}

function mostrarItem() {
  const galeria = obtenerProyectoLocalizado(estadoGaleria.galeriaActual, idiomaActual);
  const item = galeria.items[estadoGaleria.indexActual];

  modalEstado.textContent = galeria.estado || '';
  modalEstado.style.display = galeria.estado ? 'inline-flex' : 'none';
  modalTitulo.textContent = galeria.titulo;
  modalDescripcion.textContent = galeria.descripcion || '';

  modalHighlights.innerHTML = '';
  if (galeria.highlights && galeria.highlights.length > 0) {
    galeria.highlights.forEach((punto) => {
      const li = document.createElement('li');
      li.textContent = punto;
      modalHighlights.appendChild(li);
    });
    modalHighlights.style.display = 'block';
  } else {
    modalHighlights.style.display = 'none';
  }

  if (item.tipo === 'imagen') {
    modalVideo.pause();
    modalImagen.src = item.src;
    modalImagen.alt = `${galeria.titulo} — ${estadoGaleria.indexActual + 1}`;
    modalImagen.style.display = 'block';
    modalVideo.style.display = 'none';
  } else if (item.tipo === 'video') {
    if (item.poster) {
      modalVideo.poster = item.poster;
    } else {
      modalVideo.removeAttribute('poster');
    }
    if (modalVideoSource.getAttribute('src') !== item.src) {
      modalVideoSource.src = item.src;
      modalVideo.load();
    }
    modalVideo.style.display = 'block';
    modalImagen.style.display = 'none';
  }

  actualizarThumbnails(galeria);
  mostrarEnlaces(galeria);
  mostrarTecnologias(galeria);
}

function mostrarEnlaces(galeria) {
  modalEnlaces.innerHTML = '';

  const enlaces = Array.isArray(galeria.enlaces) ? [...galeria.enlaces] : [];
  if (galeria.repo) {
    enlaces.push({
      href: galeria.repo,
      label: t('modal.verRepo'),
      clase: 'boton-github',
    });
  }
  if (galeria.demo) {
    enlaces.push({
      href: galeria.demo,
      label: t('modal.verDemo'),
      clase: 'boton-linkedin',
    });
  }

  enlaces.forEach((enlace) => {
    const a = document.createElement('a');
    a.className = `boton modal-enlace ${enlace.clase || 'boton-github'}`;
    a.href = enlace.href;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.textContent = enlace.label;
    modalEnlaces.appendChild(a);
  });

  modalEnlaces.style.display = enlaces.length > 0 ? 'flex' : 'none';
}

function actualizarThumbnails(galeria) {
  modalThumbnails.innerHTML = '';

  galeria.items.forEach((item, index) => {
    const thumb = document.createElement('button');
    thumb.type = 'button';
    thumb.className = 'modal-thumbnail';
    thumb.setAttribute(
      'aria-label',
      item.tipo === 'video'
        ? `Video — ${galeria.titulo}`
        : `${galeria.titulo} — ${index + 1}`
    );

    if (item.tipo === 'imagen') {
      const img = document.createElement('img');
      img.src = item.src;
      img.alt = '';
      img.loading = 'lazy';
      thumb.appendChild(img);
    } else if (item.tipo === 'video') {
      if (item.poster) {
        const img = document.createElement('img');
        img.src = item.poster;
        img.alt = '';
        img.loading = 'lazy';
        thumb.appendChild(img);
      }
      const badge = document.createElement('span');
      badge.className = 'modal-thumbnail-play';
      badge.setAttribute('aria-hidden', 'true');
      badge.textContent = '▶';
      thumb.appendChild(badge);
    }

    if (index === estadoGaleria.indexActual) {
      thumb.classList.add('activo');
      thumb.setAttribute('aria-current', 'true');
    }

    thumb.addEventListener('click', () => {
      estadoGaleria.indexActual = index;
      mostrarItem();
    });

    modalThumbnails.appendChild(thumb);
  });
}

function mostrarTecnologias(galeria) {
  const tecnologiasusadas = galeria.tecnologias || [];
  modalTecnologias.innerHTML = '';
  tecnologiasusadas.forEach((tecnologia) => {
    const div = document.createElement('div');
    div.classList.add('tecnologia-tag');
    div.innerHTML = `<img src="${tecnologia.imagen}" alt="${tecnologia.nombre}"><span>${tecnologia.nombre}</span>`;
    modalTecnologias.appendChild(div);
  });
}
