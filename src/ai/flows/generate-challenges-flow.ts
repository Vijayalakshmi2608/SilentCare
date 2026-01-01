'use server';

/**
 * @fileOverview A flow that generates gamified daily challenges based on user behavior.
 *
 * - generateChallenges - A function that creates daily challenges.
 * - GenerateChallengesInput - The input type for the generateChallenges function.
 * - GenerateChallengesOutput - The return type for the generateChallenges function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GenerateChallengesInputSchema = z.object({
  healthDriftScore: z
    .number()
    .describe('The Health Drift Score (0-100) for the user.'),
  typingSpeedDrop: z
    .number()
    .describe('The percentage drop in typing speed.'),
  nightUsageIncrease: z
    .number()
    .describe('The percentage increase in late-night usage.'),
  screenTimeChange: z
    .number()
    .describe('The percentage change in total screen time.'),
});
export type GenerateChallengesInput = z.infer<
  typeof GenerateChallengesInputSchema
>;

const ChallengeSchema = z.object({
    name: z.string().describe('The name of the challenge.'),
    points: z.number().describe('The points awarded for completing the challenge.'),
});

const GenerateChallengesOutputSchema = z.object({
    challenge1: ChallengeSchema,
    challenge2: ChallengeSchema,
    challenge3: ChallengeSchema,
});
export type GenerateChallengesOutput = z.infer<
  typeof GenerateChallengesOutputSchema
>;

export async function generateChallenges(
  input: GenerateChallengesInput
): Promise<GenerateChallengesOutput> {
  return generateChallengesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateChallengesPrompt',
  input: { schema: GenerateChallengesInputSchema },
  output: { schema: GenerateChallengesOutputSchema },
  prompt: `You are a UX and AI expert specializing in creating engaging, gamified experiences for digital well-being apps.

Given the user's Health Drift Score and behavioral patterns, suggest 3 distinct, actionable, and gamified daily challenges. The challenges should directly address the negative patterns observed in the data.

User's Data:
- Health Drift Score: {{{healthDriftScore}}}
- Typing Speed Drop: {{{typingSpeedDrop}}}%
- Night Usage Increase: {{{nightUsageIncrease}}}%
- Screen Time Change: {{{screenTimeChange}}}%

The user's data shows a high drift score, driven by a drop in typing speed and an increase in night usage and overall screen time. Create challenges that target these specific areas.

Examples of gamification include:
- Mini sleep challenge (e.g., "Digital Sunset")
- Typing speed or accuracy game
- Streaks for reducing social media or night usage

Assign points to each challenge based on its difficulty and impact, with higher points for more challenging or impactful tasks. The output MUST be in the specified JSON format.`,
});

const generateChallengesFlow = ai.defineFlow(
  {
    name: 'generateChallengesFlow',
    inputSchema: GenerateChallengesInputSchema,
    outputSchema: GenerateChallengesOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
