"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { MessageCircleQuestion } from "lucide-react";
import { Textarea } from "./ui/textarea";

const FormSchema = z.object({
  question: z.string().min(10, {
    message: "Sua pergunta deve ter pelo menos 10 caracteres.",
  }),
});

export default function AiQa() {
  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      question: "",
    },
  });

  function onSubmit(data: z.infer<typeof FormSchema>) {
    const phoneNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '5511999999999';
    const message = encodeURIComponent(data.question);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;
    window.open(whatsappUrl, '_blank');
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
                  Tem alguma pergunta específica? Envie-a diretamente para mim pelo WhatsApp e terei prazer em responder.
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
                  <Button type="submit" className="w-full text-base py-5">
                    Enviar via WhatsApp
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
      </div>
    </section>
  );
}
