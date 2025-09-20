'use server';

/**
 * @fileOverview AI-powered tool to craft an initial message to another user, taking into account their profile information.
 *
 * - generateIcebreakerMessage - A function that generates an icebreaker message.
 * - GenerateIcebreakerInput - The input type for the generateIcebreakerMessage function.
 * - GenerateIcebreakerOutput - The return type for the generateIcebreakerMessage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateIcebreakerInputSchema = z.object({
  userProfile: z
    .string()
    .describe('The profile information of the user sending the message.'),
  targetUserProfile: z
    .string()
    .describe('The profile information of the target user.'),
});
export type GenerateIcebreakerInput = z.infer<typeof GenerateIcebreakerInputSchema>;

const GenerateIcebreakerOutputSchema = z.object({
  icebreakerMessage: z
    .string()
    .describe('The generated icebreaker message to start a conversation.'),
});
export type GenerateIcebreakerOutput = z.infer<typeof GenerateIcebreakerOutputSchema>;

export async function generateIcebreakerMessage(
  input: GenerateIcebreakerInput
): Promise<GenerateIcebreakerOutput> {
  return generateIcebreakerMessageFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateIcebreakerMessagePrompt',
  input: {schema: GenerateIcebreakerInputSchema},
  output: {schema: GenerateIcebreakerOutputSchema},
  prompt: `You are an AI assistant designed to help users craft engaging icebreaker messages for online dating or social platforms.

  Given the profile information of the user and the target user, create a plausible first message from the user to the target user.  The message should be short, friendly, and relevant to the target user's interests.

  User Profile: {{{userProfile}}}
  Target User Profile: {{{targetUserProfile}}}

  Icebreaker Message:`,
});

const generateIcebreakerMessageFlow = ai.defineFlow(
  {
    name: 'generateIcebreakerMessageFlow',
    inputSchema: GenerateIcebreakerInputSchema,
    outputSchema: GenerateIcebreakerOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return {
      icebreakerMessage: output!.icebreakerMessage,
    };
  }
);
