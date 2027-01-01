// Add only real, publicly visible Google reviews. Keep the quote in its original language.
// Author: initials only, never the name (personal data; see /legal/politica-privacidad/#resenas).
// The legal notice guarantees that these reviews come from real customers: check it before adding one.
export type Testimonial = {
  quote: string;
  author: string;
  rating: 1 | 2 | 3 | 4 | 5;
};

/** Pestaña de reseñas de la ficha. */
export const googleReviewsUrl =
  'https://www.google.com/maps/place//data=!4m4!3m3!1s0xd62038cb02e8f9f:0xd21af1c4fadd67f!9m1!1b1';

export const testimonials: Testimonial[] = [
  {
    author: 'E. P.',
    rating: 5,
    quote: 'Muy contenta con el trabajo realizado. Equipo súper puntual, profesional y muy cuidadoso con todos los detalles. El suelo ha quedado impecable, con un acabado brillante y como nuevo. Además, dejó todo limpio al terminar, lo cual se agradece mucho. Sin duda, lo recomendaría y volvería a contar con ellos en el futuro. Comparto un par de imágenes del antes y el después. Una auténtica maravilla. Un 10 de 10. Gracias!!',
  },
  {
    author: 'L. S.',
    rating: 5,
    quote: 'Estuvieron en casa haciendo un gran trabajo Guillermo y Andrés, profesionales, amables, tranquilos y siempre al detalle, ha quedado todo increíble, cristales, y todo lo que acompaña a ellos, gracias de verdad, nos vemos próximamente.',
  },
  {
    author: 'M. S. J.',
    rating: 5,
    quote: 'Trabajo espectacular por parte de Aitor y Guillermo en Apartamentos Benidorm Levante. Nos quedo precioso el suelo y estaba bastante mal la verdad que el buen hacer y profesionalodad de estos chicos nos dejo muy sorprendidos sin duda',
  },
];
