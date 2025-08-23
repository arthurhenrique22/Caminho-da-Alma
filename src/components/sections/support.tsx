import { CheckCircle2 } from 'lucide-react';

const supportPoints = [
    "Compreender e transformar pensamentos e comportamentos que geram sofrimento.",
    "Promover o autoconhecimento e fortalecer uma autoestima saudável.",
    "Aprimorar suas habilidades de comunicação e a qualidade dos seus relacionamentos.",
    "Desenvolver estratégias práticas para lidar com os desafios do dia a dia de forma resiliente."
];

export function Support() {
    return (
        <section className="w-full py-12 md:py-24 lg:py-32 bg-muted/50">
            <div className="container px-4 md:px-6">
                <div className="flex flex-col items-center justify-center space-y-4 text-center">
                    <div className="space-y-4">
                        <div className="inline-block rounded-lg bg-primary/10 text-primary px-3 py-1 text-sm font-medium">Meu Apoio</div>
                        <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-4xl md:text-5xl">Como a terapia pode te ajudar?</h2>
                        <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                            A terapia é um espaço seguro e sem julgamentos, onde você pode ser quem realmente é. Juntas, podemos trabalhar para:
                        </p>
                    </div>
                </div>
                <div className="mx-auto grid max-w-5xl items-start gap-x-12 gap-y-10 pt-12 sm:grid-cols-2">
                    {supportPoints.map((point, index) => (
                         <div key={index} className="flex items-start gap-4">
                            <CheckCircle2 className="mt-1 h-7 w-7 flex-shrink-0 text-primary" />
                            <p className="text-muted-foreground text-lg">
                                {point}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
