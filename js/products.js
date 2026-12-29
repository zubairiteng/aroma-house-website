/**
 * AROMA HOUSE - Official Product & Price Master Record
 * Authoritative Price Source: Price List Aroma House.pdf
 * All verified prices strictly in Pakistani Rupees (PKR)
 */

const AROMA_PRODUCTS = [
  {
    id: "oud-supreme-elevation",
    name: "OUD SUPREME ELEVATION",
    category: "Elevation Series • Royal Reserve",
    badge: "ROYAL RESERVE",
    concentration: "Concentrated Perfume Oil / Attar",
    featured: true,
    visual: "./assets/aroma-supreme.jpg",
    visualAlt: "AROMA HOUSE Aroma Supreme Luxury Attar Bottle",
    prices: {
      "3ml": 251,
      "6ml": 371,
      "12ml": 621
    },
    formattedPrices: {
      "3ml": "PKR 251",
      "6ml": "PKR 371",
      "12ml": "PKR 621"
    }
  },
  {
    id: "silver-oud-elevation-v-2025",
    name: "SILVER OUD ELEVATION V-2025",
    category: "Elevation Series • Millésime 2025",
    badge: "MILLÉSIME 2025",
    concentration: "Concentrated Perfume Oil / Attar",
    featured: true,
    visual: "./assets/aroma-silver-mist.jpg",
    visualAlt: "AROMA HOUSE Aroma Silver Mist Luxury Attar Bottle",
    prices: {
      "3ml": 281,
      "6ml": 432,
      "12ml": 743
    },
    formattedPrices: {
      "3ml": "PKR 281",
      "6ml": "PKR 432",
      "12ml": "PKR 743"
    }
  },
  {
    id: "ghilaf-e-kaba-elevation",
    name: "GHILAF-E-KABA ELEVATION",
    category: "Elevation Series • Sacred Heritage",
    badge: "SACRED HERITAGE",
    concentration: "Concentrated Perfume Oil / Attar",
    featured: true,
    visual: "./assets/aroma-sacred.jpg",
    visualAlt: "AROMA HOUSE Aroma Sacred Luxury Attar Bottle",
    prices: {
      "3ml": 335,
      "6ml": 540,
      "12ml": 959
    },
    formattedPrices: {
      "3ml": "PKR 335",
      "6ml": "PKR 540",
      "12ml": "PKR 959"
    }
  },
  {
    id: "white-oud-elevation",
    name: "WHITE OUD ELEVATION",
    category: "Elevation Series • Best Seller",
    badge: "BEST SELLER",
    concentration: "Concentrated Perfume Oil / Attar",
    featured: true,
    visual: "./assets/white-oud-elevation.jpg",
    visualAlt: "AROMA HOUSE White Oud Elevation Luxury Perfume Bottle",
    prices: {
      "3ml": 416,
      "6ml": 702,
      "12ml": 1283
    },
    formattedPrices: {
      "3ml": "PKR 416",
      "6ml": "PKR 702",
      "12ml": "PKR 1,283"
    }
  },
  {
    id: "oud-ispahan-elevation",
    name: "OUD ISPAHAN ELEVATION",
    category: "Elevation Series • Signature Blend",
    badge: "SIGNATURE BLEND",
    concentration: "Concentrated Perfume Oil / Attar",
    featured: true,
    visual: "./assets/aroma-ispahan.jpg",
    visualAlt: "AROMA HOUSE Aroma Ispahan Luxury Attar Bottle",
    prices: {
      "3ml": 504,
      "6ml": 878,
      "12ml": 1634
    },
    formattedPrices: {
      "3ml": "PKR 504",
      "6ml": "PKR 878",
      "12ml": "PKR 1,634"
    }
  }
];

const AROMA_SIGNATURE_EDITIONS = [
  {
    id: "aroma-office-desire",
    name: "AROMA OFFICE DESIRE",
    category: "Executive Collection",
    badge: "EXECUTIVE",
    concentration: "Concentrated Perfume Oil / Attar",
    visual: "./assets/aroma-office-desire.jpg",
    visualAlt: "AROMA HOUSE Aroma Office Desire Luxury Attar Bottle"
  },
  {
    id: "aroma-aventus",
    name: "AROMA AVENTUS",
    category: "Imperial Collection",
    badge: "IMPERIAL",
    concentration: "Concentrated Perfume Oil / Attar",
    visual: "./assets/aroma-aventus.jpg",
    visualAlt: "AROMA HOUSE Aroma Aventus Luxury Attar Bottle"
  },
  {
    id: "aroma-dunhil-noir",
    name: "AROMA DUNHIL NOIR",
    category: "Nocturnal Collection",
    badge: "NOIR RESERVE",
    concentration: "Concentrated Perfume Oil / Attar",
    visual: "./assets/aroma-dunhil-noir.jpg",
    visualAlt: "AROMA HOUSE Aroma Dunhil Noir Luxury Attar Bottle"
  },
  {
    id: "aroma-maracuja-impression",
    name: "AROMA MARACUJA IMPRESSION",
    category: "Exotic Impression",
    badge: "LIMITED EDITION",
    concentration: "Concentrated Perfume Oil / Attar",
    visual: "./assets/aroma-maracuja-impression.jpg",
    visualAlt: "AROMA HOUSE Aroma Maracuja Impression Luxury Attar Bottle"
  },
  {
    id: "aroma-flora",
    name: "AROMA FLORA",
    category: "Botanical Collection",
    badge: "BOTANICAL",
    concentration: "Concentrated Perfume Oil / Attar",
    visual: "./assets/aroma-flora.jpg",
    visualAlt: "AROMA HOUSE Aroma Flora Luxury Attar Bottle"
  },
  {
    id: "aroma-sports",
    name: "AROMA SPORTS",
    category: "Active Fresh Collection",
    badge: "FRESH EDITION",
    concentration: "Concentrated Perfume Oil / Attar",
    visual: "./assets/aroma-sports.jpg",
    visualAlt: "AROMA HOUSE Aroma Sports Luxury Attar Bottle"
  }
];

if (typeof module !== "undefined" && module.exports) {
  module.exports = { AROMA_PRODUCTS, AROMA_SIGNATURE_EDITIONS };
}
