import SiteFooter from "@/components/site/SiteFooter";
import SiteHeader from "@/components/site/SiteHeader";

export const metadata = {
  title: "درباره عطاری",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main className="mx-auto max-w-5xl px-6 py-16">
        <div className="rounded-4xl bg-white/75 p-10 shadow-[0_24px_60px_rgba(58,38,20,0.15)]">
          <p className="text-sm text-(--sage)">داستان ما</p>
          <h1 className="mt-3 text-3xl font-semibold">عطاری مهرآسا</h1>
          <p className="mt-5 text-sm leading-7 text-(--ink-soft)">
            مهرآسا ترکیبی از عطاری سنتی و نگاه مدرن به سلامت است. ما با انتخاب
            گیاهان از مزارع معتبر، فرآوری بهداشتی و ترکیب های تازه، تجربه ای
            مطمئن برای خانواده ها فراهم می کنیم.
          </p>
          <p className="mt-4 text-sm leading-7 text-(--ink-soft)">
            تیم ما از مشاوران طب ایرانی و متخصصان کنترل کیفیت تشکیل شده است تا
            هر سفارش با دقت بررسی شود و بهترین نتیجه را به همراه داشته باشد.
          </p>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
