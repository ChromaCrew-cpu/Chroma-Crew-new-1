"use client"
import Link from "next/link"
import Image from "next/image"
import { Trash2 } from "lucide-react"
import { useStore, cartKey } from "@/lib/store"
import { formatLKR } from "@/lib/utils"
export default function WishlistPage() {
  const { wishlist, toggleWishlist, addToCart } = useStore()
  return (
    <div className="container section">
      <h1 className="font-display font-black text-white text-5xl mb-8">WISHLIST</h1>
      {wishlist.length === 0 ? (
        <div className="text-center py-16 space-y-4">
          <p className="text-[var(--text-muted)] text-lg">Your wishlist is empty.</p>
          <Link href="/shop" className="btn-primary inline-flex">Browse Shop</Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {wishlist.map((item) => (
            <div key={item.id} className="card p-4 flex gap-4">
              <div className="relative w-20 h-20 rounded border border-[var(--border)] overflow-hidden shrink-0 bg-[var(--card)]">
                <Image src={item.image} alt={item.name} fill className="object-cover" onError={(e)=>{(e.target as HTMLImageElement).src="/placeholder.png"}} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between gap-2">
                  <Link href={`/product/${item.id}`} className="font-display font-bold text-white hover:text-[var(--red)] transition-colors text-sm truncate">{item.name}</Link>
                  <button onClick={() => toggleWishlist(item)} className="text-[var(--text-dim)] hover:text-red-500 transition-colors shrink-0"><Trash2 className="w-4 h-4" /></button>
                </div>
                <p className="text-[var(--red)] font-semibold text-sm mt-1">{formatLKR(item.price)}</p>
                <Link href={`/product/${item.id}`} className="mt-2 block text-xs text-center py-2 rounded border border-[var(--border)] text-[var(--text-muted)] hover:border-[var(--red)] hover:text-white transition-colors">View Product</Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
