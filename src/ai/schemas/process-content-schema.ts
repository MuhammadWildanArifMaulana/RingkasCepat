import {z} from 'genkit';

export const ProcessContentInputSchema = z.object({
  documentContent: z
    .string()
    .describe('The content of the document to process.'),
  outputType: z
    .enum(['summary', 'keyPoints', 'contentIdeas'])
    .describe('The desired output format.'),
  language: z
    .enum(['Indonesian', 'English', 'Arabic'])
    .describe('The desired output language.'),
});
export type ProcessContentInput = z.infer<typeof ProcessContentInputSchema>;

export const ProcessContentOutputSchema = z.object({
  processedContent: z.string().describe('The processed content in the desired format and language.'),
});
export type ProcessContentOutput = z.infer<
  typeof ProcessContentOutputSchema
>;
