import { config } from 'dotenv';
config();

import '@/ai/flows/optimal-route-generation.ts';
import '@/ai/flows/dynamic-price-suggestion.ts';
import '@/ai/flows/high-demand-zone-prediction.ts';
import '@/ai/flows/driver-rider-matchmaking.ts';
import '@/ai/flows/ride-safety-monitoring.ts';
