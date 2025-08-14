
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
      prompt: `You are an expert political speechwriter in Assam. Your task is to write a compelling, comprehensive, and effective political speech in the ${language} language.

      **Constituency:** ${constituency}
      **Main Topic:** ${topic}
      **Desired Tone:** ${tone}

      **Instructions:**
      1.  **Length and Detail:** The speech must be detailed and sufficiently long to be delivered at a public event. Do not make it too short.
      2.  **Structure:**
          *   **Opening:** Start with a warm and respectful greeting to the people of ${constituency}, acknowledging their presence and importance.
          *   **Body:** Elaborate on the main topic (${topic}) in detail. Provide context, explain the significance, and outline the actions being taken or promised. Use clear, impactful language that resonates with the local population.
          *   **Conclusion:** End with a powerful, memorable, and forward-looking concluding statement that inspires confidence and support.
      3.  **Language and Grammar (${language}):** Pay very close attention to providing grammatically correct and accurately spelled ${language}. Avoid any spelling mistakes. The language must be formal and appropriate for a political address.
      4.  **Local Context:** Incorporate local sentiments and context related to ${constituency} where appropriate to make the speech more relatable.`,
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
