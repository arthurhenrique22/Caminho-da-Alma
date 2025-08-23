import { Feather } from "lucide-react";
import Link from "next/link";

export function Header() {
  return (
    <header className="px-4 lg:px-6 h-16 flex items-center sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <Link href="#" className="flex items-center justify-center gap-2" prefetch={false}>
        <Feather className="h-6 w-6 text-primary" />
        <span className="text-xl font-bold font-headline text-foreground">Caminho da Alma</span>
      </Link>
      <nav className="ml-auto flex gap-4 sm:gap-6">
        {/* Future navigation links can be placed here */}
      </nav>
    </header>
  );
}
