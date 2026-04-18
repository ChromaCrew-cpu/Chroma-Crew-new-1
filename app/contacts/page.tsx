"use client"
import { useState } from "react"

export default function ContactsPage() {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" })
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement|HTMLTextAreaElement|HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }))

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <div className="container section max-w-4xl mx-auto">
      <div className="mb-10">
        <span className="tag mb-3">Get in touch</span>
        <h1 className="font-display font-black text-white text-5xl md:text-6xl mt-3">CONTACT US</h1>
        <p className="text-[var(--text-muted)] mt-3">We're real people — reach out any time and we'll get back to you.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Info */}
        <div className="space-y-6">
          <div className="card p-6 space-y-5">
            {[
              { icon: "💬", label: "WhatsApp (Fastest)", val: "076 342 5409", href: "https://wa.me/94763425409?text=Hi%2C+I%27m+contacting+ChromaCrew!" },
              { icon: "📞", label: "Phone", val: "075 129 7637", href: "tel:+94751297637" },
              { icon: "📧", label: "Email", val: "abiesivan@gmail.com", href: "mailto:abiesivan@gmail.com" },
              { icon: "📍", label: "Location", val: "115 2nd Lane, Mt Lavinia, Colombo", href: null },
            ].map((item) => (
              <div key={item.label} className="flex items-start gap-4">
                <span className="text-2xl shrink-0">{item.icon}</span>
                <div>
                  <p className="text-[var(--text-dim)] text-xs uppercase tracking-wider">{item.label}</p>
                  {item.href ? (
                    <a href={item.href} target={item.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer"
                      className="text-white hover:text-[var(--red)] transition-colors font-medium">{item.val}</a>
                  ) : (
                    <p className="text-white font-medium">{item.val}</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="card p-5 space-y-2">
            <p className="font-display font-bold text-white">⏰ RESPONSE TIMES</p>
            <p className="text-[var(--text-muted)] text-sm">WhatsApp: usually within a few hours</p>
            <p className="text-[var(--text-muted)] text-sm">Email: within 24 hours</p>
            <p className="text-[var(--text-muted)] text-sm">We're an online-only business — no walk-in shop.</p>
          </div>

          <a
            href="https://wa.me/94763425409?text=Hi%2C+I%27m+interested+in+ordering+from+ChromaCrew!"
            target="_blank" rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full py-4 rounded border border-green-600/40 bg-green-600/10 text-green-400 font-display font-bold text-base hover:bg-green-600/20 transition-colors"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            Chat on WhatsApp — Fastest Response
          </a>
        </div>

        {/* Form */}
        <div className="card p-6">
          {sent ? (
            <div className="text-center py-10 space-y-4">
              <div className="text-5xl">✅</div>
              <h2 className="font-display font-bold text-white text-2xl">MESSAGE SENT!</h2>
              <p className="text-[var(--text-muted)] text-sm">We'll get back to you soon. For fastest response, WhatsApp us directly.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h2 className="font-display font-bold text-white text-xl mb-5">SEND A MESSAGE</h2>
              <div>
                <label className="block text-[var(--text-muted)] text-xs mb-1.5">Your Name *</label>
                <input required value={form.name} onChange={set("name")} placeholder="Your name" className="input-field" />
              </div>
              <div>
                <label className="block text-[var(--text-muted)] text-xs mb-1.5">Email Address</label>
                <input type="email" value={form.email} onChange={set("email")} placeholder="email@example.com" className="input-field" />
              </div>
              <div>
                <label className="block text-[var(--text-muted)] text-xs mb-1.5">Subject *</label>
                <select required value={form.subject} onChange={set("subject")} className="input-field">
                  <option value="">Select a topic</option>
                  <option>Place an order</option>
                  <option>Custom design enquiry</option>
                  <option>Order status</option>
                  <option>File requirements</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label className="block text-[var(--text-muted)] text-xs mb-1.5">Message *</label>
                <textarea required value={form.message} onChange={set("message")} rows={4} placeholder="Your message..." className="input-field resize-none" />
              </div>
              <button type="submit" className="btn-primary w-full">Send Message</button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
