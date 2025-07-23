'use server';
/**
 * @fileOverview This file defines the LokJan Pulse flow, which analyzes public sentiment from various sources.
 *
 * - lokjanPulse - A function that analyzes sentiment from text data.
 * - LokJanPulseInput - The input type for the lokjanPulse function.
 * - LokJanPulseOutput - The return type for the lokjanPulse function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { LokJanPulseInputSchema, LokJanPulseOutputSchema } from '@/ai/schemas/lokjan-pulse-schemas';
import type { LokJanPulseInput, LokJanPulseOutput } from '@/ai/schemas/lokjan-pulse-schemas';


const analyzeSentimentTool = ai.defineTool(
    {
      name: 'analyzeSentimentTool',
      description: 'Analyzes the sentiment of a given text and classifies it as Positive, Negative, or Neutral.',
      inputSchema: z.object({ text: z.string() }),
      outputSchema: z.object({ sentiment: z.enum(["Positive", "Negative", "Neutral"]) }),
    },
    async ({ text }) => {
        const { output } = await ai.generate({
            model: 'googleai/gemini-1.5-flash',
            prompt: `Analyze the sentiment of the following text. Classify it as "Positive", "Negative", or "Neutral".
            Text: "${text}"`,
            output: {
                schema: z.object({ sentiment: z.enum(["Positive", "Negative", "Neutral"]) })
            }
        });
        return { sentiment: output?.sentiment || "Neutral" };
    }
);


const lokjanPulseFlow = ai.defineFlow(
  {
    name: 'lokjanPulseFlow',
    inputSchema: LokJanPulseInputSchema,
    outputSchema: LokJanPulseOutputSchema,
  },
  async ({ posts }) => {
    
    const analyzedPosts = await Promise.all(
        posts.map(async (post) => {
            const { sentiment } = await analyzeSentimentTool({ text: post.content });
            return {
                ...post,
                sentiment
            };
        })
    );

    const sentimentCounts = analyzedPosts.reduce((acc, post) => {
        if (post.sentiment) {
            acc[post.sentiment] = (acc[post.sentiment] || 0) + 1;
        }
        return acc;
    }, {} as Record<"Positive" | "Negative" | "Neutral", number>);

    const totalPosts = analyzedPosts.length;
    const angerPercentage = totalPosts > 0 ? ((sentimentCounts.Negative || 0) / totalPosts) * 100 : 0;
    
    const alerts: string[] = [];
    if (angerPercentage > 40) {
        alerts.push(`High anger level detected: ${angerPercentage.toFixed(1)}% negative sentiment.`);
    }

    const sentimentData = [
        { name: "Positive", value: sentimentCounts.Positive || 0, fill: "hsl(var(--chart-2))" },
        { name: "Negative", value: sentimentCounts.Negative || 0, fill: "hsl(var(--destructive))" },
        { name: "Neutral", value: sentimentCounts.Neutral || 0, fill: "hsl(var(--muted))" },
    ];
    
    return {
        posts: analyzedPosts,
        alerts,
        sentimentData,
    };
  }
);

export async function lokjanPulse(input: LokJanPulseInput): Promise<LokJanPulseOutput> {
  return lokjanPulseFlow(input);
}
