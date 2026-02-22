import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LONG RANGE SPY SERVICES | Secure Encrypted Communications",
  description: "Send encrypted messages through secure channels",
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
