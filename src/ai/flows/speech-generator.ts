'use server';

/**
 * @fileOverview This file defines the Speech Generator flow, which creates a political speech for a given constituency and topic.
 *
 * - generateSpeech - A function that generates the speech.
 * - SpeechGeneratorInput - The input type for the generateSpeech function.
 * - SpeechGeneratorOutput - The return type for the generateSpeech function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

export const SpeechGeneratorInputSchema = z.object({
  constituency: z.string().describe('The constituency for which the speech is being written.'),
  topic: z.string().describe('The main topic or theme of the speech (e.g., "inaugurating a new road", "addressing flood issues").'),
  language: z.enum(['Assamese', 'English']).describe('The language of the speech.'),
  tone: z.enum(['Inspirational', 'Aggressive', 'Formal', 'Empathetic']).describe('The desired tone of the speech.'),
});
export type SpeechGeneratorInput = z.infer<typeof SpeechGeneratorInputSchema>;

export const SpeechGeneratorOutputSchema = z.object({
  speech: z.string().describe('The generated speech text.'),
});
export type SpeechGeneratorOutput = z.infer<typeof SpeechGeneratorOutputSchema>;

export async function generateSpeech(input: SpeechGeneratorInput): Promise<SpeechGeneratorOutput> {
  return speechGeneratorFlow(input);
}

const speechGeneratorFlow = ai.defineFlow(
  {
    name: 'speechGeneratorFlow',
    inputSchema: SpeechGeneratorInputSchema,
    outputSchema: SpeechGeneratorOutputSchema,
  },
  async ({ constituency, topic, language, tone }) => {
    
    const { output } = await ai.generate({
      model: 'googleai/gemini-2.0-flash',
      prompt: `You are an expert political speechwriter in Assam.
      
      Write a compelling and effective political speech in the ${language} language.

      **Constituency:** ${constituency}
      **Main Topic:** ${topic}
      **Desired Tone:** ${tone}

      The speech should be well-structured, starting with a greeting to the people of ${constituency}, addressing the main topic in detail, and ending with a powerful concluding statement. Incorporate local context and sentiments where appropriate. Ensure the language is clear, impactful, and resonates with the local population.`,
      output: {
        schema: SpeechGeneratorOutputSchema
      },
       config: {
        temperature: 0.8, // Allow for more creative and varied speech writing
      },
    });

    return output || { speech: '' };
  }
);
