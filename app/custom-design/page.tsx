"use client"
import { useState, useCallback } from "react"
import Image from "next/image"
import { Check, Upload } from "lucide-react"
import { useStore } from "@/lib/store"

const COLORS = ["Black","White","Navy","Grey","Red","Royal Blue"]
const SIZES = ["XS","S","M","L","XL","XXL"]

export default function CustomDesignPage() {
  const { addToCart } = useStore()
  const [color, setColor] = useState("Black")
  const [size, setSize] = useState("")
  const [qty, setQty] = useState(1)
  const [image, setImage] = useState<string|null>(null)
  const [dragging, setDragging] = useState(false)
  const [added, setAdded] = useState(false)
  const [sizeError, setSizeError] = useState(false)
  const [imageError, setImageError] = useState(false)

  const handleFile = useCallback((file: File|undefined) => {
    if (!file || !file.type.startsWith("image/")) return
    const reader = new FileReader()
    reader.onload = (e) => setImage(e.target?.result as string)
    reader.readAsDataURL(file)
    setImageError(false)
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setDragging(false)
    handleFile(e.dataTransfer.files[0])
  }, [handleFile])

  const handleAdd = () => {
    if (!size) { setSizeError(true); return }
    if (!image) { setImageError(true); return }
    setSizeError(false); setImageError(false)
    addToCart({
      id: "custom-dtf",
      name: `Custom DTF Tee (${color}, ${size})`,
      price: 2990,
      color, size,
      image: image ?? "/placeholder.png",
      customImage: image ?? undefined,
    }, qty)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <div className="container section">
      <div className="mb-10">
        <span className="tag mb-3">Custom orders</span>
        <h1 className="font-display font-black text-white text-5xl md:text-6xl mt-3">CUSTOM DESIGN</h1>
        <p className="text-[var(--text-muted)] mt-3 max-w-xl">
          Upload your artwork and we'll DTF print it on a premium t-shirt. File checked free before printing.
        </p>
        <div className="flex flex-wrap gap-2 mt-4">
          {["🎨 Made to order","💵 Cash on Delivery","📦 Ships in 3–5 days","✅ File checked free"].map((b) => (
            <span key={b} className="text-xs px-3 py-1 rounded-full border border-white/10 text-white/40">{b}</span>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Preview */}
        <div className="space-y-4">
          <div className="relative aspect-[4/5] rounded-lg border-2 border-[var(--border)] bg-[var(--card)] overflow-hidden flex items-center justify-center">
            {image ? (
              <Image src={image} alt="Your design preview" fill className="object-contain p-12" unoptimized />
            ) : (
              <div className="text-center space-y-3 p-8">
                <div className="text-6xl opacity-20">👕</div>
                <p className="text-[var(--text-dim)] text-sm">Your design will appear here</p>
              </div>
            )}
            <div className="absolute top-3 left-3">
              <span className="tag">Preview</span>
            </div>
          </div>

          {/* Upload area */}
          <div
            onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
            onDragLeave={() => setDragging(false)}
            onDrop={handleDrop}
            className={`relative rounded-lg border-2 border-dashed p-8 text-center transition-all cursor-pointer ${
              imageError ? "border-red-500 bg-red-500/5" :
              dragging ? "border-[var(--red)] bg-[var(--red-glow)]" :
              image ? "border-green-600/50 bg-green-600/5" :
              "border-[var(--border)] hover:border-[var(--border-red)] hover:bg-[var(--red-glow)]"
            }`}
          >
            <input type="file" accept="image/*" onChange={(e) => handleFile(e.target.files?.[0])}
              className="absolute inset-0 opacity-0 cursor-pointer" />
            <Upload className={`w-8 h-8 mx-auto mb-2 ${image ? "text-green-500" : "text-[var(--text-dim)]"}`} />
            <p className="text-white font-semibold text-sm">
              {image ? "✓ Design uploaded — click to replace" : "Drag & drop your design here"}
            </p>
            <p className="text-[var(--text-dim)] text-xs mt-1">PNG · PDF · SVG · Min 300 DPI · Transparent background</p>
            {imageError && <p className="text-red-400 text-xs mt-2">Please upload your design file</p>}
          </div>

          <div className="p-4 rounded-lg border border-yellow-600/20 bg-yellow-600/5 text-sm text-yellow-400/80">
            <strong className="text-yellow-400">💡 File tip:</strong> PNG with transparent background gives the best result. Not sure? Send it to us on WhatsApp and we'll check it free.
          </div>
        </div>

        {/* Options */}
        <div className="space-y-6">
          <div className="card p-6 space-y-6">
            <div>
              <p className="font-display font-bold text-white text-xs tracking-widest mb-3">GARMENT COLOUR</p>
              <div className="flex flex-wrap gap-2">
                {COLORS.map((c) => (
                  <button key={c} onClick={() => setColor(c)}
                    className={`px-4 py-2 rounded border text-sm transition-all ${color === c ? "border-[var(--red)] text-white bg-[var(--red-glow)]" : "border-[var(--border)] text-[var(--text-muted)] hover:border-white/30"}`}>
                    {c}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className={`font-display font-bold text-xs tracking-widest mb-3 ${sizeError ? "text-[var(--red)]" : "text-white"}`}>
                SIZE {sizeError && "— Required"}
              </p>
              <div className="flex flex-wrap gap-2">
                {SIZES.map((s) => (
                  <button key={s} onClick={() => { setSize(s); setSizeError(false) }}
                    className={`w-14 h-11 rounded border font-display font-bold text-sm transition-all ${size === s ? "border-[var(--red)] text-white bg-[var(--red-glow)]" : "border-[var(--border)] text-[var(--text-muted)] hover:border-white/30 hover:text-white"}`}>
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="font-display font-bold text-white text-xs tracking-widest mb-3">QUANTITY</p>
              <div className="flex items-center gap-3">
                <div className="flex items-center border border-[var(--border)] rounded overflow-hidden">
                  <button onClick={() => setQty(Math.max(1, qty - 1))} className="w-10 h-10 flex items-center justify-center text-[var(--text-muted)] hover:text-white hover:bg-white/5 transition-colors">−</button>
                  <span className="w-12 text-center text-white font-semibold">{qty}</span>
                  <button onClick={() => setQty(qty + 1)} className="w-10 h-10 flex items-center justify-center text-[var(--text-muted)] hover:text-white hover:bg-white/5 transition-colors">+</button>
                </div>
                <span className="text-[var(--text-muted)] text-sm">= <strong className="text-white">LKR {(2990 * qty).toLocaleString()}</strong></span>
              </div>
              {qty >= 5 && <p className="text-green-400 text-xs mt-2">🎉 Volume discount applies at checkout!</p>}
            </div>

            <button onClick={handleAdd}
              className={`btn-primary w-full text-base py-4 ${added ? "bg-green-600 hover:bg-green-700" : ""}`}>
              {added ? <><Check className="w-5 h-5" /> Added to Cart!</> : "Add to Cart — LKR 2,990"}
            </button>
          </div>

          {/* WhatsApp option */}
          <div className="card p-5 space-y-3">
            <p className="font-display font-bold text-white">💬 PREFER WHATSAPP?</p>
            <p className="text-[var(--text-muted)] text-sm">Send us your design and requirements directly on WhatsApp. We'll get back to you with a quote and confirm everything before printing.</p>
            <a
              href="https://wa.me/94763425409?text=Hi%2C+I+want+to+place+a+custom+t-shirt+order+with+ChromaCrew!"
              target="_blank" rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-3 rounded border border-green-600/40 bg-green-600/10 text-green-400 font-semibold hover:bg-green-600/20 transition-colors text-sm"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Order via WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
