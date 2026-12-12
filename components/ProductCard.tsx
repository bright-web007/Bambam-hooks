import Link from "next/link";
import Ph from "./Ph";
import { CURRENCY, type Product } from "@/lib/data";
export default function ProductCard({ p }: { p: Product }) {
  return (
    <Link href={`/product/${p.slug}`} className="group block">
      <Ph kind={p.category} className="aspect-[4/5] transition group-hover:brightness-95" />
      <p className="label mt-4 text-[0.62rem] text-[#0B2C8F]">{p.category}</p>
      <p className="serif mt-1 text-xl">{p.name}</p>
      <p className="mt-1 text-sm text-[#0E0E10]/65">{CURRENCY}{p.price}</p>
    </Link>
  );
}
