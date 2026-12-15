import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const ALLOWED_VOICES = new Set(['Kore', 'Puck', 'Charon', 'Fenrir', 'Zephyr']);

function getApiKey(): string | undefined {
  return process.env.GEMINI_API_KEY;
}

let sharedAi: GoogleGenAI | null = null;
let sharedTtsAi: GoogleGenAI | null = null;

function getAiClient(): GoogleGenAI {
  const apiKey = getApiKey();
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not configured on the server.');
  }
  if (!sharedAi) {
    sharedAi = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return sharedAi;
}

function getTtsClient(): GoogleGenAI {
  const apiKey = getApiKey();
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not configured on the server.');
  }
  if (!sharedTtsAi) {
    sharedTtsAi = new GoogleGenAI({
      apiKey,
      apiVersion: 'v1beta',
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return sharedTtsAi;
}

function extractErrorDetails(err: unknown): { status: number; message: string } {
  const raw = err instanceof Error ? err.message : String(err);
  if (raw.includes('GEMINI_API_KEY is not configured')) {
    return {
      status: 500,
      message: 'API key is not configured in Settings > Secrets.',
    };
  }
  if (raw.includes('PERMISSION_DENIED') || raw.includes('API_KEY_INVALID') || raw.includes('403')) {
    return {
      status: 403,
      message: 'Gemini API key is invalid or lacks permission. Please verify your key in Settings > Secrets.',
    };
  }
  if (raw.includes('RESOURCE_EXHAUSTED') || raw.includes('429')) {
    return {
      status: 429,
      message: 'Rate limit or quota reached. Please wait a moment and try again.',
    };
  }
  return {
    status: 500,
    message: raw || 'An unexpected server error occurred.',
  };
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '15mb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true, hasApiKey: Boolean(getApiKey()) });
  });

  app.post('/api/tts', async (req: Request, res: Response) => {
    try {
      const { text, language, voiceName, tone } = req.body as {
        text?: string;
        language?: 'am' | 'en' | 'auto';
        voiceName?: string;
        tone?: 'calm' | 'clear' | 'warm' | 'news';
      };

      const rawText = typeof text === 'string' ? text.trim() : '';
      const cleanText = rawText.replace(/\u1361/g, ' ').replace(/\s+/g, ' ');
      if (!cleanText) {
        res.status(400).json({ error: 'Text is required for speech generation.' });
        return;
      }
      if (cleanText.length > 4000) {
        res.status(400).json({ error: 'Text chunk exceeds 4000 characters. Split into smaller paragraphs.' });
        return;
      }

      const selectedVoice = voiceName && ALLOWED_VOICES.has(voiceName) ? voiceName : 'Kore';
      const ethiopicCount = (cleanText.match(/[\u1200-\u137F]/g) || []).length;
      const latinCount = (cleanText.match(/[A-Za-z]/g) || []).length;
      const autoDetected = ethiopicCount > 0 && ethiopicCount >= latinCount * 0.35 ? 'am' : 'en';
      const effectiveLang =
        language === 'am' ? 'am' : language === 'en' ? 'en' : autoDetected;

      const toneStyleMap: Record<string, string> = {
        calm: 'Calm, patient, soothing accessibility narrator',
        clear: 'Clear, crisp, steady screen-reader articulation',
        warm: 'Warm, friendly, expressive conversational reader',
        news: 'Professional, well-paced broadcast announcer',
      };
      const baseStyle = tone && toneStyleMap[tone] ? toneStyleMap[tone] : toneStyleMap.clear;

      const styleInstruction =
        effectiveLang === 'am'
          ? `${baseStyle}. Pronounce every Amharic Ge'ez syllable accurately with natural Ethiopian Amharic (አማርኛ) phonetics, gentle pauses at Amharic punctuation (። ፣ ፤), and clear articulation for blind listeners.`
          : `${baseStyle}. Pronounce English cleanly with crisp diction and natural pauses for screen-reader listeners.`;

      const ttsAi = getTtsClient();
      const response = await ttsAi.models.generateContent({
        model: 'gemini-3.8-flash-lite-tts',
        contents: [
          {
            role: 'user',
            parts: [
              {
                text: cleanText,
                speechMetadata: {
                  style: styleInstruction,
                },
              },
            ],
          },
        ],
        config: {
          responseModalities: ['AUDIO'],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: {
                voiceName: selectedVoice,
              },
            },
          },
        },
      });

      const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
      if (!base64Audio) {
        res.status(502).json({ error: 'No audio data returned from speech model.' });
        return;
      }

      res.json({
        audioBase64: base64Audio,
        mimeType: 'audio/wav',
        detectedLanguage: effectiveLang,
        voiceName: selectedVoice,
      });
    } catch (err) {
      const details = extractErrorDetails(err);
      res.status(details.status).json({ error: details.message });
    }
  });

  app.post('/api/assist', async (req: Request, res: Response) => {
    try {
      const { text, action, targetLanguage } = req.body as {
        text?: string;
        action?: 'translate' | 'summarize' | 'clean';
        targetLanguage?: 'am' | 'en';
      };

      const cleanText = typeof text === 'string' ? text.trim() : '';
      if (!cleanText) {
        res.status(400).json({ error: 'Please provide text first.' });
        return;
      }

      const ai = getAiClient();
      let prompt = '';
      if (action === 'translate') {
        const langLabel = targetLanguage === 'am' ? 'natural, clear Amharic (using Ge\'ez / Ethiopic script)' : 'natural, clear English';
        prompt = `Translate the following text into ${langLabel}. Preserve paragraph breaks and meaning accurately so it reads smoothly when spoken aloud by a text-to-speech screen reader. Output only the translated text with no extra commentary.\n\nText:\n${cleanText}`;
      } else if (action === 'summarize') {
        const langLabel = targetLanguage === 'am' ? 'Amharic (Ge\'ez script)' : 'English';
        prompt = `Summarize the key points of the following text in ${langLabel} using clear, short sentences formatted for comfortable audio listening (no markdown symbols like asterisks or hash signs). Output only the summary.\n\nText:\n${cleanText}`;
      } else {
        prompt = `Clean and format the following text so a blind listener hears smooth, natural speech. Remove broken line wraps, stray symbols, URLs clutter, or repeated punctuation while keeping the exact language (Amharic and/or English) and full meaning. Output only the cleaned text.\n\nText:\n${cleanText}`;
      }

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: prompt,
        config: {
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        },
      });

      const resultText = response.text?.trim() ?? '';
      if (!resultText) {
        res.status(502).json({ error: 'Empty response received from text assistant.' });
        return;
      }

      res.json({ resultText });
    } catch (err) {
      const details = extractErrorDetails(err);
      res.status(details.status).json({ error: details.message });
    }
  });

  app.post('/api/ocr', async (req: Request, res: Response) => {
    try {
      const { imageBase64, mimeType, outputLanguage } = req.body as {
        imageBase64?: string;
        mimeType?: string;
        outputLanguage?: 'am' | 'en' | 'original';
      };

      if (!imageBase64 || !mimeType) {
        res.status(400).json({ error: 'Image data and mime type are required.' });
        return;
      }

      const allowedMimes = ['image/png', 'image/jpeg', 'image/webp', 'image/gif'];
      if (!allowedMimes.includes(mimeType)) {
        res.status(400).json({ error: 'Unsupported image format. Please upload PNG, JPEG, or WebP.' });
        return;
      }

      const ai = getAiClient();
      const langInstruction =
        outputLanguage === 'am'
          ? 'Extract all visible text faithfully (preserving Amharic Ge\'ez script and English), and also provide a brief audio-friendly description in Amharic of what the image shows.'
          : outputLanguage === 'en'
          ? 'Extract all visible text faithfully, translate non-English text into English if needed, and include a concise accessible image description in English for a blind listener.'
          : 'Extract all visible text faithfully in its original language (Amharic Ge\'ez script and/or English), followed by a brief accessible visual description of the scene or document layout for a blind listener. Avoid markdown asterisks or decorative symbols.';

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: {
          parts: [
            {
              inlineData: {
                mimeType,
                data: imageBase64,
              },
            },
            {
              text: `${langInstruction}\n\nFormat clearly in plain readable paragraphs suitable for Text-to-Speech reading.`,
            },
          ],
        },
        config: {
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        },
      });

      const extractedText = response.text?.trim() ?? '';
      if (!extractedText) {
        res.status(502).json({ error: 'Could not extract text or description from this image.' });
        return;
      }

      res.json({ extractedText });
    } catch (err) {
      const details = extractErrorDetails(err);
      res.status(details.status).json({ error: details.message });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('/{*splat}', (_req: Request, res: Response) => {
      const indexPath = path.join(distDir, 'index.html');
      if (fs.existsSync(indexPath)) {
        res.sendFile(indexPath);
      } else {
        res.status(404).send('Build output not found. Run npm run build first.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Zema Reader server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
