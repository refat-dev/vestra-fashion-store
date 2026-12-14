/**
 * Photography
 * -------------------------------------------------------------
 * Every photo is a free image from Unsplash (https://unsplash.com/license),
 * served from the Unsplash CDN. `by` is the photographer's Unsplash username,
 * shown in the image credits in the README. To use your own photos, replace
 * these ids or point `photoUrl` at your own CDN.
 */
export type Photo = { id: string; alt: string; by: string };

const p = (id: string, alt: string, by: string): Photo => ({ id, alt, by });

/** Build a sized, auto-format (WebP/AVIF) Unsplash CDN URL. */
export function photoUrl(img: Photo, w: number, h?: number) {
  return `https://images.unsplash.com/photo-${img.id}?auto=format&fit=crop&w=${w}${h ? `&h=${h}` : ""}&q=75`;
}

/** One photo per product, keyed by product slug. */
export const productPhotos: Record<string, Photo> = {
  "lilac-cloud-knit-sweater": p("1574201635302-388dd92a4c3f", "Model wearing a soft knit sweater", "valnastudio"),
  "saffron-wrap-midi-dress": p("1551672449-3a6d9b0301da", "Woman in a yellow dress leaning on a wall", "j_35mm"),
  "urban-utility-denim-jacket": p("1516257984-b1b4d707412e", "Man modelling a denim jacket", "isaaclramirez"),
  "everyday-organic-tee": p("1622445275463-afa2ab738c34", "Man in a white crew-neck tee", "mediamodifier"),
  "pleated-wide-leg-trousers": p("1687825515654-23620796760c", "Woman in a white top and green wide-leg trousers", "lauraaoliveira"),
  "poppy-a-line-skirt": p("1792963762353-59077f89f51f", "Woman in a tank top and skirt", "justbeingblythe"),
  "harbour-wool-overcoat": p("1619603364904-c0498317e145", "Man in a brown wool coat", "chernus_tr"),
  "coastline-linen-shirt": p("1627686011747-74adda3d2343", "Man in a white linen shirt beside a plant", "ricardoaaron"),
  "mini-explorer-shorts": p("1778788732561-a6f28431a2bd", "Young boy in a shirt and shorts", "dottied77"),
  "little-rainbow-tee": p("1600630243164-8e5ce5eb291e", "Boy in a purple crew-neck tee", "sergano"),
  "velvet-evening-gown": p("1773574488220-569921a63d39", "Woman in an elegant burgundy gown", "nkuleesparx"),
  "track-day-cargo-trousers": p("1652845008007-2a785735199c", "Person in a bomber jacket and cargo trousers", "ad2525132598"),
  "honey-cropped-cardigan": p("1782786980431-e0dcc25454c8", "Woman in a grey cardigan smiling outdoors", "alexandermassph"),
  "puffer-parka-junior": p("1662787271649-8843cc38454a", "Child in a red winter coat in the snow", "mattarnster"),
  "studio-bomber-jacket": p("1772394412721-0d3375db9e24", "Woman in a red and black jacket on a city street", "lhonkarwanhamasalih"),
  "weekend-chino-shorts": p("1621496503717-095a410e1566", "Man in a white tee and chino shorts", "b_atchison98"),
};

/** Shop-by-category cards, keyed by category name. */
export const categoryPhotos: Record<string, Photo> = {
  Jackets: p("1555583743-991174c11425", "Man in a washed denim jacket", "dascal"),
  Dresses: p("1584898663362-e4cc56fd3c37", "Woman in an orange dress in a green field", "anhthilam1"),
  Knitwear: p("1773747310674-b42a55d72003", "Cream fuzzy sweater on a hanger", "yuliia_pak"),
  Trousers: p("1789110520319-9bbec0598773", "Woman in a tan top and tailored trousers", "enginakyurt"),
  Coats: p("1737508945707-ebdccee97cc5", "Man in a trench coat walking down the street", "glassesshop_9"),
  Shirts: p("1713881842156-3d9ef36418cc", "Blue shirt drying on a clothes line", "tonnnyj"),
  Skirts: p("1607997637503-d4d8dee871e4", "Woman in a flowing white dress", "ling_hua"),
};

/** Editorial / layout photos used across the site. */
export const sitePhotos = {
  women: p("1613915617430-8ab0fd7c6baf", "Woman in a tailored blazer and trousers", "chyntiajuls"),
  kids: p("1516890896652-41ca1a35787c", "Two girls playing with a balloon", "cirala_sky"),
  men: p("1574180566232-aaad1b5b8450", "Man in a white tee and black denim", "brandomakesbranding"),
  summer: p("1525631754403-7657f7eac71e", "Woman in an orange summer dress", "brunxs"),
  newSeason: p("1604882767135-b41fac508fff", "Coats hanging on a clothing rack", "priscilladupreez"),
  saving: p("1768758533474-5cd148638a98", "Clothing store interior with racks of apparel", "lucabrndt"),
  about: p("1680835099030-9c7532f744f1", "Design studio with mannequins and sewing machines", "arawark"),
  newsletter: p("1571513800374-df1bbe650e56", "Woman holding a dried flower", "aiony"),
};

/** Journal cover photos, keyed by post slug. */
export const postPhotos: Record<string, Photo> = {
  "capsule-wardrobe-in-twelve-pieces": p("1490481651871-ab68de25d43d", "Clothes on wooden hangers", "priscilladupreez"),
  "how-to-care-for-knitwear": p("1517677208171-0bc6725a3e60", "Hands holding folded knitted textiles", "danielcgold"),
  "the-return-of-wide-leg-trousers": p("1789111161072-766f7c6284cc", "Woman in a white tee and wide-leg trousers", "enginakyurt"),
  "inside-our-recycled-denim-mill": p("1497997092403-f091fcf5b6c4", "Close-up of a sewing machine foot with thread", "unsplash"),
  "dressing-kids-for-play": p("1519226135464-df5a9dbcd2a5", "Boy playing on a swing", "anniespratt"),
  "occasion-wear-without-the-stress": p("1765229281761-3d51c3c7a8fe", "Woman in a sparkly gown at a restaurant", "fotografiaeditorial"),
};

/** Team portraits, keyed by name. */
export const teamPhotos: Record<string, Photo> = {
  "Maya Okafor": p("1573497019940-1c28c88b4f3e", "Portrait of Maya Okafor", "wocintechchat"),
  "Leo Brandt": p("1500648767791-00dcc994a43e", "Portrait of Leo Brandt", "juricakoletic"),
  "Sana Iqbal": p("1701096374092-bb70915fdc5c", "Portrait of Sana Iqbal", "spoelee4"),
  "Theo Marchetti": p("1507003211169-0a1dd7228f2d", "Portrait of Theo Marchetti", "miracletwentyone"),
};
