import Image from "next/image";
import { Button } from "../ui/button";
import Link from "next/link";
import { BrainCircuit } from 'lucide-react';

export function TccInfo() {
    return (
        <section id="tcc" className="w-full py-12 md:py-24 lg:py-32">
            <div className="container px-4 md:px-6">
                <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
                     <div className="relative group">
                        <div className="absolute -inset-2 bg-gradient-to-br from-primary/50 to-accent/50 rounded-2xl blur-lg opacity-50 group-hover:opacity-75 transition duration-1000 animate-tilt"></div>
                        <Image
                            src="https://placehold.co/600x400.png"
                            width="600"
                            height="400"
                            alt="Diagrama ilustrando a TCC"
                            data-ai-hint="therapy diagram"
                            className="mx-auto overflow-hidden rounded-2xl object-cover sm:w-full shadow-xl relative"
                        />
                    </div>
                    <div className="flex flex-col justify-center space-y-6">
                        <div className="space-y-4">
                            <div className="inline-block rounded-lg bg-primary/10 text-primary px-3 py-1 text-sm font-medium flex items-center gap-2">
                                <BrainCircuit className="h-4 w-4" />
                                Abordagem
                            </div>
                            <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-4xl md:text-5xl">O poder da Terapia Cognitivo-Comportamental</h2>
                            <p className="max-w-[600px] text-muted-foreground text-lg leading-relaxed">
                                A TCC é uma abordagem terapêutica focada em resultados práticos e baseada em evidências científicas. Ela nos ajuda a entender como nossos pensamentos influenciam nossas emoções e comportamentos.
                            </p>
                             <p className="max-w-[600px] text-muted-foreground text-lg leading-relaxed">
                                 Juntas, identificaremos padrões de pensamento disfuncionais e desenvolveremos estratégias para modificá-los, resultando em mais qualidade de vida, bem-estar e resiliência para lidar com os desafios.
                            </p>
                        </div>
                         <Button asChild size="lg" className="w-fit rounded-full text-base py-6 px-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
                           <Link href="#faq">Saber mais sobre a TCC</Link>
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    );
}
