import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Liquid Space - Your Gateway to Liquid Ecosystem",
  description: "Discover official links, community tools, and articles from the Liquid ecosystem. Your one-stop hub for everything Liquid.",
  icons: {
    icon: "/assets/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <div className="background-animation" />
        {children}
      </body>
    </html>
  );
}
