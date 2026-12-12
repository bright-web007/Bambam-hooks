import Link from "next/link";
import { notFound } from "next/navigation";
import Ph from "@/components/Ph";
import { COLOURS, CURRENCY, PRODUCTS, wa } from "@/lib/data";
export const dynamicParams = false;
export function generateStaticParams() { return PRODUCTS.map((p) => ({ slug: p.slug })); }
export default async function Product({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = PRODUCTS.find((x) => x.slug === slug);
  if (!p) notFound();
  return (
    <section className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-2">
      <Ph kind={p.category} className="aspect-[4/5]" />
      <div>
        <Link href={`/shop/${p.category}`} className="label text-[0.62rem] text-[#0B2C8F]">&larr; {p.category}</Link>
        <h1 className="serif mt-4 text-4xl md:text-5xl">{p.name}</h1>
        <p className="mt-3 text-xl">{CURRENCY}{p.price}</p>
        <p className="mt-6 max-w-md text-[#0E0E10]/70">{p.blurb}</p>
        <p className="label mt-8 text-[0.62rem]">Colour</p>
        <ul className="mt-3 flex gap-3">{COLOURS.map(([n, c]) => <li key={n} title={n} className="h-8 w-8 rounded-full border border-[#0E0E10]/20" style={{ background: c }} />)}</ul>
        <a href={wa(`Hello, I'd like to order the ${p.name}.`)} className="btn mt-10 bg-[#0B2C8F] text-white hover:bg-[#0E0E10]">Order on WhatsApp</a>
        <ul className="mt-10 space-y-2 border-t border-[#0E0E10]/10 pt-6 text-sm text-[#0E0E10]/70"><li>Handmade to order</li><li>Sizing and care guide available on request</li></ul>
      </div>
    </section>
  );
}
