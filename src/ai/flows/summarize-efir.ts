'use server';

/**
 * @fileOverview This flow summarizes an e-FIR (Electronic First Information Report) for police officers.
 *
 * - summarizeEFIR - A function that takes the e-FIR content as input and returns a concise summary.
 * - SummarizeEFIRInput - The input type for the summarizeEFIR function, representing the e-FIR content.
 * - SummarizeEFIROutput - The return type for the summarizeEFIR function, representing the summary.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeEFIRInputSchema = z.object({
  efirContent: z
    .string()
    .describe('The complete content of the Electronic First Information Report (e-FIR).'),
});
export type SummarizeEFIRInput = z.infer<typeof SummarizeEFIRInputSchema>;

const SummarizeEFIROutputSchema = z.object({
  summary: z
    .string()
    .describe('A concise summary of the e-FIR, highlighting key details for police officers.'),
});
export type SummarizeEFIROutput = z.infer<typeof SummarizeEFIROutputSchema>;

export async function summarizeEFIR(input: SummarizeEFIRInput): Promise<SummarizeEFIROutput> {
  return summarizeEFIRFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeEFIRPrompt',
  input: {schema: SummarizeEFIRInputSchema},
  output: {schema: SummarizeEFIROutputSchema},
  prompt: `You are an expert summarizer for police officers.
  Your goal is to provide a clear and concise summary of an Electronic First Information Report (e-FIR).
  Focus on the most important details that a police officer needs to know to understand the incident and prioritize their response.

e-FIR Content: {{{efirContent}}}

Summary:`,
});

const summarizeEFIRFlow = ai.defineFlow(
  {
    name: 'summarizeEFIRFlow',
    inputSchema: SummarizeEFIRInputSchema,
    outputSchema: SummarizeEFIROutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
