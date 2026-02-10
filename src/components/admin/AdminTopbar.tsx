export default function AdminTopbar() {
  return (
    <div className="flex items-center justify-between border-b border-white/40 bg-white/60 px-6 py-4">
      <div>
        <p className="text-xs text-(--sage)">مدیریت</p>
        <p className="text-lg font-semibold">داشبورد عطاری</p>
      </div>
      <div className="text-xs text-(--ink-soft)">
        امروز سفارشات را بررسی کنید
      </div>
    </div>
  );
}
