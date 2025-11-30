"use client";

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head />
      <body className="min-h-screen bg-gray-100 text-gray-900">

        <main
          className="flex flex-col items-center justify-center min-h-[70vh] px-6 py-16 
            bg-gradient-to-r from-blue-200 via-purple-200 to-pink-200 
            rounded-3xl shadow-2xl text-gray-800 text-center mx-auto max-w-5xl my-10 
            animate-fadeIn transition-all duration-500"
        >
          <Image
            src="/tiza.jpg"
            width={180}
            height={180}
            alt="Profile Picture"
            className="rounded-full shadow-lg border-4 border-white mb-8 hover:scale-105 transition-transform duration-300"
          />

          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 drop-shadow-sm tracking-wide">
            Welcome to My Portfolio
          </h1>

        </main>

        <div className="max-w-5xl mx-auto px-6 pb-20">
          {children}
        </div>

      </body>
    </html>
  );
}
