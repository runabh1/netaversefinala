"use server";

import { schemeMatch, SchemeMatchInput, SchemeMatchOutput } from "@/ai/flows/scheme-match";

export async function runSchemeMatch(input: SchemeMatchInput): Promise<SchemeMatchOutput> {
    return await schemeMatch(input);
}
