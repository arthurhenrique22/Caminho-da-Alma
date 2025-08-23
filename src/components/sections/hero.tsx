import { Button } from "@/components/ui/button";
import Link from "next/link";
import { MoveRight } from 'lucide-react';

export function Hero() {
  return (
    <section className="w-full py-20 md:py-32 lg:py-40 bg-gradient-to-b from-background to-muted/50">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center space-y-8 text-center">
          <div className="space-y-6">
            <h1 className="text-4xl font-bold font-headline tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl text-foreground max-w-4xl mx-auto">
              Encontre seu equilíbrio, floresça em sua jornada.
            </h1>
            <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl text-lg">
              Acolhimento, escuta e técnicas eficazes para você trilhar um caminho de autoconhecimento e bem-estar. A terapia é um ato de coragem e amor-próprio.
            </p>
          </div>
          <Button asChild size="lg" className="text-lg py-6 px-8 rounded-full shadow-lg hover:shadow-xl transition-shadow duration-300 group">
            <Link href="#agendar">
              Agende sua Consulta
              <MoveRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
