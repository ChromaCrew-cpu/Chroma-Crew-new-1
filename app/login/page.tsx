"use client"
import { useState } from "react"
import { useStore } from "@/lib/store"
import { useRouter } from "next/navigation"
export default function LoginPage() {
  const { login } = useStore()
  const [name, setName] = useState("")
  const router = useRouter()
  return (
    <div className="container section max-w-sm mx-auto">
      <h1 className="font-display font-black text-white text-5xl mb-2">LOGIN</h1>
      <p className="text-[var(--text-muted)] text-sm mb-8">Save your name for a personalised experience. Orders are always saved in your browser — no password needed.</p>
      <div className="card p-6 space-y-4">
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" className="input-field" />
        <button onClick={() => { if (name.trim()) { login(name.trim()); router.push("/account") } }} className="btn-primary w-full">Save & Continue</button>
        <p className="text-center text-[var(--text-dim)] text-xs">No password needed · Data stays in your browser</p>
      </div>
    </div>
  )
}
