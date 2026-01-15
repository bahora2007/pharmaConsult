"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, Trash2, Plus, Minus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { useLanguage } from "@/contexts/language-context"
import { useCart } from "@/contexts/cart-context"

export default function CartPage() {
  const { t } = useLanguage()
  const { items, removeItem, updateQuantity, total, clearCart } = useCart()
  const [promoCode, setPromoCode] = useState("")
  const [discount, setDiscount] = useState(0)

  const handleApplyPromo = () => {
    if (promoCode === "SAVE10") {
      setDiscount(total * 0.1)
    } else if (promoCode === "SAVE20") {
      setDiscount(total * 0.2)
    } else {
      setDiscount(0)
    }
  }

  const subtotal = total
  const tax = subtotal * 0.08 // 8% tax
  const finalTotal = subtotal - discount + tax

  return (
    <main className="min-h-screen bg-background flex flex-col">
      <Navbar />

      {/* Page Header */}
      <section className="bg-muted/30 border-b border-border py-8">
        <div className="container mx-auto px-4">
          <Link href="/catalog" className="inline-flex items-center gap-2 text-primary hover:underline mb-4">
            <ArrowLeft className="w-4 h-4" /> {t("nav.catalog")}
          </Link>
          <h1 className="text-3xl md:text-4xl font-bold">{t("cart.title")}</h1>
        </div>
      </section>

      <div className="flex-1 container mx-auto px-4 py-12">
        {items.length === 0 ? (
          <div className="text-center py-20 space-y-6">
            <div className="space-y-2">
              <p className="text-2xl font-semibold">{t("cart.empty")}</p>
              <p className="text-muted-foreground">Add some medicines to get started!</p>
            </div>
            <Link href="/catalog">
              <Button size="lg" className="bg-primary hover:bg-primary/90">
                {t("catalog.title")} <ArrowLeft className="ml-2 w-4 h-4 rotate-180" />
              </Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold">Items in cart</h2>
                <button onClick={clearCart} className="text-sm text-destructive hover:underline">
                  Clear cart
                </button>
              </div>

              {items.map((item) => (
                <Card key={item.id} className="p-4 flex gap-4 hover:shadow-lg transition-shadow animate-fade-in">
                  {/* Image */}
                  <div className="w-24 h-24 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                    <img
                      src={item.image || "/placeholder.svg"}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Details */}
                  <div className="flex-1 space-y-2">
                    <div>
                      <h3 className="font-semibold">{item.name}</h3>
                      <p className="text-sm text-muted-foreground">{item.category}</p>
                    </div>
                    <p className="text-lg font-bold text-primary">${item.price.toLocaleString()}</p>
                  </div>

                  {/* Quantity & Actions */}
                  <div className="flex flex-col items-end justify-between">
                    <button
                      onClick={() => removeItem(item.id)}
                      className="text-destructive hover:bg-destructive/10 p-2 rounded"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>

                    <div className="flex items-center gap-2 bg-muted rounded-lg p-1">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="p-1 hover:bg-background rounded"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-6 text-center font-semibold">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-1 hover:bg-background rounded"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>

                    <p className="font-semibold text-sm">${(item.price * item.quantity).toLocaleString()}</p>
                  </div>
                </Card>
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <Card className="p-6 space-y-6 sticky top-24 animate-slide-up">
                <h2 className="text-xl font-bold">{t("cart.total")}</h2>

                {/* Summary Details */}
                <div className="space-y-3 border-b border-border pb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>${subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Tax (8%)</span>
                    <span>${tax.toLocaleString()}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-sm text-green-600">
                      <span>Discount</span>
                      <span>-${discount.toLocaleString()}</span>
                    </div>
                  )}
                </div>

                <div className="flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span className="text-primary">${finalTotal.toLocaleString()}</span>
                </div>

                {/* Promo Code */}
                <div className="space-y-2">
                  <label className="text-sm font-medium">Promo Code</label>
                  <div className="flex gap-2">
                    <Input
                      placeholder="Enter code"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
                      className="bg-input"
                    />
                    <Button onClick={handleApplyPromo} variant="outline" className="bg-transparent">
                      Apply
                    </Button>
                  </div>
                  <p className="text-xs text-muted-foreground">Try: SAVE10 or SAVE20</p>
                </div>

                {/* Checkout */}
                <Link href="/checkout">
                  <Button className="w-full bg-primary hover:bg-primary/90 h-12">{t("cart.checkout")}</Button>
                </Link>

                <Button variant="outline" className="w-full bg-transparent">
                  Continue Shopping
                </Button>

                {/* Security Info */}
                <div className="p-3 bg-primary/5 rounded-lg text-xs text-muted-foreground text-center">
                  Secure checkout with SSL encryption
                </div>
              </Card>
            </div>
          </div>
        )}
      </div>

      <Footer />
    </main>
  )
}
