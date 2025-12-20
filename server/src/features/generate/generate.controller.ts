import type { Request, Response } from 'express';
import { catchAsync } from '@/lib/catch-async';
import { assistantConfig } from '@/config/assistant.config';

import ollama from 'ollama';
import z from 'zod';
import { convertTextToSpeech } from './tts-generator';

const narrationDesc =
  'Write it as if you (the assistant) are speaking directly to the user. ' +
  'Use warm, conversational, first-person language, keeping it to 1-3 sentences, friendly, and natural. ' +
  'NEVER write narration in third person (e.g., avoid "The assistant greets the user..." or "Let\'s see what Wolfyre needs").';

const AssistantResponse = z.object({
  message: z.string(),
  narration: z.string().describe(narrationDesc),
});

export const generateTextResponse = catchAsync(
  async (req: Request, res: Response) => {
    const { prompt } = req.body;

    const response = await ollama.chat({
      model: assistantConfig.model,
      messages: [{ role: 'user', content: prompt }],
      stream: false,
      format: z.toJSONSchema(AssistantResponse),
    });

    // DEBUG
    const parsedResponse = AssistantResponse.parse(
      JSON.parse(response.message.content),
    );
    console.dir(parsedResponse, { depth: null });

    if (parsedResponse.message.length < 500) {
      // Generate TTS for short responses
      await convertTextToSpeech(parsedResponse.message);
    } else {
      await convertTextToSpeech(parsedResponse.narration);
    }

    res.status(200).json({
      status: 'success',
      data: {
        response: parsedResponse.message,
      },
    });
  },
);