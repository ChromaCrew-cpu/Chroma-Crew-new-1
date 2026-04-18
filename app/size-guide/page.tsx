import { Header } from "@/components/header"
import Link from "next/link"

const sizes = [
  { size: "XS", chest: '32"–34"', length: '27"', shoulder: '16"', waist: '28"–30"', fit: "Slim" },
  { size: "S",  chest: '34"–36"', length: '28"', shoulder: '17"', waist: '30"–32"', fit: "Slim" },
  { size: "M",  chest: '38"–40"', length: '29"', shoulder: '18"', waist: '32"–34"', fit: "Regular" },
  { size: "L",  chest: '40"–42"', length: '30"', shoulder: '19"', waist: '34"–36"', fit: "Regular" },
  { size: "XL", chest: '42"–44"', length: '31"', shoulder: '20"', waist: '36"–38"', fit: "Regular" },
  { size: "XXL",chest: '46"–48"', length: '32"', shoulder: '21"', waist: '40"–42"', fit: "Relaxed" },
]

const tips = [
  { title: "How to measure chest", desc: "Measure around the fullest part of your chest, keeping the tape horizontal." },
  { title: "How to measure length", desc: "Measure from the top of the shoulder seam down to the bottom hem." },
  { title: "How to measure waist", desc: "Measure around your natural waistline, keeping the tape comfortably loose." },
  { title: "Not sure which size?", desc: "Go one size up for a relaxed fit, or message us on WhatsApp — we'll help you choose." },
]

export default function SizeGuidePage() {
  return (
    <main className="min-h-screen">
      <div className="container section">
        <div className="mb-10">
          <span className="tag mb-3">Sizing</span>
          <h1 className="font-display font-black text-white text-5xl md:text-6xl mt-3">SIZE GUIDE</h1>
          <p className="text-[var(--text-muted)] mt-3 max-w-xl">
            All measurements are in inches. Our t-shirts are unisex unless stated otherwise. When in doubt, size up.
          </p>
        </div>

        {/* Size chart table */}
        <div className="overflow-x-auto rounded-lg border border-[var(--border)]">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[var(--border)] bg-[var(--card)]">
                {["Size", "Chest", "Length", "Shoulder", "Waist", "Fit"].map((h) => (
                  <th key={h} className="px-5 py-3 text-left font-display font-bold text-white text-xs tracking-wider uppercase">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {sizes.map((row, i) => (
                <tr key={row.size} className={`border-b border-[var(--border)] transition-colors hover:bg-[var(--card-hover)] ${i % 2 === 0 ? "bg-[#0c0c0c]" : "bg-[#0e0e0e]"}`}>
                  <td className="px-5 py-4 font-display font-bold text-[var(--red)] text-base">{row.size}</td>
                  <td className="px-5 py-4 text-white/80">{row.chest}</td>
                  <td className="px-5 py-4 text-white/80">{row.length}</td>
                  <td className="px-5 py-4 text-white/80">{row.shoulder}</td>
                  <td className="px-5 py-4 text-white/80">{row.waist}</td>
                  <td className="px-5 py-4">
                    <span className="text-xs px-2 py-0.5 rounded border border-white/10 text-white/50">{row.fit}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Tips */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-5">
          {tips.map((tip) => (
            <div key={tip.title} className="card p-5">
              <h3 className="font-display font-bold text-white mb-2">{tip.title}</h3>
              <p className="text-[var(--text-muted)] text-sm">{tip.desc}</p>
            </div>
          ))}
        </div>

        {/* How to measure visual */}
        <div className="mt-10 p-6 rounded-lg border border-[var(--border-red)] bg-[var(--red-glow)]">
          <h2 className="font-display font-bold text-white text-xl mb-4">📏 HOW TO MEASURE YOURSELF</h2>
          <ol className="space-y-3">
            {[
              "Use a soft measuring tape (or a piece of string and a ruler).",
              "Stand straight with arms relaxed at your sides.",
              "Measure chest at its widest point, keeping tape parallel to the floor.",
              "Measure shoulder from tip to tip across the back.",
              "Compare your measurements to the table above.",
              "Still not sure? WhatsApp us — we'll help you pick the right size.",
            ].map((step, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-[var(--text-muted)]">
                <span className="font-display font-bold text-[var(--red)] shrink-0">{i + 1}.</span>
                {step}
              </li>
            ))}
          </ol>
        </div>

        {/* CTA */}
        <div className="mt-10 text-center space-y-4">
          <p className="text-[var(--text-muted)]">Still unsure about your size?</p>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href="https://wa.me/94763425409?text=Hi%2C+I+need+help+choosing+my+t-shirt+size!"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              💬 Ask on WhatsApp
            </a>
            <Link href="/shop" className="btn-outline">Browse Shop</Link>
          </div>
        </div>
      </div>
    </main>
  )
}
