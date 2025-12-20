import type { Request, Response } from 'express';
import { catchAsync } from '@/lib/catch-async';
import { assistantConfig } from '@/config/assistant.config';

import ollama from 'ollama';
import z from 'zod';
import { convertTextToSpeech } from './tts-generator';

const AssistantResponse = z.object({
  message: z.string(),
  narration: z.string(),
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

    await convertTextToSpeech(parsedResponse.narration);

    res.status(200).json({
      status: 'success',
      data: {
        response: parsedResponse.message,
      },
    });
  },
);
