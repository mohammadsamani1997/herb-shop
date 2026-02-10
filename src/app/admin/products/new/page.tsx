import ProductForm from "@/components/admin/ProductForm";
import { prisma } from "@/lib/db";
import { createProductAction } from "../actions";

export const metadata = {
  title: "محصول جدید",
};

export default async function NewProductPage() {
  const categories = await prisma.category.findMany({
    orderBy: { name: "asc" },
  });

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs text-(--sage)">کاتالوگ</p>
        <h1 className="mt-2 text-2xl font-semibold">افزودن محصول</h1>
      </div>
      <div className="rounded-[28px] border border-white/60 bg-white/80 p-8">
        <ProductForm
          categories={categories}
          onSubmitAction={createProductAction}
          submitLabel="ایجاد محصول"
        />
      </div>
    </div>
  );
}
