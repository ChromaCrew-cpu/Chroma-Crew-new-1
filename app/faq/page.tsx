import Link from "next/link"

const faqs = [
  { q: "What is DTF printing?", a: "Direct-to-Film (DTF) transfers your design onto a special film using adhesive powder, then heat-pressed onto fabric. Works on any colour garment, produces vibrant prints with a soft feel." },
  { q: "Do I need to create an account to order?", a: "No. You can place an order as a guest — no account needed. Simply fill in your delivery details at checkout." },
  { q: "What payment methods do you accept?", a: "Cash on Delivery (pay when your order arrives) and Bank Transfer. We do not accept card payments at this time." },
  { q: "Where do you deliver?", a: "We deliver island-wide across Sri Lanka. There is no physical shop — all orders are placed online." },
  { q: "How long does delivery take?", a: "Most orders are made and dispatched within 3–5 business days after your file is approved. We'll keep you updated via WhatsApp." },
  { q: "What file format do you need for custom prints?", a: "PNG at 300 DPI with transparent background is ideal. We also accept PDF and SVG. Send us your file and we'll check it free before printing anything." },
  { q: "Is there a minimum order quantity?", a: "No minimum. You can order just one piece. Volume discounts apply automatically when you order 5+ items." },
  { q: "What if my print comes out wrong?", a: "Contact us within 7 days of delivery with photos. If there's a defect on our end, we will reprint or refund. We can't cover issues from files you approved." },
  { q: "Can I see a preview before printing?", a: "Yes — on the Custom Design page you can preview how your design sits on the shirt. For complex artwork, we'll send a digital proof via WhatsApp before printing." },
  { q: "How do I wash my DTF t-shirt?", a: "Turn inside out, cold wash, mild detergent, no bleach. Tumble dry low or hang dry. Wait 24 hours after receiving before first wash." },
]

export default function FaqPage() {
  return (
    <div className="container section max-w-3xl mx-auto">
      <div className="mb-10">
        <span className="tag mb-3">Help</span>
        <h1 className="font-display font-black text-white text-5xl md:text-6xl mt-3">FAQ</h1>
        <p className="text-[var(--text-muted)] mt-3">Everything you need to know before placing your first order.</p>
      </div>
      <div className="space-y-4">
        {faqs.map((item) => (
          <div key={item.q} className="card p-5">
            <h2 className="font-display font-bold text-white text-base mb-2">{item.q}</h2>
            <p className="text-[var(--text-muted)] text-sm leading-relaxed">{item.a}</p>
          </div>
        ))}
      </div>
      <div className="mt-10 p-6 rounded-lg border border-[var(--border-red)] bg-[var(--red-glow)] text-center space-y-3">
        <p className="text-white font-semibold">Still have a question?</p>
        <div className="flex flex-wrap justify-center gap-3">
          <a href="https://wa.me/94763425409" target="_blank" rel="noopener noreferrer" className="btn-primary bg-green-600 hover:bg-green-700">💬 WhatsApp Us</a>
          <Link href="/contacts" className="btn-outline">Contact Page</Link>
        </div>
      </div>
    </div>
  )
}
