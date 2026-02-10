import { notFound } from "next/navigation";
import SiteFooter from "@/components/site/SiteFooter";
import SiteHeader from "@/components/site/SiteHeader";
import { prisma } from "@/lib/db";
import { formatPrice } from "@/lib/format";

export default async function ProductDetailsPage({
  params,
}: {
  params: { slug: string };
}) {
  const product = await prisma.product.findUnique({
    where: { slug: params.slug },
    include: { category: true },
  });

  if (!product) {
    notFound();
  }

  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main className="mx-auto max-w-4xl px-6 py-16">
        <div className="rounded-4xl bg-white/75 p-10 shadow-[0_24px_60px_rgba(58,38,20,0.15)]">
          <p className="text-sm text-(--sage)">{product.category.name}</p>
          <h1 className="mt-3 text-3xl font-semibold">{product.name}</h1>
          <p className="mt-4 text-sm text-(--ink-soft)">
            {product.description}
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-sm">
            <span>اندازه ها: {product.sizes.join("، ")}</span>
            <span className="text-base font-semibold text-(--copper)">
              {formatPrice(product.price)}
            </span>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
