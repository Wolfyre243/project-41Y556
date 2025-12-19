import { KokoroTTS } from 'kokoro-js';

const main = async () => {
  const model_id = 'onnx-community/Kokoro-82M-ONNX';
  const tts = await KokoroTTS.from_pretrained(model_id, {
    dtype: 'q4',
  });

  const text =
    "Life is like a box of chocolates. You never know what you're gonna get.";
  const audio = await tts.generate(text, {
    // Use `tts.list_voices()` to list all available voices
    voice: 'af_bella',
  });
  audio.save('audio.wav');
};

main();