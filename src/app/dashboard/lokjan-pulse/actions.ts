'use server';

import { lokjanPulse, LokJanPulseInput } from '@/ai/flows/lokjan-pulse';

export async function analyzeSentimentAction(input: LokJanPulseInput) {
  return await lokjanPulse(input);
}
