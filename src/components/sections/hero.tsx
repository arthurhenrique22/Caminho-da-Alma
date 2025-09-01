import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowDown } from 'lucide-react';

export function Hero() {
  return (
    <section className="w-full py-24 md:py-32 lg:py-40 bg-gradient-to-br from-background via-secondary to-background">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center space-y-8 text-center">
          <div className="space-y-6">
            <h1 className="text-4xl font-headline font-semibold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl text-foreground max-w-4xl mx-auto">
              Acolhimento e técnica para sua jornada de bem-estar
            </h1>
            <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl text-lg">
              Psicóloga especialista em Terapia Cognitivo-Comportamental. Encontre um espaço seguro para seu autoconhecimento e desenvolvimento emocional.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
            <Button asChild size="lg" className="text-lg py-7 px-8 w-full sm:w-auto">
              <Link href="#cta">
                Agende sua Consulta
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="text-lg py-7 px-8 w-full sm:w-auto bg-background/50">
              <Link href="#sobre">
                Conheça meu trabalho
                <ArrowDown className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
