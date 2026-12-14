import type { ReactNode } from "react";
export function Chip({ type = "radio", name, value, cat, children }: { type?: string; name: string; value: string; cat?: string; children: ReactNode }) {
  return (
    <label className="block cursor-pointer">
      <input type={type} name={name} value={value} data-cat={cat} className="peer sr-only" />
      <span className="flex min-h-14 items-center justify-center border border-[#0E0E10]/15 bg-white px-3 py-3 text-center text-sm transition hover:border-[#0B2C8F]/60 peer-checked:border-[#0B2C8F] peer-checked:bg-[#0B2C8F] peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#0B2C8F]">{children}</span>
    </label>
  );
}
export function Swatch({ type = "checkbox", name, id, label }: { type?: string; name: string; id: string; label: string }) {
  return (
    <label className="block cursor-pointer text-center">
      <input type={type} name={name} value={label} className="peer sr-only" />
      <span className={`sw sw-${id} mx-auto block h-14 w-14 rounded-full ring-1 ring-[#0E0E10]/20 transition duration-300 peer-checked:scale-110 peer-checked:ring-[3px] peer-checked:ring-[#0B2C8F] peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-[#0B2C8F]`} />
      <span className="mt-2 block text-xs text-[#0E0E10]/70 transition peer-checked:text-[#0B2C8F]">{label}</span>
    </label>
  );
}
