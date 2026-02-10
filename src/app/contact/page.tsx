import SiteFooter from "@/components/site/SiteFooter";
import SiteHeader from "@/components/site/SiteHeader";
import ContactForm from "./ContactForm";

export const metadata = {
  title: "تماس با ما",
};

export default function ContactPage() {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main className="mx-auto max-w-5xl px-6 py-16">
        <div className="grid gap-10 md:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[28px] bg-white/70 p-8 shadow-[0_24px_60px_rgba(58,38,20,0.16)]">
            <p className="text-sm text-(--sage)">در تماس باشید</p>
            <h1 className="mt-3 text-3xl font-semibold">مشاوره سریع عطاری</h1>
            <p className="mt-4 text-sm text-(--ink-soft)">
              سوالات خود را ثبت کنید تا مشاوران ما در کوتاه ترین زمان با شما
              تماس بگیرند.
            </p>
            <div className="mt-8 space-y-3 text-sm text-(--ink-soft)">
              <p>آدرس: تهران، خیابان بهار، پلاک ۲۳</p>
              <p>تلفن: ۰۲۱-۲۲۲۲۲۲۲۲</p>
              <p>پشتیبانی: همه روزه ۹ صبح تا ۱۰ شب</p>
            </div>
          </div>
          <div className="rounded-[28px] border border-white/60 bg-white/80 p-8">
            <ContactForm />
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
