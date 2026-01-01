'use server';

/**
 * @fileOverview A flow that generates shareable messages for social media.
 *
 * - generateShareableMessage - A function that creates two shareable sentences.
 * - GenerateShareableMessageInput - The input type for the generateShareableMessage function.
 * - GenerateShareableMessageOutput - The return type for the generateShareableMessage function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GenerateShareableMessageInputSchema = z.object({
  achievement: z
    .string()
    .describe(
      'A brief description of a positive change the user has made, e.g., "improved my sleep" or "reduced my screen time".'
    ),
});
export type GenerateShareableMessageInput = z.infer<
  typeof GenerateShareableMessageInputSchema
>;

const GenerateShareableMessageOutputSchema = z.object({
  sentence1: z.string().describe('The first shareable sentence.'),
  sentence2: z.string().describe('The second shareable sentence.'),
});
export type GenerateShareableMessageOutput = z.infer<
  typeof GenerateShareableMessageOutputSchema
>;

export async function generateShareableMessage(
  input: GenerateShareableMessageInput
): Promise<GenerateShareableMessageOutput> {
  return generateShareableMessageFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateShareableMessagePrompt',
  input: { schema: GenerateShareableMessageInputSchema },
  output: { schema: GenerateShareableMessageOutputSchema },
  prompt: `You are a creative assistant for a mental well-being app called "Silent Sentinel".
Your task is to generate 2 short, positive, and shareable sentences that a user can send to their friends.
The sentences should encourage friends to try the app without sharing any personal data.
The user has achieved the following: {{{achievement}}}.

- The tone should be encouraging and inspiring.
- Mention the app name "Silent Sentinel".
- Include a call to action, like "Try it!" or "Check it out!".
- Keep it concise, like a tweet.

Example Input: "improved my sleep habits"
Example Output:
1. "Feeling more rested lately thanks to Silent Sentinel! If you're looking to improve your digital wellness, you should check it out."
2. "Been working on my sleep with Silent Sentinel and it's making a real difference. Highly recommend giving it a try for a week! #DigitalWellbeing"

Generate two unique sentences based on the user's achievement. The output MUST be in the specified JSON format.`,
});

const generateShareableMessageFlow = ai.defineFlow(
  {
    name: 'generateShareableMessageFlow',
    inputSchema: GenerateShareableMessageInputSchema,
    outputSchema: GenerateShareableMessageOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
