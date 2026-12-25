import 'dotenv/config';
import { GoogleGenAI } from '@google/genai';
import express, { type Request, type Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const app = express();
app.use(express.json({ limit: '64kb' }));

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not configured in environment secrets.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

type RarityKey =
  | 'MISS'
  | 'VERY_COMMON'
  | 'SLIGHTLY_COMMON'
  | 'RARE'
  | 'EPIC'
  | 'ONE_IN_A_TRILLION';

const RARITY_POINTS: Record<RarityKey, number> = {
  MISS: 0,
  VERY_COMMON: 10,
  SLIGHTLY_COMMON: 30,
  RARE: 60,
  EPIC: 85,
  ONE_IN_A_TRILLION: 100,
};

const RARITY_LABELS: Record<RarityKey, string> = {
  MISS: 'Miss',
  VERY_COMMON: 'Very Common',
  SLIGHTLY_COMMON: 'Slightly Common',
  RARE: 'Rare',
  EPIC: 'Epic',
  ONE_IN_A_TRILLION: 'One in a Trillion',
};

function normalizeRarity(value: unknown, valid: boolean): RarityKey {
  if (!valid) return 'MISS';
  const raw = String(value ?? '')
    .toUpperCase()
    .replace(/[\s-]+/g, '_');
  if (raw === 'ONE_IN_A_TRILLION' || raw === 'TRILLION' || raw === '100') return 'ONE_IN_A_TRILLION';
  if (raw === 'EPIC' || raw === 'DEEP_CUT' || raw === '85') return 'EPIC';
  if (raw === 'RARE' || raw === '60') return 'RARE';
  if (raw === 'SLIGHTLY_COMMON' || raw === 'UNCOMMON' || raw === '30') return 'SLIGHTLY_COMMON';
  if (raw === 'VERY_COMMON' || raw === 'COMMON' || raw === '10') return 'VERY_COMMON';
  return 'SLIGHTLY_COMMON';
}

function extractJsonObject(raw: string): Record<string, unknown> | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;

  try {
    const parsed = JSON.parse(trimmed);
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      return parsed as Record<string, unknown>;
    }
  } catch {
    // Fall through to fenced/substring extraction
  }

  const fenceMatch = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i);
  if (fenceMatch?.[1]) {
    try {
      const parsed = JSON.parse(fenceMatch[1].trim());
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        return parsed as Record<string, unknown>;
      }
    } catch {
      // Fall through
    }
  }

  const start = trimmed.indexOf('{');
  const end = trimmed.lastIndexOf('}');
  if (start !== -1 && end > start) {
    try {
      const parsed = JSON.parse(trimmed.slice(start, end + 1));
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        return parsed as Record<string, unknown>;
      }
    } catch {
      return null;
    }
  }
  return null;
}

async function withRetry<T>(fn: () => Promise<T>, maxRetries = 2): Promise<T> {
  let lastError: unknown;
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      return await fn();
    } catch (error: unknown) {
      lastError = error;
      const errObj = error as { status?: number; message?: string };
      const isTransient =
        errObj?.status === 429 ||
        errObj?.status === 500 ||
        errObj?.status === 503 ||
        /temporar|timeout|overloaded|503|429/i.test(String(errObj?.message ?? ''));
      if (!isTransient || attempt === maxRetries) {
        throw error;
      }
      await new Promise((resolve) => setTimeout(resolve, 450 * Math.pow(2, attempt)));
    }
  }
  throw lastError;
}

function getFriendlyGeminiError(error: unknown): { status: number; message: string } {
  const errObj = error as { status?: number; message?: string };
  const msg = String(errObj?.message ?? 'Failed to reach verification service.');
  if (msg.includes('GEMINI_API_KEY')) {
    return {
      status: 500,
      message: 'API key is not configured. Please check Settings > Secrets.',
    };
  }
  if (errObj?.status === 403 || /PERMISSION_DENIED|API_KEY_INVALID/i.test(msg)) {
    return {
      status: 403,
      message: 'Please check your API key in Settings > Secrets.',
    };
  }
  if (errObj?.status === 429 || /RESOURCE_EXHAUSTED/i.test(msg)) {
    return {
      status: 429,
      message: 'Rate limit reached. Please wait a moment and try again.',
    };
  }
  return {
    status: 502,
    message: 'Could not score your answer right now. Please try again.',
  };
}

app.post('/api/score-answer', async (req: Request, res: Response) => {
  try {
    const question = typeof req.body?.question === 'string' ? req.body.question.trim() : '';
    const answer = typeof req.body?.answer === 'string' ? req.body.answer.trim() : '';
    const category = typeof req.body?.category === 'string' ? req.body.category.trim() : 'Christmas';
    const hint = typeof req.body?.hint === 'string' ? req.body.hint.trim() : '';
    const timedOut = Boolean(req.body?.timedOut);

    if (!question) {
      res.status(400).json({ error: 'Question is required.' });
      return;
    }

    if (timedOut || !answer) {
      res.json({
        valid: false,
        rarity: 'MISS',
        rarityLabel: RARITY_LABELS.MISS,
        points: 0,
        altitudeGain: 0,
        popularityNote: timedOut ? 'Timer expired before takeoff.' : 'No answer entered.',
        reason: timedOut
          ? 'The 20-second sleigh bell rang before you locked in an answer.'
          : 'You have to give an answer to get Santa off the ground.',
        commonExample: '',
        trillionExample: '',
        sources: [],
        timedOut,
      });
      return;
    }

    if (answer.length > 80) {
      res.status(400).json({ error: 'Keep your answer under 80 characters.' });
      return;
    }

    const ai = getGeminiClient();

    const prompt = `You are the official judge for "Krillion: Christmas Edition", an inverted trivia game where players want the RAREST valid answer possible.

Prompt: "${question}"
Category: ${category}
${hint ? `Context note: ${hint}` : ''}
Player's answer: "${answer}"

Judge two things quickly and accurately:
1. Is the player's answer genuinely real, accurate, and clearly valid for this Christmas prompt? Be fair about minor spelling mistakes, capitalization, or singular/plural. Reject nonsense, overly vague words ("stuff", "thing"), or things that don't actually fit the prompt.
2. How niche/rare is this answer as a human trivia pick compared to what most people would guess?

Assign EXACTLY one rarity tier:
- "MISS" (0 pts): Incorrect, invalid, off-topic, made up, or doesn't clearly satisfy the prompt.
- "VERY_COMMON" (10 pts): Top-of-mind obvious answer almost everyone picks first (e.g. "Santa", "Reindeer", "Snowflake", "Tree" on a jumper prompt).
- "SLIGHTLY_COMMON" (30 pts): Well-known answer that many people think of as their second or third idea (e.g. "Robin", "Elf", "Penguin", "Candy Cane").
- "RARE" (60 pts): Clever, genuinely uncommon answer that shows real thought or niche holiday knowledge (not in the top 5 most generic answers).
- "EPIC" (85 pts): Deep-cut Christmas answer that is clearly valid and real, yet very few casual players would recall under a 20-second clock.
- "ONE_IN_A_TRILLION" (100 pts): Extraordinary, ultra-niche, unmistakably valid gem that practically nobody else would guess.

Be fair about rewarding clever niche picks with "RARE" or "EPIC" and reserve "ONE_IN_A_TRILLION" for truly obscure valid gems.`;

    const interaction = await withRetry(() =>
      ai.interactions.create({
        model: 'gemini-3.5-flash-lite',
        input: prompt,
        system_instruction:
          'You are a fast, sharp, playful Christmas trivia judge. Return strictly valid JSON matching the requested schema.',
        generation_config: { thinking_level: 'minimal' },
        store: false,
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: {
            type: 'object',
            properties: {
              valid: {
                type: 'boolean',
                description: 'Whether the player answer is real and valid for the prompt.',
              },
              rarity: {
                type: 'string',
                enum: [
                  'MISS',
                  'VERY_COMMON',
                  'SLIGHTLY_COMMON',
                  'RARE',
                  'EPIC',
                  'ONE_IN_A_TRILLION',
                ],
              },
              popularityNote: {
                type: 'string',
                description: 'Short 5-8 word popularity gauge.',
              },
              reason: {
                type: 'string',
                description: '1-2 playful sentences explaining validity and rarity.',
              },
              commonExample: {
                type: 'string',
                description: 'One obvious VERY_COMMON answer to this prompt.',
              },
              trillionExample: {
                type: 'string',
                description:
                  'One genuinely obscure, real ONE_IN_A_TRILLION answer different from the player answer.',
              },
            },
            required: [
              'valid',
              'rarity',
              'popularityNote',
              'reason',
              'commonExample',
              'trillionExample',
            ],
          },
        },
      })
    );

    const rawText = interaction.output_text ?? '';
    const parsed = extractJsonObject(rawText);

    if (!parsed) {
      res.status(502).json({
        error: 'The judge returned an unreadable scorecard. Please submit again.',
      });
      return;
    }

    const valid = Boolean(parsed.valid);
    const rarity = normalizeRarity(parsed.rarity, valid);
    const points = RARITY_POINTS[rarity];

    res.json({
      valid: rarity !== 'MISS',
      rarity,
      rarityLabel: RARITY_LABELS[rarity],
      points,
      altitudeGain: points * 10,
      popularityNote:
        typeof parsed.popularityNote === 'string' && parsed.popularityNote.trim()
          ? parsed.popularityNote.trim()
          : rarity === 'MISS'
            ? 'Could not verify as a valid answer.'
            : 'Scored by rarity tier.',
      reason:
        typeof parsed.reason === 'string' && parsed.reason.trim()
          ? parsed.reason.trim()
          : rarity === 'MISS'
            ? "That answer didn't quite fit the prompt."
            : 'A valid Christmas pick!',
      commonExample: typeof parsed.commonExample === 'string' ? parsed.commonExample.trim() : '',
      trillionExample:
        typeof parsed.trillionExample === 'string' ? parsed.trillionExample.trim() : '',
      sources: [],
      timedOut: false,
    });
  } catch (error) {
    console.error('Error in /api/score-answer:', error);
    const { status, message } = getFriendlyGeminiError(error);
    res.status(status).json({ error: message });
  }
});

app.post('/api/questions', async (req: Request, res: Response) => {
  try {
    const seen = Array.isArray(req.body?.seen)
      ? req.body.seen.filter((s: unknown) => typeof s === 'string').slice(-50)
      : [];

    const ai = getGeminiClient();

    const avoidance =
      seen.length > 0
        ? `\nAvoid repeating or closely paraphrasing any of these already-seen prompts:\n${seen
            .map((s: string) => `- ${s}`)
            .join('\n')}`
        : '';

    const interaction = await withRetry(() =>
      ai.interactions.create({
        model: 'gemini-3.5-flash-lite',
        input: `Generate 7 fresh, super fun, open-ended Christmas trivia prompts inspired by the game "Krillion" (where players try to give the RAREST valid answer possible in 20 seconds).

Good prompts have 15+ to 100+ real, verifiable valid answers ranging from obvious everyday picks to obscure global/historical gems — for example:
- "Name something you put on a Christmas jumper"
- "Name a country with a unique Christmas Eve food tradition"
- "Name a film that takes place at Christmas without being purely a kids movie"
- "Name a spice used in traditional winter holiday baking"
- "Name a figure from winter folklore around the world"

Cover 7 DIFFERENT Christmas sub-categories (e.g., Festive Food & Drink, Movies & TV, Music & Carols, World Traditions, Decorations & Clothing, Folklore & History, Winter Nature & Gifts). Keep each prompt short, punchy, and answerable in 1–4 words.${avoidance}`,
        system_instruction:
          'You write crisp, inventive Krillion-style trivia prompts with a Christmas theme. Every prompt must have a rich range from super common to ultra-niche valid answers.',
        store: false,
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                prompt: {
                  type: 'string',
                  description: 'A punchy open-ended Christmas prompt, 6-14 words.',
                },
                category: {
                  type: 'string',
                  description: 'Short 1-2 word category label.',
                },
                hint: {
                  type: 'string',
                  description: 'Brief 3-7 word clarification if helpful (or empty string).',
                },
              },
              required: ['prompt', 'category', 'hint'],
            },
          },
        },
      })
    );

    const raw = interaction.output_text?.trim() || '[]';
    const parsed = JSON.parse(raw);

    if (!Array.isArray(parsed) || parsed.length < 7) {
      res.status(502).json({ error: 'Could not generate a full 7-question flight.' });
      return;
    }

    const questions = parsed.slice(0, 7).map((item, idx) => ({
      id: `ai-${Date.now()}-${idx}`,
      prompt: String(item.prompt ?? '').trim(),
      category: String(item.category ?? 'Christmas').trim(),
      hint: String(item.hint ?? '').trim(),
      source: 'fresh',
    }));

    res.json({ questions });
  } catch (error) {
    console.error('Error in /api/questions:', error);
    const { status, message } = getFriendlyGeminiError(error);
    res.status(status).json({ error: message });
  }
});

async function startServer() {
  const isProd = process.env.NODE_ENV === 'production';

  if (isProd) {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      const indexHtml = path.join(distPath, 'index.html');
      if (fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Krillion: Christmas Edition listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
