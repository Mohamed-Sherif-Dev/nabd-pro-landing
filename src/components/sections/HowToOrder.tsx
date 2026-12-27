import { productConfig } from "@/config/product";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function HowToOrder() {
  return (
    <section id="how-to-order" className="border-b border-line bg-surface py-14 sm:py-20">
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="طلب سريع وبسيط"
          title="اطلب في 3 خطوات فقط"
          subtitle="بدون تسجيل حساب أو سلة مشتريات — أسرع مسار من الاختيار لتأكيد الطلب."
        />

        <ol className="mt-10 grid gap-5 md:grid-cols-3 md:gap-6">
          {productConfig.orderSteps.map((item) => (
            <li
              key={item.step}
              className="relative rounded-2xl border border-line bg-canvas p-6"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand text-sm font-bold text-cyan-electric tabular-nums">
                0{item.step}
              </span>

              <h3 className="mt-4 text-base font-bold text-brand sm:text-lg">
                {item.title}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-muted">
                {item.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}