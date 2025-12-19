import type { Request, Response } from "express";
import { catchAsync } from "../../lib/catch-async";
import { assistantConfig } from "../../config/assistant.config";

import ollama from 'ollama';

export const generateTextResponse = catchAsync(async (req: Request, res: Response) => {
  const { prompt } = req.body;
  
  const response = await ollama.chat({
    model: assistantConfig.model,
    messages: [{ role: 'user', content: prompt }],
    stream: false,
  });

  // DEBUG
  console.dir(response, { depth: null });

  res.status(200).json({
    status: 'success',
    data: {
      response: response.message.content
    }
  });
});