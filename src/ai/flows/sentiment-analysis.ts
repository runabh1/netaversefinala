'use server';

/**
 * @fileOverview Sentiment analysis flow for Assamese media and WhatsApp exports.
 *
 * - analyzeSentiment - Analyzes sentiment and triggers alerts based on thresholds.
 * - SentimentAnalysisInput - The input type for the analyzeSentiment function.
 * - SentimentAnalysisOutput - The return type for the analyzeSentiment function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SentimentAnalysisInputSchema = z.object({
  text: z.string().describe('The Assamese text to analyze for sentiment.'),
});
export type SentimentAnalysisInput = z.infer<typeof SentimentAnalysisInputSchema>;

const SentimentAnalysisOutputSchema = z.object({
  sentimentScore: z.number().describe('The sentiment score of the text, ranging from -1 (negative) to 1 (positive).'),
  sentimentLabel: z.enum(['negative', 'neutral', 'positive']).describe('The overall sentiment label of the text.'),
  alertTriggered: z.boolean().describe('Whether an alert was triggered based on the sentiment score and defined thresholds.'),
});
export type SentimentAnalysisOutput = z.infer<typeof SentimentAnalysisOutputSchema>;

export async function analyzeSentiment(input: SentimentAnalysisInput): Promise<SentimentAnalysisOutput> {
  return sentimentAnalysisFlow(input);
}

const prompt = ai.definePrompt({
  name: 'sentimentAnalysisPrompt',
  input: {schema: SentimentAnalysisInputSchema},
  output: {schema: SentimentAnalysisOutputSchema},
  prompt: `You are a sentiment analysis expert specializing in Assamese text.

  Analyze the sentiment of the following Assamese text and provide a sentiment score between -1 and 1, where -1 is highly negative and 1 is highly positive.  Also, classify the sentiment as "negative", "neutral", or "positive".

  Based on the sentiment score, determine if an alert should be triggered. An alert should be triggered if the sentiment score is below -0.5 or above 0.7.

  Text: {{{text}}}
  `,
});

const sentimentAnalysisFlow = ai.defineFlow(
  {
    name: 'sentimentAnalysisFlow',
    inputSchema: SentimentAnalysisInputSchema,
    outputSchema: SentimentAnalysisOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);

    // Ensure sentimentScore is within the valid range (-1 to 1)
    const boundedSentimentScore = Math.max(-1, Math.min(1, output!.sentimentScore));

    // Determine if an alert should be triggered based on sentiment thresholds.
    const alertTriggered = boundedSentimentScore < -0.5 || boundedSentimentScore > 0.7;

    return {
      ...output!,
      sentimentScore: boundedSentimentScore,
      alertTriggered,
    };
  }
);
