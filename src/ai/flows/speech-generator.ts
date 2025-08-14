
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
      prompt: `You are an expert political speechwriter in Assam, writing for a senior and respected political leader. Your task is to write a compelling, comprehensive, and effective political speech in the ${language} language.

      **CRITICAL INSTRUCTION: The output MUST be grammatically perfect. There is zero tolerance for any spelling mistakes or grammatical errors. The speech is for a high-profile leader, and any mistake will be a major embarrassment.**

      **Constituency:** ${constituency}
      **Main Topic:** ${topic}
      **Desired Tone:** ${tone}

      **Instructions:**
      1.  **Length and Detail:** The speech must be detailed, well-structured, and long enough for a significant public address. Do not make it short or superficial.
      2.  **Structure:**
          *   **Opening:** Begin with a formal, warm, and respectful greeting to the esteemed people of ${constituency}.
          *   **Body:** Elaborate on the main topic (${topic}) in extensive detail. Provide context, explain its importance to the local community, and clearly outline the government's actions, policies, or promises. Use clear, formal, and impactful language.
          *   **Conclusion:** End with a powerful, memorable, and forward-looking concluding statement that inspires confidence and galvanizes support.
      3.  **Language and Grammar (${language}):** This is the highest priority. You MUST provide a speech with flawless ${language} grammar and spelling. The language must be formal, eloquent, and suitable for a political address. Double-check your output for any errors before finalizing.
      4.  **Local Context:** Whenever possible, weave in specific, relevant local sentiments and context related to ${constituency} to make the speech more resonant and relatable.`,
      output: {
        schema: SpeechGeneratorOutputSchema
      },
       config: {
        temperature: 0.7, 
      },
    });

    return output || { speech: '' };
  }
);
