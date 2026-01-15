"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"

export type Language = "uz" | "ru" | "en"

interface Translations {
  [key: string]: {
    uz: string
    ru: string
    en: string
  }
}

const translations: Translations = {
  // Navigation
  "nav.home": { uz: "Bosh sahifa", ru: "Главная", en: "Home" },
  "nav.catalog": { uz: "Katalog", ru: "Каталог", en: "Catalog" },
  "nav.cart": { uz: "Savat", ru: "Корзина", en: "Cart" },
  "nav.dashboard": { uz: "Panel", ru: "Панель", en: "Dashboard" },
  "nav.login": { uz: "Kirish", ru: "Вход", en: "Login" },
  "nav.register": { uz: "Ro'yxatdan o'tish", ru: "Регистрация", en: "Register" },

  // Homepage
  "home.title": {
    uz: "Sifatli Dori-Darmonlarni Import Qiling",
    ru: "Импортируйте качественные лекарства",
    en: "Import Quality Medicines",
  },
  "home.subtitle": {
    uz: "Uz yangi dori-darmonlar bilan sog'lig'ingizni qo'llab-quvvatlaymiz",
    ru: "Мы поддерживаем ваше здоровье качественными лекарствами",
    en: "We support your health with quality medicines",
  },
  "home.cta": { uz: "Katalogni ko'ring", ru: "Смотреть каталог", en: "Browse Catalog" },

  // Catalog
  "catalog.title": { uz: "Dori-Darmoni Katalogi", ru: "Каталог лекарств", en: "Medicine Catalog" },
  "catalog.search": { uz: "Dori-darmoni qidirish...", ru: "Поиск лекарств...", en: "Search medicines..." },
  "catalog.filter": { uz: "Filtr", ru: "Фильтр", en: "Filter" },
  "catalog.category": { uz: "Kategoriya", ru: "Категория", en: "Category" },
  "catalog.price": { uz: "Narxi", ru: "Цена", en: "Price" },
  "catalog.grid": { uz: "Katakli", ru: "Сетка", en: "Grid" },
  "catalog.list": { uz: "Ro'yxat", ru: "Список", en: "List" },

  // Cart
  "cart.title": { uz: "Savat", ru: "Корзина", en: "Shopping Cart" },
  "cart.empty": { uz: "Savat bo'sh", ru: "Корзина пуста", en: "Cart is empty" },
  "cart.total": { uz: "Jami", ru: "Итого", en: "Total" },
  "cart.checkout": { uz: "To'lash", ru: "Оформить", en: "Checkout" },
  "cart.addtocart": { uz: "Savatga qo'shish", ru: "В корзину", en: "Add to Cart" },
  "cart.quantity": { uz: "Miqdor", ru: "Количество", en: "Quantity" },

  // Auth
  "auth.email": { uz: "Email", ru: "Email", en: "Email" },
  "auth.password": { uz: "Parol", ru: "Пароль", en: "Password" },
  "auth.confirm": { uz: "Parolni tasdiqlang", ru: "Подтвердите пароль", en: "Confirm Password" },
  "auth.role": { uz: "Roli tanlang", ru: "Выберите роль", en: "Select Role" },
  "auth.buyer": { uz: "Sotib oluvchi", ru: "Покупатель", en: "Buyer" },
  "auth.seller": { uz: "Sotuvchi", ru: "Продавец", en: "Seller" },
  "auth.admin": { uz: "Administrator", ru: "Администратор", en: "Admin" },
  "auth.login": { uz: "Kirish", ru: "Вход", en: "Login" },
  "auth.register": { uz: "Ro'yxatdan o'tish", ru: "Регистрация", en: "Register" },
  "auth.forgot": { uz: "Parolni unutdingizmi?", ru: "Забыли пароль?", en: "Forgot password?" },

  // Dashboard
  "dashboard.title": { uz: "Boshqaruv Paneli", ru: "Панель управления", en: "Dashboard" },
  "dashboard.orders": { uz: "Buyurtmalar", ru: "Заказы", en: "Orders" },
  "dashboard.stats": { uz: "Statistika", ru: "Статистика", en: "Statistics" },
  "dashboard.profile": { uz: "Profil", ru: "Профиль", en: "Profile" },
  "dashboard.logout": { uz: "Chiqish", ru: "Выход", en: "Logout" },

  // AI Chat
  "chat.title": { uz: "Dori Yordamchisi", ru: "Помощник по лекарствам", en: "Medicine Assistant" },
  "chat.placeholder": { uz: "Savolingizni yozing...", ru: "Напишите ваш вопрос...", en: "Type your question..." },
  "chat.send": { uz: "Yuborish", ru: "Отправить", en: "Send" },

  // Common
  "common.loading": { uz: "Yuklanmoqda...", ru: "Загрузка...", en: "Loading..." },
  "common.error": { uz: "Xato", ru: "Ошибка", en: "Error" },
  "common.success": { uz: "Muvaffaqiyatli", ru: "Успешно", en: "Success" },
  "common.cancel": { uz: "Bekor qilish", ru: "Отмена", en: "Cancel" },
  "common.save": { uz: "Saqlash", ru: "Сохранить", en: "Save" },
  "common.delete": { uz: "O'chirish", ru: "Удалить", en: "Delete" },
}

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en")

  useEffect(() => {
    // Load saved language from localStorage on client mount
    const saved = localStorage.getItem("language") as Language | null
    if (saved && ["uz", "ru", "en"].includes(saved)) {
      setLanguageState(saved)
    }
  }, [])

  const setLanguage = (lang: Language) => {
    setLanguageState(lang)
    localStorage.setItem("language", lang)
  }

  const t = (key: string): string => {
    const current: any = translations[key]
    if (!current) {
      return key
    }
    return current[language] || current["en"] || key
  }

  return <LanguageContext.Provider value={{ language, setLanguage, t }}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider")
  }
  return context
}
