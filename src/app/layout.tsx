import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
// 👇 新增这一行
import { CartProvider } from "@/context/CartContext";
import { AuthProvider } from '@/context/AuthContext'

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "电商平台",
  description: "全栈电商项目",
};

export default function RootLayout({
                                     children,
                                   }: Readonly<{
  children: React.ReactNode;
}>) {
  return (
      <html
          lang="zh-CN"
          className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      >
      <body className="min-h-full flex flex-col">
      {/* 👇 用 CartProvider 包裹所有子页面 */}
      <AuthProvider>
          <CartProvider>
              {children}
          </CartProvider>
      </AuthProvider>
      </body>
      </html>
  );
}