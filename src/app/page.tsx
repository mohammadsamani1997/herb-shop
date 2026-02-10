import Link from "next/link";
import SiteFooter from "@/components/site/SiteFooter";
import SiteHeader from "@/components/site/SiteHeader";
import ProductPreview from "@/components/site/ProductPreview";
import ServiceHighlight from "@/components/site/ServiceHighlight";

const featuredProducts = [
  {
    title: "چای آرامش شبانه",
    description: "ترکیب بابونه، به لیمو و اسطوخودوس برای خواب عمیق.",
    price: "۲۴۰ هزار تومان",
  },
  {
    title: "دمنوش انرژی روز",
    description: "زنجبیل، لیموعمانی و دارچین برای شروع صبح.",
    price: "۱۹۸ هزار تومان",
  },
  {
    title: "ترکیب پوست روشن",
    description: "گل محمدی، بیدمشک و برگ توت برای طراوت پوست.",
    price: "۲۶۵ هزار تومان",
  },
];

const services = [
  {
    title: "مشاوره تخصصی",
    description: "نسخه های گیاهی بر اساس مزاج و سبک زندگی.",
  },
  {
    title: "ترکیبات اختصاصی",
    description: "ترکیب های تازه در لحظه و بسته بندی سفارشی.",
  },
  {
    title: "ارسال سریع",
    description: "تحویل در همان روز برای محدوده شهری.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen text-right">
      <SiteHeader />
      <main>
        <section className="mx-auto max-w-6xl px-6 py-16">
          <div className="grid gap-10 md:grid-cols-[1.1fr_0.9fr]">
            <div className="rounded-4xl bg-[linear-gradient(140deg,#fff8ee_0%,#f8e6d2_50%,#f5d7c5_100%)] p-10 shadow-[0_35px_80px_rgba(58,38,20,0.2)]">
              <p className="text-sm text-(--sage)">عطاری مهرآسا</p>
              <h1 className="mt-4 text-4xl font-semibold leading-[1.4]">
                عطاری مدرن با رایحه اصالت ایرانی
              </h1>
              <p className="mt-5 text-base text-(--ink-soft)">
                انتخاب گیاهان اصیل، ترکیب های سفارشی و مشاوره تخصصی برای تندرستی
                روزمره.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/products"
                  className="rounded-full bg-(--copper) px-6 py-3 text-sm font-semibold text-white shadow-lg"
                >
                  مشاهده محصولات
                </Link>
                <Link
                  href="/contact"
                  className="rounded-full border border-(--copper) px-6 py-3 text-sm font-semibold text-(--copper)"
                >
                  مشاوره سریع
                </Link>
              </div>
            </div>
            <div className="grid gap-6">
              <div className="rounded-[28px] bg-(--card) p-6 shadow-[0_20px_40px_rgba(58,38,20,0.15)]">
                <p className="text-sm text-(--sage)">ویترین امروز</p>
                <h2 className="mt-3 text-2xl font-semibold">
                  ترکیب های گرم زمستانی
                </h2>
                <p className="mt-3 text-sm text-(--ink-soft)">
                  دارچین، زنجبیل و زعفران؛ گرما برای جسم و جان.
                </p>
              </div>
              <div className="rounded-[28px] border border-white/60 bg-white/70 p-6 backdrop-blur">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-(--sage)">ساعت کاری</span>
                  <span className="font-semibold">۹ صبح تا ۹ شب</span>
                </div>
                <div className="mt-4 flex items-center justify-between text-sm">
                  <span className="text-(--sage)">ارسال ویژه</span>
                  <span className="font-semibold">کمتر از ۳ ساعت</span>
                </div>
                <div className="mt-4 flex items-center justify-between text-sm">
                  <span className="text-(--sage)">مشاوره</span>
                  <span className="font-semibold">رایگان برای سفارشات</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-12">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-(--sage)">محبوب ترین ها</p>
              <h2 className="mt-2 text-2xl font-semibold">پیشنهادهای عطاری</h2>
            </div>
            <Link
              href="/products"
              className="text-sm font-semibold text-(--copper)"
            >
              همه محصولات
            </Link>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {featuredProducts.map((product) => (
              <ProductPreview key={product.title} {...product} />
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-12">
          <div className="rounded-4xl bg-white/80 p-10 shadow-[0_24px_70px_rgba(58,38,20,0.14)]">
            <div className="flex flex-wrap items-start justify-between gap-8">
              <div>
                <p className="text-sm text-(--sage)">خدمات ویژه</p>
                <h2 className="mt-2 text-2xl font-semibold">
                  همراهی کامل در مسیر سلامت
                </h2>
              </div>
              <Link
                href="/services"
                className="rounded-full bg-(--sage) px-6 py-3 text-sm font-semibold text-white"
              >
                مشاهده خدمات
              </Link>
            </div>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {services.map((service) => (
                <ServiceHighlight key={service.title} {...service} />
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
