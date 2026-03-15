import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Rushi Desai | Salesforce Developer",
  description: "Aspiring Salesforce Developer with strong problem-solving and analytical skills.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" style={{ colorScheme: "dark" }}>
      <body className={`${inter.className} bg-[#121212] text-[#ededed] min-h-screen antialiased`}>
        {children}
      </body>
    </html>
  );
}
