import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Doobie — Your AI companion for high-intent living",
  description: "Go beyond the high. Elevate every journey. Doobie guides you toward exactly what you need based on where you're at — mentally, emotionally, physically.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
