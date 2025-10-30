'use server';
/**
 * @fileOverview Generates a segmented summary of a document.
 *
 * - segmentedSummary - A function that generates a segmented summary of a document.
 * - SegmentedSummaryInput - The input type for the segmentedSummary function.
 * - SegmentedSummaryOutput - The return type for the segmentedSummary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SegmentedSummaryInputSchema = z.object({
  documentText: z.string().describe('The text content of the document to summarize.'),
});
export type SegmentedSummaryInput = z.infer<typeof SegmentedSummaryInputSchema>;

const SegmentedSummaryOutputSchema = z.object({
  abstractSummary: z.string().describe('A summary of the abstract section.'),
  introductionSummary: z.string().describe('A summary of the introduction section.'),
  methodsSummary: z.string().describe('A summary of the methods section.'),
  resultsSummary: z.string().describe('A summary of the results section.'),
  conclusionSummary: z.string().describe('A summary of the conclusion section.'),
});
export type SegmentedSummaryOutput = z.infer<typeof SegmentedSummaryOutputSchema>;

export async function segmentedSummary(input: SegmentedSummaryInput): Promise<SegmentedSummaryOutput> {
  return segmentedSummaryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'segmentedSummaryPrompt',
  input: {schema: SegmentedSummaryInputSchema},
  output: {schema: SegmentedSummaryOutputSchema},
  prompt: `You are an expert summarizer of academic and scientific documents.

  Given the following document text, generate a summary for each of the following sections:

  - Abstract
  - Introduction
  - Methods
  - Results
  - Conclusion

  Return the summaries in a JSON object with the following keys:

  - abstractSummary
  - introductionSummary
  - methodsSummary
  - resultsSummary
  - conclusionSummary

  Document Text: {{{documentText}}}`,
});

const segmentedSummaryFlow = ai.defineFlow(
  {
    name: 'segmentedSummaryFlow',
    inputSchema: SegmentedSummaryInputSchema,
    outputSchema: SegmentedSummaryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
