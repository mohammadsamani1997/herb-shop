import StatCard from "@/components/admin/StatCard";
import { prisma } from "@/lib/db";

export const metadata = {
  title: "داشبورد مدیریت",
};

export default async function AdminPage() {
  const [products, categories, messages] = await Promise.all([
    prisma.product.count(),
    prisma.category.count(),
    prisma.contactMessage.count({ where: { respondedAt: null } }),
  ]);

  return (
    <div className="space-y-8">
      <div>
        <p className="text-xs text-(--sage)">وضعیت امروز</p>
        <h1 className="mt-2 text-2xl font-semibold">خلاصه عطاری</h1>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        <StatCard label="محصولات" value={products} hint="موجود در فروشگاه" />
        <StatCard label="دسته بندی" value={categories} hint="فعال" />
        <StatCard label="پیام های جدید" value={messages} hint="نیاز به پاسخ" />
      </div>
    </div>
  );
}
