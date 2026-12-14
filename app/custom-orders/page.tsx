import OrderWizard from "@/components/OrderWizard";
import { COLOURS } from "@/lib/data";
export const metadata = { title: "Custom orders | Bam Bam Hooks" };
export default function Custom() {
  return (
    <section className="bg-gradient-to-b from-[#EEF3FC] via-[#FBF8F3] to-[#FBF8F3]">
      <div className="mx-auto max-w-4xl px-6 py-16 md:py-24">
        <p className="label rise text-[0.68rem] text-[#0B2C8F]">Custom orders</p>
        <h1 className="serif rise mt-4 text-5xl md:text-6xl" style={{ animationDelay: ".1s" }}>Made just for you.</h1>
        <p className="rise mt-5 max-w-xl text-[#0E0E10]/70" style={{ animationDelay: ".2s" }}>Choose your piece, size and colours in a few quick steps. We&rsquo;ll open WhatsApp with everything ready to send.</p>
        <div className="rise mt-6 flex flex-wrap gap-2" aria-hidden="true" style={{ animationDelay: ".3s" }}>{COLOURS.map(([id]) => <span key={id} className={`sw sw-${id} h-7 w-7 rounded-full ring-2 ring-white`} />)}</div>
        <div className="rise mt-10" style={{ animationDelay: ".35s" }}><OrderWizard /></div>
      </div>
    </section>
  );
}
