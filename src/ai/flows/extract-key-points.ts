'use server';

/**
 * @fileOverview Extracts key points, hypotheses, and findings from a document.
 *
 * - extractKeyPoints - A function that handles the extraction process.
 * - ExtractKeyPointsInput - The input type for the extractKeyPoints function.
 * - ExtractKeyPointsOutput - The return type for the extractKeyPoints function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExtractKeyPointsInputSchema = z.object({
  documentContent: z
    .string()
    .describe('The content of the document to extract key points from.'),
});
export type ExtractKeyPointsInput = z.infer<typeof ExtractKeyPointsInputSchema>;

const ExtractKeyPointsOutputSchema = z.object({
  keyPoints: z
    .array(z.string())
    .describe('The key points, hypotheses, and findings extracted from the document.'),
});
export type ExtractKeyPointsOutput = z.infer<typeof ExtractKeyPointsOutputSchema>;

export async function extractKeyPoints(input: ExtractKeyPointsInput): Promise<ExtractKeyPointsOutput> {
  return extractKeyPointsFlow(input);
}

const extractKeyPointsPrompt = ai.definePrompt({
  name: 'extractKeyPointsPrompt',
  input: {schema: ExtractKeyPointsInputSchema},
  output: {schema: ExtractKeyPointsOutputSchema},
  prompt: `You are an expert researcher tasked with extracting the key points, hypotheses, and findings from a document.

  Please provide the key points, hypotheses, and findings in bullet points.

  Document Content: {{{documentContent}}}`,
});

const extractKeyPointsFlow = ai.defineFlow(
  {
    name: 'extractKeyPointsFlow',
    inputSchema: ExtractKeyPointsInputSchema,
    outputSchema: ExtractKeyPointsOutputSchema,
  },
  async input => {
    const {output} = await extractKeyPointsPrompt(input);
    return output!;
  }
);
