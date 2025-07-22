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
  manifestoPdfDataUri: z.string().describe('The generated 10-page PDF manifesto as a data URI.'),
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
    prompt: `You are a political campaign strategist. Based on the following core ideas in ${input.language}, generate a full 10-page manifesto text, a list of 5-10 powerful vision bullet points, and 3-5 catchy slogans. Return this as a JSON object.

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

const generatePdf = ai.defineTool({
  name: 'generatePdf',
  description: 'Generates a PDF document from the provided manifesto content.',
  inputSchema: z.object({
    fullManifestoText: z.string().describe('The full text content of the manifesto.'),
  }),
  outputSchema: z.string().describe('The PDF document as a data URI.'),
}, async (input) => {
  // This is a placeholder for a real PDF generation service.
  // In a production app, you would integrate a library like jsPDF or a service to create the PDF.
  const base64Content = Buffer.from(input.fullManifestoText).toString('base64');
  return `data:application/pdf;base64,${base64Content}`;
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
    
    // 2. Generate the PDF from the content
    const pdfUri = await generatePdf({ fullManifestoText: content.fullManifestoText });

    if (typeof pdfUri !== 'string') {
       console.error("Could not find PDF data URI in flow output:", pdfUri);
       throw new Error("Failed to generate PDF URI.");
    }

    return {manifestoPdfDataUri: pdfUri};
  }
);
