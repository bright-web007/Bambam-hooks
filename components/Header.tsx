import Link from "next/link";
import MobileMenu from "./MobileMenu";
import { WHATSAPP } from "@/lib/data";
import Image from "next/image";
import Logo from "../images/Bam-logo.jpeg"
export const NAV = [["Home", "/"], ["Shop", "/shop"], ["Custom orders", "/custom-orders"], ["Our story", "/our-story"], ["Contact", "/contact"]];
export default function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-[#0E0E10]/10 bg-[#FBF8F3]">
      <p className="label bg-[#0B2C8F] px-4 py-2 text-center text-[0.58rem] text-white">Handmade crochet bags, clothes &amp; accessories</p>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 md:px-6">
        <Link href="/" aria-label="Bam Bam Hooks, home">
          <Image src={Logo} alt="Bam Bam Hooks, home" width={120} height={120} className="h-10 w-auto" priority />
        </Link>
        <nav aria-label="Main" className="hidden gap-10 text-sm md:flex">{NAV.slice(1).map(([n, h]) => <Link key={h} href={h} className="navlink">{n}</Link>)}</nav>
        <div className="hidden md:block"><a href={WHATSAPP} className="btn border border-[#0E0E10] px-6 py-3 hover:bg-[#0E0E10] hover:text-white">Order</a></div>
        <MobileMenu items={NAV} />
      </div>
    </header>
  );
}
