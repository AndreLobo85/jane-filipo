import Link from "next/link";
import Section from "@/components/Section";
import { brand, procedures } from "@/lib/content";

export const metadata = {
  title: "Beauty Studio — Procedimentos premium",
  description:
    "Micropigmentação de sobrancelhas e lábios, remoção segura, clareamento íntimo, microneedling e mais. Procedimentos premium executados com protocolos certificados.",
};

const categories = [
  "Sobrancelhas",
  "Lábios",
  "Pele",
  "Íntimo",
  "Capilar",
  "Remoção",
] as const;

export default function BelezaPage() {
  return (
    <>
      <Section className="pt-16 lg:pt-24 pb-20">
        <div className="grid lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-7">
            <p className="rule">Beauty Studio</p>
            <h1 className="font-display text-[3rem] lg:text-[5.5rem] leading-[1] mt-7">
              Procedimentos
              <br />
              <span className="italic text-gold-deep">premium</span>.
            </h1>
          </div>
          <div className="lg:col-span-5">
            <p className="text-lg text-ink/70 leading-relaxed">
              Cada protocolo é executado por profissional certificada internacionalmente,
              com pigmentos premium, materiais descartáveis e ambiente totalmente
              reservado. Resultado natural, duradouro e seguro.
            </p>
          </div>
        </div>
      </Section>

      {/* CATEGORY CHIPS */}
      <Section className="pb-12">
        <div className="flex flex-wrap gap-3">
          {categories.map((c) => (
            <a key={c} href={`#cat-${c}`} className="px-5 py-2 border border-line rounded-full text-xs uppercase tracking-[0.2em] text-ink/70 hover:border-gold hover:text-gold-deep transition-colors">
              {c}
            </a>
          ))}
        </div>
      </Section>

      {/* PROCEDURES */}
      <Section className="pb-24 lg:pb-32">
        <div className="grid md:grid-cols-2 gap-6">
          {procedures.map((p, i) => (
            <article
              key={p.slug}
              id={p.slug}
              className="service-card relative p-8 lg:p-10 flex flex-col gap-5"
            >
              <div className="flex items-center justify-between">
                <span id={`cat-${p.category}`} className="eyebrow">{p.category}</span>
                <span className="text-xs uppercase tracking-[0.2em] text-ink/50">{p.duration}</span>
              </div>
              <h2 className="font-display text-3xl lg:text-4xl text-ink">{p.name}</h2>
              <p className="text-gold-deep italic">{p.promise}</p>
              <p className="text-ink/70 leading-relaxed">{p.description}</p>
              <div className="mt-2 flex gap-3">
                <a href={brand.whatsapp} target="_blank" rel="noreferrer" className="btn-gold">
                  Marcar
                </a>
                <Link href="/contacto" className="btn-ghost">Saber mais</Link>
              </div>
              <span className="absolute top-6 right-6 font-display text-5xl text-gold/30 leading-none">
                {String(i + 1).padStart(2, "0")}
              </span>
            </article>
          ))}
        </div>
      </Section>

      {/* PROTOCOLS BAR */}
      <section className="bg-ink text-ivory py-20">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-10 grid lg:grid-cols-3 gap-10">
          {[
            {
              title: "Protocolos certificados",
              text: "Todas as técnicas seguem protocolos validados internacionalmente, com material esterilizado e descartável.",
            },
            {
              title: "Pigmentos premium",
              text: "Trabalhamos exclusivamente com pigmentos orgânicos de origem certificada e aprovados em mercados europeu e americano.",
            },
            {
              title: "Atendimento privado",
              text: "Cada sessão é privada, sem cruzamento entre clientes. Discrição e conforto absolutos.",
            },
          ].map((b) => (
            <div key={b.title}>
              <p className="eyebrow text-gold">Padrão</p>
              <h3 className="font-display text-2xl lg:text-3xl mt-4">{b.title}</h3>
              <p className="mt-3 text-ivory/70 leading-relaxed">{b.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <Section className="py-24 lg:py-32 text-center">
        <p className="rule justify-center" style={{ justifyContent: "center" }}>Próximo passo</p>
        <h2 className="font-display text-5xl lg:text-7xl mt-6 leading-tight max-w-4xl mx-auto">
          Reserve a sua sessão de
          <br />
          <span className="italic text-gold-deep">diagnóstico personalizado</span>.
        </h2>
        <p className="mt-6 max-w-2xl mx-auto text-ink/70 leading-relaxed">
          Cada plano de procedimentos começa com uma conversa franca sobre o que faz sentido
          para si — agora e a longo prazo.
        </p>
        <div className="mt-10 flex flex-wrap gap-4 justify-center">
          <Link href="/contacto" className="btn-primary">Marcar diagnóstico</Link>
          <a href={brand.whatsapp} target="_blank" rel="noreferrer" className="btn-ghost">
            WhatsApp directo
          </a>
        </div>
      </Section>
    </>
  );
}
