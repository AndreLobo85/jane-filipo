import Link from "next/link";
import Section from "@/components/Section";
import { brand, memberships } from "@/lib/content";

export const metadata = {
  title: "Comunidade Jane Felipo — Pertencer é o próximo nível",
  description:
    "Uma rede internacional privada de mulheres ambiciosas. Encontros íntimos, retiros imersivos e conteúdo exclusivo apenas para membros activos.",
};

const events = [
  {
    date: "20 · 23 Maio",
    city: "Lisboa",
    title: "Atelier Spring",
    blurb: "Três dias presenciais com Jane: trabalho em pequena escala sobre marca, posicionamento e estratégia 2026.",
  },
  {
    date: "18 · 21 Junho",
    city: "Algarve",
    title: "Retiro Legacy",
    blurb: "Retiro internacional de imersão profunda. Vagas extremamente limitadas, exclusivo a membros Legacy.",
  },
  {
    date: "Setembro",
    city: "São Paulo",
    title: "Encontro Inner Circle BR",
    blurb: "Jantar privado e sessão de mentoria colectiva entre membros do Brasil e convidadas.",
  },
];

export default function ComunidadePage() {
  return (
    <>
      <Section className="pt-16 lg:pt-24 pb-20">
        <div className="grid lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-7">
            <p className="rule">Comunidade</p>
            <h1 className="font-display text-[3rem] lg:text-[5.5rem] leading-[1] mt-7">
              Pertencer é
              <br />
              <span className="italic text-gold-deep">o próximo nível.</span>
            </h1>
          </div>
          <div className="lg:col-span-5">
            <p className="text-lg text-ink/70 leading-relaxed">
              Uma rede internacional privada de mulheres que constroem marca, factura
              e legado. Crescemos mais quando crescemos juntas — e este é o espaço
              onde isso acontece.
            </p>
          </div>
        </div>
      </Section>

      {/* MEMBERSHIPS */}
      <Section className="pb-24 lg:pb-32">
        <div className="grid lg:grid-cols-3 gap-6">
          {memberships.map((m) => (
            <article
              key={m.title}
              className={`p-10 flex flex-col gap-6 border ${
                m.featured
                  ? "bg-ink text-ivory border-gold"
                  : "bg-paper border-line"
              }`}
            >
              <div className="flex items-center justify-between">
                <h2 className={`font-display text-3xl ${m.featured ? "text-ivory" : "text-ink"}`}>{m.title}</h2>
                {m.featured && (
                  <span className="px-3 py-1 text-[10px] uppercase tracking-[0.3em] bg-gold text-ink rounded-full">
                    Mais escolhido
                  </span>
                )}
              </div>
              <div className="flex items-baseline gap-2">
                <span className={`font-display text-5xl ${m.featured ? "text-gold-soft" : "text-gold-deep"}`}>{m.price}</span>
                <span className={`text-sm ${m.featured ? "text-ivory/60" : "text-ink/60"}`}>{m.period}</span>
              </div>
              <p className={`${m.featured ? "text-ivory/70" : "text-ink/70"} leading-relaxed`}>
                {m.description}
              </p>
              <ul className="space-y-3 flex-1">
                {m.perks.map((p) => (
                  <li key={p} className="flex gap-3">
                    <span className={`mt-2 h-px w-3 flex-shrink-0 ${m.featured ? "bg-gold-soft" : "bg-gold"}`} />
                    <span className={m.featured ? "text-ivory/85" : "text-ink/85"}>{p}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/contacto"
                className={m.featured ? "btn-gold justify-center" : "btn-ghost justify-center"}
              >
                Entrar para a lista
              </Link>
            </article>
          ))}
        </div>
      </Section>

      {/* EVENTS */}
      <section className="bg-ivory py-24 lg:py-32">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div>
              <p className="rule">Agenda</p>
              <h2 className="font-display text-5xl lg:text-6xl mt-6 leading-tight">
                Eventos <span className="italic text-gold-deep">presenciais</span>
              </h2>
            </div>
            <a href={brand.instagram} target="_blank" rel="noreferrer" className="link-line self-start lg:self-end">Acompanhar no Instagram</a>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {events.map((e) => (
              <article key={e.title} className="border border-line bg-paper p-8 flex flex-col gap-3 hover:border-gold transition-colors">
                <p className="eyebrow">{e.date} · {e.city}</p>
                <h3 className="font-display text-2xl text-ink">{e.title}</h3>
                <p className="text-ink/70 leading-relaxed flex-1">{e.blurb}</p>
                <Link href="/contacto" className="link-line mt-3">Reservar lugar</Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* MANIFESTO */}
      <Section className="py-24 lg:py-32 text-center">
        <p className="font-display italic text-3xl lg:text-5xl text-ink leading-tight max-w-4xl mx-auto">
          “A comunidade é selecionada. A intenção é cuidar de quem decide
          construir <span className="text-gold-deep">algo maior do que si</span> — sem competição
          e sem pressa.”
        </p>
        <p className="mt-8 eyebrow">Manifesto · Jane Felipo</p>
      </Section>
    </>
  );
}
