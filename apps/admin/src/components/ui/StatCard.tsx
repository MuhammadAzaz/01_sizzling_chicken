type Props = { title: string; value: string | number; hint?: string; accent?: "red" | "neutral" };
export default function StatCard({ title, value, hint, accent = "red" }: Props) {
  const accentClass = accent === "red" ? "from-[var(--brand)]/35 to-transparent" : "from-white/15 to-transparent";
  return (
    <div className="relative rounded-xl border border-[var(--line)] bg-[var(--panel)] p-4">
      <div className={`absolute -top-10 -right-6 h-24 w-24 blur-3xl rounded-full bg-gradient-to-br ${accentClass}`} />
      <div className="text-xs text-[var(--muted)]">{title}</div>
      <div className="mt-1 text-2xl font-semibold">{value}</div>
      {hint && <div className="mt-1 text-xs text-zinc-400">{hint}</div>}
    </div>
  );
}