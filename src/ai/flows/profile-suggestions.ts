'use server';
/**
 * @fileOverview Provides profile suggestions based on user specified criteria.
 *
 * - suggestProfiles - A function that suggests profiles based on the provided criteria.
 * - SuggestProfilesInput - The input type for the suggestProfiles function.
 * - SuggestProfilesOutput - The return type for the suggestProfiles function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestProfilesInputSchema = z.object({
  criteria: z
    .string()
    .describe('The criteria to use when suggesting profiles.'),
  userProfile: z.string().describe('The user profile information.'),
});
export type SuggestProfilesInput = z.infer<typeof SuggestProfilesInputSchema>;

const SuggestProfilesOutputSchema = z.object({
  suggestions: z
    .array(z.string())
    .describe('An array of suggested user profiles.'),
});
export type SuggestProfilesOutput = z.infer<typeof SuggestProfilesOutputSchema>;

export async function suggestProfiles(input: SuggestProfilesInput): Promise<SuggestProfilesOutput> {
  return suggestProfilesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestProfilesPrompt',
  input: {schema: SuggestProfilesInputSchema},
  output: {schema: SuggestProfilesOutputSchema},
  prompt: `You are an expert profile suggestion agent.

You will use the criteria and user profile information to find similar user profiles.

Criteria: {{{criteria}}}
User Profile: {{{userProfile}}}

Suggest user profiles based on the criteria and user profile.`,
});

const suggestProfilesFlow = ai.defineFlow(
  {
    name: 'suggestProfilesFlow',
    inputSchema: SuggestProfilesInputSchema,
    outputSchema: SuggestProfilesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
