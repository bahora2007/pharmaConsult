"use client"
import { useState } from "react"
import Link from "next/link"
import { useTheme } from "next-themes"
import { Menu, X, ShoppingCart, Moon, Sun } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"
import { useCart } from "@/contexts/cart-context"
import { Button } from "@/components/ui/button"

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const { theme, setTheme } = useTheme()
  const { language, setLanguage, t } = useLanguage()
  const { items } = useCart()
  const cartCount = items.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <nav className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 animate-slide-down">
      <div className="container mx-auto flex items-center justify-between h-16 px-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-lg">M</span>
          </div>
          <span className="font-bold text-lg hidden sm:inline text-primary">MediImport</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="/" className="text-sm font-medium hover:text-primary transition-colors">
            {t("nav.home")}
          </Link>
          <Link href="/catalog" className="text-sm font-medium hover:text-primary transition-colors">
            {t("nav.catalog")}
          </Link>
          <Link href="/dashboard" className="text-sm font-medium hover:text-primary transition-colors">
            {t("nav.dashboard")}
          </Link>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-4">
          {/* Language Selector */}
          <div className="flex items-center gap-1 bg-muted rounded-lg p-1">
            {(["uz", "ru", "en"] as const).map((lang) => (
              <button
                key={lang}
                onClick={() => setLanguage(lang)}
                className={`px-2 py-1 text-xs font-medium rounded transition-colors ${
                  language === lang ? "bg-primary text-primary-foreground" : "hover:bg-border"
                }`}
              >
                {lang.toUpperCase()}
              </button>
            ))}
          </div>

          {/* Theme Toggle */}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="hover:bg-primary/10"
          >
            {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </Button>

          {/* Cart */}
          <Link href="/cart">
            <Button variant="ghost" size="icon" className="relative hover:bg-primary/10">
              <ShoppingCart className="w-4 h-4" />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 w-5 h-5 bg-destructive text-destructive-foreground text-xs rounded-full flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              )}
            </Button>
          </Link>

          {/* Mobile Menu Toggle */}
          <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </Button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden border-t border-border bg-card animate-slide-down">
          <div className="container mx-auto px-4 py-4 space-y-2 flex flex-col">
            <Link href="/" className="block px-4 py-2 hover:bg-muted rounded-lg transition-colors">
              {t("nav.home")}
            </Link>
            <Link href="/catalog" className="block px-4 py-2 hover:bg-muted rounded-lg transition-colors">
              {t("nav.catalog")}
            </Link>
            <Link href="/dashboard" className="block px-4 py-2 hover:bg-muted rounded-lg transition-colors">
              {t("nav.dashboard")}
            </Link>
            <Link href="/login" className="block px-4 py-2 hover:bg-muted rounded-lg transition-colors">
              {t("auth.login")}
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}
