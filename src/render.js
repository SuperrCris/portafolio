import { tecnologias, proyectos, obtenerProyectoLocalizado } from './data.js';
import { traducciones } from './i18n.js';

function escapeHtml(texto = '') {
  return String(texto)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function renderTecnologiasSeccion(seccion) {
  const items = tecnologias[seccion] || [];
  return items
    .map(
      (tech) => `
      <div class="tecnologia">
        <img src="${escapeHtml(tech.imagen)}" alt="${escapeHtml(tech.nombre)}" width="24" height="24" loading="lazy" />
        <span>${escapeHtml(tech.nombre)}</span>
      </div>`
    )
    .join('');
}

export function renderProyectosHTML(idioma = 'es') {
  const t = traducciones[idioma] || traducciones.es;
  return Object.keys(proyectos)
    .map((id) => {
      const proyecto = obtenerProyectoLocalizado(id, idioma);
      const tecnologiasHTML =
        proyecto.tecnologias && proyecto.tecnologias.length > 0
          ? `<div class="proyecto-tags">${proyecto.tecnologias
              .map(
                (tech) => `
            <div class="tecnologia-tag">
              <img src="${escapeHtml(tech.imagen)}" alt="${escapeHtml(tech.nombre)}" width="15" height="15" loading="lazy" />
              <span>${escapeHtml(tech.nombre)}</span>
            </div>`
              )
              .join('')}</div>`
          : '';

      const enlacePrincipal = proyecto.repo
        ? { href: proyecto.repo, label: 'GitHub ↗' }
        : Array.isArray(proyecto.enlaces) && proyecto.enlaces.length > 0
          ? { href: proyecto.enlaces[0].href, label: `${proyecto.enlaces[0].label} ↗` }
          : null;

      const enlaceHTML = enlacePrincipal
        ? `<a class="proyecto-enlace-directo" href="${escapeHtml(enlacePrincipal.href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(enlacePrincipal.label)}</a>`
        : '';

      return `
      <article class="proyecto" id="${escapeHtml(id)}" style="--acento-proyecto: ${escapeHtml(proyecto.acento || '#63e6be')}" data-galeria="${escapeHtml(id)}" data-categoria="${escapeHtml(proyecto.categoria)}" role="button" tabindex="0" aria-label="${escapeHtml(t['proyectos.verMas'])}: ${escapeHtml(proyecto.titulo)}">
        <div class="imagen" aria-hidden="true">
          <div class="proyecto-badges">
            <span class="proyecto-badge">${escapeHtml(proyecto.estado)}</span>
          </div>
        </div>
        <div class="descripcion">
          <h3>${escapeHtml(proyecto.titulo)}</h3>
          <p>${escapeHtml(proyecto.descripcionbreve)}</p>
          ${tecnologiasHTML}
          <div class="proyecto-pie">
            <span class="proyecto-cta" aria-hidden="true">${escapeHtml(t['proyectos.verMas'])}</span>
            ${enlaceHTML}
          </div>
        </div>
      </article>`;
    })
    .join('');
}

export function renderProyectosJsonLd() {
  const baseUrl = 'https://portafolio-de-cristian-gamez.web.app';
  const itemListElement = Object.entries(proyectos).map(([id, proyecto], idx) => {
    const esJuego = proyecto.categoria === 'videojuegos';
    const urlPrincipal =
      proyecto.repo ||
      (Array.isArray(proyecto.enlaces) && proyecto.enlaces[0]?.href) ||
      `${baseUrl}/#${id}`;
    const imagenItem = proyecto.items?.find((i) => i.tipo === 'imagen')?.src || proyecto.items?.[0]?.poster;

    return {
      '@type': 'ListItem',
      position: idx + 1,
      item: {
        '@type': esJuego ? 'VideoGame' : 'SoftwareApplication',
        name: proyecto.titulo,
        description: `${proyecto.descripcion} ${(proyecto.highlights || []).join(' ')}`.trim(),
        url: urlPrincipal,
        ...(imagenItem ? { image: `${baseUrl}${imagenItem}` } : {}),
        applicationCategory: esJuego ? 'GameApplication' : 'BusinessApplication',
        keywords: (proyecto.tecnologias || []).map((t) => t.nombre).join(', '),
        author: { '@id': `${baseUrl}/#persona` },
      },
    };
  });

  return JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    '@id': `${baseUrl}/#proyectos`,
    name: 'Proyectos de Cristian Gámez',
    numberOfItems: itemListElement.length,
    itemListElement,
  });
}
