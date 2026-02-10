import Link from "next/link";

const navItems = [
  { href: "/products", label: "محصولات" },
  { href: "/services", label: "خدمات" },
  { href: "/about", label: "درباره ما" },
  { href: "/contact", label: "تماس" },
];

export default function SiteHeader() {
  return (
    <header className="border-b border-white/40 bg-white/70 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-4">
        <Link href="/" className="text-lg font-semibold">
          عطاری مهرآسا
        </Link>
        <nav className="flex flex-wrap items-center gap-4 text-sm text-(--ink-soft)">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-black">
              {item.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/login"
          className="rounded-full bg-black px-4 py-2 text-xs font-semibold text-white"
        >
          ورود مدیر
        </Link>
      </div>
    </header>
  );
}
