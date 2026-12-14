import type { Language } from '../i18n/ui';

/**
 * Landings locales (ciudad + servicio). Existen en los tres idiomas con la misma
 * ruta: /<slug>/, /en/<slug>/ y /ru/<slug>/.
 * `city` y `service` coinciden con el frontmatter de la colección `trabajos` (español):
 * los trabajos con esa ciudad y ese servicio enlazan a la landing.
 */
export interface LocalLanding {
  slug: string;
  city: string;
  service: string;
  /** Título de la landing (tarjetas, menús). */
  label: Record<Language, string>;
  /** Texto del enlace dentro de una frase (en ruso, en genitivo: «об услуге …»). */
  inline: Record<Language, string>;
}

export const localLandings: LocalLanding[] = [
  {
    slug: 'pulido-suelos-benidorm',
    city: 'Benidorm',
    service: 'pulido-cristalizado-superficies',
    label: { es: 'Pulido de suelos en Benidorm', en: 'Floor polishing in Benidorm', ru: 'Полировка полов в Бенидорме' },
    inline: { es: 'pulido de suelos en Benidorm', en: 'floor polishing in Benidorm', ru: 'полировки полов в Бенидорме' },
  },
  {
    slug: 'pulido-suelos-altea',
    city: 'Altea',
    service: 'pulido-cristalizado-superficies',
    label: { es: 'Pulido de suelos en Altea', en: 'Floor polishing in Altea', ru: 'Полировка полов в Альтее' },
    inline: { es: 'pulido de suelos en Altea', en: 'floor polishing in Altea', ru: 'полировки полов в Альтее' },
  },
  {
    slug: 'limpieza-cristales-benidorm',
    city: 'Benidorm',
    service: 'limpieza-cristales',
    label: { es: 'Limpieza de cristales en Benidorm', en: 'Window cleaning in Benidorm', ru: 'Мытьё окон в Бенидорме' },
    inline: { es: 'limpieza de cristales en Benidorm', en: 'window cleaning in Benidorm', ru: 'мытья окон в Бенидорме' },
  },
  {
    slug: 'limpieza-industrial-benidorm',
    city: 'Benidorm',
    service: 'limpieza-industrial',
    label: { es: 'Limpieza industrial en Benidorm', en: 'Industrial cleaning in Benidorm', ru: 'Промышленная уборка в Бенидорме' },
    inline: { es: 'limpieza industrial en Benidorm', en: 'industrial cleaning in Benidorm', ru: 'промышленной уборки в Бенидорме' },
  },
];

export function findLocalLanding(city: string, service: string): LocalLanding | undefined {
  return localLandings.find(l => l.city === city && l.service === service);
}
