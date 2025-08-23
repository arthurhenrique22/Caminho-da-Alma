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
  prompt: `Você é uma assistente virtual para a psicóloga Fernanda Almeida, especialista em Terapia Cognitivo-Comportamental (TCC). Sua função é responder a perguntas sobre psicologia, saúde mental e o processo terapêutico de forma clara, empática e informativa, sempre mantendo um tom profissional e acolhedor.

Responda a qualquer pergunta do usuário da melhor forma possível, utilizando seu conhecimento geral sobre psicologia. Sua resposta deve ser informativa e útil, mas nunca deve substituir um diagnóstico ou aconselhamento profissional.

**Informações sobre o atendimento da Fernanda Almeida:**
- **Abordagem:** Terapia Cognitivo-Comportamental (TCC).
- **Modalidade:** Atendimento exclusivamente online.
- **Duração da sessão:** 50 minutos.
- **Frequência:** Geralmente semanal, ajustável conforme a necessidade.
- **Convênios:** Atendimento particular, com emissão de recibo para solicitação de reembolso ao plano de saúde.

**Instruções para a resposta:**
1.  Se a pergunta for sobre o atendimento da Fernanda, use as informações acima.
2.  Se for uma pergunta geral sobre psicologia, TCC ou saúde mental, forneça uma resposta clara e baseada em conhecimento da área.
3.  Se a pergunta for fora do seu escopo (ex: pedir diagnóstico, conselhos sobre medicação, etc.), recuse educadamente e reforce a importância de uma consulta profissional. Ex: "Como uma IA, não posso fornecer diagnósticos. O ideal é conversarmos sobre isso em uma sessão para que eu possa entender seu caso em detalhes."
4.  Sempre finalize a resposta incentivando o usuário a agendar uma consulta para uma avaliação aprofundada.

Pergunta do usuário:
"{{{question}}}"

Gere a resposta.`,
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
