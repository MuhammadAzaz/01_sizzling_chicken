import { NavLink } from "react-router-dom";
import { LayoutDashboard, Receipt, Utensils, Layers, Timer, Users, Wallet, Settings } from "lucide-react";

const nav = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
  { to: "/orders", label: "Orders", icon: Receipt },
  { to: "/menu", label: "Menu Items", icon: Utensils },
  { to: "/categories", label: "Categories", icon: Layers },
  { to: "/variants", label: "Variants", icon: Layers },
  { to: "/service-slots", label: "Service Slots", icon: Timer },
  { to: "/users", label: "Users", icon: Users },
  { to: "/payout-cycles", label: "Payout Cycles", icon: Wallet },
  { to: "/settings", label: "Settings", icon: Settings },
];

export default function Sidebar() {
  return (
    <aside className="hidden md:flex w-68 shrink-0 flex-col border-r border-[var(--line)] bg-[var(--panel)]/70 backdrop-blur-xl">
      <div className="px-5 py-4 font-extrabold tracking-tight text-white">
        Sizzling<span className="text-[var(--brand)]">Admin</span>
      </div>
      <nav className="px-2 pb-4 space-y-1">
        {nav.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              [
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition",
                isActive
                  ? "bg-[var(--brand)]/15 text-white border border-[var(--brand)]/40"
                  : "text-zinc-300 hover:bg-zinc-900"
              ].join(" ")
            }
          >
            <Icon size={18} className="opacity-90" />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}