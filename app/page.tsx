import Link from "next/link"
import { ProductCard } from "@/components/product-card"
import { getFeaturedProducts } from "@/lib/products"

const features = [
  { icon: "🎨", title: "Custom Designs", desc: "Upload your artwork or describe your idea. We print it exactly as you want." },
  { icon: "⭐", title: "Premium DTF Quality", desc: "Vibrant colours, soft feel, 50+ washes without fading." },
  { icon: "💵", title: "Cash on Delivery", desc: "Pay when your order arrives. No cards or online payments needed." },
  { icon: "🇱🇰", title: "Islandwide Delivery", desc: "We deliver to every district in Sri Lanka within 3–5 business days." },
]

const steps = [
  { n: "01", title: "Choose Your Design", desc: "Browse our shop or upload your own artwork on the Custom Design page." },
  { n: "02", title: "Add to Cart", desc: "Pick colour, size and quantity. No account needed." },
  { n: "03", title: "Pay Your Way", desc: "Cash on Delivery or Bank Transfer — whichever suits you." },
  { n: "04", title: "Confirm on WhatsApp", desc: "We confirm your order details and keep you updated until delivery." },
]

export default function HomePage() {
  const featured = getFeaturedProducts()

  return (
    <>
      {/* HERO */}
      <section className="relative min-h-[85vh] flex flex-col items-center justify-center text-center px-5 py-20 overflow-hidden">
        {/* BG glow */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[var(--red)] opacity-[0.04] rounded-full blur-[120px]" />
        </div>

        {/* Trust pills */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {["Custom DTF T-Shirts", "Cash on Delivery", "Islandwide Delivery 🇱🇰"].map((t) => (
            <span key={t} className="px-3 py-1 rounded-full text-xs font-medium border border-white/10 text-white/50 bg-white/[0.03]">
              {t}
            </span>
          ))}
        </div>

        {/* Heading */}
        <h1 className="font-display font-black text-white leading-none mb-4" style={{ fontSize: "clamp(3rem, 12vw, 8rem)" }}>
          JUST DO IT<br />
          <span className="text-[var(--red)]">YOUR WAY</span>
        </h1>

        <p className="text-[var(--text-muted)] text-base sm:text-lg max-w-xl mb-10 font-light">
          Premium DTF printed t-shirts made to order in Colombo, Sri Lanka.<br />
          Your design or ours — delivered island-wide.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <Link href="/shop" className="btn-primary w-full sm:w-auto">
            🛍 Shop Now
          </Link>
          <Link href="/custom-design" className="btn-outline w-full sm:w-auto">
            ✏️ Custom Design
          </Link>
        </div>

        {/* WhatsApp hint */}
        <a
          href="https://wa.me/94763425409?text=Hi%2C+I%27m+interested+in+ordering+from+ChromaCrew!"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 text-sm text-[var(--text-dim)] hover:text-green-400 transition-colors flex items-center gap-1.5"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-green-500">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
          </svg>
          Or order directly via WhatsApp
        </a>
      </section>

      {/* WHY CHROMACREW */}
      <section className="section border-t border-[var(--border)]">
        <div className="container">
          <div className="text-center mb-12">
            <span className="tag mb-3">Why choose us</span>
            <h2 className="font-display font-black text-white text-4xl md:text-5xl mt-3">WHY CHROMACREW?</h2>
            <p className="text-[var(--text-muted)] mt-3 max-w-lg mx-auto">Built for Sri Lankan customers. Simple, honest, and quality-first.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {features.map((f) => (
              <div key={f.title} className="card p-6 group">
                <div className="text-3xl mb-4">{f.icon}</div>
                <h3 className="font-display font-bold text-white text-lg mb-2">{f.title}</h3>
                <p className="text-[var(--text-muted)] text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-[var(--text-dim)] text-xs">
            <span>No minimum order</span>
            <span>·</span>
            <span>File checked before printing</span>
            <span>·</span>
            <span>Issues? We reprint or refund</span>
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="section border-t border-[var(--border)]">
        <div className="container">
          <div className="flex items-end justify-between mb-10 gap-4">
            <div>
              <span className="tag mb-3">Collection</span>
              <h2 className="font-display font-black text-white text-4xl md:text-5xl mt-3">FEATURED DROPS</h2>
            </div>
            <Link href="/shop" className="text-[var(--red)] text-sm font-semibold hover:underline whitespace-nowrap">
              View all →
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
            {featured.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>

      {/* HOW TO ORDER */}
      <section className="section border-t border-[var(--border)] bg-[#0a0a0a]">
        <div className="container">
          <div className="text-center mb-12">
            <span className="tag mb-3">Simple process</span>
            <h2 className="font-display font-black text-white text-4xl md:text-5xl mt-3">HOW TO ORDER</h2>
            <p className="text-[var(--text-muted)] mt-3">Four easy steps from design to delivery.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((s, i) => (
              <div key={s.n} className="relative flex flex-col items-center text-center gap-4">
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-[58%] right-[-42%] h-px bg-gradient-to-r from-[var(--border-red)] to-transparent" />
                )}
                <div className="relative z-10 w-16 h-16 rounded-full border-2 border-[var(--border-red)] bg-[var(--bg)] flex items-center justify-center">
                  <span className="font-display font-black text-[var(--red)] text-xl">{s.n}</span>
                </div>
                <div>
                  <h3 className="font-display font-bold text-white text-base mb-1">{s.title}</h3>
                  <p className="text-[var(--text-muted)] text-sm leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
          {/* COD CTA */}
          <div className="mt-12 p-6 rounded-lg border border-[var(--border-red)] bg-[var(--red-glow)] flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <p className="font-display font-bold text-white text-lg">💵 Pay on delivery — no card needed</p>
              <p className="text-[var(--text-muted)] text-sm mt-1">Cash on Delivery & Bank Transfer accepted. 100% safe.</p>
            </div>
            <Link href="/shop" className="btn-primary shrink-0">Start Ordering</Link>
          </div>
        </div>
      </section>

      {/* CUSTOM DESIGN CTA */}
      <section className="section border-t border-[var(--border)]">
        <div className="container">
          <div className="rounded-xl border border-[var(--border-red)] bg-gradient-to-br from-[var(--red-glow)] to-transparent p-8 md:p-12 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="space-y-5">
              <span className="tag">Custom orders</span>
              <h2 className="font-display font-black text-white text-4xl md:text-5xl">
                YOUR DESIGN.<br /><span className="text-[var(--red)]">OUR PRINT.</span>
              </h2>
              <p className="text-[var(--text-muted)] leading-relaxed">
                Got a logo, artwork, or idea? Upload your file and we'll DTF print it on a premium t-shirt exactly as you want. Great for events, teams, businesses, or just for yourself.
              </p>
              <ul className="space-y-2">
                {[
                  "Upload PNG, PDF or SVG — we check your file free",
                  "Choose garment colour and size",
                  "Pay on delivery or bank transfer",
                  "Delivered island-wide in 3–5 days",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-[var(--text-muted)]">
                    <span className="text-[var(--red)] mt-0.5">✓</span> {item}
                  </li>
                ))}
              </ul>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link href="/custom-design" className="btn-primary">✏️ Start Custom Order</Link>
                <a
                  href="https://wa.me/94763425409?text=Hi%2C+I+want+to+place+a+custom+t-shirt+order!"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline border-green-600/40 text-green-400 hover:bg-green-600/10 hover:border-green-400"
                >
                  💬 Order via WhatsApp
                </a>
              </div>
            </div>
            <div className="hidden lg:flex items-center justify-center">
              <div className="w-full max-w-xs aspect-square rounded-xl border-2 border-dashed border-[var(--border-red)] bg-[var(--red-glow)] flex flex-col items-center justify-center gap-4 text-center p-8">
                <div className="text-5xl">🎨</div>
                <div>
                  <p className="font-display font-bold text-white text-lg">Upload Your Design</p>
                  <p className="text-[var(--text-muted)] text-xs mt-1">PNG · PDF · SVG · 300 DPI</p>
                </div>
                <Link href="/custom-design" className="btn-primary text-sm px-6 py-3">Get Started</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
