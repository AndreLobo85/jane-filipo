"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { nav, brand } from "@/lib/content";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-paper/85 backdrop-blur-md border-b border-line"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-[1320px] items-center justify-between px-6 py-5 lg:px-10">
        <Link href="/" className="flex items-baseline gap-3 group">
          <span className="font-display text-2xl tracking-tight text-ink">
            Jane <span className="text-gold-deep italic">Felipo</span>
          </span>
          <span className="hidden md:inline text-[10px] uppercase tracking-[0.32em] text-gold-deep">
            est. 2014
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          {nav.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative text-sm tracking-wide transition-colors ${
                  active ? "text-gold-deep" : "text-ink hover:text-gold-deep"
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute -bottom-2 left-0 right-0 mx-auto h-px w-6 bg-gold" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <a
            href={brand.whatsapp}
            target="_blank"
            rel="noreferrer"
            className="btn-primary"
          >
            Marcar
          </a>
        </div>

        <button
          aria-label="Abrir menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden flex flex-col gap-1.5 p-2"
        >
          <span
            className={`block h-px w-6 bg-ink transition-all ${
              open ? "translate-y-[5px] rotate-45" : ""
            }`}
          />
          <span className={`block h-px w-6 bg-ink transition-all ${open ? "opacity-0" : ""}`} />
          <span
            className={`block h-px w-6 bg-ink transition-all ${
              open ? "-translate-y-[5px] -rotate-45" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile drawer */}
      <div
        className={`lg:hidden overflow-hidden transition-[max-height] duration-500 ease-out ${
          open ? "max-h-[640px]" : "max-h-0"
        }`}
      >
        <div className="border-t border-line bg-paper px-6 py-8">
          <ul className="flex flex-col gap-5">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="font-display text-3xl text-ink hover:text-gold-deep transition-colors"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col gap-3">
            <a href={brand.whatsapp} target="_blank" rel="noreferrer" className="btn-primary justify-center">
              Marcar consulta
            </a>
            <a href={`mailto:${brand.email}`} className="btn-ghost justify-center">
              {brand.email}
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
