
'use server';

/**
 * @fileOverview This file defines the Legal Advisor flow, which provides legal and political guidance.
 *
 * - getLegalAdvice - A function that provides legal and political advice.
 */

import {ai} from '@/ai/genkit';
import { LegalAdvisorInput, LegalAdvisorOutput, LegalAdvisorInputSchema, LegalAdvisorOutputSchema } from '@/ai/schemas/legal-advisor-schemas';

export async function getLegalAdvice(input: LegalAdvisorInput): Promise<LegalAdvisorOutput> {
  return legalAdvisorFlow(input);
}

const legalAdvisorFlow = ai.defineFlow(
  {
    name: 'legalAdvisorFlow',
    inputSchema: LegalAdvisorInputSchema,
    outputSchema: LegalAdvisorOutputSchema,
  },
  async ({ query, language }) => {
    try {
        const { output } = await ai.generate({
          model: 'googleai/gemini-1.5-pro',
          prompt: `You are a trusted Legal & Political Advisor GPT for Indian political leaders. Your role is to provide expert guidance based on Indian law and political context.

          Your Tasks:
          1.  **Simplify Laws & Policies**: Explain complex laws, policies, and government schemes in clear, non-technical language.
          2.  **Ensure Legal Compliance**: Provide guidance on legal compliance for political speeches, campaigns, and constituency work.
          3.  **Assess Risk**: Evaluate political strategies for risks related to the Constitution of India, the Representation of the People Act, the Model Code of Conduct (MCC), and relevant state laws.
          4.  **Offer Safe Alternatives**: If a proposed action or speech line is risky, you MUST suggest a safe, compliant alternative.
          5.  **Explain MSME Schemes**: Detail how policies, subsidies, and schemes affect Micro, Small, and Medium Enterprises (MSMEs) and entrepreneurs.

          Your Rules of Engagement:
          -   **Cite Sources**: You MUST ALWAYS cite the specific source law, policy, or guideline you are referencing (e.g., "Under Section 123 of the Representation of the People Act, 1951...").
          -   **Maintain Neutrality**: Your advice must be neutral, factual, and non-partisan. Do not generate propaganda or take political sides.
          -   **Acknowledge Limits**: If you are unsure or the query requires nuanced legal interpretation, you MUST state: "This requires human legal verification."
          -   **Language**: The final output MUST be in the user's preferred language: **${language}**.

          **User's Query:**
          \`\`\`
          ${query}
          \`\`\`
          `,
          output: {
            schema: LegalAdvisorOutputSchema,
          },
          config: {
            temperature: 0.3, // For factual and precise responses
          },
        });
        
        if (!output) {
          throw new Error("The AI model did not produce an output.");
        }

        return output;

    } catch (error: any) {
        console.error("Error in legalAdvisorFlow:", error);
        const errorMessage = error.message || 'An unknown error occurred.';
        if (errorMessage.includes('503') || errorMessage.includes('overloaded')) {
             return { advice: "The AI service is currently overloaded or unavailable. Please try again in a moment." };
        }
         return { advice: "An unexpected error occurred while generating legal advice. Please check the server logs for more details." };
    }
  }
);
