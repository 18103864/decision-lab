import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "REDPOINT | Portfolio Overview",
  description: "Property and investment portfolio management",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased font-sans">
        {children}
      </body>
    </html>
  );
}
