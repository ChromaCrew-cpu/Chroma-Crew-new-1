"use client"
import { useState } from "react"
import Link from "next/link"
import { useStore, cartKey } from "@/lib/store"
import { formatLKR } from "@/lib/utils"

const DISTRICTS = [
  "Colombo","Gampaha","Kalutara","Kandy","Matale","Nuwara Eliya","Galle","Matara","Hambantota",
  "Jaffna","Kilinochchi","Mannar","Vavuniya","Mullaitivu","Batticaloa","Ampara","Trincomalee",
  "Kurunegala","Puttalam","Anuradhapura","Polonnaruwa","Badulla","Monaragala","Ratnapura","Kegalle",
]

const DISCOUNT = (qty: number) =>
  qty >= 50 ? 20 : qty >= 25 ? 15 : qty >= 10 ? 10 : qty >= 5 ? 5 : 0

export default function CheckoutPage() {
  const { cart, cartTotal, cartCount, clearCart, addOrder } = useStore()
  const [payment, setPayment] = useState<"cod"|"bank">("cod")
  const [note, setNote] = useState("")
  const [submitted, setSubmitted] = useState(false)
  const [orderId, setOrderId] = useState("")
  const [form, setForm] = useState({
    fullName: "", email: "", phone: "", address: "", city: "", district: "", postalCode: "",
  })

  const discountPct = DISCOUNT(cartCount)
  const discountAmt = cartTotal * (discountPct / 100)
  const finalTotal = cartTotal - discountAmt

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement|HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }))

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (cart.length === 0) return
    const id = addOrder({
      items: cart,
      subtotal: cartTotal,
      discount: discountAmt,
      total: finalTotal,
      paymentMethod: payment,
      shipping: form,
      status: "received",
      note,
    })
    clearCart()
    setOrderId(id)
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="container section max-w-2xl mx-auto text-center space-y-6">
        <div className="text-6xl">✅</div>
        <h1 className="font-display font-black text-white text-5xl">ORDER PLACED!</h1>
        <p className="text-[var(--text-muted)]">
          Thanks for your order. Your reference: <strong className="text-white font-mono">{orderId}</strong>
        </p>
        <div className="p-5 rounded-lg border border-green-600/30 bg-green-600/8 text-left space-y-2">
          <p className="font-display font-bold text-white">📲 Next step: Confirm on WhatsApp</p>
          <p className="text-green-400/80 text-sm">We'll reach out to confirm your order and arrange delivery. You can also message us directly now.</p>
        </div>
        {payment === "bank" && (
          <div className="p-5 rounded-lg border border-yellow-600/30 bg-yellow-600/8 text-left space-y-2">
            <p className="font-display font-bold text-white">🏦 Bank Transfer Details</p>
            <p className="text-yellow-400/80 text-sm">We will send you our bank account details via WhatsApp to complete your payment.</p>
          </div>
        )}
        <div className="flex flex-wrap justify-center gap-3">
          <a
            href={`https://wa.me/94763425409?text=Hi%2C+I+just+placed+order+${orderId}+on+ChromaCrew+and+want+to+confirm+it!`}
            target="_blank" rel="noopener noreferrer"
            className="btn-primary bg-green-600 hover:bg-green-700"
          >
            💬 Confirm on WhatsApp
          </a>
          <Link href="/account" className="btn-outline">Track My Order</Link>
          <Link href="/shop" className="btn-outline">Continue Shopping</Link>
        </div>
      </div>
    )
  }

  if (cart.length === 0) {
    return (
      <div className="container section text-center space-y-4">
        <h1 className="font-display font-black text-white text-4xl">YOUR CART IS EMPTY</h1>
        <Link href="/shop" className="btn-primary inline-flex">Shop Now</Link>
      </div>
    )
  }

  return (
    <div className="container section">
      <div className="mb-8">
        <h1 className="font-display font-black text-white text-5xl">CHECKOUT</h1>
        <p className="text-[var(--text-muted)] mt-1">Fill in your details and we'll deliver to you.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-8">
        <form onSubmit={handleSubmit} className="space-y-6">

          {/* Shipping */}
          <div className="card p-6 space-y-4">
            <h2 className="font-display font-bold text-white text-lg">SHIPPING DETAILS</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-[var(--text-muted)] text-xs mb-1.5">Full Name *</label>
                <input required value={form.fullName} onChange={set("fullName")} placeholder="Your full name" className="input-field" />
              </div>
              <div>
                <label className="block text-[var(--text-muted)] text-xs mb-1.5">Email</label>
                <input type="email" value={form.email} onChange={set("email")} placeholder="email@example.com" className="input-field" />
              </div>
              <div>
                <label className="block text-[var(--text-muted)] text-xs mb-1.5">Phone Number *</label>
                <input required value={form.phone} onChange={set("phone")} placeholder="07X XXX XXXX" className="input-field" />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-[var(--text-muted)] text-xs mb-1.5">Delivery Address *</label>
                <input required value={form.address} onChange={set("address")} placeholder="House no, street, area" className="input-field" />
              </div>
              <div>
                <label className="block text-[var(--text-muted)] text-xs mb-1.5">City *</label>
                <input required value={form.city} onChange={set("city")} placeholder="Colombo" className="input-field" />
              </div>
              <div>
                <label className="block text-[var(--text-muted)] text-xs mb-1.5">District *</label>
                <select required value={form.district} onChange={set("district")} className="input-field">
                  <option value="">Select district</option>
                  {DISTRICTS.map((d) => <option key={d} value={d}>{d}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-[var(--text-muted)] text-xs mb-1.5">Postal Code</label>
                <input value={form.postalCode} onChange={set("postalCode")} placeholder="00100" className="input-field" />
              </div>
            </div>
          </div>

          {/* Payment */}
          <div className="card p-6 space-y-4">
            <h2 className="font-display font-bold text-white text-lg">PAYMENT METHOD</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className={`flex items-start gap-3 p-4 rounded border cursor-pointer transition-all ${payment === "cod" ? "border-[var(--red)] bg-[var(--red-glow)]" : "border-[var(--border)] hover:border-white/20"}`}>
                <input type="radio" name="payment" checked={payment === "cod"} onChange={() => setPayment("cod")} className="mt-1 accent-red-600" />
                <div>
                  <p className="font-display font-bold text-white">Cash on Delivery</p>
                  <p className="text-[var(--text-muted)] text-xs mt-1">Pay when your order arrives at your door. No card needed.</p>
                </div>
              </label>
              <label className={`flex items-start gap-3 p-4 rounded border cursor-pointer transition-all ${payment === "bank" ? "border-[var(--red)] bg-[var(--red-glow)]" : "border-[var(--border)] hover:border-white/20"}`}>
                <input type="radio" name="payment" checked={payment === "bank"} onChange={() => setPayment("bank")} className="mt-1 accent-red-600" />
                <div>
                  <p className="font-display font-bold text-white">Bank Transfer</p>
                  <p className="text-[var(--text-muted)] text-xs mt-1">We'll send bank details via WhatsApp after you order.</p>
                </div>
              </label>
            </div>
          </div>

          {/* Note */}
          <div className="card p-6 space-y-3">
            <h2 className="font-display font-bold text-white text-lg">ORDER NOTES <span className="text-[var(--text-muted)] font-normal text-sm normal-case">(optional)</span></h2>
            <textarea value={note} onChange={(e) => setNote(e.target.value)}
              placeholder="Any special instructions? e.g. Leave at gate, call before delivery..."
              rows={3} className="input-field resize-none" />
          </div>

          <button type="submit" className="btn-primary w-full text-lg py-4">
            Place Order — {formatLKR(finalTotal)}
          </button>
          <p className="text-center text-[var(--text-dim)] text-xs">
            By placing your order you agree to our <Link href="/terms" className="underline hover:text-white">Terms of Service</Link>.
          </p>
        </form>

        {/* Summary */}
        <div className="space-y-4 lg:sticky lg:top-24 h-fit">
          <div className="card p-5 space-y-4">
            <h2 className="font-display font-bold text-white">ORDER SUMMARY</h2>
            <div className="space-y-3 max-h-60 overflow-y-auto">
              {cart.map((item) => (
                <div key={cartKey(item)} className="flex justify-between text-sm gap-3">
                  <span className="text-[var(--text-muted)] truncate">{item.name} × {item.quantity} <span className="text-[var(--text-dim)]">({item.color}, {item.size})</span></span>
                  <span className="text-white shrink-0">{formatLKR(item.price * item.quantity)}</span>
                </div>
              ))}
            </div>
            <div className="border-t border-[var(--border)] pt-3 space-y-2 text-sm">
              <div className="flex justify-between text-[var(--text-muted)]">
                <span>Subtotal</span><span className="text-white">{formatLKR(cartTotal)}</span>
              </div>
              {discountPct > 0 && (
                <div className="flex justify-between text-green-400">
                  <span>Volume {discountPct}% off</span><span>− {formatLKR(discountAmt)}</span>
                </div>
              )}
              <div className="flex justify-between font-bold border-t border-[var(--border)] pt-2 mt-2">
                <span className="font-display text-white">TOTAL</span>
                <span className="font-display text-[var(--red)] text-xl">{formatLKR(finalTotal)}</span>
              </div>
            </div>
            <div className="badge-cod w-full justify-center">💵 Cash on Delivery Available</div>
          </div>
          <div className="card p-4 space-y-2 text-xs text-[var(--text-muted)]">
            <p className="font-bold text-white">🔒 Safe & Secure</p>
            <p>Your personal info is stored only in your browser and used solely for delivery.</p>
            <p>We will confirm your order via WhatsApp before processing.</p>
          </div>
        </div>
      </div>
    </div>
  )
}
