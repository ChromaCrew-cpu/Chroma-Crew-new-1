"use client"
import { useState } from "react"
import { Star } from "lucide-react"
export default function ReviewsPage() {
  const [stars, setStars] = useState(5)
  const [caption, setCaption] = useState("")
  return (
    <div className="container section max-w-4xl mx-auto">
      <div className="mb-10"><span className="tag mb-3">Social proof</span><h1 className="font-display font-black text-white text-5xl mt-3">REVIEWS & GALLERY</h1>
        <p className="text-[var(--text-muted)] mt-3">Be the first to share your ChromaCrew print. Real results from real customers.</p>
      </div>
      <div className="card p-6 max-w-lg space-y-4 mb-10">
        <h2 className="font-display font-bold text-white text-lg">SHARE YOUR PHOTO</h2>
        <div className="flex items-center gap-2">
          <span className="text-[var(--text-muted)] text-sm">Rating</span>
          <div className="flex gap-1">{[1,2,3,4,5].map((n) => (
            <button key={n} onClick={() => setStars(n)} className="p-0.5">
              <Star className={`w-6 h-6 ${n<=stars?"fill-amber-400 text-amber-400":"text-white/20"}`} />
            </button>
          ))}</div>
        </div>
        <input placeholder="Short caption" value={caption} onChange={(e)=>setCaption(e.target.value)} className="input-field" />
        <label className="relative block w-full py-3 rounded border-2 border-dashed border-[var(--border)] hover:border-[var(--border-red)] text-center text-[var(--text-muted)] text-sm cursor-pointer transition-colors">
          <input type="file" accept="image/*" className="absolute inset-0 opacity-0 cursor-pointer" />
          📷 Upload your photo
        </label>
      </div>
      <div className="text-center py-12 space-y-3">
        <p className="text-5xl">👕</p>
        <p className="font-display font-bold text-white text-xl">NO REVIEWS YET — BE THE FIRST!</p>
        <p className="text-[var(--text-muted)] text-sm">Order today and share your experience.</p>
        <a href="/shop" className="btn-primary inline-flex mt-2">Shop Now</a>
      </div>
    </div>
  )
}
