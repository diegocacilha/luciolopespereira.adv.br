// app/components/Footer.tsx
import { dadosAdv } from "../lib/constants";
import Marca from "./Marca";

export default function Footer() {
  return (
    <footer className="bg-ink border-t-2 border-blade text-sm text-neutral-400">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-10 md:grid-cols-[2fr_1fr_1fr]">
          <div>
            <Marca />
            <p className="mt-6">{dadosAdv.oab}</p>
          </div>
          <address className="not-italic leading-relaxed">
            <p>{dadosAdv.endereco}</p>
            <p className="mt-2">{dadosAdv.telefone}</p>
          </address>
          <p className="leading-relaxed">{dadosAdv.atendimento}</p>
        </div>
        <p className="mt-12 border-t border-gold/20 pt-6 text-xs">
          © 2026 Lúcio Lopes Pereira. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  )
}