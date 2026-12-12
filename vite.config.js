import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import { renderProyectosHTML, renderProyectosJsonLd, renderTecnologiasSeccion } from './src/render.js';

function prerenderPortafolioPlugin() {
  return {
    name: 'prerender-portafolio',
    transformIndexHtml(html, ctx) {
      if (!ctx.filename.endsWith('index.html')) {
        return html;
      }

      let out = html.replace(
        '<div class="contenedorproyectos"></div>',
        `<div class="contenedorproyectos">${renderProyectosHTML('es')}</div>`
      );

      out = out.replace(
        /<div class="cajadeherramientas" data-seccion="([a-z]+)"><\/div>/g,
        (_, seccion) => `<div class="cajadeherramientas" data-seccion="${seccion}">${renderTecnologiasSeccion(seccion)}</div>`
      );

      return {
        html: out,
        tags: [
          {
            tag: 'script',
            attrs: { type: 'application/ld+json' },
            children: renderProyectosJsonLd(),
            injectTo: 'head',
          },
        ],
      };
    },
  };
}

export default defineConfig({
  plugins: [prerenderPortafolioPlugin()],
  build: {
    rollupOptions: {
      input: {
        principal: resolve(import.meta.dirname, 'index.html'),
        cv: resolve(import.meta.dirname, 'cv.html'),
        cvEn: resolve(import.meta.dirname, 'cv-en.html'),
      },
    },
  },
});
