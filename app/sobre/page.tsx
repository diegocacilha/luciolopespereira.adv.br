// app/sobre/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import { dadosAdv } from "@/lib/constants";

export const metadata: Metadata = {
  title: `Sobre | ${dadosAdv.nome}`,
  description: `${dadosAdv.nome}, advogado (${dadosAdv.oab}). Advocacia e Consultoria Estratégica em Blumenau/SC.`,
};

const pilares = [
  { titulo: "Independência e Combatividade", descricao: "Defesa técnica firme, pautada estritamente pela Constituição Federal, pela lei e pela jurisprudência atualizada dos tribunais (TJSC, STJ e STF)." },
  { titulo: "Clareza e Objetividade", descricao: "Comunicação transparente em todas as etapas do processo, traduzindo o cenário jurídico real sem promessas irreais." },
  { titulo: "Atendimento Personalizado", descricao: "Acompanhamento direto com o advogado responsável, tanto no formato presencial em Blumenau quanto por atendimento digital para clientes em outras comarcas e estados." },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      "@id": "https://www.luciolopespereira.adv.br/sobre/#webpage",
      "url": "https://www.luciolopespereira.adv.br/sobre",
      "name": `Sobre | ${dadosAdv.nome}`,
      "description": `${dadosAdv.nome}, advogado (${dadosAdv.oab}). Advocacia e Consultoria Estratégica em Blumenau/SC.`,
      "isPartOf": { "@id": "https://www.luciolopespereira.adv.br/#website" },
      "mainEntity": { "@id": "https://www.luciolopespereira.adv.br/#person" },
      "about": { "@id": "https://www.luciolopespereira.adv.br/#legalservice" }
    },
    {
      "@type": "Person",
      "@id": "https://www.luciolopespereira.adv.br/#person",
      "name": dadosAdv.nome,
      "jobTitle": "Advogado",
      "description": "Advogado com escritório sediado no Centro de Blumenau/SC, atua na advocacia autônoma com foco em estratégia processual, defesa técnica qualificada e consultoria jurídica direta.",
      "worksFor": { "@id": "https://www.luciolopespereira.adv.br/#legalservice" },
      "knowsAbout": [
        "Direito Canábico",
        "Direito Penal e Execução Penal",
        "Direito de Família e Cível",
        "Direito Previdenciário (INSS)",
        "Direito Bancário",
        "Direito Trabalhista"
      ],
      "hasCredential": {
        "@type": "EducationalOccupationalCredential",
        "credentialCategory": "OAB",
        "identifier": dadosAdv.oab
      }
    },
    {
      "@type": ["LegalService", "LocalBusiness", "Organization"],
      "@id": "https://www.luciolopespereira.adv.br/#legalservice",
      "name": "Lúcio Lopes Pereira - Advocacia",
      "description": "Escritório de advocacia com atuação consultiva e contenciosa em Blumenau/SC e em todo o território nacional.",
      "url": "https://www.luciolopespereira.adv.br/",
      "telephone": "+5547991954452",
      "email": dadosAdv.email,
      "address": {
        "@type": "PostalAddress",
        "streetAddress": dadosAdv.endereco,
        "addressLocality": "Blumenau",
        "addressRegion": "SC",
        "addressCountry": "BR"
      },
      "areaServed": [
        { "@type": "City", "name": "Blumenau" },
        { "@type": "State", "name": "Santa Catarina" },
        { "@type": "Country", "name": "Brasil" }
      ],
      "founder": { "@id": "https://www.luciolopespereira.adv.br/#person" }
    },
    {
      "@type": "WebSite",
      "@id": "https://www.luciolopespereira.adv.br/#website",
      "url": "https://www.luciolopespereira.adv.br/",
      "name": "Lúcio Lopes Pereira - Advocacia",
      "publisher": { "@id": "https://www.luciolopespereira.adv.br/#legalservice" }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.luciolopespereira.adv.br/sobre/#breadcrumb",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Início",
          "item": "https://www.luciolopespereira.adv.br/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Sobre",
          "item": "https://www.luciolopespereira.adv.br/sobre"
        }
      ]
    }
  ]
};

export default function Sobre() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <section className="bg-ink">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <h1 className="font-serif text-4xl leading-tight text-white sm:text-6xl">
            {dadosAdv.nome}
          </h1>
          <p className="mt-6 text-xs uppercase leading-relaxed tracking-[0.2em] text-gold">
            Advogado | {dadosAdv.oab} — Advocacia e Consultoria Estratégica
          </p>
          <div className="mt-10 h-px w-full bg-gold/30">
            <div className="h-0.5 w-24 bg-blade" />
          </div>
        </div>
      </section>

      <section className="bg-white py-20 md:py-24">
        <div className="mx-auto max-w-3xl space-y-6 px-6 text-lg leading-relaxed text-neutral-700">
          <p>
            Com escritório sediado no Centro de Blumenau/SC, Lúcio Lopes Pereira atua na advocacia autônoma com foco em estratégia processual, defesa técnica qualificada e consultoria jurídica direta.
          </p>
          <p>
            A atuação do escritório é orientada por uma premissa clara: o Direito deve ser exercido com técnica apurada, objetividade e firmeza na preservação das garantias constitucionais. Sem fórmulas genéricas ou burocracia excessiva, cada caso é conduzido pessoalmente, desde a análise probatória inicial até a sustentação nos tribunais superiores.
          </p>
        </div>
      </section>

      <section className="bg-paper py-20 md:py-24">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-[1fr_2fr]">
          <div>
            <h2 className="font-serif text-3xl md:text-4xl">Pilares da Atuação</h2>
            <div className="mt-5 h-0.5 w-12 bg-blade" />
          </div>
          <ul className="border-t border-ink">
            {pilares.map((pilar) => (
              <li key={pilar.titulo} className="border-b border-neutral-300 py-8">
                <h3 className="font-serif text-2xl">{pilar.titulo}</h3>
                <p className="mt-3 leading-relaxed text-neutral-600">{pilar.descricao}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-white py-20 md:py-24">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-[1fr_2fr]">
          <div>
            <h2 className="font-serif text-3xl md:text-4xl">Dados do Escritório</h2>
            <div className="mt-5 h-0.5 w-12 bg-blade" />
          </div>
          <div>
            <dl className="space-y-6 leading-relaxed">
              <div>
                <dt className="text-xs font-bold uppercase tracking-[0.2em] text-ink">Endereço</dt>
                <dd className="mt-2 text-neutral-600">
                  {dadosAdv.endereco}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-bold uppercase tracking-[0.2em] text-ink">Atendimento</dt>
                <dd className="mt-2 text-neutral-600">{dadosAdv.atendimento}</dd>
              </div>
              <div>
                <dt className="text-xs font-bold uppercase tracking-[0.2em] text-ink">Contato</dt>
                <dd className="mt-2 text-neutral-600">
                  <p>{dadosAdv.telefone}</p>
                  <a href={`mailto:${dadosAdv.email}`} className="break-all border-b border-gold hover:border-blade">
                    {dadosAdv.email}
                  </a>
                </dd>
              </div>
            </dl>
            <Link href="/contato" className="mt-10 inline-block border-b-2 border-gold bg-ink px-8 py-4 text-xs font-bold uppercase tracking-[0.2em] text-white transition-colors hover:border-blade">
              Agendar Consulta
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}