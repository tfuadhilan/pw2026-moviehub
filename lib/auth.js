import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { prisma } from "./prisma";
import { kirimEmailSelamatDatang } from "./email";

export const auth = betterAuth({
  // Setelah user baru tersimpan, kirim email selamat datang.
  // Jika email gagal, pendaftaran tetap berhasil.
  databaseHooks: {
    user: {
      create: {
        after: async (user) => {
          try {
            await kirimEmailSelamatDatang(user);
          } catch (e) {
            console.error(e);
          }
        },
      },
    },
  },
  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),
  emailAndPassword: {
    enabled: true,
  },
  // Login Google hanya aktif jika kunci Google sudah diisi di .env.
  socialProviders: process.env.GOOGLE_CLIENT_ID
    ? {
        google: {
          clientId: process.env.GOOGLE_CLIENT_ID,
          clientSecret: process.env.GOOGLE_CLIENT_SECRET,
        },
      }
    : {},
  user: {
    additionalFields: {
      role: {
        type: "string",
        defaultValue: "user",
        input: false,
      },
    },
  },
});