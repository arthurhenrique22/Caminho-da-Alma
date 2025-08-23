"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { answerCommonQuestions } from "@/ai/flows/answer-common-questions";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Loader2, MessageCircleQuestion, Sparkles } from "lucide-react";
import { Textarea } from "./ui/textarea";

const FormSchema = z.object({
  question: z.string().min(10, {
    message: "Sua pergunta deve ter pelo menos 10 caracteres.",
  }),
});

export default function AiQa() {
  const [answer, setAnswer] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [question, setQuestion] =useState<string | null>(null);

  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      question: "",
    },
  });

  async function onSubmit(data: z.infer<typeof FormSchema>) {
    setIsLoading(true);
    setAnswer(null);
    setQuestion(data.question);
    try {
      const response = await answerCommonQuestions({ question: data.question });
      setAnswer(response.answer);
    } catch (error) {
      console.error(error);
      setAnswer("Desculpe, não consegui encontrar uma resposta. Tente novamente mais tarde.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <section id="agendar" className="w-full py-12 md:py-24 lg:py-32 bg-muted/50">
      <div className="container px-4 md:px-6">
        <div className="grid gap-10 lg:grid-cols-2">
            <div className="space-y-4">
                <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-4xl md:text-5xl">Pronto para começar?</h2>
                <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                    Agende sua consulta para dar o primeiro passo em sua jornada de autoconhecimento e bem-estar. Se tiver alguma dúvida, pode perguntar para nossa assistente virtual.
                </p>
                <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
                    <a href="https://wa.me/5511999999999?text=Olá,%20gostaria%20de%20agendar%20uma%20consulta." target="_blank" rel="noopener noreferrer">Agendar via WhatsApp</a>
                </Button>
            </div>
            <Card className="w-full max-w-lg mx-auto">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <MessageCircleQuestion className="h-8 w-8 text-primary" />
                  <CardTitle className="font-headline text-2xl">Tire suas dúvidas</CardTitle>
                </div>
                <CardDescription>
                    Nossa assistente virtual pode responder perguntas comuns sobre a terapia.
                    <br />
                    <span className="text-xs italic text-muted-foreground/80">Atenção: A resposta da IA não substitui a avaliação de um profissional.</span>
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                    <FormField
                      control={form.control}
                      name="question"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Sua Pergunta</FormLabel>
                          <FormControl>
                            <Textarea placeholder="Como a terapia pode me ajudar com a ansiedade?" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <Button type="submit" disabled={isLoading} className="w-full">
                      {isLoading ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Perguntando...
                        </>
                      ) : "Enviar Pergunta"}
                    </Button>
                  </form>
                </Form>

                {isLoading && !answer && (
                    <div className="mt-6 p-4 border rounded-lg bg-background flex flex-col items-center justify-center text-center">
                        <Loader2 className="h-8 w-8 animate-spin text-primary mb-4" />
                        <p className="text-muted-foreground font-medium">Buscando a melhor resposta...</p>
                        <p className="text-sm text-muted-foreground mt-2 italic">&quot;{question}&quot;</p>
                    </div>
                )}
                
                {answer && (
                  <div className="mt-6 p-4 border rounded-lg bg-background space-y-4">
                    <div className="space-y-2">
                        <p className="font-bold text-muted-foreground">Sua pergunta:</p>
                        <p className="text-foreground italic">&quot;{question}&quot;</p>
                    </div>
                    <div className="space-y-2">
                        <p className="font-bold text-muted-foreground flex items-center gap-2">
                            <Sparkles className="h-5 w-5 text-primary" />
                            Resposta:
                        </p>
                        <p className="text-foreground whitespace-pre-wrap">{answer}</p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
        </div>
      </div>
    </section>
  );
}
