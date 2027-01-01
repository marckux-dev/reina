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
    label: {
      es: 'Pulido de suelos en Benidorm',
      en: 'Floor polishing in Benidorm',
      ru: 'Полировка полов в Бенидорме',
      nl: 'Vloeren polijsten in Benidorm',
      de: 'Böden polieren in Benidorm',
      no: 'Gulvpolering i Benidorm',
    },
    inline: {
      es: 'pulido de suelos en Benidorm',
      en: 'floor polishing in Benidorm',
      ru: 'полировки полов в Бенидорме',
      nl: 'vloeren polijsten in Benidorm',
      de: 'Bodenpolieren in Benidorm',
      no: 'gulvpolering i Benidorm',
    },
  },
  {
    slug: 'pulido-suelos-altea',
    city: 'Altea',
    service: 'pulido-cristalizado-superficies',
    label: {
      es: 'Pulido de suelos en Altea',
      en: 'Floor polishing in Altea',
      ru: 'Полировка полов в Альтее',
      nl: 'Vloeren polijsten in Altea',
      de: 'Böden polieren in Altea',
      no: 'Gulvpolering i Altea',
    },
    inline: {
      es: 'pulido de suelos en Altea',
      en: 'floor polishing in Altea',
      ru: 'полировки полов в Альтее',
      nl: 'vloeren polijsten in Altea',
      de: 'Bodenpolieren in Altea',
      no: 'gulvpolering i Altea',
    },
  },
  {
    slug: 'limpieza-cristales-benidorm',
    city: 'Benidorm',
    service: 'limpieza-cristales',
    label: {
      es: 'Limpieza de cristales en Benidorm',
      en: 'Window cleaning in Benidorm',
      ru: 'Мытьё окон в Бенидорме',
      nl: 'Glasbewassing in Benidorm',
      de: 'Glasreinigung in Benidorm',
      no: 'Vinduspuss i Benidorm',
    },
    inline: {
      es: 'limpieza de cristales en Benidorm',
      en: 'window cleaning in Benidorm',
      ru: 'мытья окон в Бенидорме',
      nl: 'glasbewassing in Benidorm',
      de: 'Glasreinigung in Benidorm',
      no: 'vinduspuss i Benidorm',
    },
  },
  {
    slug: 'limpieza-industrial-benidorm',
    city: 'Benidorm',
    service: 'limpieza-industrial',
    label: {
      es: 'Limpieza industrial en Benidorm',
      en: 'Industrial cleaning in Benidorm',
      ru: 'Промышленная уборка в Бенидорме',
      nl: 'Industriële reiniging in Benidorm',
      de: 'Industriereinigung in Benidorm',
      no: 'Industrirengjøring i Benidorm',
    },
    inline: {
      es: 'limpieza industrial en Benidorm',
      en: 'industrial cleaning in Benidorm',
      ru: 'промышленной уборки в Бенидорме',
      nl: 'industriële reiniging in Benidorm',
      de: 'Industriereinigung in Benidorm',
      no: 'industrirengjøring i Benidorm',
    },
  },
];

export function findLocalLanding(city: string, service: string): LocalLanding | undefined {
  return localLandings.find(l => l.city === city && l.service === service);
}
