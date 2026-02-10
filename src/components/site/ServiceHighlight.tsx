type ServiceHighlightProps = {
  title: string;
  description: string;
};

export default function ServiceHighlight({
  title,
  description,
}: ServiceHighlightProps) {
  return (
    <div className="rounded-3xl border border-(--rose)/40 bg-(--card) p-6">
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="mt-3 text-sm text-(--ink-soft)">{description}</p>
    </div>
  );
}
