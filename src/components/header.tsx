import { Menu } from "lucide-react";
import Link from "next/link";
import { Button } from "./ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetClose } from "./ui/sheet";
import { Logo } from "./logo";

const navLinks = [
  { href: "#sobre", label: "Sobre Mim" },
  { href: "#areas", label: "Áreas de Atendimento" },
  { href: "#tcc", label: "A TCC" },
  { href: "#depoimentos", label: "Depoimentos" },
  { href: "#faq", label: "Dúvidas" },
];

export function Header() {
  return (
    <header id="header" className="px-4 lg:px-6 h-20 flex items-center sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-sm">
      <div className="container flex items-center justify-between">
        <Link href="#" className="flex items-center justify-center gap-2" prefetch={false}>
          <Logo />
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
        <div className="hidden lg:block ml-6">
          <Button asChild>
            <Link href="#cta">Agendar Consulta</Link>
          </Button>
        </div>
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon" className="lg:hidden ml-4">
              <Menu className="h-6 w-6" />
              <span className="sr-only">Abrir menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="right">
            <div className="grid gap-4 p-6">
              <Link href="#" className="flex items-center justify-center gap-2 mb-4" prefetch={false}>
                <Logo />
              </Link>
              <nav className="grid gap-2">
                {navLinks.map((link) => (
                  <SheetClose asChild key={link.href}>
                    <Link
                      href={link.href}
                      className="text-lg font-medium text-muted-foreground hover:text-foreground transition-colors py-2 text-center"
                      prefetch={false}
                    >
                      {link.label}
                    </Link>
                  </SheetClose>
                ))}
              </nav>
              <SheetClose asChild>
                <Button asChild className="mt-4">
                  <Link href="#cta">Agendar Consulta</Link>
                </Button>
              </SheetClose>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
