import Image from "next/image";
import { Button } from "../ui/button";
import Link from "next/link";

export function AboutDetailed() {
    return (
        <section className="w-full py-12 md:py-24 lg:py-32 bg-card">
            <div className="container px-4 md:px-6">
                <div className="grid items-center gap-6 lg:grid-cols-2 lg:gap-12">
                    <div className="flex flex-col justify-center space-y-4">
                        <div className="space-y-2">
                            <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl">Sobre Mim - Fernanda Almeida</h2>
                            <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                                Sou psicóloga com experiência em atendimentos individuais e grupais. Ao longo da minha trajetória, atuei em diversas instituições de saúde e estou finalizando a pós-graduação em Terapia Cognitivo-Comportamental. Tenho certificação internacional em TCC para Ansiedade e estou sempre buscando atualizações para oferecer o melhor suporte aos meus pacientes.
                            </p>
                            <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                                Com ética, empatia e respeito, busco ajudar cada pessoa a avançar em sua jornada emocional, trabalhando junto com você em cada passo.
                            </p>
                        </div>
                        <Button asChild size="lg" className="w-fit bg-accent text-accent-foreground hover:bg-accent/90">
                           <Link href="#agendar">Agendar Consulta</Link>
                        </Button>
                    </div>
                    <Image
                        src="https://placehold.co/600x600.png"
                        width="600"
                        height="600"
                        alt="Fernanda Almeida em ambiente profissional"
                        data-ai-hint="professional woman"
                        className="mx-auto aspect-square overflow-hidden rounded-xl object-cover sm:w-full"
                    />
                </div>
            </div>
        </section>
    );
}
