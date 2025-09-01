import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Quote } from "lucide-react";

const testimonials = [
  {
    name: "Ana P.",
    initials: "AP",
    title: "Paciente de Terapia de Ansiedade",
    quote: "A Fernanda me ajudou a entender minhas crises de ansiedade e me deu ferramentas práticas para lidar com elas. Hoje me sinto muito mais no controle e confiante. Sou muito grata!",
  },
  {
    name: "Carlos E.",
    initials: "CE",
    title: "Paciente de Terapia de Casal",
    quote: "A terapia com a Fernanda foi um divisor de águas no meu relacionamento. Aprendemos a nos comunicar melhor e a resolver nossos conflitos de forma saudável. Recomendo de olhos fechados.",
  },
  {
    name: "Juliana M.",
    initials: "JM",
    title: "Paciente de Terapia para Autoestima",
    quote: "Eu não tinha ideia do quanto minha baixa autoestima estava impactando minha vida. A Fernanda me guiou em um processo de autoconhecimento e hoje me sinto uma nova mulher, muito mais segura.",
  },
  {
    name: "Rafael T.",
    initials: "RT",
    title: "Paciente de Terapia para Burnout",
    quote: "Cheguei no consultório esgotado e sem perspectiva. A TCC me ajudou a reestruturar minha rotina e meus pensamentos, prevenindo um colapso. Foi essencial para minha saúde mental e carreira.",
  },
];


export function Testimonials() {
  return (
    <section id="depoimentos" className="w-full py-12 md:py-24 lg:py-32 bg-background">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-4">
                <div className="inline-block rounded-lg bg-secondary text-secondary-foreground px-3 py-1 text-sm font-medium">O que dizem sobre mim</div>
                <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-4xl">Depoimentos que inspiram</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                    A maior recompensa do meu trabalho é ver a transformação na vida dos meus pacientes.
                </p>
            </div>
        </div>
        <Carousel className="w-full max-w-4xl mx-auto pt-12" opts={{loop: true}}>
          <CarouselContent>
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={index}>
                <div className="p-1">
                  <Card className="bg-muted/30 border-0 shadow-none">
                    <CardContent className="flex flex-col items-center justify-center p-8 text-center">
                      <Quote className="w-10 h-10 text-primary/50 mb-4" />
                      <p className="text-lg md:text-xl text-foreground/80 max-w-2xl mx-auto">
                        &ldquo;{testimonial.quote}&rdquo;
                      </p>
                      <div className="mt-6 flex items-center gap-4">
                         <Avatar>
                          <AvatarImage src={`https://i.pravatar.cc/150?u=${testimonial.name}`} />
                          <AvatarFallback>{testimonial.initials}</AvatarFallback>
                        </Avatar>
                        <div className="flex flex-col items-start">
                          <p className="font-semibold text-foreground">{testimonial.name}</p>
                          <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden sm:flex" />
          <CarouselNext className="hidden sm:flex" />
        </Carousel>
      </div>
    </section>
  );
}
