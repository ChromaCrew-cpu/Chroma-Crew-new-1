export type DesignTheme =
  | "streetwear"
  | "graphic"
  | "minimalist"
  | "anime"
  | "nature"
  | "typography"
  | "abstract"
  | "sports"

export const DESIGN_THEME_OPTIONS: { value: DesignTheme; label: string }[] = [
  { value: "streetwear", label: "Streetwear" },
  { value: "graphic", label: "Graphic" },
  { value: "minimalist", label: "Minimalist" },
  { value: "anime", label: "Anime" },
  { value: "nature", label: "Nature" },
  { value: "typography", label: "Typography" },
  { value: "abstract", label: "Abstract" },
  { value: "sports", label: "Sports" },
]

export type Product = {
  id: string
  name: string
  price: number           // LKR
  originalPrice?: number  // LKR — for sale items
  category: "featured" | "tshirts" | "custom"
  designThemes: DesignTheme[]
  colors: string[]
  sizes: string[]
  description: string
  details: string[]
  image: string
  images: { front: string; back: string; detail: string }
  inStock: boolean
  isNew?: boolean
  isSale?: boolean
}

export const products: Product[] = [
  {
    id: "tee-001",
    name: "Classic Black DTF Tee",
    price: 1990,
    category: "featured",
    designThemes: ["streetwear", "minimalist"],
    colors: ["Black", "White", "Navy"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    description: "Our signature everyday tee with premium DTF print. Vibrant colours, incredibly soft feel, built for Sri Lankan weather.",
    details: [
      "100% combed cotton",
      "Premium DTF transfer print",
      "Colour-fast — 50+ washes",
      "Made to order in Colombo",
    ],
    image: "/products/tee-001.png",
    images: { front: "/products/tee-001.png", back: "/products/tee-001-back.png", detail: "/products/tee-001-detail.png" },
    inStock: true,
    isNew: true,
  },
  {
    id: "tee-002",
    name: "Graphic Street Tee",
    price: 2290,
    category: "tshirts",
    designThemes: ["streetwear", "graphic"],
    colors: ["Black", "White"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    description: "Bold streetwear graphic printed with precision DTF technology. Full-colour, zero-fade printing on premium cotton.",
    details: [
      "100% combed cotton",
      "Full-colour DTF print",
      "Soft hand feel",
      "Unisex fit",
    ],
    image: "/products/tee-002.png",
    images: { front: "/products/tee-002.png", back: "/products/tee-002-back.png", detail: "/products/tee-002-detail.png" },
    inStock: true,
    isNew: true,
  },
  {
    id: "tee-003",
    name: "Minimalist Logo Tee",
    price: 1790,
    category: "tshirts",
    designThemes: ["minimalist", "typography"],
    colors: ["White", "Black", "Grey"],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    description: "Clean lines, simple design, maximum impact. The everyday minimalist tee that goes with everything.",
    details: [
      "100% combed cotton",
      "Small-placement DTF print",
      "Relaxed fit",
      "Pre-shrunk fabric",
    ],
    image: "/products/tee-003.png",
    images: { front: "/products/tee-003.png", back: "/products/tee-003-back.png", detail: "/products/tee-003-detail.png" },
    inStock: true,
  },
  {
    id: "tee-004",
    name: "Abstract Art Tee",
    price: 2490,
    category: "featured",
    designThemes: ["abstract", "graphic"],
    colors: ["Black", "Navy"],
    sizes: ["S", "M", "L", "XL"],
    description: "Unique abstract artwork DTF-printed on premium cotton. Wearable art for those who stand out.",
    details: [
      "100% combed cotton",
      "Large-format DTF print",
      "Oversized fit",
      "Hand-finished",
    ],
    image: "/products/tee-004.png",
    images: { front: "/products/tee-004.png", back: "/products/tee-004-back.png", detail: "/products/tee-004-detail.png" },
    inStock: true,
    isNew: true,
  },
  {
    id: "tee-005",
    name: "Nature Vibes Tee",
    price: 1990,
    category: "tshirts",
    designThemes: ["nature", "graphic"],
    colors: ["White", "Black"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    description: "Inspired by Sri Lanka's natural beauty. Rich, fade-resistant DTF colours on breathable cotton.",
    details: [
      "100% combed cotton",
      "DTF full-colour print",
      "Breathable fabric",
      "Regular fit",
    ],
    image: "/products/tee-005.png",
    images: { front: "/products/tee-005.png", back: "/products/tee-005-back.png", detail: "/products/tee-005-detail.png" },
    inStock: true,
  },
  {
    id: "tee-006",
    name: "Typography Drop Tee",
    price: 2190,
    originalPrice: 2490,
    category: "featured",
    designThemes: ["typography", "streetwear"],
    colors: ["Black", "White"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    description: "Statement typography meets streetwear. A bold front-print tee that speaks before you do.",
    details: [
      "100% combed cotton",
      "Oversized DTF front print",
      "Drop shoulder fit",
      "Heavyweight 220gsm",
    ],
    image: "/products/tee-006.png",
    images: { front: "/products/tee-006.png", back: "/products/tee-006-back.png", detail: "/products/tee-006-detail.png" },
    inStock: true,
    isSale: true,
  },
]

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id)
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.category === "featured")
}
