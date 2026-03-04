import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "JD's Cafe | Artisan Coffee & Homemade Delights",
  description:
    "Welcome to JD's Cafe — your cozy corner for artisan coffee, freshly baked pastries, and homemade delights. Book a table, browse our menu, and discover our warm space in Brooklyn.",
  keywords: ["cafe", "coffee", "artisan", "brooklyn", "pastries", "book table", "restaurant"],
  openGraph: {
    title: "JD's Cafe | Artisan Coffee & Homemade Delights",
    description: "Your cozy corner for artisan coffee and homemade delights. Book a table today.",
    type: "website",
  },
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
