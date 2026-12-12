import Link from "next/link";
export default function Legal({ title, intro, updated, sections, children }: { title: string; intro: string; updated: string; sections: [string, string[]][]; children?: React.ReactNode }) {
  return (
    <section className="mx-auto max-w-3xl px-6 py-16 md:py-24">
      <p className="label text-[0.68rem] text-[#0B2C8F]">Legal</p>
      <h1 className="serif rise mt-4 text-4xl md:text-6xl">{title}</h1>
      <p className="mt-4 text-sm text-[#0E0E10]/55">Last updated: {updated}</p>
      <p className="mt-8 text-lg leading-relaxed text-[#0E0E10]/75">{intro}</p>
      {children}
      <div className="mt-12 space-y-10">
        {sections.map(([h, ps], i) => (
          <div key={h} className="border-t border-[#0E0E10]/10 pt-8">
            <h2 className="serif text-2xl"><span className="mr-3 text-[#0B2C8F]">{String(i + 1).padStart(2, "0")}</span>{h}</h2>
            <div className="mt-4 space-y-3 leading-relaxed text-[#0E0E10]/75">{ps.map((p) => <p key={p}>{p}</p>)}</div>
          </div>
        ))}
      </div>
      <p className="mt-14 text-sm text-[#0E0E10]/60">Questions? <Link href="/contact" className="underline underline-offset-4">Contact us</Link>.</p>
    </section>
  );
}
