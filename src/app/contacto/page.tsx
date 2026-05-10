import Section from "@/components/Section";
import { brand } from "@/lib/content";
import ContactForm from "@/components/ContactForm";

export const metadata = {
  title: "Contacto — Jane Felipo",
  description:
    "Marque o seu diagnóstico, candidate-se a uma mentoria ou peça o programa completo de uma formação. A equipa Jane Felipo responde em até 48 horas.",
};

const interests = [
  "Procedimento de beleza",
  "Mentoria 1:1",
  "Mentoria em grupo",
  "Consultoria de expansão",
  "Formação profissional",
  "Comunidade · membership",
  "Imprensa & parcerias",
];

export default function ContactoPage() {
  return (
    <>
      <Section className="pt-16 lg:pt-24 pb-12">
        <div className="grid lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-7">
            <p className="rule">Contacto</p>
            <h1 className="font-display text-[3rem] lg:text-[5.5rem] leading-[1] mt-7">
              Falar com a
              <br />
              <span className="italic text-gold-deep">equipa Felipo.</span>
            </h1>
          </div>
          <div className="lg:col-span-5">
            <p className="text-lg text-ink/70 leading-relaxed">
              Escolha a melhor forma de contacto ou preencha o formulário. A equipa
              Jane Felipo entra em contacto em até 48 horas com os próximos passos.
            </p>
          </div>
        </div>
      </Section>

      <Section className="pb-24 lg:pb-32">
        <div className="grid lg:grid-cols-12 gap-10">
          {/* CONTACT INFO */}
          <aside className="lg:col-span-4 flex flex-col gap-6">
            <div className="border border-line p-7 hover:border-gold transition-colors">
              <p className="eyebrow">WhatsApp</p>
              <a href={brand.whatsapp} target="_blank" rel="noreferrer" className="font-display text-2xl mt-3 block hover:text-gold-deep">
                {brand.phonePT}
              </a>
              <p className="text-sm text-ink/60 mt-2">Resposta entre as 9h e 19h (Lisboa).</p>
            </div>
            <div className="border border-line p-7 hover:border-gold transition-colors">
              <p className="eyebrow">Email</p>
              <a href={`mailto:${brand.email}`} className="font-display text-2xl mt-3 block hover:text-gold-deep">
                {brand.email}
              </a>
              <p className="text-sm text-ink/60 mt-2">Para imprensa, parcerias e candidaturas.</p>
            </div>
            <div className="border border-line p-7 hover:border-gold transition-colors">
              <p className="eyebrow">Instagram</p>
              <a href={brand.instagram} target="_blank" rel="noreferrer" className="font-display text-2xl mt-3 block hover:text-gold-deep">
                @janefelipobeauty
              </a>
              <p className="text-sm text-ink/60 mt-2">Bastidores, agenda e conteúdos diários.</p>
            </div>
            <div className="bg-ink text-ivory p-7">
              <p className="eyebrow text-gold">Onde estamos</p>
              <ul className="mt-4 space-y-2">
                {brand.cities.map((c) => (
                  <li key={c} className="font-display text-xl">{c}</li>
                ))}
              </ul>
            </div>
          </aside>

          {/* FORM */}
          <div className="lg:col-span-8">
            <ContactForm interests={interests} />
          </div>
        </div>
      </Section>
    </>
  );
}
