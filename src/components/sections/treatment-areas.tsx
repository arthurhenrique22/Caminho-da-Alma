import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Zap, ShieldOff, Smile, Users, HeartCrack, Brain, LifeBuoy, Star } from "lucide-react";
import type { LucideIcon } from "lucide-react";

type TreatmentArea = {
    icon: LucideIcon;
    title: string;
    description: string;
};

const areas: TreatmentArea[] = [
    {
        icon: Zap,
        title: "Ansiedade",
        description: "Gerencie preocupações, medos e sintomas físicos para encontrar mais calma."
    },
    {
        icon: ShieldOff,
        title: "Depressão",
        description: "Encontre caminhos para superar a tristeza e redescobrir o sentido na vida."
    },
    {
        icon: Smile,
        title: "Autoestima",
        description: "Fortaleça seu amor-próprio e desenvolva uma relação mais positiva consigo."
    },
    {
        icon: Users,
        title: "Relacionamentos",
        description: "Melhore sua comunicação e construa vínculos interpessoais mais saudáveis."
    },
    {
        icon: HeartCrack,
        title: "Fases de Luto",
        description: "Apoio para processar perdas e ressignificar sua jornada após momentos difíceis."
    },
    {
        icon: Brain,
        title: "Estresse e Burnout",
        description: "Desenvolva estratégias para lidar com a pressão e o esgotamento profissional."
    },
    {
        icon: LifeBuoy,
        title: "Traumas",
        description: "Processamento de eventos difíceis em um ambiente seguro e acolhedor."
    },
    {
        icon: Star,
        title: "Autoconhecimento",
        description: "Aprofunde a compreensão sobre si para uma vida mais autêntica e realizada."
    },
];

export function TreatmentAreas() {
    return (
        <section id="areas" className="w-full py-12 md:py-24 lg:py-32 bg-muted/30">
            <div className="container px-4 md:px-6">
                <div className="flex flex-col items-center justify-center space-y-4 text-center">
                    <div className="space-y-4">
                        <div className="inline-block rounded-lg bg-secondary text-secondary-foreground px-3 py-1 text-sm font-medium">Como Posso Ajudar</div>
                        <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-4xl">Áreas de Atendimento</h2>
                        <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                            Atendo jovens e adultos em diversas questões, sempre com uma abordagem ética, empática e focada nas suas necessidades individuais.
                        </p>
                    </div>
                </div>
                <div className="mx-auto grid max-w-5xl gap-6 pt-12 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                    {areas.map((area) => {
                        const Icon = area.icon;
                        return (
                            <Card key={area.title} className="flex flex-col text-left p-6 rounded-lg border-transparent shadow-sm transition-all hover:shadow-lg hover:-translate-y-1 bg-background/50 hover:bg-background">
                                <CardHeader className="p-0 flex-row items-center gap-4">
                                    <div className="bg-primary/10 rounded-lg p-3">
                                       <Icon className="h-7 w-7 text-primary" />
                                    </div>
                                    <CardTitle className="text-xl font-bold font-headline">{area.title}</CardTitle>
                                </CardHeader>
                                <CardContent className="p-0 mt-4 flex-1">
                                    <CardDescription className="text-base text-muted-foreground leading-relaxed">{area.description}</CardDescription>
                                </CardContent>
                            </Card>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
