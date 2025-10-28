"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Sparkles, Brain, Heart, Gift } from "lucide-react"

interface UserPreferences {
  gender: string
  mood: string
  occasion: string
  additionalInfo: string
}

interface CandleSuggestion {
  id: string
  name: string
  color: string
  scent: string
  glassType: string
  price: number
  image: string
  reason: string
  matchPercentage: number
}

const MOOD_OPTIONS = [
  { value: "relaxed", label: "Thư giãn", icon: "🧘‍♀️", color: "bg-purple-100 text-purple-700 border-purple-300" },
  { value: "energetic", label: "Năng động", icon: "⚡", color: "bg-yellow-100 text-yellow-700 border-yellow-300" },
  { value: "romantic", label: "Lãng mạn", icon: "💕", color: "bg-pink-100 text-pink-700 border-pink-300" },
  { value: "focused", label: "Tập trung", icon: "🎯", color: "bg-blue-100 text-blue-700 border-blue-300" },
  { value: "peaceful", label: "Bình yên", icon: "🕊️", color: "bg-sky-100 text-sky-700 border-sky-300" },
  { value: "creative", label: "Sáng tạo", icon: "🎨", color: "bg-orange-100 text-orange-700 border-orange-300" },
  { value: "confident", label: "Tự tin", icon: "💪", color: "bg-amber-100 text-amber-700 border-amber-300" },
  { value: "nostalgic", label: "Hoài niệm", icon: "🌅", color: "bg-rose-100 text-rose-700 border-rose-300" },
]

const OCCASION_OPTIONS = [
  { value: "birthday", label: "Sinh nhật", icon: "🎂", color: "bg-pink-100 text-pink-700 border-pink-300" },
  { value: "anniversary", label: "Kỷ niệm", icon: "💍", color: "bg-rose-100 text-rose-700 border-rose-300" },
  { value: "housewarming", label: "Tân gia", icon: "🏠", color: "bg-green-100 text-green-700 border-green-300" },
  { value: "relaxation", label: "Thư giãn", icon: "🛁", color: "bg-indigo-100 text-indigo-700 border-indigo-300" },
  { value: "meditation", label: "Thiền định", icon: "🧘", color: "bg-purple-100 text-purple-700 border-purple-300" },
  { value: "work", label: "Làm việc", icon: "💼", color: "bg-blue-100 text-blue-700 border-blue-300" },
  { value: "date", label: "Hẹn hò", icon: "🌹", color: "bg-pink-100 text-pink-700 border-pink-300" },
  { value: "gift", label: "Quà tặng", icon: "🎁", color: "bg-yellow-100 text-yellow-700 border-yellow-300" },
  { value: "self-care", label: "Chăm sóc bản thân", icon: "💆‍♀️", color: "bg-lime-100 text-lime-700 border-lime-300" },
  { value: "celebration", label: "Ăn mừng", icon: "🎉", color: "bg-orange-100 text-orange-700 border-orange-300" },
]

export function AiSuggestionForm() {
  const [preferences, setPreferences] = useState<UserPreferences>({
    gender: "",
    mood: "",
    occasion: "",
    additionalInfo: "",
  })

  const [suggestions, setSuggestions] = useState<CandleSuggestion[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [hasSubmitted, setHasSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setHasSubmitted(true)

    // Simulate AI processing
    await new Promise((resolve) => setTimeout(resolve, 2000))

    // Mock AI suggestions based on preferences
    const mockSuggestions: CandleSuggestion[] = generateMockSuggestions(preferences)
    setSuggestions(mockSuggestions)
    setIsLoading(false)
  }

  const generateMockSuggestions = (prefs: UserPreferences): CandleSuggestion[] => {
    const suggestions: CandleSuggestion[] = []

    // Logic to generate suggestions based on preferences
    if (prefs.mood === "relaxed") {
      suggestions.push({
        id: "1",
        name: "Nến Lavender Thư Giãn",
        color: "Tím nhạt",
        scent: "Lavender",
        glassType: "Ly frosted",
        price: 250000,
        image: "/lavender-candle-in-glass-jar.jpg",
        reason: "Hương lavender giúp thư giãn và giảm stress, phù hợp với tâm trạng hiện tại của bạn.",
        matchPercentage: 95,
      })
    }

    if (prefs.mood === "romantic" || prefs.occasion === "date") {
      suggestions.push({
        id: "2",
        name: "Nến Hoa Hồng Lãng Mạn",
        color: "Hồng nhạt",
        scent: "Hoa hồng",
        glassType: "Ly màu",
        price: 320000,
        image: "/rose-scented-candle-pink-color.jpg",
        reason: "Hương hoa hồng tạo không khí lãng mạn, hoàn hảo cho những buổi hẹn hò đặc biệt.",
        matchPercentage: 92,
      })
    }

    if (prefs.mood === "energetic" || prefs.occasion === "work") {
      suggestions.push({
        id: "3",
        name: "Nến Cam Bergamot Tươi Trẻ",
        color: "Vàng nhạt",
        scent: "Cam bergamot",
        glassType: "Hộp thiếc",
        price: 290000,
        image: "/bergamot-orange-candle.jpg",
        reason: "Hương cam bergamot tươi mát giúp tăng cường năng lượng và sự tập trung.",
        matchPercentage: 88,
      })
    }

    if (prefs.occasion === "gift" || prefs.occasion === "birthday") {
      suggestions.push({
        id: "4",
        name: "Nến Vanilla Ấm Áp",
        color: "Kem",
        scent: "Vanilla",
        glassType: "Chậu gốm",
        price: 280000,
        image: "/vanilla-candle-cream-colored.jpg",
        reason: "Hương vanilla ấm áp và quen thuộc, là lựa chọn an toàn cho món quà ý nghĩa.",
        matchPercentage: 90,
      })
    }

    // Always add at least one luxury option
    suggestions.push({
      id: "5",
      name: "Nến Gỗ Đàn Hương Sang Trọng",
      color: "Nâu nhạt",
      scent: "Gỗ đàn hương",
      glassType: "Chậu gốm",
      price: 350000,
      image: "/sandalwood-candle-in-ceramic-pot.jpg",
      reason: "Hương gỗ đàn hương sang trọng và tinh tế, thể hiện đẳng cấp và phong cách riêng.",
      matchPercentage: 85,
    })

    return suggestions.slice(0, 3) // Return top 3 suggestions
  }

  const resetForm = () => {
    setPreferences({
      gender: "",
      mood: "",
      occasion: "",
      additionalInfo: "",
    })
    setSuggestions([])
    setHasSubmitted(false)
  }

  const isFormValid = preferences.gender && preferences.mood && preferences.occasion

  return (
    <div className="space-y-8">
      {/* Form */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="w-5 h-5" />
            Thông tin cá nhân
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Gender */}
            <div className="space-y-3">
              <Label className="text-base font-medium">Giới tính</Label>
              <RadioGroup
                value={preferences.gender}
                onValueChange={(value) => setPreferences({ ...preferences, gender: value })}
                className="flex gap-6"
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="male" id="male" />
                  <Label htmlFor="male">Nam</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="female" id="female" />
                  <Label htmlFor="female">Nữ</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="other" id="other" />
                  <Label htmlFor="other">Khác</Label>
                </div>
              </RadioGroup>
            </div>

            {/* Mood */}
            <div className="space-y-3">
              <Label className="text-base font-medium">Tâm trạng hiện tại</Label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {MOOD_OPTIONS.map((mood) => (
                  <div
                    key={mood.value}
                    className={`p-3 rounded-lg border-2 ${mood.color} flex flex-col items-start justify-center`}
                  >
                    <div className="text-lg mb-1">{mood.icon}</div>
                    <div className="text-sm font-medium">{mood.label}</div>
                  </div>
                ))}
              </div>
            </div>


            {/* Occasion */}
            <div className="space-y-3">
              <Label className="text-base font-medium">Dịp sử dụng</Label>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                {OCCASION_OPTIONS.map((occasion) => (
                  <div
                    key={occasion.value}
                    className={`p-3 rounded-lg border-2 ${occasion.color} flex flex-col items-start justify-center`}
                  >
                    <div className="text-lg mb-1">{occasion.icon}</div>
                    <div className="text-xs font-medium">{occasion.label}</div>
                  </div>
                ))}
              </div>
            </div>


            {/* Additional Info */}
            <div className="space-y-3">
              <Label htmlFor="additional-info" className="text-base font-medium">
                Thông tin bổ sung (tùy chọn)
              </Label>
              <Textarea
                id="additional-info"
                placeholder="Chia sẻ thêm về sở thích, không gian sử dụng, hoặc yêu cầu đặc biệt..."
                value={preferences.additionalInfo}
                onChange={(e) => setPreferences({ ...preferences, additionalInfo: e.target.value })}
                rows={3}
              />
            </div>

            {/* Submit Button */}
            <div className="flex gap-3">
              <Button type="submit" disabled={!isFormValid || isLoading} className="flex-1">
                <Sparkles className="w-4 h-4 mr-2" />
                {isLoading ? "AI đang phân tích..." : "Nhận gợi ý từ AI"}
              </Button>
              {hasSubmitted && (
                <Button type="button" variant="outline" onClick={resetForm} className="bg-transparent">
                  Thử lại
                </Button>
              )}
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Loading State */}
      {isLoading && (
        <Card>
          <CardContent className="p-8 text-center">
            <div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
            <p className="text-muted-foreground">AI đang phân tích sở thích của bạn...</p>
          </CardContent>
        </Card>
      )}

      {/* Suggestions */}
      {suggestions.length > 0 && !isLoading && (
        <div className="space-y-6">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-foreground mb-2">Gợi ý dành riêng cho bạn</h2>
            <p className="text-muted-foreground">
              Dựa trên thông tin bạn cung cấp, AI đã chọn ra những ngọn nến phù hợp nhất
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {suggestions.map((suggestion, index) => (
              <Card
                key={suggestion.id}
                className="overflow-hidden border-border/50 hover:border-primary/20 transition-all hover:shadow-lg"
              >
                <div className="relative">
                  <img
                    src={suggestion.image || "/placeholder.svg"}
                    alt={suggestion.name}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-3 left-3">
                    <div className="bg-primary text-primary-foreground text-xs font-medium px-2 py-1 rounded-full">
                      #{index + 1} Gợi ý
                    </div>
                  </div>
                  <div className="absolute top-3 right-3">
                    <div className="bg-background/90 backdrop-blur-sm text-foreground text-xs font-medium px-2 py-1 rounded-full">
                      {suggestion.matchPercentage}% phù hợp
                    </div>
                  </div>
                </div>

                <CardContent className="p-4">
                  <h3 className="font-semibold text-foreground mb-2">{suggestion.name}</h3>

                  <div className="space-y-2 text-sm text-muted-foreground mb-4">
                    <div className="flex justify-between">
                      <span>Màu sắc:</span>
                      <span>{suggestion.color}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Hương thơm:</span>
                      <span>{suggestion.scent}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Kiểu ly:</span>
                      <span>{suggestion.glassType}</span>
                    </div>
                  </div>

                  <div className="bg-muted/50 p-3 rounded-lg mb-4">
                    <div className="flex items-start gap-2">
                      <Heart className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                      <p className="text-xs text-muted-foreground text-pretty">{suggestion.reason}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-lg font-bold text-primary">{suggestion.price.toLocaleString("vi-VN")}đ</span>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" className="bg-transparent">
                        <Gift className="w-4 h-4 mr-1" />
                        Thiết kế
                      </Button>
                      <Button size="sm">Mua ngay</Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
