import Image from "next/image";
import { Button } from "../ui/button";
import Link from "next/link";

export function AboutDetailed() {
    return (
        <section id="sobre" className="w-full py-12 md:py-24 lg:py-32 bg-muted/50">
            <div className="container px-4 md:px-6">
                <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
                    <div className="flex flex-col justify-center space-y-6">
                        <div className="space-y-4">
                            <div className="inline-block rounded-lg bg-primary/10 text-primary px-3 py-1 text-sm font-medium">Minha Jornada</div>
                            <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-4xl md:text-5xl">Sobre Mim - Fernanda Almeida</h2>
                            <p className="max-w-[600px] text-muted-foreground text-lg leading-relaxed">
                                Sou psicóloga com experiência em atendimentos individuais e grupais. Ao longo da minha trajetória, atuei em diversas instituições de saúde e estou finalizando a pós-graduação em Terapia Cognitivo-Comportamental. Tenho certificação internacional em TCC para Ansiedade e estou sempre buscando atualizações para oferecer o melhor suporte aos meus pacientes.
                            </p>
                            <p className="max-w-[600px] text-muted-foreground text-lg leading-relaxed">
                                Com ética, empatia e respeito, busco ajudar cada pessoa a avançar em sua jornada emocional, trabalhando junto com você em cada passo.
                            </p>
                        </div>
                        <Button asChild size="lg" className="w-fit rounded-full text-base py-6 px-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
                           <Link href="#agendar">Quero começar minha terapia</Link>
                        </Button>
                    </div>
                    <div className="relative group">
                        <div className="absolute -inset-2 bg-gradient-to-br from-primary/50 to-accent/50 rounded-2xl blur-lg opacity-50 group-hover:opacity-75 transition duration-1000 animate-tilt"></div>
                        <Image
                            src="https://placehold.co/600x600.png"
                            width="600"
                            height="600"
                            alt="Fernanda Almeida em ambiente profissional"
                            data-ai-hint="professional woman"
                            className="mx-auto aspect-square overflow-hidden rounded-2xl object-cover sm:w-full relative shadow-xl"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
