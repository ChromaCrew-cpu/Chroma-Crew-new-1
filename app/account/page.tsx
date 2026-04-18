"use client"
import { useState } from "react"
import Link from "next/link"
import { useStore, ORDER_STEPS, type OrderStatus } from "@/lib/store"
import { formatLKR } from "@/lib/utils"

const STATUS_LABELS: Record<OrderStatus, string> = {
  received: "Received", processing: "Processing", printed: "Printed", shipped: "Shipped", delivered: "Delivered",
}
const STATUS_ICONS: Record<OrderStatus, string> = {
  received: "📥", processing: "⚙️", printed: "🖨️", shipped: "🚚", delivered: "✅",
}

export default function AccountPage() {
  const { orders, isLoggedIn, userName, login, logout } = useStore()
  const [loginName, setLoginName] = useState("")
  const [tab, setTab] = useState<"orders"|"login">("orders")

  return (
    <div className="container section max-w-3xl mx-auto">
      <div className="mb-8">
        <h1 className="font-display font-black text-white text-5xl">MY ACCOUNT</h1>
        {isLoggedIn
          ? <p className="text-[var(--text-muted)] mt-2">Welcome back, <span className="text-white">{userName}</span>.</p>
          : <p className="text-[var(--text-muted)] mt-2">Your orders are saved in this browser.</p>
        }
      </div>

      {/* Tabs */}
      <div className="flex gap-1 border-b border-[var(--border)] mb-8">
        {(["orders","login"] as const).map((t) => (
          <button key={t} onClick={() => setTab(t)}
            className={`px-5 py-3 font-display font-bold text-sm uppercase tracking-wider border-b-2 -mb-px transition-colors ${tab === t ? "border-[var(--red)] text-white" : "border-transparent text-[var(--text-muted)] hover:text-white"}`}>
            {t === "orders" ? "Order Tracking" : isLoggedIn ? "Account" : "Login"}
          </button>
        ))}
      </div>

      {tab === "orders" && (
        <div className="space-y-5">
          {orders.length === 0 ? (
            <div className="text-center py-12 space-y-4">
              <p className="text-[var(--text-muted)] text-lg">No orders yet.</p>
              <Link href="/shop" className="btn-primary inline-flex">Start Shopping</Link>
            </div>
          ) : (
            orders.map((order) => {
              const activeIdx = ORDER_STEPS.indexOf(order.status)
              return (
                <div key={order.id} className="card p-5 space-y-5">
                  <div className="flex flex-wrap justify-between gap-3">
                    <div>
                      <p className="font-mono font-bold text-white text-lg">{order.id}</p>
                      <p className="text-[var(--text-muted)] text-xs mt-0.5">
                        {new Date(order.createdAt).toLocaleDateString("en-LK", { day: "numeric", month: "long", year: "numeric" })}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-display font-black text-[var(--red)] text-xl">{formatLKR(order.total)}</p>
                      <p className="text-[var(--text-dim)] text-xs capitalize">{order.paymentMethod === "cod" ? "Cash on Delivery" : "Bank Transfer"}</p>
                    </div>
                  </div>

                  {/* Status timeline */}
                  <div className="relative">
                    <div className="absolute top-4 left-4 right-4 h-px bg-[var(--border)]" />
                    <div className="flex justify-between relative z-10">
                      {ORDER_STEPS.map((step, i) => {
                        const done = i <= activeIdx
                        const active = i === activeIdx
                        return (
                          <div key={step} className="flex flex-col items-center gap-2 text-center">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm border-2 transition-all ${
                              active ? "border-[var(--red)] bg-[var(--red)] text-white shadow-lg shadow-red-600/30" :
                              done ? "border-green-600 bg-green-600/20 text-green-400" :
                              "border-[var(--border)] bg-[var(--card)] text-[var(--text-dim)]"
                            }`}>
                              {STATUS_ICONS[step]}
                            </div>
                            <span className={`text-[9px] font-bold uppercase tracking-wider hidden sm:block ${done ? "text-white" : "text-[var(--text-dim)]"}`}>
                              {STATUS_LABELS[step]}
                            </span>
                          </div>
                        )
                      })}
                    </div>
                    <p className="sm:hidden text-center mt-3 text-[var(--red)] font-display font-bold text-sm">
                      {STATUS_ICONS[order.status]} {STATUS_LABELS[order.status]}
                    </p>
                  </div>

                  {/* Items */}
                  <div className="border-t border-[var(--border)] pt-4 space-y-1">
                    {order.items.map((item, i) => (
                      <div key={i} className="flex justify-between text-sm">
                        <span className="text-[var(--text-muted)]">{item.name} × {item.quantity} <span className="text-[var(--text-dim)]">({item.color}, {item.size})</span></span>
                        <span className="text-white">{formatLKR(item.price * item.quantity)}</span>
                      </div>
                    ))}
                  </div>

                  <a
                    href={`https://wa.me/94763425409?text=Hi%2C+I+want+to+check+the+status+of+my+order+${order.id}`}
                    target="_blank" rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full py-2.5 rounded border border-green-600/30 bg-green-600/8 text-green-400 text-sm font-semibold hover:bg-green-600/15 transition-colors"
                  >
                    💬 Check order status on WhatsApp
                  </a>
                </div>
              )
            })
          )}
        </div>
      )}

      {tab === "login" && (
        <div className="max-w-sm">
          {isLoggedIn ? (
            <div className="space-y-4">
              <p className="text-white">Logged in as <strong>{userName}</strong></p>
              <button onClick={logout} className="btn-outline">Logout</button>
            </div>
          ) : (
            <div className="space-y-4">
              <p className="text-[var(--text-muted)] text-sm">Enter your name to personalise your experience. Your orders are always saved in this browser.</p>
              <input
                value={loginName}
                onChange={(e) => setLoginName(e.target.value)}
                placeholder="Your name"
                className="input-field"
              />
              <button onClick={() => { if (loginName.trim()) login(loginName.trim()) }} className="btn-primary w-full">
                Save Name
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
