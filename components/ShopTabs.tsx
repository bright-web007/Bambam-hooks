import Link from "next/link";
const TABS = [["All", "/shop"], ["Bags", "/shop/bags"], ["Clothes", "/shop/clothes"], ["Accessories", "/shop/accessories"]];
export default function ShopTabs({ active }: { active: string }) {
  return (
    <nav aria-label="Categories" className="label mt-8 flex flex-wrap gap-x-8 gap-y-3 text-[0.65rem]">
      {TABS.map(([n, h]) => <Link key={h} href={h} className={`pb-1 transition ${n === active ? "border-b-2 border-[#0B2C8F] text-[#0B2C8F]" : "hover:text-[#0B2C8F]"}`}>{n}</Link>)}
    </nav>
  );
}
