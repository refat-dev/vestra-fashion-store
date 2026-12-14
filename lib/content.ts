/**
 * Editorial content (blog posts, FAQ, team). All copy is original.
 */
export interface Post {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string; // ISO
  readMins: number;
  tint: string;
  body: string[]; // paragraphs; "## " prefix renders a sub-heading
}

export const posts: Post[] = [
  {
    slug: "capsule-wardrobe-in-twelve-pieces",
    title: "Build a Capsule Wardrobe in Twelve Pieces",
    excerpt: "Fewer clothes, more outfits. A practical formula for a wardrobe that works every single morning.",
    category: "Style Guide",
    date: "2026-11-28",
    readMins: 6,
    tint: "#FFE08A",
    body: [
      "A capsule wardrobe is not about owning less for the sake of it. It is about owning pieces that talk to each other, so every top works with every bottom and getting dressed takes a minute instead of twenty.",
      "## Start with a colour story",
      "Pick two neutrals and one accent. Cream and ink with a saffron accent, for example, gives you endless combinations without a single clash.",
      "## The twelve",
      "Two tees, one linen shirt, one knit, one cardigan, two trousers, one skirt or short, one dress, one jacket, one coat and one wildcard you truly love. That wildcard is what makes the capsule feel like you.",
      "## Rotate with the seasons",
      "Swap three or four pieces each season instead of rebuilding from scratch. Your capsule evolves, and your spending stays calm.",
    ],
  },
  {
    slug: "how-to-care-for-knitwear",
    title: "How to Care for Knitwear So It Lasts a Decade",
    excerpt: "Washing, drying, de-pilling and storing. The small habits that keep sweaters looking brand new.",
    category: "Care",
    date: "2026-11-12",
    readMins: 4,
    tint: "#E0D4FF",
    body: [
      "Good knitwear is an investment, and like any investment it rewards a little attention.",
      "## Wash less, air more",
      "Wool is naturally odour resistant. Most of the time a night on a hanger by an open window is all a sweater needs.",
      "## Dry flat, always",
      "Hanging a wet knit stretches it permanently. Roll it in a towel to remove water, then lay it flat and reshape it by hand.",
      "## Store folded",
      "Fold sweaters and store them with cedar blocks. Hangers create shoulder bumps that never quite go away.",
    ],
  },
  {
    slug: "the-return-of-wide-leg-trousers",
    title: "The Return of the Wide-Leg Trouser",
    excerpt: "Why the most comfortable silhouette of the decade is also the most elegant — and how to wear it.",
    category: "Trends",
    date: "2026-10-30",
    readMins: 5,
    tint: "#F6C7D0",
    body: [
      "After years of skinny everything, the wide leg has quietly taken over runways and streets alike.",
      "## Proportion is everything",
      "Balance volume on the bottom with something neat on top: a tucked tee, a cropped cardigan or a fitted knit.",
      "## Mind the hem",
      "Wide legs look best grazing the floor with your shoes on. A tailor can fix the length in ten minutes.",
    ],
  },
  {
    slug: "inside-our-recycled-denim-mill",
    title: "Inside Our Recycled Denim Mill",
    excerpt: "We visited the mill that turns post-consumer jeans into the fabric of our Urban Utility jacket.",
    category: "Sustainability",
    date: "2026-10-14",
    readMins: 7,
    tint: "#BFE3F5",
    body: [
      "Every Urban Utility jacket contains roughly 30% recycled cotton from old jeans that would otherwise go to landfill.",
      "## From fibre to fabric",
      "Old denim is sorted by shade, shredded back into fibre and blended with organic cotton for strength.",
      "## Water matters",
      "The mill recycles 85% of its process water, and the indigo is applied with a foam-dye method that uses a fraction of the usual amount.",
    ],
  },
  {
    slug: "dressing-kids-for-play",
    title: "Dressing Kids for Real Play",
    excerpt: "Clothes for climbing, puddle-jumping and everything in between — without sacrificing style.",
    category: "Kids",
    date: "2026-09-22",
    readMins: 3,
    tint: "#CDEAC0",
    body: [
      "Kids' clothes have one job: to keep up. Look for elastic waists, reinforced knees and fabrics that survive the washing machine.",
      "## Let them choose",
      "Offer two good options and let your child pick. Ownership turns getting dressed from a battle into a game.",
    ],
  },
  {
    slug: "occasion-wear-without-the-stress",
    title: "Occasion Wear Without the Stress",
    excerpt: "Weddings, galas, big birthdays. A calm checklist for looking incredible at every event this season.",
    category: "Style Guide",
    date: "2026-09-05",
    readMins: 5,
    tint: "#FFD6C9",
    body: [
      "Event invitations arrive and panic sets in. It does not have to.",
      "## Decode the dress code",
      "Black tie optional means a floor-length gown or a sharp cocktail dress. When in doubt, go one step dressier.",
      "## Fit beats price",
      "A perfectly tailored mid-price dress beats an expensive one that pulls at the seams. Budget for alterations.",
    ],
  },
];

export const faqs = [
  { q: "How long does delivery take?", a: "Standard delivery takes 3–5 working days. Express delivery arrives in 1–2 working days. Orders over $150 ship free." },
  { q: "What is your returns policy?", a: "You can return unworn items with tags within 30 days for a full refund. Returns are free for members." },
  { q: "How do I track my order?", a: "After checkout you receive an order number. Enter it with your email on the Order Tracking page to see live status." },
  { q: "Do you ship internationally?", a: "Yes, we ship to 40+ countries. Duties and taxes are calculated at checkout so there are no surprises." },
  { q: "How do I find my size?", a: "Every product page has a size guide with measurements in cm and inches. Between sizes? Size up for a relaxed fit." },
  { q: "Are your materials sustainable?", a: "Over 70% of our collection uses organic, recycled or certified materials. Each product page lists the exact composition." },
];

export const team = [
  { name: "Maya Okafor", role: "Founder & Creative Director", tint: "#FFE08A" },
  { name: "Leo Brandt", role: "Head of Design", tint: "#BFE3F5" },
  { name: "Sana Iqbal", role: "Sustainability Lead", tint: "#CDEAC0" },
  { name: "Theo Marchetti", role: "Customer Experience", tint: "#F6C7D0" },
];

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
