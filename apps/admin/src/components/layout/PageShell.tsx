import { ReactNode } from "react";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

export default function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex bg-[var(--bg)] text-[var(--text)]">
      {/* animated background layer */}
      <div className="pointer-events-none fixed inset-0 -z-10 bg-grid" />
      <div className="pointer-events-none fixed -top-20 -right-10 size-80 rounded-full bg-[var(--brand)] glow-dot" />
      <div className="pointer-events-none fixed bottom-10 -left-10 size-72 rounded-full bg-[var(--brand-ink)] glow-dot" />

      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Topbar />
        <main className="p-6">{children}</main>
      </div>
    </div>
  );
}