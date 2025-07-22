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
      description: 'Fetches recent news articles related to a specific constituency from sources like NewsLive, News18 etc.',
      inputSchema: z.object({ constituency: z.string() }),
      outputSchema: z.array(z.object({
          headline: z.string(),
          content: z.string(),
          url: z.string(),
      })),
    },
    async ({ constituency }) => {
      // MOCKED NEWS DATA - This would be replaced by a real news API call
      // that searches for news related to the constituency from live sources.
      const allNews: { [key: string]: { headline: string; content: string; url: string }[] } = {
        "Jorhat": [
          { headline: "Bhogdoi river erosion continues to threaten Jorhat", content: "The Bhogdoi river's erosion is causing significant concern among the residents of several villages in Jorhat, with many families losing their agricultural lands and homes. Authorities are yet to provide a permanent solution.", url: "https://example.com/jorhat-erosion" },
          { headline: "Jorhat Medical College faces doctor shortage", content: "Patients at JMCH are facing difficulties due to an acute shortage of doctors and specialists. The hospital administration has appealed to the state government to fill the vacant posts immediately.", url: "https://example.com/jorhat-doctor-shortage" },
          { headline: "Tea garden workers in Jorhat protest for higher wages", content: "Workers from several tea estates in the Jorhat district have started a protest demanding an increase in their daily wages, citing rising inflation. The protest has affected tea production.", url: "https://example.com/jorhat-tea-protest" }
        ],
        "Dibrugarh": [
            { headline: "Drug menace on the rise in Dibrugarh, several youths arrested", content: "Dibrugarh police have launched a massive crackdown on the growing drug trade in the city, arresting several peddlers and users. The rise in addiction among youths has become a major social concern.", url: "https://example.com/dibrugarh-drug-menace" },
            { headline: "Incomplete flyover construction causes traffic chaos in Dibrugarh", content: "The delayed construction of the flyover at a new location in Dibrugarh is leading to daily traffic snarls, affecting thousands of commuters. The project has missed multiple deadlines.", url: "https://example.com/dibrugarh-flyover-delay"},
            { headline: "Air pollution in Dibrugarh reaches alarming levels", content: "The Air Quality Index (AQI) in Dibrugarh has reached 'severe' levels due to industrial emissions and vehicular pollution, forcing residents to wear masks and stay indoors.", url: "https://example.com/dibrugarh-pollution"}
        ],
        "Guwahati": [
            { headline: "Artificial floods paralyze life in Guwahati yet again", content: "Heavy rains have once again submerged major areas of Guwahati, including Zoo Road, Chandmari, and RG Baruah Road. The city's drainage system has been exposed, leading to public outcry for a permanent solution.", url: "https://example.com/guwahati-floods-2024" },
            { headline: "Rising crime rate in Guwahati a cause for concern", content: "A recent spate of thefts and robberies has created a sense of insecurity among the residents of Guwahati. Opposition parties have criticized the government for the deteriorating law and order situation.", url: "https://example.com/guwahati-crime-rate"},
            { headline: "Traffic congestion on GS Road tests commuters' patience", content: "The main arterial road of Guwahati, GS Road, is facing unprecedented traffic jams, especially during peak hours. The lack of alternative routes and increasing vehicle numbers are major contributing factors.", url: "https://example.com/guwahati-traffic" },
            { headline: "Unregulated construction in Guwahati hills leads to landslide fears", content: "Environmentalists are raising alarms over the rampant and unregulated construction on the hills surrounding Guwahati, which could lead to devastating landslides during the monsoon season.", url: "https://example.com/guwahati-landslides" }
        ],
        "Silchar": [
          { headline: "Barak river embankment needs urgent repair before monsoon", content: "The embankment of the Barak river near Silchar is in a dilapidated condition and needs immediate repair work to prevent a potential flood catastrophe during the upcoming monsoon season.", url: "https://example.com/silchar-embankment" },
          { headline: "Poor road connectivity affecting trade in Silchar", content: "Businesses in Silchar are suffering due to the poor condition of the national highway connecting it to other states. Transporters have threatened to go on strike if repairs are not made.", url: "https://example.com/silchar-roads" }
        ],
        "Tezpur": [
          { headline: "Encroachment on historical sites of Tezpur sparks outrage", content: "Historians and local citizens are protesting against the illegal encroachment on several historical sites and monuments in Tezpur. They demand immediate action from the archaeological department.", url: "https://example.com/tezpur-encroachment" },
          { headline: "Lack of cold storage facilities hits farmers in Tezpur", content: "Farmers in and around Tezpur are forced to sell their produce at low prices due to the absence of adequate cold storage facilities, leading to significant post-harvest losses.", url: "https://example.com/tezpur-cold-storage" }
        ]
      };
      return allNews[constituency] || [];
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
      prompt: `You are an expert political analyst for Assam, analyzing the latest news from the internet from sources like NewsLive, News18, etc. Analyze the following news articles for the ${constituency} constituency and identify the key problems being reported. For each distinct problem, provide a title, a detailed description, a severity level (Low, Medium, High), and list the source URLs. Provide the title and description in ${language}.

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
