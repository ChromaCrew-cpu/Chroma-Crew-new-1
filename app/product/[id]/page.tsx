"use client"
import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Heart, ShoppingCart, Check, Minus, Plus, ChevronDown } from "lucide-react"
import { useStore } from "@/lib/store"
import { getProductById } from "@/lib/products"
import { formatLKR } from "@/lib/utils"
import { notFound } from "next/navigation"

const SIZE_GUIDE = [
  { size: "XS", chest: '32"–34"' },
  { size: "S",  chest: '34"–36"' },
  { size: "M",  chest: '38"–40"' },
  { size: "L",  chest: '40"–42"' },
  { size: "XL", chest: '42"–44"' },
  { size: "XXL",chest: '46"–48"' },
]

export default function ProductPage({ params }: { params: { id: string } }) {
  const product = getProductById(params.id)
  if (!product) notFound()

  const { addToCart, toggleWishlist, isWishlisted } = useStore()
  const [color, setColor] = useState(product.colors[0])
  const [size, setSize] = useState("")
  const [qty, setQty] = useState(1)
  const [view, setView] = useState<"front"|"back"|"detail">("front")
  const [added, setAdded] = useState(false)
  const [sizeError, setSizeError] = useState(false)
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false)
  const wished = isWishlisted(product.id)

  const handleAdd = () => {
    if (!size) { setSizeError(true); return }
    setSizeError(false)
    addToCart({ id: product.id, name: product.name, price: product.price, color, size, image: product.image })
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <div className="container section">
      <div className="mb-6">
        <Link href="/shop" className="text-[var(--text-muted)] hover:text-white text-sm transition-colors">
          ← Back to Shop
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
        {/* Images */}
        <div className="space-y-3">
          <div className="relative aspect-[4/5] rounded-lg overflow-hidden border border-[var(--border)] bg-[var(--card)]">
            <Image
              src={product.images[view]}
              alt={`${product.name} — ${view}`}
              fill
              className="object-cover"
              onError={(e) => { (e.target as HTMLImageElement).src = "/placeholder.png" }}
            />
            {product.isSale && (
              <span className="absolute top-3 left-3 tag" style={{borderColor:'rgba(234,179,8,0.3)',background:'rgba(234,179,8,0.08)',color:'#fbbf24'}}>Sale</span>
            )}
          </div>
          <div className="grid grid-cols-3 gap-3">
            {(["front","back","detail"] as const).map((v) => (
              <button key={v} onClick={() => setView(v)}
                className={`relative aspect-square rounded border overflow-hidden transition-all ${view === v ? "border-[var(--red)]" : "border-[var(--border)] opacity-60 hover:opacity-100"}`}>
                <Image src={product.images[v]} alt={v} fill className="object-cover"
                  onError={(e) => { (e.target as HTMLImageElement).src = "/placeholder.png" }} />
                <span className="absolute bottom-1 right-1 text-[9px] uppercase font-bold text-white/60 bg-black/50 px-1 rounded">{v}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Details */}
        <div className="space-y-6">
          <div>
            <h1 className="font-display font-black text-white text-4xl md:text-5xl">{product.name}</h1>
            <div className="flex items-center gap-3 mt-3">
              <span className="font-display font-black text-[var(--red)] text-3xl">{formatLKR(product.price)}</span>
              {product.originalPrice && (
                <span className="text-[var(--text-muted)] text-lg line-through">{formatLKR(product.originalPrice)}</span>
              )}
            </div>
            <div className="flex flex-wrap gap-2 mt-3">
              <span className="badge-cod">💵 Cash on Delivery</span>
              <span className="text-xs px-3 py-1 rounded-full border border-white/10 text-white/40">🎨 Made to order</span>
              <span className="text-xs px-3 py-1 rounded-full border border-white/10 text-white/40">📦 Ships in 3–5 days</span>
            </div>
          </div>

          <p className="text-[var(--text-muted)] leading-relaxed">{product.description}</p>

          {/* Color */}
          <div>
            <p className="font-display font-bold text-white text-sm mb-3">COLOUR — <span className="text-[var(--text-muted)] normal-case font-normal">{color}</span></p>
            <div className="flex flex-wrap gap-2">
              {product.colors.map((c) => (
                <button key={c} onClick={() => setColor(c)}
                  className={`px-4 py-2 rounded border text-sm font-medium transition-all ${color === c ? "border-[var(--red)] text-white bg-[var(--red-glow)]" : "border-[var(--border)] text-[var(--text-muted)] hover:border-white/30"}`}>
                  {c}
                </button>
              ))}
            </div>
          </div>

          {/* Size */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <p className={`font-display font-bold text-sm ${sizeError ? "text-[var(--red)]" : "text-white"}`}>
                SIZE {sizeError && "— Please select a size"}
              </p>
              <button onClick={() => setSizeGuideOpen(!sizeGuideOpen)}
                className="text-xs text-[var(--text-muted)] hover:text-white flex items-center gap-1 transition-colors">
                Size Guide <ChevronDown className={`w-3 h-3 transition-transform ${sizeGuideOpen ? "rotate-180" : ""}`} />
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((s) => (
                <button key={s} onClick={() => { setSize(s); setSizeError(false) }}
                  className={`w-14 h-12 rounded border font-display font-bold text-sm transition-all ${size === s ? "border-[var(--red)] text-white bg-[var(--red-glow)]" : "border-[var(--border)] text-[var(--text-muted)] hover:border-white/30 hover:text-white"}`}>
                  {s}
                </button>
              ))}
            </div>

            {/* Inline size guide */}
            {sizeGuideOpen && (
              <div className="mt-4 rounded-lg border border-[var(--border)] overflow-hidden">
                <table className="w-full text-xs">
                  <thead><tr className="bg-[var(--card)] border-b border-[var(--border)]">
                    <th className="px-3 py-2 text-left font-bold text-white">Size</th>
                    <th className="px-3 py-2 text-left font-bold text-white">Chest</th>
                  </tr></thead>
                  <tbody>{SIZE_GUIDE.map((r) => (
                    <tr key={r.size} className="border-b border-[var(--border)] last:border-0">
                      <td className="px-3 py-2 font-bold text-[var(--red)]">{r.size}</td>
                      <td className="px-3 py-2 text-[var(--text-muted)]">{r.chest}</td>
                    </tr>
                  ))}</tbody>
                </table>
                <Link href="/size-guide" className="block text-center py-2 text-xs text-[var(--red)] hover:underline border-t border-[var(--border)]">
                  Full size guide →
                </Link>
              </div>
            )}
          </div>

          {/* Quantity */}
          <div className="flex items-center gap-4">
            <p className="font-display font-bold text-white text-sm">QTY</p>
            <div className="flex items-center border border-[var(--border)] rounded overflow-hidden">
              <button onClick={() => setQty(Math.max(1, qty - 1))} className="w-10 h-10 flex items-center justify-center text-[var(--text-muted)] hover:text-white hover:bg-white/5 transition-colors">
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-12 text-center text-white font-semibold">{qty}</span>
              <button onClick={() => setQty(qty + 1)} className="w-10 h-10 flex items-center justify-center text-[var(--text-muted)] hover:text-white hover:bg-white/5 transition-colors">
                <Plus className="w-4 h-4" />
              </button>
            </div>
            <span className="text-[var(--text-muted)] text-sm">Total: <strong className="text-white">{formatLKR(product.price * qty)}</strong></span>
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <button
              onClick={() => toggleWishlist({ id: product.id, name: product.name, price: product.price, image: product.image })}
              className={`w-12 h-12 rounded border-2 flex items-center justify-center flex-shrink-0 transition-all ${wished ? "border-[var(--red)] bg-[var(--red)] text-white" : "border-[var(--border)] text-[var(--text-muted)] hover:border-[var(--red)] hover:text-[var(--red)]"}`}
              aria-label="Wishlist"
            >
              <Heart className={`w-5 h-5 ${wished ? "fill-current" : ""}`} />
            </button>
            <button onClick={handleAdd}
              className={`flex-1 h-12 rounded font-display font-bold text-base uppercase tracking-wider flex items-center justify-center gap-2 transition-all ${added ? "bg-green-600 text-white" : "bg-[var(--red)] hover:bg-[var(--red-dark)] text-white"}`}>
              {added ? <><Check className="w-5 h-5" /> Added to Cart!</> : <><ShoppingCart className="w-5 h-5" /> Add to Cart</>}
            </button>
          </div>

          <Link href="/cart" className="btn-outline w-full text-center">View Cart & Checkout</Link>

          {/* Details */}
          <div className="border-t border-[var(--border)] pt-6 space-y-2">
            <p className="font-display font-bold text-white text-xs tracking-widest mb-3">PRODUCT DETAILS</p>
            {product.details.map((d) => (
              <div key={d} className="flex items-start gap-2 text-sm text-[var(--text-muted)]">
                <span className="text-[var(--red)] mt-0.5 shrink-0">—</span> {d}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
