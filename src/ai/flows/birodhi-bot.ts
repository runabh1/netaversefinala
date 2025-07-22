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

const transcribeMedia = ai.defineTool(
  {
    name: 'transcribeMedia',
    description: 'Transcribes the content of a media file (audio or video).',
    inputSchema: z.object({
      mediaDataUri: z
        .string()
        .describe(
          "The media file (audio or video) as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
        ),
    }),
    outputSchema: z.string().describe('The transcribed text from the media file.'),
  },
  async input => {
    // Assume Whisper can handle the data URI directly.
    const {text} = await ai.generate({
      model: 'models/whisper-1',
      prompt: [{media: {url: input.mediaDataUri}}],
    });
    return text!;
  }
);

const generateSummary = ai.defineTool(
  {
    name: 'generateSummary',
    description: 'Generates a summary of a given text.',
    inputSchema: z.object({
      text: z.string().describe('The text to summarize.'),
    }),
    outputSchema: z.string().describe('The summary of the text.'),
  },
  async input => {
    const {text} = await ai.generate({
      model: 'models/gpt-4o',
      prompt: `Summarize the following text: ${input.text}`,
    });
    return text!;
  }
);

const generateCounterpointsAndTweets = ai.defineTool(
  {
    name: 'generateCounterpointsAndTweets',
    description: 'Generates counterpoints and draft tweets in Assamese slang based on a given text.',
    inputSchema: z.object({
      text: z.string().describe('The text to generate counterpoints and tweets for.'),
    }),
    outputSchema: z.object({
      counterpoints: z.string().describe('Counterpoints to the input text.'),
      draftTweets: z.string().describe('Draft tweets in Assamese slang.'),
    }),
  },
  async input => {
    const {text} = await ai.generate({
      model: 'models/gpt-4o',
      prompt: `Generate counterpoints and draft tweets in Assamese slang for the following text:\n\n${input.text}\n\nCounterpoints:\nDraft Tweets:`,
    });

    // Split the output into counterpoints and tweets, assuming a clear separator.
    const parts = text!.split('Draft Tweets:');
    const counterpoints = parts[0].replace('Counterpoints:', '').trim();
    const draftTweets = parts[1].trim();

    return {counterpoints, draftTweets};
  }
);

const birodhiBotFlow = ai.defineFlow(
  {
    name: 'birodhiBotFlow',
    inputSchema: BirodhiBotInputSchema,
    outputSchema: BirodhiBotOutputSchema,
  },
  async input => {
    const transcription = await transcribeMedia({
      mediaDataUri: input.mediaDataUri,
    });

    const summary = await generateSummary({
      text: transcription,
    });

    const {counterpoints, draftTweets} = await generateCounterpointsAndTweets({
      text: summary,
    });

    return {summary, counterpoints, draftTweets};
  }
);
