import { useEffect, useMemo, useState } from "react";
import { Table, T, Th, Td } from "../components/ui/Table";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import UserForm from "../components/forms/UserForm";
import type { User } from "../lib/types/users";
import { listUsers, createUser, updateUser, toggleUserActive } from "../lib/api/users";

export default function Users() {
  const [q, setQ] = useState("");
  const [rows, setRows] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [openCreate, setOpenCreate] = useState(false);
  const [editRow, setEditRow] = useState<User | null>(null);

  async function refresh() {
    setLoading(true);
    try {
      const data = await listUsers(q);
      setRows(data);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { refresh(); }, []);
  useEffect(() => {
    const t = setTimeout(refresh, 250); // debounce search
    return () => clearTimeout(t);
  }, [q]);

  const total = useMemo(() => rows.length, [rows]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">Users</h1>
        <div className="flex items-center gap-3">
          <Input
            placeholder="Search name, email, phone…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            className="w-72"
          />
          <Button onClick={() => setOpenCreate(true)}>New User</Button>
        </div>
      </div>

      <div className="text-xs text-zinc-400">Total: {total}</div>

      <Table>
        <T>
          <thead>
            <tr>
              <Th>ID</Th>
              <Th>Name</Th>
              <Th>Email</Th>
              <Th>Phone</Th>
              <Th>Role</Th>
              <Th>Admin</Th>
              <Th>Status</Th>
              <Th>Actions</Th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <Td colSpan={8}>Loading…</Td>
              </tr>
            ) : rows.length === 0 ? (
              <tr>
                <Td colSpan={8}>No users found</Td>
              </tr>
            ) : (
              rows.map((u) => (
                <tr key={u.id} className="hover:bg-zinc-900/50">
                  <Td>{u.id}</Td>
                  <Td>{u.full_name}</Td>
                  <Td>{u.email}</Td>
                  <Td>{u.phone ?? "-"}</Td>
                  <Td className="capitalize">{u.role}</Td>
                  <Td>{u.is_admin ? "Yes" : "No"}</Td>
                  <Td>
                    <span
                      className={`px-2 py-0.5 text-xs rounded ${
                        u.is_active
                          ? "bg-emerald-700/30 text-emerald-300"
                          : "bg-zinc-700/40 text-zinc-300"
                      }`}
                    >
                      {u.is_active ? "Active" : "Inactive"}
                    </span>
                  </Td>
                  <Td>
                    <div className="flex items-center gap-2">
                      <Button className="px-2 py-1 text-xs" onClick={() => setEditRow(u)}>
                        Edit
                      </Button>
                      <Button
                        className="px-2 py-1 text-xs bg-zinc-800 hover:opacity-90"
                        onClick={async () => {
                          await toggleUserActive(u.id);
                          refresh();
                        }}
                      >
                        {u.is_active ? "Deactivate" : "Activate"}
                      </Button>
                    </div>
                  </Td>
                </tr>
              ))
            )}
          </tbody>
        </T>
      </Table>

      {/* Create Modal */}
      {openCreate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/60" onClick={() => setOpenCreate(false)} />
          <div className="relative w-full max-w-lg rounded-xl border border-[var(--line)] bg-[var(--panel)] p-6">
            <div className="text-lg font-semibold mb-4">Create User</div>
            <UserForm
              submitLabel="Create"
              onSubmit={async (v) => {
                await createUser(v as any);
                setOpenCreate(false);
                refresh();
              }}
            />
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {editRow && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/60" onClick={() => setEditRow(null)} />
          <div className="relative w-full max-w-lg rounded-xl border border-[var(--line)] bg-[var(--panel)] p-6">
            <div className="text-lg font-semibold mb-4">Edit User</div>
            <UserForm
              initial={editRow}
              submitLabel="Save Changes"
              onSubmit={async (v) => {
                await updateUser(editRow.id, v as any);
                setEditRow(null);
                refresh();
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}