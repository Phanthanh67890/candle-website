"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Save, ShoppingCart, RotateCcw, Palette } from "lucide-react"

interface CandleDesign {
  waxColor: string
  glassType: string
  scent: string
  customText: string
  textLanguage: "vietnamese" | "korean"
  textPosition: "top" | "middle" | "bottom"
}

const WAX_COLORS = [
  { name: "Trắng tinh khiết", value: "#FEFEFE", hex: "#FEFEFE" },
  { name: "Kem vanilla", value: "#FFF8DC", hex: "#FFF8DC" },
  { name: "Hồng pastel", value: "#FFE4E6", hex: "#FFE4E6" },
  { name: "Xanh mint", value: "#E0F2F1", hex: "#E0F2F1" },
  { name: "Lavender nhạt", value: "#F3E5F5", hex: "#F3E5F5" },
  { name: "Beige ấm", value: "#F5F5DC", hex: "#F5F5DC" },
  { name: "Xám nhạt", value: "#F8F9FA", hex: "#F8F9FA" },
  { name: "Vàng nhạt", value: "#FFFACD", hex: "#FFFACD" },
]

const GLASS_TYPES = [
  { name: "Ly thủy tinh trong", image: "/glass-clear.png" },
  { name: "Ly frosted", image: "/glass-frosted.png" },
  { name: "Ly màu hồng", image: "/glass-pink.png" },
  { name: "Chậu gốm trắng", image: "/ceramic-white.png" },
  { name: "Hộp thiếc vintage", image: "/tin-vintage.png" },
  { name: "Ly thủy tinh xanh", image: "/glass-blue.png" },
]

const SCENT_OPTIONS = [
  "Lavender thư giãn",
  "Vanilla ấm áp",
  "Gỗ đàn hương",
  "Hoa hồng lãng mạn",
  "Bạc hà tươi mát",
  "Cam bergamot",
  "Hoa nhài",
  "Gỗ tuyết tùng",
  "Quế ấm áp",
  "Hoa sen thanh khiết",
]

export function CandleDesigner() {
  const [design, setDesign] = useState<CandleDesign>({
    waxColor: "#FEFEFE",
    glassType: "Ly thủy tinh trong",
    scent: "",
    customText: "",
    textLanguage: "vietnamese",
    textPosition: "middle",
  })

  const [isSaving, setIsSaving] = useState(false)
  const [isOrdering, setIsOrdering] = useState(false)

  const handleSaveDesign = async () => {
    setIsSaving(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setIsSaving(false)
    // Show success message or redirect
  }

  const handleOrderDesign = async () => {
    setIsOrdering(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setIsOrdering(false)
    // Redirect to cart or checkout
  }

  const resetDesign = () => {
    setDesign({
      waxColor: "#FEFEFE",
      glassType: "Ly thủy tinh trong",
      scent: "",
      customText: "",
      textLanguage: "vietnamese",
      textPosition: "middle",
    })
  }

  const selectedWaxColor = WAX_COLORS.find((color) => color.hex === design.waxColor)

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Preview Canvas */}
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Palette className="w-5 h-5" />
              Xem trước thiết kế
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="aspect-square bg-gradient-to-b from-muted/30 to-muted/60 rounded-lg flex items-center justify-center relative overflow-hidden">
              {/* Candle Preview */}
              <div className="relative">
                {/* Glass Container */}
                <div className="w-32 h-40 mx-auto relative">
                  {/* Glass base */}
                  <div
                    className="w-full h-full rounded-lg border-2 border-border/30 bg-background/80 backdrop-blur-sm shadow-lg"
                    style={{
                      background:
                        design.glassType === "Ly frosted"
                          ? "rgba(255, 255, 255, 0.9)"
                          : design.glassType === "Ly màu hồng"
                            ? "rgba(255, 182, 193, 0.3)"
                            : design.glassType === "Ly thủy tinh xanh"
                              ? "rgba(173, 216, 230, 0.3)"
                              : design.glassType === "Chậu gốm trắng"
                                ? "#F8F9FA"
                                : design.glassType === "Hộp thiếc vintage"
                                  ? "#E5E7EB"
                                  : "rgba(255, 255, 255, 0.1)",
                    }}
                  >
                    {/* Wax */}
                    <div
                      className="w-full h-32 rounded-lg mt-2 mx-auto"
                      style={{
                        backgroundColor: design.waxColor,
                        width: "90%",
                        marginLeft: "5%",
                      }}
                    >
                      {/* Wick */}
                      <div className="w-0.5 h-4 bg-amber-800 mx-auto"></div>

                      {/* Custom Text */}
                      {design.customText && (
                        <div
                          className={`absolute inset-x-0 text-center text-xs font-medium text-foreground/80 ${
                            design.textPosition === "top"
                              ? "top-4"
                              : design.textPosition === "bottom"
                                ? "bottom-4"
                                : "top-1/2 -translate-y-1/2"
                          }`}
                        >
                          <div
                            className="px-2 py-1 rounded bg-background/50 backdrop-blur-sm inline-block"
                            style={{
                              fontFamily: design.textLanguage === "korean" ? "serif" : "sans-serif",
                            }}
                          >
                            {design.customText}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Flame effect */}
                <div className="absolute -top-2 left-1/2 transform -translate-x-1/2">
                  <div className="w-2 h-3 bg-gradient-to-t from-orange-400 to-yellow-300 rounded-full opacity-80 animate-pulse"></div>
                </div>
              </div>
            </div>

            {/* Design Summary */}
            <div className="mt-6 space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Màu sáp:</span>
                <div className="flex items-center gap-2">
                  <div
                    className="w-4 h-4 rounded-full border border-border"
                    style={{ backgroundColor: design.waxColor }}
                  ></div>
                  <span>{selectedWaxColor?.name}</span>
                </div>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Kiểu ly:</span>
                <span>{design.glassType}</span>
              </div>
              {design.scent && (
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Hương thơm:</span>
                  <span>{design.scent}</span>
                </div>
              )}
              {design.customText && (
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Chữ in:</span>
                  <span className="text-right max-w-32 truncate">{design.customText}</span>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <Button onClick={handleSaveDesign} disabled={isSaving} variant="outline" className="flex-1 bg-transparent">
            <Save className="w-4 h-4 mr-2" />
            {isSaving ? "Đang lưu..." : "Lưu thiết kế"}
          </Button>
          <Button onClick={handleOrderDesign} disabled={isOrdering} className="flex-1">
            <ShoppingCart className="w-4 h-4 mr-2" />
            {isOrdering ? "Đang xử lý..." : "Đặt hàng"}
          </Button>
        </div>
      </div>

      {/* Design Tools */}
      <div className="space-y-6">
        {/* Wax Color Selection */}
        <Card>
          <CardHeader>
            <CardTitle>Chọn màu sáp</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-4 gap-3">
              {WAX_COLORS.map((color) => (
                <button
                  key={color.hex}
                  onClick={() => setDesign({ ...design, waxColor: color.hex })}
                  className={`aspect-square rounded-lg border-2 transition-all hover:scale-105 ${
                    design.waxColor === color.hex ? "border-primary ring-2 ring-primary/20" : "border-border"
                  }`}
                  style={{ backgroundColor: color.hex }}
                  title={color.name}
                >
                  {design.waxColor === color.hex && (
                    <div className="w-full h-full rounded-md bg-black/20 flex items-center justify-center">
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                    </div>
                  )}
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Glass Type Selection */}
        <Card>
          <CardHeader>
            <CardTitle>Chọn kiểu ly</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-3">
              {GLASS_TYPES.map((glass) => (
                <button
                  key={glass.name}
                  onClick={() => setDesign({ ...design, glassType: glass.name })}
                  className={`p-3 rounded-lg border-2 transition-all hover:bg-muted/50 ${
                    design.glassType === glass.name ? "border-primary bg-primary/5" : "border-border"
                  }`}
                >
                  <div className="text-sm font-medium text-center">{glass.name}</div>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Scent Selection */}
        <Card>
          <CardHeader>
            <CardTitle>Chọn hương thơm</CardTitle>
          </CardHeader>
          <CardContent>
            <Select value={design.scent} onValueChange={(value) => setDesign({ ...design, scent: value })}>
              <SelectTrigger>
                <SelectValue placeholder="Chọn hương thơm yêu thích" />
              </SelectTrigger>
              <SelectContent>
                {SCENT_OPTIONS.map((scent) => (
                  <SelectItem key={scent} value={scent}>
                    {scent}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </CardContent>
        </Card>

        {/* Custom Text */}
        <Card>
          <CardHeader>
            <CardTitle>Chữ in tùy chỉnh</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="custom-text">Nội dung</Label>
              <Textarea
                id="custom-text"
                placeholder="Nhập nội dung muốn in trên nến..."
                value={design.customText}
                onChange={(e) => setDesign({ ...design, customText: e.target.value })}
                rows={3}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Ngôn ngữ</Label>
                <Select
                  value={design.textLanguage}
                  onValueChange={(value: "vietnamese" | "korean") => setDesign({ ...design, textLanguage: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="vietnamese">Tiếng Việt</SelectItem>
                    <SelectItem value="korean">한국어</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Vị trí</Label>
                <Select
                  value={design.textPosition}
                  onValueChange={(value: "top" | "middle" | "bottom") => setDesign({ ...design, textPosition: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="top">Trên</SelectItem>
                    <SelectItem value="middle">Giữa</SelectItem>
                    <SelectItem value="bottom">Dưới</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Reset Button */}
        <Button variant="outline" onClick={resetDesign} className="w-full bg-transparent">
          <RotateCcw className="w-4 h-4 mr-2" />
          Đặt lại thiết kế
        </Button>
      </div>
    </div>
  )
}
