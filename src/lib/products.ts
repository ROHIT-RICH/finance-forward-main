import ring1 from "@/assets/ring1.jpg";
import ring2 from "@/assets/ring2.jpg";
import necklace1 from "@/assets/necklace1.jpg";
import necklace2 from "@/assets/necklace2.jpg";
import earrings1 from "@/assets/earrings1.jpg";
import earrings2 from "@/assets/earrings2.jpg";
import bracelet1 from "@/assets/bracelet1.jpg";

export type Product = {
  id: string;
  name: string;
  price: number;
  category: "Rings" | "Necklaces" | "Earrings" | "Bracelets";
  image: string;
  description: string;
  details: string[];
};

export const products: Product[] = [
  {
    id: "aurora-solitaire",
    name: "Aurora Solitaire Ring",
    price: 2480,
    category: "Rings",
    image: ring1,
    description:
      "A timeless 18k gold solitaire crowned with a brilliant-cut lab-grown diamond. Designed to catch every glance.",
    details: ["18k recycled gold", "0.75 ct VS1 diamond", "Hand-finished setting", "Lifetime warranty"],
  },
  {
    id: "emerald-empress",
    name: "Emerald Empress Ring",
    price: 4120,
    category: "Rings",
    image: ring2,
    description:
      "A regal emerald-cut centre stone framed in a halo of pavé diamonds — built for a statement.",
    details: ["18k yellow gold", "Colombian emerald 2.4 ct", "Pavé halo", "Comes with appraisal"],
  },
  {
    id: "celeste-pendant",
    name: "Celeste Pendant Necklace",
    price: 890,
    category: "Necklaces",
    image: necklace1,
    description: "A delicate everyday chain anchored by a softly polished gold sphere. Stack it, layer it, live in it.",
    details: ["14k solid gold", "16–18\" adjustable", "Spring-ring clasp"],
  },
  {
    id: "soleil-layered",
    name: "Soleil Layered Necklace",
    price: 1320,
    category: "Necklaces",
    image: necklace2,
    description: "Five hand-linked chains in graduated lengths for an instantly elevated neckline.",
    details: ["14k gold-filled", "Multi-strand", "Magnetic closure"],
  },
  {
    id: "muse-pearl-drop",
    name: "Muse Pearl Drop Earrings",
    price: 540,
    category: "Earrings",
    image: earrings1,
    description: "South Sea pearls cradled in gold caps — quiet luxury, perfected.",
    details: ["South Sea pearls", "14k gold hooks", "Hand-wrapped"],
  },
  {
    id: "halo-pavé-hoops",
    name: "Halo Pavé Hoops",
    price: 1180,
    category: "Earrings",
    image: earrings2,
    description: "Inside-out pavé hoops that catch the light from every angle.",
    details: ["18k rose gold", "1.2 ct total diamond weight", "Hinged closure"],
  },
  {
    id: "etoile-tennis-bracelet",
    name: "Étoile Tennis Bracelet",
    price: 3260,
    category: "Bracelets",
    image: bracelet1,
    description: "An iconic tennis silhouette built from a continuous river of round-brilliant diamonds.",
    details: ["18k gold", "3.5 ct total diamond weight", "Double safety clasp"],
  },
];

export const getProduct = (id: string) => products.find((p) => p.id === id);
