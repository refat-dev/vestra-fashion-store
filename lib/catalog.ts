/**
 * Product catalogue.
 * -------------------------------------------------------------
 * The store is file-driven: every page (home, shop, product,
 * wishlist, cart) reads from this single source. To plug a real
 * commerce backend in later, replace these exports with API calls
 * that return the same `Product` shape.
 */

export type GarmentKind =
  | "dress" | "jacket" | "tee" | "trousers" | "skirt" | "sweater" | "coat" | "shorts" | "shirt";

export type Category = "Women" | "Men" | "Kids" | "Accessories";

export interface Product {
  id: string;
  slug: string;
  name: string;
  kind: GarmentKind;
  category: Category;
  price: number;
  oldPrice?: number;
  /** Background tint for the product art panel */
  tint: string;
  /** Garment colours offered (first one is shown by default) */
  colors: string[];
  sizes: string[];
  badge?: string;
  rating: number;
  reviews: number;
  description: string;
  tags: string[];
  isNew?: boolean;
}

export const products: Product[] = [
  { id: "p01", slug: "lilac-cloud-knit-sweater", name: "Lilac Cloud Knit Sweater", kind: "sweater", category: "Women", price: 80, oldPrice: 110, tint: "#B9A7F2", colors: ["#E9DFFF", "#F6C7D0", "#FFF1C9"], sizes: ["XS", "S", "M", "L"], badge: "Get 25% off", rating: 4.8, reviews: 126, description: "A brushed, airy knit with dropped shoulders and a relaxed body. Feels like a cloud, layers like a dream.", tags: ["knitwear", "winter", "cozy"], isNew: true },
  { id: "p02", slug: "saffron-wrap-midi-dress", name: "Saffron Wrap Midi Dress", kind: "dress", category: "Women", price: 95, tint: "#FFE08A", colors: ["#FFB703", "#E76F51", "#2A9D8F"], sizes: ["XS", "S", "M", "L", "XL"], rating: 4.7, reviews: 88, description: "Fluid crepe wrap dress with a self-tie waist and a flattering midi length. Day-to-dinner in one piece.", tags: ["dress", "summer", "occasion"] },
  { id: "p03", slug: "urban-utility-denim-jacket", name: "Urban Utility Denim Jacket", kind: "jacket", category: "Men", price: 120, oldPrice: 150, tint: "#BFE3F5", colors: ["#3D5A80", "#1D3557", "#98C1D9"], sizes: ["S", "M", "L", "XL"], badge: "Get 20% off", rating: 4.9, reviews: 211, description: "Rigid organic denim, four-pocket utility front and a boxy cut that softens with every wear.", tags: ["denim", "outerwear"] },
  { id: "p04", slug: "everyday-organic-tee", name: "Everyday Organic Tee", kind: "tee", category: "Men", price: 28, tint: "#E8E1D6", colors: ["#FFFFFF", "#111111", "#C9ADA7"], sizes: ["S", "M", "L", "XL", "XXL"], rating: 4.6, reviews: 402, description: "Heavyweight 240gsm organic cotton tee with a structured neckline that never loses its shape.", tags: ["essentials", "cotton"] },
  { id: "p05", slug: "pleated-wide-leg-trousers", name: "Pleated Wide-Leg Trousers", kind: "trousers", category: "Women", price: 75, tint: "#F6C7D0", colors: ["#D4A5A5", "#5E503F", "#22223B"], sizes: ["XS", "S", "M", "L"], rating: 4.5, reviews: 64, description: "High-rise trousers with double pleats and a sweeping wide leg. Tailored, but effortless.", tags: ["tailoring", "work"] },
  { id: "p06", slug: "poppy-a-line-skirt", name: "Poppy A-Line Skirt", kind: "skirt", category: "Women", price: 54, oldPrice: 70, tint: "#FFD6C9", colors: ["#E63946", "#F4A261", "#264653"], sizes: ["XS", "S", "M"], badge: "Sale", rating: 4.4, reviews: 39, description: "A crisp cotton-twill A-line skirt with hidden side pockets and a clean front.", tags: ["skirt", "summer"] },
  { id: "p07", slug: "harbour-wool-overcoat", name: "Harbour Wool Overcoat", kind: "coat", category: "Men", price: 240, tint: "#D6CCC2", colors: ["#6B705C", "#3A3A3A", "#A68A64"], sizes: ["S", "M", "L", "XL"], rating: 4.9, reviews: 57, description: "Double-faced Italian wool overcoat with a soft shoulder and a below-the-knee length.", tags: ["outerwear", "winter", "premium"], isNew: true },
  { id: "p08", slug: "coastline-linen-shirt", name: "Coastline Linen Shirt", kind: "shirt", category: "Men", price: 62, tint: "#CDEAC0", colors: ["#F1FAEE", "#A8DADC", "#457B9D"], sizes: ["S", "M", "L", "XL"], rating: 4.6, reviews: 143, description: "Garment-dyed European linen with a camp collar. Breathes in the heat, relaxes on the weekend.", tags: ["linen", "summer"] },
  { id: "p09", slug: "mini-explorer-shorts", name: "Mini Explorer Shorts", kind: "shorts", category: "Kids", price: 24, tint: "#FFF1C9", colors: ["#FFB703", "#8ECAE6", "#90BE6D"], sizes: ["2Y", "4Y", "6Y", "8Y"], rating: 4.8, reviews: 76, description: "Tough-wearing cotton shorts with an elastic waist and a pocket for every treasure.", tags: ["kids", "summer"] },
  { id: "p10", slug: "little-rainbow-tee", name: "Little Rainbow Tee", kind: "tee", category: "Kids", price: 18, tint: "#BFE3F5", colors: ["#FFAFCC", "#A2D2FF", "#CDB4DB"], sizes: ["2Y", "4Y", "6Y", "8Y"], badge: "New", rating: 4.7, reviews: 52, description: "Super-soft jersey tee in candy shades. Pre-washed so it stays the size you bought.", tags: ["kids", "cotton"], isNew: true },
  { id: "p11", slug: "velvet-evening-gown", name: "Velvet Evening Gown", kind: "dress", category: "Women", price: 180, oldPrice: 220, tint: "#2B2D42", colors: ["#6A0572", "#1B263B", "#9D0208"], sizes: ["XS", "S", "M", "L"], badge: "Get 18% off", rating: 5.0, reviews: 23, description: "Liquid stretch velvet, a cowl neckline and a floor-skimming hem for the nights that matter.", tags: ["occasion", "evening", "premium"] },
  { id: "p12", slug: "track-day-cargo-trousers", name: "Track Day Cargo Trousers", kind: "trousers", category: "Men", price: 70, tint: "#BFD8B8", colors: ["#606C38", "#283618", "#DDA15E"], sizes: ["S", "M", "L", "XL"], rating: 4.5, reviews: 98, description: "Ripstop cargos with articulated knees, six pockets and an adjustable hem.", tags: ["utility", "streetwear"] },
  { id: "p13", slug: "honey-cropped-cardigan", name: "Honey Cropped Cardigan", kind: "sweater", category: "Women", price: 66, tint: "#FFE08A", colors: ["#E9C46A", "#F4F1DE", "#81B29A"], sizes: ["XS", "S", "M", "L"], rating: 4.6, reviews: 71, description: "A cropped, pointelle-knit cardigan with pearlised buttons. Toss it over everything.", tags: ["knitwear", "spring"] },
  { id: "p14", slug: "puffer-parka-junior", name: "Puffer Parka Junior", kind: "coat", category: "Kids", price: 88, tint: "#E0D4FF", colors: ["#7209B7", "#F72585", "#4CC9F0"], sizes: ["4Y", "6Y", "8Y", "10Y"], rating: 4.9, reviews: 44, description: "Recycled-fill puffer with a detachable hood, reflective trims and a fleece-lined collar.", tags: ["kids", "winter", "outerwear"] },
  { id: "p15", slug: "studio-bomber-jacket", name: "Studio Bomber Jacket", kind: "jacket", category: "Women", price: 110, tint: "#F6C7D0", colors: ["#2B2D42", "#B5838D", "#E5989B"], sizes: ["XS", "S", "M", "L"], badge: "Trending", rating: 4.7, reviews: 119, description: "Satin-finish bomber with ribbed trims, a two-way zip and a quilted lining.", tags: ["outerwear", "streetwear"] },
  { id: "p16", slug: "weekend-chino-shorts", name: "Weekend Chino Shorts", kind: "shorts", category: "Men", price: 45, tint: "#D6CCC2", colors: ["#CCD5AE", "#D4A373", "#354F52"], sizes: ["S", "M", "L", "XL"], rating: 4.3, reviews: 58, description: "Stretch-cotton chino shorts with a 7\" inseam. The weekend uniform, refined.", tags: ["summer", "essentials"] },
];

export const categories: Category[] = ["Women", "Men", "Kids", "Accessories"];

/** Large text marquee words (Pixio "Shirts ✦ Shorts ✦ T-Shirt" band). */
export const marqueeWords = ["Jackets", "Denim", "Shirts", "Knitwear", "Dresses", "Coats", "T-Shirts", "Shorts"];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const getRelated = (p: Product, n = 4) =>
  products.filter((x) => x.id !== p.id && (x.category === p.category || x.kind === p.kind)).slice(0, n);

/** Formats a number as USD. */
export const money = (n: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(n);
