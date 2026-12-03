// app/layout.tsx
import type { Metadata } from "next"
import { Playfair_Display, Lato } from "next/font/google"
import "./globals.css"
import Header from "./components/Header"
import Footer from "./components/Footer"
import WhatsAppFloat from "./components/WhatsAppFloat"

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair'
})
const lato = Lato({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-lato'
})

export const metadata: Metadata = {
  title: "Lúcio Lopes Pereira | Advocacia e Consultoria Estratégica",
  description: "Lúcio Lopes Pereira — Advocacia e Consultoria Estratégica em Blumenau, SC.",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${playfair.variable} ${lato.variable}`}>
      <body>
        <Header />
        <WhatsAppFloat />
        {children}
        <Footer />
      </body>
    </html>
  )
}