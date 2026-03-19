import type { PhotographerData } from "@/types/photographer";

export const photographer: PhotographerData = {
  name: "Jana Nováková",
  tagline: "Svatební & portrétní fotografie",
  siteUrl: "https://jananovakova.cz",

  heroImage: {
    src: "https://images.unsplash.com/photo-1519741497674-611481863552?w=2400&q=80",
    alt: "Svatební fotografie v přírodě",
    width: 2400,
    height: 1600,
  },

  about: {
    image: {
      src: "https://images.unsplash.com/photo-1554151228-14d9def656e4?w=800&q=80",
      alt: "Jana Nováková",
      width: 800,
      height: 1067,
    },
    bio: "Jsem Jana a fotím příběhy. Už 8 let zachycuji nejkrásnější momenty párů, rodin a jednotlivců. Věřím, že každý okamžik je jedinečný a zaslouží si být zachycen autenticky a s citem.\n\nMůj styl je přirozený, světelný a plný emocí. Nesnažím se vytvářet umělé pózy — místo toho hledám ty pravé, neplánované chvíle, které vám při pohledu na fotky vyvolají úsměv i za deset let.\n\nSídlím v Brně, ale ráda cestuju za vámi kamkoli po České republice i do zahraničí.",
    experience: "8 let zkušeností",
    eventsCount: "200+ svateb",
  },

  albums: [
    {
      slug: "svatby",
      title: "Svatby",
      description: "Příběhy lásky zachycené v tom nejkrásnějším světle",
      cover: {
        src: "https://images.unsplash.com/photo-1606800052052-a08af7148866?w=1200&q=80",
        alt: "Svatební fotografie",
        width: 1200,
        height: 1500,
      },
      photos: [
        { src: "https://images.unsplash.com/photo-1519741497674-611481863552?w=1600&q=80", alt: "Svatba 1", width: 1600, height: 1067 },
        { src: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=1600&q=80", alt: "Svatba 2", width: 1600, height: 1067 },
        { src: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=1600&q=80", alt: "Svatba 3", width: 1600, height: 2400 },
        { src: "https://images.unsplash.com/photo-1591604466107-ec97de577aff?w=1600&q=80", alt: "Svatba 4", width: 1600, height: 1067 },
        { src: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=1600&q=80", alt: "Svatba 5", width: 1600, height: 2400 },
        { src: "https://images.unsplash.com/photo-1520854221256-17451cc331bf?w=1600&q=80", alt: "Svatba 6", width: 1600, height: 1067 },
      ],
    },
    {
      slug: "portrety",
      title: "Portréty",
      description: "Osobnost zachycená v jednom okamžiku",
      cover: {
        src: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=1200&q=80",
        alt: "Portrétní fotografie",
        width: 1200,
        height: 1500,
      },
      photos: [
        { src: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=1600&q=80", alt: "Portrét 1", width: 1600, height: 2400 },
        { src: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=1600&q=80", alt: "Portrét 2", width: 1600, height: 2400 },
        { src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1600&q=80", alt: "Portrét 3", width: 1600, height: 1067 },
        { src: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=1600&q=80", alt: "Portrét 4", width: 1600, height: 2400 },
        { src: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=1600&q=80", alt: "Portrét 5", width: 1600, height: 2400 },
      ],
    },
    {
      slug: "krajiny",
      title: "Krajiny",
      description: "Kouzlo české i zahraniční přírody",
      cover: {
        src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80",
        alt: "Krajina",
        width: 1200,
        height: 1500,
      },
      photos: [
        { src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600&q=80", alt: "Krajina 1", width: 1600, height: 1067 },
        { src: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1600&q=80", alt: "Krajina 2", width: 1600, height: 1067 },
        { src: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1600&q=80", alt: "Krajina 3", width: 1600, height: 1067 },
        { src: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=1600&q=80", alt: "Krajina 4", width: 1600, height: 2400 },
      ],
    },
    {
      slug: "pary",
      title: "Páry",
      description: "Momenty plné lásky a spojení",
      cover: {
        src: "https://images.unsplash.com/photo-1529634597503-139d3726fed5?w=1200&q=80",
        alt: "Párová fotografie",
        width: 1200,
        height: 1500,
      },
      photos: [
        { src: "https://images.unsplash.com/photo-1529634597503-139d3726fed5?w=1600&q=80", alt: "Pár 1", width: 1600, height: 2400 },
        { src: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=1600&q=80", alt: "Pár 2", width: 1600, height: 1067 },
        { src: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=1600&q=80", alt: "Pár 3", width: 1600, height: 2400 },
        { src: "https://images.unsplash.com/photo-1543619542-cce68b08e555?w=1600&q=80", alt: "Pár 4", width: 1600, height: 1067 },
      ],
    },
  ],

  selectedWorks: [
    { src: "https://images.unsplash.com/photo-1519741497674-611481863552?w=1600&q=80", alt: "Vybraná práce 1", width: 1600, height: 1067 },
    { src: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=1600&q=80", alt: "Vybraná práce 2", width: 1600, height: 2400 },
    { src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600&q=80", alt: "Vybraná práce 3", width: 1600, height: 1067 },
    { src: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=1600&q=80", alt: "Vybraná práce 4", width: 1600, height: 2400 },
    { src: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=1600&q=80", alt: "Vybraná práce 5", width: 1600, height: 2400 },
    { src: "https://images.unsplash.com/photo-1529634597503-139d3726fed5?w=1600&q=80", alt: "Vybraná práce 6", width: 1600, height: 2400 },
    { src: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=1600&q=80", alt: "Vybraná práce 7", width: 1600, height: 1067 },
    { src: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1600&q=80", alt: "Vybraná práce 8", width: 1600, height: 1067 },
    { src: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=1600&q=80", alt: "Vybraná práce 9", width: 1600, height: 2400 },
    { src: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=1600&q=80", alt: "Vybraná práce 10", width: 1600, height: 1067 },
    { src: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=1600&q=80", alt: "Vybraná práce 11", width: 1600, height: 2400 },
    { src: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=1600&q=80", alt: "Vybraná práce 12", width: 1600, height: 2400 },
  ],

  testimonials: [
    {
      quote: "Jana nám zachytila ten nejkrásnější den přesně tak, jak jsme si ho představovali. Přirozené, emotivní a plné světla. Každá fotka nás vrátí zpět do toho okamžiku.",
      name: "Tereza & Martin",
      role: "Nevěsta a ženich",
      event: "Svatba, červen 2025",
    },
    {
      quote: "Profesionální přístup a neskutečný cit pro detail. Jana dokáže zachytit momenty, které byste sami přehlédli, ale pak jsou to ty nejcennější vzpomínky.",
      name: "Karolína Dvořáková",
      role: "Nevěsta",
      event: "Svatba, září 2024",
    },
    {
      quote: "Hledali jsme fotografku, která dokáže být nenápadná a přitom zachytit všechno důležité. Jana je přesně taková. Výsledek předčil naše očekávání.",
      name: "Petr & Lucie",
      role: "Novomanželé",
      event: "Svatba, květen 2025",
    },
  ],

  contact: {
    email: "jana@jananovakova.cz",
    phone: "+420 777 123 456",
    instagram: "https://instagram.com/jananovakova",
    facebook: "https://facebook.com/jananovakovafoto",
  },

  seo: {
    title: "Jana Nováková | Svatební & portrétní fotografie Brno",
    description: "Profesionální svatební a portrétní fotografka v Brně. Přirozený styl, plný emocí. 8 let zkušeností, 200+ svateb. Kontaktujte mě pro nezávaznou konzultaci.",
    keywords: ["svatební fotograf Brno", "portrétní fotografie", "fotografka Brno", "svatební fotografie"],
  },
};
