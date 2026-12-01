import 'server-only';

import { genkit } from 'genkit';
import { vertexAI } from '@genkit-ai/google-genai';
import { openAICompatible } from '@genkit-ai/compat-oai';
import fs from 'fs';
import path from 'path';

// Gracefully handle raw JSON in GOOGLE_APPLICATION_CREDENTIALS
const creds = process.env.GOOGLE_APPLICATION_CREDENTIALS;
if (creds && creds.trim().startsWith('{')) {
  try {
    const tempPath = path.resolve('.temp-service-account.json');
    fs.writeFileSync(tempPath, creds.trim(), 'utf8');
    process.env.GOOGLE_APPLICATION_CREDENTIALS = tempPath;
  } catch (err) {
    console.error('[AI] Failed to write GOOGLE_APPLICATION_CREDENTIALS JSON to temp file:', err);
  }
}

const openrouterApiKey = process.env.OPENROUTER_API_KEY;
const isOpenRouterActive = !!openrouterApiKey;

export const ai = genkit({
  plugins: isOpenRouterActive
    ? [
        openAICompatible({
          name: 'openrouter',
          apiKey: openrouterApiKey,
          baseURL: 'https://openrouter.ai/api/v1',
        })
      ]
    : [
        vertexAI({
          location: 'us-central1'
        })
      ],
});

// Configure models based on which provider is active
export const GEMINI_FLASH_MODEL = isOpenRouterActive
  ? 'openrouter/google/gemini-2.5-flash'
  : vertexAI.model(process.env.GEMINI_MODEL?.trim() || 'gemini-2.5-flash');

export const GEMINI_2_FLASH_MODEL = isOpenRouterActive
  ? 'openrouter/google/gemini-2.5-flash'
  : vertexAI.model('gemini-2.5-flash');

// Custom Embedder wrapper that automatically truncates to 768 dimensions
export const EMBEDDER = ai.defineEmbedder(
  {
    name: 'custom-embedder',
  },
  async (input) => {
    if (isOpenRouterActive) {
      const embeddings = await Promise.all(
        input.map(async (doc) => {
          const text = typeof doc === 'string' ? doc : doc.text;
          const response = await fetch("https://openrouter.ai/api/v1/embeddings", {
            method: "POST",
            headers: {
              "Authorization": `Bearer ${openrouterApiKey}`,
              "Content-Type": "application/json",
              "HTTP-Referer": "https://github.com/google-gemini/antigravity",
            },
            body: JSON.stringify({
              model: "google/gemini-embedding-2",
              input: text,
            }),
          });

          if (!response.ok) {
            const errorText = await response.text();
            throw new Error(`OpenRouter Embeddings Error: ${response.statusText} - ${errorText}`);
          }

          const resData = await response.json();
          if (resData?.data?.[0]?.embedding) {
            let embedding = resData.data[0].embedding;
            if (embedding.length > 768) {
              embedding = embedding.slice(0, 768);
            }
            return { embedding };
          }
          throw new Error(`Unexpected OpenRouter Embeddings response: ${JSON.stringify(resData)}`);
        })
      );
      return { embeddings };
    } else {
      const vertexEmbedder = vertexAI.embedder('text-embedding-005');
      const embeddings = await Promise.all(
        input.map(async (doc) => {
          const embedResult = await ai.embed({
            embedder: vertexEmbedder,
            content: doc,
          });
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          const embedding = Array.isArray(embedResult) ? (embedResult as any)[0]?.embedding : (embedResult as any).embedding;
          return { embedding };
        })
      );
      return { embeddings };
    }
  }
);

