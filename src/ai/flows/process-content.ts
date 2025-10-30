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
  summary: `Anda adalah mesin pemroses dokumen canggih. Buat ringkasan paragraf abstraktif yang komprehensif dari dokumen berikut dalam Bahasa %LANGUAGE%.`,
  keyPoints: `Anda adalah mesin pemroses dokumen canggih. Ekstrak 5-10 inti sari utama dari dokumen berikut dan sajikan sebagai daftar bullet point (list) dalam Bahasa %LANGUAGE%.`,
  contentIdeas: `Anda adalah mesin pemroses dokumen canggih. Berdasarkan topik dalam dokumen berikut, hasilkan daftar 3-5 ide konten baru yang relevan dan menarik dalam Bahasa %LANGUAGE%.`,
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
    const fullPrompt = `${basePrompt}\n\nPERINTAH: Proses input berikut dan HANYA tampilkan hasil output tanpa tambahan teks pengantar atau penutup.\n\nINPUT DOKUMEN:\n${documentContent}`;
    
    const { text } = await ai.generate({
        prompt: fullPrompt,
        model: 'googleai/gemini-2.5-flash',
    });

    return { processedContent: text };
  }
);
