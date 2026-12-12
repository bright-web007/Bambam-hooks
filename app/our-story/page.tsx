/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import Reveal from "@/components/Reveal";
export const metadata = { title: "Our story | Bam Bam Hooks" };
export default function Story() {
  return (
    <section className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-[1fr_0.8fr] md:gap-20 md:py-24">
      <div>
        <p className="label rise text-[0.68rem] text-[#0B2C8F]">Our story</p>
        <h1 className="serif rise mt-4 text-4xl leading-tight md:text-6xl" style={{ animationDelay: ".1s" }}>From a childhood passion to a creative brand</h1>
        <div className="mt-10 space-y-6 text-lg leading-relaxed text-[#0E0E10]/75">
          <Reveal><p>Bam Bam Hooks was born from a childhood passion for creativity and the joy of bringing beautiful ideas to life.</p></Reveal>
          <Reveal><p>What started as a love for creating things gradually grew into something more meaningful: a brand built around the art of handmade craftsmanship, self-expression, and individuality.</p></Reveal>
          <Reveal><p>We believe that handmade fashion is more than just clothing; it&rsquo;s a beautiful expression of creativity, patience, and personal style. Every piece we create carries the uniqueness of the hands and imagination behind it.</p></Reveal>
          <Reveal><p>At Bam Bam Hooks, we are passionate about transforming yarn into beautiful, wearable creations that allow people to express themselves confidently and uniquely. From stylish crochet tops and dresses to bags, accessories, and personalised designs, every creation is made with care, creativity, and attention to detail.</p></Reveal>
          <Reveal><p>Our goal is simple: to celebrate the beauty of handmade fashion, inspire individuality, and make every piece feel special.</p></Reveal>
          <Reveal><p className="serif text-2xl italic text-[#0B2C8F]">Bam Bam Hooks. Every stitch tells a story.</p></Reveal>
        </div>
        <Link href="/shop" className="btn mt-10 bg-[#0B2C8F] text-white hover:bg-[#0E0E10]">Shop the collection</Link>
      </div>
      <Reveal className="md:pt-10">
        <div className="relative mx-auto w-full max-w-sm">
          <div className="absolute -inset-3 translate-x-3 translate-y-3 rounded-t-[999px] border border-[#0B2C8F]/35" aria-hidden="true" />
          <div className="relative flex aspect-[3/4.4] items-end justify-center overflow-hidden rounded-t-[999px] bg-[#EFE8DC]">
            <img src="/images/bambam.png" alt="Bam Bam, the maker behind Bam Bam Hooks, wearing a handmade crochet top" className="h-[93%] w-auto" />
          </div>
        </div>
        <p className="label mt-8 text-center text-[0.62rem]">Bam Bam &middot; the hands behind the brand</p>
      </Reveal>
    </section>
  );
}
