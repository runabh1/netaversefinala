'use server';

/**
 * @fileOverview This file defines the SchemeMatch flow, which matches voters from a CSV file with scheme eligibility criteria from a JSON object.
 *
 * - schemeMatch - The function that orchestrates the matching process.
 * - SchemeMatchInput - The input type for the schemeMatch function.
 * - SchemeMatchOutput - The return type for the schemeMatch function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { parse } from 'csv-parse/sync';

const SchemeMatchInputSchema = z.object({
  voterCsvData: z.string().describe('The CSV data of voters as a string.'),
  eligibilityJsonData: z
    .string()
    .describe('The scheme eligibility criteria as a JSON string.'),
});
export type SchemeMatchInput = z.infer<typeof SchemeMatchInputSchema>;

const MatchedVoterSchema = z.object({
  name: z.string(),
  id: z.string(),
  status: z.enum(['Eligible', 'Not Eligible', 'Pending']),
  scheme: z.string(),
  pdfUrl: z.string().optional().describe('A simulated URL for a generated PDF.'),
});
export type MatchedVoter = z.infer<typeof MatchedVoterSchema>;

const SchemeMatchOutputSchema = z.object({
  matchedVoters: z.array(MatchedVoterSchema),
});
export type SchemeMatchOutput = z.infer<typeof SchemeMatchOutputSchema>;

export async function schemeMatch(
  input: SchemeMatchInput
): Promise<SchemeMatchOutput> {
  return schemeMatchFlow(input);
}

const schemeMatchFlow = ai.defineFlow(
  {
    name: 'schemeMatchFlow',
    inputSchema: SchemeMatchInputSchema,
    outputSchema: SchemeMatchOutputSchema,
  },
  async ({ voterCsvData, eligibilityJsonData }) => {
    try {
      // 1. Parse the CSV data
      const voters: any[] = parse(voterCsvData, {
        columns: true,
        skip_empty_lines: true,
      });

      // 2. Parse the JSON eligibility criteria
      const eligibility = JSON.parse(eligibilityJsonData);

      // 3. Match voters with schemes (This is a simplified matching logic)
      // In a real scenario, this would be a more complex rule engine.
      const matchedVoters: MatchedVoter[] = voters
        .map((voter, index) => {
          for (const scheme of eligibility.schemes) {
            let isEligible = true;
            for (const rule of scheme.rules) {
              const voterValue = voter[rule.field];
              if (!voterValue) {
                isEligible = false;
                break;
              }

              switch (rule.operator) {
                case '==':
                  if (String(voterValue) !== String(rule.value)) isEligible = false;
                  break;
                case '>=':
                  if (Number(voterValue) < Number(rule.value)) isEligible = false;
                  break;
                case '<=':
                  if (Number(voterValue) > Number(rule.value)) isEligible = false;
                  break;
                case 'in':
                   if (!rule.value.includes(voterValue)) isEligible = false;
                   break;
                default:
                  isEligible = false;
              }
              if (!isEligible) break;
            }

            if (isEligible) {
              return {
                name: voter.name || `Voter ${voter.voter_id || index}`,
                id: voter.voter_id || String(index),
                status: 'Eligible',
                scheme: scheme.name,
                // In a real implementation, this would trigger a PDF/QR code generation
                // and return a real URL. For now, it's a placeholder.
                pdfUrl: `/api/generated/schemes/application-${voter.voter_id}.pdf`,
              };
            }
          }
          return null; // Return null for non-eligible voters
        })
        .filter((v): v is MatchedVoter => v !== null); // Filter out the nulls

      return { matchedVoters };
    } catch (error) {
      console.error('An error occurred during the scheme matching flow:', error);
      // It's good practice to throw or return a structured error response
      throw new Error(
        'Failed to process scheme matching. Please check the format of your CSV and JSON files.'
      );
    }
  }
);
