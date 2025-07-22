'use server';

/**
 * @fileOverview This file defines the BirodhiBot flow, which transcribes uploaded media, summarizes it, and generates counterpoints with draft tweets in Assamese slang.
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
});
export type BirodhiBotInput = z.infer<typeof BirodhiBotInputSchema>;

const BirodhiBotOutputSchema = z.object({
  summary: z.string().describe('A summary of the content in the media file.'),
  counterpoints: z.string().describe('Counterpoints to the content in the media file.'),
  draftTweets: z.string().describe('Draft tweets in Assamese slang.'),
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
      model: 'googleai/gemini-2.0-flash',
      prompt: [
        { text: 'Transcribe the following audio.' },
        { media: { url: input.mediaDataUri } },
      ],
    });

    if (!transcription) {
        throw new Error("Transcription failed");
    }

    const { output } = await ai.generate({
        model: 'googleai/gemini-2.0-flash',
        prompt: `You are an expert political analyst. You are given a transcription of a political opponent's speech.
        Your task is to:
        1. Summarize the speech.
        2. Provide strong counterpoints to the opponent's claims.
        3. Draft a few tweets in Assamese slang to counter the opponent.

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
