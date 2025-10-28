"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CartItem } from "@/components/cart-item"
import { CheckoutForm } from "@/components/checkout-form"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ShoppingBag, ArrowLeft, CheckCircle } from "lucide-react"
import Link from "next/link"

// Mock cart data
const MOCK_CART_ITEMS = [
  {
    id: "1",
    name: "Nến Lavender Thư Giãn",
    price: 250000,
    image: "/lavender-candle-in-glass-jar.jpg",
    quantity: 2,
    scent: "Lavender",
    color: "Tím nhạt",
    glassType: "Ly frosted",
  },
  {
    id: "2",
    name: "Nến Vanilla Ấm Áp",
    price: 280000,
    image: "/vanilla-candle-cream-colored.jpg",
    quantity: 1,
    scent: "Vanilla",
    color: "Kem",
    glassType: "Chậu gốm",
  },
  {
    id: "3",
    name: "Nến Tùy Chỉnh - Hoa Hồng",
    price: 320000,
    image: "/rose-scented-candle-pink-color.jpg",
    quantity: 1,
    scent: "Hoa hồng",
    color: "Hồng nhạt",
    glassType: "Ly màu",
    isCustom: true,
    customText: "Chúc mừng sinh nhật",
  },
]

export default function CartPage() {
  const [cartItems, setCartItems] = useState(MOCK_CART_ITEMS)
  const [showCheckout, setShowCheckout] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)
  const [orderComplete, setOrderComplete] = useState(false)

  const updateQuantity = (id: string, quantity: number) => {
    setCartItems((items) => items.map((item) => (item.id === id ? { ...item, quantity } : item)))
  }

  const removeItem = (id: string) => {
    setCartItems((items) => items.filter((item) => item.id !== id))
  }

  const handleCheckout = async (orderData: any) => {
    setIsProcessing(true)
    // Simulate payment processing
    await new Promise((resolve) => setTimeout(resolve, 3000))
    setIsProcessing(false)
    setOrderComplete(true)
  }

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)

  if (orderComplete) {
    return (
      <div className="min-h-screen">
        <Header />
        <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="max-w-md mx-auto text-center">
            <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-green-100 flex items-center justify-center">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
            <h1 className="text-2xl font-bold text-foreground mb-4">Đặt hàng thành công!</h1>
            <p className="text-muted-foreground mb-8">
              Cảm ơn bạn đã đặt hàng. Chúng tôi sẽ liên hệ với bạn trong thời gian sớm nhất để xác nhận đơn hàng.
            </p>
            <div className="space-y-3">
              <Button asChild className="w-full">
                <Link href="/products">Tiếp tục mua sắm</Link>
              </Button>
              <Button asChild variant="outline" className="w-full bg-transparent">
                <Link href="/">Về trang chủ</Link>
              </Button>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen">
        <Header />
        <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="max-w-md mx-auto text-center">
            <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-muted flex items-center justify-center">
              <ShoppingBag className="w-8 h-8 text-muted-foreground" />
            </div>
            <h1 className="text-2xl font-bold text-foreground mb-4">Giỏ hàng trống</h1>
            <p className="text-muted-foreground mb-8">Bạn chưa có sản phẩm nào trong giỏ hàng.</p>
            <Button asChild>
              <Link href="/products">Khám phá sản phẩm</Link>
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      <Header />

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <Button asChild variant="ghost" className="mb-6 bg-transparent">
          <Link href="/products" className="flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" />
            Tiếp tục mua sắm
          </Link>
        </Button>

        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            {showCheckout ? "Thanh toán" : "Giỏ hàng của bạn"}
          </h1>
          <p className="text-muted-foreground">
            {showCheckout
              ? "Vui lòng điền thông tin để hoàn tất đơn hàng"
              : `Bạn có ${cartItems.length} sản phẩm trong giỏ hàng`}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items / Checkout Form */}
          <div className="lg:col-span-2">
            {showCheckout ? (
              <CheckoutForm total={subtotal} onSubmit={handleCheckout} isProcessing={isProcessing} />
            ) : (
              <div className="space-y-4">
                {cartItems.map((item) => (
                  <CartItem key={item.id} item={item} onUpdateQuantity={updateQuantity} onRemove={removeItem} />
                ))}
              </div>
            )}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-foreground mb-4">Tóm tắt đơn hàng</h3>

                <div className="space-y-3 mb-6">
                  {cartItems.map((item) => (
                    <div key={item.id} className="flex justify-between text-sm">
                      <span className="text-muted-foreground">
                        {item.name} x{item.quantity}
                      </span>
                      <span>{(item.price * item.quantity).toLocaleString("vi-VN")}đ</span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-border pt-4 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Tạm tính:</span>
                    <span>{subtotal.toLocaleString("vi-VN")}đ</span>
                  </div>
                  {showCheckout && (
                    <div className="flex justify-between text-sm">
                      <span>Phí vận chuyển:</span>
                      <span>30.000đ</span>
                    </div>
                  )}
                  <div className="flex justify-between text-lg font-semibold pt-2 border-t border-border">
                    <span>Tổng cộng:</span>
                    <span className="text-primary">
                      {(subtotal + (showCheckout ? 30000 : 0)).toLocaleString("vi-VN")}đ
                    </span>
                  </div>
                </div>

                {!showCheckout && (
                  <Button onClick={() => setShowCheckout(true)} className="w-full mt-6">
                    Tiến hành thanh toán
                  </Button>
                )}

                {showCheckout && (
                  <Button
                    onClick={() => setShowCheckout(false)}
                    variant="outline"
                    className="w-full mt-6 bg-transparent"
                  >
                    Quay lại giỏ hàng
                  </Button>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
