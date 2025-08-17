import {z} from 'genkit';

export const LegalAdvisorInputSchema = z.object({
  query: z.string().describe('The user\'s question about a law, policy, or political strategy.'),
  language: z.enum(['English', 'Hindi', 'Assamese']).describe('The language for the generated advice.'),
});
export type LegalAdvisorInput = z.infer<typeof LegalAdvisorInputSchema>;

export const LegalAdvisorOutputSchema = z.object({
  advice: z.string().describe('The detailed legal or political advice.'),
});
export type LegalAdvisorOutput = z.infer<typeof LegalAdvisorOutputSchema>;
