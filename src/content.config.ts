import { defineCollection, z } from "astro:content";
import { localeList, type ServicesCollection, type TrabajosCollection } from "./i18n/locales";

const servicesSchema = z.object({
  order: z.number().optional(),
  navItem: z.string(),
  title: z.string(),
  h1: z.string(),
  subtitle: z.string(),
  description: z.string(),
  headerImage: z.union([
    z.string(),
    z.object({ src: z.string(), alt: z.string().optional() }),
  ]),
  features: z.array(z.string()),
  gallery: z.array(
    z.union([
      z.string(),
      z.object({ src: z.string(), alt: z.string().optional() }),
    ]),
  ),
  parallaxImage: z.union([
    z.string(),
    z.object({ src: z.string(), alt: z.string().optional() }),
  ]),
  slogan: z.string(),
  faqs: z.array(z.object({ question: z.string(), answer: z.string() })),
});

const trabajosSchema = z.object({
  title: z.string(),
  h1: z.string(),
  description: z.string(),
  date: z.coerce.date(),
  city: z.string(),
  location: z.string().optional(),
  lat: z.number().optional(),
  lng: z.number().optional(),
  service: z.string(),
  serviceLabel: z.string(),
  coverImage: z.object({ src: z.string(), alt: z.string() }),
  gallery: z.array(z.object({
    src: z.string(),
    alt: z.string(),
    phase: z.string().optional(),
  })).optional(),
  videoUrl: z.string().optional(),
  tags: z.array(z.string()).optional(),
});

const makeServices = () => defineCollection({ type: "content", schema: servicesSchema });
const makeTrabajo  = () => defineCollection({ type: "content", schema: trabajosSchema });

type CollectionsMap = Record<ServicesCollection, ReturnType<typeof makeServices>> &
  Record<TrabajosCollection, ReturnType<typeof makeTrabajo>>;

const generated = {} as CollectionsMap;
for (const locale of localeList) {
  generated[locale.servicesCollection] = makeServices();
  generated[locale.trabajosCollection] = makeTrabajo();
}

export const collections = generated;
