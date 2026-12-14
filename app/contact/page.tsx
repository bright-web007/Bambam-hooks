import Reveal from "@/components/Reveal";
import { PHONE, SOCIAL, WHATSAPP } from "@/lib/data";
export const metadata = { title: "Contact | Bam Bam Hooks" };
const FAQ = [
  ["How do I place an order?", "Message us on WhatsApp with the piece you love, your size and your colours, and we will take it from there."],
  ["Do you make custom pieces?", "Yes. Use our custom order builder to choose your piece, size and colours, and it sends everything to us on WhatsApp."],
  ["What do you make?", "Crochet tops and dresses, bags, accessories and personalised designs, all made by hand."],
  ["Can I get a refund?", "Only if crafting has not started and you ask within 48 hours of confirmed payment. See our refund policy for details."],
];
export default function Contact() {
  return (
    <section className="mx-auto grid max-w-5xl gap-14 px-6 py-16 md:grid-cols-2 md:py-24">
      <Reveal>
        <h1 className="serif text-5xl">Get in touch.</h1>
        <p className="mt-5 text-[#0E0E10]/70">The fastest way to reach us is WhatsApp.</p>
        <a href={WHATSAPP} className="btn mt-8 bg-[#0B2C8F] text-white hover:bg-[#0E0E10]">Message on WhatsApp</a>
        <p className="mt-4 text-sm text-[#0E0E10]/60">{PHONE}</p>
        <p className="label mt-12 text-[0.62rem]">Follow along</p>
        <p className="mt-3"><a href={SOCIAL.instagram} className="navlink">Instagram {SOCIAL.handle}</a></p>
        <p className="mt-2"><a href={SOCIAL.tiktok} className="navlink">TikTok {SOCIAL.handle}</a></p>
        <p className="label mt-12 text-[0.62rem]">Working hours</p>
        <p className="mt-3">Monday to Saturday</p>
        <p className="text-[#0E0E10]/70">9AM to 6PM Nigeria time (WAT)<br />12PM to 9PM UAE time (GST)</p>
      </Reveal>
      <Reveal delay={120}>
        <h2 className="serif text-3xl">Questions</h2>
        <div className="mt-6 divide-y divide-[#0E0E10]/10 border-y border-[#0E0E10]/10">{FAQ.map(([q, a]) => <details key={q} className="py-4"><summary className="serif cursor-pointer text-lg">{q}</summary><p className="mt-2 text-sm leading-relaxed text-[#0E0E10]/70">{a}</p></details>)}</div>
      </Reveal>
    </section>
  );
}
