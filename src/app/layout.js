import { ThemeModeScript } from "flowbite-react";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Dfooter from "@/components/Dfooter";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Book Store",
  description: "An online store for modern electronic products with fast and secure delivery.",
  icons:"/file_1.svg",
};

export default function RootLayout({ children }) {
  return (
     <html suppressHydrationWarning>
      <head>
        <ThemeModeScript />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Header />
        <main className="dark:bg-gray-900">
        {children}
        </main>
        <Dfooter />
      </body>
    </html>
  );
}
