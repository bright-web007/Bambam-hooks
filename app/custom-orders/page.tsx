import { COLOURS, wa } from "@/lib/data";
export const metadata = { title: "Custom orders | Bam Bam Hooks" };
const STEPS = [["Choose a style", "A bag, a set, a dress or an accessory."], ["Share your details", "Your size, your colours and any inspiration."], ["We crochet it by hand", "Made slowly, stitch by stitch."], ["Delivered to you", "Packed with care and sent to your door."]];
export default function Custom() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-16">
      <p className="label text-[0.68rem] text-[#0B2C8F]">Custom orders</p>
      <h1 className="serif mt-4 text-5xl">Made just for you.</h1>
      <p className="mt-5 max-w-xl text-[#0E0E10]/70">Tell us what you have in mind and we&rsquo;ll bring it to life in yarn.</p>
      <ol className="mt-14 grid gap-8 md:grid-cols-4">{STEPS.map(([t, d], i) => <li key={t} className="border-t border-[#0B2C8F] pt-5"><span className="serif text-4xl text-[#0B2C8F]">0{i + 1}</span><p className="serif mt-3 text-xl">{t}</p><p className="mt-2 text-sm text-[#0E0E10]/70">{d}</p></li>)}</ol>
      <p className="label mt-16 text-[0.62rem]">Yarn colours</p>
      <ul className="mt-4 flex flex-wrap gap-6">{COLOURS.map(([n, c]) => <li key={n} className="text-center text-xs"><span className="mx-auto block h-14 w-14 rounded-full border border-[#0E0E10]/15" style={{ background: c }} /><span className="mt-2 block">{n}</span></li>)}</ul>
      <a href={wa("Hello, I'd like to place a custom order.")} className="btn mt-14 bg-[#0B2C8F] text-white hover:bg-[#0E0E10]">Start on WhatsApp</a>
    </section>
  );
}
