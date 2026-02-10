type StatCardProps = {
  label: string;
  value: string | number;
  hint: string;
};

export default function StatCard({ label, value, hint }: StatCardProps) {
  return (
    <div className="rounded-[22px] border border-white/60 bg-white/70 p-5">
      <p className="text-xs text-(--sage)">{label}</p>
      <p className="mt-2 text-2xl font-semibold text-black">{value}</p>
      <p className="mt-2 text-xs text-(--ink-soft)">{hint}</p>
    </div>
  );
}
