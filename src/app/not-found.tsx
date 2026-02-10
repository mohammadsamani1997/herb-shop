import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center px-6">
      <div className="rounded-[28px] border border-white/60 bg-white/80 p-8 text-center shadow-[0_24px_60px_rgba(58,38,20,0.15)]">
        <p className="text-sm text-(--sage)">یافت نشد</p>
        <h1 className="mt-3 text-2xl font-semibold">این صفحه پیدا نشد</h1>
        <Link
          href="/"
          className="mt-6 inline-flex rounded-full bg-(--copper) px-6 py-3 text-sm font-semibold text-white"
        >
          بازگشت به خانه
        </Link>
      </div>
    </div>
  );
}
