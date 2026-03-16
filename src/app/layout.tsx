import type { Metadata } from "next";
import "./globals.css";
import Loader from "../components/layout/Loader";


export const metadata: Metadata = {
  title: "Kaffaway",
  description: "Discover Coffee with Kaffaway.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Loader/>
        <main>{children}</main>
      </body>
    </html>
  );
}
