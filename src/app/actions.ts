
'use server';

import { summarizeEFIR } from '@/ai/flows/summarize-efir';

export async function getEfirSummary(efirContent: string): Promise<string> {
  // Add a fallback for empty content to avoid unnecessary AI calls
  if (!efirContent?.trim()) {
    return "No details provided to generate a summary.";
  }

  try {
    const result = await summarizeEFIR({ efirContent });
    return result.summary;
  } catch (error) {
    console.error('Error in getEfirSummary:', error);
    // Provide a more user-friendly error message
    return 'An error occurred while generating the summary. Please try again later.';
  }
}
