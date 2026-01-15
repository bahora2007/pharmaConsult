"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { ArrowRight, AlertCircle, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { useLanguage } from "@/contexts/language-context"
import { useAuth } from "@/contexts/auth-context"
import type { UserRole } from "@/contexts/auth-context"

export default function RegisterPage() {
  const router = useRouter()
  const { t } = useLanguage()
  const { register, isLoading } = useAuth()
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "buyer" as UserRole,
  })
  const [error, setError] = useState("")
  const [passwordsMatch, setPasswordsMatch] = useState(true)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))

    if (name === "password" || name === "confirmPassword") {
      setPasswordsMatch(name === "password" ? value === formData.confirmPassword : formData.password === value)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (!formData.name || !formData.email || !formData.password || !formData.confirmPassword) {
      setError("Please fill in all fields")
      return
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match")
      return
    }

    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters")
      return
    }

    try {
      await register(formData.email, formData.password, formData.name, formData.role)
      router.push("/dashboard")
    } catch (err) {
      setError("Registration failed. Please try again.")
    }
  }

  const roles: { value: UserRole; label: string; desc: string }[] = [
    { value: "buyer", label: t("auth.buyer"), desc: "Purchase medicines" },
    { value: "seller", label: t("auth.seller"), desc: "Sell medicines" },
    { value: "admin", label: t("auth.admin"), desc: "Manage platform" },
  ]

  return (
    <main className="min-h-screen bg-background flex flex-col">
      <Navbar />

      <div className="flex-1 flex items-center justify-center px-4 py-20">
        <div className="w-full max-w-md">
          <Card className="p-8 space-y-6 animate-slide-up">
            {/* Header */}
            <div className="space-y-2 text-center">
              <h1 className="text-3xl font-bold">{t("auth.register")}</h1>
              <p className="text-muted-foreground">Create your MediImport account</p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="p-4 bg-destructive/10 border border-destructive/30 rounded-lg flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-destructive">{error}</p>
                </div>
              )}

              <div className="space-y-2">
                <label className="text-sm font-medium">Full Name</label>
                <Input
                  type="text"
                  name="name"
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={handleChange}
                  disabled={isLoading}
                  className="bg-input"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">{t("auth.email")}</label>
                <Input
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  disabled={isLoading}
                  className="bg-input"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">{t("auth.password")}</label>
                <Input
                  type="password"
                  name="password"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={handleChange}
                  disabled={isLoading}
                  className="bg-input"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">{t("auth.confirm")}</label>
                <Input
                  type="password"
                  name="confirmPassword"
                  placeholder="••••••••"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  disabled={isLoading}
                  className="bg-input"
                />
                {!passwordsMatch && formData.confirmPassword && (
                  <p className="text-xs text-destructive">Passwords do not match</p>
                )}
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">{t("auth.role")}</label>
                <select
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  disabled={isLoading}
                  className="w-full px-3 py-2 rounded-lg border border-border bg-input"
                >
                  {roles.map((role) => (
                    <option key={role.value} value={role.value}>
                      {role.label} - {role.desc}
                    </option>
                  ))}
                </select>
              </div>

              <label className="flex items-start gap-3">
                <input type="checkbox" className="mt-1" required />
                <span className="text-xs text-muted-foreground">
                  I agree to the <a className="text-primary hover:underline">Terms of Service</a> and{" "}
                  <a className="text-primary hover:underline">Privacy Policy</a>
                </span>
              </label>

              <Button
                type="submit"
                disabled={isLoading || !passwordsMatch}
                className="w-full bg-primary hover:bg-primary/90"
              >
                {isLoading ? "Creating account..." : t("auth.register")}
              </Button>
            </form>

            {/* Login Link */}
            <div className="text-center text-sm">
              <span className="text-muted-foreground">Already have an account? </span>
              <Link href="/login" className="text-primary font-semibold hover:underline">
                Sign in <ArrowRight className="inline w-3 h-3 ml-1" />
              </Link>
            </div>
          </Card>

          {/* Benefits */}
          <div className="mt-6 space-y-3">
            {["24/7 access to medicine catalog", "Fast and secure checkout", "Order tracking and support"].map(
              (benefit, idx) => (
                <div key={idx} className="flex items-center gap-3 text-sm">
                  <Check className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="text-muted-foreground">{benefit}</span>
                </div>
              ),
            )}
          </div>
        </div>
      </div>

      <Footer />
    </main>
  )
}
