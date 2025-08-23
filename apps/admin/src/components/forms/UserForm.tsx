import { useState } from "react";
import Input from "../ui/Input";
import Select from "../ui/Select";
import Button from "../ui/Button";
import type { User, UserRole } from "../../lib/types/users";

type Props = {
  initial?: Partial<User>;
  onSubmit: (values: {
    email: string;
    phone?: string | null;
    full_name: string;
    role: UserRole;
    is_admin: boolean;
    is_active: boolean;
    password?: string;   // 👈 include password
  }) => Promise<void> | void;
  submitLabel?: string;
};

const roles: UserRole[] = ["customer","restaurant_owner","driver","staff","admin"];

export default function UserForm({ initial, onSubmit, submitLabel = "Save" }: Props) {
  const [form, setForm] = useState({
    email: initial?.email ?? "",
    phone: initial?.phone ?? "",
    full_name: initial?.full_name ?? "",
    role: (initial?.role ?? "staff") as UserRole,
    is_admin: initial?.is_admin ?? false,
    is_active: initial?.is_active ?? true,
    password: "",   // 👈 new
  });
  const [loading, setLoading] = useState(false);

  const set = (k: keyof typeof form, v: any) => setForm(s => ({ ...s, [k]: v }));

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try { await onSubmit(form); } finally { setLoading(false); }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input label="Full Name" placeholder="Jane Doe"
             value={form.full_name} onChange={e=>set("full_name", e.target.value)} required />

      <Input type="email" label="Email" placeholder="name@domain.com"
             value={form.email} onChange={e=>set("email", e.target.value)} required />

      <Input label="Phone" placeholder="07xxxxxxxxx"
             value={form.phone ?? ""} onChange={e=>set("phone", e.target.value)} />

      <Select label="Role" value={form.role} onChange={e=>set("role", e.target.value)}>
        {roles.map(r => <option key={r} value={r}>{r}</option>)}
      </Select>

      {/* 👇 Password field (always shown on create, optional on edit) */}
      <Input
        type="password"
        label="Password"
        placeholder={initial ? "Leave blank to keep current" : "Enter password"}
        value={form.password}
        onChange={e=>set("password", e.target.value)}
        required={!initial}   // required only for new user
      />

      <div className="flex items-center gap-6">
        <label className="inline-flex items-center gap-2 text-sm text-zinc-300">
          <input type="checkbox" checked={form.is_admin} onChange={(e)=>set("is_admin", e.target.checked)} />
          Admin privileges
        </label>
        <label className="inline-flex items-center gap-2 text-sm text-zinc-300">
          <input type="checkbox" checked={form.is_active} onChange={(e)=>set("is_active", e.target.checked)} />
          Active
        </label>
      </div>

      <Button type="submit" loading={loading} className="w-full">{submitLabel}</Button>
    </form>
  );
}