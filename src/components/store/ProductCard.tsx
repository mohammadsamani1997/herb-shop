import { formatPrice } from "@/lib/format";

type ProductCardProps = {
  name: string;
  description: string;
  price: number;
  sizes: string[];
  category: string;
};

export default function ProductCard({
  name,
  description,
  price,
  sizes,
  category,
}: ProductCardProps) {
  return (
    <div className="rounded-3xl border border-white/60 bg-white/75 p-6 shadow-[0_18px_40px_rgba(58,38,20,0.12)]">
      <div className="h-28 rounded-2xl bg-[linear-gradient(120deg,#f3e2cf,#e9cbb7)]" />
      <p className="mt-4 text-xs text-(--sage)">{category}</p>
      <h3 className="mt-2 text-lg font-semibold">{name}</h3>
      <p className="mt-2 text-sm text-(--ink-soft)">{description}</p>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="text-(--ink-soft)">اندازه ها: {sizes.join("، ")}</span>
        <span className="font-semibold text-(--copper)">
          {formatPrice(price)}
        </span>
      </div>
    </div>
  );
}
