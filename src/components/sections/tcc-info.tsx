import Image from "next/image";
import { Button } from "../ui/button";
import Link from "next/link";

export function TccInfo() {
    return (
        <section className="w-full py-12 md:py-24 lg:py-32">
            <div className="container px-4 md:px-6">
                <div className="grid items-center gap-6 lg:grid-cols-2 lg:gap-12">
                     <Image
                        src="https://placehold.co/600x400.png"
                        width="600"
                        height="400"
                        alt="Ambiente de terapia"
                        data-ai-hint="therapy office"
                        className="mx-auto overflow-hidden rounded-xl object-cover sm:w-full"
                    />
                    <div className="flex flex-col justify-center space-y-4">
                        <div className="space-y-2">
                            <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">Abordagem</div>
                            <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl">Sobre a Terapia Cognitivo-Comportamental (TCC)</h2>
                            <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                                A TCC é uma abordagem prática, focada na resolução de problemas. Utilizo técnicas cientificamente comprovadas para ajudá-lo(a) a lidar com desafios de forma mais eficaz, proporcionando mais qualidade de vida e bem-estar.
                            </p>
                             <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                                Atendo casos simples e complexos, com um foco claro na promoção de uma vida mais saudável e equilibrada.
                            </p>
                        </div>
                         <Button asChild size="lg" className="w-fit bg-accent text-accent-foreground hover:bg-accent/90">
                           <Link href="#agendar">Agendar Consulta</Link>
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    );
}
