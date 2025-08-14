'use server';

/**
 * @fileOverview This file defines the News Analyzer flow, which fetches and summarizes news from Assam.
 *
 * - analyzeNews - A function that fetches and summarizes news.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import {
  NewsAnalysisInputSchema,
  NewsAnalysisInput,
  NewsAnalysisOutputSchema,
  NewsAnalysisOutput
} from '@/ai/schemas/news-analyzer-schemas';

// This is a placeholder for a real news fetching mechanism.
// In a real application, you would use a news API to get live data.
const fetchAssamNews = ai.defineTool(
    {
      name: 'fetchAssamNews',
      description: 'Fetches recent news articles related to Assam from a live news API.',
      inputSchema: z.object({}),
      outputSchema: z.array(z.object({
          headline: z.string(),
          content: z.string(),
          url: z.string().url(),
          source: z.string(),
      })),
    },
    async () => {
       try {
        const apiKey = process.env.NEWS_API_KEY;
        if (!apiKey) {
          throw new Error('NEWS_API_KEY is not defined in the environment.');
        }
        const url = `https://newsapi.org/v2/everything?q=Assam&language=en&sortBy=publishedAt&apiKey=${apiKey}&pageSize=10`;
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
          source: article.source?.name || 'Unknown',
        })).filter((article: any) => article.headline && article.url);

      } catch (error) {
        console.error('Failed to fetch news from API:', error);
        return [];
      }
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
                prompt: `You are an AI news analyst. Your task is to provide a concise, neutral, one or two-sentence summary of the provided "hot news" article in ${language}.

                Article content:
                Headline: ${article.headline}
                Source: ${article.source}
                Body: ${article.content}`,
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
