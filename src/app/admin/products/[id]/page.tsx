import { notFound } from "next/navigation";
import ProductForm from "@/components/admin/ProductForm";
import { prisma } from "@/lib/db";
import { updateProductAction } from "../actions";

export const metadata = {
  title: "ویرایش محصول",
};

export default async function EditProductPage({
  params,
}: {
  params: { id: string };
}) {
  const [product, categories] = await Promise.all([
    prisma.product.findUnique({ where: { id: params.id } }),
    prisma.category.findMany({ orderBy: { name: "asc" } }),
  ]);

  if (!product) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs text-(--sage)">کاتالوگ</p>
        <h1 className="mt-2 text-2xl font-semibold">ویرایش محصول</h1>
      </div>
      <div className="rounded-[28px] border border-white/60 bg-white/80 p-8">
        <ProductForm
          categories={categories}
          onSubmitAction={updateProductAction}
          submitLabel="ثبت تغییرات"
          initialValues={
            product
              ? {
                  id: product.id,
                  name: product.name,
                  slug: product.slug,
                  description: product.description,
                  price: product.price,
                  stock: product.stock,
                  categoryId: product.categoryId,
                  sizes: product.sizes.join(", "),
                }
              : undefined
          }
        />
      </div>
    </div>
  );
}
