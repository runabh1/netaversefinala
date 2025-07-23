'use server';

/**
 * @fileOverview This file defines the BirodhiBot flow, which analyzes opponent's text, summarizes it, and generates counterpoints with draft tweets.
 *
 * - birodhiBot - A function that handles the entire process of analyzing, summarizing, and generating counterpoints.
 * - BirodhiBotInput - The input type for the birodhiBot function.
 * - BirodhiBotOutput - The return type for the birodhiBot function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const BirodhiBotInputSchema = z.object({
  opponentText: z
    .string()
    .describe(
      "The text from the opponent to be analyzed (e.g., a speech transcript, news article)."
    ),
  language: z.string().describe("The language for the generated output (e.g., 'Assamese', 'English', 'Hindi')."),
});
export type BirodhiBotInput = z.infer<typeof BirodhiBotInputSchema>;

const BirodhiBotOutputSchema = z.object({
  summary: z.string().describe('A summary of the provided text.'),
  counterpoints: z.string().describe('Counterpoints to the arguments in the text.'),
  draftTweets: z.string().describe('Draft tweets to counter the opponent.'),
});
export type BirodhiBotOutput = z.infer<typeof BirodhiBotOutputSchema>;

export async function birodhiBot(input: BirodhiBotInput): Promise<BirodhiBotOutput> {
  return birodhiBotFlow(input);
}

const birodhiBotFlow = ai.defineFlow(
  {
    name: 'birodhiBotFlow',
    inputSchema: BirodhiBotInputSchema,
    outputSchema: BirodhiBotOutputSchema,
  },
  async (input) => {
    
    const { output } = await ai.generate({
        model: 'googleai/gemini-1.5-flash',
        prompt: `You are an expert political analyst. You are given text from a political opponent.
        Your task is to generate the entire response in the ${input.language} language.
        
        1. Summarize the provided text in ${input.language}.
        2. Provide strong counterpoints to the opponent's claims in ${input.language}.
        3. Draft a few tweets in ${input.language} to counter the opponent. If the language is Assamese, use appropriate slang.

        Opponent's Text:
        ${input.opponentText}
        `,
        output: {
            schema: BirodhiBotOutputSchema
        }
    });

    if (!output) {
        throw new Error("Failed to generate analysis.");
    }

    return output;
  }
);
