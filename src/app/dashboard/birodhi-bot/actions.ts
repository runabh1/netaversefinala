'use server';

import { birodhiBot, BirodhiBotInput } from '@/ai/flows/birodhi-bot';

export async function analyzeOpponentText(input: BirodhiBotInput) {
  return await birodhiBot(input);
}
