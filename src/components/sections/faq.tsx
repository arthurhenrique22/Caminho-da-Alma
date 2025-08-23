import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion"

const faqItems = [
    {
        question: "Qual é a duração de cada sessão?",
        answer: "Cada sessão tem aproximadamente 50 minutos de duração."
    },
    {
        question: "O que posso esperar da primeira sessão?",
        answer: "A primeira sessão é uma oportunidade para nos conhecermos e para você compartilhar suas preocupações e objetivos. Também explicarei como funciona a terapia e responderei suas dúvidas."
    },
    {
        question: "Você aceita convênios?",
        answer: "O atendimento é particular, não aceito convênios. No entanto, você pode verificar com seu plano de saúde a possibilidade de reembolso."
    },
    {
        question: "Como funciona a Terapia Cognitivo-Comportamental (TCC)?",
        answer: "A TCC é uma abordagem prática, focada na resolução de problemas. Utilizo técnicas cientificamente comprovadas para ajudá-lo(a) a lidar com desafios de forma mais eficaz, proporcionando mais qualidade de vida e bem-estar."
    },
    {
        question: "A terapia é confidencial?",
        answer: "Sim, a terapia é totalmente confidencial. Tudo o que você compartilhar comigo será mantido em sigilo, seguindo o código de ética profissional."
    },
    {
        question: "Como funciona o atendimento online?",
        answer: "O atendimento online é realizado por videochamada, em um ambiente seguro e confidencial. É tão eficaz quanto o atendimento presencial, oferecendo mais flexibilidade e conforto."
    },
    {
        question: "Quanto tempo leva para ver resultados na terapia?",
        answer: "O tempo para ver resultados na terapia varia de pessoa para pessoa e depende dos objetivos de cada um. Algumas pessoas sentem melhora em poucas sessões, enquanto outras precisam de um processo mais longo."
    }
]

export function Faq() {
    return (
        <section className="w-full py-12 md:py-24 lg:py-32">
            <div className="container px-4 md:px-6">
                <div className="flex flex-col items-center justify-center space-y-4 text-center">
                    <div className="space-y-2">
                        <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl">Perguntas Frequentes</h2>
                        <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                            Encontre respostas para as dúvidas mais comuns sobre o processo terapêutico.
                        </p>
                    </div>
                </div>
                <div className="mx-auto max-w-3xl pt-10">
                    <Accordion type="single" collapsible className="w-full">
                        {faqItems.map((item, index) => (
                            <AccordionItem value={`item-${index + 1}`} key={index}>
                                <AccordionTrigger className="text-lg text-left">{item.question}</AccordionTrigger>
                                <AccordionContent className="text-base text-muted-foreground">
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
