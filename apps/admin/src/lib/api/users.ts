import { http } from "./http";
import type { User, CreateUserInput, UpdateUserInput } from "../types/users";

export async function listUsers(search = ""): Promise<User[]> {
  const q = search ? `?search=${encodeURIComponent(search)}` : "";
  return http<User[]>(`/auth/users${q}`);
}

export async function getUser(id: number): Promise<User> {
  return http<User>(`/auth/users/${id}`);
}

export async function createUser(payload: CreateUserInput): Promise<User> {
  return http<User>(`/auth/users`, { method: "POST", body: JSON.stringify(payload) });
}

export async function updateUser(id: number, patch: UpdateUserInput): Promise<User> {
  return http<User>(`/users/${id}`, { method: "PATCH", body: JSON.stringify(patch) });
}

export async function toggleUserActive(id: number): Promise<User> {
  return http<User>(`/users/${id}/toggle-active`, { method: "PATCH" });
}