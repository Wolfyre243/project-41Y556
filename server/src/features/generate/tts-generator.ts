import { KokoroTTS } from 'kokoro-js';
import path from 'node:path';

/**
 * @description Converts text to speech using a TTS service.
 * For now, it stores the speech file locally.
 */
export const convertTextToSpeech = async (input: string) => {
  // TODO: Consider other ways to store speech output
  const modelId = 'onnx-community/Kokoro-82M-ONNX';
  const tts = await KokoroTTS.from_pretrained(modelId, {
    dtype: 'q4',
  });

  const audio = await tts.generate(input, {
    voice: 'af_bella',
  });

  audio.save(path.join(__dirname, 'output.wav'));
};
