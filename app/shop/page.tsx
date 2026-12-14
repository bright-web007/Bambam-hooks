import ProductCard from "@/components/ProductCard";
import ShopTabs from "@/components/ShopTabs";
import { PRODUCTS } from "@/lib/data";
export const metadata = { title: "Shop | Bam Bam Hooks" };
export default function Shop() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-16">
      <h1 className="serif rise text-5xl md:text-6xl">Shop</h1>
      <ShopTabs active="All" />
      <div className="mt-10 grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4">{PRODUCTS.map((p) => <ProductCard key={p.slug} p={p} />)}</div>
    </section>
  );
}
