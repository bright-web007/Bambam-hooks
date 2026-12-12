import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { CATEGORIES, PRODUCTS } from "@/lib/data";
export const metadata = { title: "Shop | Bam Bam Hooks" };
export default function Shop() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-16">
      <h1 className="serif text-5xl">Shop</h1>
      <nav aria-label="Categories" className="label mt-6 flex flex-wrap gap-6 text-[0.65rem]">
        <span className="border-b border-[#0B2C8F] pb-1 text-[#0B2C8F]">All</span>
        {CATEGORIES.map((c) => <Link key={c.id} href={`/shop/${c.id}`} className="pb-1 hover:text-[#0B2C8F]">{c.name}</Link>)}
      </nav>
      <div className="mt-10 grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4">{PRODUCTS.map((p) => <ProductCard key={p.slug} p={p} />)}</div>
    </section>
  );
}
