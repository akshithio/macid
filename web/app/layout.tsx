import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains" });

export const metadata: Metadata = {
  title: "MacID: Face ID for your Mac",
  description:
    "Free, open source face unlock for the Mac lock screen. Your camera recognizes you on device, and your password still works.",
  metadataBase: new URL("https://macid.akshith.io"),
  alternates: { canonical: "/" },
  openGraph: {
    title: "MacID: Face ID for your Mac",
    description: "Face unlock for your Mac. Wake it, press Return, and you are in.",
    url: "https://macid.akshith.io",
    siteName: "MacID",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body
        className={`${jetbrains.variable} bg-paper text-ink font-mono antialiased`}
      >
        {children}
        <Analytics />
      </body>
    </html>
  );
}
