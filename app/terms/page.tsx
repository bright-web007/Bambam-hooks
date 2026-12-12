import Legal from "@/components/Legal";
export const metadata = { title: "Terms & conditions | Bam Bam Hooks" };
const S: [string, string[]][] = [
  ["About these terms", ["These terms apply to every order placed with Bam Bam Hooks, whether through our website, WhatsApp, Instagram or TikTok. By placing an order you agree to them."]],
  ["Our products", ["Every piece is handmade. Small differences in stitching, size and shape are part of what makes each creation unique, and are not defects.", "Colours may look slightly different on your screen than in person, and yarn dye lots can vary a little between batches."]],
  ["Placing an order", ["Orders are placed by messaging us on WhatsApp. Your order is confirmed once we have agreed the details with you and your payment is confirmed.", "Please check that the piece, size, colour and delivery details are correct before you pay."]],
  ["Prices and payment", ["Prices are shown in the currency listed and may change without notice, but a confirmed order will always keep the price agreed at the time.", "Payment must be confirmed before we begin crafting your piece. We will share payment details with you by message."]],
  ["Custom and personalised orders", ["Custom pieces are made to the measurements, colours and designs you provide. Please make sure your measurements are accurate, as we craft to the details you give us.", "Changes to a custom order can only be made before crafting begins."]],
  ["Making and delivery", ["Because each piece is made to order, crafting takes time. We will tell you the expected time when we confirm your order.", "Delivery times depend on your location and the delivery service used. We are not responsible for delays caused by couriers or events outside our control, but we will help you follow up."]],
  ["Refunds", ["Our refund rules are set out in our Refund policy, which forms part of these terms. In short, a refund is possible only if crafting has not started and the request is made within 48 hours of confirmed payment."]],
  ["Care of your piece", ["We will share care guidance with your order. Following it will help your piece last. Damage caused by misuse or incorrect care is not covered."]],
  ["Our designs and content", ["All designs, photographs, text and branding on this site belong to Bam Bam Hooks. Please do not copy, reproduce or sell them without our written permission."]],
  ["Limits of responsibility", ["We take great care with every piece, but to the extent allowed by law we are not liable for indirect or consequential losses arising from your use of our products or website."]],
  ["Changes to these terms", ["We may update these terms from time to time. The version on this page at the time you place your order is the one that applies to it."]],
  ["Contact us", ["For any question about these terms, message us on WhatsApp on 0813 297 6838 or through Instagram or TikTok at @Bambam_hooks."]],
];
export default function Terms() {
  return <Legal title="Terms & conditions" updated="December 2026" intro="Welcome to Bam Bam Hooks. These terms explain how ordering, payment and delivery work, so that everything is clear and fair for you and for us." sections={S} />;
}
