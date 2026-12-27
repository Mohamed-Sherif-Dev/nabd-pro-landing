import { Star } from "lucide-react";
import { productConfig } from "@/config/product";
import { SectionHeading } from "@/components/ui/SectionHeading";

const STAR_INDEXES = [1, 2, 3, 4, 5] as const;

export function ReviewsSection() {
  const hasDemoReviews = productConfig.reviews.some((review) => review.isDemo);

  return (
    <section id="reviews" className="bg-canvas py-14 sm:py-20">
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="آراء العملاء"
          title="تجارب استخدام واقعية للشكل العام للصفحة"
          subtitle={
            hasDemoReviews
              ? "ملاحظة: المراجعات المعروضة هنا تجريبية (Demo) لتوضيح التصميم، وتُستبدل بآراء العملاء الحقيقية عند الإطلاق."
              : "انطباعات عملائنا بعد تجربة المنتج."
          }
        />

        <div className="mt-10 grid gap-5 md:grid-cols-3 md:gap-6">
          {productConfig.reviews.map((review) => (
            <article
              key={review.id}
              className="flex h-full flex-col justify-between rounded-2xl border border-line bg-surface p-5 sm:p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div
                    className="inline-flex items-center gap-0.5"
                    aria-label={`تقييم ${review.rating} من 5 نجوم`}
                  >
                    {STAR_INDEXES.map((star) => (
                      <Star
                        key={star}
                        className={`h-4 w-4 ${
                          star <= review.rating
                            ? "fill-amber-offer text-amber-offer"
                            : "fill-slate-100 text-slate-200"
                        }`}
                        aria-hidden="true"
                      />
                    ))}
                  </div>

                  {review.isDemo ? (
                    <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-muted">
                      نموذج Demo
                    </span>
                  ) : null}
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-700">
                  “{review.comment}”
                </p>
              </div>

              <div className="mt-5 border-t border-line/80 pt-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-brand">
                    {review.name}
                  </span>
                  <span className="text-xs text-muted">{review.city}</span>
                </div>
                <p className="mt-1 text-xs text-cyan-deep">
                  {review.purchasedVariant}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}