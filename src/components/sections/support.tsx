import { CheckCircle2 } from 'lucide-react';

const supportPoints = [
    "Compreender e transformar pensamentos e comportamentos que estão prejudicando sua vida.",
    "Promover o autoconhecimento e o fortalecimento da autoestima.",
    "Melhorar suas habilidades de comunicação e como lidar com os outros ao seu redor.",
    "Desenvolver estratégias práticas para lidar com os desafios do cotidiano de forma mais saudável."
];

export function Support() {
    return (
        <section className="w-full py-12 md:py-24 lg:py-32 bg-card">
            <div className="container px-4 md:px-6">
                <div className="flex flex-col items-center justify-center space-y-4 text-center">
                    <div className="space-y-2">
                        <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">Apoio</div>
                        <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl">Como posso te apoiar?</h2>
                        <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                            A terapia é um espaço seguro e sem julgamentos, onde você pode ser você mesmo(a). Juntos(as), podemos trabalhar para:
                        </p>
                    </div>
                </div>
                <div className="mx-auto grid max-w-5xl items-start gap-8 pt-12 sm:grid-cols-2 md:gap-12">
                    {supportPoints.map((point, index) => (
                         <div key={index} className="flex items-start gap-4">
                            <CheckCircle2 className="mt-1 h-6 w-6 flex-shrink-0 text-primary" />
                            <p className="text-muted-foreground">
                                {point}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
