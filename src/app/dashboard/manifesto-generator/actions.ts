'use server';

import { generateManifesto, GenerateManifestoInput } from '@/ai/flows/manifesto-generator';

export async function createManifestoAction(input: GenerateManifestoInput) {
  return await generateManifesto(input);
}
