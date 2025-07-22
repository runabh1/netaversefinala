'use server';

/**
 * @fileOverview This file defines the News Analyzer flow, which fetches and summarizes news from Assam.
 *
 * - analyzeNews - A function that fetches and summarizes news.
 * - NewsAnalysisInput - The input type for the analyzeNews function.
 * - NewsAnalysisOutput - The return type for the analyzeNews function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';


export const NewsAnalysisInputSchema = z.object({
    language: z.enum(['Assamese', 'English']).describe('The language for the news summary.'),
});
export type NewsAnalysisInput = z.infer<typeof NewsAnalysisInputSchema>;

const NewsArticleSchema = z.object({
  headline: z.string().describe('The headline of the news article.'),
  source: z.string().describe('The source of the news article (e.g., The Assam Tribune).'),
  summary: z.string().describe('A brief summary of the news article.'),
  url: z.string().url().describe('The URL to the full news article.'),
});

const NewsAnalysisOutputSchema = z.object({
  articles: z.array(NewsArticleSchema).describe('A list of recent news articles from Assam.'),
});
export type NewsAnalysisOutput = z.infer<typeof NewsAnalysisOutputSchema>;

// This is a placeholder for a real news fetching mechanism.
// In a real application, you would use a news API.
const fetchAssamNews = ai.defineTool(
    {
      name: 'fetchAssamNews',
      description: 'Fetches recent news articles related to Assam.',
      inputSchema: z.object({}),
      outputSchema: z.array(z.object({
          headline: z.string(),
          content: z.string(),
          url: z.string().url(),
          source: z.string(),
      })),
    },
    async () => {
      // MOCKED NEWS DATA
      return [
        {
          headline: "Assam floods: Over 1.5 million people affected, situation critical",
          content: "The flood situation in Assam remains critical, with over 1.5 million people affected across 25 districts. The Brahmaputra river is flowing above the danger level in several areas, inundating villages and croplands. Rescue and relief operations are underway, with the government setting up numerous relief camps.",
          url: "https://example.com/assam-floods-update",
          source: "The Assam Tribune"
        },
        {
          headline: "Guwahati faces severe waterlogging after heavy rainfall",
          content: "Heavy overnight rainfall has led to severe waterlogging in many parts of Guwahati, disrupting normal life. Areas like Anil Nagar, Nabin Nagar, and Zoo Road are submerged, causing traffic chaos. Residents have urged the authorities to find a permanent solution to the city's artificial flood problem.",
          url: "https://example.com/guwahati-waterlogging",
          source: "G Plus"
        },
        {
          headline: "New infrastructure projects announced for Barak Valley",
          content: "The state government has announced a series of new infrastructure projects for the Barak Valley region, aiming to boost connectivity and economic development. The projects include new roads, bridges, and the upgradation of existing facilities. The announcement was made during the chief minister's recent visit to Silchar.",
          url: "https://example.com/barak-valley-projects",
          source: "Barak Bulletin"
        },
        {
          headline: "Tea garden workers in Dibrugarh demand wage hike",
          content: "Workers from several tea gardens in the Dibrugarh district have staged a protest demanding an increase in their daily wages. The workers claim that the current wages are insufficient to cope with the rising cost of living. Union leaders are in talks with the garden management and government officials.",
          url: "https://example.com/tea-worker-protest",
          source: "Pratidin Time"
        }
      ];
    }
  );
  

const newsAnalyzerFlow = ai.defineFlow(
  {
    name: 'newsAnalyzerFlow',
    inputSchema: NewsAnalysisInputSchema,
    outputSchema: NewsAnalysisOutputSchema,
  },
  async ({ language }) => {
    const rawNews = await fetchAssamNews({});
    
    const summaries = await Promise.all(
        rawNews.map(async (article) => {
            const { text: summary } = await ai.generate({
                model: 'googleai/gemini-1.5-flash',
                prompt: `Summarize the following news article in one or two sentences in ${language}:\n\nHeadline: ${article.headline}\nContent: ${article.content}`,
            });
            return {
                headline: article.headline,
                source: article.source,
                summary: summary || 'Could not summarize.',
                url: article.url,
            };
        })
    );

    return { articles: summaries };
  }
);

export async function analyzeNews(input: NewsAnalysisInput): Promise<NewsAnalysisOutput> {
  return newsAnalyzerFlow(input);
}
