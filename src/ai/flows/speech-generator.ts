'use server';

/**
 * @fileOverview This file defines the Speech Generator flow, which creates a political speech for a given constituency and topic.
 *
 * - generateSpeech - A function that generates the speech.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { SpeechGeneratorInput, SpeechGeneratorOutput, SpeechGeneratorInputSchema, SpeechGeneratorOutputSchema } from '@/ai/schemas/speech-generator-schemas';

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
      model: 'googleai/gemini-1.5-flash',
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
