"use client"
import { useState, useEffect } from "react"
import Link from "next/link"
import { ShoppingCart, Heart, Search, Menu, X, User } from "lucide-react"
import { useStore } from "@/lib/store"
import { useRouter } from "next/navigation"

const NAV = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "Custom Design", href: "/custom-design" },
  { label: "About", href: "/about" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contacts" },
]

export function Header() {
  const { cartCount, isLoggedIn, userName, logout } = useStore()
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState("")
  const [scrolled, setScrolled] = useState(false)
  const router = useRouter()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : ""
    return () => { document.body.style.overflow = "" }
  }, [menuOpen])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (query.trim()) {
      router.push(`/shop?search=${encodeURIComponent(query.trim())}`)
      setSearchOpen(false)
      setQuery("")
    }
  }

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-[#080808]/97 backdrop-blur-md shadow-lg shadow-black/30 border-b border-[var(--border)]" : "bg-[#080808]"
        }`}
      >
        <div className="container">
          <div className="flex items-center justify-between h-16 gap-4">

            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 shrink-0 min-h-0">
              <span className="font-display text-2xl font-black text-white tracking-wider">
                CHROMA<span className="text-[var(--red)]">CREW</span>
              </span>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-6">
              {NAV.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-[var(--text-muted)] hover:text-white text-sm font-medium transition-colors duration-200 relative group"
                >
                  {item.label}
                  <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-[var(--red)] transition-all duration-200 group-hover:w-full" />
                </Link>
              ))}
            </nav>

            {/* Right icons */}
            <div className="flex items-center gap-1">
              {/* Search */}
              {searchOpen ? (
                <form onSubmit={handleSearch} className="flex items-center gap-2">
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search..."
                    autoFocus
                    className="w-36 sm:w-48 bg-[#1a1a1a] border border-[var(--border)] rounded px-3 py-1.5 text-sm text-white outline-none focus:border-[var(--red)]"
                  />
                  <button type="button" onClick={() => setSearchOpen(false)} className="p-2 text-[var(--text-muted)]">
                    <X className="w-4 h-4" />
                  </button>
                </form>
              ) : (
                <button onClick={() => setSearchOpen(true)} className="p-2 text-[var(--text-muted)] hover:text-white transition-colors" aria-label="Search">
                  <Search className="w-5 h-5" />
                </button>
              )}

              <Link href="/wishlist" className="p-2 text-[var(--text-muted)] hover:text-white transition-colors hidden sm:flex" aria-label="Wishlist">
                <Heart className="w-5 h-5" />
              </Link>

              {isLoggedIn ? (
                <button onClick={logout} className="p-2 text-[var(--text-muted)] hover:text-white transition-colors hidden sm:flex" aria-label="Logout">
                  <User className="w-5 h-5" />
                </button>
              ) : (
                <Link href="/login" className="p-2 text-[var(--text-muted)] hover:text-white transition-colors hidden sm:flex" aria-label="Login">
                  <User className="w-5 h-5" />
                </Link>
              )}

              <Link href="/cart" className="relative p-2 text-[var(--text-muted)] hover:text-white transition-colors" aria-label={`Cart (${cartCount})`}>
                <ShoppingCart className="w-5 h-5" />
                {cartCount > 0 && (
                  <span className="absolute top-0.5 right-0.5 w-4 h-4 bg-[var(--red)] rounded-full text-white text-[9px] font-bold flex items-center justify-center">
                    {cartCount > 9 ? "9+" : cartCount}
                  </span>
                )}
              </Link>

              <button
                onClick={() => setMenuOpen(true)}
                className="lg:hidden p-2 text-[var(--text-muted)] hover:text-white transition-colors"
                aria-label="Open menu"
              >
                <Menu className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile menu overlay */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setMenuOpen(false)} />
          <aside className="absolute top-0 right-0 h-full w-72 bg-[#0e0e0e] border-l border-[var(--border)] flex flex-col shadow-2xl">
            <div className="flex items-center justify-between px-5 py-4 border-b border-[var(--border)]">
              <span className="font-display text-lg font-black text-white">MENU</span>
              <button onClick={() => setMenuOpen(false)} className="p-1 text-[var(--text-muted)] hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="flex flex-col gap-1 p-4 flex-1">
              {NAV.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="px-4 py-3 rounded text-white/70 hover:text-white hover:bg-white/5 text-sm font-medium transition-colors"
                >
                  {item.label}
                </Link>
              ))}
              <div className="mt-4 pt-4 border-t border-[var(--border)] flex flex-col gap-1">
                <Link href="/wishlist" onClick={() => setMenuOpen(false)} className="px-4 py-3 rounded text-white/70 hover:text-white hover:bg-white/5 text-sm flex items-center gap-3">
                  <Heart className="w-4 h-4" /> Wishlist
                </Link>
                {isLoggedIn ? (
                  <button onClick={() => { logout(); setMenuOpen(false) }} className="px-4 py-3 rounded text-white/70 hover:text-white hover:bg-white/5 text-sm flex items-center gap-3 w-full text-left">
                    <User className="w-4 h-4" /> Logout ({userName})
                  </button>
                ) : (
                  <Link href="/login" onClick={() => setMenuOpen(false)} className="px-4 py-3 rounded text-white/70 hover:text-white hover:bg-white/5 text-sm flex items-center gap-3">
                    <User className="w-4 h-4" /> Login / Register
                  </Link>
                )}
              </div>
            </nav>
            <div className="p-4 border-t border-[var(--border)]">
              <a
                href="https://wa.me/94763425409?text=Hi%2C+I%27m+interested+in+ordering+from+ChromaCrew!"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full py-3 rounded bg-green-600/20 border border-green-600/30 text-green-400 text-sm font-semibold"
              >
                💬 Chat on WhatsApp
              </a>
            </div>
          </aside>
        </div>
      )}
    </>
  )
}
