
'use server';

/**
 * @fileOverview This file defines the BirodhiBot flow, which analyzes opponent's text and generates a powerful rebuttal.
 *
 * - birodhiBot - A function that handles the analysis and rebuttal generation.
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
  rebuttal: z.string().describe('The main, powerful rebuttal to the opponent\'s statement.'),
  talkingPoints: z.string().describe('Key talking points derived from the rebuttal, formatted as a readable, new-line separated string.'),
  draftTweets: z.string().describe('Draft tweets to counter the opponent, formatted as a readable, new-line separated string.'),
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
    try {
      const { output } = await ai.generate({
          model: 'googleai/gemini-1.5-flash',
          prompt: `You are a sharp, ruthless, and witty political strategist for a senior Indian politician. Your task is to craft a devastating reply to a political opponent's statement in ${input.language}. The goal is not just to counter, but to completely dismantle their argument and leave them with no credible response.

          **Analyze the opponent's text for weaknesses, logical fallacies, hypocrisy, and any available public information that contradicts them. Focus ONLY on the provided text.**

          **Example Scenario:**
          - An opponent states: "The previous government was corrupt and did nothing for decades."
          - Your Reply Strategy: A powerful counter that exposes the opponent's own political history, such as switching parties, and any past controversial statements or actions, thus rendering their attack ineffective and hypocritical.

          **Now, apply this exact logic to the opponent's text provided below.**

          **Your Tasks:**
          1.  **Main Rebuttal:** Write a single, powerful, and "savage" rebuttal in ${input.language}. It must be articulate, fact-based where possible from the provided text, and rhetorically brilliant. Directly address and dismantle the opponent's points.
          2.  **Talking Points:** Extract 3-4 key talking points from your rebuttal. These should be concise and hard-hitting. Format them as a single block of text, with each point on a new line.
          3.  **Draft Tweets:** Create a few short, hard-hitting tweets in ${input.language}. If the language is Assamese, use appropriate and impactful local slang. Format them as a single block of text, with each tweet separated by a blank line.

          **Opponent's Text to Analyze:**
          \`\`\`
          ${input.opponentText}
          \`\`\`
          `,
          output: {
              schema: BirodhiBotOutputSchema
          },
          config: {
              temperature: 0.7, // For creative and sharp responses
          }
      });

      if (!output) {
          throw new Error("Failed to generate analysis.");
      }

      return output;
    } catch (error: any) {
        const errorMessage = error.message || '';
        if (errorMessage.includes('503') || errorMessage.includes('overloaded')) {
             return {
                rebuttal: "The AI model is currently overloaded with requests. Please try again in a moment.",
                talkingPoints: "Service temporarily unavailable.",
                draftTweets: "Service temporarily unavailable."
            };
        }
        // Re-throw other errors
        throw error;
    }
  }
);
