export const WHATSAPP = "https://wa.me/2348132976838";
export const PHONE = "0813 297 6838";
export const SOCIAL = { instagram: "https://www.instagram.com/Bambam_hooks", tiktok: "https://www.tiktok.com/@Bambam_hooks", handle: "@Bambam_hooks" };
export const CURRENCY = "₦"; // sample prices: update with her real prices
export const BRAND = "Bam Bam Hooks";
export type Category = "bags" | "clothes" | "accessories";
export const CATEGORIES: { id: Category; name: string; blurb: string }[] = [
  { id: "bags", name: "Bags", blurb: "Totes, clutches and everyday carry." },
  { id: "clothes", name: "Clothes", blurb: "Handmade tops, sets and dresses." },
  { id: "accessories", name: "Accessories", blurb: "The finishing touches." },
];
export type Product = { slug: string; name: string; category: Category; price: string; blurb: string };
export const PRODUCTS: Product[] = [
  { slug: "classic-tote", name: "Classic tote", category: "bags", price: "00,000", blurb: "A roomy everyday tote, crocheted by hand." },
  { slug: "mini-clutch", name: "Mini clutch", category: "bags", price: "00,000", blurb: "Small, structured and made for evenings." },
  { slug: "bucket-bag", name: "Bucket bag", category: "bags", price: "00,000", blurb: "A soft bucket bag with a drawstring top." },
  { slug: "crochet-top", name: "Crochet top", category: "clothes", price: "00,000", blurb: "A stylish handmade top in your colours." },
  { slug: "crochet-dress", name: "Crochet dress", category: "clothes", price: "00,000", blurb: "A statement dress, stitched slowly." },
  { slug: "cardigan", name: "Cardigan", category: "clothes", price: "00,000", blurb: "A light layer for every season." },
  { slug: "headband", name: "Headband", category: "accessories", price: "00,000", blurb: "A simple knotted band in soft yarn." },
  { slug: "scarf", name: "Scarf", category: "accessories", price: "00,000", blurb: "A fine-gauge scarf with a gentle drape." },
  { slug: "hair-wrap", name: "Hair wrap", category: "accessories", price: "00,000", blurb: "A small piece that finishes a look." },
];
export const COLOURS = [["Royal blue", "#0B2C8F"], ["Ink black", "#0E0E10"], ["Ivory", "#EFE8DC"], ["Sand", "#CDB79A"], ["Rose", "#C98C8C"]];
export const wa = (msg: string) => `${WHATSAPP}?text=${encodeURIComponent(msg)}`;
