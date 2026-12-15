// Kulkak — ses kaydını yazıya çeviren işçi. Bu cihazda çalışır; ses hiçbir yere gönderilmez.
import { pipeline, env } from './vendor/transformers.min.js';

env.allowLocalModels = false;
env.useBrowserCache = true; // model bir kez indirilir, sonra cihazda saklanır
env.backends.onnx.wasm.wasmPaths = new URL('./vendor/', self.location.href).href;

let pipe = null, current = '';

async function hazirla(model, device) {
  const key = model + '|' + device;
  if (pipe && current === key) return pipe;
  pipe = null;
  const dtype = device === 'webgpu'
    ? { encoder_model: 'fp32', decoder_model_merged: 'q4' }
    : 'q8';
  pipe = await pipeline('automatic-speech-recognition', model, {
    device, dtype,
    progress_callback: (p) => self.postMessage({ t: 'yukle', p })
  });
  current = key;
  return pipe;
}

self.onmessage = async (e) => {
  const { audio, model, lang, device } = e.data;
  try {
    let p;
    try { p = await hazirla(model, device); }
    catch (err) {
      if (device !== 'webgpu') throw err;
      self.postMessage({ t: 'not', m: 'Ekran kartıyla çalışılamadı, normal modda devam ediliyor…' });
      p = await hazirla(model, 'wasm');
    }
    self.postMessage({ t: 'basla' });
    const out = await p(audio, {
      language: lang || undefined,
      task: 'transcribe',
      chunk_length_s: 30,
      stride_length_s: 5,
      return_timestamps: true
    });
    self.postMessage({ t: 'bitti', out });
  } catch (err) {
    self.postMessage({ t: 'hata', m: String((err && err.message) || err) });
  }
};
