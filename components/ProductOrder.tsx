import { Chip, Swatch } from "./Choices";
import { CLOTHES_SIZES, COLOURS, OTHER_SIZES, WA_NUMBER, type Product } from "@/lib/data";
export default function ProductOrder({ p }: { p: Product }) {
  const sizes = p.category === "clothes" ? CLOTHES_SIZES : OTHER_SIZES;
  return (
    <form data-wa-form data-wa={WA_NUMBER} data-intro="Hello Bam Bam Hooks, I'd like to order:" noValidate className="mt-8">
      <div data-field data-label="Piece"><input type="hidden" value={p.name} /></div>
      <p className="label text-[0.62rem]">Colour</p>
      <div data-field data-label="Colour" data-required className="mt-4 grid grid-cols-5 gap-x-2 gap-y-5">{COLOURS.map(([id, l]) => <Swatch key={id} type="radio" name="colour" id={id} label={l} />)}</div>
      <p className="label mt-8 text-[0.62rem]">Size</p>
      <div data-field data-label="Size" data-required className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">{sizes.map(([v, l]) => <Chip key={v} name="size" value={v}>{l}</Chip>)}</div>
      <div data-field data-label="Notes" className="mt-8"><label className="label text-[0.6rem]" htmlFor="p-notes">Notes (optional)</label><textarea id="p-notes" rows={3} className="mt-2 w-full border border-[#0E0E10]/20 bg-white px-4 py-3 outline-none transition focus:border-[#0B2C8F]" /></div>
      <p data-error hidden role="alert" className="mt-4 text-sm text-[#B65A3A]" />
      <button type="submit" className="btn mt-6 w-full bg-[#0B2C8F] text-center text-white hover:bg-[#0E0E10]">Order on WhatsApp</button>
    </form>
  );
}
