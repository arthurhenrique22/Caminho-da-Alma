import Link from "next/link";
import { Feather } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="bg-card border-t">
      <div className="container flex flex-col items-center justify-between gap-4 py-6 sm:flex-row">
        <div className="flex items-center gap-2 text-muted-foreground">
          <Feather className="h-5 w-5" />
          <p className="text-sm">&copy; {currentYear} Fernanda Almeida. Todos os direitos reservados.</p>
        </div>
        <nav className="flex gap-4 sm:gap-6">
          <Link href="#" className="text-sm text-muted-foreground hover:text-foreground hover:underline underline-offset-4" prefetch={false}>
            Termos
          </Link>
          <Link href="#" className="text-sm text-muted-foreground hover:text-foreground hover:underline underline-offset-4" prefetch={false}>
            Privacidade
          </Link>
        </nav>
      </div>
    </footer>
  );
}
