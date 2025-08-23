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
    <section id="agendar" className="w-full py-12 md:py-24 lg:py-32 bg-background">
      <div className="container px-4 md:px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-24">
            <div className="flex flex-col justify-center space-y-6">
                <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-4xl md:text-5xl">Pronta para florescer?</h2>
                <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                    Sua jornada de autoconhecimento e bem-estar começa com um simples passo. Agende sua consulta e vamos juntas trilhar este caminho de transformação.
                </p>
                <Button asChild size="lg" className="w-fit text-lg py-6 px-8 rounded-full shadow-lg hover:shadow-xl transition-shadow duration-300">
                    <a href="https://wa.me/5511999999999?text=Olá,%20gostaria%20de%20agendar%20uma%20consulta." target="_blank" rel="noopener noreferrer">Agendar via WhatsApp</a>
                </Button>
            </div>
            <Card className="w-full max-w-lg mx-auto shadow-lg rounded-2xl">
              <CardHeader className="text-center">
                <div className="mx-auto bg-primary/10 rounded-full p-3 w-fit mb-4">
                  <MessageCircleQuestion className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="font-headline text-2xl">Ainda tem dúvidas?</CardTitle>
                <CardDescription className="text-base">
                    Nossa assistente de IA está aqui para ajudar a responder questões sobre terapia.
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
                          <FormLabel className="sr-only">Sua Pergunta</FormLabel>
                          <FormControl>
                            <Textarea rows={4} className="rounded-xl" placeholder="Ex: Como a TCC pode me ajudar com a ansiedade?" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <Button type="submit" disabled={isLoading} className="w-full rounded-full text-base py-5">
                      {isLoading ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Buscando resposta...
                        </>
                      ) : "Enviar Pergunta"}
                    </Button>
                  </form>
                </Form>

                {isLoading && !answer && (
                    <div className="mt-6 p-6 border rounded-xl bg-muted/50 flex flex-col items-center justify-center text-center">
                        <Loader2 className="h-8 w-8 animate-spin text-primary mb-4" />
                        <p className="text-muted-foreground font-medium">Analisando sua pergunta...</p>
                        <p className="text-sm text-muted-foreground mt-2 italic">&quot;{question}&quot;</p>
                    </div>
                )}
                
                {answer && (
                  <div className="mt-6 p-6 border rounded-xl bg-muted/50 space-y-6">
                    <div className="space-y-2">
                        <p className="font-bold text-muted-foreground">Sua pergunta:</p>
                        <p className="text-foreground italic">&quot;{question}&quot;</p>
                    </div>
                    <div className="space-y-2">
                        <p className="font-bold text-muted-foreground flex items-center gap-2">
                            <Sparkles className="h-5 w-5 text-primary" />
                            Resposta da Assistente Virtual:
                        </p>
                        <p className="text-foreground whitespace-pre-wrap leading-relaxed">{answer}</p>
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
