'use server';

/**
 * @fileOverview A flow that predicts future Health Drift Scores and provides preventative tips.
 *
 * - predictHealthDrift - A function that predicts health drift for the next 3 days.
 * - PredictHealthDriftInput - The input type for the predictHealthDrift function.
 * - PredictHealthDriftOutput - The return type for the predictHealthDrift function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const DailyMetricSchema = z.object({
  day: z.number(),
  typingSpeed: z.number().describe('Average typing speed in words per minute.'),
  screenTime: z.number().describe('Total screen time in minutes.'),
  nightUsage: z.number().describe('Screen time during late night hours in minutes.'),
});

const PredictHealthDriftInputSchema = z.array(DailyMetricSchema).length(7);
export type PredictHealthDriftInput = z.infer<typeof PredictHealthDriftInputSchema>;

const PredictionDaySchema = z.object({
  score: z.number().describe('The predicted Health Drift Score for that day.'),
  tip: z.string().describe('A short, actionable tip to prevent the score from worsening.'),
});

const PredictHealthDriftOutputSchema = z.object({
  day8: PredictionDaySchema,
  day9: PredictionDaySchema,
  day10: PredictionDaySchema,
});
export type PredictHealthDriftOutput = z.infer<typeof PredictHealthDriftOutputSchema>;

export async function predictHealthDrift(input: PredictHealthDriftInput): Promise<PredictHealthDriftOutput> {
  return predictHealthDriftFlow(input);
}

const prompt = ai.definePrompt({
  name: 'predictHealthDriftPrompt',
  input: { schema: PredictHealthDriftInputSchema },
  output: { schema: PredictHealthDriftOutputSchema },
  prompt: `You are an AI health predictor. Your role is to analyze a user's 7-day behavioral data and forecast their "Health Drift Score" for the next 3 days if current trends continue.

The user's data shows a clear trend of decreasing typing speed and increasing screen time and night usage, which are indicators of rising stress or fatigue.

7-Day Data:
{{#each this}}
- Day {{day}}: Typing Speed: {{typingSpeed}} WPM, Screen Time: {{screenTime}} mins, Night Usage: {{nightUsage}} mins
{{/each}}

Based on these trends, extrapolate the data for days 8, 9, and 10. For each day, calculate the predicted Health Drift Score. The score is weighted: 40% for typing speed drop, 30% for night usage increase, and 30% for screen time increase, relative to a baseline established from the first 3 days.

For each predicted day, provide a simple, preventative tip to help the user avoid the score increase.

The output MUST be in the specified JSON format.`,
});

const predictHealthDriftFlow = ai.defineFlow(
  {
    name: 'predictHealthDriftFlow',
    inputSchema: PredictHealthDriftInputSchema,
    outputSchema: PredictHealthDriftOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
