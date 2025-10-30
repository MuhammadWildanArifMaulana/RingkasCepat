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
  summary: `You are an expert summarizer. Create a concise and comprehensive summary of the following document in %LANGUAGE%. The summary should capture the main ideas, arguments, and conclusions.`,
  keyPoints: `You are an expert analyst. Extract the key points, findings, and hypotheses from the following document. Present them as a clear, easy-to-read bulleted list in %LANGUAGE%.`,
  qa: `You are an AI assistant that generates questions and answers. Based on the following document, create a list of numbered questions and their corresponding answers in %LANGUAGE%. This should help someone test their understanding of the material.`,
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
    const fullPrompt = `${basePrompt}\n\nDocument Content:\n${documentContent}`;
    
    // We will use a simpler generate call for more flexibility
    const { text } = await ai.generate({
        prompt: fullPrompt,
        model: 'googleai/gemini-2.5-flash',
    });

    return { processedContent: text };
  }
);
