'use server';

import { checkProblems, ProblemCheckerInput } from '@/ai/flows/problem-checker';

export async function getUrgentIssues(input: ProblemCheckerInput) {
    return await checkProblems(input);
}
