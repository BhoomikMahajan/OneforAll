
const productImages = {
  // Vegetables
  tomatoes:
    "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=600",
  potatoes:
    "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=600",
  onions:
    "https://images.unsplash.com/photo-1508747703725-719777637510?w=600",
  cucumber:
    "https://images.unsplash.com/photo-1604977042946-1eecc30f269e?w=600",
  spinach:
    "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=600",
  carrots:
    "https://images.unsplash.com/photo-1445282768818-728615cc910a?w=600",

  // Grocery and Staples
  "wheat atta":
    "https://geodservice.com/product-images/db2e8ec8151878389ee6a9cd4552c2c3.jpg",
  "basmati rice":
    "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=600",
  "toor dal":
    "https://dukaan.b-cdn.net/500x500/webp/4624468/aa9a5fd7-f120-4c54-a969-59e70a9c5162/01-fea9f5a4-4cb6-48dc-b8d7-0ed843e668e3.jpeg",
  sugar:
    "https://www.madhursugar.com/assets/images/adv-pack-green.png",

  // Dairy Products
  milk:
    "https://rukminim2.flixcart.com/image/612/612/xif0q/milk/r/w/0/500-cow-milk-pouch-plain-amul-original-imah2hrzzpz2hmeh.jpeg?q=70",
  paneer:
    "https://www.quicklly.com/upload_images/product/1656266368-amul-malai-paneer-block.jpg",
  curd:
    "https://www.starquik.com/cdn/shop/files/Amul_Premium_Dahi_400_Gm_Front_93f4c4f8-8272-443e-aa35-e18da07151f4.jpg?v=1751629295&width=1445",
  bread:
    "https://www.starquik.com/cdn/shop/files/SQ102413_FOP_2e86e54d-125a-4d83-b2f2-69fd62ab7ac7.jpg?v=1776848350",

  
// Oil and Household Products
"sunflower oil":
  "https://www.haniffaonline.com/cdn/shop/products/4100698.jpg?v=1615896128",

"desi ghee":
  "https://cdn.dmart.in/images/products/IGhee1LAMUL3378xx260521_5_B.jpg",

"dishwash liquid":
  "https://static.wixstatic.com/media/a962c7_9190f0d56ca748dd89921aa88e0559f9~mv2.jpg/v1/fit/w_500%2Ch_500%2Cq_90/file.jpg",

"detergent":
  "https://www.starquik.com/cdn/shop/files/SQ102502_8e8c128c-f16e-49e5-bfef-751e1aa1ae70.jpg?v=1751628438",
  // Fruits
  apples:
    "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=600",
  bananas:
    "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=600"
};

const fallbackImage =
  "https://placehold.co/600x600/f4f5ef/555555?text=OneForAll+Product";

// Product name aliases
const productAliases = {
  panner: "paneer",
  "wheat flour": "wheat atta",
  atta: "wheat atta",
  "wheat aata": "wheat atta",
  "wheat aata wheat flour": "wheat atta",
  "wheat atta wheat flour": "wheat atta",
  "arhar dal": "toor dal",
  "arhar": "toor dal",
  dahi: "curd",
  "amul dahi": "curd",
  "amul milk": "milk",
  "amul paneer": "paneer",
  "amul ghee": "desi ghee",
  "pure ghee": "desi ghee",
  "vim liquid": "dishwash liquid",
  "vim dishwash liquid": "dishwash liquid"
};

// Normalize product names
const normalizeProductName = (name) => {
  return name
    .toLowerCase()
    .trim()
    .replace(/[()]/g, " ")
    .replace(/[-_]/g, " ")
    .replace(/\s+/g, " ");
};

export const getProductImage = (productName) => {
  if (!productName) return fallbackImage;

  const normalizedName = normalizeProductName(productName);

  const finalName =
    productAliases[normalizedName] || normalizedName;

  return productImages[finalName] || fallbackImage;
};
