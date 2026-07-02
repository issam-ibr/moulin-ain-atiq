export interface Product {
  id: string;
  slug: string;
  name: string;
  nameAr: string;
  category: "farine" | "semoule" | "special";
  categoryLabel: string;
  tagline: string;
  description: string;
  longDescription: string;
  image: string;
  images: string[];
  characteristics: { label: string; value: string }[];
  packaging: string[];
  uses: string[];
  badge?: string;
  isFeatured?: boolean;
  isNew?: boolean;
  nutritionPer100g?: {
    energy: string;
    protein: string;
    carbs: string;
    fat: string;
    fiber: string;
  };
}

export const products: Product[] = [
  {
    id: "1",
    slug: "farine-patisserie-t45",
    name: "Farine Pâtisserie T45",
    nameAr: "دقيق الحلويات T45",
    category: "farine",
    categoryLabel: "Farine",
    tagline: "La finesse absolue pour vos créations",
    description: "Farine de blé tendre extra-fine, idéale pour pâtisserie, viennoiserie et confection de gâteaux raffinés.",
    longDescription: "Notre farine T45 Chellah est issue d'une sélection rigoureuse de blés tendres de première qualité. Son taux d'extraction parfaitement maîtrisé lui confère une blancheur exceptionnelle et une finesse incomparable. Elle garantit des résultats constants et une texture aérienne dans toutes vos préparations pâtissières.",
    image: "/images/products/farine-t45.jpg",
    images: ["/images/products/farine-t45.jpg", "/images/products/farine-t45-2.jpg"],
    characteristics: [
      { label: "Type", value: "T45" },
      { label: "Protéines", value: "9-11%" },
      { label: "Humidité", value: "≤ 14.5%" },
      { label: "Cendres", value: "≤ 0.45%" },
      { label: "Gluten humide", value: "24-28%" },
      { label: "Alvéogramme (W)", value: "130-160" },
    ],
    packaging: ["1 kg", "5 kg", "10 kg", "25 kg", "50 kg"],
    uses: ["Pâtisserie fine", "Viennoiserie", "Gâteaux", "Biscuits", "Crêpes"],
    badge: "Best-seller",
    isFeatured: true,
    nutritionPer100g: {
      energy: "340 kcal",
      protein: "10 g",
      carbs: "72 g",
      fat: "1 g",
      fiber: "2.5 g",
    },
  },
  {
    id: "2",
    slug: "farine-boulangerie-t55",
    name: "Farine Boulangerie T55",
    nameAr: "دقيق المخبزة T55",
    category: "farine",
    categoryLabel: "Farine",
    tagline: "La référence des artisans boulangers",
    description: "Farine polyvalente à fort taux de gluten, parfaite pour pain traditionnel, baguettes et pains spéciaux.",
    longDescription: "La Farine T55 Chellah est le choix des professionnels de la boulangerie. Sa force boulangère élevée assure une excellente levée, une mie bien alvéolée et une croûte dorée parfaite. Résultat d'un mouillage et d'une fermentation maîtrisés pour des performances constantes.",
    image: "/images/products/farine-t55.jpg",
    images: ["/images/products/farine-t55.jpg"],
    characteristics: [
      { label: "Type", value: "T55" },
      { label: "Protéines", value: "11-13%" },
      { label: "Humidité", value: "≤ 14.5%" },
      { label: "Cendres", value: "0.50-0.60%" },
      { label: "Gluten humide", value: "28-32%" },
      { label: "Alvéogramme (W)", value: "180-230" },
    ],
    packaging: ["5 kg", "10 kg", "25 kg", "50 kg"],
    uses: ["Pain traditionnel", "Baguettes", "Pains spéciaux", "Pizza", "Focaccia"],
    isFeatured: true,
  },
  {
    id: "3",
    slug: "farine-complete-t110",
    name: "Farine Complète T110",
    nameAr: "دقيق كامل T110",
    category: "farine",
    categoryLabel: "Farine",
    tagline: "La richesse nutritive du grain entier",
    description: "Farine complète riche en fibres naturelles, idéale pour pain complet, galettes et produits santé.",
    longDescription: "Issue de la mouture intégrale du grain de blé, notre Farine T110 préserve l'intégralité des nutriments et des fibres du son. Elle apporte une saveur authentique et rustique à vos préparations, tout en répondant aux exigences des consommateurs soucieux de leur santé.",
    image: "/images/products/farine-complete.jpg",
    images: ["/images/products/farine-complete.jpg"],
    characteristics: [
      { label: "Type", value: "T110" },
      { label: "Protéines", value: "12-14%" },
      { label: "Humidité", value: "≤ 14.5%" },
      { label: "Fibres", value: "5-7%" },
      { label: "Minéraux", value: "Riches" },
    ],
    packaging: ["1 kg", "5 kg", "25 kg"],
    uses: ["Pain complet", "Galettes", "Crackers", "Muffins santé", "Produits bio"],
    isNew: true,
  },
  {
    id: "4",
    slug: "semoule-fine-extra",
    name: "Semoule Fine Extra",
    nameAr: "سميد ناعم فاخر",
    category: "semoule",
    categoryLabel: "Semoule",
    tagline: "La texture parfaite pour un couscous d'exception",
    description: "Semoule de blé dur fine et homogène, le secret d'un couscous parfait, léger et savoureux.",
    longDescription: "Notre Semoule Fine Extra Chellah est le fruit d'une mouture précise du meilleur blé dur sélectionné. Sa granulométrie fine et régulière garantit une cuisson homogène et une texture aérienne incomparable. Elle est le choix privilégié des chefs et des familles pour préparer un couscous authentiquement marocain.",
    image: "/images/products/semoule-fine.jpg",
    images: ["/images/products/semoule-fine.jpg"],
    characteristics: [
      { label: "Granulométrie", value: "150-300 μm" },
      { label: "Protéines", value: "12-14%" },
      { label: "Humidité", value: "≤ 14.5%" },
      { label: "Cendres", value: "≤ 0.90%" },
      { label: "Gluten humide", value: "30-35%" },
      { label: "Couleur", value: "Jaune ambrée" },
    ],
    packaging: ["500 g", "1 kg", "2 kg", "5 kg", "25 kg"],
    uses: ["Couscous", "Taboulé", "Gâteaux semoule", "Harissa", "Bouillie"],
    badge: "Premium",
    isFeatured: true,
  },
  {
    id: "5",
    slug: "semoule-moyenne",
    name: "Semoule Moyenne",
    nameAr: "سميد متوسط",
    category: "semoule",
    categoryLabel: "Semoule",
    tagline: "L'équilibre idéal pour toutes les recettes",
    description: "Semoule de calibre moyen, polyvalente pour couscous, pâtes artisanales et préparations culinaires.",
    longDescription: "La Semoule Moyenne Chellah est la plus polyvalente de notre gamme. Sa granulométrie équilibrée en fait un ingrédient de choix pour les couscous à texture consistante, les pâtes fraîches maison et de nombreuses recettes traditionnelles marocaines et maghrébines.",
    image: "/images/products/semoule-moyenne.jpg",
    images: ["/images/products/semoule-moyenne.jpg"],
    characteristics: [
      { label: "Granulométrie", value: "300-500 μm" },
      { label: "Protéines", value: "12-14%" },
      { label: "Humidité", value: "≤ 14.5%" },
      { label: "Cendres", value: "≤ 0.90%" },
    ],
    packaging: ["1 kg", "2 kg", "5 kg", "25 kg", "50 kg"],
    uses: ["Couscous", "Pâtes fraîches", "Maakouda", "Briouats", "Pastilla"],
    isFeatured: true,
  },
  {
    id: "6",
    slug: "semoule-grosse",
    name: "Semoule Grosse",
    nameAr: "سميد خشن",
    category: "semoule",
    categoryLabel: "Semoule",
    tagline: "La robustesse du blé dur authentique",
    description: "Semoule grosse à grains irréguliers pour des préparations rustiques et des pâtes artisanales épaisses.",
    longDescription: "Notre Semoule Grosse offre une texture généreuse et rustique appréciée pour les préparations traditionnelles. Elle est idéale pour les couscous épais, les brioches berbères et diverses préparations artisanales qui nécessitent un grain robuste.",
    image: "/images/products/semoule-grosse.jpg",
    images: ["/images/products/semoule-grosse.jpg"],
    characteristics: [
      { label: "Granulométrie", value: "500-800 μm" },
      { label: "Protéines", value: "12-14%" },
      { label: "Humidité", value: "≤ 14.5%" },
    ],
    packaging: ["1 kg", "5 kg", "25 kg", "50 kg"],
    uses: ["Couscous épais", "Brioches", "Porridge", "Hrira traditionnelle"],
  },
  {
    id: "7",
    slug: "farine-patisserie-orientale",
    name: "Farine Pâtisserie Orientale",
    nameAr: "دقيق الحلويات الشرقية",
    category: "special",
    categoryLabel: "Spécial",
    tagline: "Spécialement formulée pour la pâtisserie marocaine",
    description: "Mélange exclusif pour cornes de gazelle, kaab el ghzal, baklavas et pâtisseries orientales raffinées.",
    longDescription: "Développée en collaboration avec des maîtres pâtissiers marocains, cette farine spéciale est formulée pour révéler le meilleur des pâtisseries orientales. Son équilibre protéines/amidon unique garantit des feuilletages délicats, des textures fondantes et des formes impeccables à chaque utilisation.",
    image: "/images/products/farine-orientale.jpg",
    images: ["/images/products/farine-orientale.jpg"],
    characteristics: [
      { label: "Type", value: "Spécial" },
      { label: "Protéines", value: "10-11%" },
      { label: "W alvéogramme", value: "120-145" },
      { label: "Rapport P/L", value: "0.4-0.6" },
    ],
    packaging: ["1 kg", "5 kg", "25 kg"],
    uses: ["Cornes de gazelle", "Baklavas", "Chebakia", "M'hancha", "Briouats sucrés"],
    badge: "Exclusif",
    isNew: true,
  },
  {
    id: "8",
    slug: "farine-khobz",
    name: "Farine Khobz Traditionnel",
    nameAr: "دقيق الخبز التقليدي",
    category: "special",
    categoryLabel: "Spécial",
    tagline: "L'authentique pain marocain comme autrefois",
    description: "Blend exclusif pour khobz traditionnel marocain, garantissant une mie dense, parfumée et une croûte croustillante.",
    longDescription: "Notre Farine Khobz est le résultat de décennies d'expertise dans la connaissance du blé marocain. Elle reproduit fidèlement le profil de la farine utilisée dans les fours traditionnels berbères. Le pain obtenu présente les caractéristiques authentiques : mie dense et savoureuse, croûte épaisse et dorée, arôme céréalier intense.",
    image: "/images/products/farine-khobz.jpg",
    images: ["/images/products/farine-khobz.jpg"],
    characteristics: [
      { label: "Type", value: "Blend Exclusif" },
      { label: "Protéines", value: "11-13%" },
      { label: "W alvéogramme", value: "160-200" },
      { label: "Fibres", value: "3-4%" },
    ],
    packaging: ["5 kg", "10 kg", "25 kg", "50 kg"],
    uses: ["Khobz traditionnel", "Batbout", "Harcha", "Kesra", "Meloui"],
    isFeatured: true,
  },
];

export const productCategories = [
  { id: "all", label: "Tous les produits", count: products.length },
  { id: "farine", label: "Farines", count: products.filter(p => p.category === "farine").length },
  { id: "semoule", label: "Semoules", count: products.filter(p => p.category === "semoule").length },
  { id: "special", label: "Spéciaux", count: products.filter(p => p.category === "special").length },
];

export const featuredProducts = products.filter(p => p.isFeatured);
