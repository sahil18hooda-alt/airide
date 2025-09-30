'use server';

/**
 * @fileOverview A flow for generating optimal routes based on real-time traffic, safety, and environmental factors.
 *
 * - generateOptimalRoute - A function that generates the optimal route.
 * - OptimalRouteInput - The input type for the generateOptimalRoute function.
 * - OptimalRouteOutput - The return type for the generateOptimalRoute function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const OptimalRouteInputSchema = z.object({
  startLocation: z
    .string()
    .describe('The starting location for the route.'),
  endLocation: z
    .string()
    .describe('The destination location for the route.'),
  trafficConditions: z
    .string()
    .describe('Real-time traffic conditions along the route.'),
  accidentHistory: z
    .string()
    .describe('Accident history data for the route.'),
  roadQuality: z
    .string()
    .describe('Road quality information for the route.'),
  pollutionLevels: z
    .string()
    .describe('Pollution levels along the route.'),
});
export type OptimalRouteInput = z.infer<typeof OptimalRouteInputSchema>;

const OptimalRouteOutputSchema = z.object({
  route: z.string().describe('The optimal route considering traffic, safety, and environmental factors.'),
  travelTime: z.string().describe('The estimated travel time for the route.'),
  distance: z.string().describe('The distance of the route.'),
  safetyScore: z.number().describe('A safety score for the route (0-100).'),
  environmentalImpact: z
    .string()
    .describe('The environmental impact of the route.'),
});
export type OptimalRouteOutput = z.infer<typeof OptimalRouteOutputSchema>;

export async function generateOptimalRoute(input: OptimalRouteInput): Promise<OptimalRouteOutput> {
  return optimalRouteFlow(input);
}

const prompt = ai.definePrompt({
  name: 'optimalRoutePrompt',
  input: {schema: OptimalRouteInputSchema},
  output: {schema: OptimalRouteOutputSchema},
  prompt: `You are an AI route optimizer that generates the best route based on real-time traffic, safety, and environmental factors.

  Starting Location: {{{startLocation}}}
  Destination Location: {{{endLocation}}}
  Traffic Conditions: {{{trafficConditions}}}
  Accident History: {{{accidentHistory}}}
  Road Quality: {{{roadQuality}}}
  Pollution Levels: {{{pollutionLevels}}}

  Based on these factors, generate the optimal route, estimate travel time and distance, provide a safety score, and assess the environmental impact.
  Return the route in a well structured format.
  `,
});

const optimalRouteFlow = ai.defineFlow(
  {
    name: 'optimalRouteFlow',
    inputSchema: OptimalRouteInputSchema,
    outputSchema: OptimalRouteOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
