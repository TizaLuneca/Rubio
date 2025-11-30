import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "My Portfolio",
  description: "A personal portfolio built with Next.js",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-200 text-gray-900 p-6">

        <h1 className="text-3xl font-bold text-left mb-4 text-blue-300">
          My Profile
        </h1>

        <nav className="flex justify-center items-center gap-4 mb-8">
          <Button asChild><Link href="/">Home</Link></Button>
          <Button asChild><Link href="/about">About</Link></Button>
          <Button asChild><Link href="/education">Education</Link></Button>
          <Button asChild><Link href="/hobbies">Hobbies</Link></Button>
          <Button asChild><Link href="/contact">Contact</Link></Button>
        </nav>

        {children}
      </body>
    </html>
  );
}
