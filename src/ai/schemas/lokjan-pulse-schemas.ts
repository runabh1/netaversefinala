import {z} from 'genkit';

export const PostSchema = z.object({
    id: z.number(),
    source: z.enum(["Facebook", "WhatsApp", "News"]),
    author: z.string(),
    content: z.string(),
    timestamp: z.string(),
    sentiment: z.enum(["Positive", "Negative", "Neutral"]).optional(),
});
export type Post = z.infer<typeof PostSchema>;

export const LokJanPulseInputSchema = z.object({
  posts: z.array(PostSchema).describe("An array of posts from different sources to be analyzed."),
});
export type LokJanPulseInput = z.infer<typeof LokJanPulseInputSchema>;


export const LokJanPulseOutputSchema = z.object({
  posts: z.array(PostSchema).describe('The list of posts, now with sentiment analysis results.'),
  alerts: z.array(z.string()).describe('A list of alerts triggered by the sentiment analysis.'),
  sentimentData: z.array(z.object({
    name: z.string(),
    value: z.number(),
    fill: z.string(),
  })).describe('Data formatted for chart visualization.'),
});
export type LokJanPulseOutput = z.infer<typeof LokJanPulseOutputSchema>;
