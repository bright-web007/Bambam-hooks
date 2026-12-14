/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import ProductOrder from "@/components/ProductOrder";
import { CURRENCY, PRODUCTS } from "@/lib/data";
export const dynamicParams = false;
export function generateStaticParams() { return PRODUCTS.map((p) => ({ slug: p.slug })); }
const DETAILS: [string, string][] = [["Product details", "Handmade to order, crocheted stitch by stitch. Small differences in stitching are part of the charm of every piece."], ["Delivery & refunds", "Delivery details are confirmed with you on WhatsApp. See our refund policy: a refund is possible only if crafting hasn't started and you ask within 48 hours of confirmed payment."], ["Care", "We share care guidance with every order. Gentle care will help your piece last."]];
export default async function Product({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = PRODUCTS.find((x) => x.slug === slug);
  if (!p) notFound();
  const back = p.gender ? `/shop/clothes/${p.gender}` : `/shop/${p.category}`;
  return (
    <>
      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-14 md:grid-cols-2 md:py-20">
        <div className="rise relative aspect-[4/5] overflow-hidden bg-[#F1EBE0]"><img src={p.img} alt={p.name} className="h-full w-full object-cover" /></div>
        <div className="rise" style={{ animationDelay: ".15s" }}>
          <p className="label text-[0.6rem] text-[#0E0E10]/55"><Link href="/shop" className="hover:text-[#0B2C8F]">Shop</Link> / <Link href={back} className="hover:text-[#0B2C8F]">{p.gender ? `${p.gender} clothes` : p.category}</Link></p>
          <h1 className="serif mt-4 text-4xl md:text-5xl">{p.name}</h1>
          <p className="mt-3 text-xl">{CURRENCY}{p.price}</p>
          <p className="mt-5 max-w-md text-[#0E0E10]/70">{p.blurb}</p>
          <ProductOrder p={p} />
          <div className="mt-10 divide-y divide-[#0E0E10]/10 border-y border-[#0E0E10]/10">{DETAILS.map(([t, d]) => <details key={t} className="py-4"><summary className="label cursor-pointer text-[0.65rem]">{t}</summary><p className="mt-3 text-sm leading-relaxed text-[#0E0E10]/70">{d}</p></details>)}</div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-6">
        <h2 className="serif text-3xl">You may also love</h2>
        <div className="mt-8 grid grid-cols-2 gap-6 md:grid-cols-4">{PRODUCTS.filter((x) => x.slug !== p.slug).slice(0, 4).map((x) => <ProductCard key={x.slug} p={x} />)}</div>
      </section>
    </>
  );
}
