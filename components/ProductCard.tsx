/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { CURRENCY, type Product } from "@/lib/data";
export default function ProductCard({ p, isNew = false }: { p: Product; isNew?: boolean }) {
  const label = p.gender ? `${p.gender === "women" ? "Women" : "Men"} · ${p.category}` : p.category;
  return (
    <Link href={`/product/${p.slug}`} className="group block">
      <div className="relative aspect-[4/5] overflow-hidden bg-[#F1EBE0]">
        <img src={p.img} alt={p.name} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
        {isNew && <span className="label absolute left-3 top-3 bg-white px-2.5 py-1 text-[0.56rem] text-[#B65A3A]">New</span>}
      </div>
      <p className="label mt-4 text-[0.6rem] text-[#0B2C8F]">{label}</p>
      <p className="serif mt-1 text-xl">{p.name}</p>
      <p className="mt-1 text-sm text-[#0E0E10]/65">{CURRENCY}{p.price}</p>
    </Link>
  );
}
