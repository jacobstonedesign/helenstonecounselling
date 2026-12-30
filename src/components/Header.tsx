"use client";

import { useState } from "react";
import Link from "next/link";
import { nav } from "@/lib/site-content";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-cream/90 backdrop-blur border-b border-sage-light">
      <div className="mx-auto max-w-7xl px-6 flex items-center h-20 gap-10">
        <Link href="/#home" className="font-serif text-xl text-sage-dark shrink-0">
          Helen Stone <span className="text-base text-sage-dark/80">Counselling</span>
        </Link>

        <nav className="hidden xl:flex items-center gap-6 flex-1 justify-end">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-foreground/80 hover:text-sage-dark transition-colors whitespace-nowrap"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          aria-label="Toggle menu"
          className="xl:hidden ml-auto text-sage-dark"
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <nav className="xl:hidden border-t border-sage-light bg-cream px-6 py-4 flex flex-col gap-4">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="text-sm text-foreground/80 hover:text-sage-dark"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
