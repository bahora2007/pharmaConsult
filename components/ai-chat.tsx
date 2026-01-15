"use client"

import { useState, useRef, useEffect } from "react"
import { Send, X, MessageCircle, Minimize2, Maximize2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { useLanguage } from "@/contexts/language-context"

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: Date
}

const medicineKnowledge: Record<string, string> = {
  aspirin: "Aspirin is a pain reliever and anti-inflammatory medication commonly used for headaches and fever.",
  "vitamin d3": "Vitamin D3 supports bone health and immune function. Recommended daily intake is 400-800 IU.",
  antibiotic:
    "Antibiotics are medications that treat bacterial infections. Always follow the prescribed dosage and complete the full course.",
  paracetamol:
    "Paracetamol (acetaminophen) is used for pain relief and fever reduction. Safe dosage is 325-650mg every 4-6 hours.",
  allergy: "Allergy medications help relieve symptoms like sneezing, itching, and runny nose caused by allergies.",
  "heart disease":
    "Heart medications should only be taken as prescribed by a doctor. Regular monitoring is important for heart health.",
  sleep: "Sleep aids can help improve sleep quality. Good sleep hygiene practices are also important for better rest.",
  cough: "Cough syrups can help suppress coughs and clear congestion. Choose the right type for dry or wet coughs.",
}

function generateAIResponse(userMessage: string): string {
  const lowerMessage = userMessage.toLowerCase()

  // Check for greeting
  if (["hello", "hi", "hey", "greetings", "привет", "салам"].some((g) => lowerMessage.includes(g))) {
    return "Hello! I'm the MediImport Medicine Assistant. How can I help you today? I can assist with medicine recommendations, information about specific medications, or general health questions."
  }

  // Check for medication info
  for (const [key, answer] of Object.entries(medicineKnowledge)) {
    if (lowerMessage.includes(key)) {
      return answer
    }
  }

  // Check for recommendations
  if (lowerMessage.includes("recommend") || lowerMessage.includes("suggest")) {
    return "I'd be happy to help! Could you tell me more about your symptoms or health concern? This will help me recommend the most suitable medicines from our catalog."
  }

  // Check for dosage questions
  if (lowerMessage.includes("dose") || lowerMessage.includes("dosage") || lowerMessage.includes("how much")) {
    return "For specific dosage information, please consult with a healthcare professional or read the medication's label. Different medicines have different recommended dosages based on age and health conditions."
  }

  // Check for side effects
  if (lowerMessage.includes("side effect") || lowerMessage.includes("adverse")) {
    return "Most medications can have side effects. Common ones are usually mild and temporary. For detailed information about specific medicines, please consult the product information or talk to a healthcare provider."
  }

  // Check for ordering
  if (lowerMessage.includes("order") || lowerMessage.includes("buy") || lowerMessage.includes("purchase")) {
    return "You can browse and order medicines from our catalog. Visit the Medicine Catalog section to find what you need, add items to your cart, and proceed to checkout. We offer fast delivery within 24 hours!"
  }

  // Check for delivery
  if (lowerMessage.includes("delivery") || lowerMessage.includes("shipping")) {
    return "We offer fast delivery! Standard delivery is within 2-3 business days. You can track your order in your dashboard after purchase."
  }

  // Default response
  return "Thank you for your question! I have information about various medicines in our catalog. Could you be more specific about what you're looking for? You can ask about specific medicines, symptoms, or our services."
}

export function AIChat() {
  const { t } = useLanguage()
  const [isOpen, setIsOpen] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content:
        "Hello! I'm the MediImport Medicine Assistant. How can I help you today? Feel free to ask about medicines, dosages, side effects, or place an order.",
      timestamp: new Date(),
    },
  ])
  const [inputValue, setInputValue] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: inputValue,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInputValue("")
    setIsLoading(true)

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 800))

    const aiResponse = generateAIResponse(inputValue)

    const assistantMessage: Message = {
      id: (Date.now() + 1).toString(),
      role: "assistant",
      content: aiResponse,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, assistantMessage])
    setIsLoading(false)
  }

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-40 w-14 h-14 bg-gradient-to-r from-primary to-accent rounded-full shadow-lg hover:shadow-xl transition-shadow flex items-center justify-center text-primary-foreground hover:scale-110 transform duration-200 animate-pulse-soft"
      >
        <MessageCircle className="w-6 h-6" />
      </button>
    )
  }

  return (
    <Card
      className={`fixed bottom-6 right-6 z-40 shadow-2xl border border-border transform transition-all duration-300 ${
        isMinimized ? "w-80 h-16" : "w-96 h-[600px]"
      } flex flex-col animate-slide-up`}
    >
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-accent text-primary-foreground p-4 flex items-center justify-between rounded-t-lg">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-green-300 rounded-full animate-pulse"></div>
          <h3 className="font-semibold">{t("chat.title")}</h3>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsMinimized(!isMinimized)}
            className="p-1 hover:bg-primary-foreground/20 rounded transition-colors"
          >
            {isMinimized ? <Maximize2 className="w-4 h-4" /> : <Minimize2 className="w-4 h-4" />}
          </button>
          <button
            onClick={() => setIsOpen(false)}
            className="p-1 hover:bg-primary-foreground/20 rounded transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {!isMinimized && (
        <>
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-background">
            {messages.map((message) => (
              <div key={message.id} className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-xs lg:max-w-sm px-4 py-3 rounded-lg ${
                    message.role === "user"
                      ? "bg-primary text-primary-foreground rounded-br-none"
                      : "bg-muted text-foreground rounded-bl-none"
                  } animate-fade-in`}
                >
                  <p className="text-sm">{message.content}</p>
                  <span
                    className={`text-xs ${message.role === "user" ? "text-primary-foreground/70" : "text-muted-foreground"} mt-1 block`}
                  >
                    {message.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                  </span>
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-muted text-foreground px-4 py-3 rounded-lg rounded-bl-none">
                  <div className="flex gap-2">
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce"></div>
                    <div
                      className="w-2 h-2 bg-primary rounded-full animate-bounce"
                      style={{ animationDelay: "0.1s" }}
                    ></div>
                    <div
                      className="w-2 h-2 bg-primary rounded-full animate-bounce"
                      style={{ animationDelay: "0.2s" }}
                    ></div>
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="border-t border-border p-4 bg-background rounded-b-lg">
            <div className="flex gap-2">
              <Input
                placeholder={t("chat.placeholder")}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                disabled={isLoading}
                className="bg-input text-foreground placeholder-muted-foreground"
              />
              <Button
                onClick={handleSendMessage}
                disabled={isLoading || !inputValue.trim()}
                size="icon"
                className="bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </>
      )}
    </Card>
  )
}
