export const ICON: Record<string, string> = {
  bags: "M20 38h60l-5 44H25L20 38Zm14 0c0-12 6-20 16-20s16 8 16 20M30 56h40",
  clothes: "M38 16c4 8 20 8 24 0l14 14-10 12-6-4v44H40V38l-6 4-10-12 14-14Z",
  accessories: "M50 40c-14-18-34-6-24 10 6 10 24 12 24 12s18-2 24-12c10-16-10-28-24-10Zm0 0v22M38 66l-8 16m32-16 8 16",
};
export function Icon({ kind, className = "" }: { kind: string; className?: string }) {
  return (<svg viewBox="0 0 100 100" className={className} fill="none" stroke="currentColor" strokeWidth="1" strokeLinejoin="round" aria-hidden="true"><path d={ICON[kind]} /></svg>);
}
export default function Ph({ kind, className = "" }: { kind: string; className?: string }) {
  return (<div className={`ph flex items-center justify-center overflow-hidden ${className}`} role="img" aria-label="Product photo placeholder"><Icon kind={kind} className="h-1/3 w-1/3 text-[#0B2C8F]/50 transition duration-700 group-hover:scale-110" /></div>);
}
