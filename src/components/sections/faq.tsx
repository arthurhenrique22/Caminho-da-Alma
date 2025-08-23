import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion"
import { HelpCircle } from "lucide-react";

const faqItems = [
    {
        question: "Qual é a duração de cada sessão de terapia?",
        answer: "Cada sessão tem duração de 50 minutos. É um tempo pensado para que possamos explorar suas questões com a devida atenção e profundidade, garantindo o melhor aproveitamento do nosso encontro."
    },
    {
        question: "Como funciona a primeira consulta?",
        answer: "A primeira consulta é nosso ponto de partida. Será um momento de acolhimento para que você possa compartilhar suas preocupações, e para que eu possa entender suas necessidades. Explicarei como a TCC pode ajudar e definiremos juntos os próximos passos."
    },
    {
        question: "Qual a frequência ideal para as sessões?",
        answer: "Normalmente, recomendo sessões semanais, especialmente no início do processo terapêutico. Essa frequência nos permite construir um bom vínculo e dar andamento consistente ao tratamento. A periodicidade pode ser ajustada conforme a sua necessidade e evolução."
    },
    {
        question: "O atendimento é online ou presencial?",
        answer: "Ofereço atendimento exclusivamente online, através de plataformas de videochamada seguras e sigilosas. Isso proporciona maior flexibilidade e conforto, permitindo que você realize a sessão de onde se sentir mais à vontade."
    },
    {
        question: "Você atende por plano de saúde?",
        answer: "O atendimento é particular. No entanto, forneço recibo para que você possa solicitar o reembolso junto ao seu plano de saúde, caso ele ofereça essa opção. Verifique as condições diretamente com sua operadora."
    },
    {
        question: "Qual o diferencial da Terapia Cognitivo-Comportamental (TCC)?",
        answer: "A TCC é uma abordagem focada, prática e colaborativa. Ela se baseia na ideia de que nossos pensamentos, emoções e comportamentos estão interligados. O objetivo é identificar e modificar padrões disfuncionais, desenvolvendo habilidades para lidar com desafios de forma mais eficaz e saudável."
    },
]

export function Faq() {
    return (
        <section id="faq" className="w-full py-12 md:py-24 lg:py-32 bg-muted/30">
            <div className="container px-4 md:px-6">
                <div className="flex flex-col items-center justify-center space-y-4 text-center">
                    <div className="space-y-4">
                        <div className="inline-block rounded-lg bg-secondary text-secondary-foreground px-3 py-1 text-sm font-medium">Dúvidas Comuns</div>
                        <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-4xl">Perguntas Frequentes</h2>
                        <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                            Reuni aqui algumas das perguntas mais comuns. Se a sua dúvida não estiver listada, você pode perguntar para a assistente virtual ou entrar em contato.
                        </p>
                    </div>
                </div>
                <div className="mx-auto max-w-3xl pt-12">
                    <Accordion type="single" collapsible className="w-full space-y-4">
                        {faqItems.map((item, index) => (
                            <AccordionItem value={`item-${index + 1}`} key={index} className="bg-background rounded-lg border">
                                <AccordionTrigger className="text-lg text-left font-medium hover:no-underline px-6 py-4">
                                  <div className="flex items-center gap-4">
                                    <HelpCircle className="h-6 w-6 text-primary flex-shrink-0"/>
                                    <span className="flex-1">{item.question}</span>
                                  </div>
                                </AccordionTrigger>
                                <AccordionContent className="text-base text-muted-foreground px-6 pb-6 pt-0 leading-relaxed">
                                    <div className="pl-10">{item.answer}</div>
                                </AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>
                </div>
            </div>
        </section>
    );
}
