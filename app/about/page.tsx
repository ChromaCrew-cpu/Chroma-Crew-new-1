import Link from "next/link"

export default function AboutPage() {
  return (
    <div className="container section max-w-3xl mx-auto">
      <div className="mb-10">
        <span className="tag mb-3">Who we are</span>
        <h1 className="font-display font-black text-white text-5xl md:text-6xl mt-3">ABOUT US</h1>
      </div>
      <div className="space-y-10">
        <div className="card p-8 space-y-4">
          <h2 className="font-display font-bold text-[var(--red)] text-2xl">A NEW DTF PRINT SHOP FROM COLOMBO</h2>
          <p className="text-[var(--text-muted)] leading-relaxed">
            ChromaCrew is a brand-new custom DTF printing business based in Colombo, Sri Lanka. We're just getting started — and we're building this the right way, with real quality, honest pricing, and no shortcuts.
          </p>
          <p className="text-[var(--text-muted)] leading-relaxed">
            We started ChromaCrew because we believe great prints should be accessible to everyone. Whether you want one custom tee or a small batch run — every order is handled personally by us.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {[
            { n: "3–5", label: "Day turnaround", sub: "After file approval" },
            { n: "0", label: "Minimum order", sub: "Order just one piece" },
            { n: "100%", label: "Made to order", sub: "Nothing pre-stocked" },
          ].map((s) => (
            <div key={s.label} className="card p-5 text-center">
              <p className="font-display font-black text-[var(--red)] text-4xl">{s.n}</p>
              <p className="font-display font-bold text-white mt-1">{s.label}</p>
              <p className="text-[var(--text-dim)] text-xs mt-1">{s.sub}</p>
            </div>
          ))}
        </div>

        <div className="space-y-4">
          <h2 className="font-display font-bold text-white text-2xl">WHAT WE PROMISE</h2>
          {[
            { t: "No minimum orders", d: "Order just one piece. We treat every order with the same care." },
            { t: "File support included", d: "Not sure if your file is print-ready? Send it to us — we check it free." },
            { t: "Transparent pricing", d: "The price you see is what you pay. No hidden fees." },
            { t: "Direct contact", d: "You talk to the people running the shop — not a call centre." },
            { t: "Cash on Delivery", d: "No card needed. Pay when your order arrives at your door." },
          ].map((v) => (
            <div key={v.t} className="flex gap-4 p-4 rounded-lg border border-[var(--border)]">
              <span className="text-[var(--red)] mt-0.5 shrink-0">✓</span>
              <div>
                <p className="font-semibold text-white">{v.t}</p>
                <p className="text-[var(--text-muted)] text-sm mt-0.5">{v.d}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="p-5 rounded-lg border border-[var(--border)] text-center space-y-3">
          <p className="text-[var(--text-muted)] text-sm">🇱🇰 Online only · Islandwide delivery · Based in Colombo, Sri Lanka</p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/shop" className="btn-primary">Browse Shop</Link>
            <Link href="/contacts" className="btn-outline">Contact Us</Link>
          </div>
        </div>
      </div>
    </div>
  )
}
