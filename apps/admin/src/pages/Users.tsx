import { useEffect, useMemo, useState } from "react";
import { Table, T, Th, Td } from "../components/ui/Table";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import UserForm from "../components/forms/UserForm";
import type { User } from "../lib/types/users";
import {
  listUsers,
  createUser,
  updateUser,
  toggleUserActive,
} from "../lib/api/users";

export default function Users() {
  // search & data
  const [q, setQ] = useState("");
  const [rows, setRows] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // modals
  const [openCreate, setOpenCreate] = useState(false);
  const [editRow, setEditRow] = useState<User | null>(null);

  async function refresh() {
    setLoading(true);
    setError(null);
    try {
      const data = await listUsers(q);
      setRows(data);
    } catch (e: any) {
      setError(e?.message || "Failed to load users");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    refresh();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // debounce search
  useEffect(() => {
    const t = setTimeout(refresh, 300);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q]);

  const total = useMemo(() => rows.length, [rows]);

  return (
    <div className="space-y-6">
      {/* Header */}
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

      {/* Meta */}
      <div className="text-xs text-zinc-400">Total: {total}</div>

      {/* Error */}
      {error && (
        <div className="rounded-lg border border-red-900 bg-red-950/40 text-red-200 px-4 py-2">
          {error}
        </div>
      )}

      {/* Table */}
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
                      <Button
                        className="px-2 py-1 text-xs"
                        onClick={() => setEditRow(u)}
                      >
                        Edit
                      </Button>
                      <Button
                        className="px-2 py-1 text-xs bg-zinc-800 hover:opacity-90"
                        onClick={async () => {
                          try {
                            await toggleUserActive(u.id);
                            refresh();
                          } catch (e: any) {
                            setError(e?.message || "Failed to toggle status");
                          }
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
          <div
            className="absolute inset-0 bg-black/60"
            onClick={() => setOpenCreate(false)}
          />
          <div className="relative w-full max-w-lg rounded-xl border border-[var(--line)] bg-[var(--panel)] p-6">
            <div className="text-lg font-semibold mb-4">Create User</div>
            <UserForm
              submitLabel="Create"
              onSubmit={async (v) => {
                try {
                  await createUser(v as any);
                  setOpenCreate(false);
                  refresh();
                } catch (e: any) {
                  setError(e?.message || "Failed to create user");
                }
              }}
            />
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {editRow && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div
            className="absolute inset-0 bg-black/60"
            onClick={() => setEditRow(null)}
          />
        <div className="relative w-full max-w-lg rounded-xl border border-[var(--line)] bg-[var(--panel)] p-6">
            <div className="text-lg font-semibold mb-4">Edit User</div>
            <UserForm
              initial={editRow}
              submitLabel="Save Changes"
              onSubmit={async (v) => {
                try {
                  // if password is empty, don't send it
                  const { password, ...rest } = v as any;
                  const payload =
                    password && password.trim().length > 0
                      ? { ...rest, password }
                      : rest;

                  await updateUser(editRow.id, payload);
                  setEditRow(null);
                  refresh();
                } catch (e: any) {
                  setError(e?.message || "Failed to update user");
                }
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}