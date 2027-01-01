import { defaultLang, localeList, type Language, type LocalizedLanguage } from './locales';

export { defaultLang };
export type { Language, LocalizedLanguage };

export const languages = Object.fromEntries(
  localeList.map(l => [l.code, { label: l.name, flag: l.flag, shortLabel: l.shortLabel }])
) as Record<Language, { label: string; flag: string; shortLabel: string }>;

export const ui = {
  es: {
    // Navegación
    'nav.home':     'Inicio',
    'nav.about':    'Sobre Nosotros',
    'nav.services': 'Servicios',
    'nav.works':    'Trabajos',
    'nav.contact':  'Contacto',

    // Footer
    'footer.services':    'Servicios',
    'footer.legal':       'Información Legal',
    'footer.privacy':     'Política de privacidad',
    'footer.cookies':     'Política de cookies',
    'footer.legalNotice': 'Aviso legal',
    'footer.contact':     'Contacto',
    'footer.address':     'Dirección:',

    // Componentes de servicio
    'features.title': 'Ofrecemos',
    'features.cta':   'Pide presupuesto',
    'parallax.cta':   'Contáctanos',
    'image.of':       'Imagen de',

    // FAQs
    'faq.title':  'Preguntas Frecuentes',
    'faq.button': 'Pregúntanos',

    // Open Graph
    'og.imageAlt': 'Reina Multiservicios — Limpieza industrial y tratamientos de suelos en Alicante',

    // Cookie banner
    'cookie.text':     'Utilizamos cookies analíticas para mejorar nuestro servicio y analizar el uso del sitio web. Puedes aceptarlas o rechazarlas.',
    'cookie.moreInfo': 'Más información',
    'cookie.reject':   'Rechazar',
    'cookie.accept':   'Aceptar',

    // Botón flotante de WhatsApp
    'whatsapp.aria':    'Escríbenos por WhatsApp',
    'whatsapp.label':   'WhatsApp',
    'whatsapp.message': 'Hola, me gustaría solicitar información / presupuesto.',

    // Accesibilidad y metadatos compartidos
    'meta.defaultDescription': 'Empresa de limpieza industrial, pulidos y tratamientos de superficies en Alicante y Costa Blanca. Más de 30 años de experiencia. Presupuesto gratuito.',
    'aria.instagram':          'Instagram de Reina Multiservicios',
    'aria.openMenu':           'Abrir menú de navegación',
    'aria.closeMenu':          'Cerrar menú de navegación',
    'aria.languageSelector':   'Seleccionar idioma',
    'breadcrumb.aria':         'Ruta de navegación',
    'gallery.altPrefix':       'Galería de',
    'video.title':             'Instagram Reel de Reina Multiservicios',
    'phone.alt':               'Teléfono',
    'form.honeypot':           'No rellenar:',
    'legal.inSpanish':         '',
    'seo.disambiguating':      'Reina Multiservicios Costablanca S.L. se constituyó en 2017 y continúa una actividad de pulido de suelos, cristalizado y limpieza que su equipo desarrolla en la Costa Blanca desde hace más de 30 años.',
    'seo.country':             'España',
  },
  en: {
    'nav.home':     'Home',
    'nav.about':    'About Us',
    'nav.services': 'Services',
    'nav.works':    'Works',
    'nav.contact':  'Contact',

    'footer.services':    'Services',
    'footer.legal':       'Legal Information',
    'footer.privacy':     'Privacy Policy',
    'footer.cookies':     'Cookie Policy',
    'footer.legalNotice': 'Legal Notice',
    'footer.contact':     'Contact',
    'footer.address':     'Address:',

    'features.title': 'We Offer',
    'features.cta':   'Request a quote',
    'parallax.cta':   'Contact us',
    'image.of':       'Image of',

    'faq.title':  'Frequently Asked Questions',
    'faq.button': 'Ask us',

    'og.imageAlt': 'Reina Multiservicios — Industrial cleaning and floor treatments in Alicante',

    'cookie.text':     'We use analytical cookies to improve our service and analyse website usage. You can accept or reject them.',
    'cookie.moreInfo': 'More information',
    'cookie.reject':   'Reject',
    'cookie.accept':   'Accept',

    'whatsapp.aria':    'Message us on WhatsApp',
    'whatsapp.label':   'WhatsApp',
    'whatsapp.message': 'Hello, I would like to request information / a quote.',

    'meta.defaultDescription': 'Industrial cleaning, floor polishing and surface treatments company in Alicante and the Costa Blanca. Over 30 years of experience. Free quote.',
    'aria.instagram':          'Reina Multiservicios on Instagram',
    'aria.openMenu':           'Open navigation menu',
    'aria.closeMenu':          'Close navigation menu',
    'aria.languageSelector':   'Select language',
    'breadcrumb.aria':         'Breadcrumb',
    'gallery.altPrefix':       'Gallery of',
    'video.title':             'Reina Multiservicios Instagram Reel',
    'phone.alt':               'Phone',
    'form.honeypot':           'Leave blank:',
    'legal.inSpanish':         '(in Spanish)',
    'seo.disambiguating':      'Reina Multiservicios Costablanca S.L. was founded in 2017 and continues the floor polishing, crystallising and cleaning work carried out by its team on the Costa Blanca for over 30 years.',
    'seo.country':             'Spain',
  },
  ru: {
    'nav.home':     'Главная',
    'nav.about':    'О нас',
    'nav.services': 'Услуги',
    'nav.works':    'Работы',
    'nav.contact':  'Контакты',

    'footer.services':    'Услуги',
    'footer.legal':       'Правовая информация',
    'footer.privacy':     'Политика конфиденциальности',
    'footer.cookies':     'Политика cookies',
    'footer.legalNotice': 'Правовое уведомление',
    'footer.contact':     'Контакты',
    'footer.address':     'Адрес:',

    'features.title': 'Предлагаем',
    'features.cta':   'Запросить смету',
    'parallax.cta':   'Связаться с нами',
    'image.of':       'Фото',

    'faq.title':  'Часто задаваемые вопросы',
    'faq.button': 'Задать вопрос',

    'og.imageAlt': 'Reina Multiservicios — Промышленная уборка и обработка полов в Аликанте',

    'cookie.text':     'Мы используем аналитические файлы cookie для улучшения нашего сервиса и анализа использования сайта. Вы можете принять или отклонить их.',
    'cookie.moreInfo': 'Подробнее',
    'cookie.reject':   'Отклонить',
    'cookie.accept':   'Принять',

    'whatsapp.aria':    'Написать нам в WhatsApp',
    'whatsapp.label':   'WhatsApp',
    'whatsapp.message': 'Здравствуйте, я хотел бы запросить информацию / смету.',

    'meta.defaultDescription': 'Компания промышленной уборки, полировки полов и обработки поверхностей в Аликанте и Коста-Бланке. Более 30 лет опыта. Бесплатная смета.',
    'aria.instagram':          'Instagram компании Reina Multiservicios',
    'aria.openMenu':           'Открыть меню навигации',
    'aria.closeMenu':          'Закрыть меню навигации',
    'aria.languageSelector':   'Выбрать язык',
    'breadcrumb.aria':         'Навигационная цепочка',
    'gallery.altPrefix':       'Галерея:',
    'video.title':             'Instagram Reel компании Reina Multiservicios',
    'phone.alt':               'Телефон',
    'form.honeypot':           'Не заполняйте:',
    'legal.inSpanish':         '(на испанском)',
    'seo.disambiguating':      'Компания Reina Multiservicios Costablanca S.L. основана в 2017 году и продолжает деятельность по полировке, кристаллизации полов и уборке, которую её команда ведёт на Коста-Бланке уже более 30 лет.',
    'seo.country':             'Испания',
  },
  nl: {
    'nav.home':     'Home',
    'nav.about':    'Over ons',
    'nav.services': 'Diensten',
    'nav.works':    'Projecten',
    'nav.contact':  'Contact',

    'footer.services':    'Diensten',
    'footer.legal':       'Juridische informatie',
    'footer.privacy':     'Privacybeleid',
    'footer.cookies':     'Cookiebeleid',
    'footer.legalNotice': 'Juridische kennisgeving',
    'footer.contact':     'Contact',
    'footer.address':     'Adres:',

    'features.title': 'Wij bieden',
    'features.cta':   'Offerte aanvragen',
    'parallax.cta':   'Neem contact op',
    'image.of':       'Afbeelding van',

    'faq.title':  'Veelgestelde vragen',
    'faq.button': 'Stel uw vraag',

    'og.imageAlt': 'Reina Multiservicios — Industriële reiniging en vloerbehandelingen in Alicante',

    'cookie.text':     'Wij gebruiken analytische cookies om onze dienstverlening te verbeteren en het gebruik van de website te analyseren. U kunt ze accepteren of weigeren.',
    'cookie.moreInfo': 'Meer informatie',
    'cookie.reject':   'Weigeren',
    'cookie.accept':   'Accepteren',

    'whatsapp.aria':    'Stuur ons een WhatsApp-bericht',
    'whatsapp.label':   'WhatsApp',
    'whatsapp.message': 'Hallo, ik wil graag informatie / een vrijblijvende offerte aanvragen.',

    'meta.defaultDescription': 'Bedrijf voor industriële reiniging, vloeren polijsten en oppervlaktebehandelingen in Alicante en aan de Costa Blanca. Ruim 30 jaar ervaring. Vrijblijvende offerte.',
    'aria.instagram':          'Reina Multiservicios op Instagram',
    'aria.openMenu':           'Navigatiemenu openen',
    'aria.closeMenu':          'Navigatiemenu sluiten',
    'aria.languageSelector':   'Taal kiezen',
    'breadcrumb.aria':         'Kruimelpad',
    'gallery.altPrefix':       'Galerij van',
    'video.title':             'Instagram Reel van Reina Multiservicios',
    'phone.alt':               'Telefoon',
    'form.honeypot':           'Niet invullen:',
    'legal.inSpanish':         '(in het Spaans)',
    'seo.disambiguating':      'Reina Multiservicios Costablanca S.L. werd opgericht in 2017 en zet het werk in vloeren polijsten, kristalliseren en specialistische reiniging voort dat het team al ruim 30 jaar aan de Costa Blanca uitvoert.',
    'seo.country':             'Spanje',
  },
  de: {
    'nav.home':     'Startseite',
    'nav.about':    'Über uns',
    'nav.services': 'Leistungen',
    'nav.works':    'Referenzen',
    'nav.contact':  'Kontakt',

    'footer.services':    'Leistungen',
    'footer.legal':       'Rechtliches',
    'footer.privacy':     'Datenschutz',
    'footer.cookies':     'Cookie-Richtlinie',
    'footer.legalNotice': 'Impressum',
    'footer.contact':     'Kontakt',
    'footer.address':     'Adresse:',

    'features.title': 'Wir bieten',
    'features.cta':   'Angebot anfordern',
    'parallax.cta':   'Kontakt aufnehmen',
    'image.of':       'Bild von',

    'faq.title':  'Häufig gestellte Fragen',
    'faq.button': 'Frage stellen',

    'og.imageAlt': 'Reina Multiservicios — Industriereinigung und Bodenbehandlung in Alicante',

    'cookie.text':     'Wir verwenden Analyse-Cookies, um unseren Service zu verbessern und die Nutzung der Website auszuwerten. Sie können sie akzeptieren oder ablehnen.',
    'cookie.moreInfo': 'Mehr Informationen',
    'cookie.reject':   'Ablehnen',
    'cookie.accept':   'Akzeptieren',

    'whatsapp.aria':    'Per WhatsApp schreiben',
    'whatsapp.label':   'WhatsApp',
    'whatsapp.message': 'Hallo, ich möchte gerne Informationen / ein unverbindliches Angebot anfordern.',

    'meta.defaultDescription': 'Fachbetrieb für Industriereinigung, Bodenpolieren und Oberflächenbehandlungen in Alicante und an der Costa Blanca. Über 30 Jahre Erfahrung. Kostenloses Angebot.',
    'aria.instagram':          'Reina Multiservicios auf Instagram',
    'aria.openMenu':           'Navigationsmenü öffnen',
    'aria.closeMenu':          'Navigationsmenü schließen',
    'aria.languageSelector':   'Sprache wählen',
    'breadcrumb.aria':         'Brotkrümelnavigation',
    'gallery.altPrefix':       'Galerie:',
    'video.title':             'Instagram Reel von Reina Multiservicios',
    'phone.alt':               'Telefon',
    'form.honeypot':           'Nicht ausfüllen:',
    'legal.inSpanish':         '(auf Spanisch)',
    'seo.disambiguating':      'Die Reina Multiservicios Costablanca S.L. wurde 2017 gegründet und führt die Tätigkeit in den Bereichen Bodenpolieren, Kristallisation und Reinigung fort, die ihr Team seit über 30 Jahren an der Costa Blanca ausübt.',
    'seo.country':             'Spanien',
  },
  no: {
    'nav.home':     'Hjem',
    'nav.about':    'Om oss',
    'nav.services': 'Tjenester',
    'nav.works':    'Prosjekter',
    'nav.contact':  'Kontakt',

    'footer.services':    'Tjenester',
    'footer.legal':       'Juridisk informasjon',
    'footer.privacy':     'Personvern',
    'footer.cookies':     'Informasjonskapsler',
    'footer.legalNotice': 'Juridisk merknad',
    'footer.contact':     'Kontakt',
    'footer.address':     'Adresse:',

    'features.title': 'Vi tilbyr',
    'features.cta':   'Be om tilbud',
    'parallax.cta':   'Kontakt oss',
    'image.of':       'Bilde av',

    'faq.title':  'Ofte stilte spørsmål',
    'faq.button': 'Spør oss',

    'og.imageAlt': 'Reina Multiservicios — Industrirengjøring og gulvbehandling i Alicante',

    'cookie.text':     'Vi bruker analytiske informasjonskapsler for å forbedre tjenesten vår og analysere bruken av nettstedet. Du kan godta eller avvise dem.',
    'cookie.moreInfo': 'Mer informasjon',
    'cookie.reject':   'Avvis',
    'cookie.accept':   'Godta',

    'whatsapp.aria':    'Send oss en melding på WhatsApp',
    'whatsapp.label':   'WhatsApp',
    'whatsapp.message': 'Hei, jeg ønsker gjerne informasjon / et uforpliktende tilbud.',

    'meta.defaultDescription': 'Selskap for industrirengjøring, gulvpolering og overflatebehandling i Alicante og på Costa Blanca. Over 30 års erfaring. Gratis tilbud.',
    'aria.instagram':          'Reina Multiservicios på Instagram',
    'aria.openMenu':           'Åpne navigasjonsmeny',
    'aria.closeMenu':          'Lukk navigasjonsmeny',
    'aria.languageSelector':   'Velg språk',
    'breadcrumb.aria':         'Brødsmulesti',
    'gallery.altPrefix':       'Galleri for',
    'video.title':             'Instagram Reel fra Reina Multiservicios',
    'phone.alt':               'Telefon',
    'form.honeypot':           'La stå tomt:',
    'legal.inSpanish':         '(på spansk)',
    'seo.disambiguating':      'Reina Multiservicios Costablanca S.L. ble stiftet i 2017 og viderefører arbeidet med gulvpolering, krystallisering og rengjøring som teamet har utført på Costa Blanca i over 30 år.',
    'seo.country':             'Spania',
  },
} satisfies Record<Language, Record<string, string>>;

export type UiKey = keyof (typeof ui)[typeof defaultLang];

export function useTranslations(lang: Language) {
  const dict = ui[lang];
  if (!dict) {
    throw new Error(`Missing UI translations for locale "${lang}" in src/i18n/ui.ts.`);
  }
  return function t(key: UiKey): string {
    const value = dict[key];
    if (value === undefined) {
      throw new Error(`Missing UI translation key "${key}" for locale "${lang}" in src/i18n/ui.ts.`);
    }
    return value;
  };
}
