import { config } from 'dotenv';
config();

import '@/ai/flows/extract-key-points.ts';
import '@/ai/flows/summarize-document.ts';
import '@/ai/flows/segmented-summary.ts';
import '@/ai/flows/process-content.ts';
