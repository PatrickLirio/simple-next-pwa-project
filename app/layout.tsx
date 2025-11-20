import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Todo PWA",
  description: "Simple Next.js PWA Todo app",
  manifest: "/manifest.json",
  themeColor: "#0ea5a4",
  icons: [
    { rel: "icon", url: "/icons/coder1.png" },
    { rel: "coder-touch-icon", url: "/icons/coder1.png" },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-100 min-h-screen">{children}</body>
    </html>
  );
}
