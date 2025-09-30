// src/ai/flows/ride-safety-monitoring.ts
'use server';

/**
 * @fileOverview Monitors a ride for safety anomalies.
 *
 * - monitorRideSafety - A function that checks the safety status of a ride.
 * - MonitorRideSafetyInput - The input type for the monitorRideSafety function.
 * - MonitorRideSafetyOutput - The return type for the monitorRideSafety function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MonitorRideSafetyInputSchema = z.object({
  rideId: z.string().describe('The unique identifier of the ride.'),
  currentLocation: z.string().describe('The current location of the ride.'),
  expectedRoute: z.string().describe('The expected route for the ride.'),
  timestamp: z.string().describe('The current timestamp.'),
});
export type MonitorRideSafetyInput = z.infer<typeof MonitorRideSafetyInputSchema>;

const MonitorRideSafetyOutputSchema = z.object({
  isSafe: z.boolean().describe('Whether the ride is currently considered safe.'),
  reason: z.string().describe('The reasoning for the safety assessment. Explain what was checked.'),
});
export type MonitorRideSafetyOutput = z.infer<typeof MonitorRideSafetyOutputSchema>;

export async function monitorRideSafety(input: MonitorRideSafetyInput): Promise<MonitorRideSafetyOutput> {
  return monitorRideSafetyFlow(input);
}

const prompt = ai.definePrompt({
  name: 'monitorRideSafetyPrompt',
  input: {schema: MonitorRideSafetyInputSchema},
  output: {schema: MonitorRideSafetyOutputSchema},
  prompt: `You are an AI Ride Safety Guardian. Your task is to analyze the provided ride data to determine if there are any safety concerns.

Ride Data:
- Ride ID: {{{rideId}}}
- Current Location: {{{currentLocation}}}
- Expected Route: {{{expectedRoute}}}
- Timestamp: {{{timestamp}}}

Analyze the data for anomalies such as:
- Significant deviation from the expected route.
- Unusually long and unscheduled stops.
- Sudden, erratic movements (simulated for this check).

Based on your analysis, determine if the ride is safe. Provide a clear reason for your assessment. If the ride is safe, confirm that you have checked the parameters. If it's not safe, explain what the anomaly is.
`,
});

const monitorRideSafetyFlow = ai.defineFlow(
  {
    name: 'monitorRideSafetyFlow',
    inputSchema: MonitorRideSafetyInputSchema,
    outputSchema: MonitorRideSafetyOutputSchema,
  },
  async input => {
    // In a real application, this could involve more complex logic,
    // like comparing to a live map, checking speed, etc.
    // For this simulation, we will have the AI generate a plausible scenario.
    const {output} = await prompt(input);
    return output!;
  }
);
