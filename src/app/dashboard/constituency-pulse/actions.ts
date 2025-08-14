'use server';

import { getConstituencyPulse, ConstituencyPulseInput } from '@/ai/flows/constituency-pulse';

export async function getConstituencyPulseAction(input: ConstituencyPulseInput) {
  return await getConstituencyPulse(input);
}
