'use server';
/**
 * @fileOverview Universal content processing flow.
 *
 * - processContent - A function that processes content based on user-selected output type and language.
 */

import {ai} from '@/ai/genkit';
import {
  ProcessContentInputSchema,
  ProcessContentOutputSchema,
  type ProcessContentInput,
  type ProcessContentOutput,
} from '@/ai/schemas/process-content-schema';

const promptTemplates = {
  summary: `You are an advanced document processing engine for RingkasCepat. Your task is to create a comprehensive, abstractive summary paragraph from the following document in %LANGUAGE%.`,
  keyPoints: `You are an advanced document processing engine for RingkasCepat. Your task is to extract the 5-10 main key points from the following document and present them as a bullet point list in %LANGUAGE%.`,
  contentIdeas: `You are an advanced document processing engine for RingkasCepat. Based on the topics in the following document, generate a list of 3-5 new, relevant, and engaging content ideas in %LANGUAGE%.`,
};

export async function processContent(
  input: ProcessContentInput
): Promise<ProcessContentOutput> {
  return processContentFlow(input);
}

const processContentFlow = ai.defineFlow(
  {
    name: 'processContentFlow',
    inputSchema: ProcessContentInputSchema,
    outputSchema: ProcessContentOutputSchema,
  },
  async ({ documentContent, outputType, language }) => {
    // Manually replace the language placeholder in the prompt template
    const basePrompt = promptTemplates[outputType].replace('%LANGUAGE%', language);

    // Construct the full prompt for the model
    const fullPrompt = `${basePrompt}

INSTRUCTION: Process the following input and ONLY display the output result without any additional introductory or concluding text.

DOCUMENT INPUT:
${documentContent}`;
    
    const { text } = await ai.generate({
        prompt: fullPrompt,
        model: 'googleai/gemini-2.5-flash',
    });

    return { processedContent: text };
  }
);
