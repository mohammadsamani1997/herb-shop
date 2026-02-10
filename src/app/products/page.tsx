import Link from "next/link";
import SiteFooter from "@/components/site/SiteFooter";
import SiteHeader from "@/components/site/SiteHeader";
import ProductCard from "@/components/store/ProductCard";
import { prisma } from "@/lib/db";

type ProductsPageProps = {
  searchParams: {
    category?: string;
    size?: string;
  };
};

export const metadata = {
  title: "محصولات عطاری",
};

export default async function ProductsPage({
  searchParams,
}: ProductsPageProps) {
  type CategoryRow = Awaited<
    ReturnType<typeof prisma.category.findMany>
  >[number];

  const categories = await prisma.category.findMany({
    orderBy: { name: "asc" },
  });

  const products = await prisma.product.findMany({
    where: {
      ...(searchParams.category
        ? { category: { slug: searchParams.category } }
        : {}),
      ...(searchParams.size ? { sizes: { has: searchParams.size } } : {}),
    },
    include: { category: true },
    orderBy: { createdAt: "desc" },
  });
  type ProductRow = (typeof products)[number];

  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-6 py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm text-(--sage)">فروشگاه</p>
            <h1 className="mt-2 text-3xl font-semibold">محصولات و دمنوش ها</h1>
          </div>
        </div>
        <form className="mt-8 grid gap-4 rounded-3xl bg-white/70 p-6 text-sm md:grid-cols-3">
          <div>
            <label className="text-xs text-(--ink-soft)">دسته بندی</label>
            <select
              name="category"
              defaultValue={searchParams.category || ""}
              className="mt-2 w-full rounded-full border border-white/60 bg-white/80 px-4 py-2"
            >
              <option value="">همه</option>
              {categories.map((category: CategoryRow) => (
                <option key={category.id} value={category.slug}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-xs text-(--ink-soft)">اندازه</label>
            <select
              name="size"
              defaultValue={searchParams.size || ""}
              className="mt-2 w-full rounded-full border border-white/60 bg-white/80 px-4 py-2"
            >
              <option value="">همه</option>
              {["کوچک", "متوسط", "بزرگ"].map((size) => (
                <option key={size} value={size}>
                  {size}
                </option>
              ))}
            </select>
          </div>
          <div className="flex flex-wrap items-end gap-3">
            <button
              type="submit"
              className="rounded-full bg-(--copper) px-5 py-2 text-white"
            >
              اعمال فیلتر
            </button>
            <Link
              href="/products"
              className="rounded-full border border-(--copper) px-5 py-2 text-(--copper)"
            >
              حذف فیلتر
            </Link>
          </div>
        </form>

        {products.length === 0 ? (
          <div className="mt-10 rounded-3xl border border-white/60 bg-white/70 p-8 text-center">
            <p className="text-sm text-(--ink-soft)">
              محصولی با این فیلتر پیدا نشد.
            </p>
          </div>
        ) : (
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {products.map((product: ProductRow) => (
              <ProductCard
                key={product.id}
                name={product.name}
                description={product.description}
                price={product.price}
                sizes={product.sizes}
                category={product.category.name}
              />
            ))}
          </div>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}
