import { ButtonHTMLAttributes } from "react";
type Props = ButtonHTMLAttributes<HTMLButtonElement> & { loading?: boolean };
export default function Button({ children, loading, className="", ...props }: Props) {
  return (
    <button {...props}
      className={`px-4 py-2 rounded-md font-medium bg-[var(--brand)] text-white hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-[var(--ring)] ${className}`}
      disabled={loading || props.disabled}>
      {loading ? "Loading..." : children}
    </button>
  );
}