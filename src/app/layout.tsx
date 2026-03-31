import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SuperHub — Bali's First Web3 Community Hub",
  description: "Coworking · Coliving · Café · Events · $HUB Token — all under one roof in Canggu, Bali. Built on Solana.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
