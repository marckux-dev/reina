// @ts-check
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { join, relative, sep } from 'node:path';

/**
 * Añade a `_redirects` (Netlify) las reglas de idiomas, a partir de las páginas construidas:
 *
 * 1. Página sin traducir → la misma página en el idioma sustituto o, si no, en el idioma por defecto.
 *    Es temporal (302) y desaparece sola cuando se traduce la página.
 * 2. Prefijo del idioma por defecto (`/es/...`) → la dirección sin prefijo (301).
 * 3. Cualquier otra dirección de un idioma → su página 404, si la tiene.
 *
 * Netlify aplica la primera regla que coincide y nunca tapa una página que existe:
 * por eso van al final y en este orden.
 *
 * @param {{ defaultLocale: string, locales: string[], fallback?: Record<string, string[]> }} options
 *   `fallback`: idiomas que se prueban antes que el idioma por defecto. Ejemplo: `{ nl: ['en'] }`.
 * @returns {import('astro').AstroIntegration}
 */
export default function untranslatedRedirects({ defaultLocale, locales, fallback = {} }) {
  return {
    name: 'untranslated-redirects',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const root = fileURLToPath(dir);
        const files = await readdir(root, { recursive: true, withFileTypes: true });
        const pages = files
          .filter(file => file.isFile() && file.name === 'index.html')
          .map(file => relative(root, file.parentPath).split(sep).join('/'))
          .map(path => (path ? `/${path}/` : '/'));

        const others = locales.filter(locale => locale !== defaultLocale);
        /** @type {Map<string, Set<string>>} */
        const pagesByLocale = new Map(locales.map(locale => [locale, new Set()]));
        for (const page of pages) {
          const locale = others.find(code => page.startsWith(`/${code}/`));
          pagesByLocale.get(locale ?? defaultLocale)?.add(locale ? page.slice(locale.length + 1) : page);
        }

        const rules = [];
        for (const locale of others) {
          const translated = pagesByLocale.get(locale) ?? new Set();
          const candidates = [...(fallback[locale] ?? []), defaultLocale];
          const known = new Set(candidates.flatMap(code => [...(pagesByLocale.get(code) ?? [])]));
          for (const page of [...known].sort()) {
            if (translated.has(page) || page === '/404/') continue;
            const target = candidates.find(code => pagesByLocale.get(code)?.has(page));
            const prefix = target === defaultLocale ? '' : `/${target}`;
            rules.push(`/${locale}${page} ${prefix}${page} 302`);
          }
        }
        const untranslated = rules.length;
        rules.push(`/${defaultLocale}/* /:splat 301`);
        for (const locale of others) {
          if (pagesByLocale.get(locale)?.has('/404/')) rules.push(`/${locale}/* /${locale}/404/ 404`);
        }

        const file = join(root, '_redirects');
        const current = (await readFile(file, 'utf8')).trimEnd();
        await writeFile(file, `${current}\n\n# Idiomas: generado al construir la web\n${rules.join('\n')}\n`);
        logger.info(`${untranslated} páginas sin traducir redirigidas`);
      },
    },
  };
}
