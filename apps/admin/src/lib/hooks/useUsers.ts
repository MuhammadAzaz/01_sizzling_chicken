import { useEffect, useState } from "react";
import type { User } from "../lib/types/users";
import { listUsers } from "../lib/api/users";

export function useUsers(search = "") {
  const [data, setData] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<any>(null);

  async function refresh() {
    setLoading(true);
    setError(null);
    try {
      const res = await listUsers(search);
      setData(res);
    } catch (e) {
      setError(e);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { const t = setTimeout(refresh, 250); return () => clearTimeout(t); }, [search]);

  return { data, loading, error, refresh };
}