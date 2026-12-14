/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import Reveal from "@/components/Reveal";
import ShopTabs from "@/components/ShopTabs";
import { GENDERS, PRODUCTS } from "@/lib/data";
export const metadata = { title: "Clothes | Bam Bam Hooks" };
export default function Clothes() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-16">
      <h1 className="serif rise text-5xl md:text-6xl">Clothes</h1>
      <p className="mt-3 text-[#0E0E10]/70">Handmade pieces for women and men.</p>
      <ShopTabs active="Clothes" />
      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {GENDERS.map((g, i) => (
          <Reveal key={g.id} delay={i * 120}>
            <Link href={`/shop/clothes/${g.id}`} className="group relative block aspect-[4/3] overflow-hidden bg-[#F1EBE0]">
              <img src={g.img} alt={`${g.name}'s crochet clothes`} className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0E0E10]/70 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 p-7 text-white"><p className="serif text-4xl">{g.name}</p><p className="mt-1 text-sm opacity-85">{g.blurb}</p><p className="label mt-4 text-[0.62rem]">Shop {g.name.toLowerCase()} <span className="inline-block transition duration-300 group-hover:translate-x-2">&rarr;</span></p></div>
            </Link>
          </Reveal>
        ))}
      </div>
      <h2 className="serif mt-16 text-3xl">All clothes</h2>
      <div className="mt-8 grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4">{PRODUCTS.filter((p) => p.category === "clothes").map((p) => <ProductCard key={p.slug} p={p} />)}</div>
    </section>
  );
}
