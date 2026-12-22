'use client'

import { useState } from 'react'
import { Link } from '@/i18n/navigation'

type Item = { href: string; label: string }

export function MobileNav({ items, label }: { items: Item[]; label: string }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-label={label}
        onClick={() => setOpen(!open)}
        className="rounded border border-stone-300 px-3 py-1 text-sm"
      >
        {open ? '✕' : '☰'}
      </button>

      {open && (
        <nav className="absolute left-0 right-0 top-full border-b border-stone-200 bg-white px-4 py-4 shadow-sm">
          <ul className="space-y-3">
            {items.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block py-1"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  )
}