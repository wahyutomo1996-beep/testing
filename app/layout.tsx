import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AIHub Nusantara | Direktori Tools AI Indonesia",
  description:
    "Template marketplace AI tools bergaya direktori modern untuk menemukan, membandingkan, dan mengirim tools AI.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
