import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Modern Todo App | Next.js",
  description: "Track your todos with ease",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased h-screen w-screen overflow-hidden flex items-center justify-center`}
      >
        {children}
        <div className='absolute inset-0 -z-10 overflow-hidden'>
            <div className='absolute -inset-[10px] opacity-80'>
                <div className='moving-gradient'></div>
            </div>
        </div>
      </body>
    </html>
  );
}
