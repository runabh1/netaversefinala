
'use server';

import { getLegalAdvice as getLegalAdviceFlow, LegalAdvisorInput, LegalAdvisorOutput } from '@/ai/flows/legal-advisor';

export async function getLegalAdvice(input: LegalAdvisorInput): Promise<LegalAdvisorOutput> {
  return await getLegalAdviceFlow(input);
}
