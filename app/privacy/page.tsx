export default function PrivacyPage() {
  return (
    <div className="container section max-w-2xl mx-auto space-y-8">
      <h1 className="font-display font-black text-white text-5xl">PRIVACY POLICY</h1>
      <p className="text-[var(--text-muted)] text-sm">Last updated: April 2025</p>
      {[
        { t: "What We Collect", c: "We collect your name, phone number, email (optional), and delivery address when you place an order. This information is stored only in your browser's local storage — it does not leave your device unless you complete a checkout." },
        { t: "How We Use Your Data", c: "Your personal information is used only to process and deliver your order. We contact you via WhatsApp or phone to confirm orders and provide delivery updates." },
        { t: "Third Parties", c: "We do not sell, share, or transfer your personal data to any third parties. We do not use advertising tracking, analytics cookies, or third-party marketing tools." },
        { t: "Data Security", c: "Your data is stored locally in your browser. We do not operate a server-side database. Clearing your browser data will remove your stored information." },
        { t: "Contact", c: "For any privacy concerns, contact us at abiesivan@gmail.com or via WhatsApp at 076 342 5409." },
      ].map((s) => (
        <div key={s.t} className="card p-5">
          <h2 className="font-display font-bold text-white mb-2">{s.t}</h2>
          <p className="text-[var(--text-muted)] text-sm leading-relaxed">{s.c}</p>
        </div>
      ))}
    </div>
  )
}
