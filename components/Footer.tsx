import Link from "next/link";
import { CATEGORIES, PHONE, SOCIAL, WHATSAPP } from "@/lib/data";
export default function Footer() {
  return (
    <footer className="mt-24 bg-[#0E0E10] text-[#EFE8DC]">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="serif text-3xl text-white"><span className="text-[#6F8CFF]">Bam Bam</span> Hooks</p>
          <p className="serif mt-4 text-xl italic text-[#EFE8DC]/85">Every stitch tells a story.</p>
          <p className="mt-4 max-w-sm text-sm text-[#EFE8DC]/65">Handmade crochet bags, clothes and accessories, made with care.</p>
          <div className="mt-6 flex gap-5 text-sm"><a href={SOCIAL.instagram} className="navlink-d">Instagram</a><a href={SOCIAL.tiktok} className="navlink-d">TikTok</a></div>
        </div>
        <div className="md:col-span-2"><p className="label text-[0.62rem] text-white">Shop</p><ul className="mt-4 space-y-2 text-sm text-[#EFE8DC]/80">{CATEGORIES.map((c) => <li key={c.id}><Link href={`/shop/${c.id}`} className="navlink-d">{c.name}</Link></li>)}</ul></div>
        <div className="md:col-span-2"><p className="label text-[0.62rem] text-white">Help</p><ul className="mt-4 space-y-2 text-sm text-[#EFE8DC]/80"><li><Link href="/custom-orders" className="navlink-d">Custom orders</Link></li><li><Link href="/our-story" className="navlink-d">Our story</Link></li><li><Link href="/contact" className="navlink-d">Contact &amp; FAQ</Link></li><li><Link href="/terms" className="navlink-d">Terms &amp; conditions</Link></li><li><Link href="/refund-policy" className="navlink-d">Refund policy</Link></li></ul></div>
        <div className="md:col-span-3"><p className="label text-[0.62rem] text-white">Order</p><a href={WHATSAPP} className="mt-4 block text-sm text-[#EFE8DC]/80 hover:text-white">WhatsApp {PHONE}</a><p className="mt-3 text-sm text-[#EFE8DC]/60">Monday to Saturday<br />9AM to 6PM (WAT)</p></div>
      </div>
      <p className="border-t border-white/10 px-6 py-5 text-center text-xs text-[#EFE8DC]/55">&copy; 2026 Bam Bam Hooks. All rights reserved.</p>
    </footer>
  );
}
