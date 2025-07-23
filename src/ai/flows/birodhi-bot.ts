'use server';

/**
 * @fileOverview This file defines the BirodhiBot flow, which transcribes uploaded media, summarizes it, and generates counterpoints with draft tweets.
 *
 * - birodhiBot - A function that handles the entire process of transcribing, summarizing, and generating counterpoints.
 * - BirodhiBotInput - The input type for the birodhiBot function.
 * - BirodhiBotOutput - The return type for the birodhiBot function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const BirodhiBotInputSchema = z.object({
  mediaDataUri: z
    .string()
    .describe(
      "The media file (audio or video) of the opponent, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  language: z.string().describe("The language for the generated output (e.g., 'Assamese', 'English', 'Hindi')."),
});
export type BirodhiBotInput = z.infer<typeof BirodhiBotInputSchema>;

const BirodhiBotOutputSchema = z.object({
  summary: z.string().describe('A summary of the content in the media file.'),
  counterpoints: z.string().describe('Counterpoints to the content in the media file.'),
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
    const { text: transcription } = await ai.generate({
      model: 'googleai/gemini-1.5-flash',
      prompt: [
        { text: 'Transcribe the following audio.' },
        { media: { url: input.mediaDataUri } },
      ],
    });

    if (!transcription) {
        throw new Error("Transcription failed");
    }

    const { output } = await ai.generate({
        model: 'googleai/gemini-1.5-flash',
        prompt: `You are an expert political analyst. You are given a transcription of a political opponent's speech.
        Your task is to generate the entire response in the ${input.language} language.
        
        1. Summarize the speech in ${input.language}.
        2. Provide strong counterpoints to the opponent's claims in ${input.language}.
        3. Draft a few tweets in ${input.language} to counter the opponent. If the language is Assamese, use appropriate slang.

        Transcription:
        ${transcription}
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
