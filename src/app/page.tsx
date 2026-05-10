import Link from "next/link";
import Section from "@/components/Section";
import {
  brand,
  pillars,
  procedures,
  testimonials,
  timeline,
} from "@/lib/content";

export default function Home() {
  const featured = procedures.slice(0, 4);

  return (
    <>
      {/* HERO */}
      <Section className="pt-16 lg:pt-24 pb-24 lg:pb-32">
        <div className="grid lg:grid-cols-12 gap-12 items-end">
          <div className="lg:col-span-7 fade-up">
            <p className="rule">Plataforma global · est. 2014</p>
            <h1 className="font-display text-[3.4rem] sm:text-[4.5rem] lg:text-[6rem] leading-[0.95] mt-7 text-ink">
              Beleza,
              <br />
              <span className="italic text-gold-deep">consultoria</span>
              <br />& comunidade.
            </h1>
            <p className="mt-8 max-w-xl text-lg text-ink/70 leading-relaxed">
              {brand.shortBio}
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link href="/beleza" className="btn-primary">
                Procedimentos premium
              </Link>
              <Link href="/comunidade" className="btn-ghost">
                Entrar na comunidade
              </Link>
            </div>

            <div className="mt-12 grid grid-cols-3 max-w-md gap-6">
              <Stat label="Anos de prática" value="11+" />
              <Stat label="Países atendidos" value="14" />
              <Stat label="Mulheres formadas" value="900+" />
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2px] border border-line">
              {/* Editorial gradient portrait placeholder */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#1a2649] via-[#2a3a66] to-[#0a1730]" />
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(201,169,107,0.35),_transparent_60%)]" />
              <div className="absolute -bottom-px left-0 right-0 h-32 bg-gradient-to-t from-paper to-transparent" />
              <div className="absolute inset-0 flex items-end p-8">
                <div>
                  <p className="font-display italic text-gold-soft text-2xl">
                    “Cada pessoa que elevamos eleva comunidades inteiras.”
                  </p>
                  <p className="mt-4 text-xs uppercase tracking-[0.3em] text-gold-soft/80">
                    Jane Felipo · Fundadora
                  </p>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-6 -left-6 hidden lg:flex flex-col gap-1 bg-paper border border-gold/40 px-5 py-4">
              <span className="eyebrow">Atende</span>
              <span className="font-display text-2xl text-ink">{brand.regions[0]} · {brand.regions[1]} · {brand.regions[2]}</span>
            </div>
          </div>
        </div>
      </Section>

      {/* MARQUEE */}
      <div className="border-y border-line bg-ivory/60 py-6 overflow-hidden">
        <div className="marquee text-gold-deep font-display italic text-2xl whitespace-nowrap">
          {[...Array(2)].flatMap((_, i) =>
            ["Lisboa", "São Paulo", "Madrid", "Dubai", "Luanda", "Miami", "Paris", "Cabo Verde"].map((c) => (
              <span key={`${c}-${i}`} className="flex items-center gap-12">
                {c} <span className="text-gold/50">✦</span>
              </span>
            ))
          )}
        </div>
      </div>

      {/* PILLARS */}
      <Section className="py-24 lg:py-32">
        <div className="grid lg:grid-cols-12 gap-12 mb-16">
          <div className="lg:col-span-5">
            <p className="rule">O ecossistema</p>
            <h2 className="font-display text-5xl lg:text-6xl mt-6 leading-tight">
              Quatro pilares.
              <br />
              <span className="italic text-gold-deep">Um propósito.</span>
            </h2>
          </div>
          <div className="lg:col-span-6 lg:col-start-7 self-end">
            <p className="text-lg text-ink/70 leading-relaxed">
              A trajectória de Jane Felipo é marcada por transformação constante. O que começou
              como vocação pela estética avançada evoluiu para um ecossistema completo de beleza,
              negócios, conhecimento e pertencimento.
            </p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-line">
          {pillars.map((p) => (
            <Link
              key={p.number}
              href={p.href}
              className="bg-paper p-8 lg:p-10 flex flex-col gap-6 group hover:bg-ivory transition-colors"
            >
              <span className="font-display text-gold-deep text-4xl">{p.number}</span>
              <h3 className="font-display text-3xl text-ink group-hover:text-gold-deep transition-colors">
                {p.title}
              </h3>
              <p className="text-ink/70 leading-relaxed flex-1">{p.blurb}</p>
              <span className="link-line">Conhecer →</span>
            </Link>
          ))}
        </div>
      </Section>

      {/* FEATURED PROCEDURES */}
      <Section className="py-24 lg:py-32">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div>
            <p className="rule">Beauty Studio</p>
            <h2 className="font-display text-5xl lg:text-6xl mt-6 leading-tight">
              Procedimentos <span className="italic text-gold-deep">premium</span>
            </h2>
          </div>
          <Link href="/beleza" className="link-line self-start lg:self-end">Ver todos os procedimentos</Link>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {featured.map((p, i) => (
            <article key={p.slug} className="service-card p-8 lg:p-10 flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <span className="eyebrow">{p.category}</span>
                <span className="text-xs uppercase tracking-[0.2em] text-ink/50">{p.duration}</span>
              </div>
              <h3 className="font-display text-3xl lg:text-4xl text-ink">{p.name}</h3>
              <p className="text-gold-deep italic">{p.promise}</p>
              <p className="text-ink/70 leading-relaxed">{p.description}</p>
              <Link href={`/beleza#${p.slug}`} className="link-line mt-4">
                Detalhes & marcação
              </Link>
              <span className="absolute top-6 right-6 font-display text-5xl text-gold/30 leading-none">
                {String(i + 1).padStart(2, "0")}
              </span>
            </article>
          ))}
        </div>
      </Section>

      {/* JOURNEY TEASER */}
      <section className="bg-ink text-ivory py-24 lg:py-32 grain">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-10 grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <p className="rule text-gold-soft">A jornada</p>
            <h2 className="font-display text-5xl lg:text-6xl mt-6 leading-tight">
              Da especialista
              <br />
              <span className="italic text-gold-soft">à fundadora.</span>
            </h2>
            <p className="mt-8 text-ivory/70 leading-relaxed max-w-md">
              Onze anos a transformar rostos, carreiras e marcas. Hoje, uma plataforma
              multissectorial com presença entre Brasil, Portugal, África e novos
              mercados emergentes.
            </p>
            <Link href="/sobre" className="btn-gold mt-10">Ler a história completa</Link>
          </div>

          <ol className="lg:col-span-7 relative border-l border-gold/40 pl-8 space-y-10">
            {timeline.map((t) => (
              <li key={t.year} className="relative">
                <span className="absolute -left-[34px] top-2 h-2 w-2 rounded-full bg-gold" />
                <p className="font-display italic text-gold-soft text-3xl">{t.year}</p>
                <h3 className="mt-1 text-xl text-ivory">{t.title}</h3>
                <p className="mt-2 text-ivory/70 leading-relaxed">{t.blurb}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <Section className="py-24 lg:py-32">
        <p className="rule">Vozes</p>
        <h2 className="font-display text-5xl lg:text-6xl mt-6 leading-tight max-w-3xl">
          Mulheres que <span className="italic text-gold-deep">passaram pela mudança</span>.
        </h2>
        <div className="mt-16 grid md:grid-cols-3 gap-px bg-line">
          {testimonials.map((t) => (
            <figure key={t.name} className="bg-paper p-10 flex flex-col gap-6 hover:bg-ivory transition-colors">
              <span className="font-display text-6xl text-gold leading-none">“</span>
              <blockquote className="text-lg leading-relaxed text-ink/80 flex-1">
                {t.quote}
              </blockquote>
              <figcaption>
                <p className="font-display text-xl text-ink">{t.name}</p>
                <p className="text-xs uppercase tracking-[0.2em] text-gold-deep mt-1">{t.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </Section>

      {/* CTA STRIP */}
      <section className="bg-ivory border-y border-gold/30">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-10 py-20 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <p className="rule">Próximo passo</p>
            <h3 className="font-display text-4xl lg:text-5xl mt-6 leading-tight">
              Faça parte deste universo.
              <br />
              <span className="italic text-gold-deep">A equipa entra em contacto em até 48 horas.</span>
            </h3>
          </div>
          <div className="lg:col-span-5 flex flex-col gap-3">
            <Link href="/contacto" className="btn-primary justify-center">Marcar diagnóstico</Link>
            <a href={brand.whatsapp} target="_blank" rel="noreferrer" className="btn-ghost justify-center">
              Falar no WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="font-display text-4xl text-ink">{value}</p>
      <p className="text-xs uppercase tracking-[0.2em] text-gold-deep mt-1">{label}</p>
    </div>
  );
}
