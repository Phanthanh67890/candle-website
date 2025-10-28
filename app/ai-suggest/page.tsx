import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { AiSuggestionForm } from "@/components/ai-suggestion-form"
import { Card, CardContent } from "@/components/ui/card"
import { Brain, Zap, Target, Sparkles } from "lucide-react"

export default function AiSuggestPage() {
  return (
    <div className="min-h-screen">
      <Header />

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 text-balance">AI Gợi Ý Nến Thơm</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Để AI hiểu bạn và gợi ý những ngọn nến phù hợp nhất với tính cách, tâm trạng và dịp sử dụng của bạn.
          </p>
        </div>

        {/* How it works */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <Card className="border-border/50 text-center">
            <CardContent className="p-6">
              <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                <Brain className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">1. Chia sẻ thông tin</h3>
              <p className="text-sm text-muted-foreground text-pretty">
                Cho chúng tôi biết về giới tính, tâm trạng và dịp sử dụng
              </p>
            </CardContent>
          </Card>

          <Card className="border-border/50 text-center">
            <CardContent className="p-6">
              <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-secondary/10 flex items-center justify-center">
                <Zap className="w-6 h-6 text-secondary-foreground" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">2. AI phân tích</h3>
              <p className="text-sm text-muted-foreground text-pretty">
                Thuật toán AI phân tích sở thích và đưa ra gợi ý phù hợp
              </p>
            </CardContent>
          </Card>

          <Card className="border-border/50 text-center">
            <CardContent className="p-6">
              <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-accent/10 flex items-center justify-center">
                <Target className="w-6 h-6 text-accent-foreground" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">3. Nhận gợi ý</h3>
              <p className="text-sm text-muted-foreground text-pretty">
                Xem danh sách nến được chọn lọc kỹ càng dành riêng cho bạn
              </p>
            </CardContent>
          </Card>

          <Card className="border-border/50 text-center">
            <CardContent className="p-6">
              <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-chart-1/10 flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-chart-1" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">4. Tận hưởng</h3>
              <p className="text-sm text-muted-foreground text-pretty">
                Mua ngay hoặc tùy chỉnh thêm theo ý thích cá nhân
              </p>
            </CardContent>
          </Card>
        </div>

        {/* AI Suggestion Form */}
        <AiSuggestionForm />

        {/* Additional Info */}
        <div className="mt-12 p-6 bg-muted/30 rounded-lg">
          <h3 className="text-lg font-semibold text-foreground mb-3">Tại sao chọn AI Gợi Ý?</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-muted-foreground">
            <div>
              <strong className="text-foreground">Cá nhân hóa:</strong> Mỗi gợi ý được tạo riêng dựa trên thông tin của
              bạn
            </div>
            <div>
              <strong className="text-foreground">Tiết kiệm thời gian:</strong> Không cần duyệt qua hàng trăm sản phẩm
            </div>
            <div>
              <strong className="text-foreground">Chính xác cao:</strong> AI học hỏi từ hàng nghìn khách hàng trước đó
            </div>
            <div>
              <strong className="text-foreground">Miễn phí:</strong> Dịch vụ gợi ý hoàn toàn không tính phí
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
