export const WA_NUMBER = "2348132976838";
export const WHATSAPP = `https://wa.me/${WA_NUMBER}`;
export const PHONE = "0813 297 6838";
export const SOCIAL = { instagram: "https://www.instagram.com/Bambam_hooks", tiktok: "https://www.tiktok.com/@Bambam_hooks", handle: "@Bambam_hooks" };
export const CURRENCY = "₦"; // sample prices: update with her real prices
export type Category = "bags" | "clothes" | "accessories";
export type Gender = "women" | "men";
export const CATEGORIES: { id: Category; name: string; blurb: string; img: string }[] = [
  { id: "bags", name: "Bags", blurb: "Totes, clutches and everyday carry.", img: "/images/cat-bags.jpg" },
  { id: "clothes", name: "Clothes", blurb: "Handmade pieces for women and men.", img: "/images/cat-clothes.jpg" },
  { id: "accessories", name: "Accessories", blurb: "The finishing touches.", img: "/images/cat-accessories.jpg" },
];
export const GENDERS: { id: Gender; name: string; blurb: string; img: string }[] = [
  { id: "women", name: "Women", blurb: "Dresses, tops and sets.", img: "/images/women.jpg" },
  { id: "men", name: "Men", blurb: "Shirts, vests and layers.", img: "/images/men.jpg" },
];
export type Product = { slug: string; name: string; category: Category; gender?: Gender; price: string; blurb: string; img: string };
// Sample catalogue built from placeholder photos: replace with her own pieces, photos and prices
export const PRODUCTS: Product[] = [
  { slug: "terracotta-handle-bag", name: "Terracotta handle bag", category: "bags", price: "00,000", blurb: "A chunky, structured handle bag in warm terracotta.", img: "/images/bag-rust.jpg" },
  { slug: "sand-handle-bag", name: "Sand handle bag", category: "bags", price: "00,000", blurb: "A soft sand-coloured bag with a sculpted handle.", img: "/images/bag-sand.jpg" },
  { slug: "cream-handle-bag", name: "Cream handle bag", category: "bags", price: "00,000", blurb: "A clean cream bag that goes with everything.", img: "/images/bag-cream.jpg" },
  { slug: "one-shoulder-dress", name: "One-shoulder dress", category: "clothes", gender: "women", price: "00,000", blurb: "A flared one-shoulder dress with an openwork bodice.", img: "/images/women.jpg" },
  { slug: "striped-camp-shirt", name: "Striped camp shirt", category: "clothes", gender: "men", price: "00,000", blurb: "A short-sleeve crochet shirt with arched stripes.", img: "/images/men.jpg" },
  { slug: "ribbed-beanie-grey", name: "Ribbed beanie, grey", category: "accessories", price: "00,000", blurb: "A snug ribbed beanie with a turn-up brim.", img: "/images/beanie-grey.jpg" },
  { slug: "ribbed-beanie-sand", name: "Ribbed beanie, sand", category: "accessories", price: "00,000", blurb: "The same soft rib in a warm sand shade.", img: "/images/beanie-sand.jpg" },
];
export const COLOURS = [["royal", "Royal blue"], ["sky", "Sky blue"], ["ink", "Ink black"], ["ivory", "Ivory"], ["sand", "Sand"], ["blush", "Blush rose"], ["terracotta", "Terracotta"], ["sage", "Sage green"], ["butter", "Butter yellow"], ["lilac", "Lilac"]];
export const CLOTHES_SIZES = [["XS", "Extra small (XS)"], ["S", "Small (S)"], ["M", "Medium (M)"], ["L", "Large (L)"], ["XL", "Extra large (XL)"], ["XXL", "XXL"], ["Custom measurements", "Custom measurements"]];
export const OTHER_SIZES = [["Small", "Small"], ["Medium", "Medium"], ["Large", "Large"], ["Custom size", "Custom size"]];
