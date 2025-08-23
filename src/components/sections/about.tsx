import Image from "next/image";

export function About() {
    return (
        <section className="w-full py-12 md:py-24 lg:py-32">
            <div className="container px-4 md:px-6">
                <div className="grid items-center gap-6 lg:grid-cols-2 lg:gap-12">
                    <Image
                        src="https://placehold.co/600x600.png"
                        width="600"
                        height="600"
                        alt="Fernanda Almeida"
                        data-ai-hint="professional portrait"
                        className="mx-auto aspect-square overflow-hidden rounded-xl object-cover sm:w-full lg:order-last"
                    />
                    <div className="flex flex-col justify-center space-y-4">
                        <div className="space-y-2">
                            <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl">Fernanda Almeida</h2>
                            <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                                Sou psicóloga com especialização em Terapia Cognitivo-Comportamental (TCC), uma abordagem que oferece estratégias eficazes para lidar com os desafios emocionais e comportamentais do dia a dia. Minha missão é ajudar você a compreender seus pensamentos, emoções e atitudes, para promover mudanças positivas e duradouras.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
