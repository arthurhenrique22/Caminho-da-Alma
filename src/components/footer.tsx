import Link from "next/link";
import { HeartHandshake, Bot } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="bg-background border-t">
      <div className="container flex flex-col items-center justify-between gap-6 py-8 sm:flex-row sm:gap-4">
        <div className="flex items-center gap-2 text-muted-foreground text-center sm:text-left">
          <HeartHandshake className="h-5 w-5 text-primary flex-shrink-0" />
          <p className="text-sm">&copy; {currentYear} Fernanda Almeida | Psicóloga</p>
        </div>
         <nav className="flex gap-4 sm:gap-6 flex-wrap justify-center">
          <Link href="#header" className="text-sm text-muted-foreground hover:text-foreground transition-colors" prefetch={false}>
            Início
          </Link>
          <Link href="#faq" className="text-sm text-muted-foreground hover:text-foreground transition-colors" prefetch={false}>
            Dúvidas
          </Link>
          <Link href="#cta" className="text-sm text-muted-foreground hover:text-foreground transition-colors" prefetch={false}>
            Contato
          </Link>
        </nav>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Bot className="h-4 w-4 flex-shrink-0" />
            <p>Assistente virtual com tecnologia Genkit</p>
          </div>
      </div>
    </footer>
  );
}
