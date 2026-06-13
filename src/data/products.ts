import { Product } from '../types';

export const LUXURY_PRODUCTS: Product[] = [
  {
    id: "evora-01",
    name: "Verona Ivory Silk Slip Dress",
    price: 340,
    category: "Dresses",
    images: [
      "/images/levora_drape_1781177423631.png",
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=80"
    ],
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Ivory", hex: "#FDFBF7" },
      { name: "Noir Black", hex: "#1A1A1A" },
      { name: "Sienna Bronze", hex: "#9E7A5A" }
    ],
    tag: "Editors' Choice",
    description: "An ethereal dress made of ultra-fluid 100% pure Mulberry silk, draping seamlessly to follow the body's natural lines. Designed with delicate adjustable bias-cut straps.",
    details: [
      "100% Grade 6A Mulberry Silk",
      "Glossy satin texture with sand-washed matte interior",
      "French seams throughout",
      "Length: Max length of 132cm from shoulder (adjustable)",
      "Responsibly crafted in our boutique studio"
    ],
    care: [
      "Dry clean recommended",
      "Hand wash cold with pH-neutral silk detergent",
      "Do not tumble dry",
      "Iron low on reverse using press cloth"
    ]
  },
  {
    id: "evora-02",
    name: "Manhattan Tailored Wool Blazer",
    price: 390,
    category: "Tailoring",
    images: [
      "/images/levora_jacket_1781177404858.png",
      "https://images.unsplash.com/photo-1548624149-f7b3e213322b?auto=format&fit=crop&w=800&q=80"
    ],
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Charcoal Slate", hex: "#34373B" },
      { name: "Midnight Navy", hex: "#161B2E" },
      { name: "Sandshell", hex: "#EBE3D5" }
    ],
    tag: "New in",
    description: "A strong-shouldered architectural blazer crafted from pure Tasmanian merino wool. Fully lined in cupro for absolute luxury on skin, offering structured proportions.",
    details: [
      "100% Australian Merino Wool outer",
      "100% Cupro breathable lining",
      "Double-weluted rear vents",
      "Real horn-button closure",
      "Unconstructed canvas style draping expertly"
    ],
    care: [
      "Professional dry clean only",
      "Store on a contoured wooden hanger to maintain shoulder shape",
      "Brush out with clothes brush between wears",
      "Steam gently to remove wrinkles"
    ]
  },
  {
    id: "evora-03",
    name: "Geneva Cashmere Cable Knit",
    price: 410,
    category: "Knitwear",
    images: [
      "/images/levora_knitwear_1781177440904.png",
      "https://images.unsplash.com/photo-1608748010899-18f300247112?auto=format&fit=crop&w=800&q=80"
    ],
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Taupe Oatmeal", hex: "#C7B9AC" },
      { name: "Cream White", hex: "#F9F8F6" },
      { name: "Sage Forest", hex: "#626E60" }
    ],
    tag: "Limited Edition",
    description: "A signature heritage knit spun from heavy-gauge grade-A Mongolian cashmere. Embellished with delicate asymmetric modern cable weaves and generous mock neckline.",
    details: [
      "100% Grade-A Mongolian Cashmere",
      "Spun from precious long staple fibers for low pilling",
      "Medium weight 7-gauge knit",
      "Oversized ribbed cuffs and hem",
      "Ethically sourced and certified sustainable"
    ],
    care: [
      "Gentle cold hand wash using expert wool shampoo",
      "Reshape flat on a towel on high absorbency surface",
      "Never hang a wet knitwear piece",
      "Store folded in a cotton garment bag with cedar blocks"
    ]
  },
  {
    id: "evora-04",
    name: "Acapulco Resort Linen Set",
    price: 285,
    category: "Lounge",
    images: [
      "/images/levora_hero_1781177387506.png",
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=800&q=80"
    ],
    sizes: ["S", "M", "L"],
    colors: [
      { name: "Beige Tan", hex: "#DECBB7" },
      { name: "Terracotta", hex: "#9E4733" },
      { name: "Off-White", hex: "#FAF8F5" }
    ],
    tag: "Best Seller",
    description: "The ideal leisure statement. Made from organic French flax, featuring wide-leg, high-waisted fluid trousers and an elegant, loose-fitting wrap-effect tunic.",
    details: [
      "100% Certified Organic French Flax Linen",
      "Garment washed for supreme linen softness",
      "Breathable weave, pre-shrunk construction",
      "Deep side-seam pockets on trouser",
      "Elasticized drawstring luxury waistband"
    ],
    care: [
      "Machine wash warm or cold on gentle cycle",
      "Use delicate soap without optical brighteners",
      "Hang dry or tumble low for slightly crimped aesthetic",
      "Steam while damp for crisp premium look"
    ]
  },
  {
    id: "evora-05",
    name: "Vienna Double-Breasted Trench",
    price: 720,
    category: "Outerwear",
    images: [
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1509551388413-e18d0ac5d495?auto=format&fit=crop&w=800&q=80"
    ],
    sizes: ["S", "M", "L"],
    colors: [
      { name: "Camel", hex: "#C59B76" },
      { name: "Burnt Olive", hex: "#4A4F44" }
    ],
    tag: "Iconic",
    description: "An outstanding double-breasted trenchcoat designed with structured storm flaps and adjustable wrist cuffs. Handcrafted using premium water-resistant Italian twill.",
    details: [
      "80% Organic Compact Cotton Twill, 20% Technical Wool Blend",
      "Fully lined with custom silk-satin jacquard",
      "Horn buckle belt closures",
      "Shoulder epaulettes and classic rain shield flap",
      "Internal secret button double-welt pocket"
    ],
    care: [
      "Dry clean only",
      "Keep away from direct heat or prolonged moisture",
      "Fibre protective sprays can be carefully applied"
    ]
  },
  {
    id: "evora-06",
    name: "Savile Row Double-Pleated Trouser",
    price: 260,
    category: "Tailoring",
    images: [
      "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1548624149-f7b3e213322b?auto=format&fit=crop&w=800&q=80"
    ],
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Charcoal Slate", hex: "#34373B" },
      { name: "Midnight Navy", hex: "#161B2E" }
    ],
    description: "The perfect companion trouser to our Manhattan Blazer. Tailored with deep double forward pleats, an adjustable side-buckle tab system, and slightly tapered leg profile.",
    details: [
      "100% Tasmanian Merino Wool",
      "Adjustable side-waist fasteners (no belt loops required for ultimate clean profile)",
      "Split rear waistband detail for adaptive movement",
      "Deep angled front pockets, welt rear button-closures",
      "Raw unfinished hem for perfect custom length adjustments"
    ],
    care: [
      "Dry clean or professional press only",
      "Hang using cuff hanger to preserve natural drape lines"
    ]
  },
  {
    id: "evora-07",
    name: "Milan Poplin Oversized Shirt",
    price: 180,
    category: "Shirts",
    images: [
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=800&q=80"
    ],
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Sandshell", hex: "#EBE3D5" },
      { name: "Ivory", hex: "#FDFBF7" },
      { name: "Sky Blue", hex: "#D6E4EE" }
    ],
    tag: "Best Seller",
    description: "The ultimate white shirt, redefined. Woven in Lombardy from premium long-staple cotton, yielding a crisp, structural poplin that holds its shape gracefully.",
    details: [
      "100% Long-Staple Egyptian Giza Cotton",
      "Crafted with robust 120/2 two-ply threadcount",
      "Mother-of-pearl buttons",
      "Generous curved hemline with split gussets",
      "Adjustable mitered cuffs"
    ],
    care: [
      "Machine wash lukewarm or hand wash",
      "Line dry inside out",
      "Iron high with spray steam for structured poplin perfection"
    ]
  },
  {
    id: "evora-08",
    name: "Sienna Pleated Silk Midi Skirt",
    price: 210,
    category: "Skirts",
    images: [
      "https://images.unsplash.com/photo-1608748010899-18f300247112?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=80"
    ],
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Sienna Bronze", hex: "#9E7A5A" },
      { name: "Noir Black", hex: "#1A1A1A" }
    ],
    description: "A gorgeous pleated midi skirt in light, flowing premium crepe-silk. Perfect for daytime styling of cashmere sweaters, featuring comfortable hidden-elastic satin-waistband.",
    details: [
      "85% Pure Crepe Silk, 15% Lyocell for resilience",
      "Individually pressed heat-set crisp knife pleats",
      "Fully lined with lightweight natural modal",
      "Hits beautifully mid-calf",
      "Invisible zip closure at side"
    ],
    care: [
      "Dry clean only to maintain pleated shape",
      "Never iron direct, steam lightly from distance only"
    ]
  }
];

export const EDITORIAL_SLIDES = [
  {
    id: "slide-1",
    title: "L'HORIZON",
    subtitle: "THE RESORT EDIT",
    tagline: "Unstructured, pure French flax linen tailored for hot days and cool nights.",
    image: "/images/levora_hero_1781177387506.png",
    accent: "Beige Tan",
    categoryId: "Lounge"
  },
  {
    id: "slide-2",
    title: "METROPOLITAN",
    subtitle: "THE TAILORED SUITING",
    tagline: "Architectural lines structured in pristine Australian Merino wool.",
    image: "/images/levora_jacket_1781177404858.png",
    accent: "Charcoal Slate",
    categoryId: "Tailoring"
  },
  {
    id: "slide-3",
    title: "ETHEREAL GLIDE",
    subtitle: "THE DRAPED SILKS",
    tagline: "Mulberry silk woven into skin-like silhouettes that flow with zero friction.",
    image: "/images/levora_drape_1781177423631.png",
    accent: "Ivory Satin",
    categoryId: "Dresses"
  }
];

export const STORIES = [
  {
    id: "story-1",
    title: "The Mulberry Thread",
    quote: "A single cocoon contains up to 1.5 kilometers of natural fiber. The quality is found in the patience.",
    content: "Our silk mills in Como, Italy continue a seven-decade tradition of warp-printing and sand-washing silk crepes. Each The Evora dress represents 24 hours of artisanal seamstress work, ensuring that comfort on your skin equals its stunning visual fluidity.",
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "story-2",
    title: "Forward Forward, Slow Fashion",
    quote: "True luxury cannot look gorgeous if its footprint looks ugly.",
    content: "Every stitch of wool in The Evora's suiting is tracked from certified mulesing-free pastures in Tasmania down to our small family workshop in Tuscany. We manufacture in batches of thirty to limit unnecessary stock pressure.",
    image: "https://images.unsplash.com/photo-1548624149-f7b3e213322b?auto=format&fit=crop&w=800&q=80"
  }
];
