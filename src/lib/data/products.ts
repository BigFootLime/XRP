import { getDetailPenAssets, getPenColorAsset, penAssets } from "@/lib/utils/assets";
import type { Product, ProductColorOption } from "@/lib/types";

function createColorOptions(): ProductColorOption[] {
  return [
    {
      value: "silver",
      label: "Argent satiné",
      finish: "Brossage froid",
      assetPath: getPenColorAsset("silver"),
      surcharge: 0,
      swatch: "linear-gradient(135deg, #f1f3f5 0%, #acb5bd 100%)",
      textTone: "dark"
    },
    {
      value: "black",
      label: "Noir profond",
      finish: "Anodisation mate",
      assetPath: getPenColorAsset("black"),
      surcharge: 45,
      swatch: "linear-gradient(135deg, #24262b 0%, #08090b 100%)",
      textTone: "light"
    },
    {
      value: "gold",
      label: "Or mat",
      finish: "PVD champagne",
      assetPath: getPenColorAsset("gold"),
      surcharge: 120,
      swatch: "linear-gradient(135deg, #f7ebc4 0%, #b59452 100%)",
      textTone: "dark"
    }
  ];
}

const commonDetails = getDetailPenAssets();

export const products: Product[] = [
  {
    id: "pen-xrp-01",
    slug: "xrp-01",
    name: "XRP 01",
    shortName: "XRP 01",
    tagline: "L'instrument d'écriture signature pensé comme une pièce d'ingénierie calme.",
    excerpt:
      "Un stylo d'équilibre, taillé pour une présence discrète, une glisse stable et une personnalisation sobre.",
    seoTitle: "XRP 01, stylo personnalisable de précision",
    seoDescription:
      "Le XRP 01 conjugue géométrie pure, finitions premium et gravure discrète pour un cadeau ou un outil d'exception.",
    collection: "Collection XRP Signature",
    basePrice: 420,
    engravingPrice: 35,
    leadTime: "Expédition en 4 à 6 jours ouvrés",
    defaultColor: "silver",
    heroAsset: penAssets.marketing.hero,
    sideAsset: penAssets.marketing.side,
    detailAssets: commonDetails,
    colors: createColorOptions(),
    features: [
      "Corps usiné d'une seule pièce",
      "Équilibre neutre en main",
      "Gravure discrète alignée sur la zone centrale"
    ],
    craftsmanship: [
      "Microbillage puis brossage contrôlé",
      "Contrôle visuel sur la zone de gravure",
      "Assemblage et test final en atelier"
    ],
    highlights: [
      {
        title: "Sobriété mécanique",
        description: "Des lignes franches, sans rupture visuelle, pour laisser parler la matière et la précision d'assemblage."
      },
      {
        title: "Personnalisation essentielle",
        description: "Le nom, les initiales ou un symbole unique trouvent leur place sans surcharger la silhouette."
      },
      {
        title: "Prêt pour le quotidien exigeant",
        description: "Format pensé pour une prise en main longue, un usage bureau et des signatures répétées."
      }
    ],
    specifications: [
      { label: "Longueur", value: "143 mm" },
      { label: "Diamètre", value: "12,4 mm" },
      { label: "Poids", value: "31 g" },
      { label: "Finition", value: "Argent, noir ou or" }
    ]
  },
  {
    id: "pen-noctis-carbon",
    slug: "noctis-carbon",
    name: "Noctis Carbon",
    shortName: "Noctis",
    tagline: "Une lecture plus architecturale, pensée pour les environnements sobres et techniques.",
    excerpt:
      "Un stylo dense et net, avec une présence visuelle plus graphique et un contraste marqué.",
    seoTitle: "Noctis Carbon, stylo premium noir personnalisable",
    seoDescription:
      "Le Noctis Carbon met l'accent sur le contraste, la précision des arêtes et une personnalisation plus confidentielle.",
    collection: "Collection Noctis",
    basePrice: 560,
    engravingPrice: 35,
    leadTime: "Expédition en 5 à 7 jours ouvrés",
    defaultColor: "black",
    heroAsset: penAssets.marketing.hero,
    sideAsset: penAssets.marketing.side,
    detailAssets: commonDetails,
    colors: createColorOptions(),
    features: [
      "Finition mate à faible réflexion",
      "Lecture visuelle plus graphique",
      "Packaging atelier à ouverture magnétique"
    ],
    craftsmanship: [
      "Anodisation profonde multi-bains",
      "Marquage d'alignement contrôlé par gabarit",
      "Inspection optique sur les arrêtes visibles"
    ],
    highlights: [
      {
        title: "Présence feutrée",
        description: "Le contraste est réduit, la silhouette gagne en calme et en sophistication."
      },
      {
        title: "Signature contemporaine",
        description: "Pensé pour les directions créatives, les espaces noirs et les détails précis."
      },
      {
        title: "Tolérance maîtrisée",
        description: "Une continuité de lignes qui renforce la sensation d'objet monolithique."
      }
    ],
    specifications: [
      { label: "Longueur", value: "144 mm" },
      { label: "Diamètre", value: "12,1 mm" },
      { label: "Poids", value: "33 g" },
      { label: "Edition", value: "Série permanente" }
    ]
  },
  {
    id: "pen-aurelia-reserve",
    slug: "aurelia-reserve",
    name: "Aurelia Reserve",
    shortName: "Aurelia",
    tagline: "Une interprétation plus cérémonielle du stylo d'atelier, pensée pour la transmission et le cadeau.",
    excerpt:
      "Plus habillé, plus précieux, tout en conservant une silhouette volontairement nette et contemporaine.",
    seoTitle: "Aurelia Reserve, stylo de prestige personnalisable",
    seoDescription:
      "La pièce la plus précieuse de la gamme XRP, avec une finition or mat et une gravure préparée pour les occasions d'exception.",
    collection: "Collection Reserve",
    basePrice: 780,
    engravingPrice: 35,
    leadTime: "Expédition en 6 à 8 jours ouvrés",
    defaultColor: "gold",
    heroAsset: penAssets.marketing.hero,
    sideAsset: penAssets.marketing.side,
    detailAssets: commonDetails,
    colors: createColorOptions(),
    features: [
      "Traitement PVD champagne",
      "Présentoir coffret doublé de feutre sable",
      "Configuration idéale pour cadeau haut de gamme"
    ],
    craftsmanship: [
      "Préparation matière plus lente pour une surface uniforme",
      "Gravure laser basse énergie pour préserver le satin",
      "Contrôle final avec gants et éclairage rasant"
    ],
    highlights: [
      {
        title: "Rareté assumée",
        description: "La finition or mat reste calme et technique, loin d'un luxe ostentatoire."
      },
      {
        title: "Objet de transmission",
        description: "Pensé pour les signatures marquantes, les cadeaux d'entreprise et les pièces commémoratives."
      },
      {
        title: "Contraste juste",
        description: "Les volumes restent nets pour garder une lecture industrielle malgré la chaleur du traitement."
      }
    ],
    specifications: [
      { label: "Longueur", value: "145 mm" },
      { label: "Diamètre", value: "12,6 mm" },
      { label: "Poids", value: "34 g" },
      { label: "Disponibilité", value: "Production par lot court" }
    ]
  },
  {
    id: "pen-vector-atelier",
    slug: "vector-atelier",
    name: "Vector Atelier",
    shortName: "Vector",
    tagline: "Le plus direct de la collection : sec, précis, sans geste inutile.",
    excerpt:
      "Une interprétation plus technique du stylo premium, centrée sur la rigueur de ligne et la simplicité d'usage.",
    seoTitle: "Vector Atelier, stylo minimaliste personnalisable",
    seoDescription:
      "Le Vector Atelier privilégie la géométrie fonctionnelle, les détails usinés nets et une expérience d'écriture stable.",
    collection: "Collection Vector",
    basePrice: 490,
    engravingPrice: 35,
    leadTime: "Expédition en 4 à 6 jours ouvrés",
    defaultColor: "silver",
    heroAsset: penAssets.marketing.hero,
    sideAsset: penAssets.marketing.side,
    detailAssets: commonDetails,
    colors: createColorOptions(),
    features: [
      "Silhouette plus fine",
      "Zone de grip équilibrée",
      "Écriture régulière sur longues sessions"
    ],
    craftsmanship: [
      "Usinage optimisé pour la concentricité",
      "Ponçage de transition entre les pièces visibles",
      "Assemblage à couple contrôlé"
    ],
    highlights: [
      {
        title: "Exactitude visuelle",
        description: "Un dessin qui semble simple mais repose sur des raccords et des tolérances très contenus."
      },
      {
        title: "Pensé pour durer",
        description: "La matière, la finition et la gravure sont conçues pour un usage quotidien intensif."
      },
      {
        title: "Format universel",
        description: "Une pièce premium qui reste immédiatement lisible et naturelle à l'usage."
      }
    ],
    specifications: [
      { label: "Longueur", value: "141 mm" },
      { label: "Diamètre", value: "11,9 mm" },
      { label: "Poids", value: "29 g" },
      { label: "Usage", value: "Écriture quotidienne" }
    ]
  }
];

export const featuredProduct = products[0];
