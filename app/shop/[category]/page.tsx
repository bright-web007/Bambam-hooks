import { notFound } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import ShopTabs from "@/components/ShopTabs";
import { CATEGORIES, PRODUCTS } from "@/lib/data";
export const dynamicParams = false;
export function generateStaticParams() { return CATEGORIES.filter((c) => c.id !== "clothes").map((c) => ({ category: c.id })); }
export default async function Category({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  const cat = CATEGORIES.find((c) => c.id === category && c.id !== "clothes");
  if (!cat) notFound();
  return (
    <section className="mx-auto max-w-7xl px-6 py-16">
      <h1 className="serif rise text-5xl md:text-6xl">{cat.name}</h1>
      <p className="mt-3 text-[#0E0E10]/70">{cat.blurb}</p>
      <ShopTabs active={cat.name} />
      <div className="mt-10 grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4">{PRODUCTS.filter((p) => p.category === cat.id).map((p) => <ProductCard key={p.slug} p={p} />)}</div>
    </section>
  );
}
