import { InputHTMLAttributes } from "react";
type Props = InputHTMLAttributes<HTMLInputElement> & { label?: string };
export default function Input({ label, className="", ...props }: Props) {
  return (
    <div className="space-y-1">
      {label && <label className="text-sm text-gray-300">{label}</label>}
      <input {...props}
        className={`w-full px-3 py-2 rounded-md bg-[var(--card)] text-white border border-zinc-700 focus:outline-none focus:ring-2 focus:ring-[var(--ring)] ${className}`} />
    </div>
  );
}