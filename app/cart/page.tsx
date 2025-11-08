// app/cart/page.tsx
"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CartItem } from "@/components/cart-item"
import { CheckoutForm } from "@/components/checkout-form"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ShoppingBag, ArrowLeft, CheckCircle } from "lucide-react"
import Link from "next/link"
import { useCart } from "@/app/context/CartContext" // THÊM DÒNG NÀY
import { useState } from "react"

export default function CartPage() {
  const { cart, updateQuantity, removeFromCart, cartTotal, cartCount, clearCart } = useCart()
  const [showCheckout, setShowCheckout] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)
  const [orderComplete, setOrderComplete] = useState(false)

  const handleCheckout = async (orderData: any) => {
    setIsProcessing(true)
    await new Promise((r) => setTimeout(r, 3000))
    setIsProcessing(false)
    setOrderComplete(true)
    clearCart() // Xóa giỏ hàng sau khi đặt thành công
  }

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
              Cảm ơn bạn đã đặt hàng. Chúng tôi sẽ liên hệ với bạn trong thời gian sớm nhất.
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

  if (cart.length === 0) {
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

  const totalWithShipping = cartTotal + (showCheckout ? 30000 : 0)

  return (
    <div className="min-h-screen">
      <Header />

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Button asChild variant="ghost" className="mb-6 bg-transparent">
          <Link href="/products" className="flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" />
            Tiếp tục mua sắm
          </Link>
        </Button>

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            {showCheckout ? "Thanh toán" : "Giỏ hàng của bạn"}
          </h1>
          <p className="text-muted-foreground">
            {showCheckout
              ? "Vui lòng điền thông tin để hoàn tất đơn hàng"
              : `Bạn có ${cartCount} sản phẩm trong giỏ hàng`}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            {showCheckout ? (
              <CheckoutForm total={totalWithShipping} onSubmit={handleCheckout} isProcessing={isProcessing} />
            ) : (
              <div className="space-y-4">
                {cart.map((item) => (
                  <CartItem
                    key={item.id}
                    item={item}
                    onUpdateQuantity={updateQuantity}
                    onRemove={removeFromCart}
                  />
                ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-foreground mb-4">Tóm tắt đơn hàng</h3>

                <div className="space-y-3 mb-6">
                  {cart.map((item) => (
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
                    <span>{cartTotal.toLocaleString("vi-VN")}đ</span>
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
                      {totalWithShipping.toLocaleString("vi-VN")}đ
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