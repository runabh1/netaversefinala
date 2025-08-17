
'use server';

import { getLegalAdvice as getLegalAdviceFlow } from '@/ai/flows/legal-advisor';
import { LegalAdvisorInput, LegalAdvisorOutput } from '@/ai/schemas/legal-advisor-schemas';

export async function getLegalAdvice(input: LegalAdvisorInput): Promise<LegalAdvisorOutput> {
  return await getLegalAdviceFlow(input);
}
