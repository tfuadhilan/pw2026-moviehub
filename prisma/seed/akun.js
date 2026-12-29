import { auth } from "../../lib/auth.js";
import { prisma } from "../../lib/prisma.js";

// Akun demo untuk presentasi dan README. Dibuat lewat Better Auth supaya kata sandinya di-hash.
const AKUN = [
  { name: "Admin Demo", email: "admin@moviehub.test", password: "AdminDemo123", role: "admin" },
  { name: "User Demo", email: "user@moviehub.test", password: "UserDemo123", role: "user" },
];

export async function seedAkun() {
  for (const { role, ...akun } of AKUN) {
    const ada = await prisma.user.findUnique({ where: { email: akun.email } });
    if (!ada) await auth.api.signUpEmail({ body: akun });
    await prisma.user.update({ where: { email: akun.email }, data: { role } });
    console.log("Akun demo:", akun.email);
  }
}