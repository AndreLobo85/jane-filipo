import Link from "next/link";
import Section from "@/components/Section";
import { brand, courses } from "@/lib/content";

export const metadata = {
  title: "Formação Jane Felipo — Cursos certificados",
  description:
    "Formação prática e avançada em micropigmentação, remoção, estética íntima e mindset de carreira. Diplomas reconhecidos em mercados europeus e internacionais.",
};

export default function FormacaoPage() {
  return (
    <>
      <Section className="pt-16 lg:pt-24 pb-20">
        <div className="grid lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-7">
            <p className="rule">Formação</p>
            <h1 className="font-display text-[3rem] lg:text-[5.5rem] leading-[1] mt-7">
              Educação que
              <br />
              <span className="italic text-gold-deep">transforma realidades.</span>
            </h1>
          </div>
          <div className="lg:col-span-5">
            <p className="text-lg text-ink/70 leading-relaxed">
              Formações práticas e certificadas para profissionais que querem elevar
              técnica, posicionamento e factura. Online e presencial — para máxima
              flexibilidade e imersão real.
            </p>
          </div>
        </div>
      </Section>

      {/* HIGHLIGHTS */}
      <Section className="pb-24">
        <div className="grid sm:grid-cols-3 gap-px bg-line">
          {[
            { k: "Cursos activos", v: "12" },
            { k: "Alunas formadas", v: "900+" },
            { k: "Países representados", v: "14" },
          ].map((s) => (
            <div key={s.k} className="bg-paper p-10 text-center">
              <p className="font-display text-6xl text-gold-deep">{s.v}</p>
              <p className="mt-3 eyebrow">{s.k}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* COURSES */}
      <Section className="pb-24 lg:pb-32">
        <p className="rule">Catálogo</p>
        <h2 className="font-display text-5xl lg:text-6xl mt-6 leading-tight">
          Programas <span className="italic text-gold-deep">completos</span>
        </h2>

        <div className="mt-14 grid md:grid-cols-2 gap-6">
          {courses.map((c, i) => (
            <article key={c.title} className="border border-line bg-paper p-8 lg:p-10 flex flex-col gap-4 hover:border-gold transition-colors">
              <div className="flex items-center justify-between">
                <span className="eyebrow">Programa 0{i + 1}</span>
                <span className="text-xs uppercase tracking-[0.2em] text-ink/50">{c.level}</span>
              </div>
              <h3 className="font-display text-3xl text-ink">{c.title}</h3>
              <p className="text-gold-deep italic">{c.modality}</p>
              <p className="text-ink/70 leading-relaxed flex-1">{c.highlight}</p>
              <Link href="/contacto" className="link-line mt-3">Pedir programa completo</Link>
            </article>
          ))}
        </div>
      </Section>

      {/* INCLUDES */}
      <section className="bg-ivory py-24 lg:py-32">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
          <div className="grid lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5">
              <p className="rule">O que está incluído</p>
              <h2 className="font-display text-5xl lg:text-6xl mt-6 leading-tight">
                Mais do que <span className="italic text-gold-deep">uma técnica</span>.
              </h2>
              <p className="mt-8 text-ink/70 leading-relaxed">
                A nossa formação não termina no certificado. Cada aluna entra num
                ecossistema de apoio que continua bem depois da última aula.
              </p>
            </div>
            <ul className="lg:col-span-7 grid sm:grid-cols-2 gap-x-10 gap-y-5">
              {[
                "Material profissional incluído",
                "Modelos reais com supervisão directa",
                "Acompanhamento pós-formação",
                "Acesso à comunidade privada de alumni",
                "Diploma reconhecido internacionalmente",
                "Mentoria de posicionamento e precificação",
                "Biblioteca contínua de masterclasses",
                "Convites para eventos da marca",
              ].map((it) => (
                <li key={it} className="flex items-start gap-4 border-b border-line pb-4">
                  <span className="font-display italic text-gold-deep text-2xl">✓</span>
                  <span className="text-ink">{it}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* CTA */}
      <Section className="py-24 lg:py-32 text-center">
        <p className="rule justify-center">Bolsas de impacto</p>
        <h2 className="font-display text-5xl lg:text-7xl mt-6 leading-tight max-w-4xl mx-auto">
          Acesso à educação para
          <br />
          <span className="italic text-gold-deep">jovens em vulnerabilidade.</span>
        </h2>
        <p className="mt-6 max-w-2xl mx-auto text-ink/70 leading-relaxed">
          Reservamos um número anual de bolsas integrais para mulheres jovens em
          situação de vulnerabilidade social — porque acreditamos que cada apoio
          transforma uma vida e que comunidades inteiras se elevam.
        </p>
        <div className="mt-10 flex flex-wrap gap-4 justify-center">
          <Link href="/contacto" className="btn-primary">Candidatar a bolsa</Link>
          <a href={brand.whatsapp} target="_blank" rel="noreferrer" className="btn-ghost">
            Falar com a equipa
          </a>
        </div>
      </Section>
    </>
  );
}
