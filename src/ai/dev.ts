import { config } from 'dotenv';
config();

import '@/ai/flows/birodhi-bot.ts';
import '@/ai/flows/news-analyzer.ts';
import '@/ai/flows/problem-checker.ts';
import '@/ai/flows/speech-generator.ts';
import '@/ai/flows/constituency-pulse.ts';
import '@/ai/flows/legal-advisor.ts';
import '@/ai/schemas/speech-generator-schemas.ts';
import '@/ai/schemas/legal-advisor-schemas.ts';
