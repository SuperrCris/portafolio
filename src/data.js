// Fuente única de verdad para tecnologías y proyectos (usada en build SSR/SSG y en cliente)
export const CONTACTO_EMAIL = 'creadorcris@gmail.com';

export const tecs = {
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

export const tecnologias = {
  lenguajes: [
    tecs.go,
    tecs.java,
    tecs.csharp,
    tecs.javascript,
    tecs.html,
    tecs.css,
    tecs.php,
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

export const proyectos = {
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
    en: {
      titulo: 'Body Evolution Gym',
      estado: 'In Production',
      descripcionbreve: 'Production web and biometric management system for a gym: members, subscriptions, sales, financial reports, and fingerprint access.',
      descripcion: 'Production web application that powers daily gym operations, unifying member management, finances, audit logs, and local front-desk hardware.',
      highlights: [
        'Domain-driven architecture in Laravel 13 + PostgreSQL with role-based access control (admin/receptionist), audit trails, and SQL backups.',
        'Local Java 21 hardware bridge for DigitalPersona fingerprint readers (login & 1:N identification) and automated thermal receipt printing.',
        'Financial reporting with CSV/Excel export and versioned REST API (/api/v1).',
        'AI-assisted engineering workflow with domain-specific agents and skills (DB, UX, hardware), backed by 114 Pest tests and GitHub Actions CI/CD.',
      ],
    },
    repo: 'https://github.com/SuperrCris/bodyevolutiongym',
    tecnologias: [tecs.laravel, tecs.java, tecs.sql, tecs.tailwind, tecs.javascript, tecs.php],
    items: [
      { tipo: 'imagen', src: '/assets/beg-clientes.webp' },
      { tipo: 'imagen', src: '/assets/beg-reportes.webp' },
      { tipo: 'imagen', src: '/assets/beg-login.webp' },
      { tipo: 'imagen', src: '/assets/beg-ventas.webp' },
      { tipo: 'imagen', src: '/assets/beg-membresias.webp' },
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
    en: {
      titulo: 'Pez vs Anzuelos',
      estado: 'Play Store',
      descripcionbreve: 'Casual mobile survival game with integrated monetization (ads & IAP) and original artwork.',
      descripcion: 'Casual arcade game previously published on Google Play Store where players dodge fishing hooks and collect power-ups to beat high scores.',
      highlights: [
        'End-to-end mobile monetization integrating AdMob ads and in-app purchases.',
        'Original hand-crafted artwork paired with Firebase and Google Cloud services.',
        'Currently planned for an updated relaunch.',
      ],
    },
    tecnologias: [tecs.construct3, tecs.firebase, tecs.admob, tecs.gcloud, tecs.paintnet, tecs.audacity],
    items: [
      { tipo: 'video', src: '/assets/pva.mp4', poster: '/assets/fondopva.webp' },
      { tipo: 'imagen', src: '/assets/fondopva.webp' },
      { tipo: 'imagen', src: '/assets/pva2.webp' },
      { tipo: 'imagen', src: '/assets/pva3.webp' },
    ],
  },
  vocacional: {
    titulo: 'Test Belarmino digital',
    categoria: 'software',
    estado: 'Proyecto educativo',
    acento: '#60a5fa',
    descripcionbreve: 'Plataforma digital de orientación vocacional para estudiantes de nuevo ingreso con almacenamiento en la nube y exportación a Excel.',
    descripcion: 'Versión digital del test vocacional Belarmino desarrollada como contribución a un proyecto de investigación universitaria para automatizar la evaluación, interpretación de resultados y entrega de reportes.',
    highlights: [
      'Aplicación en Flutter con 4 inventarios interactivos de aptitudes, intereses y preferencias universitarias.',
      'Persistencia en la nube con Firebase y Google Cloud para seguimiento y resguardo de resultados.',
      'Generación y exportación automática de resultados a Excel para agilizar la labor del departamento de orientación.',
    ],
    en: {
      titulo: 'Digital Belarmino Vocational Test',
      estado: 'Educational Project',
      descripcionbreve: 'Digital career-guidance platform for incoming university students with cloud storage and automated Excel reporting.',
      descripcion: 'Digital version of the Belarmino vocational assessment built as a contribution to a university research project to automate evaluation, scoring, and counselor reporting.',
      highlights: [
        'Flutter application implementing 4 interactive aptitude, occupational interest, and career-preference inventories.',
        'Cloud persistence with Firebase and Google Cloud for secure student tracking.',
        'Automated Excel export to streamline counseling workflows.',
      ],
    },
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
    en: {
      titulo: 'Intercambios Gutierrada',
      estado: 'Personal Project',
      descripcionbreve: 'Digital Secret Santa app for organizing draws and managing family gift exchanges.',
      descripcion: 'Mobile platform built to simplify participant registration, gift draw matching, and event coordination.',
      highlights: [
        'Clean Flutter interface designed for effortless use across all age groups.',
        'Real-time synchronization and storage powered by Firebase.',
      ],
    },
    tecnologias: [tecs.flutter, tecs.firebase],
    items: [
      { tipo: 'imagen', src: '/assets/intercambios.webp' },
      { tipo: 'imagen', src: '/assets/intercambios1.webp' },
      { tipo: 'imagen', src: '/assets/intercambios2.webp' },
    ],
  },
  augurio: {
    titulo: "Augurio (The Chess Director's Cut)",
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
    en: {
      titulo: "Augurio (The Chess Director's Cut)",
      estado: 'Epic AI MegaJam 2026',
      descripcionbreve: 'Simultaneous turn-based tactical game on a 10×10 board for Windows & Android with online multiplayer, CPU, and 14 units.',
      descripcion: 'Tactical strategy game created with team ChafazonGames for Epic Games\' 2026 Epic AI MegaJam. Both players secretly plan simultaneous moves and attacks on a 10×10 board until the opposing King falls.',
      highlights: [
        'Phased simultaneous resolution (movement, contested destinations, attacks, and area explosions) with 4 movement types and 4 attack types.',
        '14 distinct units (necromancy, healing, pawn evolution, projectiles), action-coin economy, and built-in unit guide.',
        'Local 2-player, CPU, and online multiplayer modes released on itch.io for Windows and Android.',
        'AI-assisted pipeline using an Unreal Engine MCP server, custom documentation/compliance agents, and 3D prototyping (Tripo3D) under team direction.',
      ],
      enlaces: [
        {
          href: 'https://crisgamez.itch.io/augurio-the-chess-directors-cut',
          label: 'View on itch.io',
          clase: 'boton-contacto',
        },
        {
          href: 'https://itch.io/jam/2026-epic-ai-megajam/rate/5377012',
          label: 'Epic AI MegaJam Entry',
          clase: 'boton-linkedin',
        },
      ],
    },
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
    en: {
      titulo: 'Gym Point of Sale (POS)',
      estado: 'In Development',
      descripcionbreve: 'Multi-branch POS for gym supplements and inventory with Mercado Pago Point Smart 2 payment terminal integration.',
      descripcion: 'Point-of-sale system tailored for gyms to streamline counter sales, inventory tracking, and real-time multi-branch synchronization.',
      highlights: [
        'Cross-platform Flutter client featuring shopping cart, category filters, and real-time stock tracking.',
        'Go backend APIs integrating Mercado Pago Point Smart 2 physical payment terminals.',
        'Google Cloud and Firestore architecture for syncing sales and inventory across branches.',
      ],
    },
    tecnologias: [tecs.flutter, tecs.go, tecs.gcloud, tecs.nosql],
    items: [
      { tipo: 'imagen', src: '/assets/pov.webp' },
      { tipo: 'imagen', src: '/assets/pov2.webp' },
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
    en: {
      titulo: 'Círculos Mágicos Matemáticos',
      estado: 'Collaborative MVP',
      descripcionbreve: 'Educational Unity MVP adapting the CMM teaching method into 4 interactive math mini-games.',
      descripcion: 'Interactive digital adaptation of the Círculos Mágicos Matemáticos didactic method, built alongside teammates and the original educator to foster playful math learning.',
      highlights: [
        '4 core mini-games implemented in Unity and C# focused on elementary arithmetic.',
        'Direct collaboration with the original method creator to validate learning mechanics.',
      ],
    },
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
    en: {
      titulo: 'RUNFO',
      estado: 'Opera Game Jam 2020',
      descripcionbreve: 'Action arcade game built in 2 weeks for Opera Game Jam 2020 featuring procedural terrain generation.',
      descripcion: 'Fast-paced arcade game where you outrun a UFO while dodging dynamic obstacles, built end-to-end during a 2-week international game jam.',
      highlights: [
        'Procedural terrain generation implemented in GameMaker Studio 2.',
        'Custom pixel art and audio editing shipped within a 2-week sprint.',
      ],
    },
    tecnologias: [tecs.gamemaker2, tecs.paintnet, tecs.audacity],
    items: [
      { tipo: 'video', src: '/assets/runfo.mp4', poster: '/assets/runfospl.webp' },
      { tipo: 'imagen', src: '/assets/runfo1.webp' },
      { tipo: 'imagen', src: '/assets/runfospl.webp' },
    ],
  },
};

export function obtenerProyectoLocalizado(id, idioma = 'es') {
  const base = proyectos[id];
  if (!base) return null;
  if (idioma === 'en' && base.en) {
    return { ...base, ...base.en };
  }
  return base;
}
