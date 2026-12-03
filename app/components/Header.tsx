// app/components/Header.tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import Marca from "./Marca";

const links = [
  { href: "/areas", texto: "Áreas" },
  { href: "/equipe", texto: "Equipe" },
  { href: "/artigos", texto: "Artigos" },
  { href: "/contato", texto: "Contato" },
];

export default function Header() {
  const [aberto, setAberto] = useState(false);
  const caminho = usePathname();

  const itens = links.map((link) => (
    <Link
      key={link.href}
      href={link.href}
      onClick={() => setAberto(false)}
      className={`w-fit border-b py-1 transition-colors hover:text-white hover:border-blade ${
        caminho.startsWith(link.href) ? "border-blade text-white" : "border-transparent text-neutral-400"
      }`}
    >
      {link.texto}
    </Link>
  ));

  return (
    <header className="sticky top-0 z-50 bg-ink border-b-2 border-blade">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
        <Marca />

        <nav className="hidden lg:flex gap-10 text-xs uppercase tracking-[0.2em]">{itens}</nav>

        <button
          onClick={() => setAberto(!aberto)}
          className="lg:hidden p-2 text-gold"
          aria-label={aberto ? "Fechar menu" : "Abrir menu"}
          aria-expanded={aberto}
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path d={aberto ? "M6 18L18 6M6 6l12 12" : "M3 7h18M3 12h18M3 17h18"} />
          </svg>
        </button>
      </div>

      {aberto && (
        <nav className="lg:hidden flex flex-col gap-4 border-t border-gold/20 px-6 py-6 text-xs uppercase tracking-[0.2em]">
          {itens}
        </nav>
      )}
    </header>
  );
}