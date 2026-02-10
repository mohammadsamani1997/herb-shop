import Link from "next/link";

const links = [
  { href: "/admin", label: "داشبورد" },
  { href: "/admin/products", label: "محصولات" },
  { href: "/admin/messages", label: "پیام ها" },
];

export default function AdminSidebar() {
  return (
    <aside className="min-h-screen w-full max-w-55 border-l border-white/40 bg-white/70 p-6">
      <p className="text-xs text-(--sage)">پنل مدیریت</p>
      <h2 className="mt-2 text-lg font-semibold">عطاری مهرآسا</h2>
      <nav className="mt-6 flex flex-col gap-3 text-sm">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="rounded-full px-3 py-2 text-(--ink-soft) hover:bg-white"
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
