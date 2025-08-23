import Image from "next/image";
import { Button } from "../ui/button";
import Link from "next/link";
import { GraduationCap, Medal, Sparkles } from "lucide-react";

const certifications = [
    { icon: GraduationCap, text: "Pós-graduanda em Terapia Cognitivo-Comportamental" },
    { icon: Medal, text: "Certificação Internacional em TCC para Ansiedade" },
    { icon: Sparkles, text: "Constante atualização em cursos e congressos da área" },
];

export function AboutDetailed() {
    return (
        <section className="w-full py-12 md:py-24 lg:py-32 bg-background">
            <div className="container px-4 md:px-6">
                <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
                    <div className="flex flex-col justify-center space-y-6 text-center lg:text-left items-center lg:items-start">
                        <div className="space-y-4">
                            <div className="inline-block rounded-lg bg-secondary text-secondary-foreground px-3 py-1 text-sm font-medium">Minha Formação</div>
                            <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-4xl">Qualificação e Compromisso</h2>
                            <p className="max-w-[600px] text-muted-foreground md:text-lg">
                                Minha trajetória é marcada pela dedicação contínua aos estudos e pela busca de excelência no atendimento psicológico. Acredito que a atualização constante é fundamental para oferecer um suporte eficaz e alinhado às melhores práticas.
                            </p>
                        </div>
                        <ul className="grid gap-4 text-left">
                            {certifications.map((cert, index) => (
                                <li key={index} className="flex items-start gap-4">
                                    <div className="bg-primary/10 rounded-full p-2 flex-shrink-0">
                                        <cert.icon className="h-5 w-5 text-primary" />
                                    </div>
                                    <span className="flex-1 pt-1 text-muted-foreground">{cert.text}</span>
                                </li>
                            ))}
                        </ul>
                        <Button asChild size="lg" className="w-fit">
                           <Link href="#cta">Agende sua consulta</Link>
                        </Button>
                    </div>
                    <div className="relative group">
                        <Image
                            src="https://placehold.co/600x700.png"
                            width="600"
                            height="700"
                            alt="Fernanda Almeida em ambiente de consultório"
                            data-ai-hint="professional woman smiling"
                            className="mx-auto overflow-hidden rounded-lg object-cover object-center w-full max-w-sm sm:max-w-md md:max-w-lg shadow-lg"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
