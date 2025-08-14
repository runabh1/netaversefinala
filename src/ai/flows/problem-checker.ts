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

const fetchConstituencyNews = ai.defineTool(
    {
      name: 'fetchConstituencyNews',
      description: 'Fetches recent news articles related to a specific constituency from a live news API.',
      inputSchema: z.object({ constituency: z.string() }),
      outputSchema: z.array(z.object({
          headline: z.string(),
          content: z.string(),
          url: z.string().url(),
      })),
    },
    async ({ constituency }) => {
      try {
        const apiKey = process.env.NEWS_API_KEY;
        if (!apiKey) {
          throw new Error('NEWS_API_KEY is not defined in the environment.');
        }
        const url = `https://newsapi.org/v2/everything?q=${encodeURIComponent(constituency)}&language=en&sortBy=publishedAt&apiKey=${apiKey}&pageSize=20`;
        const response = await fetch(url);
        if (!response.ok) {
            console.error(`News API error: ${response.status} ${response.statusText}`);
            const errorBody = await response.text();
            console.error("Error body:", errorBody);
            return []; // Return empty array on failure
        }
        const data = await response.json();

        if (data.status === 'error') {
            console.error(`News API error: ${data.message}`);
            return [];
        }

        return (data.articles || []).map((article: any) => ({
          headline: article.title || '',
          content: article.description || article.content || '',
          url: article.url || '',
        })).filter((article: any) => article.headline && article.url && article.content);
        
      } catch (error) {
        console.error(`Failed to fetch news for ${constituency}:`, error);
        return [];
      }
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
      prompt: `You are an expert political analyst for Assam, analyzing the latest real-time news from the internet. Your task is to identify the most critical and recent problems in the ${constituency} constituency based on the provided news articles. For each distinct problem, provide a short title, a detailed description of the issue, a severity level (Low, Medium, High), and list the source URLs. Provide the title and description in ${language}.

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
