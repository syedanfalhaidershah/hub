import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Burger Hub",
  description: "Street food style burger website with Next.js 15 + Tailwind CSS",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-yellow-50 text-gray-900">
        <header className="p-6 bg-gradient-to-r from-yellow-500 to-yellow-700 text-black flex justify-between items-center shadow-lg">
          <h1 className="text-2xl font-extrabold">🍔 Burger Hub</h1>
          <nav className="space-x-6 font-medium">
            <a href="/" className="hover:text-white">Home</a>
            <a href="/about" className="hover:text-white">About</a>
            <a href="/contact" className="hover:text-white">Contact</a>
          </nav>
        </header>
        <main className="p-8">{children}</main>
        <footer className="p-4 bg-black text-center text-yellow-400 mt-8">
          © 2025 Burger Hub | Fresh & Juicy Burgers
        </footer>
      </body>
    </html>
  );
}
