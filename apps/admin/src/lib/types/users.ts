import type { ID, ISODate } from "./common";

export type UserRole = "customer" | "restaurant_owner" | "driver" | "staff" | "admin";

export type User = {
  id: ID;
  email: string;
  phone?: string | null;
  full_name: string;
  role: UserRole;
  password?:string;
  is_admin: boolean;
  is_active: boolean;
  created_at: ISODate;
  updated_at: ISODate;
  deleted_at?: ISODate | null;
};

// Payloads
export type CreateUserInput = {
  email: string;
  phone?: string | null;
  full_name: string;
  role: UserRole;
  is_admin?: boolean;
  is_active?: boolean;
};


export type UpdateUserInput = Partial<CreateUserInput> & {
  password?: string;   // 👈 optional for update
};