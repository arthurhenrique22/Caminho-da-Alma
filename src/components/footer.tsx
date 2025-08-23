import Link from "next/link";
import { HeartHandshake, Bot } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="bg-background border-t">
      <div className="container flex flex-col items-center justify-between gap-4 py-8 sm:flex-row">
        <div className="flex items-center gap-2 text-muted-foreground">
          <HeartHandshake className="h-5 w-5 text-primary" />
          <p className="text-sm">&copy; {currentYear} Fernanda Almeida | Psicóloga</p>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Bot className="h-4 w-4" />
            <p>Assistente virtual com tecnologia Genkit</p>
          </div>
        <nav className="flex gap-4 sm:gap-6">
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
      </div>
    </footer>
  );
}
