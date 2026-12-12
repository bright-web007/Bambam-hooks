import Legal from "@/components/Legal";
export const metadata = { title: "Refund policy | Bam Bam Hooks" };
const S: [string, string[]][] = [
  ["When a refund is possible", ["Every piece is handmade to order, so refunds are limited. A refund is possible only when both of these are true: crafting of your piece has not started, and you ask for the refund within 48 hours of your payment being confirmed."]],
  ["How to ask for a refund", ["Message us on WhatsApp on 0813 297 6838 as soon as you decide, with your name and order details. The 48 hours are counted from the time we confirm your payment.", "We will check whether crafting has started and let you know our answer by message."]],
  ["When a refund is not possible", ["Once crafting has started, we cannot offer a refund, because the yarn and hours of work have already gone into your piece.", "A request made more than 48 hours after confirmed payment cannot be refunded, even if crafting has not yet started.", "Custom and personalised pieces follow the same rule: refunds are only possible before crafting begins."]],
  ["How an approved refund is paid", ["Approved refunds are returned to you using the original payment method where possible. We will confirm the details with you by message."]],
  ["If something is not right", ["If your order arrives damaged or not as we agreed, please contact us as soon as possible with clear photos. We will review it carefully and work with you to find a fair solution."]],
];
export default function Refund() {
  return (
    <Legal title="Refund policy" updated="December 2026" intro="We pour time and care into every stitch. This policy explains clearly when a refund is possible, so there are no surprises." sections={S}>
      <div className="mt-10 border-l-2 border-[#0B2C8F] bg-[#F1EBE0] p-6">
        <p className="label text-[0.62rem] text-[#0B2C8F]">The short version</p>
        <p className="serif mt-3 text-xl leading-snug">Refunds are possible if crafting hasn&rsquo;t started <em>and</em> you ask within 48 hours of confirmed payment.</p>
      </div>
    </Legal>
  );
}
