import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles } from "lucide-react"
import Link from "next/link"

export function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center hero-gradient overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-accent/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/20 text-accent-foreground text-sm font-medium mb-8">
            <Sparkles className="w-4 h-4" />
            Nến tái chế - Ý nghĩa chữa lành
          </div>

          {/* Main heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6 text-balance leading-tight">
            Khám phá thế giới
            <span className="text-primary block mt-2">nến thơm tinh tế</span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto text-pretty leading-relaxed">
            Mang đến không gian thư giãn và sang trọng với những ngọn nến được chế tác tỉ mỉ, từ nguyên liệu tái chế và
            hương thơm tự nhiên.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button asChild size="lg" className="text-base px-8 py-6 rounded-full">
              <Link href="/products" className="flex items-center gap-2">
                Khám phá ngay
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>

            <Button asChild variant="outline" size="lg" className="text-base px-8 py-6 rounded-full bg-transparent">
              <Link href="/design">Thiết kế nến riêng</Link>
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 mt-16 pt-8 border-t border-border/40">
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-primary mb-2">500+</div>
              <div className="text-sm text-muted-foreground">Khách hàng hài lòng</div>
            </div>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-primary mb-2">50+</div>
              <div className="text-sm text-muted-foreground">Hương thơm độc đáo</div>
            </div>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-primary mb-2">100%</div>
              <div className="text-sm text-muted-foreground">Nguyên liệu tự nhiên</div>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Image */}
      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-full max-w-2xl h-64 sm:h-80 lg:h-96">
        <div className="relative w-full h-full">
          <img
            src="/elegant-candles-with-warm-lighting-on-wooden-table.jpg"
            alt="Nến thơm tinh tế với ánh sáng ấm áp"
            className="w-full h-full object-cover rounded-t-3xl shadow-2xl"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent rounded-t-3xl"></div>
        </div>
      </div>
    </section>
  )
}
