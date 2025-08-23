export function Table({ children }: { children: React.ReactNode }) {
  return <div className="overflow-x-auto rounded-xl border border-[var(--line)] bg-[var(--panel)]">{children}</div>;
}
export function T({ children }: { children: React.ReactNode }) {
  return <table className="min-w-full text-sm">{children}</table>;
}
export function Th({ children }: { children: React.ReactNode }) {
  return <th className="text-left px-4 py-2 font-medium text-zinc-300 bg-zinc-950/50 border-b border-[var(--line)]">{children}</th>;
}
export function Td({ children }: { children: React.ReactNode }) {
  return <td className="px-4 py-2 border-t border-[var(--line)] text-zinc-200">{children}</td>;
}