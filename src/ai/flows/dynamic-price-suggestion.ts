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