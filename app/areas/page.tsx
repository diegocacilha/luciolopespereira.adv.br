// app/areas/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import { dadosAdv } from "../lib/constants";

export const metadata: Metadata = {
  title: `Áreas de Atuação | ${dadosAdv.nome}`,
  description: "Atuação consultiva e contenciosa voltada à proteção de direitos, prevenção de riscos e construção de teses jurídicas sólidas.",
};

const areas = [
  {
    id: "canabico",
    titulo: "Direito Canábico",
    descricao: "Assessoria jurídica especializada voltada ao acesso seguro e regular à cannabis medicinal e à defesa de direitos individuais.",
    itens: [
      "Impetração de Habeas Corpus preventivo (salvo-conduto) para cultivo doméstico com fins medicinais.",
      "Orientação e regularização junto à ANVISA para importação de medicamentos à base de cannabis.",
      "Consultoria regulatória e defesa técnica em procedimentos administrativos e judiciais envolvendo a temática.",
    ],
  },
  {
    id: "penal",
    titulo: "Direito Penal, Processo Penal e Execução Penal",
    descricao: "Defesa criminal técnica e combativa, focada na preservação da liberdade, do devido processo legal e das garantias constitucionais.",
    itens: [
      "Acompanhamento em inquéritos policiais, audiências de custódia e prisões em flagrante.",
      "Defesa em ações penais de primeiro e segundo graus, além de recursos aos tribunais superiores.",
      "Atuação completa em Execução Penal: progressão de regime, livramento condicional, remição de pena, indulto e revisão de cálculos.",
    ],
  },
  {
    id: "familia-civel",
    titulo: "Direito de Família e Cível",
    descricao: "Soluções jurídicas estratégicas para questões patrimoniais, contratuais e familiares, buscando agilidade e segurança jurídica.",
    itens: [
      "Divórcios consensuais e litigiosos, guarda de filhos, regulamentação de convivência e pensão alimentícia.",
      "Inventários, partilhas de bens e planejamento sucessório.",
      "Elaboração e revisão de contratos, cobranças, indenizações e ações de responsabilidade civil.",
    ],
  },
  {
    id: "previdenciario",
    titulo: "Direito Previdenciário (INSS)",
    descricao: "Atuação administrativa e judicial para garantir o acesso justo a benefícios previdenciários e assistenciais.",
    itens: [
      "Planejamento previdenciário e requerimento de aposentadorias.",
      "Benefícios por incapacidade (auxílio-doença e aposentadoria por invalidez), pensão por morte e BPC/LOAS.",
      "Revisão de benefícios negados ou concedidos com valores incorretos.",
    ],
  },
  {
    id: "bancario",
    titulo: "Direito Bancário",
    descricao: "Defesa do consumidor e de empresas frente a práticas abusivas de instituições financeiras.",
    itens: [
      "Revisão de contratos bancários, financiamentos de veículos, empréstimos consignados e cartões de crédito.",
      "Defesa em ações de busca e apreensão, execuções de títulos e renegociação estratégica de dívidas.",
      "Reparação por fraudes bancárias, golpes digitais e negativações indevidas.",
    ],
  },
  {
    id: "trabalhista",
    titulo: "Direito Trabalhista",
    descricao: "Assessoria preventiva e contenciosa voltada à garantia de direitos nas relações de trabalho.",
    itens: [
      "Reclamações trabalhistas, verbas rescisórias, horas extras, adicionais de insalubridade/periculosidade e reconhecimento de vínculo.",
      "Rescisão indireta, reversão de justa causa e indenizações por assédio ou acidente de trabalho.",
      "Consultoria e análise de acordos trabalhistas.",
    ],
  },
];

export default function Areas() {
  return (
    <main>
      <section className="bg-ink">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <h1 className="font-serif text-4xl leading-tight text-white sm:text-6xl">Áreas de Atuação</h1>
          <div className="mt-10 h-px w-full bg-gold/30">
            <div className="h-0.5 w-24 bg-blade" />
          </div>
          <p className="mt-10 max-w-2xl text-lg leading-relaxed text-neutral-300">
            Atuação consultiva e contenciosa voltada à proteção de direitos, prevenção de riscos e construção de teses jurídicas sólidas.
          </p>
        </div>
      </section>

      {areas.map((area) => (
        <section key={area.id} id={area.id} className="scroll-mt-24 bg-white even:bg-paper">
          <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:py-20 lg:grid-cols-[1fr_2fr] lg:gap-12">
            <div>
              <h2 className="font-serif text-3xl leading-snug">{area.titulo}</h2>
              <div className="mt-5 h-0.5 w-12 bg-blade" />
            </div>
            <div>
              <p className="text-lg leading-relaxed text-neutral-700">{area.descricao}</p>
              <ul className="mt-8 border-t border-ink">
                {area.itens.map((item) => (
                  <li key={item} className="flex gap-4 border-b border-neutral-300 py-5 leading-relaxed text-neutral-600">
                    <span aria-hidden="true" className="mt-3 h-px w-4 shrink-0 bg-gold" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      ))}

      <section className="bg-ink border-b border-gold/20">
        <div className="mx-auto max-w-6xl px-6 py-16 text-center">
          <Link href="/contato" className="inline-block border-b-2 border-gold bg-gold px-8 py-4 text-xs font-bold uppercase tracking-[0.2em] text-ink transition-colors hover:border-blade hover:bg-white">
            Agendar Consulta
          </Link>
        </div>
      </section>
    </main>
  );
}