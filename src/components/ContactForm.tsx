"use client";

import { useState } from "react";
import { brand } from "@/lib/content";

type Props = { interests: string[] };

export default function ContactForm({ interests }: Props) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "");
    const email = String(data.get("email") || "");
    const interest = String(data.get("interest") || "");
    const msg = String(data.get("message") || "");
    const subject = encodeURIComponent(`Pedido via site · ${interest || "Geral"}`);
    const body = encodeURIComponent(
      `Nome: ${name}\nEmail: ${email}\nInteresse: ${interest}\n\n${msg}`,
    );
    // Open email client; in production this would POST to /api/contact
    window.location.href = `mailto:${brand.email}?subject=${subject}&body=${body}`;
    setTimeout(() => setStatus("sent"), 600);
  }

  if (status === "sent") {
    return (
      <div className="border border-gold bg-ivory p-12 text-center">
        <p className="rule justify-center">Mensagem recebida</p>
        <h2 className="font-display text-4xl lg:text-5xl mt-6 leading-tight">
          Obrigada. <span className="italic text-gold-deep">Entraremos em contacto em breve.</span>
        </h2>
        <p className="mt-6 text-ink/70 leading-relaxed max-w-xl mx-auto">
          A equipa Jane Felipo responde em até 48 horas úteis. Se for algo urgente,
          fale connosco directamente no WhatsApp.
        </p>
        <a href={brand.whatsapp} target="_blank" rel="noreferrer" className="btn-gold mt-8 inline-flex">
          Abrir WhatsApp
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="border border-line bg-paper p-8 lg:p-12 flex flex-col gap-7">
      <div className="grid sm:grid-cols-2 gap-6">
        <Field label="Nome" name="name" type="text" required />
        <Field label="Email" name="email" type="email" required />
      </div>
      <div className="grid sm:grid-cols-2 gap-6">
        <Field label="Telefone" name="phone" type="tel" />
        <Field label="Cidade · País" name="city" type="text" />
      </div>

      <div>
        <label className="eyebrow">Interesse</label>
        <select
          name="interest"
          className="mt-3 w-full bg-transparent border-b border-ink/30 py-3 focus:border-gold focus:outline-none text-ink"
          defaultValue=""
        >
          <option value="" disabled>Escolha um tema</option>
          {interests.map((i) => (
            <option key={i} value={i}>{i}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="eyebrow">Descreva como podemos ajudar</label>
        <textarea
          name="message"
          rows={5}
          required
          className="mt-3 w-full bg-transparent border-b border-ink/30 py-3 focus:border-gold focus:outline-none text-ink resize-none"
        />
      </div>

      <label className="flex items-start gap-3 text-sm text-ink/70">
        <input type="checkbox" required className="mt-1 accent-[var(--gold)]" />
        Aceito que os meus dados sejam utilizados apenas para resposta a este pedido,
        nos termos da política de privacidade.
      </label>

      <div className="flex flex-col sm:flex-row gap-3 pt-2">
        <button type="submit" disabled={status === "sending"} className="btn-primary justify-center disabled:opacity-60">
          {status === "sending" ? "A enviar…" : "Enviar mensagem"}
        </button>
        <a href={brand.whatsapp} target="_blank" rel="noreferrer" className="btn-ghost justify-center">
          Falar no WhatsApp
        </a>
      </div>
    </form>
  );
}

function Field({
  label,
  name,
  type,
  required,
}: {
  label: string;
  name: string;
  type: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="eyebrow">{label}{required && " *"}</label>
      <input
        name={name}
        type={type}
        required={required}
        className="mt-3 w-full bg-transparent border-b border-ink/30 py-3 focus:border-gold focus:outline-none text-ink"
      />
    </div>
  );
}
