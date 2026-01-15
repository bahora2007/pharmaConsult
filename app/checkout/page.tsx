"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, Check, Truck, Lock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { useLanguage } from "@/contexts/language-context"
import { useCart } from "@/contexts/cart-context"
import { useAuth } from "@/contexts/auth-context"

export default function CheckoutPage() {
  const router = useRouter()
  const { t } = useLanguage()
  const { items, total, clearCart } = useCart()
  const { user } = useAuth()
  const [step, setStep] = useState<"shipping" | "payment" | "review" | "confirmation">("shipping")
  const [isProcessing, setIsProcessing] = useState(false)

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: user?.email || "",
    phone: "",
    address: "",
    city: "",
    zipCode: "",
    cardName: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
  })

  const subtotal = total
  const tax = subtotal * 0.08
  const shipping = 5000
  const finalTotal = subtotal + tax + shipping

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async () => {
    if (step === "shipping") {
      if (!formData.firstName || !formData.lastName || !formData.address || !formData.city) {
        alert("Please fill in all shipping details")
        return
      }
      setStep("payment")
    } else if (step === "payment") {
      if (!formData.cardName || !formData.cardNumber || !formData.expiry || !formData.cvv) {
        alert("Please fill in all payment details")
        return
      }
      setStep("review")
    } else if (step === "review") {
      setIsProcessing(true)
      // Simulate payment processing
      await new Promise((resolve) => setTimeout(resolve, 2000))
      setIsProcessing(false)
      setStep("confirmation")
    }
  }

  if (items.length === 0 && step !== "confirmation") {
    return (
      <main className="min-h-screen bg-background flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center space-y-4">
            <p className="text-xl font-semibold">Your cart is empty</p>
            <Link href="/catalog">
              <Button className="bg-primary hover:bg-primary/90">Browse medicines</Button>
            </Link>
          </div>
        </div>
        <Footer />
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-background flex flex-col">
      <Navbar />

      <section className="bg-muted/30 border-b border-border py-8">
        <div className="container mx-auto px-4">
          <Link href="/cart" className="inline-flex items-center gap-2 text-primary hover:underline mb-4">
            <ArrowLeft className="w-4 h-4" /> {t("cart.title")}
          </Link>
          <h1 className="text-3xl md:text-4xl font-bold">Checkout</h1>
        </div>
      </section>

      {step !== "confirmation" ? (
        <div className="flex-1 container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Form */}
            <div className="lg:col-span-2 space-y-6">
              {/* Progress Steps */}
              <div className="flex gap-4 mb-8">
                {(["shipping", "payment", "review"] as const).map((s, idx) => (
                  <div
                    key={s}
                    className={`flex-1 h-2 rounded-full transition-colors ${
                      step === s || (step === "review" && s !== "review") || (step === "payment" && s === "shipping")
                        ? "bg-primary"
                        : "bg-muted"
                    }`}
                  ></div>
                ))}
              </div>

              {/* Shipping Form */}
              {step === "shipping" && (
                <Card className="p-6 space-y-4 animate-slide-up">
                  <h2 className="text-xl font-bold flex items-center gap-2">
                    <Truck className="w-5 h-5 text-primary" /> Shipping Address
                  </h2>

                  <div className="grid grid-cols-2 gap-4">
                    <Input
                      name="firstName"
                      placeholder="First Name"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      className="bg-input"
                    />
                    <Input
                      name="lastName"
                      placeholder="Last Name"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      className="bg-input"
                    />
                  </div>

                  <Input
                    name="email"
                    type="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="bg-input"
                  />

                  <Input
                    name="phone"
                    placeholder="Phone Number"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="bg-input"
                  />

                  <Input
                    name="address"
                    placeholder="Street Address"
                    value={formData.address}
                    onChange={handleInputChange}
                    className="bg-input"
                  />

                  <div className="grid grid-cols-2 gap-4">
                    <Input
                      name="city"
                      placeholder="City"
                      value={formData.city}
                      onChange={handleInputChange}
                      className="bg-input"
                    />
                    <Input
                      name="zipCode"
                      placeholder="Zip Code"
                      value={formData.zipCode}
                      onChange={handleInputChange}
                      className="bg-input"
                    />
                  </div>
                </Card>
              )}

              {/* Payment Form */}
              {step === "payment" && (
                <Card className="p-6 space-y-4 animate-slide-up">
                  <h2 className="text-xl font-bold flex items-center gap-2">
                    <Lock className="w-5 h-5 text-primary" /> Payment Details
                  </h2>

                  <Input
                    name="cardName"
                    placeholder="Cardholder Name"
                    value={formData.cardName}
                    onChange={handleInputChange}
                    className="bg-input"
                  />

                  <Input
                    name="cardNumber"
                    placeholder="1234 5678 9012 3456"
                    value={formData.cardNumber}
                    onChange={handleInputChange}
                    className="bg-input"
                  />

                  <div className="grid grid-cols-2 gap-4">
                    <Input
                      name="expiry"
                      placeholder="MM/YY"
                      value={formData.expiry}
                      onChange={handleInputChange}
                      className="bg-input"
                    />
                    <Input
                      name="cvv"
                      placeholder="CVV"
                      value={formData.cvv}
                      onChange={handleInputChange}
                      className="bg-input"
                    />
                  </div>

                  <div className="p-4 bg-primary/5 rounded-lg text-sm text-muted-foreground">
                    This is a demo checkout. Use test card: 4242 4242 4242 4242
                  </div>
                </Card>
              )}

              {/* Review */}
              {step === "review" && (
                <Card className="p-6 space-y-6 animate-slide-up">
                  <h2 className="text-xl font-bold">Order Review</h2>

                  <div className="space-y-3">
                    <h3 className="font-semibold">Shipping To:</h3>
                    <div className="text-sm text-muted-foreground space-y-1">
                      <p>
                        {formData.firstName} {formData.lastName}
                      </p>
                      <p>{formData.address}</p>
                      <p>
                        {formData.city} {formData.zipCode}
                      </p>
                      <p>{formData.email}</p>
                    </div>
                  </div>

                  <div className="border-t border-border pt-4">
                    <h3 className="font-semibold mb-3">Order Items:</h3>
                    <div className="space-y-2">
                      {items.map((item) => (
                        <div key={item.id} className="flex justify-between text-sm">
                          <span>
                            {item.name} x {item.quantity}
                          </span>
                          <span>${(item.price * item.quantity).toLocaleString()}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </Card>
              )}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <Card className="p-6 space-y-6 sticky top-24">
                <div>
                  <h3 className="font-semibold mb-4">Order Summary</h3>
                  <div className="space-y-3 border-b border-border pb-4">
                    {items.map((item) => (
                      <div key={item.id} className="flex justify-between text-sm">
                        <span className="text-muted-foreground">
                          {item.name} x{item.quantity}
                        </span>
                        <span>${(item.price * item.quantity).toLocaleString()}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>${subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Tax</span>
                    <span>${tax.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Shipping</span>
                    <span>${shipping.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-lg font-bold border-t border-border pt-2">
                    <span>Total</span>
                    <span className="text-primary">${finalTotal.toLocaleString()}</span>
                  </div>
                </div>

                <Button
                  onClick={handleSubmit}
                  disabled={isProcessing}
                  className="w-full bg-primary hover:bg-primary/90 h-12"
                >
                  {step === "shipping"
                    ? "Continue to Payment"
                    : step === "payment"
                      ? "Review Order"
                      : isProcessing
                        ? "Processing..."
                        : "Place Order"}
                </Button>

                {step !== "shipping" && (
                  <Button
                    variant="outline"
                    onClick={() =>
                      setStep(step === "payment" ? "shipping" : step === "review" ? "payment" : "shipping")
                    }
                    className="w-full bg-transparent"
                  >
                    Back
                  </Button>
                )}
              </Card>
            </div>
          </div>
        </div>
      ) : (
        /* Confirmation Screen */
        <div className="flex-1 flex items-center justify-center px-4 py-20">
          <Card className="p-8 max-w-md text-center space-y-6 animate-slide-up">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
              <Check className="w-8 h-8 text-green-600" />
            </div>

            <div className="space-y-2">
              <h2 className="text-3xl font-bold">Order Confirmed!</h2>
              <p className="text-muted-foreground">
                Thank you for your purchase. Your order has been placed successfully.
              </p>
            </div>

            <div className="bg-muted/50 p-4 rounded-lg space-y-2 text-sm">
              <p>
                <span className="text-muted-foreground">Order ID:</span>
                <br />
                <span className="font-mono font-semibold">
                  #ORD-2024-{Math.random().toString(36).substr(2, 9).toUpperCase()}
                </span>
              </p>
              <p>
                <span className="text-muted-foreground">Total Amount:</span>
                <br />
                <span className="text-lg font-bold text-primary">${finalTotal.toLocaleString()}</span>
              </p>
              <p>
                <span className="text-muted-foreground">Estimated Delivery:</span>
                <br />
                <span className="font-semibold">2-3 business days</span>
              </p>
            </div>

            <p className="text-sm text-muted-foreground">
              A confirmation email has been sent to <span className="font-semibold">{formData.email}</span>
            </p>

            <div className="flex flex-col gap-3">
              <Link href="/dashboard">
                <Button className="w-full bg-primary hover:bg-primary/90">View Order in Dashboard</Button>
              </Link>
              <Link href="/catalog">
                <Button variant="outline" className="w-full bg-transparent">
                  Continue Shopping
                </Button>
              </Link>
            </div>
          </Card>
        </div>
      )}

      <Footer />
    </main>
  )
}
