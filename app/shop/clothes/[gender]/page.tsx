import Link from "next/link";
import { notFound } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import ShopTabs from "@/components/ShopTabs";
import { GENDERS, PRODUCTS } from "@/lib/data";
export const dynamicParams = false;
export function generateStaticParams() { return GENDERS.map((g) => ({ gender: g.id })); }
export default async function Gender({ params }: { params: Promise<{ gender: string }> }) {
  const { gender } = await params;
  const g = GENDERS.find((x) => x.id === gender);
  if (!g) notFound();
  const items = PRODUCTS.filter((p) => p.category === "clothes" && p.gender === g.id);
  return (
    <section className="mx-auto max-w-7xl px-6 py-16">
      <h1 className="serif rise text-5xl md:text-6xl">{g.name}&rsquo;s clothes</h1>
      <p className="mt-3 text-[#0E0E10]/70">{g.blurb}</p>
      <ShopTabs active="Clothes" />
      <div className="label mt-6 flex gap-6 text-[0.62rem]"><Link href="/shop/clothes" className="pb-1 hover:text-[#0B2C8F]">All clothes</Link>{GENDERS.map((x) => <Link key={x.id} href={`/shop/clothes/${x.id}`} className={`pb-1 ${x.id === g.id ? "border-b border-[#B65A3A] text-[#B65A3A]" : "hover:text-[#B65A3A]"}`}>{x.name}</Link>)}</div>
      <div className="mt-10 grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4">{items.map((p) => <ProductCard key={p.slug} p={p} />)}</div>
    </section>
  );
}
