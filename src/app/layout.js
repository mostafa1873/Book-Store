import { ThemeModeScript } from "flowbite-react";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Dfooter from "@/components/Dfooter";

// استخدم نسخة واحدة فقط من Inter
const inter = Inter({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-inter"
});

export const metadata = {
  title: "Book Store",
  description: "An online store for modern electronic products with fast and secure delivery.",
  icons: "/file_1.svg",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <head>
        <ThemeModeScript />
      </head>
      <body className="antialiased">
        <Header />
        <main className="dark:bg-gray-900">
          {children}
        </main>
        <Dfooter />
      </body>
    </html>
  );
}