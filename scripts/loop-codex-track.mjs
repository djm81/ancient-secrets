import { execFileSync, spawnSync } from 'node:child_process';

const sampleRate = 44100;
const channels = 2;
const [input, output, startText, endText] = process.argv.slice(2);
const startSeconds = Number(startText);
const endSeconds = Number(endText);
const crossfadeSeconds = .28;

if (!input || !output || !Number.isFinite(startSeconds) || !Number.isFinite(endSeconds)
    || startSeconds < crossfadeSeconds || endSeconds - startSeconds < 36) {
  throw new Error('Usage: node scripts/loop-codex-track.mjs input.mp3 output.mp3 start-seconds end-seconds (minimum 36-second loop)');
}

const pcmArguments = ['-f', 'f32le', '-ar', String(sampleRate), '-ac', String(channels)];
const bytes = execFileSync('ffmpeg', ['-v', 'error', '-i', input, ...pcmArguments, '-'], { maxBuffer: 64 * 1024 * 1024 });
const source = new Float32Array(bytes.buffer, bytes.byteOffset, bytes.length / 4);
const start = Math.round(startSeconds * sampleRate);
const end = Math.round(endSeconds * sampleRate);
if (end * channels > source.length) throw new RangeError('The loop end is beyond the recording');

const clip = Float32Array.from(source.subarray(start * channels, end * channels));
const crossfade = Math.round(crossfadeSeconds * sampleRate);
const tail = clip.length / channels - crossfade;

// Blend the end towards the audio immediately preceding the selected downbeat.
// The final sample then leads into the first sample in their original order.
for (let frame = 0; frame < crossfade; frame++) {
  const blend = .5 - .5 * Math.cos(Math.PI * frame / (crossfade - 1));
  for (let channel = 0; channel < channels; channel++) {
    const index = (tail + frame) * channels + channel;
    const approach = source[(start - crossfade + frame) * channels + channel];
    clip[index] = clip[index] * (1 - blend) + approach * blend;
  }
}

const pcm = Buffer.from(clip.buffer);
const measured = spawnSync('ffmpeg', [
  '-hide_banner', '-nostats', ...pcmArguments, '-i', '-', '-af', 'loudnorm=I=-21:TP=-2:LRA=12:print_format=json',
  '-f', 'null', '-'
], { input: pcm, encoding: 'utf8' });
if (measured.status !== 0) throw new Error(measured.stderr);
const levels = JSON.parse(measured.stderr.match(/\{[\s\S]*"input_i"[\s\S]*?\}/)?.[0] ?? '{}');
const loudness = Number(levels.input_i);
const truePeak = Number(levels.input_tp);
if (!Number.isFinite(loudness) || !Number.isFinite(truePeak)) throw new Error('The rendered loop has no measurable audio');
const gainDb = Math.min(-21 - loudness, -2 - truePeak, 7);

execFileSync('ffmpeg', [
  '-v', 'error', '-y', ...pcmArguments, '-i', '-', '-af', `volume=${gainDb}dB`,
  '-c:a', 'libmp3lame', '-b:a', '64k', '-write_xing', '1', output
], { input: pcm });
console.log(`${output}: ${((end - start) / sampleRate).toFixed(2)} s, ${gainDb.toFixed(1)} dB gain`);
