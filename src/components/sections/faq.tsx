import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion"
import { Feather } from "lucide-react";

const faqItems = [
    {
        question: "Qual é a duração de cada sessão?",
        answer: "Cada sessão de terapia é cuidadosamente planejada para ter 50 minutos de duração, um tempo ideal para explorarmos suas questões com profundidade e foco."
    },
    {
        question: "O que posso esperar da primeira sessão?",
        answer: "A primeira sessão é o nosso ponto de partida. É uma conversa aberta onde você poderá compartilhar suas preocupações e o que a trouxe até aqui. É também a minha oportunidade de apresentar como a TCC pode ajudar e esclarecer todas as suas dúvidas."
    },
    {
        question: "Você aceita convênios?",
        answer: "Atendo de forma particular para garantir um cuidado totalmente personalizado e sem as amarras burocráticas dos convênios. Você pode consultar seu plano sobre políticas de reembolso."
    },
    {
        question: "Como funciona a Terapia Cognitivo-Comportamental (TCC)?",
        answer: "A TCC é uma abordagem terapêutica dinâmica e colaborativa. Focamos em entender a relação entre seus pensamentos, sentimentos e comportamentos. Com técnicas práticas e validadas, você aprenderá a reestruturar padrões que causam sofrimento e a desenvolver novas habilidades para uma vida mais equilibrada."
    },
    {
        question: "A terapia é confidencial?",
        answer: "Absolutamente. O sigilo é a base da nossa relação terapêutica. Tudo o que for discutido em sessão é estritamente confidencial, conforme o código de ética da psicologia. Sinta-se segura para se abrir."
    },
    {
        question: "Como funciona o atendimento online?",
        answer: "O atendimento online oferece a mesma qualidade e eficácia do presencial, com o bônus do conforto e da flexibilidade. As sessões ocorrem por videochamada em uma plataforma segura, garantindo sua privacidade."
    },
]

export function Faq() {
    return (
        <section id="faq" className="w-full py-12 md:py-24 lg:py-32">
            <div className="container px-4 md:px-6">
                <div className="flex flex-col items-center justify-center space-y-4 text-center">
                    <div className="space-y-4">
                        <div className="inline-block rounded-lg bg-primary/10 text-primary px-3 py-1 text-sm font-medium">Dúvidas Comuns</div>
                        <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-4xl md:text-5xl">Esclarecendo suas perguntas</h2>
                        <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                            Aqui estão algumas das perguntas que mais recebo. Se a sua não estiver aqui, fique à vontade para perguntar à nossa assistente de IA.
                        </p>
                    </div>
                </div>
                <div className="mx-auto max-w-3xl pt-12">
                    <Accordion type="single" collapsible className="w-full space-y-4">
                        {faqItems.map((item, index) => (
                            <AccordionItem value={`item-${index + 1}`} key={index} className="bg-muted/50 rounded-xl border px-2">
                                <AccordionTrigger className="text-lg text-left font-medium hover:no-underline px-4 py-4">
                                  <div className="flex items-center gap-4">
                                    <Feather className="h-5 w-5 text-primary"/>
                                    {item.question}
                                  </div>
                                </AccordionTrigger>
                                <AccordionContent className="text-base text-muted-foreground px-6 pb-6 pt-2 leading-relaxed">
                                    {item.answer}
                                </AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>
                </div>
            </div>
        </section>
    );
}
