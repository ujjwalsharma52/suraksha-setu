'use server';

/**
 * @fileOverview AI-powered anomaly detection to identify unusual tourist behavior.
 *
 * - anomalyDetectionAlert - Detects anomalies in tourist behavior and triggers alerts.
 * - AnomalyDetectionInput - The input type for the anomalyDetectionAlert function.
 * - AnomalyDetectionOutput - The return type for the anomalyDetectionAlert function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnomalyDetectionInputSchema = z.object({
  currentLocation: z
    .string()
    .describe('The current GPS coordinates of the tourist.'),
  expectedRoute: z
    .string()
    .describe('The planned route or itinerary of the tourist.'),
  activityStatus: z
    .string()
    .describe(
      'The current activity status of the tourist (e.g., walking, stationary).' ||
        'inactive'
    ),
  timeInactive: z
    .number()
    .describe('The duration (in minutes) that the tourist has been inactive.'),
  historicalRoutes: z
    .string()
    .describe('The historical routes taken by the tourist.'),
});
export type AnomalyDetectionInput = z.infer<typeof AnomalyDetectionInputSchema>;

const AnomalyDetectionOutputSchema = z.object({
  isAnomaly: z
    .boolean()
    .describe('Whether the current situation is considered anomalous.'),
  alertMessage: z
    .string()
    .describe('A message describing the anomaly, if any.'),
});
export type AnomalyDetectionOutput = z.infer<typeof AnomalyDetectionOutputSchema>;

export async function anomalyDetectionAlert(
  input: AnomalyDetectionInput
): Promise<AnomalyDetectionOutput> {
  return anomalyDetectionFlow(input);
}

const anomalyDetectionPrompt = ai.definePrompt({
  name: 'anomalyDetectionPrompt',
  input: {schema: AnomalyDetectionInputSchema},
  output: {schema: AnomalyDetectionOutputSchema},
  prompt: `You are an AI assistant specializing in tourist safety. Your role is to analyze a tourist's current situation and determine if it constitutes an anomaly that could indicate a safety risk.

  Consider the following information about the tourist:
  - Current Location: {{{currentLocation}}}
  - Expected Route: {{{expectedRoute}}}
  - Activity Status: {{{activityStatus}}}
  - Time Inactive: {{{timeInactive}}} minutes
  - Historical Routes: {{{historicalRoutes}}}

  Analyze this information to determine if the tourist's current situation is anomalous. An anomaly could be:
  - Significant deviation from the expected route.
  - Prolonged inactivity in an unusual location.
  - Any other situation that suggests the tourist may be in distress or at risk.

  Based on your analysis, determine whether the isAnomaly boolean should be true or false.

  If isAnomaly is true, generate an alertMessage that clearly describes the anomaly and potential risk. If isAnomaly is false, the alertMessage should state that no anomaly was detected.
  `,
});

const anomalyDetectionFlow = ai.defineFlow(
  {
    name: 'anomalyDetectionFlow',
    inputSchema: AnomalyDetectionInputSchema,
    outputSchema: AnomalyDetectionOutputSchema,
  },
  async input => {
    const {output} = await anomalyDetectionPrompt(input);
    return output!;
  }
);
