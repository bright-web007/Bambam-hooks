import Link from "next/link";
import { notFound } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import { CATEGORIES, PRODUCTS } from "@/lib/data";
export const dynamicParams = false;
export function generateStaticParams() { return CATEGORIES.map((c) => ({ category: c.id })); }
export default async function Category({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  const cat = CATEGORIES.find((c) => c.id === category);
  if (!cat) notFound();
  return (
    <section className="mx-auto max-w-7xl px-6 py-16">
      <h1 className="serif text-5xl">{cat.name}</h1>
      <p className="mt-3 text-[#0E0E10]/70">{cat.blurb}</p>
      <nav aria-label="Categories" className="label mt-6 flex flex-wrap gap-6 text-[0.65rem]">
        <Link href="/shop" className="pb-1 hover:text-[#0B2C8F]">All</Link>
        {CATEGORIES.map((c) => <Link key={c.id} href={`/shop/${c.id}`} className={`pb-1 ${c.id === cat.id ? "border-b border-[#0B2C8F] text-[#0B2C8F]" : "hover:text-[#0B2C8F]"}`}>{c.name}</Link>)}
      </nav>
      <div className="mt-10 grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4">{PRODUCTS.filter((p) => p.category === cat.id).map((p) => <ProductCard key={p.slug} p={p} />)}</div>
    </section>
  );
}
