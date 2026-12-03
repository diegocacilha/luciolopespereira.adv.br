// app/components/Marca.tsx
import Link from "next/link";

// Quando tiver o logotipo: salve em public/punho.svg e troque null por "/punho.svg"
const LOGO: string | null = null;

export default function Marca() {
  return (
    <Link href="/" className="flex items-center gap-4">
      {LOGO && <img src={LOGO} alt="" className="h-12 w-auto" />}
      <span className="block">
        <span className="block font-serif text-xl sm:text-2xl text-white">
          Lúcio Lopes Pereira
        </span>
        <span className="mt-1 block text-[9px] sm:text-[11px] uppercase tracking-[0.18em] text-gold">
          Advocacia e Consultoria Estratégica
        </span>
      </span>
    </Link>
  );
}