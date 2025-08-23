import { http } from "./http";

export type Me = { id: number; full_name: string; email: string; role: string; is_admin: boolean };

export function login(email: string, password: string) {
  // backend should set HttpOnly cookie on success
  return http<Me>("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
}