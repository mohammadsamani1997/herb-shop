import Link from "next/link";
import { prisma } from "@/lib/db";
import { formatPrice } from "@/lib/format";
import { deleteProductAction } from "./actions";

export const metadata = {
  title: "مدیریت محصولات",
};

export default async function AdminProductsPage() {
  const products = await prisma.product.findMany({
    include: { category: true },
    orderBy: { createdAt: "desc" },
  });
  type ProductRow = (typeof products)[number];

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs text-(--sage)">کاتالوگ</p>
          <h1 className="mt-2 text-2xl font-semibold">محصولات</h1>
        </div>
        <Link
          href="/admin/products/new"
          className="rounded-full bg-(--copper) px-5 py-3 text-sm font-semibold text-white"
        >
          محصول جدید
        </Link>
      </div>
      <div className="rounded-[28px] border border-white/60 bg-white/80 p-6">
        {products.length === 0 ? (
          <p className="text-sm text-(--ink-soft)">محصولی ثبت نشده است.</p>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="text-(--sage)">
                <th className="pb-4 text-right font-normal">نام</th>
                <th className="pb-4 text-right font-normal">دسته بندی</th>
                <th className="pb-4 text-right font-normal">قیمت</th>
                <th className="pb-4 text-right font-normal">موجودی</th>
                <th className="pb-4 text-right font-normal">عملیات</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product: ProductRow) => (
                <tr key={product.id} className="border-t border-white/60">
                  <td className="py-3">{product.name}</td>
                  <td className="py-3">{product.category.name}</td>
                  <td className="py-3">{formatPrice(product.price)}</td>
                  <td className="py-3">{product.stock}</td>
                  <td className="py-3">
                    <div className="flex flex-wrap gap-2">
                      <Link
                        href={`/admin/products/${product.id}`}
                        className="rounded-full border border-(--copper) px-4 py-2 text-xs text-(--copper)"
                      >
                        ویرایش
                      </Link>
                      <form action={deleteProductAction}>
                        <input type="hidden" name="id" value={product.id} />
                        <button
                          className="rounded-full bg-(--copper) px-4 py-2 text-xs text-white"
                          type="submit"
                        >
                          حذف
                        </button>
                      </form>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
