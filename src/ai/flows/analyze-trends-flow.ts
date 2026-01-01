'use server';

/**
 * @fileOverview A flow that analyzes 7-day behavioral data to identify trends and provide health recommendations.
 *
 * - analyzeBehavioralTrends - A function that analyzes trends from 7-day data.
 * - AnalyzeTrendsInput - The input type for the analyzeBehavioralTrends function.
 * - AnalyzeTrendsOutput - The return type for the analyzeBehavioralTrends function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const DailyMetricSchema = z.object({
  day: z.number(),
  typingSpeed: z.number().describe('Average typing speed in words per minute.'),
  screenTime: z.number().describe('Total screen time in minutes.'),
  nightUsage: z.number().describe('Screen time during late night hours in minutes.'),
});

const AnalyzeTrendsInputSchema = z.array(DailyMetricSchema).length(7);
export type AnalyzeTrendsInput = z.infer<typeof AnalyzeTrendsInputSchema>;

const AnalyzeTrendsOutputSchema = z.object({
  healthDriftScore: z.number().describe('A score from 0-100 indicating the level of drift from baseline behavior. Higher scores indicate more significant drift and potential risk.'),
  trendExplanation: z.string().describe('A 1-2 sentence explanation of the detected behavioral trends over the 7-day period.'),
  personalizedTips: z.array(z.string()).describe('A list of actionable tips to help the user improve their well-being based on the detected trends.'),
});
export type AnalyzeTrendsOutput = z.infer<typeof AnalyzeTrendsOutputSchema>;

export async function analyzeBehavioralTrends(input: AnalyzeTrendsInput): Promise<AnalyzeTrendsOutput> {
  return analyzeTrendsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeBehavioralTrendsPrompt',
  input: { schema: AnalyzeTrendsInputSchema },
  output: { schema: AnalyzeTrendsOutputSchema },
  prompt: `You are an expert AI analyzing user behavioral patterns for mental wellbeing.
Given the following 7-day dataset of typing speed, screen time, and night usage, analyze the trends to detect if user stress or sleep issues are increasing.

Dataset:
{{#each this}}
- Day {{day}}: Typing Speed: {{typingSpeed}} WPM, Screen Time: {{screenTime}} mins, Night Usage: {{nightUsage}} mins
{{/each}}

Based on this data, provide:
1.  A "Health Drift Score" from 0 to 100, where a higher score indicates a more significant negative drift from the initial baseline (first 3 days). A decreasing typing speed, increasing screen time, and increasing night usage should all contribute to a higher score.
2.  A concise "Trend Explanation" (1-2 sentences) summarizing the patterns.
3.  A list of "Personalized Actionable Tips" to help the user address the negative trends.

Calculate the health drift score by establishing a baseline from the first 3 days and comparing the last day's data against it. Weight the factors as follows: 40% for typing speed drop, 30% for night usage increase, and 30% for screen time increase.
The output should be in JSON format.`,
});


const analyzeTrendsFlow = ai.defineFlow(
  {
    name: 'analyzeTrendsFlow',
    inputSchema: AnalyzeTrendsInputSchema,
    outputSchema: AnalyzeTrendsOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
