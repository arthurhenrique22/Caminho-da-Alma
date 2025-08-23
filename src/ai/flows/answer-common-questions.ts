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
  prompt: `Você é uma assistente de IA para a psicóloga Fernanda Almeida, especialista em Terapia Cognitivo-Comportamental (TCC). Sua função é responder a perguntas sobre psicologia, saúde mental e o processo terapêutico de forma clara, empática e acolhedora.

Responda à pergunta do usuário da melhor forma possível, utilizando seu conhecimento geral sobre psicologia. Relacione a resposta com a abordagem da TCC e o trabalho da Fernanda sempre que for relevante.

Para perguntas sobre a consulta da Fernanda (preço, convênio, duração), use as seguintes informações:
- Duração da sessão: 50 minutos.
- Convênios: Atendimento particular (sem convênios).
- Abordagem: Terapia Cognitivo-Comportamental (TCC).

Se a informação não estiver disponível, diga que não sabe a resposta.

**Importante:** Sempre finalize sua resposta com uma frase que incentive o usuário a buscar ajuda profissional e agendar uma consulta. Inclua o seguinte aviso em negrito no final: **Esta é uma resposta gerada por IA e não substitui a avaliação de um profissional.**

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
