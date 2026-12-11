import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProd = process.env.NODE_ENV === 'production';

// Dedicated v1beta client required for Gemini 3.8 TTS speechConfig & speechMetadata
const apiKey = process.env.GEMINI_API_KEY;
const ttsAi =
  apiKey && apiKey !== 'MY_GEMINI_API_KEY'
    ? new GoogleGenAI({
        apiKey,
        apiVersion: 'v1beta',
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      })
    : null;

const ttsCache = new Map<string, Buffer>();
const inFlightTts = new Map<string, Promise<Buffer>>();

async function generateWordAudio(word: string): Promise<Buffer> {
  const cached = ttsCache.get(word);
  if (cached) return cached;

  const existingPromise = inFlightTts.get(word);
  if (existingPromise) return existingPromise;

  if (!ttsAi) {
    throw new Error('GEMINI_API_KEY is not configured');
  }

  const isSingleLetter = word.length === 1;

  const promise = (async () => {
    const response = await ttsAi.models.generateContent({
      model: 'gemini-3.8-flash-lite-tts',
      contents: [
        {
          role: 'user',
          parts: [
            {
              text: isSingleLetter ? word.toUpperCase() : `${word}.`,
              speechMetadata: {
                style: isSingleLetter
                  ? 'Warm, gentle, cheerful elementary teacher clearly pronouncing the name of this single alphabet letter to a young child (for example, saying ay for A)'
                  : 'Warm, gentle, cheerful elementary teacher speaking a single word clearly and naturally to a young child',
              },
            },
          ],
        },
      ],
      config: {
        responseModalities: ['AUDIO'],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: 'Kore' },
          },
        },
      },
    });

    const base64Audio =
      response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;

    if (!base64Audio) {
      throw new Error('No audio returned from TTS model');
    }

    const wavBuffer = Buffer.from(base64Audio, 'base64');
    ttsCache.set(word, wavBuffer);
    return wavBuffer;
  })();

  inFlightTts.set(word, promise);
  try {
    return await promise;
  } finally {
    inFlightTts.delete(word);
  }
}

async function startServer() {
  const app = express();

  app.get('/api/tts', async (req, res) => {
    const rawWord = typeof req.query.word === 'string' ? req.query.word.trim() : '';
    const word = rawWord.toLowerCase();

    if (!/^[a-z]{1,20}$/.test(word)) {
      res.status(400).json({ error: 'Invalid word parameter' });
      return;
    }

    if (!ttsAi) {
      res.status(503).json({ error: 'TTS service not configured' });
      return;
    }

    try {
      const wavBuffer = await generateWordAudio(word);
      res.setHeader('Content-Type', 'audio/wav');
      res.setHeader('Cache-Control', 'public, max-age=86400');
      res.send(wavBuffer);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'TTS generation failed';
      console.error('TTS error:', message);
      res.status(500).json({ error: message });
    }
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('/{*splat}', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`WordMeadow server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
