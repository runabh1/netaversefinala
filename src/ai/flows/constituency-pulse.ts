'use server';

import {ai} from '@/ai/genkit';
import {z} from 'zod';
import {format} from 'date-fns';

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
        // Make the query more specific by adding "news" and using the constituency name as a phrase.
        const query = `"${constituency}" news`;
        const url = `https://newsapi.org/v2/everything?q=${encodeURIComponent(query)}&language=en&sortBy=publishedAt&apiKey=${apiKey}&pageSize=10`;
        const response = await fetch(url);
        if (!response.ok) {
            console.error(`News API error: ${response.status} ${response.statusText}`);
            const errorBody = await response.text();
            console.error("Error body:", errorBody);
            return [];
        }
        const data = await response.json();

        if (data.status === 'error') {
            console.error(`News API error: ${data.message}`);
            return [];
        }
        
        // Filter articles to ensure they are highly relevant to the constituency.
        return (data.articles || [])
          .map((article: any) => ({
            headline: article.title || '',
            content: article.description || article.content || '',
            url: article.url || '',
          }))
          .filter((article: any) => 
              article.headline && 
              article.url && 
              article.content &&
              (article.headline.toLowerCase().includes(constituency.toLowerCase()) || 
               article.content.toLowerCase().includes(constituency.toLowerCase()))
          ).slice(0, 5); // Limit to the top 5 most relevant articles
        
      } catch (error) {
        console.error(`Failed to fetch news for ${constituency}:`, error);
        return [];
      }
    }
);

const ConstituencyPulseInputSchema = z.object({
  constituencyName: z.string(),
});
export type ConstituencyPulseInput = z.infer<typeof ConstituencyPulseInputSchema>;

const IssueSchema = z.object({
    title: z.string().describe("Short headline of the news item."),
    summary: z.string().describe("1-2 sentence summary of the news."),
    main_issue: z.string().describe("The main issue category (e.g., waterlogging, electricity, jobs, law & order)."),
    sentiment: z.enum(["Positive", "Negative", "Neutral"]).describe("Public sentiment classification."),
    urgency_score: z.number().min(1).max(5).describe("Urgency score from 1-5."),
    political_risk_score: z.number().min(1).max(5).describe("Political risk score from 1-5."),
    recommended_action: z.string().describe("1-sentence recommended action for the politician."),
});

const ConstituencyPulseOutputSchema = z.object({
  constituency: z.string(),
  date: z.string(),
  issues: z.array(IssueSchema),
  overall_sentiment_summary: z.string().describe("General overview of public mood in the constituency today."),
});
export type ConstituencyPulseOutput = z.infer<typeof ConstituencyPulseOutputSchema>;

const constituencyPulseFlow = ai.defineFlow(
  {
    name: 'constituencyPulseFlow',
    inputSchema: ConstituencyPulseInputSchema,
    outputSchema: ConstituencyPulseOutputSchema,
  },
  async ({ constituencyName }) => {
    const todayDate = format(new Date(), 'yyyy-MM-dd');
    const newsData = await fetchConstituencyNews({ constituency: constituencyName });
    
    if (newsData.length === 0) {
      return {
        constituency: constituencyName,
        date: todayDate,
        issues: [],
        overall_sentiment_summary: "No recent news found to analyze for this specific constituency.",
      };
    }

    const { output } = await ai.generate({
      model: 'googleai/gemini-1.5-pro',
      prompt: `You are an AI assistant for a politician’s Constituency AI Pulseboard. 
Your task is to take the following news data, which is ONLY for the constituency "${constituencyName}", on date ${todayDate} and produce a clear, actionable report. Do not include information that is not about ${constituencyName}.

For each news item, do the following:
1. Summarize the news in 1-2 sentences.
2. Identify the main issue (e.g., waterlogging, electricity, jobs, law & order).
3. Classify public sentiment as Positive, Negative, or Neutral.
4. Assign an Urgency score from 1-5 (5 = urgent action needed immediately).
5. Assign a Political Risk score from 1-5 (5 = high risk of public dissatisfaction if ignored).
6. Suggest a 1-sentence recommended action for the politician to take.

Here is the news data:
${JSON.stringify(newsData, null, 2)}
`,
      output: {
        schema: ConstituencyPulseOutputSchema,
      },
    });

    return output || {
        constituency: constituencyName,
        date: todayDate,
        issues: [],
        overall_sentiment_summary: "Could not generate analysis from the news data.",
    };
  }
);

export async function getConstituencyPulse(
  input: ConstituencyPulseInput
): Promise<ConstituencyPulseOutput> {
  return await constituencyPulseFlow(input);
}
