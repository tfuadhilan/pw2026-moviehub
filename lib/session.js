import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";

// Sesi user yang sedang login, atau null jika belum login.
export async function getSession() {
  return auth.api.getSession({ headers: await headers() });
}

// Untuk route handler: balas 401 jika belum login.
export async function requireUser() {
  const session = await getSession();
  if (!session) {
    return { error: Response.json({ error: "Please sign in first" }, { status: 401 }) };
  }
  return { session };
}

// Untuk route handler: balas 401 jika belum login, 403 jika bukan admin.
export async function requireAdmin() {
  const { session, error } = await requireUser();
  if (error) return { error };
  if (session.user.role !== "admin") {
    return { error: Response.json({ error: "Only admins can do this" }, { status: 403 }) };
  }
  return { session };
}

// Untuk halaman: belum login dialihkan ke /login.
export async function wajibLogin() {
  const session = await getSession();
  if (!session) redirect("/login");
  return session;
}

// Untuk halaman: bukan admin dialihkan ke beranda.
export async function wajibAdmin() {
  const session = await wajibLogin();
  if (session.user.role !== "admin") redirect("/");
  return session;
}