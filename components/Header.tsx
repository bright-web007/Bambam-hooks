import Link from "next/link";
import MobileMenu from "./MobileMenu";
import Image from "next/image";
import BamBamLogo from "../images/Bam-logo.jpeg";
import { WHATSAPP } from "@/lib/data";
export const NAV = [["Home", "/"], ["Shop", "/shop"], ["Custom orders", "/custom-orders"], ["Our story", "/our-story"], ["Contact", "/contact"]];
export default function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-[#0E0E10]/10 bg-[#FBF8F3]">
      <p className="label bg-[#0B2C8F] px-4 py-2 text-center text-[0.58rem] text-white">Handmade crochet bags, clothes &amp; accessories</p>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 md:px-6">
        {/* <Link href="/" aria-label="Bam Bam Hooks, home" className="serif text-2xl leading-none tracking-wide md:text-[1.7rem]"><span className="text-[#0B2C8F]">Bam Bam</span> Hooks</Link> */}
        <Link href="/"><Image src={BamBamLogo} alt="Bam Bam Hooks logo" width={120} height={1} className="md:w-[180px] md:h-[1px]" /></Link>
        <nav aria-label="Main" className="hidden gap-10 text-sm md:flex">{NAV.slice(1).map(([n, h]) => <Link key={h} href={h} className="navlink">{n}</Link>)}</nav>
        <div className="hidden md:block"><a href={WHATSAPP} className="btn border border-[#0E0E10] px-6 py-3 hover:bg-[#0E0E10] hover:text-white">Order</a></div>
        <MobileMenu items={NAV} />
      </div>
    </header>
  );
}
