"use client"
import { useState } from "react"
import Link from "next/link"

export function AnnouncementBar() {
  const [open, setOpen] = useState(true)
  if (!open) return null
  return (
    <div className="bg-[var(--red)] text-white text-xs font-medium py-2 px-4 text-center relative">
      <span>
        🇱🇰 Islandwide Delivery &nbsp;·&nbsp; 💵 Cash on Delivery Available &nbsp;·&nbsp;{" "}
        <Link href="/faq" className="underline underline-offset-2 hover:no-underline">Learn more</Link>
      </span>
      <button
        onClick={() => setOpen(false)}
        className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 flex items-center justify-center opacity-70 hover:opacity-100"
        aria-label="Close"
      >
        ✕
      </button>
    </div>
  )
}
