import Image from "next/image";
import Link from "next/link";
import { Button } from "../ui/button";

export function About() {
    return (
        <section id="sobre" className="w-full py-12 md:py-24 lg:py-32 bg-background">
            <div className="container px-4 md:px-6">
                <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
                    <div className="relative aspect-square">
                        <Image 
                            src="https://picsum.photos/600/600" 
                            alt="Fernanda Almeida, psicóloga" 
                            fill
                            className="rounded-lg object-cover shadow-lg"
                            data-ai-hint="professional woman smiling"
                        />
                    </div>
                    <div className="flex flex-col justify-center space-y-6">
                        <div className="space-y-4 text-center lg:text-left">
                            <div className="inline-block rounded-lg bg-secondary text-secondary-foreground px-3 py-1 text-sm font-medium">Sobre Mim</div>
                            <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-4xl md:text-5xl">Meu nome é Fernanda Almeida, sou psicóloga.</h2>
                            <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed mx-auto lg:mx-0">
                                Minha missão é oferecer um espaço seguro e acolhedor, onde você possa explorar suas emoções e desafios com confiança. Utilizando a Terapia Cognitivo-Comportamental (TCC), trabalho em colaboração com você para desenvolver ferramentas práticas que promovam mudanças positivas e duradouras.
                            </p>
                             <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed mx-auto lg:mx-0">
                                Acredito no poder do autoconhecimento como caminho para construir uma vida mais equilibrada e significativa. Vamos juntas nessa jornada?
                            </p>
                        </div>
                        <div className="flex justify-center lg:justify-start">
                            <Button asChild size="lg">
                                <Link href="#cta">Quero iniciar minha terapia</Link>
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
