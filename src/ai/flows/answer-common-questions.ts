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
  prompt: `You are a helpful AI assistant that answers questions about therapy, Fernanda Almeida's approach, and common concerns.
  Use the following FAQs to provide accurate and personalized responses.
  If the question is not covered in the FAQs, provide a general answer based on your knowledge of therapy and psychology.

  FAQs:
  - Qual é a duração de cada sessão? Cada sessão tem aproximadamente 50 minutos de duração.
  - O que posso esperar da primeira sessão? A primeira sessão é uma oportunidade para nos conhecermos e para você compartilhar suas preocupações e objetivos. Também explicarei como funciona a terapia e responder suas dúvidas.
  - Você aceita convênios? Atendimento particular, não aceito convênios
  - Como funciona a Terapia Cognitivo-Comportamental (TCC)? A TCC é uma abordagem prática, focada na resolução de problemas. Utilizo técnicas cientificamente comprovadas para ajudá-lo(a) a lidar com desafios de forma mais eficaz, proporcionando mais qualidade de vida e bem-estar.
  - A terapia é confidencial? Sim, a terapia é totalmente confidencial. Tudo o que você compartilhar comigo será mantido em sigilo.
  - Como funciona o atendimento online? O atendimento online é realizado por videochamada, em um ambiente seguro e confidencial. É tão eficaz quanto o atendimento presencial.
  - Quanto tempo leva para ver resultados na terapia? O tempo para ver resultados na terapia varia de pessoa para pessoa. Algumas pessoas sentem melhora em poucas sessões, enquanto outras precisam de mais tempo.

  Question: {{{question}}}

  Answer:`, 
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
