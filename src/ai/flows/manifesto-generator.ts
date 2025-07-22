// manifesto-generator.ts
'use server';
/**
 * @fileOverview Generates a 10-page PDF manifesto based on text input, including vision bullets and slogans in Assamese/English.
 *
 * - generateManifesto - A function that handles the manifesto generation process.
 * - GenerateManifestoInput - The input type for the generateManifesto function.
 * - GenerateManifestoOutput - The return type for the generateManifesto function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateManifestoInputSchema = z.object({
  manifestoText: z
    .string()
    .describe(
      "The core text, ideas, and vision for the manifesto."
    ),
  language: z.enum(['Assamese', 'English']).describe('The preferred language for the manifesto.'),
});
export type GenerateManifestoInput = z.infer<typeof GenerateManifestoInputSchema>;

const GenerateManifestoOutputSchema = z.object({
  fullManifestoText: z.string().describe('The full generated text of the manifesto.'),
  visionBullets: z.array(z.string()).describe('An array of vision bullet points for the manifesto.'),
  slogans: z.array(z.string()).describe('An array of catchy slogans for the manifesto.'),
});
export type GenerateManifestoOutput = z.infer<typeof GenerateManifestoOutputSchema>;

export async function generateManifesto(input: GenerateManifestoInput): Promise<GenerateManifestoOutput> {
  return generateManifestoFlow(input);
}

const generateManifestoContent = ai.defineTool({
  name: 'generateManifestoContent',
  description: 'Generates the content for a 10-page political manifesto, including vision bullets and slogans.',
  inputSchema: z.object({
    manifestoText: z.string().describe('The core text from user input.'),
    language: z.enum(['Assamese', 'English']).describe('The language for the manifesto content.'),
  }),
  outputSchema: z.object({
    visionBullets: z.array(z.string()).describe('An array of vision bullet points for the manifesto.'),
    slogans: z.array(z.string()).describe('An array of catchy slogans for the manifesto.'),
    fullManifestoText: z.string().describe('The full text content of the 10-page manifesto.'),
  }),
}, async (input) => {
  // In a real implementation, you would use a powerful model to generate this content.
  // This is a placeholder for demonstration purposes.
  const { output } = await ai.generate({
    model: 'googleai/gemini-1.5-flash',
    prompt: `You are a political campaign strategist. Your task is to generate a comprehensive and detailed political manifesto.

IMPORTANT: The entire output, including the manifesto text, vision bullets, and slogans, MUST be in the ${input.language} language.

Based on the following core ideas, generate:
1.  A full, comprehensive, and lengthy manifesto text. This should be well-structured with multiple sections and detailed policy points, equivalent in content to a 10-page document. Do not write a short summary; a substantial and detailed output is required.
2.  A list of 5-10 powerful vision bullet points.
3.  3-5 catchy slogans.

Return this as a JSON object.

Core Ideas:
${input.manifestoText}
`,
    output: {
      schema: z.object({
        visionBullets: z.array(z.string()),
        slogans: z.array(z.string()),
        fullManifestoText: z.string(),
      })
    }
  });

  return output || { visionBullets: [], slogans: [], fullManifestoText: "" };
});


const generateManifestoFlow = ai.defineFlow(
  {
    name: 'generateManifestoFlow',
    inputSchema: GenerateManifestoInputSchema,
    outputSchema: GenerateManifestoOutputSchema,
  },
  async input => {
    // 1. Generate the manifesto content
    const content = await generateManifestoContent(input);

    if (!content.fullManifestoText) {
      throw new Error("Failed to generate manifesto content.");
    }
    
    return content;
  }
);
