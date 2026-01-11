import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { FavoritesProvider } from "@/context/FavoritesContext";
import { Header } from "@/components/layout/Header";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Product Explorer",
  description: "A premium product exploration dashboard",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} min-h-screen bg-gray-50 flex flex-col`}>
        <FavoritesProvider>
          <Header />
          <main className="flex-1">
            {children}
          </main>
          <footer className="border-t py-6 text-center text-sm text-gray-500 bg-white">
            © {new Date().getFullYear()} Product Explorer. All rights reserved.
          </footer>
        </FavoritesProvider>
      </body>
    </html>
  );
}
