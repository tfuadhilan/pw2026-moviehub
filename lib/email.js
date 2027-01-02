// Kirim email lewat Resend API. Tanpa RESEND_API_KEY, email dilewati dan aplikasi tetap jalan.
export async function kirimEmail({ to, subject, text }) {
  if (!process.env.RESEND_API_KEY) return;
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.RESEND_FROM ?? "MovieHub <onboarding@resend.dev>",
      to,
      subject,
      text,
    }),
  });
  if (!res.ok) throw new Error(`Resend menolak email (${res.status})`);
}

// Email selamat datang untuk user yang baru mendaftar.
export function kirimEmailSelamatDatang(user) {
  return kirimEmail({
    to: user.email,
    subject: "Welcome to MovieHub",
    text: `Hi ${user.name},

Your MovieHub account is ready. Save films to your watchlist, write reviews, and explore our curated collections.

The MovieHub team`,
  });
}