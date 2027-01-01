import type { Language } from '../i18n/locales';

export interface FaqItem {
  question: string;
  answer: string;
}

export const homeFaqs: FaqItem[] = [
  { question: "¿Trabajan tanto para empresas como para particulares?", answer: "Sí. Prestamos servicios a industrias, hoteles, empresas, comercios, comunidades, oficinas y también a clientes particulares que necesiten tratamientos profesionales en su hogar." },
  { question: "¿Qué productos y maquinaria utilizan en sus tratamientos?", answer: "Utilizamos maquinaria profesional de última generación y productos específicos para cada tipo de superficie, garantizando resultados de calidad, óptimos y duraderos." },
  { question: "¿Los productos que usan son seguros y respetuosos con el medio ambiente?", answer: "Sí. Empleamos productos homologados, sin comprometer la calidad ni la seguridad del entorno." },
  { question: "¿Pueden trabajar en instalaciones que permanecen operativas?", answer: "Sí. Nos coordinamos con el cliente para minimizar interrupciones, trabajando por zonas o en horarios que permitan mantener la actividad." },
  { question: "¿Tienen experiencia en limpieza de naves, fábricas o almacenes?", answer: "Contamos con amplia experiencia en entornos industriales, aplicando protocolos específicos según cada tipo de instalación." },
  { question: "¿Cómo solicito un presupuesto?", answer: "Puedes contactarnos por teléfono, formulario web o correo electrónico. Te pediremos algunos detalles y, si es necesario, realizaremos una visita técnica para valorar su caso en concreto." },
  { question: "¿Los presupuestos son gratuitos y sin compromiso?", answer: "Sí. Todos nuestros presupuestos y visitas de valoración son totalmente gratuitos." },
  { question: "¿Trabajan con tarifas por metro cuadrado o por tipo de servicio?", answer: "Depende del servicio. Algunos trabajos se presupuestan por metro cuadrado y otros según complejidad, maquinaria requerida o tiempo de ejecución." },
  { question: "¿Ofrecen contratos de mantenimiento periódico?", answer: "Sí. Diseñamos planes de mantenimiento adaptados a las necesidades de cada empresa y cliente." },
  { question: "¿Tienen opciones de urgencia o servicio rápido?", answer: "Ofrecemos servicios urgentes según disponibilidad. Te confirmaremos tiempos al solicitarlo." },
  { question: "¿Es necesario desalojar el área antes del servicio?", answer: "No, nos adaptamos a cada caso dependiendo del proceso que requiera el trabajo. Podemos coordinar zonas de trabajo para evitar detener la actividad." },
  { question: "¿Trabajan fuera del horario laboral para evitar interrupciones?", answer: "Sí. Ofrecemos servicios nocturnos, fines de semana y horarios especiales." },
  { question: "¿Ofrecen garantía en los trabajos realizados?", answer: "Sí. Todos nuestros trabajos cuentan con una garantía de calidad que cubre defectos de aplicación o acabado." },
];

export const homeFaqsEn: FaqItem[] = [
  { question: "Do you work for both businesses and private clients?", answer: "Yes. We provide services to industries, hotels, businesses, shops, residents' associations, offices and private clients who need professional treatments in their homes." },
  { question: "What products and machinery do you use in your treatments?", answer: "We use state-of-the-art professional machinery and products specific to each type of surface, guaranteeing optimal, lasting, high-quality results." },
  { question: "Are the products you use safe and environmentally friendly?", answer: "Yes. We use approved products without compromising quality or environmental safety." },
  { question: "Can you work in facilities that remain operational?", answer: "Yes. We coordinate with the client to minimise disruptions, working by zones or at times that allow the activity to continue." },
  { question: "Do you have experience cleaning warehouses, factories or storage facilities?", answer: "We have extensive experience in industrial environments, applying specific protocols for each type of installation." },
  { question: "How do I request a quote?", answer: "You can contact us by phone, web form or email. We will ask for some details and, if necessary, carry out a site visit to assess your specific case." },
  { question: "Are quotes free and without obligation?", answer: "Yes. All our quotes and assessment visits are completely free of charge." },
  { question: "Do you charge per square metre or per type of service?", answer: "It depends on the service. Some jobs are quoted per square metre and others according to complexity, machinery required or execution time." },
  { question: "Do you offer periodic maintenance contracts?", answer: "Yes. We design maintenance plans tailored to the needs of each company and client." },
  { question: "Do you offer urgent or fast-response services?", answer: "We offer urgent services subject to availability. We will confirm timings when you request it." },
  { question: "Is it necessary to vacate the area before the service?", answer: "No, we adapt to each situation depending on the work required. We can coordinate work zones to avoid stopping the activity." },
  { question: "Do you work outside business hours to avoid disruptions?", answer: "Yes. We offer evening, weekend and special-hours services." },
  { question: "Do you offer a guarantee on the work carried out?", answer: "Yes. All our work comes with a quality guarantee covering application or finish defects." },
];

export const homeFaqsRu: FaqItem[] = [
  { question: "Вы работаете как с компаниями, так и с частными клиентами?", answer: "Да. Мы оказываем услуги промышленным предприятиям, отелям, компаниям, магазинам, жилым комплексам, офисам и частным клиентам, которым нужна профессиональная обработка в их домах." },
  { question: "Какое оборудование и продукты вы используете?", answer: "Мы используем современную профессиональную технику и продукты, специфические для каждого типа поверхности, гарантируя качественные, оптимальные и долговечные результаты." },
  { question: "Безопасны ли используемые вами продукты для окружающей среды?", answer: "Да. Мы применяем сертифицированные продукты, не жертвуя качеством и безопасностью окружающей среды." },
  { question: "Можете ли вы работать на объектах, продолжающих функционировать?", answer: "Да. Мы координируемся с клиентом для минимизации помех, работая по зонам или в часы, позволяющие сохранить деятельность." },
  { question: "Есть ли у вас опыт уборки складов, заводов или хранилищ?", answer: "У нас большой опыт работы в промышленных условиях с применением специфических протоколов для каждого типа объекта." },
  { question: "Как запросить смету?", answer: "Вы можете связаться с нами по телефону, через веб-форму или электронную почту. Мы уточним детали и при необходимости выедем на объект для оценки вашего конкретного случая." },
  { question: "Сметы бесплатны и без обязательств?", answer: "Да. Все наши сметы и оценочные визиты полностью бесплатны." },
  { question: "Вы работаете по тарифам за квадратный метр или по типу услуги?", answer: "Зависит от услуги. Некоторые работы оцениваются по квадратным метрам, другие — в зависимости от сложности, необходимой техники или времени выполнения." },
  { question: "Предлагаете ли вы договоры на периодическое обслуживание?", answer: "Да. Мы разрабатываем планы обслуживания, адаптированные к потребностям каждой компании и клиента." },
  { question: "Есть ли у вас варианты срочного или быстрого обслуживания?", answer: "Мы предлагаем срочные услуги по возможности и в зависимости от загруженности. Сроки подтвердим при запросе." },
  { question: "Нужно ли освобождать зону перед проведением работ?", answer: "Нет, мы адаптируемся к каждому случаю в зависимости от требуемого процесса. Можем координировать рабочие зоны во избежание остановки деятельности." },
  { question: "Работаете ли вы в нерабочее время для предотвращения помех?", answer: "Да. Мы предлагаем работу в вечернее время, по выходным и в согласованное нестандартное время." },
  { question: "Предоставляете ли вы гарантию на выполненные работы?", answer: "Да. Все наши работы сопровождаются гарантией качества, покрывающей дефекты работ или покрытия." },
];

export const homeFaqsNl: FaqItem[] = [
  { question: "Werkt u zowel voor bedrijven als voor particulieren?", answer: "Ja. Wij verlenen diensten aan industriële bedrijven, hotels, ondernemingen, winkels, appartementencomplexen en VvE's, kantoren en particulieren die een professionele behandeling in hun woning nodig hebben." },
  { question: "Welke producten en machines gebruikt u bij uw behandelingen?", answer: "Wij werken met moderne professionele machines en specifieke producten voor elk type oppervlak, voor optimale, duurzame en hoogwaardige resultaten." },
  { question: "Zijn de producten veilig en milieuvriendelijk?", answer: "Ja. Wij gebruiken gecertificeerde producten zonder in te leveren op kwaliteit of veiligheid voor mens en omgeving." },
  { question: "Kunt u werken in panden die in gebruik blijven?", answer: "Ja. Wij stemmen de planning met u af om overlast tot een minimum te beperken, door in zones of op aangepaste tijden te werken." },
  { question: "Heeft u ervaring met het reinigen van bedrijfshallen, fabrieken en magazijnen?", answer: "Wij hebben ruime ervaring in industriële omgevingen en passen specifieke protocollen toe per type installatie." },
  { question: "Hoe vraag ik een offerte aan?", answer: "U kunt contact opnemen per telefoon, via het webformulier of per e-mail. Wij vragen enkele gegevens en plannen zo nodig een inspectie op locatie om uw situatie te beoordelen." },
  { question: "Zijn offertes gratis en vrijblijvend?", answer: "Ja. Al onze offertes en inspecties op locatie zijn volledig gratis en vrijblijvend." },
  { question: "Werkt u met prijzen per vierkante meter of per type dienst?", answer: "Dat hangt af van de dienst. Sommige werkzaamheden worden per vierkante meter berekend, andere op basis van complexiteit, benodigde machines of werktijd." },
  { question: "Biedt u contracten voor periodiek onderhoud?", answer: "Ja. Wij stellen onderhoudsplannen op die aansluiten op de wensen van elk bedrijf en elke klant." },
  { question: "Heeft u mogelijkheden voor spoed- of snelle inzet?", answer: "Wij bieden spoeddiensten op basis van beschikbaarheid. Bij uw aanvraag bevestigen wij direct de mogelijke planning." },
  { question: "Moet de ruimte vooraf worden ontruimd?", answer: "Nee, wij passen ons aan elke situatie en het benodigde proces aan. We kunnen in zones werken zodat de activiteiten niet stil hoeven te liggen." },
  { question: "Werkt u buiten kantooruren om overlast te voorkomen?", answer: "Ja. Wij voeren ook werkzaamheden uit in de avonduren, in het weekend en op afgesproken tijden." },
  { question: "Geeft u garantie op het uitgevoerde werk?", answer: "Ja. Al onze werkzaamheden vallen onder een kwaliteitsgarantie die fouten in uitvoering of afwerking dekt." },
];

export const homeFaqsDe: FaqItem[] = [
  { question: "Arbeiten Sie sowohl für Unternehmen als auch für Privatkunden?", answer: "Ja. Wir betreuen Industriebetriebe, Hotels, Unternehmen, Ladengeschäfte, Eigentümergemeinschaften, Büros sowie Privatkunden, die eine professionelle Behandlung in ihrem Zuhause benötigen." },
  { question: "Welche Produkte und Maschinen setzen Sie bei Ihren Behandlungen ein?", answer: "Wir verwenden moderne Profimaschinen und speziell auf die jeweilige Oberfläche abgestimmte Produkte, um optimale, langlebige und hochwertige Ergebnisse zu gewährleisten." },
  { question: "Sind die verwendeten Produkte sicher und umweltfreundlich?", answer: "Ja. Wir setzen zugelassene Produkte ein, ohne Kompromisse bei Qualität oder Umweltschutz einzugehen." },
  { question: "Können Sie in laufenden Betrieben arbeiten?", answer: "Ja. Wir stimmen den Ablauf mit Ihnen ab, um Unterbrechungen zu minimieren, indem wir abschnittsweise oder zu geeigneten Zeiten arbeiten." },
  { question: "Haben Sie Erfahrung in der Reinigung von Hallen, Fabriken und Lagern?", answer: "Wir verfügen über umfassende Erfahrung im industriellen Umfeld und arbeiten nach spezifischen Protokollen für jede Anlagenart." },
  { question: "Wie fordere ich ein Angebot an?", answer: "Sie können uns telefonisch, über das Webformular oder per E-Mail kontaktieren. Wir klären einige Eckdaten und führen bei Bedarf eine Vor-Ort-Besichtigung durch." },
  { question: "Sind Angebote kostenlos und unverbindlich?", answer: "Ja. Alle unsere Angebote und Vor-Ort-Besichtigungen sind vollständig kostenlos und unverbindlich." },
  { question: "Berechnen Sie nach Quadratmetern oder nach Art der Leistung?", answer: "Das hängt von der Leistung ab. Einige Arbeiten werden pro Quadratmeter kalkuliert, andere nach Aufwand, erforderlicher Maschinentechnik oder Ausführungsdauer." },
  { question: "Bieten Sie Verträge für regelmäßige Unterhaltspflege an?", answer: "Ja. Wir erstellen individuelle Pflege- und Wartungspläne, abgestimmt auf die Anforderungen jedes Unternehmens und Kunden." },
  { question: "Bieten Sie Eil- oder Schnellservice an?", answer: "Wir bieten kurzfristige Einsätze je nach Verfügbarkeit. Die möglichen Termine bestätigen wir Ihnen bei Ihrer Anfrage." },
  { question: "Muss der Bereich vor Beginn der Arbeiten geräumt werden?", answer: "Nein, wir richten uns nach den Anforderungen des jeweiligen Verfahrens und können in Teilbereichen arbeiten, um den Betrieb nicht zu unterbrechen." },
  { question: "Arbeiten Sie auch außerhalb der Geschäftszeiten, um Störungen zu vermeiden?", answer: "Ja. Wir bieten Einsätze abends, am Wochenende sowie zu individuell vereinbarten Zeiten an." },
  { question: "Gibt es eine Garantie auf die ausgeführten Arbeiten?", answer: "Ja. Alle unsere Arbeiten sind durch eine Qualitätsgarantie abgedeckt, die Anwendungs- und Ausführungsfehler umfasst." },
];

export const homeFaqsNo: FaqItem[] = [
  { question: "Jobber dere for både bedrifter og privatkunder?", answer: "Ja. Vi leverer tjenester til industribedrifter, hoteller, næringslokaler, butikker, sameier og borettslag, kontorer og privatkunder som trenger profesjonell behandling hjemme." },
  { question: "Hvilke produkter og maskiner bruker dere i behandlingene?", answer: "Vi bruker moderne proffmaskiner og spesialprodukter tilpasset hver enkelt overflate, for optimale, slitesterke og varige resultater." },
  { question: "Er produktene dere bruker trygge og miljøvennlige?", answer: "Ja. Vi bruker godkjente produkter uten å gå på kompromiss med kvalitet eller sikkerhet for miljøet." },
  { question: "Kan dere jobbe i lokaler som er i daglig drift?", answer: "Ja. Vi tilpasser arbeidet i dialog med deg for å redusere forstyrrelser, enten sonevis eller på tider der driften kan fortsette." },
  { question: "Har dere erfaring med rengjøring av haller, fabrikker og lager?", answer: "Vi har bred erfaring fra industrimiljøer og følger egne rutiner og sikkerhetskrav for hver type anlegg." },
  { question: "Hvordan ber jeg om et tilbud?", answer: "Du kan kontakte oss på telefon, via kontaktskjemaet eller på e-post. Vi ber om noen detaljer, og ved behov avtaler vi en gratis befaring for å vurdere jobben." },
  { question: "Er tilbud og befaring gratis og uforpliktende?", answer: "Ja. Alle tilbud og befaringer er helt gratis og uforpliktende." },
  { question: "Priser dere per kvadratmeter eller per tjeneste?", answer: "Det avhenger av oppdraget. Noen jobber prises per kvadratmeter, andre ut fra kompleksitet, nødvendige maskiner og tidsbruk." },
  { question: "Tilbyr dere avtaler om regelmessig vedlikehold?", answer: "Ja. Vi lager vedlikeholdsplaner tilpasset behovene til hver bedrift og hver kunde." },
  { question: "Har dere mulighet for hasteoppdrag?", answer: "Vi tilbyr hasteoppdrag når kapasiteten tillater det. Vi bekrefter mulig tidspunkt når du tar kontakt." },
  { question: "Må området tømmes før dere starter?", answer: "Nei, vi tilpasser oss hvert enkelt tilfelle ut fra hvilken prosess som kreves. Vi kan dele opp arbeidet i soner for å unngå driftsstans." },
  { question: "Jobber dere utenom vanlig arbeidstid for å unngå forstyrrelser?", answer: "Ja. Vi kan utføre oppdrag på kveldstid, i helger og til avtalte tider." },
  { question: "Gir dere garanti på arbeidet som utføres?", answer: "Ja. Alle oppdrag omfattes av en kvalitetsgaranti som dekker feil i utførelse eller finish." },
];

export const homeFaqsByLang = {
  es: homeFaqs,
  en: homeFaqsEn,
  ru: homeFaqsRu,
  nl: homeFaqsNl,
  de: homeFaqsDe,
  no: homeFaqsNo,
} satisfies Record<Language, FaqItem[]>;
