'use server';

/**
 * @fileOverview This file defines the Problem Checker flow, which analyzes news to find ongoing problems in a specific constituency.
 *
 * - checkProblems - A function that analyzes news for constituency-specific problems.
 * - ProblemCheckerInput - The input type for the checkProblems function.
 * - ProblemCheckerOutput - The return type for the checkProblems function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ProblemCheckerInputSchema = z.object({
  constituency: z.string().describe('The name of the constituency to check for problems.'),
  language: z.enum(['Assamese', 'English']).describe('The language for the problem analysis.'),
});
export type ProblemCheckerInput = z.infer<typeof ProblemCheckerInputSchema>;


const ProblemSchema = z.object({
    title: z.string().describe("A short, descriptive title for the problem."),
    description: z.string().describe("A detailed description of the problem, summarizing the key issues."),
    severity: z.enum(["Low", "Medium", "High"]).describe("The severity level of the problem."),
    sources: z.array(z.string()).describe("A list of news article URLs that report on this problem."),
});

const ProblemCheckerOutputSchema = z.object({
  problems: z.array(ProblemSchema).describe('A list of ongoing problems identified in the constituency.'),
});
export type ProblemCheckerOutput = z.infer<typeof ProblemCheckerOutputSchema>;

// This is a placeholder for a real news fetching mechanism.
// In a real application, you would use a news API and filter by the constituency.
const fetchConstituencyNews = ai.defineTool(
    {
      name: 'fetchConstituencyNews',
      description: 'Fetches recent news articles related to a specific constituency in Assam.',
      inputSchema: z.object({ constituency: z.string() }),
      outputSchema: z.array(z.object({
          headline: z.string(),
          content: z.string(),
          url: z.string().url(),
      })),
    },
    async ({ constituency }) => {
      // MOCKED NEWS DATA - This would be replaced by a real news API call
      // that searches for news related to the constituency.
      const allNews = {
        "Jorhat": [
          { headline: "Severe waterlogging in Jorhat town after heavy rains", content: "Many areas in Jorhat town are reel under flash floods caused by incessant rainfall...", url: "https://example.com/jorhat-waterlogging" },
          { headline: "Erosion by Bhogdoi river threatens Jorhat villages", content: "Villagers are living in fear as the Bhogdoi river continues to erode large swathes of land...", url: "https://example.com/jorhat-erosion" }
        ],
        "Dibrugarh": [
            { headline: "Air pollution in Dibrugarh reaches alarming levels", content: "The air quality index in Dibrugarh has worsened, with experts citing industrial emissions...", url: "https://example.com/dibrugarh-pollution" },
            { headline: "Tea garden workers protest for better healthcare facilities", content: "Workers in Dibrugarh have demanded better medical facilities in the tea estates...", url: "https://example.com/dibrugarh-healthcare"}
        ],
        "Guwahati": [
            { headline: "Traffic congestion in Guwahati remains a major headache for commuters", content: "Commuters in Guwahati continue to face long hours in traffic jams, especially during peak hours...", url: "https://example.com/guwahati-traffic" },
            { headline: "Artificial floods plague several parts of Guwahati", content: "Once again, heavy rains have led to artificial floods in areas like Zoo Road and Anil Nagar...", url: "https://example.com/guwahati-floods"}
        ]
      };
      return allNews[constituency as keyof typeof allNews] || [];
    }
);
  

const problemCheckerFlow = ai.defineFlow(
  {
    name: 'problemCheckerFlow',
    inputSchema: ProblemCheckerInputSchema,
    outputSchema: ProblemCheckerOutputSchema,
  },
  async ({ constituency, language }) => {
    const newsArticles = await fetchConstituencyNews({ constituency });

    if (newsArticles.length === 0) {
      return { problems: [] };
    }

    const { output } = await ai.generate({
      model: 'googleai/gemini-1.5-flash',
      prompt: `You are an expert political analyst for Assam. Analyze the following news articles for the ${constituency} constituency and identify the key problems being reported. For each distinct problem, provide a title, a detailed description, a severity level (Low, Medium, High), and list the source URLs. Provide the title and description in ${language}.

      News Articles:
      ${newsArticles.map(article => `URL: ${article.url}\nHeadline: ${article.headline}\nContent: ${article.content}`).join('\n\n')}
      `,
      output: {
        schema: ProblemCheckerOutputSchema,
      },
    });

    return output || { problems: [] };
  }
);

export async function checkProblems(input: ProblemCheckerInput): Promise<ProblemCheckerOutput> {
  return problemCheckerFlow(input);
}
