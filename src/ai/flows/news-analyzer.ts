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
  source: z.string().describe('The source of the news article (e.g., NewsLive).'),
  summary: z.string().describe('A brief summary of the news article.'),
  url: z.string().url().describe('The URL to the full news article.'),
});

const NewsAnalysisOutputSchema = z.object({
  articles: z.array(NewsArticleSchema).describe('A list of recent news articles from Assam.'),
});
export type NewsAnalysisOutput = z.infer<typeof NewsAnalysisOutputSchema>;

// This is a placeholder for a real news fetching mechanism.
// In a real application, you would use a news API to get live data.
const fetchAssamNews = ai.defineTool(
    {
      name: 'fetchAssamNews',
      description: 'Fetches recent news articles related to Assam from sources like NewsLive and News18.',
      inputSchema: z.object({}),
      outputSchema: z.array(z.object({
          headline: z.string(),
          content: z.string(),
          url: z.string().url(),
          source: z.string(),
      })),
    },
    async () => {
      // MOCKED NEWS DATA - To make this real-time, replace this with a call to a live news API.
      return [
        {
          headline: "Guwahati reels under flash floods, waterlogging in several areas after heavy downpour",
          content: "Incessant rainfall since early morning has triggered flash floods in several parts of Guwahati. Areas like GS Road, Anil Nagar, and Nabin Nagar are heavily waterlogged, bringing traffic to a standstill. The administration has issued an alert.",
          url: "https://www.indiatodayne.in/assam/video/assam-heavy-rainfall-triggers-flash-floods-in-guwahati-877732-2024-06-19",
          source: "India Today NE"
        },
        {
          headline: "Assam Cabinet approves new land policy to protect indigenous rights",
          content: "The Assam Cabinet has given its nod to a comprehensive new land policy aimed at protecting the land rights of the indigenous population. The policy includes provisions for digital land records and stricter regulations on land transfer.",
          url: "https://www.business-standard.com/india-news/assam-cabinet-approves-new-land-policy-to-protect-indigenous-rights-124031000854_1.html",
          source: "Business Standard"
        },
        {
          headline: "Rhino census begins in Kaziranga National Park",
          content: "The biennial rhino census has commenced in Kaziranga National Park and Tiger Reserve. The park will remain closed for visitors for the duration of the census, which is crucial for conservation efforts.",
          url: "https://timesofindia.indiatimes.com/city/guwahati/rhino-census-begins-in-kaziranga/articleshow/89837922.cms",
          source: "The Times of India"
        },
        {
          headline: "Protests erupt in Tinsukia over rising fuel prices",
          content: "Several organizations staged a protest in Tinsukia today against the continuous hike in petrol and diesel prices. The protestors demanded immediate government intervention to control the fuel prices, which have burdened the common people.",
          url: "https://nenow.in/north-east-news/assam/assam-congress-stages-protest-in-tinsukia-against-fuel-price-hike.html",
          source: "NE Now"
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
                prompt: `You are an AI news analyst, scanning the latest real-time data from prominent Assamese news portals like NewsLive, News18, The Assam Tribune, and Pratidin Time. Your task is to provide a concise, neutral, one or two-sentence summary of the provided "hot news" article in ${language}.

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
