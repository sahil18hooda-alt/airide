// src/ai/flows/driver-rider-matchmaking.ts
'use server';

/**
 * @fileOverview Matches riders with compatible drivers based on preferences.
 *
 * - matchRiderWithDriver - A function that matches a rider with a suitable driver.
 * - MatchRiderWithDriverInput - The input type for the matchRiderWithDriver function.
 * - MatchRiderWithDriverOutput - The return type for the matchRiderWithDriver function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MatchRiderWithDriverInputSchema = z.object({
  riderPreferences: z.object({
    languagePreference: z.string().describe('The rider\u0027s preferred language for communication.'),
    genderPreference: z.enum(['male', 'female', 'any']).describe('The rider\u0027s gender preference for the driver.'),
    minimumSafetyRating: z.number().min(1).max(5).describe('The minimum safety rating the rider requires for the driver.'),
  }).describe('The rider\u0027s preferences for the driver.'),
  availableDrivers: z.array(
    z.object({
      driverId: z.string().describe('The unique identifier of the driver.'),
      languageSpoken: z.string().describe('The language spoken by the driver.'),
      gender: z.enum(['male', 'female']).describe('The gender of the driver.'),
      safetyRating: z.number().min(1).max(5).describe('The safety rating of the driver.'),
      estimatedArrivalTime: z.number().describe('The estimated time of arrival of the driver in minutes'),
    })
  ).describe('A list of available drivers and their details.'),
});
export type MatchRiderWithDriverInput = z.infer<typeof MatchRiderWithDriverInputSchema>;

const MatchRiderWithDriverOutputSchema = z.object({
  driverId: z.string().describe('The unique identifier of the matched driver, or null if no suitable driver is found.'),
  reason: z.string().describe('The reason for selecting the driver, or why no driver could be matched.')
}).nullable();
export type MatchRiderWithDriverOutput = z.infer<typeof MatchRiderWithDriverOutputSchema>;

export async function matchRiderWithDriver(input: MatchRiderWithDriverInput): Promise<MatchRiderWithDriverOutput> {
  return matchRiderWithDriverFlow(input);
}

const prompt = ai.definePrompt({
  name: 'matchRiderWithDriverPrompt',
  input: {schema: MatchRiderWithDriverInputSchema},
  output: {schema: MatchRiderWithDriverOutputSchema},
  prompt: `Given a rider's preferences and a list of available drivers, determine the best driver to match the rider with.

Rider Preferences:
Language Preference: {{{riderPreferences.languagePreference}}}
Gender Preference: {{{riderPreferences.genderPreference}}}
Minimum Safety Rating: {{{riderPreferences.minimumSafetyRating}}}

Available Drivers:
{{#each availableDrivers}}
Driver ID: {{{driverId}}}, Language: {{{languageSpoken}}}, Gender: {{{gender}}}, Safety Rating: {{{safetyRating}}}, ETA: {{{estimatedArrivalTime}}} minutes
{{/each}}

Consider the rider's preferences and the driver's attributes to find the best match. If no driver meets the rider's minimum requirements, return null.
Explain the reason for the driver selection in the reason field.

Output the driverId of the best match, or null if no suitable driver is found.
`,
});

const matchRiderWithDriverFlow = ai.defineFlow(
  {
    name: 'matchRiderWithDriverFlow',
    inputSchema: MatchRiderWithDriverInputSchema,
    outputSchema: MatchRiderWithDriverOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
