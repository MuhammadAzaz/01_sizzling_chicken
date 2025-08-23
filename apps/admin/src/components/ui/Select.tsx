import { SelectHTMLAttributes } from "react";
type Props = SelectHTMLAttributes<HTMLSelectElement> & { label?: string };
export default function Select({ label, className="", children, ...props }: Props) {
  return (
    <div className="space-y-1">
      {label && <label className="text-sm text-gray-300">{label}</label>}
      <select {...props}
        className={`w-full px-3 py-2 rounded-md bg-[var(--card)] text-white border border-zinc-700 focus:outline-none focus:ring-2 focus:ring-[var(--ring)] ${className}`}>
        {children}
      </select>
    </div>
  );
}