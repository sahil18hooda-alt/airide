'use server';

/**
 * @fileOverview Predicts upcoming high-demand zones (airports, events, offices at peak hours) and guides drivers to maximize earnings.
 *
 * - predictHighDemandZones - A function that handles the prediction of high-demand zones.
 * - PredictHighDemandZonesInput - The input type for the predictHighDemandZones function.
 * - PredictHighDemandZonesOutput - The return type for the predictHighDemandZones function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PredictHighDemandZonesInputSchema = z.object({
  currentLocation: z
    .string()
    .describe('The current location of the driver as a string.'),
  time: z.string().describe('The current time as a string.'),
});
export type PredictHighDemandZonesInput = z.infer<
  typeof PredictHighDemandZonesInputSchema
>;

const PredictHighDemandZonesOutputSchema = z.object({
  highDemandZones: z
    .array(z.string())
    .describe(
      'An array of strings, each representing a high demand zone in the area.'
    ),
  reasoning: z
    .string()
    .describe(
      'The reasoning behind the prediction of high demand zones, including factors like time, location, and events.'
    ),
});
export type PredictHighDemandZonesOutput = z.infer<
  typeof PredictHighDemandZonesOutputSchema
>;

export async function predictHighDemandZones(
  input: PredictHighDemandZonesInput
): Promise<PredictHighDemandZonesOutput> {
  return predictHighDemandZonesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'predictHighDemandZonesPrompt',
  input: {schema: PredictHighDemandZonesInputSchema},
  output: {schema: PredictHighDemandZonesOutputSchema},
  prompt: `You are an AI assistant designed to help drivers for a ride-sharing app maximize their earnings by predicting areas of high demand.

  Given the driver's current location: {{{currentLocation}}}, and the current time: {{{time}}}, predict the zones where demand is expected to be high in the near future.

  Consider factors such as:
  - Time of day (e.g., rush hour, lunch breaks)
  - Day of the week (e.g., weekends, weekdays)
  - Known events (e.g., concerts, sports games)
  - proximity to public transport hubs, office buildings and entertainment venues

  Provide a list of high demand zones and the reasoning behind your prediction.`,
});

const predictHighDemandZonesFlow = ai.defineFlow(
  {
    name: 'predictHighDemandZonesFlow',
    inputSchema: PredictHighDemandZonesInputSchema,
    outputSchema: PredictHighDemandZonesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
