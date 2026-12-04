// app/page.tsx
import Link from "next/link";
import { AreaAtuacao } from "./types";
import { dadosAdv } from "@/lib/constants";

const areas: AreaAtuacao[] = [
  { titulo: "Direito Canábico", descricao: "Assessoria regulatória para cannabis medicinal, autorizações na ANVISA, habeas corpus preventivo e compliance para associações e empresas do setor." },
  { titulo: "Direito Penal e Execução Penal", descricao: "Constituição de empresas, fusões, aquisições e governança corporativa." },
  { titulo: "Direito de Família e Cível", descricao: "Planejamento tributário, defesas administrativas e judiciais." },
  { titulo: "Direito Previdenciário (INSS)", descricao: "Elaboração e revisão de contratos empresariais complexos." },
  { titulo: "Direito Bancário", descricao: "Elaboração e revisão de contratos empresariais complexos." },
  { titulo: "Direito Trabalhista", descricao: "Elaboração e revisão de contratos empresariais complexos." },
];

// Extrai dados do endereço para o PostalAddress
const enderecoPartes = dadosAdv.endereco.split(",");
const cidadeEstado = enderecoPartes.pop()?.trim().split("/") || [];
const cidade = cidadeEstado[0] || "Blumenau";
const estado = cidadeEstado[1] || "SC";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["LegalService", "LocalBusiness", "Organization"],
      "@id": "https://www.luciolopespereira.adv.br/#legalservice",
      "name": "Lúcio Lopes Pereira - Advocacia",
      "description": "Advocacia técnica e defesa estratégica de garantias, com atuação em direito canábico, penal, família, previdenciário, bancário e trabalhista.",
      "url": "https://www.luciolopespereira.adv.br/",
      "telephone": "+5547991954452",
      "email": dadosAdv.email,
      "address": {
        "@type": "PostalAddress",
        "streetAddress": enderecoPartes.join(", ").trim(),
        "addressLocality": cidade,
        "addressRegion": estado,
        "addressCountry": "BR"
      },
      "areaServed": [
        { "@type": "City", "name": "Blumenau" },
        { "@type": "State", "name": "Santa Catarina" },
        { "@type": "Country", "name": "Brasil" }
      ],
      "openingHoursSpecification": {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        "opens": "09:00",
        "closes": "18:00"
      },
      "founder": { "@id": "https://www.luciolopespereira.adv.br/#person" },
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Áreas de Atuação",
        "itemListElement": areas.map((area) => ({
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": area.titulo,
            "description": area.descricao
          }
        }))
      }
    },
    {
      "@type": "Person",
      "@id": "https://www.luciolopespereira.adv.br/#person",
      "name": dadosAdv.nome,
      "jobTitle": "Advogado",
      "worksFor": { "@id": "https://www.luciolopespereira.adv.br/#legalservice" },
      "knowsAbout": areas.map((area) => area.titulo),
      "hasCredential": {
        "@type": "EducationalOccupationalCredential",
        "credentialCategory": "OAB",
        "identifier": dadosAdv.oab
      }
    },
    {
      "@type": "WebSite",
      "@id": "https://www.luciolopespereira.adv.br/#website",
      "url": "https://www.luciolopespereira.adv.br/",
      "name": "Lúcio Lopes Pereira - Advocacia",
      "publisher": { "@id": "https://www.luciolopespereira.adv.br/#legalservice" }
    },
    {
      "@type": "WebPage",
      "@id": "https://www.luciolopespereira.adv.br/#webpage",
      "url": "https://www.luciolopespereira.adv.br/",
      "name": "Advocacia Técnica e Defesa Estratégica de Garantias",
      "isPartOf": { "@id": "https://www.luciolopespereira.adv.br/#website" },
      "about": { "@id": "https://www.luciolopespereira.adv.br/#legalservice" }
    }
  ]
};

export default function Home() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <section className="bg-ink">
        <div className="mx-auto max-w-6xl px-6 pt-20 pb-24 md:pt-32 md:pb-36">
          <h1 className="max-w-4xl font-serif text-4xl leading-[1.12] text-white sm:text-6xl lg:text-7xl">
            Advocacia Técnica e Defesa Estratégica de Garantias
          </h1>
          <div className="mt-12 h-px w-full bg-gold/30">
            <div className="h-0.5 w-24 bg-blade" />
          </div>
          <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_auto] lg:items-center">
            <p className="max-w-xl text-lg leading-relaxed text-neutral-300">
              Atuação jurídica independente em Blumenau/SC e em todo o território nacional, pautada pelo rigor técnico, objetividade e proteção intransigente dos direitos fundamentais.
            </p>

            <div className="grid gap-4 sm:w-fit sm:grid-cols-2">
              <Link href="/contato" className="flex items-center justify-center bg-gold px-6 py-4 text-center text-xs font-bold uppercase tracking-[0.2em] text-ink border-b-2 border-gold hover:border-blade hover:bg-white transition-colors">
                Agendar Consulta
              </Link>
              <Link href="/areas" className="flex items-center justify-center bg-gold px-6 py-4 text-center text-xs font-bold uppercase tracking-[0.2em] text-ink border-b-2 border-gold hover:border-blade hover:bg-white transition-colors">
                Conhecer Áreas de Atuação
              </Link>
            </div>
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
        <div className="mx-auto grid max-w-6xl gap-10 px-6 lg:grid-cols-[1fr_2fr] lg:gap-12">
          <div>
            <h2 className="font-serif text-3xl leading-snug md:text-4xl">
              Rigor técnico sem prolixidade.
            </h2>
            <div className="mt-5 h-0.5 w-12 bg-blade" />
          </div>
          <p className="max-w-2xl text-lg leading-relaxed text-neutral-700">
            Cada demanda exige análise aprofundada dos fatos, domínio da jurisprudência atualizada e estratégia clara. Nosso compromisso é oferecer uma atuação combativa na defesa das garantias constitucionais, com comunicação direta, transparência processual e soluções jurídicas construídas sob medida para a realidade concreta de cada cliente.
          </p>
        </div>
      </section>
    </main>
  )
}