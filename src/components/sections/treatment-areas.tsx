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
        description: "Aprenda a gerenciar a preocupação excessiva e os sintomas físicos, encontrando mais calma e serenidade."
    },
    {
        icon: Annoyed,
        title: "Depressão",
        description: "Encontre ferramentas para combater a tristeza persistente e redescobrir o prazer e a motivação na vida."
    },
    {
        icon: Sparkles,
        title: "Autoestima",
        description: "Fortaleça sua autoconfiança e amor-próprio, aprendendo a valorizar quem você é."
    },
    {
        icon: BookOpen,
        title: "Autoconhecimento",
        description: "Explore suas emoções e padrões para tomar decisões mais conscientes e alinhadas com seus valores."
    },
    {
        icon: HeartCrack,
        title: "Luto",
        description: "Receba apoio para atravessar a dor da perda, ressignificar memórias e encontrar um novo caminho."
    },
    {
        icon: ShieldAlert,
        title: "Traumas",
        description: "Um espaço seguro para processar experiências difíceis e curar feridas emocionais profundas."
    },
    {
        icon: Users,
        title: "Relacionamentos",
        description: "Melhore a comunicação, estabeleça limites saudáveis e construa relações mais fortes e significativas."
    },
    {
        icon: BrainCircuit,
        title: "Estresse",
        description: "Desenvolva estratégias eficazes para lidar com a pressão e o esgotamento do dia a dia."
    },
];

export function TreatmentAreas() {
    return (
        <section id="areas" className="w-full py-12 md:py-24 lg:py-32">
            <div className="container px-4 md:px-6">
                <div className="flex flex-col items-center justify-center space-y-4 text-center">
                    <div className="space-y-4">
                        <div className="inline-block rounded-lg bg-primary/10 text-primary px-3 py-1 text-sm font-medium">Como posso ajudar?</div>
                        <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-4xl md:text-5xl">Áreas de Atendimento</h2>
                        <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                            Ofereço atendimento online para jovens, adultos e idosos, com foco em diversas áreas para promover sua saúde mental e bem-estar.
                        </p>
                    </div>
                </div>
                <div className="mx-auto grid max-w-5xl gap-6 pt-12 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 lg:gap-8">
                    {areas.map((area) => {
                        const Icon = area.icon;
                        return (
                            <Card key={area.title} className="flex flex-col items-center text-center p-6 rounded-2xl shadow-sm hover:shadow-lg transition-shadow duration-300">
                                <CardHeader className="p-0">
                                    <div className="bg-primary/10 rounded-full p-4 mb-4 inline-block transform group-hover:scale-110 transition-transform duration-300">
                                       <Icon className="h-9 w-9 text-primary" />
                                    </div>
                                    <CardTitle className="text-xl font-bold font-headline">{area.title}</CardTitle>
                                </CardHeader>
                                <CardContent className="p-0 mt-3">
                                    <p className="text-sm text-muted-foreground leading-relaxed">{area.description}</p>
                                </CardContent>
                            </Card>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
