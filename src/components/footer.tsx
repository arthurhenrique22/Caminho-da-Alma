import Link from "next/link";
import { Logo } from "./logo";

export function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="bg-muted/30 border-t">
      <div className="container flex flex-col items-center justify-between gap-8 py-10 md:flex-row">
        <div className="flex flex-col items-center gap-4 md:items-start">
            <Logo />
            <p className="text-sm text-muted-foreground">&copy; {currentYear} Fernanda Almeida | Psicóloga</p>
        </div>
         <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-center md:text-right">
          <Link href="#sobre" className="text-sm text-muted-foreground hover:text-foreground transition-colors" prefetch={false}>
            Sobre Mim
          </Link>
           <Link href="#areas" className="text-sm text-muted-foreground hover:text-foreground transition-colors" prefetch={false}>
            Atendimento
          </Link>
          <Link href="#depoimentos" className="text-sm text-muted-foreground hover:text-foreground transition-colors" prefetch={false}>
            Depoimentos
          </Link>
          <Link href="#faq" className="text-sm text-muted-foreground hover:text-foreground transition-colors" prefetch={false}>
            Dúvidas
          </Link>
          <Link href="#cta" className="text-sm text-muted-foreground hover:text-foreground transition-colors" prefetch={false}>
            Contato
          </Link>
        </nav>
      </div>
    </footer>
  );
}
