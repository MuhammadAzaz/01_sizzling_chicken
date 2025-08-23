import { Search, Bell } from "lucide-react";

export default function Topbar() {
  return (
    <header className="h-14 flex items-center gap-4 px-4 border-b border-[var(--line)] bg-[var(--panel)]/70 backdrop-blur-xl">
      <div className="relative flex-1 max-w-xl">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400"><Search size={16} /></span>
        <input
          placeholder="Search orders, customers, items…"
          className="w-full pl-9 pr-3 py-2 rounded-md bg-zinc-950/60 border border-[var(--line)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--ring)]"
        />
      </div>
      <button className="relative p-2 rounded-md border border-[var(--line)] hover:border-zinc-600">
        <Bell size={16} />
        <span className="absolute -top-1 -right-1 size-2.5 rounded-full bg-[var(--brand)]" />
      </button>
      <div className="size-8 rounded-full border border-[var(--line)] bg-gradient-to-br from-zinc-900 to-zinc-800" />
    </header>
  );
}