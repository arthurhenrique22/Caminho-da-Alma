import { Button } from "@/components/ui/button";
import Link from "next/link";

export function Hero() {
  return (
    <section className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center space-y-6 text-center">
          <div className="space-y-4">
            <h1 className="text-4xl font-bold font-headline tracking-tighter sm:text-5xl md:text-6xl text-foreground">
              Bem-vindo(a) ao seu espaço de autoconhecimento e cuidado emocional.
            </h1>
            <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
              Passar por momentos difíceis é parte da vida, mas saber que você não está sozinho(a) pode fazer toda a diferença. A terapia é um passo importante e corajoso para reconquistar seu bem-estar, e estou aqui para oferecer o apoio necessário para que você se sinta acolhido(a) e compreendido(a).
            </p>
          </div>
          <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
            <Link href="#agendar">Vamos Conversar</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
