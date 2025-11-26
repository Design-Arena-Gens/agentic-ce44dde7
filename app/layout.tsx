import "./globals.css";
import type { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "To-Do List",
  description: "A simple to-do app built with Next.js",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full bg-gray-50">
      <body className="min-h-full antialiased text-gray-900">
        <main className="mx-auto max-w-2xl p-6 sm:p-8">
          {children}
        </main>
      </body>
    </html>
  );
}
