import { ThemeModeScript } from "flowbite-react";
import { Roboto} from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Dfooter from "@/components/Dfooter";

const geistSans = Roboto({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  weight: "400"
});

const geistMono = Roboto({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: "400"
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
