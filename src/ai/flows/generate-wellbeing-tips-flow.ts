'use server';

/**
 * @fileOverview A flow that generates two personalized wellbeing tips.
 *
 * - generateWellbeingTips - A function that generates wellbeing tips.
 * - GenerateWellbeingTipsInput - The input type for the generateWellbeingTips function.
 * - GenerateWellbeingTipsOutput - The return type for the generateWellbeingTips function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GenerateWellbeingTipsInputSchema = z.object({
  typingSpeed: z.number().describe('Average typing speed in words per minute.'),
  screenTime: z.number().describe('Total screen time in minutes.'),
  nightUsage: z.number().describe('Screen time during late night hours in minutes.'),
});
export type GenerateWellbeingTipsInput = z.infer<typeof GenerateWellbeingTipsInputSchema>;

const TipSchema = z.object({
    action: z.string().describe('The exact action the user should take.'),
    message: z.string().describe('A short, motivational message.'),
});

const GenerateWellbeingTipsOutputSchema = z.object({
  tip1: TipSchema.describe('The most important tip.'),
  tip2: TipSchema.describe('The second most important tip.'),
});
export type GenerateWellbeingTipsOutput = z.infer<typeof GenerateWellbeingTipsOutputSchema>;

export async function generateWellbeingTips(input: GenerateWellbeingTipsInput): Promise<GenerateWellbeingTipsOutput> {
  return generateWellbeingTipsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateWellbeingTipsPrompt',
  input: { schema: GenerateWellbeingTipsInputSchema },
  output: { schema: GenerateWellbeingTipsOutputSchema },
  prompt: `You are an AI wellbeing coach. Based on the user's daily behavior, generate 2 personalized suggestions ranked by importance.
Each suggestion must include an exact, actionable step and a short, motivational message.

User's Daily Data:
- Typing Speed: {{{typingSpeed}}} WPM
- Screen Time: {{{screenTime}}} minutes
- Late-Night Usage: {{{nightUsage}}} minutes

The data indicates high late-night usage and significant total screen time, with a slightly reduced typing speed which can be a sign of fatigue. Prioritize tips that address sleep quality first, then overall screen time reduction.

Output MUST be in the specified JSON format.`,
});

const generateWellbeingTipsFlow = ai.defineFlow(
  {
    name: 'generateWellbeingTipsFlow',
    inputSchema: GenerateWellbeingTipsInputSchema,
    outputSchema: GenerateWellbeingTipsOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
