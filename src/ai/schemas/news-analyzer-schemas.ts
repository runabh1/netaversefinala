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

export const NewsAnalysisOutputSchema = z.object({
  articles: z.array(NewsArticleSchema).describe('A list of recent news articles from Assam.'),
});
export type NewsAnalysisOutput = z.infer<typeof NewsAnalysisOutputSchema>;
