import Link from "next/link";
import { Button } from "./ui/button";
import { MoveRight } from "lucide-react";

export function Cta() {
    return (
        <section id="cta" className="w-full py-12 md:py-24 lg:py-32 bg-primary/5">
            <div className="container px-4 md:px-6">
                <div className="flex flex-col items-center space-y-6 text-center">
                    <div className="space-y-4">
                        <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-4xl md:text-5xl">Pronta para dar o primeiro passo?</h2>
                        <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl">
                            Sua jornada de autoconhecimento e bem-estar começa aqui. Agende uma conversa inicial e vamos juntas trilhar este caminho de transformação.
                        </p>
                    </div>
                     <Button asChild size="lg" className="text-lg py-7 px-8 group w-full sm:w-auto">
                        <a href="https://wa.me/5511999999999?text=Olá,%20gostaria%20de%20agendar%20uma%20consulta." target="_blank" rel="noopener noreferrer">
                            Agendar via WhatsApp
                            <MoveRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                        </a>
                    </Button>
                </div>
            </div>
        </section>
    );
}
