import Image from "next/image";
import { Button } from "../ui/button";
import Link from "next/link";
import { BrainCircuit, Check } from 'lucide-react';

const tccPillars = [
    "Focada no presente e orientada para a resolução de problemas.",
    "Colaborativa: terapeuta e paciente trabalham juntos.",
    "Com base em evidências científicas de eficácia.",
    "Promove habilidades que você usará por toda a vida."
];


export function TccInfo() {
    return (
        <section id="tcc" className="w-full py-12 md:py-24 lg:py-32 bg-background">
            <div className="container px-4 md:px-6">
                <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
                     <Image
                        src="https://placehold.co/600x600.png"
                        width="600"
                        height="600"
                        alt="Ilustração sobre pensamentos e emoções"
                        data-ai-hint="brain illustration thoughts"
                        className="mx-auto overflow-hidden rounded-lg object-cover w-full max-w-sm sm:max-w-md md:max-w-lg shadow-lg"
                    />
                    <div className="flex flex-col justify-center space-y-6 text-center lg:text-left items-center lg:items-start">
                        <div className="space-y-4">
                            <div className="inline-block rounded-lg bg-secondary text-secondary-foreground px-3 py-1 text-sm font-medium flex items-center gap-2">
                                <BrainCircuit className="h-4 w-4" />
                                Minha Abordagem
                            </div>
                            <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-4xl">Terapia Cognitivo-Comportamental (TCC)</h2>
                            <p className="text-muted-foreground md:text-lg leading-relaxed max-w-[600px]">
                                A TCC é uma abordagem terapêutica estruturada e validada cientificamente. Ela parte do princípio de que nossos pensamentos, emoções e comportamentos estão conectados. O objetivo é identificar padrões disfuncionais e substituí-los por alternativas mais saudáveis e realistas.
                            </p>
                             <ul className="grid gap-3 text-left">
                                {tccPillars.map((pillar, index) => (
                                    <li key={index} className="flex items-start gap-3">
                                        <div className="bg-primary text-primary-foreground rounded-full p-1 mt-1 flex-shrink-0">
                                            <Check className="h-4 w-4" />
                                        </div>
                                        <span className="flex-1 text-muted-foreground">{pillar}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                         <Button asChild size="lg" className="w-fit">
                           <Link href="#faq">Saber mais</Link>
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    );
}
