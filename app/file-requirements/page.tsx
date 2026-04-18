import Link from "next/link"
const specs = [
  { title: "File Format", good: ["PNG (preferred)", "PDF (vector)", "SVG"], bad: ["JPG/JPEG", "BMP", "Screenshots"], note: "PNG with transparent background gives the cleanest DTF result." },
  { title: "Resolution", good: ["300 DPI minimum", "600 DPI for fine detail or small text"], bad: ["72 DPI (screen resolution)", "Upscaled low-res images"], note: "Always design at final print size — don't scale up later." },
  { title: "Colour Mode", good: ["RGB colour mode"], bad: ["CMYK-only PDFs (may shift slightly)"], note: "We handle colour conversion in-house for accurate DTF output." },
  { title: "Background", good: ["Transparent background", "PNG with no white fill"], bad: ["White-filled backgrounds", "Solid colour backgrounds"], note: "DTF automatically adds a white underbase — transparent = no ink there." },
  { title: "Text", good: ["Text outlined / flattened", "Text embedded in PDF"], bad: ["Live editable text (font may not transfer)"], note: "Always outline or flatten your text before sending." },
]
export default function FileRequirementsPage() {
  return (
    <div className="container section max-w-3xl mx-auto">
      <div className="mb-10">
        <span className="tag mb-3">Print specs</span>
        <h1 className="font-display font-black text-white text-5xl mt-3">FILE REQUIREMENTS</h1>
        <p className="text-[var(--text-muted)] mt-3">Get your file right for the sharpest result. Not sure? Send it to us free.</p>
      </div>
      <div className="p-5 rounded-lg border border-green-600/30 bg-green-600/8 mb-8 space-y-2">
        <p className="font-display font-bold text-white">✅ QUICK CHECKLIST</p>
        {["PNG or PDF at 300 DPI+","RGB colour mode","Transparent background (no white fill)","Text outlined or embedded","File named clearly (e.g. MyDesign_front.png)"].map((i) => (
          <div key={i} className="flex items-center gap-2 text-sm text-green-400"><span>✓</span>{i}</div>
        ))}
      </div>
      <div className="space-y-5">
        {specs.map((spec) => (
          <div key={spec.title} className="card p-5 space-y-4">
            <h3 className="font-display font-bold text-white text-base">{spec.title}</h3>
            <div className="grid grid-cols-2 gap-4">
              <div><p className="text-xs text-green-400 uppercase tracking-wider mb-2">✓ Do this</p>
                <ul className="space-y-1">{spec.good.map((g) => <li key={g} className="text-sm text-white/70">{g}</li>)}</ul>
              </div>
              <div><p className="text-xs text-red-400 uppercase tracking-wider mb-2">✗ Avoid</p>
                <ul className="space-y-1">{spec.bad.map((b) => <li key={b} className="text-sm text-white/50">{b}</li>)}</ul>
              </div>
            </div>
            <p className="text-xs text-[var(--text-dim)] border-t border-[var(--border)] pt-3">{spec.note}</p>
          </div>
        ))}
      </div>
      <div className="mt-10 p-6 rounded-lg border border-[var(--border-red)] bg-[var(--red-glow)] flex flex-wrap items-center justify-between gap-4">
        <div><p className="font-display font-bold text-white">Not sure about your file?</p>
          <p className="text-[var(--text-muted)] text-sm mt-1">Send it to us — we'll check it free before printing anything.</p>
        </div>
        <a href="https://wa.me/94763425409?text=Hi%2C+I+want+you+to+check+my+design+file+before+ordering!" target="_blank" rel="noopener noreferrer" className="btn-primary shrink-0">💬 Send File on WhatsApp</a>
      </div>
    </div>
  )
}
