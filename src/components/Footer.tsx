import Link from "next/link";
import { brand, nav } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="bg-ink text-ivory">
      <div className="mx-auto max-w-[1320px] px-6 lg:px-10 pt-24 pb-10">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow text-gold">Jane Felipo</p>
            <h3 className="font-display text-4xl md:text-5xl mt-4 leading-tight">
              Construir uma referência internacional <span className="italic text-gold-soft">que conecta pessoas</span>.
            </h3>
            <p className="mt-6 max-w-xl text-ivory/70 leading-relaxed">
              {brand.shortBio}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={brand.whatsapp} target="_blank" rel="noreferrer" className="btn-gold">
                Falar com a equipa
              </a>
              <a href={brand.instagram} target="_blank" rel="noreferrer" className="btn-ghost border-ivory/30 text-ivory hover:bg-ivory hover:text-ink">
                Instagram
              </a>
            </div>
          </div>

          <div className="lg:col-span-3">
            <p className="eyebrow text-gold">Universo</p>
            <ul className="mt-5 space-y-3">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-ivory/80 hover:text-gold transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <p className="eyebrow text-gold">Contacto</p>
            <ul className="mt-5 space-y-3 text-ivory/80">
              <li>
                <a href={`mailto:${brand.email}`} className="hover:text-gold transition-colors">
                  {brand.email}
                </a>
              </li>
              <li>
                <a href={`tel:${brand.phonePT.replace(/\s/g, "")}`} className="hover:text-gold transition-colors">
                  {brand.phonePT} <span className="text-gold-soft">· Portugal</span>
                </a>
              </li>
              <li>
                <a href={`tel:${brand.phoneBR.replace(/\s/g, "")}`} className="hover:text-gold transition-colors">
                  {brand.phoneBR} <span className="text-gold-soft">· Brasil</span>
                </a>
              </li>
            </ul>

            <p className="eyebrow text-gold mt-10">Onde estamos</p>
            <ul className="mt-5 space-y-2 text-ivory/80">
              {brand.cities.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-20 border-t border-ivory/15 pt-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <p className="text-xs uppercase tracking-[0.32em] text-ivory/50">
            © {new Date().getFullYear()} Jane Felipo · All rights reserved
          </p>
          <p className="text-xs uppercase tracking-[0.32em] text-ivory/50">
            {brand.languages.join("  ·  ")}
          </p>
        </div>
      </div>
    </footer>
  );
}
