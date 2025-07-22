import {z} from 'genkit';

export const SpeechGeneratorInputSchema = z.object({
  constituency: z.string().describe('The constituency for which the speech is being written.'),
  topic: z.string().describe('The main topic or theme of the speech (e.g., "inaugurating a new road", "addressing flood issues").'),
  language: z.enum(['Assamese', 'English']).describe('The language of the speech.'),
  tone: z.enum(['Inspirational', 'Aggressive', 'Formal', 'Empathetic']).describe('The desired tone of the speech.'),
});
export type SpeechGeneratorInput = z.infer<typeof SpeechGeneratorInputSchema>;

export const SpeechGeneratorOutputSchema = z.object({
  speech: z.string().describe('The generated speech text.'),
});
export type SpeechGeneratorOutput = z.infer<typeof SpeechGeneratorOutputSchema>;
