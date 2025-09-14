'use server';

/**
 * @fileOverview Provides domain name suggestions based on user-provided keywords.
 *
 * - suggestDomainNames - A function that takes keywords and returns a list of suggested domain names.
 * - SuggestDomainNamesInput - The input type for the suggestDomainNames function.
 * - SuggestDomainNamesOutput - The return type for the suggestDomainNames function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestDomainNamesInputSchema = z.object({
  keywords: z
    .string()
    .describe('Keywords related to the desired domain name, separated by spaces.'),
});
export type SuggestDomainNamesInput = z.infer<typeof SuggestDomainNamesInputSchema>;

const SuggestDomainNamesOutputSchema = z.object({
  suggestions: z
    .array(z.string())
    .describe('A list of suggested domain names based on the provided keywords.'),
});
export type SuggestDomainNamesOutput = z.infer<typeof SuggestDomainNamesOutputSchema>;

export async function suggestDomainNames(
  currentState: SuggestDomainNamesOutput,
  formData: FormData
): Promise<SuggestDomainNamesOutput> {
  const keywords = formData.get('keywords');
  if (typeof keywords !== 'string' || !keywords) {
    // Return current state if keywords are invalid, to not clear previous suggestions on empty submit
    return currentState;
  }
  return suggestDomainNamesFlow({ keywords });
}

const prompt = ai.definePrompt({
  name: 'suggestDomainNamesPrompt',
  input: {schema: SuggestDomainNamesInputSchema},
  output: {schema: SuggestDomainNamesOutputSchema},
  prompt: `You are a domain name suggestion expert. Given the following keywords, suggest 5 available domain names.

Keywords: {{{keywords}}}

Consider incorporating related terms and popular TLDs (.com, .net, .org) into your suggestions.
Only suggest domain names that would plausibly be available.`,
});

const suggestDomainNamesFlow = ai.defineFlow(
  {
    name: 'suggestDomainNamesFlow',
    inputSchema: SuggestDomainNamesInputSchema,
    outputSchema: SuggestDomainNamesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);