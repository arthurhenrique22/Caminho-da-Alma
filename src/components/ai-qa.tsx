"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { answerCommonQuestions } from "@/ai/flows/answer-common-questions";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Loader2, MessageCircleQuestion, Sparkles, AlertTriangle } from "lucide-react";
import { Textarea } from "./ui/textarea";
import { Alert, AlertDescription } from "./ui/alert";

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
    <section id="ai-assistant" className="w-full py-12 md:py-24 lg:py-32 bg-muted/30">
      <div className="container px-4 md:px-6">
          <Card className="w-full max-w-3xl mx-auto shadow-none border-0 sm:border sm:shadow-sm bg-transparent sm:bg-card">
            <CardHeader className="text-center px-4 sm:px-6">
              <div className="mx-auto bg-primary/10 rounded-full p-3 w-fit mb-4">
                <MessageCircleQuestion className="h-8 w-8 text-primary" />
              </div>
              <CardTitle className="font-headline text-3xl">Ainda tem dúvidas?</CardTitle>
              <CardDescription className="text-base text-muted-foreground max-w-prose mx-auto">
                  Minha assistente virtual pode responder perguntas comuns sobre o processo terapêutico, a abordagem TCC e outros tópicos relacionados à psicologia.
              </CardDescription>
            </CardHeader>
            <CardContent className="px-4 sm:px-6">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                  <FormField
                    control={form.control}
                    name="question"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="sr-only">Sua Pergunta</FormLabel>
                        <FormControl>
                          <Textarea rows={4} className="bg-background" placeholder="Ex: Como a TCC pode me ajudar com a ansiedade?" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" disabled={isLoading} className="w-full text-base py-5">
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
                  <div className="mt-6 p-6 border rounded-lg bg-background flex flex-col items-center justify-center text-center">
                      <Loader2 className="h-8 w-8 animate-spin text-primary mb-4" />
                      <p className="text-muted-foreground font-medium">Analisando sua pergunta...</p>
                      <p className="text-sm text-muted-foreground mt-2 italic">&quot;{question}&quot;</p>
                  </div>
              )}
              
              {answer && (
                <div className="mt-6 space-y-6">
                  <div className="p-6 border rounded-lg bg-background space-y-6">
                    <div className="space-y-2">
                        <p className="font-semibold text-muted-foreground">Sua pergunta:</p>
                        <p className="text-foreground italic">&quot;{question}&quot;</p>
                    </div>
                    <div className="space-y-2">
                        <p className="font-semibold text-muted-foreground flex items-center gap-2">
                            <Sparkles className="h-5 w-5 text-primary" />
                            Resposta da Assistente:
                        </p>
                        <p className="text-foreground whitespace-pre-wrap leading-relaxed">{answer.replace(/\*\*Esta é uma resposta gerada por IA e não substitui a avaliação de um profissional\.\*\*/g, '').trim()}</p>
                    </div>
                  </div>
                  <Alert variant="default" className="bg-amber-100/60 dark:bg-amber-900/20 border-amber-200/80 dark:border-amber-900/40">
                    <AlertTriangle className="h-5 w-5 text-amber-600 dark:text-amber-400" />
                    <AlertDescription className="text-amber-900 dark:text-amber-200">
                      Esta é uma resposta gerada por IA e não substitui a avaliação de um profissional. Para um diagnóstico preciso, agende uma consulta.
                    </AlertDescription>
                  </Alert>
                </div>
              )}
            </CardContent>
          </Card>
      </div>
    </section>
  );
}
