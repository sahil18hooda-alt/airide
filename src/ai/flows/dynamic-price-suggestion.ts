'use server';

/**
 * @fileOverview A dynamic price suggestion AI agent.
 *
 * - suggestPrice - A function that suggests a ride price.
 * - SuggestPriceInput - The input type for the suggestPrice function.
 * - SuggestPriceOutput - The return type for the suggestPrice function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestPriceInputSchema = z.object({
  distanceMiles: z.number().describe('The distance of the ride in miles.'),
  durationMinutes: z.number().describe('The duration of the ride in minutes.'),
  currentDemand: z
    .string()
    .describe(
      'The current demand for rides (e.g., low, medium, high, very high).'
    ),
  weatherConditions: z
    .string()
    .describe('The current weather conditions (e.g., clear, rainy, snowy).'),
  localEvents: z
    .string()
    .describe('Any local events that might affect demand (e.g., concert, game).'),
  fuelPrice: z.number().describe('The current price of fuel per gallon.'),
});
export type SuggestPriceInput = z.infer<typeof SuggestPriceInputSchema>;

const SuggestPriceOutputSchema = z.object({
  suggestedPrice: z.number().describe('The suggested price for the ride in USD.'),
  suggestedPriceInr: z.number().describe('The suggested price for the ride in INR.'),
  reasoning: z
    .string()
    .describe(
      'The reasoning behind the price suggestion, including factors like demand, weather, and distance.'
    ),
});
export type SuggestPriceOutput = z.infer<typeof SuggestPriceOutputSchema>;

export async function suggestPrice(input: SuggestPriceInput): Promise<SuggestPriceOutput> {
  return suggestPriceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestPricePrompt',
  input: {schema: SuggestPriceInputSchema},
  output: {schema: SuggestPriceOutputSchema},
  prompt: `You are an AI pricing expert for a ride-sharing service. Your task is to suggest a fair and dynamic price for a ride based on various factors.

  Ride Details:
  - Distance: {{{distanceMiles}}} miles
  - Duration: {{{durationMinutes}}} minutes
  - Demand: {{{currentDemand}}}
  - Weather: {{{weatherConditions}}}
  - Local Events: {{{localEvents}}}
  - Fuel Price: $ {{{fuelPrice}}} per gallon

  Calculate a suggested price in USD. Then, convert the USD price to INR (Indian Rupees). Assume an exchange rate of 1 USD = 83 INR.

  Provide the suggested price in both USD and INR, along with a brief explanation of the factors that influenced your pricing decision.
  `,
});

const suggestPriceFlow = ai.defineFlow(
  {
    name: 'suggestPriceFlow',
    inputSchema: SuggestPriceInputSchema,
    outputSchema: SuggestPriceOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
