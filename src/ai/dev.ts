import { config } from 'dotenv';
config();

import '@/ai/flows/generate-personalized-recommendation.ts';
import '@/ai/flows/analyze-trends-flow.ts';
import '@/ai/flows/generate-challenges-flow.ts';
import '@/ai/flows/generate-wellbeing-tips-flow.ts';
import '@/ai/flows/predict-health-drift-flow.ts';
import '@/ai/flows/generate-shareable-message-flow.ts';
