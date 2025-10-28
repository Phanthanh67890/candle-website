"use client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { X, Filter } from "lucide-react"

interface FilterState {
  scents: string[]
  colors: string[]
  glassTypes: string[]
  priceRange: [number, number]
}

interface ProductFiltersProps {
  filters: FilterState
  onFiltersChange: (filters: FilterState) => void
  isOpen: boolean
  onToggle: () => void
}

const SCENT_OPTIONS = [
  "Lavender",
  "Vanilla",
  "Gỗ đàn hương",
  "Hoa hồng",
  "Bạc hà",
  "Cam bergamot",
  "Hoa nhài",
  "Gỗ tuyết tùng",
  "Quế",
  "Hoa sen",
]

const COLOR_OPTIONS = ["Trắng", "Kem", "Hồng nhạt", "Xanh pastel", "Beige", "Xám nhạt", "Vàng nhạt", "Tím lavender"]

const GLASS_TYPE_OPTIONS = ["Ly thủy tinh trong", "Ly frosted", "Ly màu", "Chậu gốm", "Hộp thiếc", "Ly vintage"]

export function ProductFilters({ filters, onFiltersChange, isOpen, onToggle }: ProductFiltersProps) {
  const handleScentChange = (scent: string, checked: boolean) => {
    const newScents = checked ? [...filters.scents, scent] : filters.scents.filter((s) => s !== scent)

    onFiltersChange({ ...filters, scents: newScents })
  }

  const handleColorChange = (color: string, checked: boolean) => {
    const newColors = checked ? [...filters.colors, color] : filters.colors.filter((c) => c !== color)

    onFiltersChange({ ...filters, colors: newColors })
  }

  const handleGlassTypeChange = (glassType: string, checked: boolean) => {
    const newGlassTypes = checked
      ? [...filters.glassTypes, glassType]
      : filters.glassTypes.filter((g) => g !== glassType)

    onFiltersChange({ ...filters, glassTypes: newGlassTypes })
  }

  const handlePriceRangeChange = (value: number[]) => {
    onFiltersChange({ ...filters, priceRange: [value[0], value[1]] })
  }

  const clearAllFilters = () => {
    onFiltersChange({
      scents: [],
      colors: [],
      glassTypes: [],
      priceRange: [0, 1000000],
    })
  }

  const hasActiveFilters =
    filters.scents.length > 0 ||
    filters.colors.length > 0 ||
    filters.glassTypes.length > 0 ||
    filters.priceRange[0] > 0 ||
    filters.priceRange[1] < 1000000

  return (
    <>
      {/* Mobile Filter Toggle */}
      <div className="lg:hidden mb-6">
        <Button variant="outline" onClick={onToggle} className="w-full justify-center gap-2 bg-transparent">
          <Filter className="w-4 h-4" />
          Bộ lọc
          {hasActiveFilters && (
            <span className="ml-2 px-2 py-1 bg-primary text-primary-foreground text-xs rounded-full">
              {filters.scents.length + filters.colors.length + filters.glassTypes.length}
            </span>
          )}
        </Button>
      </div>

      {/* Filter Panel */}
      <div className={`${isOpen ? "block" : "hidden"} lg:block`}>
        <Card className="sticky top-24">
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">Bộ lọc</CardTitle>
              <div className="flex items-center gap-2">
                {hasActiveFilters && (
                  <Button variant="ghost" size="sm" onClick={clearAllFilters} className="text-xs">
                    Xóa tất cả
                  </Button>
                )}
                <Button variant="ghost" size="sm" onClick={onToggle} className="lg:hidden">
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </CardHeader>

          <CardContent className="space-y-6">
            {/* Price Range */}
            <div className="space-y-3">
              <Label className="text-sm font-medium">Khoảng giá</Label>
              <div className="px-2">
                <Slider
                  value={filters.priceRange}
                  onValueChange={handlePriceRangeChange}
                  max={1000000}
                  min={0}
                  step={50000}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-muted-foreground mt-2">
                  <span>{filters.priceRange[0].toLocaleString("vi-VN")}đ</span>
                  <span>{filters.priceRange[1].toLocaleString("vi-VN")}đ</span>
                </div>
              </div>
            </div>

            {/* Scents */}
            <div className="space-y-3">
              <Label className="text-sm font-medium">Hương thơm</Label>
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {SCENT_OPTIONS.map((scent) => (
                  <div key={scent} className="flex items-center space-x-2">
                    <Checkbox
                      id={`scent-${scent}`}
                      checked={filters.scents.includes(scent)}
                      onCheckedChange={(checked) => handleScentChange(scent, checked as boolean)}
                    />
                    <Label htmlFor={`scent-${scent}`} className="text-sm font-normal cursor-pointer">
                      {scent}
                    </Label>
                  </div>
                ))}
              </div>
            </div>

            {/* Colors */}
            <div className="space-y-3">
              <Label className="text-sm font-medium">Màu sắc</Label>
              <div className="space-y-2">
                {COLOR_OPTIONS.map((color) => (
                  <div key={color} className="flex items-center space-x-2">
                    <Checkbox
                      id={`color-${color}`}
                      checked={filters.colors.includes(color)}
                      onCheckedChange={(checked) => handleColorChange(color, checked as boolean)}
                    />
                    <Label htmlFor={`color-${color}`} className="text-sm font-normal cursor-pointer">
                      {color}
                    </Label>
                  </div>
                ))}
              </div>
            </div>

            {/* Glass Types */}
            <div className="space-y-3">
              <Label className="text-sm font-medium">Kiểu ly</Label>
              <div className="space-y-2">
                {GLASS_TYPE_OPTIONS.map((glassType) => (
                  <div key={glassType} className="flex items-center space-x-2">
                    <Checkbox
                      id={`glass-${glassType}`}
                      checked={filters.glassTypes.includes(glassType)}
                      onCheckedChange={(checked) => handleGlassTypeChange(glassType, checked as boolean)}
                    />
                    <Label htmlFor={`glass-${glassType}`} className="text-sm font-normal cursor-pointer">
                      {glassType}
                    </Label>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  )
}
