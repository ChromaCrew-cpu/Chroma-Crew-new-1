import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[#060606] mt-auto">
      <div className="container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div className="lg:col-span-1 space-y-4">
            <span className="font-display text-2xl font-black text-white">
              CHROMA<span className="text-[var(--red)]">CREW</span>
            </span>
            <p className="text-[var(--text-muted)] text-sm leading-relaxed">
              Premium custom DTF t-shirts, made to order. Based in Colombo, Sri Lanka. Online orders only — we deliver island-wide.
            </p>
            <div className="badge-cod">💵 Cash on Delivery Available</div>
            <div className="space-y-2 pt-1">
              <a href="https://wa.me/94763425409" target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 text-[var(--text-muted)] hover:text-green-400 text-sm transition-colors">
                <span className="text-green-500">●</span> 076 342 5409 (WhatsApp)
              </a>
              <a href="tel:+94751297637" className="flex items-center gap-2 text-[var(--text-muted)] hover:text-white text-sm transition-colors">
                <span className="text-[var(--text-dim)]">●</span> 075 129 7637
              </a>
              <a href="mailto:abiesivan@gmail.com" className="flex items-center gap-2 text-[var(--text-muted)] hover:text-white text-sm transition-colors">
                <span className="text-[var(--text-dim)]">●</span> abiesivan@gmail.com
              </a>
              <p className="text-[var(--text-dim)] text-xs pt-1">115 2nd Lane, Mt Lavinia, Colombo</p>
            </div>
          </div>

          {/* Shop */}
          <div>
            <p className="font-display font-bold text-white mb-4 text-sm tracking-wider">SHOP</p>
            <ul className="space-y-2.5">
              {[
                { href: "/shop", label: "All Products" },
                { href: "/shop?category=featured", label: "Featured" },
                { href: "/shop?category=tshirts", label: "T-Shirts" },
                { href: "/custom-design", label: "Custom Design" },
                { href: "/cart", label: "My Cart" },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-[var(--text-muted)] hover:text-white text-sm transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <p className="font-display font-bold text-white mb-4 text-sm tracking-wider">SUPPORT</p>
            <ul className="space-y-2.5">
              {[
                { href: "/faq", label: "FAQ" },
                { href: "/file-requirements", label: "File Requirements" },
                { href: "/size-guide", label: "Size Guide" },
                { href: "/shipping-returns", label: "Shipping & Returns" },
                { href: "/contacts", label: "Contact Us" },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-[var(--text-muted)] hover:text-white text-sm transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <p className="font-display font-bold text-white mb-4 text-sm tracking-wider">COMPANY</p>
            <ul className="space-y-2.5">
              {[
                { href: "/about", label: "About Us" },
                { href: "/blog", label: "Blog & Tips" },
                { href: "/reviews-gallery", label: "Reviews & Gallery" },
                { href: "/privacy", label: "Privacy Policy" },
                { href: "/terms", label: "Terms of Service" },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-[var(--text-muted)] hover:text-white text-sm transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-[var(--border)] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[var(--text-dim)] text-xs">
            <span>🇱🇰 Islandwide Delivery</span>
            <span className="text-white/10">·</span>
            <span>💵 Cash on Delivery</span>
            <span className="text-white/10">·</span>
            <span>Made to Order</span>
            <span className="text-white/10">·</span>
            <span>Online Only</span>
          </div>
          <p className="text-[var(--text-dim)] text-xs">
            © {new Date().getFullYear()} ChromaCrew. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
