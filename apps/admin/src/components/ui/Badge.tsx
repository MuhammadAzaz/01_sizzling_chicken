export default function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center px-2 py-0.5 text-xs rounded"
          style={{ background: "var(--brand-ink)", color: "white" }}>
      {children}
    </span>
  );
}