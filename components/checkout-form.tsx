"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Separator } from "@/components/ui/separator"
import { CreditCard, Smartphone, DollarSign, MapPin, User } from "lucide-react"

interface CheckoutFormProps {
  total: number
  onSubmit: (orderData: any) => void
  isProcessing: boolean
}

const PAYMENT_METHODS = [
  {
    id: "vnpay",
    name: "VNPay",
    icon: CreditCard,
    description: "Thanh toán qua VNPay",
  },
  {
    id: "momo",
    name: "MoMo",
    icon: Smartphone,
    description: "Ví điện tử MoMo",
  },
  {
    id: "paypal",
    name: "PayPal",
    icon: DollarSign,
    description: "Thanh toán quốc tế PayPal",
  },
]

export function CheckoutForm({ total, onSubmit, isProcessing }: CheckoutFormProps) {
  const [formData, setFormData] = useState({
    // Customer Info
    fullName: "",
    email: "",
    phone: "",
    // Shipping Address
    address: "",
    city: "",
    district: "",
    ward: "",
    // Payment
    paymentMethod: "",
    // Notes
    notes: "",
  })

  const [errors, setErrors] = useState<Record<string, string>>({})

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.fullName.trim()) newErrors.fullName = "Vui lòng nhập họ tên"
    if (!formData.email.trim()) newErrors.email = "Vui lòng nhập email"
    if (!formData.phone.trim()) newErrors.phone = "Vui lòng nhập số điện thoại"
    if (!formData.address.trim()) newErrors.address = "Vui lòng nhập địa chỉ"
    if (!formData.city.trim()) newErrors.city = "Vui lòng chọn tỉnh/thành phố"
    if (!formData.district.trim()) newErrors.district = "Vui lòng chọn quận/huyện"
    if (!formData.paymentMethod) newErrors.paymentMethod = "Vui lòng chọn phương thức thanh toán"

    // Email validation
    if (formData.email && !/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email không hợp lệ"
    }

    // Phone validation
    if (formData.phone && !/^[0-9]{10,11}$/.test(formData.phone.replace(/\s/g, ""))) {
      newErrors.phone = "Số điện thoại không hợp lệ"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (validateForm()) {
      onSubmit(formData)
    }
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value })
    if (errors[field]) {
      setErrors({ ...errors, [field]: "" })
    }
  }

  const shippingFee = 30000
  const finalTotal = total + shippingFee

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Customer Information */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="w-5 h-5" />
            Thông tin khách hàng
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="fullName">
                Họ và tên <span className="text-destructive">*</span>
              </Label>
              <Input
                id="fullName"
                value={formData.fullName}
                onChange={(e) => handleInputChange("fullName", e.target.value)}
                className={errors.fullName ? "border-destructive" : ""}
              />
              {errors.fullName && <p className="text-sm text-destructive">{errors.fullName}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">
                Số điện thoại <span className="text-destructive">*</span>
              </Label>
              <Input
                id="phone"
                value={formData.phone}
                onChange={(e) => handleInputChange("phone", e.target.value)}
                className={errors.phone ? "border-destructive" : ""}
              />
              {errors.phone && <p className="text-sm text-destructive">{errors.phone}</p>}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">
              Email <span className="text-destructive">*</span>
            </Label>
            <Input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => handleInputChange("email", e.target.value)}
              className={errors.email ? "border-destructive" : ""}
            />
            {errors.email && <p className="text-sm text-destructive">{errors.email}</p>}
          </div>
        </CardContent>
      </Card>

      {/* Shipping Address */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="w-5 h-5" />
            Địa chỉ giao hàng
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="address">
              Địa chỉ cụ thể <span className="text-destructive">*</span>
            </Label>
            <Input
              id="address"
              value={formData.address}
              onChange={(e) => handleInputChange("address", e.target.value)}
              placeholder="Số nhà, tên đường..."
              className={errors.address ? "border-destructive" : ""}
            />
            {errors.address && <p className="text-sm text-destructive">{errors.address}</p>}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="city">
                Tỉnh/Thành phố <span className="text-destructive">*</span>
              </Label>
              <Input
                id="city"
                value={formData.city}
                onChange={(e) => handleInputChange("city", e.target.value)}
                className={errors.city ? "border-destructive" : ""}
              />
              {errors.city && <p className="text-sm text-destructive">{errors.city}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="district">
                Quận/Huyện <span className="text-destructive">*</span>
              </Label>
              <Input
                id="district"
                value={formData.district}
                onChange={(e) => handleInputChange("district", e.target.value)}
                className={errors.district ? "border-destructive" : ""}
              />
              {errors.district && <p className="text-sm text-destructive">{errors.district}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="ward">Phường/Xã</Label>
              <Input id="ward" value={formData.ward} onChange={(e) => handleInputChange("ward", e.target.value)} />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Payment Method */}
      <Card>
        <CardHeader>
          <CardTitle>Phương thức thanh toán</CardTitle>
        </CardHeader>
        <CardContent>
          <RadioGroup
            value={formData.paymentMethod}
            onValueChange={(value) => handleInputChange("paymentMethod", value)}
            className="space-y-3"
          >
            {PAYMENT_METHODS.map((method) => (
              <div
                key={method.id}
                className={`flex items-center space-x-3 p-4 rounded-lg border-2 transition-colors ${
                  formData.paymentMethod === method.id ? "border-primary bg-primary/5" : "border-border"
                }`}
              >
                <RadioGroupItem value={method.id} id={method.id} />
                <div className="flex items-center gap-3 flex-1">
                  <method.icon className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <Label htmlFor={method.id} className="font-medium cursor-pointer">
                      {method.name}
                    </Label>
                    <p className="text-sm text-muted-foreground">{method.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </RadioGroup>
          {errors.paymentMethod && <p className="text-sm text-destructive mt-2">{errors.paymentMethod}</p>}
        </CardContent>
      </Card>

      {/* Order Notes */}
      <Card>
        <CardHeader>
          <CardTitle>Ghi chú đơn hàng</CardTitle>
        </CardHeader>
        <CardContent>
          <Textarea
            placeholder="Ghi chú thêm về đơn hàng (tùy chọn)..."
            value={formData.notes}
            onChange={(e) => handleInputChange("notes", e.target.value)}
            rows={3}
          />
        </CardContent>
      </Card>

      {/* Order Summary */}
      <Card>
        <CardHeader>
          <CardTitle>Tổng kết đơn hàng</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex justify-between text-sm">
            <span>Tạm tính:</span>
            <span>{total.toLocaleString("vi-VN")}đ</span>
          </div>
          <div className="flex justify-between text-sm">
            <span>Phí vận chuyển:</span>
            <span>{shippingFee.toLocaleString("vi-VN")}đ</span>
          </div>
          <Separator />
          <div className="flex justify-between text-lg font-semibold">
            <span>Tổng cộng:</span>
            <span className="text-primary">{finalTotal.toLocaleString("vi-VN")}đ</span>
          </div>
        </CardContent>
      </Card>

      {/* Submit Button */}
      <Button type="submit" disabled={isProcessing} className="w-full h-12 text-base">
        {isProcessing ? "Đang xử lý..." : "Đặt hàng ngay"}
      </Button>
    </form>
  )
}
