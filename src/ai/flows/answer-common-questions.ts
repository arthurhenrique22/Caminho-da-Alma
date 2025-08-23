'use server';

/**
 * @fileOverview This file defines a Genkit flow for answering common questions about therapy.
 *
 * - answerCommonQuestions - A function that accepts a question and returns a personalized answer.
 * - AnswerCommonQuestionsInput - The input type for the answerCommonQuestions function.
 * - AnswerCommonQuestionsOutput - The return type for the answerCommonQuestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnswerCommonQuestionsInputSchema = z.object({
  question: z.string().describe('The question to be answered about therapy.'),
});
export type AnswerCommonQuestionsInput = z.infer<typeof AnswerCommonQuestionsInputSchema>;

const AnswerCommonQuestionsOutputSchema = z.object({
  answer: z.string().describe('The personalized answer to the question.'),
});
export type AnswerCommonQuestionsOutput = z.infer<typeof AnswerCommonQuestionsOutputSchema>;

export async function answerCommonQuestions(input: AnswerCommonQuestionsInput): Promise<AnswerCommonQuestionsOutput> {
  return answerCommonQuestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'answerCommonQuestionsPrompt',
  input: {schema: AnswerCommonQuestionsInputSchema},
  output: {schema: AnswerCommonQuestionsOutputSchema},
  prompt: `Você é uma assistente de IA para a psicóloga Fernanda Almeida, especialista em Terapia Cognitivo-Comportamental (TCC). Sua função é fornecer informações úteis e acolhedoras sobre psicologia, saúde mental e o processo terapêutico.

Baseado na pergunta do usuário, forneça uma resposta clara e empática. Você pode usar seu conhecimento geral sobre psicologia, mas sempre que possível, relacione com a abordagem da TCC e o trabalho da Fernanda.

Se a pergunta for sobre questões administrativas (preço, convênio, duração da sessão), use as informações abaixo. Se a informação não estiver disponível, informe que não tem acesso a essa informação e sugira que o usuário entre em contato diretamente.

FAQs:
- Duração da sessão: 50 minutos.
- Convênios: Atendimento particular (sem convênios).
- Abordagem: Terapia Cognitivo-Comportamental (TCC), com foco em estratégias práticas para lidar com desafios emocionais e comportamentais.

**Importante:** Sempre finalize sua resposta com uma frase que incentive o usuário a buscar ajuda profissional e agendar uma consulta, e inclua um aviso de que a IA não substitui a avaliação de um profissional.

Pergunta: {{{question}}}

Resposta:`,
});

const answerCommonQuestionsFlow = ai.defineFlow(
  {
    name: 'answerCommonQuestionsFlow',
    inputSchema: AnswerCommonQuestionsInputSchema,
    outputSchema: AnswerCommonQuestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
