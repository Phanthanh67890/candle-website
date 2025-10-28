import { Card, CardContent } from "@/components/ui/card"
import { Leaf, Heart, Palette, Sparkles } from "lucide-react"

const features = [
  {
    icon: Leaf,
    title: "Thân thiện môi trường",
    description: "Sử dụng 100% sáp đậu nành tái chế và bấc cotton tự nhiên",
  },
  {
    icon: Heart,
    title: "Chữa lành tâm hồn",
    description: "Mỗi ngọn nến mang theo năng lượng tích cực và sự bình an",
  },
  {
    icon: Palette,
    title: "Thiết kế tùy chỉnh",
    description: "Tạo ra những ngọn nến độc đáo theo phong cách riêng của bạn",
  },
  {
    icon: Sparkles,
    title: "Hương thơm tinh tế",
    description: "Từ hoa lavender đến gỗ đàn hương, mỗi hương thơm đều được chọn lọc kỹ càng",
  },
]

export function FeaturesSection() {
  return (
    <section className="py-20 bg-card">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 text-balance">
            Tại sao chọn nến thơm của chúng tôi?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Chúng tôi không chỉ tạo ra những ngọn nến, mà còn mang đến trải nghiệm thư giãn và kết nối với thiên nhiên.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="border-border/50 hover:border-primary/20 transition-colors group">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground text-pretty">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
