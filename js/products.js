/**
 * AROMA HOUSE - Official Product & Price Master Record
 * Authoritative Price Source: AROMA HOUSE Official Attar & Perfume Price List PDF
 * All prices strictly in Pakistani Rupees (PKR)
 */

const AROMA_PRODUCTS = [
  {
    id: "aroma-white",
    name: "AROMA WHITE",
    category: "Signature Collection",
    badge: "SIGNATURE",
    visual: "./assets/perfume-white.jpg",
    perfumeVisual: "./assets/perfume-white.jpg",
    visualAlt: "AROMA HOUSE Aroma White Bottle",
    attarPrices: { "3 ml": "PKR 420", "6 ml": "PKR 710", "12 ml": "PKR 1,290" },
    perfumePrices: { "3 ml": "PKR 380", "5 ml": "PKR 430", "10 ml": "PKR 560" }
  },
  {
    id: "aroma-supreme",
    name: "AROMA SUPREME",
    category: "Royal Reserve",
    badge: "ROYAL RESERVE",
    visual: "./assets/aroma-supreme.jpg",
    perfumeVisual: "./assets/perfume-supreme.jpg",
    visualAlt: "AROMA HOUSE Aroma Supreme Attar Bottle",
    attarPrices: { "3 ml": "PKR 260", "6 ml": "PKR 380", "12 ml": "PKR 630" },
    perfumePrices: { "3 ml": "PKR 340", "5 ml": "PKR 360", "10 ml": "PKR 420" }
  },
  {
    id: "aroma-sacred",
    name: "AROMA SACRED",
    category: "Sacred Heritage",
    badge: "SACRED HERITAGE",
    visual: "./assets/aroma-sacred.jpg",
    perfumeVisual: "./assets/perfume-sacred.jpg",
    visualAlt: "AROMA HOUSE Aroma Sacred Attar Bottle",
    attarPrices: { "3 ml": "PKR 340", "6 ml": "PKR 540", "12 ml": "PKR 960" },
    perfumePrices: { "3 ml": "PKR 360", "5 ml": "PKR 400", "10 ml": "PKR 490" }
  },
  {
    id: "aroma-ispahan",
    name: "AROMA ISPAHAN",
    category: "Signature Blend",
    badge: "SIGNATURE BLEND",
    visual: "./assets/aroma-ispahan.jpg",
    perfumeVisual: "./assets/perfume-ispahan.jpg",
    visualAlt: "AROMA HOUSE Aroma Ispahan Attar Bottle",
    attarPrices: { "3 ml": "PKR 510", "6 ml": "PKR 880", "12 ml": "PKR 1,640" },
    perfumePrices: { "3 ml": "PKR 400", "5 ml": "PKR 470", "10 ml": "PKR 630" }
  },
  {
    id: "aroma-silver-mist",
    name: "AROMA SILVER MIST",
    category: "Mist Reserve",
    badge: "SILVER MIST",
    visual: "./assets/aroma-silver-mist.jpg",
    perfumeVisual: "./assets/perfume-silver-mist.jpg",
    visualAlt: "AROMA HOUSE Aroma Silver Mist Attar Bottle",
    attarPrices: { "3 ml": "PKR 290", "6 ml": "PKR 440", "12 ml": "PKR 750" },
    perfumePrices: { "3 ml": "PKR 350", "5 ml": "PKR 370", "10 ml": "PKR 450" }
  },
  {
    id: "aroma-flora",
    name: "AROMA FLORA",
    category: "Botanical Collection",
    badge: "BOTANICAL",
    visual: "./assets/aroma-flora.jpg",
    perfumeVisual: "./assets/perfume-flora.jpg",
    visualAlt: "AROMA HOUSE Aroma Flora Attar Bottle",
    attarPrices: { "3 ml": "PKR 370", "6 ml": "PKR 610", "12 ml": "PKR 1,100" },
    perfumePrices: { "3 ml": "PKR 370", "5 ml": "PKR 410", "10 ml": "PKR 520" }
  },
  {
    id: "aroma-sports",
    name: "AROMA SPORTS",
    category: "Active Fresh Collection",
    badge: "FRESH EDITION",
    visual: "./assets/aroma-sports.jpg",
    perfumeVisual: "./assets/perfume-sports.jpg",
    visualAlt: "AROMA HOUSE Aroma Sports Attar Bottle",
    attarPrices: { "3 ml": "PKR 480", "6 ml": "PKR 810", "12 ml": "PKR 1,500" },
    perfumePrices: { "3 ml": "PKR 400", "5 ml": "PKR 450", "10 ml": "PKR 610" }
  },
  {
    id: "aroma-aventus",
    name: "AROMA AVENTUS",
    category: "Imperial Collection",
    badge: "IMPERIAL",
    visual: "./assets/aroma-aventus.jpg",
    perfumeVisual: "./assets/perfume-aventus.jpg",
    visualAlt: "AROMA HOUSE Aroma Aventus Attar Bottle",
    attarPrices: { "3 ml": "PKR 680", "6 ml": "PKR 1,220", "12 ml": "PKR 2,310" },
    perfumePrices: { "3 ml": "PKR 450", "5 ml": "PKR 540", "10 ml": "PKR 770" }
  },
  {
    id: "aroma-dunhil-noir",
    name: "AROMA DUNHIL NOIR",
    category: "Nocturnal Collection",
    badge: "NOIR RESERVE",
    visual: "./assets/aroma-dunhil-noir.jpg",
    perfumeVisual: "./assets/perfume-dunhil-noir.jpg",
    visualAlt: "AROMA HOUSE Aroma Dunhil Noir Attar Bottle",
    attarPrices: { "3 ml": "PKR 340", "6 ml": "PKR 540", "12 ml": "PKR 950" },
    perfumePrices: { "3 ml": "PKR 360", "5 ml": "PKR 390", "10 ml": "PKR 490" }
  },
  {
    id: "aroma-office-desire",
    name: "AROMA OFFICE DESIRE",
    category: "Executive Collection",
    badge: "EXECUTIVE",
    visual: "./assets/aroma-office-desire.jpg",
    perfumeVisual: "./assets/perfume-office-desire.jpg",
    visualAlt: "AROMA HOUSE Aroma Office Desire Attar Bottle",
    attarPrices: { "3 ml": "PKR 480", "6 ml": "PKR 810", "12 ml": "PKR 1,500" },
    perfumePrices: { "3 ml": "PKR 400", "5 ml": "PKR 450", "10 ml": "PKR 610" }
  },
  {
    id: "aroma-maracuja-impression",
    name: "AROMA MARACUJA IMPRESSION",
    category: "Exotic Impression",
    badge: "LIMITED EDITION",
    visual: "./assets/aroma-maracuja-impression.jpg",
    perfumeVisual: "./assets/perfume-maracuja.jpg",
    visualAlt: "AROMA HOUSE Aroma Maracuja Impression Attar Bottle",
    attarPrices: { "3 ml": "PKR 690", "6 ml": "PKR 1,250", "12 ml": "PKR 2,370" },
    perfumePrices: { "3 ml": "PKR 450", "5 ml": "PKR 540", "10 ml": "PKR 790" }
  }
];

if (typeof module !== "undefined" && module.exports) {
  module.exports = { AROMA_PRODUCTS };
}
