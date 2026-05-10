import Link from "next/link";
import Section from "@/components/Section";
import { brand, timeline } from "@/lib/content";

export const metadata = {
  title: "Sobre Jane Felipo — Da especialista à fundadora",
  description:
    "A trajectória de Jane Felipo, da estética avançada à fundadora de uma plataforma global que une beleza, consultoria, formação e comunidade.",
};

const values = [
  {
    title: "Excelência",
    blurb: "Padrão elevado em cada detalhe. Sem atalhos, sem aproximações.",
  },
  {
    title: "Autenticidade",
    blurb: "Autenticidade como força e diferencial absoluto da marca.",
  },
  {
    title: "Pertencimento",
    blurb: "Crescer juntos, num espaço seguro de mulheres que se elevam.",
  },
  {
    title: "Legado",
    blurb: "Cada decisão é tomada com vista no impacto que fica para depois.",
  },
];

export default function SobrePage() {
  return (
    <>
      <Section className="pt-16 lg:pt-24 pb-20">
        <div className="grid lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-7">
            <p className="rule">Sobre</p>
            <h1 className="font-display text-[3rem] lg:text-[5.5rem] leading-[1] mt-7">
              Da especialista
              <br />
              <span className="italic text-gold-deep">à fundadora.</span>
            </h1>
          </div>
          <div className="lg:col-span-5">
            <p className="text-lg text-ink/70 leading-relaxed">
              Jane Felipo é uma empreendedora com actuação internacional. Construiu uma
              presença sólida baseada em excelência técnica, visão artística e uma
              filosofia clara: cada pessoa que elevamos eleva comunidades inteiras.
            </p>
          </div>
        </div>
      </Section>

      {/* PORTRAIT BAND */}
      <section className="relative h-[60vh] min-h-[420px] overflow-hidden bg-ink">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a1730] via-[#1a2649] to-[#0a1730]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,_rgba(201,169,107,0.4),_transparent_55%)]" />
        <div className="absolute inset-0 flex items-center">
          <div className="mx-auto max-w-[1320px] w-full px-6 lg:px-10">
            <p className="font-display italic text-gold-soft text-3xl lg:text-5xl max-w-3xl leading-tight">
              “Construir uma referência internacional que conecta pessoas, marcas e impacto real.”
            </p>
            <p className="mt-6 eyebrow text-gold">Visão · Jane Felipo</p>
          </div>
        </div>
      </section>

      {/* MISSION + VISION */}
      <Section className="py-24 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-px bg-line">
          <div className="bg-paper p-10 lg:p-14">
            <p className="eyebrow">Missão</p>
            <h2 className="font-display text-4xl lg:text-5xl mt-5 leading-tight">
              Ser ponte entre desenvolvimento individual e impacto colectivo.
            </h2>
            <p className="mt-6 text-ink/70 leading-relaxed">
              Combinamos técnica de excelência, visão de negócio e sensibilidade humana
              para que cada cliente, mentee ou aluna saia mais inteira do que entrou.
            </p>
          </div>
          <div className="bg-ivory p-10 lg:p-14">
            <p className="eyebrow">Visão</p>
            <h2 className="font-display text-4xl lg:text-5xl mt-5 leading-tight">
              Uma nova geração de liderança feminina global.
            </h2>
            <p className="mt-6 text-ink/70 leading-relaxed">
              Jane Felipo representa uma nova geração de mulheres que constroem marcas
              relevantes, escaláveis e com propósito — entre Brasil, Portugal, África e
              novos mercados emergentes.
            </p>
          </div>
        </div>
      </Section>

      {/* VALUES */}
      <Section className="pb-24 lg:pb-32">
        <p className="rule">O que nos guia</p>
        <h2 className="font-display text-5xl lg:text-6xl mt-6 leading-tight max-w-3xl">
          Quatro princípios <span className="italic text-gold-deep">não-negociáveis</span>.
        </h2>
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((v, i) => (
            <div key={v.title} className="border border-line p-8 hover:border-gold transition-colors">
              <span className="font-display text-gold-deep text-3xl">0{i + 1}</span>
              <h3 className="font-display text-2xl mt-4">{v.title}</h3>
              <p className="mt-3 text-ink/70 leading-relaxed">{v.blurb}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* TIMELINE */}
      <section className="bg-ivory py-24 lg:py-32">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
          <p className="rule">Linha do tempo</p>
          <h2 className="font-display text-5xl lg:text-6xl mt-6 leading-tight max-w-3xl">
            Onze anos de <span className="italic text-gold-deep">construção contínua</span>.
          </h2>

          <ol className="mt-16 grid md:grid-cols-2 lg:grid-cols-5 gap-6">
            {timeline.map((t) => (
              <li key={t.year} className="bg-paper border border-line p-7 flex flex-col gap-3">
                <p className="font-display italic text-gold-deep text-4xl">{t.year}</p>
                <h3 className="font-display text-xl text-ink">{t.title}</h3>
                <p className="text-sm text-ink/70 leading-relaxed">{t.blurb}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* PRESENCE */}
      <Section className="py-24 lg:py-32">
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <p className="rule">Presença</p>
            <h2 className="font-display text-5xl lg:text-6xl mt-6 leading-tight">
              Onde a marca <span className="italic text-gold-deep">acontece</span>.
            </h2>
            <p className="mt-8 text-ink/70 leading-relaxed">
              Atendimentos, formações, mentorias e eventos imersivos espalhados por
              vários continentes — sempre com o mesmo cuidado e padrão de execução.
            </p>
            <Link href="/contacto" className="btn-primary mt-10">Falar com a equipa</Link>
          </div>
          <div className="lg:col-span-7 grid grid-cols-2 gap-px bg-line">
            {brand.regions.map((r) => (
              <div key={r} className="bg-paper p-8 flex items-center justify-between">
                <span className="font-display text-2xl">{r}</span>
                <span className="h-px w-10 bg-gold" />
              </div>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
