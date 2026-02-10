export default function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-white/40 bg-white/60">
      <div className="mx-auto grid max-w-6xl gap-6 px-6 py-10 text-sm text-(--ink-soft) md:grid-cols-3">
        <div>
          <p className="text-base font-semibold text-black">عطاری مهرآسا</p>
          <p className="mt-3">
            گیاهان اصیل ایرانی، ترکیب های تازه و نسخه های شخصی سازی شده.
          </p>
        </div>
        <div>
          <p className="text-base font-semibold text-black">ساعت کاری</p>
          <p className="mt-3">هر روز ۹ صبح تا ۹ شب</p>
          <p className="mt-2">پاسخگویی تلفنی تا ساعت ۱۰ شب</p>
        </div>
        <div>
          <p className="text-base font-semibold text-black">آدرس فروشگاه</p>
          <p className="mt-3">تهران، خیابان بهار، پلاک ۲۳</p>
          <p className="mt-2">شماره تماس: ۰۲۱-۲۲۲۲۲۲۲۲</p>
        </div>
      </div>
    </footer>
  );
}
