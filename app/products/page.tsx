"use client"

import { useState, useMemo } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ProductCard } from "@/components/product-card"
import { ProductFilters } from "@/components/product-filters"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Search, Grid, List } from "lucide-react"

// Mock data for products
const MOCK_PRODUCTS = [
  {
    id: "1",
    name: "Nến Lavender Thư Giãn",
    price: 250000,
    originalPrice: 300000,
    image: "/lavender-candle-in-glass-jar.jpg",
    scent: "Lavender",
    color: "Tím nhạt",
    glassType: "Ly thủy tinh trong",
    rating: 4.8,
    reviews: 124,
    isNew: true,
    isBestseller: false,
  },
  {
    id: "2",
    name: "Nến Vanilla Ấm Áp",
    price: 280000,
    image: "/vanilla-candle-cream-colored.jpg",
    scent: "Vanilla",
    color: "Kem",
    glassType: "Ly frosted",
    rating: 4.9,
    reviews: 89,
    isNew: false,
    isBestseller: true,
  },
  {
    id: "3",
    name: "Nến Gỗ Đàn Hương Sang Trọng",
    price: 350000,
    image: "/sandalwood-candle-in-ceramic-pot.jpg",
    scent: "Gỗ đàn hương",
    color: "Nâu nhạt",
    glassType: "Chậu gốm",
    rating: 4.7,
    reviews: 156,
    isNew: false,
    isBestseller: true,
  },
  {
    id: "4",
    name: "Nến Hoa Hồng Lãng Mạn",
    price: 320000,
    image: "/rose-scented-candle-pink-color.jpg",
    scent: "Hoa hồng",
    color: "Hồng nhạt",
    glassType: "Ly màu",
    rating: 4.6,
    reviews: 78,
    isNew: true,
    isBestseller: false,
  },
  {
    id: "5",
    name: "Nến Bạc Hà Tươi Mát",
    price: 230000,
    image: "/mint-candle-green-color.jpg",
    scent: "Bạc hà",
    color: "Xanh pastel",
    glassType: "Ly thủy tinh trong",
    rating: 4.5,
    reviews: 92,
    isNew: false,
    isBestseller: false,
  },
  {
    id: "6",
    name: "Nến Cam Bergamot Tươi Trẻ",
    price: 290000,
    image: "/bergamot-orange-candle.jpg",
    scent: "Cam bergamot",
    color: "Vàng nhạt",
    glassType: "Hộp thiếc",
    rating: 4.8,
    reviews: 67,
    isNew: false,
    isBestseller: false,
  },
]

interface FilterState {
  scents: string[]
  colors: string[]
  glassTypes: string[]
  priceRange: [number, number]
}

export default function ProductsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [sortBy, setSortBy] = useState("newest")
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [isFilterOpen, setIsFilterOpen] = useState(false)
  const [filters, setFilters] = useState<FilterState>({
    scents: [],
    colors: [],
    glassTypes: [],
    priceRange: [0, 1000000],
  })

  const filteredAndSortedProducts = useMemo(() => {
    const filtered = MOCK_PRODUCTS.filter((product) => {
      // Search filter
      if (searchQuery && !product.name.toLowerCase().includes(searchQuery.toLowerCase())) {
        return false
      }

      // Scent filter
      if (filters.scents.length > 0 && !filters.scents.includes(product.scent)) {
        return false
      }

      // Color filter
      if (filters.colors.length > 0 && !filters.colors.includes(product.color)) {
        return false
      }

      // Glass type filter
      if (filters.glassTypes.length > 0 && !filters.glassTypes.includes(product.glassType)) {
        return false
      }

      // Price range filter
      if (product.price < filters.priceRange[0] || product.price > filters.priceRange[1]) {
        return false
      }

      return true
    })

    // Sort products
    switch (sortBy) {
      case "price-low":
        filtered.sort((a, b) => a.price - b.price)
        break
      case "price-high":
        filtered.sort((a, b) => b.price - a.price)
        break
      case "rating":
        filtered.sort((a, b) => b.rating - a.rating)
        break
      case "newest":
      default:
        filtered.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0))
        break
    }

    return filtered
  }, [searchQuery, filters, sortBy])

  return (
    <div className="min-h-screen">
      <Header />

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 text-balance">Bộ sưu tập nến thơm</h1>
          <p className="text-lg text-muted-foreground text-pretty">
            Khám phá những ngọn nến được chế tác tỉ mỉ với hương thơm tự nhiên và thiết kế tinh tế.
          </p>
        </div>

        {/* Search and Controls */}
        <div className="flex flex-col lg:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              placeholder="Tìm kiếm nến thơm..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>

          <div className="flex gap-2">
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Sắp xếp theo" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">Mới nhất</SelectItem>
                <SelectItem value="price-low">Giá thấp đến cao</SelectItem>
                <SelectItem value="price-high">Giá cao đến thấp</SelectItem>
                <SelectItem value="rating">Đánh giá cao nhất</SelectItem>
              </SelectContent>
            </Select>

            <div className="hidden sm:flex border border-border rounded-md">
              <Button
                variant={viewMode === "grid" ? "default" : "ghost"}
                size="sm"
                onClick={() => setViewMode("grid")}
                className="rounded-r-none"
              >
                <Grid className="w-4 h-4" />
              </Button>
              <Button
                variant={viewMode === "list" ? "default" : "ghost"}
                size="sm"
                onClick={() => setViewMode("list")}
                className="rounded-l-none"
              >
                <List className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        <div className="flex gap-8">
          {/* Filters Sidebar */}
          <aside className="w-80 shrink-0 hidden lg:block">
            <ProductFilters
              filters={filters}
              onFiltersChange={setFilters}
              isOpen={isFilterOpen}
              onToggle={() => setIsFilterOpen(!isFilterOpen)}
            />
          </aside>

          {/* Mobile Filters */}
          <div className="lg:hidden w-full">
            <ProductFilters
              filters={filters}
              onFiltersChange={setFilters}
              isOpen={isFilterOpen}
              onToggle={() => setIsFilterOpen(!isFilterOpen)}
            />
          </div>

          {/* Products Grid */}
          <div className="flex-1">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-sm text-muted-foreground">Hiển thị {filteredAndSortedProducts.length} sản phẩm</p>
            </div>

            {filteredAndSortedProducts.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-lg text-muted-foreground mb-4">Không tìm thấy sản phẩm nào phù hợp</p>
                <Button
                  variant="outline"
                  onClick={() => {
                    setSearchQuery("")
                    setFilters({
                      scents: [],
                      colors: [],
                      glassTypes: [],
                      priceRange: [0, 1000000],
                    })
                  }}
                >
                  Xóa bộ lọc
                </Button>
              </div>
            ) : (
              <div
                className={`grid gap-6 ${
                  viewMode === "grid" ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3" : "grid-cols-1"
                }`}
              >
                {filteredAndSortedProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
