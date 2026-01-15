"use client"

import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts"
import { LogOut, Package, TrendingUp, Users, Settings, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Navbar } from "@/components/navbar"
import { useAuth } from "@/contexts/auth-context"
import { useLanguage } from "@/contexts/language-context"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

const chartData = [
  { month: "Jan", orders: 40, revenue: 24000 },
  { month: "Feb", orders: 52, revenue: 31200 },
  { month: "Mar", orders: 48, revenue: 28800 },
  { month: "Apr", orders: 61, revenue: 36600 },
  { month: "May", orders: 75, revenue: 45000 },
  { month: "Jun", orders: 88, revenue: 52800 },
]

const recentOrders = [
  {
    id: "ORD001",
    medicines: ["Aspirin Plus", "Vitamin D3"],
    amount: 40000,
    status: "Delivered",
    date: "2024-12-28",
  },
  {
    id: "ORD002",
    medicines: ["Heart Shield", "Sleep Aid Plus"],
    amount: 73000,
    status: "In Transit",
    date: "2024-12-25",
  },
  {
    id: "ORD003",
    medicines: ["Antibiotic Z"],
    amount: 35000,
    status: "Processing",
    date: "2024-12-20",
  },
  {
    id: "ORD004",
    medicines: ["Cough Syrup", "Allergy Relief"],
    amount: 30000,
    status: "Delivered",
    date: "2024-12-15",
  },
]

const tabs = ["Overview", "Orders", "Account", "Settings"]

export default function DashboardPage() {
  const router = useRouter()
  const { user, logout, isLoading } = useAuth()
  const { t } = useLanguage()
  const [mounted, setMounted] = useState(false)
  const [activeTab, setActiveTab] = useState("Overview")
  const [sidebarOpen, setSidebarOpen] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (mounted && !isLoading && !user) {
      router.push("/login")
    }
  }, [user, mounted, isLoading, router])

  if (!mounted || isLoading || !user) {
    return null
  }

  const handleLogout = () => {
    logout()
    router.push("/")
  }

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      <div className="flex h-[calc(100vh-4rem)]">
        {/* Sidebar */}
        <aside
          className={`fixed md:static inset-y-0 left-0 z-40 w-64 bg-sidebar border-r border-sidebar-border transform transition-transform duration-300 md:transform-none ${
            sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
          }`}
        >
          <div className="p-6 border-b border-sidebar-border">
            <h2 className="font-bold text-lg text-sidebar-foreground">{t("dashboard.title")}</h2>
          </div>

          <nav className="p-6 space-y-2">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => {
                  setActiveTab(tab)
                  setSidebarOpen(false)
                }}
                className={`w-full text-left px-4 py-3 rounded-lg transition-colors ${
                  activeTab === tab
                    ? "bg-sidebar-accent text-sidebar-accent-foreground font-semibold"
                    : "text-sidebar-foreground hover:bg-sidebar-accent/50"
                }`}
              >
                {tab}
              </button>
            ))}
          </nav>

          <div className="absolute bottom-6 left-6 right-6 space-y-2">
            <Button
              onClick={handleLogout}
              variant="outline"
              className="w-full bg-sidebar border-sidebar-border text-sidebar-foreground hover:bg-sidebar-accent/50"
            >
              <LogOut className="w-4 h-4 mr-2" /> {t("dashboard.logout")}
            </Button>
          </div>
        </aside>

        {/* Mobile Sidebar Toggle */}
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="md:hidden fixed bottom-6 right-6 z-50 p-3 bg-primary text-primary-foreground rounded-full shadow-lg hover:bg-primary/90"
        >
          {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>

        {/* Main Content */}
        <div className="flex-1 overflow-auto">
          <div className="p-6 md:p-10 space-y-8 animate-fade-in">
            {/* Welcome */}
            <div className="space-y-2">
              <h1 className="text-3xl md:text-4xl font-bold">Welcome back, {user.name}!</h1>
              <p className="text-muted-foreground">
                You are logged in as <span className="font-semibold">{user.role}</span>
              </p>
            </div>

            {activeTab === "Overview" && (
              <div className="space-y-8">
                {/* Stats Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {[
                    { label: "Total Orders", value: "24", icon: Package, trend: "+12%" },
                    { label: "Revenue", value: "$52,800", icon: TrendingUp, trend: "+8%" },
                    { label: "Active Orders", value: "3", icon: Package, trend: "+2" },
                    { label: "Customers", value: "1,250+", icon: Users, trend: "+5%" },
                  ].map((stat, idx) => (
                    <Card key={idx} className="p-6 space-y-4 hover:shadow-lg transition-shadow animate-slide-up">
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="text-sm text-muted-foreground">{stat.label}</p>
                          <p className="text-3xl font-bold mt-1">{stat.value}</p>
                        </div>
                        <stat.icon className="w-8 h-8 text-primary opacity-20" />
                      </div>
                      <p className="text-sm text-green-600 font-semibold">{stat.trend} from last month</p>
                    </Card>
                  ))}
                </div>

                {/* Charts */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Sales Trend */}
                  <Card className="p-6 animate-slide-up">
                    <h3 className="font-bold mb-4">Revenue Trend</h3>
                    <ChartContainer
                      config={{
                        revenue: {
                          label: "Revenue",
                          color: "hsl(var(--color-chart-1))",
                        },
                      }}
                      className="h-[300px]"
                    >
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={chartData}>
                          <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                          <XAxis dataKey="month" stroke="var(--color-muted-foreground)" style={{ fontSize: "12px" }} />
                          <YAxis stroke="var(--color-muted-foreground)" style={{ fontSize: "12px" }} />
                          <ChartTooltip content={<ChartTooltipContent />} />
                          <Line
                            type="monotone"
                            dataKey="revenue"
                            stroke="hsl(var(--color-chart-1))"
                            strokeWidth={2}
                            dot={{ fill: "hsl(var(--color-chart-1))" }}
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    </ChartContainer>
                  </Card>

                  {/* Orders by Month */}
                  <Card className="p-6 animate-slide-up">
                    <h3 className="font-bold mb-4">Orders by Month</h3>
                    <ChartContainer
                      config={{
                        orders: {
                          label: "Orders",
                          color: "hsl(var(--color-chart-2))",
                        },
                      }}
                      className="h-[300px]"
                    >
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={chartData}>
                          <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                          <XAxis dataKey="month" stroke="var(--color-muted-foreground)" style={{ fontSize: "12px" }} />
                          <YAxis stroke="var(--color-muted-foreground)" style={{ fontSize: "12px" }} />
                          <ChartTooltip content={<ChartTooltipContent />} />
                          <Bar dataKey="orders" fill="hsl(var(--color-chart-2))" radius={[8, 8, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </ChartContainer>
                  </Card>
                </div>

                {/* Recent Orders */}
                <Card className="p-6 animate-slide-up">
                  <h3 className="font-bold mb-4">Recent Orders</h3>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead className="border-b border-border">
                        <tr>
                          <th className="text-left p-3 font-semibold">Order ID</th>
                          <th className="text-left p-3 font-semibold">Items</th>
                          <th className="text-left p-3 font-semibold">Amount</th>
                          <th className="text-left p-3 font-semibold">Status</th>
                          <th className="text-left p-3 font-semibold">Date</th>
                        </tr>
                      </thead>
                      <tbody>
                        {recentOrders.map((order) => (
                          <tr key={order.id} className="border-b border-border hover:bg-muted/50 transition-colors">
                            <td className="p-3 font-mono text-primary">{order.id}</td>
                            <td className="p-3 text-muted-foreground">{order.medicines.join(", ")}</td>
                            <td className="p-3 font-semibold">${order.amount.toLocaleString()}</td>
                            <td className="p-3">
                              <span
                                className={`px-3 py-1 rounded-full text-xs font-semibold ${
                                  order.status === "Delivered"
                                    ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400"
                                    : order.status === "In Transit"
                                      ? "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400"
                                      : "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400"
                                }`}
                              >
                                {order.status}
                              </span>
                            </td>
                            <td className="p-3 text-muted-foreground">{order.date}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </Card>
              </div>
            )}

            {activeTab === "Orders" && (
              <Card className="p-6 animate-fade-in">
                <h3 className="text-2xl font-bold mb-6">{t("dashboard.orders")}</h3>
                <div className="space-y-4">
                  {recentOrders.map((order) => (
                    <Card key={order.id} className="p-4 border hover:shadow-lg transition-shadow">
                      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                        <div>
                          <p className="font-semibold">{order.id}</p>
                          <p className="text-sm text-muted-foreground">{order.medicines.join(", ")}</p>
                          <p className="text-xs text-muted-foreground mt-1">{order.date}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-lg font-bold">${order.amount.toLocaleString()}</p>
                          <span className="text-xs px-2 py-1 bg-green-100 text-green-800 rounded-full font-semibold">
                            {order.status}
                          </span>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </Card>
            )}

            {activeTab === "Account" && (
              <Card className="p-6 animate-fade-in max-w-2xl">
                <h3 className="text-2xl font-bold mb-6">Account Information</h3>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Name</p>
                      <p className="font-semibold">{user.name}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Email</p>
                      <p className="font-semibold">{user.email}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Role</p>
                      <p className="font-semibold capitalize">{user.role}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">User ID</p>
                      <p className="font-mono text-sm">{user.id}</p>
                    </div>
                  </div>
                  <Button className="w-full mt-6 bg-primary hover:bg-primary/90">Update Profile</Button>
                </div>
              </Card>
            )}

            {activeTab === "Settings" && (
              <div className="space-y-6 max-w-2xl">
                <Card className="p-6 animate-fade-in">
                  <h3 className="font-bold mb-4 flex items-center gap-2">
                    <Settings className="w-5 h-5" /> Preferences
                  </h3>
                  <div className="space-y-4">
                    <label className="flex items-center gap-3">
                      <input type="checkbox" defaultChecked className="rounded" />
                      <span>Email notifications for orders</span>
                    </label>
                    <label className="flex items-center gap-3">
                      <input type="checkbox" defaultChecked className="rounded" />
                      <span>Receive promotional offers</span>
                    </label>
                    <label className="flex items-center gap-3">
                      <input type="checkbox" className="rounded" />
                      <span>Two-factor authentication</span>
                    </label>
                  </div>
                </Card>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  )
}
