'use server';

/**
 * @fileOverview A flow that generates a personalized recommendation based on the Health Drift Score and detected behavioral changes.
 *
 * - generatePersonalizedRecommendation - A function that generates a personalized recommendation.
 * - GeneratePersonalizedRecommendationInput - The input type for the generatePersonalizedRecommendation function.
 * - GeneratePersonalizedRecommendationOutput - The return type for the generatePersonalizedRecommendation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePersonalizedRecommendationInputSchema = z.object({
  healthDriftScore: z
    .number()
    .describe('The Health Drift Score (0-100) for the user.'),
  typingSpeedDrop: z
    .number()
    .describe('The percentage drop in typing speed today.'),
  nightUsageIncrease: z
    .number()
    .describe('The percentage increase in late-night usage today.'),
  screenTimeChange: z
    .number()
    .describe('The percentage change in total screen time today.'),
});

export type GeneratePersonalizedRecommendationInput = z.infer<
  typeof GeneratePersonalizedRecommendationInputSchema
>;

const GeneratePersonalizedRecommendationOutputSchema = z.object({
  recommendation: z
    .string()
    .describe('A personalized and actionable suggestion for the user.'),
});

export type GeneratePersonalizedRecommendationOutput = z.infer<
  typeof GeneratePersonalizedRecommendationOutputSchema
>;

export async function generatePersonalizedRecommendation(
  input: GeneratePersonalizedRecommendationInput
): Promise<GeneratePersonalizedRecommendationOutput> {
  return generatePersonalizedRecommendationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generatePersonalizedRecommendationPrompt',
  input: {schema: GeneratePersonalizedRecommendationInputSchema},
  output: {schema: GeneratePersonalizedRecommendationOutputSchema},
  prompt: `You are a well-being assistant that generates personalized and actionable suggestions for users based on their Health Drift Score and detected behavioral changes.

  Health Drift Score: {{{healthDriftScore}}}
  Typing speed drop: {{{typingSpeedDrop}}}%
  Late-night usage increase: {{{nightUsageIncrease}}}%
  Screen time change: {{{screenTimeChange}}}%

  Based on this information, provide a single, simple, and actionable suggestion to improve the user's well-being. For example, suggest adjusting their sleep schedule or taking a break from screen time.
`,
});

const generatePersonalizedRecommendationFlow = ai.defineFlow(
  {
    name: 'generatePersonalizedRecommendationFlow',
    inputSchema: GeneratePersonalizedRecommendationInputSchema,
    outputSchema: GeneratePersonalizedRecommendationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
