"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { PHONE, SOCIAL, WHATSAPP } from "@/lib/data";
export default function MobileMenu({ items }: { items: string[][] }) {
  const [open, setOpen] = useState(false);
  useEffect(() => { const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false); addEventListener("keydown", k); return () => removeEventListener("keydown", k); }, []);
  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; return () => { document.body.style.overflow = ""; }; }, [open]);
  const close = () => setOpen(false);
  return (
    <div className="md:hidden" data-menu data-open={open}>
      <button type="button" aria-label="Open menu" aria-expanded={open} data-menu-open onClick={() => setOpen(true)} className="-mr-2 p-2">
        <svg width="26" height="26" viewBox="0 0 26 26" fill="none" stroke="#0E0E10" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true"><path d="M3 8h20M3 13h20M3 18h12" /></svg>
      </button>
      <div data-menu-overlay onClick={close} className="menu-overlay" />
      <aside data-menu-panel className="menu-panel" aria-label="Menu" aria-hidden={!open}>
        <div className="flex items-center justify-between">
          <span className="label text-[0.62rem] text-[#0B2C8F]">Menu</span>
          <button type="button" aria-label="Close menu" data-menu-close onClick={close} className="-mr-2 p-2"><svg width="22" height="22" viewBox="0 0 22 22" stroke="#0E0E10" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true"><path d="M4 4l14 14M18 4 4 18" /></svg></button>
        </div>
        <nav className="mt-10 flex flex-col gap-1">
          {items.map(([n, h], i) => (<Link key={h} href={h} onClick={close} className="serif menu-link border-b border-[#0E0E10]/10 py-4 text-3xl" style={{ transitionDelay: `${150 + i * 70}ms` }}>{n}</Link>))}
        </nav>
        <div className="mt-auto pt-10">
          <a href={WHATSAPP} className="btn block bg-[#0B2C8F] text-center text-white">Order on WhatsApp</a>
          <p className="mt-5 text-sm text-[#0E0E10]/70">{PHONE}</p>
          <p className="mt-1 text-sm"><a href={SOCIAL.instagram} className="underline underline-offset-4">Instagram</a> &nbsp;·&nbsp; <a href={SOCIAL.tiktok} className="underline underline-offset-4">TikTok</a></p>
        </div>
      </aside>
    </div>
  );
}
