"use client"
import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Heart, ShoppingCart } from "lucide-react"
import { useStore } from "@/lib/store"
import { type Product } from "@/lib/products"
import { formatLKR } from "@/lib/utils"

export function ProductCard({ product }: { product: Product }) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore()
  const [added, setAdded] = useState(false)
  const wished = isWishlisted(product.id)

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault()
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      color: product.colors[0],
      size: "M",
      image: product.image,
    })
    setAdded(true)
    setTimeout(() => setAdded(false), 1500)
  }

  return (
    <Link href={`/product/${product.id}`} className="group relative block">
      <div className="relative aspect-[3/4] bg-[var(--card)] rounded-lg overflow-hidden border border-[var(--border)] group-hover:border-[var(--border-red)] transition-all duration-300">

        {/* Badges */}
        <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5">
          {product.isNew && <span className="tag">New</span>}
          {product.isSale && <span className="tag" style={{borderColor:'rgba(234,179,8,0.3)',background:'rgba(234,179,8,0.08)',color:'#fbbf24'}}>Sale</span>}
        </div>

        {/* Wishlist */}
        <button
          onClick={(e) => { e.preventDefault(); toggleWishlist({ id: product.id, name: product.name, price: product.price, image: product.image }) }}
          className={`absolute top-3 right-3 z-10 w-8 h-8 rounded-full border flex items-center justify-center transition-all ${
            wished ? "bg-[var(--red)] border-[var(--red)] text-white" : "bg-black/50 border-white/20 text-white/60 hover:border-[var(--red)] hover:text-[var(--red)]"
          }`}
          aria-label="Toggle wishlist"
        >
          <Heart className={`w-3.5 h-3.5 ${wished ? "fill-current" : ""}`} />
        </button>

        {/* Image */}
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          onError={(e) => { (e.target as HTMLImageElement).src = "/placeholder.png" }}
        />

        {/* Quick add overlay */}
        <div className="absolute inset-x-0 bottom-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <button
            onClick={handleQuickAdd}
            className={`w-full py-2.5 rounded font-display font-bold text-sm uppercase tracking-wider flex items-center justify-center gap-2 transition-all ${
              added ? "bg-green-600 text-white" : "bg-white text-black hover:bg-gray-100"
            }`}
          >
            {added ? "✓ Added!" : <><ShoppingCart className="w-4 h-4" /> Quick Add</>}
          </button>
        </div>
      </div>

      {/* Info */}
      <div className="mt-3 space-y-0.5">
        <h3 className="text-white text-sm font-medium group-hover:text-[var(--red)] transition-colors">{product.name}</h3>
        <div className="flex items-center gap-2">
          <span className="text-white font-semibold text-sm">{formatLKR(product.price)}</span>
          {product.originalPrice && (
            <span className="text-[var(--text-muted)] text-xs line-through">{formatLKR(product.originalPrice)}</span>
          )}
        </div>
        <p className="text-[var(--text-dim)] text-xs">
          {product.colors.slice(0, 3).join(", ")}{product.colors.length > 3 ? " +" + (product.colors.length - 3) + " more" : ""}
        </p>
      </div>
    </Link>
  )
}
