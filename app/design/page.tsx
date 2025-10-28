import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CandleDesigner } from "@/components/candle-designer"
import { Card, CardContent } from "@/components/ui/card"
import { Lightbulb, Heart, Sparkles } from "lucide-react"

export default function DesignPage() {
  return (
    <div className="min-h-screen">
      <Header />

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 text-balance">
            Thiết kế nến thơm riêng của bạn
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Tạo ra những ngọn nến độc đáo với màu sắc, hương thơm và thông điệp cá nhân. Mỗi ngọn nến đều mang dấu ấn
            riêng của bạn.
          </p>
        </div>

        {/* Design Tips */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <Card className="border-border/50">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                <Lightbulb className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Gợi ý thiết kế</h3>
              <p className="text-sm text-muted-foreground text-pretty">
                Chọn màu sắc phù hợp với không gian và tâm trạng của bạn
              </p>
            </CardContent>
          </Card>

          <Card className="border-border/50">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-secondary/10 flex items-center justify-center">
                <Heart className="w-6 h-6 text-secondary-foreground" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Thông điệp ý nghĩa</h3>
              <p className="text-sm text-muted-foreground text-pretty">Thêm lời nhắn cá nhân để tạo món quà đặc biệt</p>
            </CardContent>
          </Card>

          <Card className="border-border/50">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-accent/10 flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-accent-foreground" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Chất lượng cao</h3>
              <p className="text-sm text-muted-foreground text-pretty">
                Sử dụng nguyên liệu tự nhiên và quy trình thủ công tỉ mỉ
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Candle Designer */}
        <CandleDesigner />

        {/* Additional Info */}
        <div className="mt-12 p-6 bg-muted/30 rounded-lg">
          <h3 className="text-lg font-semibold text-foreground mb-3">Thông tin quan trọng</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-muted-foreground">
            <div>
              <strong className="text-foreground">Thời gian sản xuất:</strong> 3-5 ngày làm việc
            </div>
            <div>
              <strong className="text-foreground">Thời gian cháy:</strong> 40-50 giờ
            </div>
            <div>
              <strong className="text-foreground">Kích thước:</strong> Đường kính 8cm, cao 10cm
            </div>
            <div>
              <strong className="text-foreground">Bảo hành:</strong> Đổi trả trong 7 ngày
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
