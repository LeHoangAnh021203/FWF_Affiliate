import { postAPI } from "./api";
import { ApiResponse, AuthSession, LoginPayload, User } from "@/types";

const SESSION_STORAGE_KEY = "fwf_auth_session";

export async function login(payload: LoginPayload): Promise<AuthSession> {
  const response = await postAPI<ApiResponse<AuthSession>>("/login", payload);

  if (!response.success || !response.data) {
    throw new Error(response.message || "Đăng nhập thất bại");
  }

  return response.data;
}

export function persistSession(session: AuthSession) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(session));
}

export function clearSession(redirectTo: string = "/") {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(SESSION_STORAGE_KEY);
  if (redirectTo) {
    window.location.href = redirectTo;
  }
}

export function getStoredSession(): AuthSession | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(SESSION_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as AuthSession) : null;
  } catch (error) {
    console.error("Failed to parse stored session", error);
    return null;
  }
}

const ADMIN_EMAILS = [
  "admindong@facewashfox.com",
  "adminbac@facewashfox.com",
  "adminvang@facewashfox.com",
];

export function isAdmin(userOrEmail?: string | User): boolean {
  if (!userOrEmail) return false;

  if (typeof userOrEmail === "string") {
    return ADMIN_EMAILS.includes(userOrEmail.toLowerCase());
  }

  if (userOrEmail.isAdmin) {
    return true;
  }

  if (userOrEmail.email) {
    return ADMIN_EMAILS.includes(userOrEmail.email.toLowerCase());
  }

  return false;
}

export { SESSION_STORAGE_KEY };

