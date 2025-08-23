import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Annoyed, BookOpen, BrainCircuit, HeartCrack, HeartPulse, ShieldAlert, Sparkles, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";

type TreatmentArea = {
    icon: LucideIcon;
    title: string;
    description: string;
};

const areas: TreatmentArea[] = [
    {
        icon: HeartPulse,
        title: "Ansiedade",
        description: "Sintomas de preocupação constante, insônia e dores no peito podem ser aliviados com o apoio certo."
    },
    {
        icon: Annoyed,
        title: "Depressão",
        description: "Se você sente tristeza profunda ou perda de interesse, a terapia oferece ferramentas para recuperar sua motivação."
    },
    {
        icon: Sparkles,
        title: "Autoestima",
        description: "Aprenda a melhorar sua autovalorização e fortalecer sua confiança para lidar com a insegurança."
    },
    {
        icon: BookOpen,
        title: "Autoconhecimento",
        description: "Explore suas emoções e atitudes para se compreender melhor e tomar decisões mais assertivas."
    },
    {
        icon: HeartCrack,
        title: "Luto",
        description: "Receba apoio para processar a dor de perdas significativas e encontrar uma forma de seguir em frente."
    },
    {
        icon: ShieldAlert,
        title: "Traumas",
        description: "Encontre a melhor maneira de lidar com os impactos de experiências do passado que deixaram cicatrizes emocionais."
    },
    {
        icon: Users,
        title: "Relacionamentos",
        description: "Melhore a comunicação e aprenda a lidar com os desafios nos relacionamentos para uma vida mais equilibrada."
    },
    {
        icon: BrainCircuit,
        title: "Estresse",
        description: "Aprenda a lidar com a pressão do dia a dia de forma eficaz para proteger sua saúde mental e física."
    },
];

export function TreatmentAreas() {
    return (
        <section className="w-full py-12 md:py-24 lg:py-32 bg-muted/50">
            <div className="container px-4 md:px-6">
                <div className="flex flex-col items-center justify-center space-y-4 text-center">
                    <div className="space-y-2">
                        <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl">Áreas de Atendimento</h2>
                        <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                            Atendimento online para jovens, adultos e idosos. (Atendimento particular, não aceito convênios)
                        </p>
                    </div>
                </div>
                <div className="mx-auto grid max-w-5xl gap-6 pt-12 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 lg:gap-8">
                    {areas.map((area) => {
                        const Icon = area.icon;
                        return (
                            <Card key={area.title} className="flex flex-col items-center text-center p-6">
                                <CardHeader className="p-0">
                                    <div className="bg-primary/20 rounded-full p-3 mb-4 inline-block">
                                       <Icon className="h-8 w-8 text-primary" />
                                    </div>
                                    <CardTitle className="text-xl font-bold font-headline">{area.title}</CardTitle>
                                </CardHeader>
                                <CardContent className="p-0 mt-2">
                                    <p className="text-sm text-muted-foreground">{area.description}</p>
                                </CardContent>
                            </Card>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
