type ProductPreviewProps = {
  title: string;
  description: string;
  price: string;
};

export default function ProductPreview({
  title,
  description,
  price,
}: ProductPreviewProps) {
  return (
    <div className="rounded-3xl border border-white/60 bg-white/70 p-6 shadow-[0_16px_40px_rgba(58,38,20,0.12)]">
      <div className="h-28 rounded-2xl bg-[linear-gradient(120deg,#f3e2cf,#e9cbb7)]" />
      <h3 className="mt-5 text-lg font-semibold">{title}</h3>
      <p className="mt-2 text-sm text-(--ink-soft)">{description}</p>
      <p className="mt-4 text-sm font-semibold text-(--copper)">{price}</p>
    </div>
  );
}
