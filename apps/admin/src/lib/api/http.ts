const BASE_URL = "http://localhost:4000/api"; // change if your backend is on a different host

export class ApiError extends Error {
  status: number;
  body: any;
  constructor(message: string, status: number, body: any) {
    super(message);
    this.status = status;
    this.body = body;
  }
}

export async function http<T>(path: string, init?: RequestInit): Promise<T> {
  console.log(`API ${BASE_URL}${path}`);
    const res = await fetch(`${BASE_URL}${path}`, {
    credentials: "include", // send cookies/JWT if set
    headers: { "Content-Type": "application/json", ...(init?.headers || {}) },
    ...init,
  });
  const text = await res.text();
  const data = text ? JSON.parse(text) : null;

  if (!res.ok) {
    throw new ApiError(data?.message || res.statusText, res.status, data);
  }
  return data as T;
}