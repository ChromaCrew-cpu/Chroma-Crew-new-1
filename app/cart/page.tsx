"use client"
import Link from "next/link"
import Image from "next/image"
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from "lucide-react"
import { useStore, cartKey } from "@/lib/store"
import { formatLKR } from "@/lib/utils"

const DISCOUNT = (qty: number) =>
  qty >= 50 ? 20 : qty >= 25 ? 15 : qty >= 10 ? 10 : qty >= 5 ? 5 : 0

export default function CartPage() {
  const { cart, updateQty, removeFromCart, cartTotal, cartCount } = useStore()
  const discountPct = DISCOUNT(cartCount)
  const discountAmt = cartTotal * (discountPct / 100)
  const finalTotal = cartTotal - discountAmt

  if (cart.length === 0) {
    return (
      <div className="container section text-center space-y-6">
        <ShoppingBag className="w-16 h-16 text-[var(--text-dim)] mx-auto" />
        <h1 className="font-display font-black text-white text-4xl">YOUR CART IS EMPTY</h1>
        <p className="text-[var(--text-muted)]">Looks like you haven't added anything yet.</p>
        <Link href="/shop" className="btn-primary inline-flex">Browse Shop</Link>
      </div>
    )
  }

  return (
    <div className="container section">
      <div className="mb-8">
        <h1 className="font-display font-black text-white text-5xl">YOUR CART</h1>
        <p className="text-[var(--text-muted)] mt-1">{cartCount} item{cartCount !== 1 ? "s" : ""}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-8">
        {/* Items */}
        <div className="space-y-4">
          {cart.map((item) => {
            const key = cartKey(item)
            return (
              <div key={key} className="card p-4 flex gap-4">
                <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded border border-[var(--border)] overflow-hidden shrink-0 bg-[var(--card)]">
                  <Image src={item.image} alt={item.name} fill className="object-cover"
                    onError={(e) => { (e.target as HTMLImageElement).src = "/placeholder.png" }} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-display font-bold text-white">{item.name}</h3>
                      <p className="text-[var(--text-muted)] text-xs mt-0.5">{item.color} · {item.size}</p>
                    </div>
                    <button onClick={() => removeFromCart(key)} className="text-[var(--text-dim)] hover:text-red-500 transition-colors p-1 shrink-0">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="flex items-center justify-between mt-3 gap-4">
                    <div className="flex items-center border border-[var(--border)] rounded overflow-hidden">
                      <button onClick={() => updateQty(key, item.quantity - 1)} className="w-8 h-8 flex items-center justify-center text-[var(--text-muted)] hover:text-white hover:bg-white/5 transition-colors">
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-8 text-center text-white text-sm font-semibold">{item.quantity}</span>
                      <button onClick={() => updateQty(key, item.quantity + 1)} className="w-8 h-8 flex items-center justify-center text-[var(--text-muted)] hover:text-white hover:bg-white/5 transition-colors">
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                    <span className="font-display font-bold text-white">{formatLKR(item.price * item.quantity)}</span>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Summary */}
        <div className="space-y-4">
          <div className="card p-6 space-y-4">
            <h2 className="font-display font-bold text-white text-xl">ORDER SUMMARY</h2>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-[var(--text-muted)]">
                <span>Subtotal</span>
                <span className="text-white">{formatLKR(cartTotal)}</span>
              </div>
              {discountPct > 0 && (
                <div className="flex justify-between text-green-400">
                  <span>Volume discount ({discountPct}%)</span>
                  <span>− {formatLKR(discountAmt)}</span>
                </div>
              )}
              <div className="flex justify-between text-[var(--text-muted)]">
                <span>Shipping</span>
                <span className="text-white">Calculated at checkout</span>
              </div>
            </div>
            <div className="border-t border-[var(--border)] pt-4 flex justify-between items-center">
              <span className="font-display font-bold text-white text-lg">TOTAL</span>
              <span className="font-display font-black text-[var(--red)] text-2xl">{formatLKR(finalTotal)}</span>
            </div>
            {discountPct > 0 && (
              <p className="text-green-400 text-xs text-center">🎉 You're saving {formatLKR(discountAmt)} with a volume discount!</p>
            )}
            <Link href="/checkout" className="btn-primary w-full flex items-center justify-center gap-2">
              Proceed to Checkout <ArrowRight className="w-4 h-4" />
            </Link>
            <div className="badge-cod w-full justify-center">💵 Cash on Delivery Available</div>
          </div>

          {/* Volume discounts */}
          <div className="card p-4 space-y-3">
            <p className="font-display font-bold text-white text-xs tracking-widest">VOLUME DISCOUNTS</p>
            {[
              { qty: "5–9 items", pct: "5% off" },
              { qty: "10–24 items", pct: "10% off" },
              { qty: "25–49 items", pct: "15% off" },
              { qty: "50+ items", pct: "20% off" },
            ].map((t) => (
              <div key={t.qty} className="flex justify-between text-xs">
                <span className="text-[var(--text-muted)]">{t.qty}</span>
                <span className="text-green-400 font-semibold">{t.pct}</span>
              </div>
            ))}
          </div>

          <Link href="/shop" className="block text-center text-sm text-[var(--text-muted)] hover:text-white transition-colors">
            ← Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  )
}
