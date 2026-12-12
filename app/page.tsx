/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { Icon } from "@/components/Ph";
import ProductCard from "@/components/ProductCard";
import Reveal from "@/components/Reveal";
import { CATEGORIES, PRODUCTS } from "@/lib/data";
const TILE: Record<string, string> = { bags: "bg-[#0B2C8F] text-white", clothes: "bg-[#0E0E10] text-white", accessories: "bg-[#E6DCC9] text-[#0E0E10]" };
const WORDS = ["Handmade", "Crochet", "Made with care", "Every stitch tells a story", "Bags", "Clothes", "Accessories"];
export default function Home() {
  return (
    <>
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-14 md:grid-cols-2 md:py-24">
        <div>
          <p className="label rise text-[0.68rem] text-[#0B2C8F]">Handmade crochet</p>
          <h1 className="serif rise mt-5 text-5xl leading-[1.05] md:text-7xl" style={{ animationDelay: ".15s" }}>Every stitch<br />tells a <em className="text-[#0B2C8F]">story.</em></h1>
          <p className="rise mt-6 max-w-md text-lg text-[#0E0E10]/70" style={{ animationDelay: ".3s" }}>Bags, clothes and accessories, crocheted by hand and made to be loved for years.</p>
          <div className="rise mt-9 flex flex-wrap gap-4" style={{ animationDelay: ".45s" }}>
            <Link href="/shop" className="btn bg-[#0B2C8F] text-white hover:bg-[#0E0E10]">Shop the collection</Link>
            <Link href="/custom-orders" className="btn border border-[#0E0E10] hover:bg-[#EEE7DB]">Custom orders</Link>
          </div>
        </div>
        <div className="rise relative mx-auto flex aspect-[4/5] w-full max-w-md items-center justify-center bg-[#F1EBE0]" style={{ animationDelay: ".3s" }}>
          <svg className="pointer-events-none absolute -inset-6 h-[calc(100%+3rem)] w-[calc(100%+3rem)]" viewBox="0 0 400 500" fill="none" aria-hidden="true"><path className="thread" pathLength="1" d="M30 450 C 20 150, 330 40, 372 240 S 250 470, 130 420" stroke="#0B2C8F" strokeWidth="1.4" strokeLinecap="round" /></svg>
          <img src="/images/wool.png" alt="A ball of royal blue wool with a black crochet hook" className="float relative w-3/4" />
        </div>
      </section>

      <div className="overflow-hidden border-y border-[#0E0E10]/10 bg-[#0E0E10] py-4 text-[#EFE8DC]" aria-hidden="true">
        <div className="marquee">{[0, 1].map((k) => <div key={k} className="flex shrink-0 items-center">{WORDS.map((w) => <span key={w + k} className="serif px-8 text-lg italic">{w}<span className="ml-16 text-[#6F8CFF]">&#10022;</span></span>)}</div>)}</div>
      </div>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <Reveal><p className="label text-[0.68rem] text-[#0B2C8F]">The collection</p><h2 className="serif mt-3 text-4xl md:text-5xl">Shop by category</h2></Reveal>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {CATEGORIES.map((c, i) => (
            <Reveal key={c.id} delay={i * 120}>
              <Link href={`/shop/${c.id}`} className={`group relative flex aspect-[4/5] flex-col justify-between overflow-hidden p-8 ${TILE[c.id]}`}>
                <span className="label text-[0.62rem] opacity-70">0{i + 1}</span>
                <Icon kind={c.id} className="absolute left-1/2 top-1/2 h-3/5 w-3/5 -translate-x-1/2 -translate-y-1/2 opacity-[0.22] transition duration-700 group-hover:scale-110 group-hover:opacity-40" />
                <div className="relative">
                  <p className="serif text-4xl">{c.name}</p>
                  <p className="mt-2 text-sm opacity-80">{c.blurb}</p>
                  <p className="label mt-5 text-[0.62rem]">Explore <span className="inline-block transition duration-300 group-hover:translate-x-2">&rarr;</span></p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-20">
        <Reveal><div className="flex items-end justify-between"><h2 className="serif text-4xl md:text-5xl">New arrivals</h2><Link href="/shop" className="label border-b border-[#0E0E10] pb-1 text-[0.62rem]">View all</Link></div></Reveal>
        <div className="mt-10 grid grid-cols-2 gap-6 md:grid-cols-4">{[PRODUCTS[0], PRODUCTS[3], PRODUCTS[7], PRODUCTS[4]].map((p, i) => <Reveal key={p.slug} delay={i * 100}><ProductCard p={p} /></Reveal>)}</div>
      </section>

      <section className="bg-[#F1EBE0]">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 md:grid-cols-2">
          <Reveal>
            <div className="relative mx-auto w-full max-w-xs">
              <div className="absolute -inset-3 translate-x-3 translate-y-3 rounded-t-[999px] border border-[#0B2C8F]/35" aria-hidden="true" />
              <div className="relative flex aspect-[3/4.4] items-end justify-center overflow-hidden rounded-t-[999px] bg-[#EFE8DC]"><img src="/images/bambam.png" alt="Bam Bam, the maker behind Bam Bam Hooks" className="h-[93%] w-auto" /></div>
            </div>
          </Reveal>
          <Reveal delay={150}>
            <p className="label text-[0.68rem] text-[#0B2C8F]">Meet the maker</p>
            <h2 className="serif mt-4 text-4xl leading-tight md:text-5xl">The hands behind every stitch.</h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-[#0E0E10]/70">Every piece carries the uniqueness of the hands and imagination behind it. Bam Bam Hooks began with a childhood passion for creativity, and grew into a brand for handmade fashion and individuality.</p>
            <Link href="/our-story" className="btn mt-8 border border-[#0E0E10] hover:bg-[#0E0E10] hover:text-white">Read our story</Link>
          </Reveal>
        </div>
      </section>

      <section className="bg-[#0B2C8F] text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-20 text-center md:grid-cols-3">
          {[["Made by hand", "Every piece is crocheted stitch by stitch."], ["Made for you", "Personalised designs, sizes and colours."], ["Made with care", "Created with attention to every detail."]].map(([t, d], i) => <Reveal key={t} delay={i * 120}><p className="serif text-2xl">{t}</p><p className="mt-2 text-sm text-white/75">{d}</p></Reveal>)}
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-24 text-center">
        <Reveal>
          <p className="label text-[0.68rem] text-[#0B2C8F]">Custom orders</p>
          <h2 className="serif mt-4 text-4xl md:text-5xl">Something made just for you.</h2>
          <p className="mt-5 text-[#0E0E10]/70">Choose a style, share your size and pick your yarn colour. We&rsquo;ll crochet it by hand.</p>
          <Link href="/custom-orders" className="btn mt-8 bg-[#0E0E10] text-white hover:bg-[#0B2C8F]">Start a custom order</Link>
        </Reveal>
      </section>
    </>
  );
}
