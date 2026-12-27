"use server";

import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { auth } from "@/lib/auth";

// Server Action: ubah nama user yang sedang login lewat Better Auth.
export async function ubahNama(keadaanSebelum, formData) {
  const nama = String(formData.get("nama") ?? "").trim();
  if (nama.length < 2) return { error: "Name must be at least 2 characters" };
  if (nama.length > 60) return { error: "Name can be at most 60 characters" };
  try {
    await auth.api.updateUser({ body: { name: nama }, headers: await headers() });
  } catch {
    return { error: "Couldn’t save your name. Please sign in again." };
  }
  revalidatePath("/profil");
  return { sukses: "Your name has been updated" };
}