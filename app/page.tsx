"use client"

import Link from "next/link"
import { ArrowRight, Zap, Shield, Truck, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { useLanguage } from "@/contexts/language-context"
import { useState, useEffect } from "react"

interface Medicine {
  id: string
  name: string
  price: number
  image: string
  category: string
  description: string
}

const popularMedicines: Medicine[] = [
  {
    id: "1",
    name: "Aspirin Plus",
    price: 15000,
    image: "/aspirin-medicine-bottle.jpg",
    category: "Pain Relief",
    description: "High-quality aspirin for pain and fever relief",
  },
  {
    id: "2",
    name: "Vitamin D3",
    price: 25000,
    image: "/vitamin-supplement-bottle.jpg",
    category: "Vitamins",
    description: "Premium vitamin D3 supplement for immune support",
  },
  {
    id: "3",
    name: "Antibiotic Z",
    price: 35000,
    image: "/antibiotic-medicine-capsule.jpg",
    category: "Antibiotics",
    description: "Trusted antibiotic for various infections",
  },
  {
    id: "4",
    name: "Heart Shield",
    price: 45000,
    image: "/heart-medicine-tablet.jpg",
    category: "Cardiology",
    description: "Prescription medication for heart health",
  },
]

export default function Home() {
  const { t } = useLanguage()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 md:py-32">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 animate-fade-in">
            <div className="space-y-3">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-balance leading-tight">
                <span className="bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
                  {t("home.title")}
                </span>
              </h1>
              <p className="text-lg text-muted-foreground text-balance">{t("home.subtitle")}</p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/catalog">
                <Button size="lg" className="w-full sm:w-auto bg-primary hover:bg-primary/90">
                  {t("home.cta")} <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="w-full sm:w-auto bg-transparent">
                Learn More
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-8">
              <div className="space-y-1">
                <p className="text-2xl md:text-3xl font-bold text-primary">500+</p>
                <p className="text-sm text-muted-foreground">Medicines</p>
              </div>
              <div className="space-y-1">
                <p className="text-2xl md:text-3xl font-bold text-primary">10K+</p>
                <p className="text-sm text-muted-foreground">Customers</p>
              </div>
              <div className="space-y-1">
                <p className="text-2xl md:text-3xl font-bold text-primary">24h</p>
                <p className="text-sm text-muted-foreground">Delivery</p>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative animate-slide-up">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20 rounded-3xl blur-3xl"></div>
            <img src="/medical-healthcare-doctor-professional.jpg" alt="Healthcare hero" className="relative rounded-3xl shadow-2xl" />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-muted/30 py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Why Choose MediImport?</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Shield, title: "Quality Assured", desc: "All medicines verified and certified" },
              { icon: Truck, title: "Fast Delivery", desc: "24-hour delivery to your doorstep" },
              { icon: Zap, title: "Best Prices", desc: "Competitive pricing on all products" },
              { icon: Users, title: "Expert Support", desc: "24/7 pharmaceutical assistance" },
            ].map((feature, idx) => (
              <Card key={idx} className="p-6 hover:shadow-lg transition-shadow animate-fade-in">
                <feature.icon className="w-8 h-8 text-primary mb-4" />
                <h3 className="font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Products */}
      <section className="container mx-auto px-4 py-20">
        <div className="space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-3xl md:text-4xl font-bold">Popular Medicines</h2>
            <p className="text-muted-foreground">Trusted by thousands of customers</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {popularMedicines.map((medicine) => (
              <Card
                key={medicine.id}
                className="overflow-hidden hover:shadow-lg transition-shadow group cursor-pointer animate-slide-up"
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
                </div>
                <div className="p-4 space-y-3">
                  <div>
                    <h3 className="font-semibold line-clamp-2">{medicine.name}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{medicine.description}</p>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-border">
                    <p className="text-lg font-bold text-primary">${medicine.price.toLocaleString()}</p>
                    <Button size="sm" className="bg-primary hover:bg-primary/90">
                      {t("cart.addtocart")}
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <div className="text-center pt-8">
            <Link href="/catalog">
              <Button size="lg" variant="outline">
                View All Products <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-primary/10 via-accent/10 to-secondary/10 py-20 border-y border-border">
        <div className="container mx-auto px-4 text-center space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold">Ready to Import Quality Medicines?</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Join thousands of satisfied customers who trust MediImport for their healthcare needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/register">
              <Button size="lg" className="w-full sm:w-auto bg-primary hover:bg-primary/90">
                Get Started Today
              </Button>
            </Link>
            <Link href="/catalog">
              <Button size="lg" variant="outline" className="w-full sm:w-auto bg-transparent">
                Browse Catalog
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
