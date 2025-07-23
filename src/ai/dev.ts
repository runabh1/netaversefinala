import { config } from 'dotenv';
config();

import '@/ai/flows/birodhi-bot.ts';
import '@/ai/flows/manifesto-generator.ts';
import '@/ai/flows/news-analyzer.ts';
import '@/ai/flows/problem-checker.ts';
import '@/ai/flows/speech-generator.ts';
import '@/ai/flows/lokjan-pulse.ts';
import '@/ai/flows/scheme-match.ts';
import '@/ai/schemas/speech-generator-schemas.ts';
