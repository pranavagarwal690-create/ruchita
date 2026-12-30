import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ruchika & Gaurav — Wedding Invitation",
  description:
    "Mrs. Savitri Devi Verma & Mr. B.R. Verma cordially invite you to celebrate the wedding ceremony of Ruchika & Gaurav on 25th January 2027 at Imagine Resort, Lucknow.",
  openGraph: {
    title: "Ruchika & Gaurav — Wedding Invitation",
    description:
      "Join us from 22nd to 26th January 2027 at Imagine Resort, Lucknow.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ruchika & Gaurav — Wedding Invitation",
    description:
      "Join us from 22nd to 26th January 2027 at Imagine Resort, Lucknow.",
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
