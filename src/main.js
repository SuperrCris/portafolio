import './assets/estilos.css';

// Datos de tecnologías
const tecs = {
  php: { nombre: 'PHP', imagen: '/assets/php.svg' },
  go: { nombre: 'Go', imagen: '/assets/go.svg' },
  java: { nombre: 'Java', imagen: '/assets/java.svg' },
  csharp: { nombre: 'C#', imagen: '/assets/csharp.svg' },
  javascript: { nombre: 'JavaScript', imagen: '/assets/js.svg' },
  html: { nombre: 'HTML', imagen: '/assets/html.svg' },
  css: { nombre: 'CSS', imagen: '/assets/css.svg' },
  laravel: { nombre: 'Laravel', imagen: '/assets/laravel.svg' },
  flutter: { nombre: 'Flutter', imagen: '/assets/flutter.svg' },
  tailwind: { nombre: 'Tailwind CSS', imagen: '/assets/tailwind.svg' },
  sql: { nombre: 'SQL / PostgreSQL', imagen: '/assets/sql.svg' },
  nosql: { nombre: 'NoSQL', imagen: '/assets/nosql.svg' },
  firebase: { nombre: 'Firebase', imagen: '/assets/firebase.svg' },
  gcloud: { nombre: 'Google Cloud', imagen: '/assets/gcloud.svg' },
  unreal: { nombre: 'Unreal Engine', imagen: '/assets/unreal.svg' },
  unity: { nombre: 'Unity', imagen: '/assets/unity.svg' },
  construct3: { nombre: 'Construct 3', imagen: '/assets/construct3.svg' },
  gamemaker2: { nombre: 'GameMaker 2', imagen: '/assets/gamemaker2.svg' },
  admob: { nombre: 'AdMob', imagen: '/assets/admob.svg' },
  blender: { nombre: 'Blender', imagen: '/assets/blender.svg' },
  paintnet: { nombre: 'Paint.NET', imagen: '/assets/paintnet.png' },
  audacity: { nombre: 'Audacity', imagen: '/assets/audacity.svg' },
  mcp: { nombre: 'MCP', imagen: '/assets/mcp.svg' },
  antigravity: { nombre: 'Antigravity', imagen: '/assets/antigravity.svg' },
  copilot: { nombre: 'GitHub Copilot', imagen: '/assets/copilot.svg' },
  claude: { nombre: 'Claude Code', imagen: '/assets/claude.svg' },
  githubActions: { nombre: 'GitHub Actions', imagen: '/assets/github-actions.svg' },
  pest: { nombre: 'Pest', imagen: '/assets/pest.svg' },
};

const tecnologias = {
  lenguajes: [
    tecs.php,
    tecs.go,
    tecs.java,
    tecs.csharp,
    tecs.javascript,
    tecs.html,
    tecs.css,
  ],
  frameworks: [
    tecs.laravel,
    tecs.flutter,
    tecs.tailwind,
  ],
  datos: [
    tecs.sql,
    tecs.nosql,
    tecs.firebase,
    tecs.gcloud,
  ],
  videojuegos: [
    tecs.unreal,
    tecs.unity,
    tecs.construct3,
    tecs.gamemaker2,
    tecs.admob,
    tecs.blender,
    tecs.paintnet,
    tecs.audacity,
  ],
  ingenieria: [
    tecs.mcp,
    tecs.antigravity,
    tecs.copilot,
    tecs.claude,
    tecs.githubActions,
    tecs.pest,
  ],
};

// Datos de proyectos y sus galerías (Software Full-Stack primero, luego Videojuegos)
const proyectos = {
  bodyevolutiongym: {
    titulo: 'Body Evolution Gym',
    categoria: 'software',
    estado: 'En producción',
    acento: '#2dd4bf',
    descripcionbreve: 'Sistema web y biométrico en operación diaria para un gimnasio: clientes, membresías, ventas, reportes financieros y acceso por huella.',
    descripcion: 'Aplicación web en producción que digitaliza la operación diaria de un gimnasio, integrando administración de socios, finanzas, auditoría y hardware local en recepción.',
    highlights: [
      'Arquitectura de dominio en Laravel 13 + PostgreSQL con control por roles (administrador/recepcionista), auditoría y respaldos SQL.',
      'Puente local en Java 21 para lectores de huella DigitalPersona (autenticación e identificación 1:N) e impresión automática de recibos.',
      'Reportes financieros con exportación a CSV/Excel y API versionada (/api/v1).',
      'Flujo de ingeniería asistido por agentes y skills especializados por dominio (BD, UX y hardware), validado con 114 pruebas Pest y CI/CD en GitHub Actions.',
    ],
    repo: 'https://github.com/SuperrCris/bodyevolutiongym',
    tecnologias: [tecs.laravel, tecs.php, tecs.java, tecs.sql, tecs.tailwind, tecs.javascript],
    items: [
      { tipo: 'imagen', src: '/assets/beg-clientes.webp' },
      { tipo: 'imagen', src: '/assets/beg-reportes.webp' },
      { tipo: 'imagen', src: '/assets/beg-login.webp' },
      { tipo: 'imagen', src: '/assets/beg-ventas.webp' },
      { tipo: 'imagen', src: '/assets/beg-membresias.webp' },
    ],
  },
  pov: {
    titulo: 'Punto de venta para gimnasio',
    categoria: 'software',
    estado: 'En desarrollo',
    acento: '#c084fc',
    descripcionbreve: 'Punto de venta multi-sucursal para suplementos e inventario con cobro en terminales Mercado Pago Point Smart 2.',
    descripcion: 'Sistema de punto de venta diseñado específicamente para gimnasios, orientado a agilizar cobros de mostrador, control de inventario y sincronización entre sucursales.',
    highlights: [
      'Cliente multiplataforma en Flutter con carrito de compras, filtros por categoría y control de stock en tiempo real.',
      'APIs desarrolladas en Go que integran las APIs oficiales de Mercado Pago para operar terminales Point Smart 2.',
      'Infraestructura en Google Cloud y Firestore para alojar y sincronizar información entre distintas sucursales.',
    ],
    tecnologias: [tecs.flutter, tecs.go, tecs.gcloud, tecs.nosql],
    items: [
      { tipo: 'imagen', src: '/assets/pov.webp' },
      { tipo: 'imagen', src: '/assets/pov2.webp' },
    ],
  },
  vocacional: {
    titulo: 'Test Belarmino digital',
    categoria: 'software',
    estado: 'Tesis universitaria',
    acento: '#60a5fa',
    descripcionbreve: 'Plataforma digital de orientación vocacional para estudiantes de nuevo ingreso con almacenamiento en la nube y exportación a Excel.',
    descripcion: 'Versión digital del test vocacional Belarmino desarrollada como tesis universitaria para automatizar la evaluación, interpretación de resultados y entrega de reportes.',
    highlights: [
      'Aplicación en Flutter con 4 inventarios interactivos de aptitudes, intereses y preferencias universitarias.',
      'Persistencia en la nube con Firebase y Google Cloud para seguimiento y resguardo de resultados.',
      'Generación y exportación automática de resultados a Excel para agilizar la labor del departamento de orientación.',
    ],
    tecnologias: [tecs.flutter, tecs.firebase, tecs.gcloud],
    items: [
      { tipo: 'imagen', src: '/assets/vocacional1.webp' },
      { tipo: 'imagen', src: '/assets/vocacional2.webp' },
      { tipo: 'imagen', src: '/assets/vocacional3.webp' },
      { tipo: 'imagen', src: '/assets/vocacional4.webp' },
    ],
  },
  intercambio: {
    titulo: 'Intercambios Gutierrada',
    categoria: 'software',
    estado: 'Proyecto personal',
    acento: '#38bdf8',
    descripcionbreve: 'Aplicación digital para organizar sorteos y gestionar participaciones en intercambios navideños familiares.',
    descripcion: 'Plataforma móvil creada para facilitar la organización, asignación de participantes y seguimiento de intercambios de regalos navideños.',
    highlights: [
      'Interfaz ágil construida en Flutter enfocada en uso sencillo para participantes de todas las edades.',
      'Sincronización y almacenamiento en tiempo real mediante Firebase.',
    ],
    tecnologias: [tecs.flutter, tecs.firebase],
    items: [
      { tipo: 'imagen', src: '/assets/intercambios.webp' },
      { tipo: 'imagen', src: '/assets/intercambios1.webp' },
      { tipo: 'imagen', src: '/assets/intercambios2.webp' },
    ],
  },
  augurio: {
    titulo: 'Augurio (The Chess Director\'s Cut)',
    categoria: 'videojuegos',
    estado: 'Epic AI MegaJam 2026',
    acento: '#f59e0b',
    descripcionbreve: 'Juego táctico por turnos simultáneos en tablero 10×10 para Windows y Android, con multijugador online, CPU y 14 unidades.',
    descripcion: 'Videojuego de estrategia táctica desarrollado en equipo (ChafazonGames) para la 2026 Epic AI MegaJam de Epic Games. Dos ejércitos planean en secreto movimientos y ataques simultáneos en un tablero 10×10 hasta derrotar al Rey enemigo.',
    highlights: [
      'Resolución simultánea por fases (movimiento, conflictos de destino, ataques y áreas explosivas) con 4 tipos de movimiento y 4 de ataque.',
      '14 unidades con habilidades distintas (nigromancia, curación, evolución y proyectiles), economía de monedas de acción y guía interactiva integrada.',
      'Modos local para 2 jugadores, contra CPU y multijugador online, publicado en itch.io para Windows y Android.',
      'Pipeline asistido por IA con servidor MCP para Unreal Engine, agentes personalizados de documentación/cumplimiento y prototipado 3D (Tripo3D), bajo arquitectura y revisión del equipo.',
    ],
    enlaces: [
      {
        href: 'https://crisgamez.itch.io/augurio-the-chess-directors-cut',
        label: 'Ver en itch.io',
        clase: 'boton-contacto',
      },
      {
        href: 'https://itch.io/jam/2026-epic-ai-megajam/rate/5377012',
        label: 'Entrada en Epic AI MegaJam',
        clase: 'boton-linkedin',
      },
    ],
    tecnologias: [tecs.unreal, tecs.mcp],
    items: [
      { tipo: 'imagen', src: '/assets/augurio-cover.webp' },
      { tipo: 'imagen', src: '/assets/augurio-2.webp' },
      { tipo: 'imagen', src: '/assets/augurio-1.webp' },
      { tipo: 'imagen', src: '/assets/augurio-3.webp' },
    ],
  },
  pez: {
    titulo: 'Pez vs Anzuelos',
    categoria: 'videojuegos',
    estado: 'Play Store',
    acento: '#34d399',
    descripcionbreve: 'Videojuego móvil casual de reflejos y supervivencia con monetización integrada y arte propio.',
    descripcion: 'Videojuego casual publicado anteriormente en Google Play Store donde controlas a un pez que esquiva anzuelos y recolecta potenciadores para superar su puntaje.',
    highlights: [
      'Integración completa de monetización móvil: anuncios con AdMob y compras dentro de la aplicación.',
      'Arte visual original diseñado desde cero y gestión de datos/servicios con Firebase y Google Cloud.',
      'Actualmente en planes de relanzamiento actualizado.',
    ],
    tecnologias: [tecs.construct3, tecs.firebase, tecs.admob, tecs.gcloud, tecs.paintnet, tecs.audacity],
    items: [
      { tipo: 'video', src: '/assets/pva.mp4', poster: '/assets/fondopva.webp' },
      { tipo: 'imagen', src: '/assets/fondopva.webp' },
      { tipo: 'imagen', src: '/assets/pva2.webp' },
      { tipo: 'imagen', src: '/assets/pva3.webp' },
    ],
  },
  cmm: {
    titulo: 'Círculos Mágicos Matemáticos',
    categoria: 'videojuegos',
    estado: 'MVP colaborativo',
    acento: '#fb7185',
    descripcionbreve: 'MVP educativo en Unity que lleva el método didáctico CMM a formato digital con 4 minijuegos interactivos.',
    descripcion: 'Adaptación interactiva del material didáctico Círculos Mágicos Matemáticos, desarrollada en colaboración con compañeros y el autor original para apoyar el aprendizaje lúdico-mnemotécnico.',
    highlights: [
      '4 minijuegos principales implementados en Unity y C# enfocados en aritmética básica para niños.',
      'Trabajo colaborativo directo con el creador del material pedagógico original para validar mecánicas.',
    ],
    tecnologias: [tecs.unity, tecs.csharp, tecs.paintnet, tecs.audacity],
    items: [
      { tipo: 'video', src: '/assets/cmm.mp4', poster: '/assets/cmm.webp' },
      { tipo: 'imagen', src: '/assets/cmm.webp' },
      { tipo: 'imagen', src: '/assets/cmm1.webp' },
      { tipo: 'imagen', src: '/assets/cmm2.webp' },
      { tipo: 'imagen', src: '/assets/cmm4.webp' },
    ],
  },
  runfo: {
    titulo: 'RUNFO',
    categoria: 'videojuegos',
    estado: 'Opera Game Jam 2020',
    acento: '#818cf8',
    descripcionbreve: 'Juego arcade de acción desarrollado en 2 semanas para la Opera Game Jam 2020 con terreno procedural.',
    descripcion: 'Videojuego arcade donde debes escapar de un OVNI sorteando obstáculos dinámicos, diseñado y programado bajo las restricciones de tiempo de una game jam internacional.',
    highlights: [
      'Generación procedural de terreno implementada en GameMaker Studio 2.',
      'Arte pixel-art y edición de audio propios completados en un sprint de 2 semanas.',
    ],
    tecnologias: [tecs.gamemaker2, tecs.paintnet, tecs.audacity],
    items: [
      { tipo: 'video', src: '/assets/runfo.mp4', poster: '/assets/runfospl.webp' },
      { tipo: 'imagen', src: '/assets/runfo1.webp' },
      { tipo: 'imagen', src: '/assets/runfospl.webp' },
    ],
  },
};

// Estado de filtros y modal
let filtroActivo = 'todos';
const estadoGaleria = {
  galeriaActual: null,
  indexActual: 0,
  elementoOrigen: null,
};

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
      'expired-callback': () => mostrarEstadoFormulario('La verificación expiró. Complétala de nuevo.', 'error'),
      'error-callback': () => mostrarEstadoFormulario('No se pudo cargar la verificación. Inténtalo de nuevo.', 'error'),
    });
    return;
  }

  window.addEventListener('load', inicializarTurnstile, { once: true });
}

formularioContacto.addEventListener('submit', (e) => {
  e.preventDefault();
  const tokenTurnstile = window.turnstile?.getResponse(turnstileWidgetId);

  if (!tokenTurnstile) {
    mostrarEstadoFormulario('Completa la verificación antes de enviar el mensaje.', 'error');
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
  mostrarEstadoFormulario('Enviando mensaje...');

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
      throw new Error(mensaje || `Error del servidor (${respuesta.status}).`);
    }
    formularioContacto.reset();
    mostrarEstadoFormulario('Mensaje enviado correctamente.', 'exito');
  } catch (error) {
    mostrarEstadoFormulario(error.message, 'error');
  } finally {
    botonEnviar.disabled = false;
    window.turnstile?.reset(turnstileWidgetId);
  }
}

inicializarTurnstile();

function generarProyectos(filtro = filtroActivo) {
  const contenedor = document.querySelector('.contenedorproyectos');
  contenedor.innerHTML = '';

  const lista = Object.entries(proyectos).filter(
    ([, proyecto]) => filtro === 'todos' || proyecto.categoria === filtro
  );

  lista.forEach(([id, proyecto]) => {
    const div = document.createElement('div');
    div.className = 'proyecto';
    div.id = id;
    div.style.setProperty('--acento-proyecto', proyecto.acento || '#63e6be');
    div.setAttribute('data-galeria', id);
    div.setAttribute('role', 'button');
    div.setAttribute('tabindex', '0');
    div.setAttribute('aria-label', `Ver detalles y galería de ${proyecto.titulo}`);

    let tecnologiasHTML = '';
    if (proyecto.tecnologias && proyecto.tecnologias.length > 0) {
      tecnologiasHTML = '<div class="proyecto-tags">';
      proyecto.tecnologias.forEach((tech) => {
        const tecInfo = obtenerTecnologia(tech.nombre);
        if (tecInfo) {
          tecnologiasHTML += `
            <div class="tecnologia-tag">
              <img src="${tecInfo.imagen}" alt="${tech.nombre}">
              <span>${tech.nombre}</span>
            </div>
          `;
        }
      });
      tecnologiasHTML += '</div>';
    }

    div.innerHTML = `
      <div class="imagen" aria-hidden="true">
        <div class="proyecto-badges">
          <span class="proyecto-badge">${proyecto.estado}</span>
        </div>
      </div>
      <div class="descripcion">
        <h3>${proyecto.titulo}</h3>
        <p>${proyecto.descripcionbreve}</p>
        ${tecnologiasHTML}
        <span class="proyecto-cta" aria-hidden="true">Ver arquitectura y galería →</span>
      </div>
    `;

    contenedor.appendChild(div);
  });

  inicializarGaleria();
}

function inicializarFiltros() {
  const todos = Object.values(proyectos);
  const conteos = {
    todos: todos.length,
    software: todos.filter((p) => p.categoria === 'software').length,
    videojuegos: todos.filter((p) => p.categoria === 'videojuegos').length,
  };
  const etiquetas = {
    todos: 'Todos',
    software: 'Aplicaciones y Web',
    videojuegos: 'Videojuegos',
  };

  const botones = document.querySelectorAll('.filtro-btn');
  botones.forEach((btn) => {
    const key = btn.dataset.filtro;
    if (etiquetas[key] && conteos[key] !== undefined) {
      btn.textContent = `${etiquetas[key]} (${conteos[key]})`;
    }
    btn.addEventListener('click', () => {
      filtroActivo = btn.dataset.filtro;
      botones.forEach((b) => {
        const activo = b === btn;
        b.classList.toggle('activo', activo);
        b.setAttribute('aria-pressed', activo ? 'true' : 'false');
      });
      generarProyectos(filtroActivo);
    });
  });
}

function obtenerTecnologia(nombre) {
  for (const categoria in tecnologias) {
    const tech = tecnologias[categoria].find((t) => t.nombre === nombre);
    if (tech) return tech;
  }
  return null;
}

function generarTecnologias() {
  Object.entries(tecnologias).forEach(([seccion, items]) => {
    const contenedor = document.querySelector(`[data-seccion="${seccion}"]`);
    if (!contenedor) return;
    contenedor.innerHTML = '';
    items.forEach((tech) => {
      const div = document.createElement('div');
      div.className = 'tecnologia';
      div.innerHTML = `
        <img src="${tech.imagen}" alt="${tech.nombre}">
        <span>${tech.nombre}</span>
      `;
      contenedor.appendChild(div);
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  generarTecnologias();
  inicializarFiltros();
  generarProyectos();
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
  const galeria = proyectos[galeriaId];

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
  const galeria = proyectos[estadoGaleria.galeriaActual];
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
    modalImagen.alt = `${galeria.titulo} — vista ${estadoGaleria.indexActual + 1}`;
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

  actualizarThumbnails();
  mostrarEnlaces();
  mostrarTecnologias();
}

function mostrarEnlaces() {
  const galeria = proyectos[estadoGaleria.galeriaActual];
  modalEnlaces.innerHTML = '';

  const enlaces = Array.isArray(galeria.enlaces) ? [...galeria.enlaces] : [];
  if (galeria.repo) {
    enlaces.push({
      href: galeria.repo,
      label: 'Ver repositorio en GitHub',
      clase: 'boton-github',
    });
  }
  if (galeria.demo) {
    enlaces.push({
      href: galeria.demo,
      label: 'Ver demostración',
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

function actualizarThumbnails() {
  const galeria = proyectos[estadoGaleria.galeriaActual];
  modalThumbnails.innerHTML = '';

  galeria.items.forEach((item, index) => {
    const thumb = document.createElement('button');
    thumb.type = 'button';
    thumb.className = 'modal-thumbnail';
    thumb.setAttribute(
      'aria-label',
      item.tipo === 'video'
        ? `Ver video de ${galeria.titulo}`
        : `Ver imagen ${index + 1} de ${galeria.titulo}`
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

function mostrarTecnologias() {
  const tecnologiasusadas = proyectos[estadoGaleria.galeriaActual].tecnologias || [];
  modalTecnologias.innerHTML = '';
  tecnologiasusadas.forEach((tecnologia) => {
    const div = document.createElement('div');
    div.classList.add('tecnologia-tag');
    div.innerHTML = `<img src="${tecnologia.imagen}" alt="${tecnologia.nombre}"><span>${tecnologia.nombre}</span>`;
    modalTecnologias.appendChild(div);
  });
}
