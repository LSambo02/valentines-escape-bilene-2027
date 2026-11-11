import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Valentine’s Escape 2027 — Bilene | Leolindo",
  description: "Uma experiência privada de três noites para apenas cinco casais. Conheça os detalhes, valide as provas e manifeste interesse sem pagamento.",
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt"><body>{children}</body></html>;
}
