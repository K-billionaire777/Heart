// Generate simple WAV audio files for HeartAnswer
// Run: node generate-audio.js

const fs = require('fs');
const path = require('path');

function createWav(samples, sampleRate = 44100) {
  const numChannels = 1;
  const bitsPerSample = 16;
  const byteRate = sampleRate * numChannels * bitsPerSample / 8;
  const blockAlign = numChannels * bitsPerSample / 8;
  const dataSize = samples.length * blockAlign;
  const headerSize = 44;

  const buf = Buffer.alloc(headerSize + dataSize);

  // RIFF header
  buf.write('RIFF', 0);
  buf.writeUInt32LE(36 + dataSize, 4);
  buf.write('WAVE', 8);

  // fmt chunk
  buf.write('fmt ', 12);
  buf.writeUInt32LE(16, 16);
  buf.writeUInt16LE(1, 20); // PCM
  buf.writeUInt16LE(numChannels, 22);
  buf.writeUInt32LE(sampleRate, 24);
  buf.writeUInt32LE(byteRate, 28);
  buf.writeUInt16LE(blockAlign, 32);
  buf.writeUInt16LE(bitsPerSample, 34);

  // data chunk
  buf.write('data', 36);
  buf.writeUInt32LE(dataSize, 40);

  for (let i = 0; i < samples.length; i++) {
    const s = Math.max(-1, Math.min(1, samples[i]));
    const val = s < 0 ? s * 0x8000 : s * 0x7FFF;
    buf.writeInt16LE(Math.round(val), 44 + i * 2);
  }

  return buf;
}

const SAMPLE_RATE = 44100;

// --- Card flip: water droplet sound ---
function generateFlip() {
  const duration = 0.22;
  const len = Math.floor(SAMPLE_RATE * duration);
  const samples = new Float32Array(len);
  const baseFreq = 1400;
  const endFreq = 900;
  for (let i = 0; i < len; i++) {
    const t = i / SAMPLE_RATE;
    const env = Math.exp(-t * 18);
    const freq = baseFreq + (endFreq - baseFreq) * (1 - Math.exp(-t * 30));
    const phase = 2 * Math.PI * freq * t;
    samples[i] = Math.sin(phase) * env * 0.6;
    // Subtle harmonic
    samples[i] += Math.sin(phase * 2) * env * 0.15;
    // Initial plop noise
    if (t < 0.03) {
      samples[i] += (Math.random() * 2 - 1) * (1 - t / 0.03) * 0.3;
    }
  }
  return createWav(samples);
}

// --- Celebrate: cheerful ascending chime burst ---
function generateCelebrate() {
  const duration = 1.2;
  const len = Math.floor(SAMPLE_RATE * duration);
  const samples = new Float32Array(len);
  const notes = [523, 659, 784, 1047]; // C5 E5 G5 C6
  for (let n = 0; n < notes.length; n++) {
    const freq = notes[n];
    const start = n * 0.18;
    const noteLen = 0.4;
    for (let i = 0; i < len; i++) {
      const t = i / SAMPLE_RATE;
      const localT = t - start;
      if (localT >= 0 && localT < noteLen) {
        const env = Math.exp(-localT * 4) * (1 - Math.exp(-localT * 80));
        samples[i] += Math.sin(2 * Math.PI * freq * localT) * env * 0.35;
        // Add harmonics
        samples[i] += Math.sin(2 * Math.PI * freq * 2 * localT) * env * 0.1;
      }
    }
  }
  // Sparkle noise at end
  for (let i = Math.floor(len * 0.5); i < len; i++) {
    const t = i / SAMPLE_RATE;
    const env = Math.exp(-(t - 0.5) * 6) * 0.15;
    samples[i] += (Math.random() * 2 - 1) * env;
  }
  return createWav(samples);
}

const outDir = path.join(__dirname, 'assets', 'audio');
if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

fs.writeFileSync(path.join(outDir, 'flip.wav'), generateFlip());
fs.writeFileSync(path.join(outDir, 'celebrate.wav'), generateCelebrate());

console.log('Generated: flip.wav, celebrate.wav in assets/audio/');
