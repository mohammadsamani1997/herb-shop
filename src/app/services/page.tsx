import SiteFooter from "@/components/site/SiteFooter";
import SiteHeader from "@/components/site/SiteHeader";

const services = [
  {
    title: "نسخه های ترکیبی ویژه",
    description: "ترکیب دقیق گیاهان بر اساس مزاج، خواب و انرژی روزانه.",
  },
  {
    title: "مشاوره تخصصی",
    description: "جلسات کوتاه تلفنی برای انتخاب دمنوش مناسب شرایط شما.",
  },
  {
    title: "سفارش عمده",
    description: "همکاری با کافه ها و مجموعه های ورزشی با بسته بندی اختصاصی.",
  },
];

export const metadata = {
  title: "خدمات عطاری",
};

export default function ServicesPage() {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-6 py-16">
        <div className="rounded-4xl bg-white/75 p-10 shadow-[0_24px_60px_rgba(58,38,20,0.15)]">
          <p className="text-sm text-(--sage)">خدمات ما</p>
          <h1 className="mt-3 text-3xl font-semibold">
            همراهی کامل برای سلامت طبیعی
          </h1>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {services.map((service) => (
              <div
                key={service.title}
                className="rounded-3xl border border-white/60 bg-white/80 p-6"
              >
                <h3 className="text-lg font-semibold">{service.title}</h3>
                <p className="mt-3 text-sm text-(--ink-soft)">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
