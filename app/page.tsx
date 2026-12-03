// app/page.tsx
import Link from "next/link";
import { AreaAtuacao } from "./types";

const areas: AreaAtuacao[] = [
  { titulo: "Direito Canábico", descricao: "Assessoria regulatória para cannabis medicinal, autorizações na ANVISA, habeas corpus preventivo e compliance para associações e empresas do setor." },
  { titulo: "Direito Societário", descricao: "Constituição de empresas, fusões, aquisições e governança corporativa." },
  { titulo: "Direito Tributário", descricao: "Planejamento tributário, defesas administrativas e judiciais." },
  { titulo: "Contratos", descricao: "Elaboração e revisão de contratos empresariais complexos." }
]

export default function Home() {
  return (
    <main>
      <section className="bg-ink">
        <div className="mx-auto max-w-6xl px-6 pt-20 pb-24 md:pt-32 md:pb-36">
          <h1 className="max-w-4xl font-serif text-4xl leading-[1.12] text-white sm:text-6xl lg:text-7xl">
            Soluções jurídicas estratégicas para sua vida
          </h1>
          <div className="mt-12 h-px w-full bg-gold/30">
            <div className="h-0.5 w-24 bg-blade" />
          </div>
          <div className="mt-10 grid gap-10 md:grid-cols-[1fr_auto] md:items-end">
            <p className="max-w-xl text-lg leading-relaxed text-neutral-300">
              Atuamos com excelência técnica e visão de negócios para proteger e potencializar o interesse dos nossos clientes.
            </p>
            <Link href="/contato" className="w-fit bg-gold px-8 py-4 text-xs font-bold uppercase tracking-[0.2em] text-ink border-b-2 border-gold hover:border-blade hover:bg-white transition-colors">
              Fale com um especialista
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-[1fr_2fr]">
          <div>
            <h2 className="font-serif text-3xl md:text-4xl">Áreas de Atuação</h2>
            <div className="mt-5 h-0.5 w-12 bg-blade" />
            <p className="mt-5 text-sm uppercase tracking-[0.2em] text-neutral-500">Desde 2022</p>
          </div>
          <ul className="border-t border-ink">
            {areas.map((area) => (
              <li key={area.titulo} className="border-b border-neutral-200">
                <Link href="/areas" className="group grid grid-cols-[1fr_auto] gap-6 py-8">
                  <div>
                    <h3 className="w-fit font-serif text-2xl border-b border-transparent group-hover:border-blade transition-colors">
                      {area.titulo}
                    </h3>
                    <p className="mt-3 max-w-xl leading-relaxed text-neutral-600">{area.descricao}</p>
                  </div>
                  <span aria-hidden="true" className="self-center text-2xl text-gold transition-transform group-hover:translate-x-1">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-paper py-20 md:py-28">
        <figure className="mx-auto max-w-3xl px-6 text-center">
          <div className="mx-auto h-px w-16 bg-gold" />
          <blockquote className="mt-10 font-serif text-2xl leading-relaxed text-ink md:text-3xl">
            “A assessoria do escritório foi fundamental para a reestruturação societária da nossa empresa. Técnica e agilidade impecáveis.”
          </blockquote>
          <figcaption className="mt-8 text-xs uppercase tracking-[0.2em] text-neutral-500">
            Carlos M., CEO Indústria Têxtil
          </figcaption>
        </figure>
      </section>
    </main>
  )
}