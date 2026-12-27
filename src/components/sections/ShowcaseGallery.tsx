import Image from "next/image";
import { productConfig } from "@/config/product";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ShowcaseGallery() {
  return (
    <section id="showcase" className="bg-midnight py-14 text-white sm:py-20">
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="نظرة عن قرب"
          title="تفاصيل التصميم وجودة التصنيع"
          subtitle="صور توضح ملمس الخامات، شكل العلبة، وسهولة الاستخدام في حياتك اليومية."
          surface="dark"
        />

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {productConfig.showcase.map((item) => (
            <figure
              key={item.id}
              className="group overflow-hidden rounded-2xl border border-white/10 bg-navy-surface"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-900">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 768px) 92vw, 360px"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              <figcaption className="p-5">
                <h3 className="text-base font-bold text-white">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-dark">
                  {item.caption}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}