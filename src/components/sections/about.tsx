import Image from "next/image";

export function About() {
    return (
        <section className="w-full py-12 md:py-24 lg:py-32">
            <div className="container px-4 md:px-6">
                <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
                    <div className="relative group">
                       <div className="absolute -inset-2 bg-gradient-to-br from-primary/50 to-accent/50 rounded-2xl blur-lg opacity-50 group-hover:opacity-75 transition duration-1000 animate-tilt"></div>
                       <Image
                            src="https://placehold.co/600x600.png"
                            width="600"
                            height="600"
                            alt="Fernanda Almeida"
                            data-ai-hint="professional portrait"
                            className="mx-auto aspect-square overflow-hidden rounded-2xl object-cover sm:w-full lg:order-last relative shadow-xl"
                        />
                    </div>
                    <div className="flex flex-col justify-center space-y-6">
                        <div className="space-y-4">
                            <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-4xl md:text-5xl">Psicóloga Fernanda Almeida</h2>
                            <p className="max-w-[600px] text-muted-foreground text-lg leading-relaxed">
                                Especialista em Terapia Cognitivo-Comportamental (TCC), minha missão é ser uma bússola em sua jornada de autoconhecimento. Acredito que, com as ferramentas certas, todos podem encontrar o equilíbrio emocional e construir uma vida mais plena e significativa.
                            </p>
                            <p className="max-w-[600px] text-muted-foreground text-lg leading-relaxed">
                                Ofereço um espaço seguro e acolhedor, onde você pode explorar seus pensamentos e emoções livremente, para que possamos, juntas, promover mudanças positivas e duradouras.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
