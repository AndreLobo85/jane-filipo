import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-[1320px] px-6 lg:px-10 py-32 lg:py-48 text-center">
      <p className="rule justify-center">Erro 404</p>
      <h1 className="font-display text-7xl lg:text-9xl mt-6 leading-none">
        Página <span className="italic text-gold-deep">não encontrada</span>
      </h1>
      <p className="mt-8 max-w-xl mx-auto text-ink/70 leading-relaxed">
        A página que procura mudou de lugar ou nunca existiu. Pode voltar ao início
        ou explorar uma das áreas do universo Jane Felipo.
      </p>
      <div className="mt-10 flex flex-wrap gap-3 justify-center">
        <Link href="/" className="btn-primary">Voltar ao início</Link>
        <Link href="/contacto" className="btn-ghost">Falar com a equipa</Link>
      </div>
    </section>
  );
}
