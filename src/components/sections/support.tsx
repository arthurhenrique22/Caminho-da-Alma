import { Check } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';

const supportPoints = [
    "Compreender e modificar pensamentos e comportamentos que causam sofrimento.",
    "Desenvolver autoestima e autoconfiança para uma vida mais plena.",
    "Aprender a manejar o estresse e a ansiedade no dia a dia.",
    "Melhorar a qualidade dos seus relacionamentos interpessoais.",
    "Encontrar novas formas de lidar com as adversidades e desafios da vida.",
    "Promover o autoconhecimento como ferramenta de transformação pessoal."
];

export function Support() {
    return (
        <section className="w-full py-12 md:py-24 lg:py-32 bg-muted/30">
            <div className="container px-4 md:px-6">
                <div className="flex flex-col items-center justify-center space-y-4 text-center">
                    <div className="space-y-4">
                        <div className="inline-block rounded-lg bg-secondary text-secondary-foreground px-3 py-1 text-sm font-medium">Meu Apoio</div>
                        <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-4xl">Como a terapia pode transformar sua vida</h2>
                        <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                            A terapia é um investimento em você. É um processo colaborativo onde, juntas, podemos trabalhar para:
                        </p>
                    </div>
                </div>
                <div className="mx-auto grid max-w-5xl gap-6 pt-12 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 text-left">
                    {supportPoints.map((point, index) => (
                         <div key={index} className="flex items-start gap-4">
                            <div className="bg-primary text-primary-foreground rounded-full p-1 mt-1 flex-shrink-0">
                                <Check className="h-4 w-4" />
                            </div>
                            <p className="text-muted-foreground text-base flex-1">
                                {point}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
