import { Bebas_Neue, Inter } from "next/font/google";
import { Notifikasi } from "@/components/umum/notifikasi";
import "./globals.css";

// Inter untuk teks, Bebas Neue untuk logo dan judul film.
const inter = Inter({ variable: "--font-sans", subsets: ["latin"] });
const bebas = Bebas_Neue({ variable: "--font-judul", weight: "400", subsets: ["latin"] });

export const metadata = {
  title: "MovieHub",
  description: "An independent space for cinema: trailers, reviews, watchlists, and curated collections.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${bebas.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-background font-sans text-foreground">
        {children}
        <Notifikasi />
      </body>
    </html>
  );
}