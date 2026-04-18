export default function TermsPage() {
  return (
    <div className="container section max-w-2xl mx-auto space-y-8">
      <h1 className="font-display font-black text-white text-5xl">TERMS OF SERVICE</h1>
      <p className="text-[var(--text-muted)] text-sm">Last updated: April 2025</p>
      {[
        { t: "Orders", c: "All products are made to order. By placing an order you confirm that the details you provide (size, colour, design file) are correct. We will contact you via WhatsApp to confirm before printing begins." },
        { t: "Payment", c: "We accept Cash on Delivery (COD) and Bank Transfer. For Bank Transfer orders, payment must be completed before dispatch. COD payment is collected upon delivery." },
        { t: "Custom Designs", c: "By uploading a design, you confirm that you own the rights to that artwork or have permission to use it. ChromaCrew is not responsible for copyright infringement caused by customer-submitted artwork." },
        { t: "Cancellations & Refunds", c: "Orders may be cancelled before printing begins. Once printing has started, cancellations are not accepted. Defective prints will be reprinted or refunded at our discretion, subject to photo evidence submitted within 7 days of delivery." },
        { t: "Delivery", c: "We deliver island-wide in Sri Lanka. Delivery timelines are estimates and may vary. ChromaCrew is not liable for delays caused by courier services." },
        { t: "Changes", c: "We reserve the right to update these terms at any time. Continued use of our website constitutes acceptance of the current terms." },
      ].map((s) => (
        <div key={s.t} className="card p-5">
          <h2 className="font-display font-bold text-white mb-2">{s.t}</h2>
          <p className="text-[var(--text-muted)] text-sm leading-relaxed">{s.c}</p>
        </div>
      ))}
    </div>
  )
}
