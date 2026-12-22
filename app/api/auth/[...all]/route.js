import { toNextJsHandler } from "better-auth/next-js";
import { auth } from "@/lib/auth";

// Semua permintaan /api/auth/* (daftar, masuk, keluar, sesi) ditangani Better Auth.
export const { GET, POST } = toNextJsHandler(auth);