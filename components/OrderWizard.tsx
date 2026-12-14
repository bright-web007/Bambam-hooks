import { Chip, Swatch } from "./Choices";
import { CLOTHES_SIZES, COLOURS, OTHER_SIZES, WA_NUMBER } from "@/lib/data";
const ITEMS: [string, string][] = [["Top", "clothes"], ["Dress", "clothes"], ["Two-piece set", "clothes"], ["Cardigan", "clothes"], ["Bag", "bags"], ["Beanie or accessory", "accessories"], ["Something else", "other"]];
function Title({ n, t, d }: { n: string; t: string; d?: string }) {
  return (<><p className="label text-[0.62rem] text-[#0B2C8F]">{n}</p><h2 className="serif mt-2 text-3xl md:text-4xl">{t}</h2>{d && <p className="mt-2 text-sm text-[#0E0E10]/65">{d}</p>}</>);
}
const Err = () => <p data-error hidden role="alert" className="mt-4 text-sm text-[#B65A3A]" />;
export default function OrderWizard() {
  return (
    <form data-wa-form data-wa={WA_NUMBER} data-intro="Hello Bam Bam Hooks, I'd like to place a custom order:" className="border border-[#0E0E10]/10 bg-white p-6 shadow-[0_30px_60px_-30px_rgba(11,44,143,.25)] md:p-10" noValidate>
      <div className="flex items-center justify-between"><p data-count className="label text-[0.62rem] text-[#0E0E10]/60">Step 01 / 05</p><p className="label text-[0.62rem] text-[#0B2C8F]">Custom order</p></div>
      <div className="mt-3 h-1 w-full bg-[#0E0E10]/10"><div data-bar className="h-full bg-gradient-to-r from-[#0B2C8F] via-[#E9B1B4] to-[#F5D778] transition-all duration-500" style={{ width: "20%" }} /></div>

      <div className="mt-10 min-h-[22rem]">
        <div data-step>
          <Title n="What would you like made?" t="Choose your piece" />
          <div data-field data-label="Item" data-required className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">{ITEMS.map(([l, c]) => <Chip key={l} name="item" value={l} cat={c}>{l}</Chip>)}</div>
          <Err />
        </div>
        <div data-step hidden data-only="clothes" data-skip="true">
          <Title n="Who is it for?" t="Women or men" />
          <div data-field data-label="For" data-required className="mt-8 grid grid-cols-2 gap-3 md:max-w-md"><Chip name="who" value="Women">Women</Chip><Chip name="who" value="Men">Men</Chip></div>
          <Err />
        </div>
        <div data-step hidden>
          <Title n="Pick your size" t="How should it fit?" d="Not sure? Choose custom measurements and we'll guide you on WhatsApp." />
          <div data-field data-label="Size" data-required data-size="clothes" data-skip="true" hidden className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">{CLOTHES_SIZES.map(([v, l]) => <Chip key={v} name="size" value={v}>{l}</Chip>)}</div>
          <div data-field data-label="Size" data-required data-size="other" className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">{OTHER_SIZES.map(([v, l]) => <Chip key={v} name="size" value={v}>{l}</Chip>)}</div>
          <Err />
        </div>
        <div data-step hidden>
          <Title n="Choose your colours" t="Colour your piece" d="Pick up to 3 yarn colours." />
          <div data-field data-label="Colours" data-required className="mt-8 grid grid-cols-3 gap-x-3 gap-y-6 sm:grid-cols-5">{COLOURS.map(([id, l]) => <Swatch key={id} name="colour" id={id} label={l} />)}</div>
          <Err />
        </div>
        <div data-step hidden>
          <Title n="Final details" t="A little more about you" />
          <div className="mt-8 space-y-5">
            <div data-field data-label="Name" data-required><label className="label text-[0.6rem]" htmlFor="o-name">Your name</label><input id="o-name" type="text" autoComplete="name" className="mt-2 w-full border border-[#0E0E10]/20 bg-[#FBF8F3] px-4 py-3 outline-none transition focus:border-[#0B2C8F]" /></div>
            <div data-field data-label="Delivery location"><label className="label text-[0.6rem]" htmlFor="o-loc">Delivery location (optional)</label><input id="o-loc" type="text" className="mt-2 w-full border border-[#0E0E10]/20 bg-[#FBF8F3] px-4 py-3 outline-none transition focus:border-[#0B2C8F]" /></div>
            <div data-field data-label="Notes"><label className="label text-[0.6rem]" htmlFor="o-notes">Notes, inspiration or deadline (optional)</label><textarea id="o-notes" rows={4} className="mt-2 w-full border border-[#0E0E10]/20 bg-[#FBF8F3] px-4 py-3 outline-none transition focus:border-[#0B2C8F]" /></div>
          </div>
          <Err />
        </div>
        <div data-step hidden>
          <Title n="Review" t="Everything look right?" d="Press send and WhatsApp will open with your order ready to go." />
          <div data-summary className="mt-8" />
          <p className="mt-6 text-xs text-[#0E0E10]/55">We&rsquo;ll confirm the details, price and payment with you on WhatsApp.</p>
        </div>
      </div>

      <div className="mt-8 flex items-center justify-between border-t border-[#0E0E10]/10 pt-6">
        <button type="button" data-back hidden className="label text-[0.65rem] underline underline-offset-8">&larr; Back</button>
        <span />
        <button type="button" data-next className="btn bg-[#0B2C8F] text-white hover:bg-[#0E0E10]">Continue</button>
        <button type="submit" data-send hidden className="btn bg-[#0B2C8F] text-white hover:bg-[#0E0E10]">Send on WhatsApp</button>
      </div>
    </form>
  );
}
