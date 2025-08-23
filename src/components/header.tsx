import { Feather, Menu } from "lucide-react";
import Link from "next/link";
import { Button } from "./ui/button";
import { Sheet, SheetContent, SheetTrigger } from "./ui/sheet";

const navLinks = [
  { href: "#sobre", label: "Sobre Mim" },
  { href: "#areas", label: "Áreas de Atendimento" },
  { href: "#tcc", label: "A TCC" },
  { href: "#faq", label: "FAQ" },
];

export function Header() {
  return (
    <header className="px-4 lg:px-6 h-20 flex items-center sticky top-0 z-50 w-full border-b bg-background/90 backdrop-blur-sm">
      <div className="container flex items-center justify-between">
        <Link href="#" className="flex items-center justify-center gap-2" prefetch={false}>
          <Feather className="h-6 w-6 text-primary" />
          <span className="text-2xl font-bold font-headline text-foreground tracking-wide">
            Caminho da Alma
          </span>
        </Link>
        <nav className="ml-auto hidden gap-6 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-base font-medium text-muted-foreground hover:text-foreground transition-colors"
              prefetch={false}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="hidden lg:block ml-4">
          <Button asChild className="rounded-full shadow-sm hover:shadow-md transition-shadow">
            <Link href="#agendar">Agendar Consulta</Link>
          </Button>
        </div>
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="lg:hidden ml-4">
              <Menu className="h-6 w-6" />
              <span className="sr-only">Abrir menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="right">
            <div className="grid gap-4 p-6">
              <Link href="#" className="flex items-center justify-center gap-2 mb-4" prefetch={false}>
                <Feather className="h-6 w-6 text-primary" />
                <span className="text-xl font-bold font-headline text-foreground">Caminho da Alma</span>
              </Link>
              <nav className="grid gap-2">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="text-lg font-medium text-muted-foreground hover:text-foreground transition-colors py-2 text-center"
                    prefetch={false}
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
               <Button asChild className="mt-4 rounded-full">
                <Link href="#agendar">Agendar Consulta</Link>
              </Button>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
