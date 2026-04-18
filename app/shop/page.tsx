"use client"
import { useState, useMemo } from "react"
import { useSearchParams } from "next/navigation"
import { Suspense } from "react"
import { ProductCard } from "@/components/product-card"
import { products, DESIGN_THEME_OPTIONS, type DesignTheme } from "@/lib/products"
import { Search, SlidersHorizontal, X } from "lucide-react"

const CATEGORIES = [
  { value: "", label: "All" },
  { value: "featured", label: "Featured" },
  { value: "tshirts", label: "T-Shirts" },
  { value: "custom", label: "Custom" },
]

const SIZES = ["XS", "S", "M", "L", "XL", "XXL"]
const SORT_OPTIONS = [
  { value: "default", label: "Default" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "newest", label: "Newest First" },
]

function ShopContent() {
  const searchParams = useSearchParams()
  const [search, setSearch] = useState(searchParams.get("search") ?? "")
  const [category, setCategory] = useState(searchParams.get("category") ?? "")
  const [theme, setTheme] = useState("")
  const [size, setSize] = useState("")
  const [sort, setSort] = useState("default")
  const [filtersOpen, setFiltersOpen] = useState(false)

  const filtered = useMemo(() => {
    let list = [...products]
    if (search) list = list.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()) || p.description.toLowerCase().includes(search.toLowerCase()))
    if (category) list = list.filter((p) => p.category === category)
    if (theme) list = list.filter((p) => p.designThemes.includes(theme as DesignTheme))
    if (size) list = list.filter((p) => p.sizes.includes(size))
    if (sort === "price-asc") list.sort((a, b) => a.price - b.price)
    else if (sort === "price-desc") list.sort((a, b) => b.price - a.price)
    else if (sort === "newest") list = list.filter((p) => p.isNew).concat(list.filter((p) => !p.isNew))
    return list
  }, [search, category, theme, size, sort])

  const hasFilters = category || theme || size || search

  return (
    <div className="container section">
      {/* Header */}
      <div className="mb-10">
        <span className="tag mb-3">Collection</span>
        <h1 className="font-display font-black text-white text-5xl md:text-6xl mt-3">SHOP ALL</h1>
        <p className="text-[var(--text-muted)] mt-2">{filtered.length} product{filtered.length !== 1 ? "s" : ""}</p>
      </div>

      {/* Search + Filter bar */}
      <div className="flex flex-col sm:flex-row gap-3 mb-8">
        {/* Search */}
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-dim)]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products..."
            className="input-field pl-10"
          />
        </div>

        {/* Sort */}
        <select value={sort} onChange={(e) => setSort(e.target.value)} className="input-field sm:w-48">
          {SORT_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>

        {/* Filter toggle mobile */}
        <button
          onClick={() => setFiltersOpen(!filtersOpen)}
          className={`btn-outline flex items-center gap-2 sm:hidden ${filtersOpen ? "border-[var(--red)] text-[var(--red)]" : ""}`}
        >
          <SlidersHorizontal className="w-4 h-4" /> Filters
        </button>
      </div>

      <div className="flex gap-8">
        {/* Sidebar filters — desktop */}
        <aside className="hidden sm:block w-52 shrink-0 space-y-7">
          <div>
            <p className="font-display font-bold text-white text-xs tracking-widest mb-3">CATEGORY</p>
            <div className="space-y-1">
              {CATEGORIES.map((c) => (
                <button key={c.value} onClick={() => setCategory(c.value)}
                  className={`w-full text-left px-3 py-2 rounded text-sm transition-colors ${category === c.value ? "bg-[var(--red-glow)] text-[var(--red)] border border-[var(--border-red)]" : "text-[var(--text-muted)] hover:text-white hover:bg-white/5"}`}>
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="font-display font-bold text-white text-xs tracking-widest mb-3">DESIGN THEME</p>
            <div className="space-y-1">
              <button onClick={() => setTheme("")}
                className={`w-full text-left px-3 py-2 rounded text-sm transition-colors ${!theme ? "bg-[var(--red-glow)] text-[var(--red)] border border-[var(--border-red)]" : "text-[var(--text-muted)] hover:text-white hover:bg-white/5"}`}>
                All Themes
              </button>
              {DESIGN_THEME_OPTIONS.map((t) => (
                <button key={t.value} onClick={() => setTheme(t.value)}
                  className={`w-full text-left px-3 py-2 rounded text-sm transition-colors ${theme === t.value ? "bg-[var(--red-glow)] text-[var(--red)] border border-[var(--border-red)]" : "text-[var(--text-muted)] hover:text-white hover:bg-white/5"}`}>
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="font-display font-bold text-white text-xs tracking-widest mb-3">SIZE</p>
            <div className="flex flex-wrap gap-2">
              {["", ...SIZES].map((s) => (
                <button key={s} onClick={() => setSize(s)}
                  className={`px-3 py-1.5 rounded border text-xs font-bold font-display transition-all ${size === s ? "border-[var(--red)] bg-[var(--red-glow)] text-[var(--red)]" : "border-[var(--border)] text-[var(--text-muted)] hover:border-white/20"}`}>
                  {s || "All"}
                </button>
              ))}
            </div>
          </div>

          {hasFilters && (
            <button onClick={() => { setSearch(""); setCategory(""); setTheme(""); setSize("") }}
              className="flex items-center gap-1.5 text-xs text-[var(--text-muted)] hover:text-white transition-colors">
              <X className="w-3 h-3" /> Clear filters
            </button>
          )}
        </aside>

        {/* Mobile filters */}
        {filtersOpen && (
          <div className="sm:hidden mb-6 p-4 rounded-lg border border-[var(--border)] bg-[var(--card)] space-y-5 w-full">
            <div>
              <p className="font-display font-bold text-white text-xs tracking-widest mb-2">CATEGORY</p>
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((c) => (
                  <button key={c.value} onClick={() => setCategory(c.value)}
                    className={`px-3 py-1.5 rounded border text-xs font-bold font-display ${category === c.value ? "border-[var(--red)] bg-[var(--red-glow)] text-[var(--red)]" : "border-[var(--border)] text-[var(--text-muted)]"}`}>
                    {c.label}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="font-display font-bold text-white text-xs tracking-widest mb-2">SIZE</p>
              <div className="flex flex-wrap gap-2">
                {["", ...SIZES].map((s) => (
                  <button key={s} onClick={() => setSize(s)}
                    className={`px-3 py-1.5 rounded border text-xs font-bold font-display ${size === s ? "border-[var(--red)] bg-[var(--red-glow)] text-[var(--red)]" : "border-[var(--border)] text-[var(--text-muted)]"}`}>
                    {s || "All"}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Product grid */}
        <div className="flex-1 min-w-0">
          {filtered.length === 0 ? (
            <div className="text-center py-20 space-y-4">
              <p className="text-[var(--text-muted)] text-lg">No products found.</p>
              <button onClick={() => { setSearch(""); setCategory(""); setTheme(""); setSize("") }}
                className="btn-primary">Clear filters</button>
            </div>
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {filtered.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="container section text-[var(--text-muted)]">Loading...</div>}>
      <ShopContent />
    </Suspense>
  )
}
