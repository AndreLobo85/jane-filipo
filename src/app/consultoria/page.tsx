import Link from "next/link";
import Section from "@/components/Section";
import { brand, consultingTracks } from "@/lib/content";

export const metadata = {
  title: "Consultoria & Mentoria executiva",
  description:
    "Mentoria 1:1, mentoria em grupo e consultoria de expansão internacional. Acompanhamento personalizado para acelerar carreira, marca e negócio.",
};

const phases = [
  {
    n: "01",
    title: "Diagnóstico",
    text: "Mapeamos o ponto de partida, recursos, posicionamento e bloqueios reais — sem rodeios.",
  },
  {
    n: "02",
    title: "Direção",
    text: "Definimos a tese estratégica de marca e negócio, com metas claras e marcos mensuráveis.",
  },
  {
    n: "03",
    title: "Execução",
    text: "Encontros sistemáticos, ferramentas e acesso à rede privada para acelerar resultados.",
  },
  {
    n: "04",
    title: "Escala",
    text: "Consolidação, internacionalização e construção de legado de longo prazo.",
  },
];

export default function ConsultoriaPage() {
  return (
    <>
      <Section className="pt-16 lg:pt-24 pb-20">
        <div className="grid lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-7">
            <p className="rule">Consultoria & Mentoria</p>
            <h1 className="font-display text-[3rem] lg:text-[5.5rem] leading-[1] mt-7">
              Acelerar carreira,
              <br />
              <span className="italic text-gold-deep">marca e negócio.</span>
            </h1>
          </div>
          <div className="lg:col-span-5">
            <p className="text-lg text-ink/70 leading-relaxed">
              Acompanhamento personalizado para mulheres de alto desempenho que querem
              clareza, estratégia e resultados concretos. Trabalhamos com fundadoras,
              gestoras e profissionais técnicas em transição.
            </p>
          </div>
        </div>
      </Section>

      {/* TRACKS */}
      <Section className="pb-24 lg:pb-32">
        <div className="grid lg:grid-cols-3 gap-px bg-line">
          {consultingTracks.map((t, i) => (
            <article key={t.title} className="bg-paper p-10 flex flex-col gap-5 hover:bg-ivory transition-colors">
              <span className="font-display text-gold-deep text-3xl">0{i + 1}</span>
              <h2 className="font-display text-3xl text-ink">{t.title}</h2>
              <p className="eyebrow">{t.format}</p>
              <p className="text-ink/70 leading-relaxed">{t.audience}</p>
              <ul className="mt-2 space-y-2">
                {t.outcomes.map((o) => (
                  <li key={o} className="flex gap-3 text-ink/80">
                    <span className="mt-2 h-px w-3 bg-gold flex-shrink-0" />
                    {o}
                  </li>
                ))}
              </ul>
              <Link href="/contacto" className="link-line mt-6">Agendar conversa</Link>
            </article>
          ))}
        </div>
      </Section>

      {/* PROCESS */}
      <section className="bg-ivory py-24 lg:py-32">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
          <p className="rule">Processo</p>
          <h2 className="font-display text-5xl lg:text-6xl mt-6 leading-tight max-w-3xl">
            Um método claro,
            <br />
            <span className="italic text-gold-deep">sem floreado.</span>
          </h2>
          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {phases.map((p) => (
              <div key={p.n} className="bg-paper border border-line p-8">
                <span className="font-display text-gold-deep text-3xl">{p.n}</span>
                <h3 className="font-display text-2xl mt-4">{p.title}</h3>
                <p className="mt-3 text-ink/70 leading-relaxed">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROMISE */}
      <Section className="py-24 lg:py-32">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <p className="rule">Para quem é</p>
            <h2 className="font-display text-5xl lg:text-6xl mt-6 leading-tight">
              Mulheres que querem <span className="italic text-gold-deep">o próximo nível</span>.
            </h2>
            <p className="mt-8 text-ink/70 leading-relaxed">
              Não trabalhamos com soluções de prateleira. Cada programa é desenhado para o
              seu momento real e para a ambição que ainda não disse em voz alta.
            </p>
          </div>
          <ul className="lg:col-span-6 space-y-4">
            {[
              "Profissionais técnicas que querem virar autoridade",
              "Fundadoras prontas para escalar com clareza",
              "Líderes em transição internacional",
              "Marcas que precisam de posicionamento real",
            ].map((b) => (
              <li key={b} className="flex items-start gap-4 border-b border-line pb-4">
                <span className="font-display italic text-gold-deep text-2xl">→</span>
                <span className="text-ink text-lg">{b}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* CTA */}
      <section className="bg-ink text-ivory py-24">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-10 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <p className="rule text-gold-soft">Vagas limitadas</p>
            <h3 className="font-display text-4xl lg:text-5xl mt-6 leading-tight">
              Cada ciclo recebe um número
              <br />
              <span className="italic text-gold-soft">muito reduzido de mentees.</span>
            </h3>
          </div>
          <div className="lg:col-span-5 flex flex-col gap-3">
            <Link href="/contacto" className="btn-gold justify-center">Candidatar-me</Link>
            <a href={brand.whatsapp} target="_blank" rel="noreferrer" className="btn-ghost border-ivory/30 text-ivory hover:bg-ivory hover:text-ink justify-center">
              WhatsApp da equipa
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
