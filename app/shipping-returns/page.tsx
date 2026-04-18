import Link from "next/link"
export default function ShippingReturnsPage() {
  return (
    <div className="container section max-w-3xl mx-auto space-y-8">
      <div><span className="tag mb-3">Delivery</span><h1 className="font-display font-black text-white text-5xl mt-3">SHIPPING & RETURNS</h1></div>
      {[
        { t: "Turnaround Time", c: "Most orders are processed and dispatched within 3–5 business days after your file is approved. We will notify you via WhatsApp when your order ships." },
        { t: "Where We Deliver", c: "We deliver island-wide across Sri Lanka. We are an online-only business — there is no physical walk-in shop." },
        { t: "Delivery Charges", c: "Shipping costs are calculated at checkout based on your district. We'll confirm the exact amount when we process your order." },
        { t: "File Issues", c: "If your file doesn't meet our print requirements, we'll pause your order and contact you with clear instructions. No print happens until you approve." },
        { t: "Damaged or Wrong Orders", c: "Contact us within 7 days of delivery with photos. If there's a print defect on our end, we'll reprint or refund. We can't cover issues caused by files you approved." },
        { t: "Cancellations", c: "Cancel before printing starts — contact us ASAP via WhatsApp. Once printing has started, we cannot cancel or refund." },
      ].map((s) => (
        <div key={s.t} className="card p-5">
          <h2 className="font-display font-bold text-[var(--red)] mb-2">{s.t}</h2>
          <p className="text-[var(--text-muted)] text-sm leading-relaxed">{s.c}</p>
        </div>
      ))}
      <div className="text-center space-y-3">
        <p className="text-[var(--text-muted)]">Questions about your order?</p>
        <a href="https://wa.me/94763425409" target="_blank" rel="noopener noreferrer" className="btn-primary inline-flex">💬 WhatsApp Us</a>
      </div>
    </div>
  )
}
