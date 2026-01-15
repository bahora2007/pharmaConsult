"use client"

import { useState, useMemo } from "react"
import { Search, Grid3x3, List, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { useLanguage } from "@/contexts/language-context"
import { useCart } from "@/contexts/cart-context"

interface Medicine {
  id: string
  name: string
  price: number
  image: string
  category: string
  description: string
  rating: number
  stock: number
}

const medicines: Medicine[] = [
  {
    id: "1",
    name: "Aspirin Plus",
    price: 15000,
    image: "/aspirin-medicine-bottle.jpg",
    category: "Pain Relief",
    description: "High-quality aspirin for pain and fever relief",
    rating: 4.5,
    stock: 50,
  },
  {
    id: "2",
    name: "Vitamin D3",
    price: 25000,
    image: "/vitamin-supplement-bottle.jpg",
    category: "Vitamins",
    description: "Premium vitamin D3 supplement for immune support",
    rating: 4.8,
    stock: 100,
  },
  {
    id: "3",
    name: "Antibiotic Z",
    price: 35000,
    image: "/antibiotic-medicine-capsule.jpg",
    category: "Antibiotics",
    description: "Trusted antibiotic for various infections",
    rating: 4.6,
    stock: 30,
  },
  {
    id: "4",
    name: "Heart Shield",
    price: 45000,
    image: "/heart-medicine-tablet.jpg",
    category: "Cardiology",
    description: "Prescription medication for heart health",
    rating: 4.7,
    stock: 25,
  },
  {
    id: "5",
    name: "Allergy Relief",
    price: 12000,
    image: "/antibiotic-medicine-capsule.jpg",
    category: "Allergy",
    description: "Fast-acting allergy medication",
    rating: 4.4,
    stock: 60,
  },
  {
    id: "6",
    name: "Sleep Aid Plus",
    price: 28000,
    image: "/vitamin-supplement-bottle.jpg",
    category: "Sleep",
    description: "Natural sleep support supplement",
    rating: 4.3,
    stock: 40,
  },
  {
    id: "7",
    name: "Cough Syrup",
    price: 18000,
    image: "/aspirin-medicine-bottle.jpg",
    category: "Cold & Flu",
    description: "Effective cough and cold relief",
    rating: 4.5,
    stock: 75,
  },
  {
    id: "8",
    name: "Calcium Plus",
    price: 22000,
    image: "/heart-medicine-tablet.jpg",
    category: "Vitamins",
    description: "Bone health and calcium supplement",
    rating: 4.6,
    stock: 55,
  },
]

const categories = ["All", "Pain Relief", "Vitamins", "Antibiotics", "Cardiology", "Allergy", "Sleep", "Cold & Flu"]

export default function CatalogPage() {
  const { t } = useLanguage()
  const { addItem } = useCart()
  const [search, setSearch] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [priceRange, setPriceRange] = useState([0, 50000])
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [sortBy, setSortBy] = useState<"name" | "price-low" | "price-high" | "rating">("name")

  const filtered = useMemo(() => {
    return medicines
      .filter((medicine) => {
        const matchesSearch =
          medicine.name.toLowerCase().includes(search.toLowerCase()) ||
          medicine.description.toLowerCase().includes(search.toLowerCase())
        const matchesCategory = selectedCategory === "All" || medicine.category === selectedCategory
        const matchesPrice = medicine.price >= priceRange[0] && medicine.price <= priceRange[1]
        return matchesSearch && matchesCategory && matchesPrice
      })
      .sort((a, b) => {
        if (sortBy === "name") return a.name.localeCompare(b.name)
        if (sortBy === "price-low") return a.price - b.price
        if (sortBy === "price-high") return b.price - a.price
        if (sortBy === "rating") return b.rating - a.rating
        return 0
      })
  }, [search, selectedCategory, priceRange, sortBy])

  const handleAddToCart = (medicine: Medicine) => {
    addItem({
      id: medicine.id,
      name: medicine.name,
      price: medicine.price,
      quantity: 1,
      image: medicine.image,
      category: medicine.category,
    })
  }

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      {/* Page Header */}
      <section className="bg-muted/30 border-b border-border py-8 md:py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">{t("catalog.title")}</h1>
          <p className="text-muted-foreground">Explore our comprehensive collection of quality medicines</p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-8 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar Filters */}
          <div className="lg:col-span-1 space-y-6">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder={t("catalog.search")}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Categories */}
            <div className="space-y-3">
              <h3 className="font-semibold">{t("catalog.category")}</h3>
              <div className="space-y-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`block w-full text-left px-3 py-2 rounded-lg transition-colors ${
                      selectedCategory === category
                        ? "bg-primary text-primary-foreground"
                        : "hover:bg-muted text-foreground"
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Range */}
            <div className="space-y-3">
              <h3 className="font-semibold">{t("catalog.price")}</h3>
              <div className="space-y-2">
                <input
                  type="range"
                  min="0"
                  max="50000"
                  step="5000"
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([priceRange[0], Number.parseInt(e.target.value)])}
                  className="w-full"
                />
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>${priceRange[0].toLocaleString()}</span>
                  <span>${priceRange[1].toLocaleString()}</span>
                </div>
              </div>
            </div>

            {/* Sort */}
            <div className="space-y-3">
              <h3 className="font-semibold">Sort By</h3>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="w-full px-3 py-2 rounded-lg border border-border bg-background"
              >
                <option value="name">Name (A-Z)</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Rating</option>
              </select>
            </div>

            {/* Clear Filters */}
            {(search || selectedCategory !== "All" || sortBy !== "name") && (
              <Button
                variant="outline"
                className="w-full bg-transparent"
                onClick={() => {
                  setSearch("")
                  setSelectedCategory("All")
                  setPriceRange([0, 50000])
                  setSortBy("name")
                }}
              >
                <X className="w-4 h-4 mr-2" /> Clear Filters
              </Button>
            )}
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-6">
            {/* View Toggle & Results Info */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 p-4 bg-muted/30 rounded-lg">
              <p className="text-sm text-muted-foreground">
                Showing <span className="font-semibold text-foreground">{filtered.length}</span> products
              </p>
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">
                  {t("catalog.grid")} / {t("catalog.list")}
                </span>
                <div className="flex gap-1 bg-muted rounded-lg p-1">
                  <Button
                    size="sm"
                    variant={viewMode === "grid" ? "default" : "ghost"}
                    onClick={() => setViewMode("grid")}
                    className="px-3"
                  >
                    <Grid3x3 className="w-4 h-4" />
                  </Button>
                  <Button
                    size="sm"
                    variant={viewMode === "list" ? "default" : "ghost"}
                    onClick={() => setViewMode("list")}
                    className="px-3"
                  >
                    <List className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Products Grid/List */}
            {filtered.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-lg font-semibold mb-2">No products found</p>
                <p className="text-muted-foreground">Try adjusting your filters or search term</p>
              </div>
            ) : viewMode === "grid" ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filtered.map((medicine) => (
                  <Card
                    key={medicine.id}
                    className="overflow-hidden hover:shadow-lg transition-shadow group animate-fade-in"
                  >
                    <div className="aspect-square overflow-hidden bg-muted relative">
                      <img
                        src={medicine.image || "/placeholder.svg"}
                        alt={medicine.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                      <div className="absolute top-2 right-2 bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-semibold">
                        {medicine.category}
                      </div>
                      {medicine.stock < 20 && (
                        <div className="absolute bottom-2 left-2 bg-destructive text-destructive-foreground px-2 py-1 rounded text-xs font-semibold">
                          Low Stock
                        </div>
                      )}
                    </div>
                    <div className="p-4 space-y-3">
                      <div>
                        <h3 className="font-semibold line-clamp-2">{medicine.name}</h3>
                        <p className="text-sm text-muted-foreground mt-1">{medicine.description}</p>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-yellow-500">★ {medicine.rating}</span>
                        <span className="text-xs text-muted-foreground">{medicine.stock} in stock</span>
                      </div>
                      <div className="flex items-center justify-between pt-2 border-t border-border">
                        <p className="text-lg font-bold text-primary">${medicine.price.toLocaleString()}</p>
                        <Button
                          size="sm"
                          onClick={() => handleAddToCart(medicine)}
                          className="bg-primary hover:bg-primary/90"
                        >
                          {t("cart.addtocart")}
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="space-y-3">
                {filtered.map((medicine) => (
                  <Card
                    key={medicine.id}
                    className="p-4 hover:shadow-lg transition-shadow animate-fade-in flex flex-col sm:flex-row gap-4"
                  >
                    <div className="w-full sm:w-32 h-32 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                      <img
                        src={medicine.image || "/placeholder.svg"}
                        alt={medicine.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h3 className="font-semibold text-lg">{medicine.name}</h3>
                            <p className="text-sm text-muted-foreground mt-1">{medicine.description}</p>
                          </div>
                          <span className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap ml-2">
                            {medicine.category}
                          </span>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground mt-2">
                          <span className="text-yellow-500">★ {medicine.rating}</span>
                          <span>{medicine.stock} in stock</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between pt-4 border-t border-border">
                        <p className="text-xl font-bold text-primary">${medicine.price.toLocaleString()}</p>
                        <Button onClick={() => handleAddToCart(medicine)} className="bg-primary hover:bg-primary/90">
                          {t("cart.addtocart")}
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </main>
  )
}
