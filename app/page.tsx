/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import Reveal from "@/components/Reveal";
import { CATEGORIES, COLOURS, PRODUCTS } from "@/lib/data";
const WORDS = ["Handmade", "Crochet", "Made with care", "Every stitch tells a story", "Bags", "Clothes", "Accessories"];
const STAR = ["#F4B6B9", "#F5D778", "#A9D1A4", "#9DB8F2"];
const bySlug = (s: string) => PRODUCTS.find((p) => p.slug === s)!;
export default function Home() {
  return (
    <>
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-14 md:grid-cols-2 md:py-24">
        <div>
          <p className="label rise text-[0.68rem] text-[#0B2C8F]">Handmade crochet</p>
          <h1 className="serif rise mt-5 text-5xl leading-[1.05] md:text-7xl" style={{ animationDelay: ".15s" }}>Every stitch<br />tells a <em className="text-[#0B2C8F]">story.</em></h1>
          <p className="rise mt-6 max-w-md text-lg text-[#0E0E10]/70" style={{ animationDelay: ".3s" }}>Bags, clothes and accessories, crocheted by hand in colours you&rsquo;ll love.</p>
          <div className="rise mt-9 flex flex-wrap gap-4" style={{ animationDelay: ".45s" }}>
            <Link href="/shop" className="btn bg-[#0B2C8F] text-white hover:bg-[#0E0E10]">Shop the collection</Link>
            <Link href="/custom-orders" className="btn border border-[#0E0E10] hover:bg-white">Design yours</Link>
          </div>
        </div>
        <div className="rise relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden bg-gradient-to-br from-[#DCE6F7] via-[#F8E3DD] to-[#F7EBC6]" style={{ animationDelay: ".3s" }}>
          <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 400 500" fill="none" aria-hidden="true"><path className="thread" pathLength="1" d="M30 450 C 20 150, 330 40, 372 240 S 250 470, 130 420" stroke="#0B2C8F" strokeWidth="1.4" strokeLinecap="round" /></svg>
          <img src="/images/wool.png" alt="A ball of royal blue wool with a black crochet hook" className="float absolute left-[20%] top-[16%] w-[62%]" />
          <img src="/images/wool-rose.png" alt="" aria-hidden="true" className="float2 absolute bottom-[6%] left-[4%] w-[34%]" />
          <img src="/images/wool-sun.png" alt="" aria-hidden="true" className="float3 absolute bottom-[4%] right-[4%] w-[30%]" />
          <img src="/images/wool-sage.png" alt="" aria-hidden="true" className="float2 absolute left-[4%] top-[6%] w-[24%]" />
        </div>
      </section>

      <div className="overflow-hidden bg-[#0B2C8F] py-4 text-white" aria-hidden="true">
        <div className="marquee">{[0, 1].map((k) => <div key={k} className="flex shrink-0 items-center">{WORDS.map((w, i) => <span key={w + k} className="serif px-8 text-lg italic">{w}<span className="ml-16" style={{ color: STAR[i % 4] }}>&#10022;</span></span>)}</div>)}</div>
      </div>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <Reveal><p className="label text-[0.68rem] text-[#B65A3A]">The collection</p><h2 className="serif mt-3 text-4xl md:text-5xl">Shop by category</h2></Reveal>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {CATEGORIES.map((c, i) => (
            <Reveal key={c.id} delay={i * 120}>
              <Link href={`/shop/${c.id}`} className="group relative block aspect-[4/5] overflow-hidden bg-[#F1EBE0]">
                <img src={c.img} alt={`${c.name}: handmade crochet`} className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0E0E10]/75 via-[#0E0E10]/5 to-transparent" />
                <span className="label absolute left-5 top-5 bg-white px-3 py-1 text-[0.58rem]">0{i + 1}</span>
                <div className="absolute bottom-0 left-0 p-7 text-white"><p className="serif text-4xl">{c.name}</p><p className="mt-1 text-sm opacity-85">{c.blurb}</p><p className="label mt-4 text-[0.62rem]">Explore <span className="inline-block transition duration-300 group-hover:translate-x-2">&rarr;</span></p></div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-[#EEF3FC]">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <Reveal><div className="flex items-end justify-between"><h2 className="serif text-4xl md:text-5xl">New arrivals</h2><Link href="/shop" className="label border-b border-[#0E0E10] pb-1 text-[0.62rem]">View all</Link></div></Reveal>
          <div className="mt-10 grid grid-cols-2 gap-6 md:grid-cols-4">{["one-shoulder-dress", "terracotta-handle-bag", "ribbed-beanie-grey", "striped-camp-shirt"].map((s, i) => <Reveal key={s} delay={i * 100}><ProductCard p={bySlug(s)} isNew /></Reveal>)}</div>
        </div>
      </section>

      <section className="bg-[#F8E6E0]">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 md:grid-cols-2">
          <Reveal>
            <div className="relative mx-auto w-full max-w-xs">
              <div className="absolute -inset-3 translate-x-3 translate-y-3 rounded-t-[999px] border border-[#B65A3A]/40" aria-hidden="true" />
              <div className="relative flex aspect-[3/4.4] items-end justify-center overflow-hidden rounded-t-[999px] bg-[#FBF1EC]"><img src="/images/bambam.png" alt="Bam Bam, the maker behind Bam Bam Hooks" className="h-[93%] w-auto" /></div>
            </div>
          </Reveal>
          <Reveal delay={150}>
            <p className="label text-[0.68rem] text-[#B65A3A]">Meet the maker</p>
            <h2 className="serif mt-4 text-4xl leading-tight md:text-5xl">The hands behind every stitch.</h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-[#0E0E10]/70">Every piece carries the uniqueness of the hands and imagination behind it. Bam Bam Hooks began with a childhood passion for creativity, and grew into a brand for handmade fashion and individuality.</p>
            <Link href="/our-story" className="btn mt-8 border border-[#0E0E10] hover:bg-[#0E0E10] hover:text-white">Read our story</Link>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-5 px-6 py-20 md:grid-cols-3">
        {[["Made by hand", "Every piece is crocheted stitch by stitch.", "#DDE8D6"], ["Made for you", "Personalised designs, sizes and colours.", "#F7EBC6"], ["Made with care", "Created with attention to every detail.", "#DCE6F7"]].map(([t, d, c], i) => <Reveal key={t} delay={i * 120}><div className="p-10 text-center" style={{ background: c }}><p className="serif text-2xl">{t}</p><p className="mt-2 text-sm text-[#0E0E10]/70">{d}</p></div></Reveal>)}
      </section>

      <section className="bg-gradient-to-br from-[#DCE6F7] via-[#F8E6E0] to-[#F7EBC6]">
        <div className="mx-auto max-w-3xl px-6 py-24 text-center">
          <Reveal>
            <p className="label text-[0.68rem] text-[#0B2C8F]">Custom orders</p>
            <h2 className="serif mt-4 text-4xl md:text-5xl">Pick your piece, size and colours.</h2>
            <div className="mt-8 flex flex-wrap justify-center gap-3" aria-hidden="true">{COLOURS.map(([id]) => <span key={id} className={`sw sw-${id} h-11 w-11 rounded-full ring-2 ring-white transition hover:scale-110`} />)}</div>
            <p className="mt-6 text-[#0E0E10]/70">Build your order in a few steps and send it straight to us on WhatsApp.</p>
            <Link href="/custom-orders" className="btn mt-8 bg-[#0E0E10] text-white hover:bg-[#0B2C8F]">Start a custom order</Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
