// components/Header.tsx
"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, X, ShoppingCart } from "lucide-react"
import { useCart } from "@/app/context/CartContext" // THÊM DÒNG NÀY

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { cartCount } = useCart() // LẤY SỐ LƯỢNG THẬT

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <img
              src="/Image/abc.png"
              alt="Logo Nến Thơm"
              className="h-8 w-8 rounded-full object-cover"
            />
            <span className="text-xl font-semibold text-foreground">Nến Thơm</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
              Trang chủ
            </Link>
            <Link href="/products" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
              Sản phẩm
            </Link>
            <Link href="/design" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
              Thiết kế
            </Link>
            <Link href="/ai-suggest" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
              AI Gợi ý
            </Link>
          </nav>

          {/* Right side actions */}
          <div className="flex items-center space-x-4">
            <Button asChild variant="ghost" size="sm" className="relative">
              <Link href="/cart">
                <ShoppingCart className="h-5 w-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 h-5 w-5 rounded-full bg-primary text-xs text-primary-foreground flex items-center justify-center animate-pulse">
                    {cartCount}
                  </span>
                )}
              </Link>
            </Button>

            {/* Mobile menu button */}
            <Button variant="ghost" size="sm" className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-border/40 py-4">
            <nav className="flex flex-col space-y-4">
              <Link href="/" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors" onClick={() => setIsMenuOpen(false)}>
                Trang chủ
              </Link>
              <Link href="/products" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors" onClick={() => setIsMenuOpen(false)}>
                Sản phẩm
              </Link>
              <Link href="/design" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors" onClick={() => setIsMenuOpen(false)}>
                Thiết kế
              </Link>
              <Link href="/ai-suggest" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors" onClick={() => setIsMenuOpen(false)}>
                AI Gợi ý
              </Link>
              <Link href="/cart" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors" onClick={() => setIsMenuOpen(false)}>
                Giỏ hàng {cartCount > 0 && `(${cartCount})`}
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}