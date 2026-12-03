// app/components/Marca.tsx
import Image from "next/image";
import Link from "next/link";
import logo from "../../public/logo-llp.png";

export default function Marca() {
  return (
    <Link href="/" className="inline-block shrink-0">
      <Image src={logo} alt="Lúcio Lopes Pereira, Advogado" className="h-16 w-auto sm:h-20" priority />
    </Link>
  );
}