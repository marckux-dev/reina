export const languages = {
  es: { label: 'Español', flag: '🇪🇸' },
  en: { label: 'English', flag: '🇬🇧' },
  ru: { label: 'Русский', flag: '🇷🇺' },
} as const;

export type Language = keyof typeof languages;

export const defaultLang = 'es' as const;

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
    'breadcrumb.aria':         'Ruta de navegación',
    'gallery.altPrefix':       'Galería de',
    'video.title':             'Instagram Reel de Reina Multiservicios',
    'phone.alt':               'Teléfono',
    'form.honeypot':           'No rellenar:',
    'legal.inSpanish':         '',
    'seo.disambiguating':      'Reina Multiservicios Costablanca S.L. se constituyó en 2017 y continúa una actividad de pulido de suelos, cristalizado y limpieza que su equipo desarrolla en la Costa Blanca desde hace más de 30 años.',
    'seo.country':             'España',
    'footer.mapsLang':         'es',
    'footer.mapsRegion':       'es',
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
    'breadcrumb.aria':         'Breadcrumb',
    'gallery.altPrefix':       'Gallery of',
    'video.title':             'Reina Multiservicios Instagram Reel',
    'phone.alt':               'Phone',
    'form.honeypot':           'Leave blank:',
    'legal.inSpanish':         '(in Spanish)',
    'seo.disambiguating':      'Reina Multiservicios Costablanca S.L. was founded in 2017 and continues the floor polishing, crystallising and cleaning work carried out by its team on the Costa Blanca for over 30 years.',
    'seo.country':             'Spain',
    'footer.mapsLang':         'en',
    'footer.mapsRegion':       'gb',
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
    'breadcrumb.aria':         'Навигационная цепочка',
    'gallery.altPrefix':       'Галерея:',
    'video.title':             'Instagram Reel компании Reina Multiservicios',
    'phone.alt':               'Телефон',
    'form.honeypot':           'Не заполняйте:',
    'legal.inSpanish':         '(на испанском)',
    'seo.disambiguating':      'Компания Reina Multiservicios Costablanca S.L. основана в 2017 году и продолжает деятельность по полировке, кристаллизации полов и уборке, которую её команда ведёт на Коста-Бланке уже более 30 лет.',
    'seo.country':             'Испания',
    'footer.mapsLang':         'ru',
    'footer.mapsRegion':       'ru',
  },
} satisfies Record<string, Record<string, string>>;

export function useTranslations(lang: Language) {
  return function t(key: keyof typeof ui[typeof defaultLang]): string {
    return ui[lang][key] ?? ui[defaultLang][key];
  }
}
