// app/layout.tsx
import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"
import { CartProvider } from "./context/CartContext" // THÊM DÒNG NÀY

export const metadata: Metadata = {
  title: "Nến Thơm - Khám phá thế giới nến thơm tinh tế",
  description: "Mang đến không gian thư giãn và sang trọng với những ngọn nến được chế tác tỉ mỉ, từ nguyên liệu tái chế và hương thơm tự nhiên.",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="vi">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable} antialiased`}>
        <CartProvider> {/* BỌC TOÀN BỘ APP */}
          <Suspense fallback={null}>{children}</Suspense>
          <Analytics />
        </CartProvider>
      </body>
    </html>
  )
}