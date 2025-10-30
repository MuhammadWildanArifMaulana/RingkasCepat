'use server';

/**
 * @fileOverview This file defines a Genkit flow for summarizing documents.
 *
 * - summarizeDocument - A function that takes a document (PDF or DOCX) and returns a concise summary.
 * - SummarizeDocumentInput - The input type for the summarizeDocument function.
 * - SummarizeDocumentOutput - The return type for the summarizeDocument function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeDocumentInputSchema = z.object({
  documentDataUri: z
    .string()
    .describe(
      'The document to summarize, as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.' 
    ),
});
export type SummarizeDocumentInput = z.infer<typeof SummarizeDocumentInputSchema>;

const SummarizeDocumentOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the document.'),
});
export type SummarizeDocumentOutput = z.infer<typeof SummarizeDocumentOutputSchema>;

const sectionSchema = z.enum(['Abstract', 'Introduction', 'Methods', 'Results', 'Conclusion']);

const KeyPointExtractionToolSchema = z.object({
  section: sectionSchema.describe('The section of the document to extract key points from'),
});

const keyPointExtraction = ai.defineTool({
  name: 'keyPointExtraction',
  description: 'Extracts key points from a specific section of a document.',
  inputSchema: KeyPointExtractionToolSchema,
  outputSchema: z.string(),
}, async (input) => {
  // Placeholder implementation.  In a real application, this would use an LLM or other method to extract key points.
  return `Key points from the ${input.section} section.`;
});

export async function summarizeDocument(input: SummarizeDocumentInput): Promise<SummarizeDocumentOutput> {
  return summarizeDocumentFlow(input);
}

const summarizeDocumentPrompt = ai.definePrompt({
  name: 'summarizeDocumentPrompt',
  input: {schema: SummarizeDocumentInputSchema},
  output: {schema: SummarizeDocumentOutputSchema},
  tools: [keyPointExtraction],
  prompt: `You are an expert summarizer of academic and scientific documents.  You will provide a concise yet comprehensive summary of the provided document.

The document is provided as a data URI. Here it is: {{media url=documentDataUri}}

Your summary should include key points, hypotheses, and findings.  Use the keyPointExtraction tool to help you identify key information from each section (Abstract, Introduction, Methods, Results, Conclusion).
`,
});

const summarizeDocumentFlow = ai.defineFlow(
  {
    name: 'summarizeDocumentFlow',
    inputSchema: SummarizeDocumentInputSchema,
    outputSchema: SummarizeDocumentOutputSchema,
  },
  async input => {
    const {output} = await summarizeDocumentPrompt(input);
    return output!;
  }
);
