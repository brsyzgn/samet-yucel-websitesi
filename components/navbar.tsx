"use client";

import Image from "next/image";
import { useState } from "react";

const navLinks = [
  { href: "#anasayfa", label: "Ana Sayfa" },
  { href: "#yaklasimimiz", label: "Yaklaşımımız" },
  { href: "#misyon-vizyon", label: "Misyon & Vizyon" },
  { href: "#hizmetler", label: "Hizmetler" },
  { href: "#surec", label: "Süreç" },
  { href: "#hakkinda", label: "Hakkında" },
  { href: "#egitimler", label: "Eğitimler & Sertifikalar" },
  { href: "#iletisim", label: "İletişim" }
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#071A3D]/70 backdrop-blur-lg">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 py-2.5 sm:px-6 md:px-10 md:py-3">
        <a
          href="#anasayfa"
          className="flex min-w-0 flex-1 items-center gap-2 text-base font-semibold tracking-wide lg:flex-none lg:gap-3 lg:text-lg"
        >
          <Image
            src="/logo-live-v4.png"
            alt="Fzt. Samet Yücel logo"
            width={80}
            height={80}
            unoptimized
            className="h-12 w-12 shrink-0 object-contain sm:h-14 sm:w-14 lg:h-[4.5rem] lg:w-[4.5rem]"
          />
          <span className="min-w-0 leading-snug lg:whitespace-nowrap">Fzt. Samet Yücel</span>
        </a>
        <nav className="hidden items-center gap-3 lg:flex xl:gap-4">
          {navLinks.map((link) => (
            <div key={link.href} className="flex shrink-0 items-center gap-2 xl:gap-2.5">
              {link.label === "Ana Sayfa" ? (
                <div className="flex shrink-0 items-center gap-1.5">
                  <a
                    href="https://www.instagram.com/fztsametyucel?igsh=MWwwbDgxZDBnYTR0ag%3D%3D&utm_source=qr"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Instagram"
                    className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/25 text-[#DDE4F0] transition hover:bg-white/10 hover:text-white"
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
                      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
                      <circle cx="12" cy="12" r="4.2" />
                      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                    </svg>
                  </a>
                  <a
                    href="tel:+905550062696"
                    aria-label="Telefon"
                    className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/25 text-[#DDE4F0] transition hover:bg-white/10 hover:text-white"
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
                      <path d="M5 4h3l1.2 4-2 1.7a14.5 14.5 0 006.1 6.1L15 13l4 1.2v3a2 2 0 01-2.1 2A16.9 16.9 0 014.8 7.1 2 2 0 015 4z" />
                    </svg>
                  </a>
                </div>
              ) : null}
              <a
                href={link.href}
                className="whitespace-nowrap text-[0.8125rem] leading-none text-[#DDE4F0] transition hover:text-white xl:text-sm"
              >
                {link.label}
              </a>
            </div>
          ))}
          <a
            href="#iletisim"
            className="shrink-0 whitespace-nowrap rounded-full bg-white px-4 py-2 text-[0.8125rem] font-semibold text-[#071A3D] transition hover:scale-[1.02] xl:px-5 xl:py-2.5 xl:text-sm"
          >
            Randevu Al
          </a>
        </nav>
        <button
          type="button"
          className="inline-flex min-h-11 min-w-11 shrink-0 flex-col items-center justify-center gap-1.5 rounded-lg border border-transparent p-2 lg:hidden"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Menüyü kapat" : "Menüyü aç"}
        >
          <span className="h-0.5 w-6 bg-white" />
          <span className="h-0.5 w-6 bg-white" />
          <span className="h-0.5 w-6 bg-white" />
        </button>
      </div>
      {open ? (
        <div
          id="mobile-nav"
          className="max-h-[min(52vh,calc(100dvh-4.25rem))] overflow-y-auto overscroll-contain border-t border-white/10 bg-[#071A3D]/95 px-3 py-2 backdrop-blur-md sm:px-4 lg:hidden"
        >
          <div className="mx-auto flex max-w-md flex-col gap-0.5">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-2 py-2 text-sm leading-snug text-[#DDE4F0] transition hover:bg-white/5 hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#iletisim"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex min-h-10 w-full items-center justify-center rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#071A3D]"
            >
              Randevu Al
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
