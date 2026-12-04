const VOICES = {
  bell: { attack: .008, hold: 0, partials: [[1, .64], [2.41, .24], [3.78, .12]] },
  gong: { attack: .035, hold: .12, partials: [[1, .56], [1.50, .30], [2.73, .14]] },
  drum: { attack: .006, hold: 0, partials: [[1, .82], [1.65, .18]] },
  flute: { attack: .065, hold: .55, partials: [[1, .82], [2, .14], [3.01, .04]] },
  lyre: { attack: .006, hold: 0, partials: [[1, .58], [2, .23], [3, .12], [4, .07]] },
  horn: { attack: .034, hold: .67, partials: [[1, .40], [2, .30], [3, .19], [4, .08], [5, .03]] }
};

// Notes give the offset, voice, pitch in hertz, duration, and peak gain.
const CUES = {
  'act-one': { notes: [[0, 'bell', 523, .73, .38], [.28, 'bell', 659, .70, .31], [.63, 'bell', 880, .78, .36]] },
  'act-two': {
    notes: [[.21, 'gong', 294, .95, .29], [.65, 'gong', 147, .87, .43]],
    noise: [[0, .86, 2600, 330, .44, .23]]
  },
  babylon: {
    notes: [[0, 'drum', 170, .24, .61], [.22, 'drum', 230, .17, .39], [.67, 'drum', 151, .43, .64]],
    noise: [[0, .08, 1550, 860, .22, .008], [.67, .09, 1300, 620, .24, .008]]
  },
  egypt: {
    notes: [[.08, 'flute', 587, .53, .42], [.58, 'flute', 523, .37, .33], [.91, 'flute', 392, .49, .42]],
    noise: [[0, .57, 1180, 900, .16, .08]]
  },
  athens: {
    notes: [[0, 'lyre', 330, .44, .43], [.13, 'lyre', 440, .44, .38], [.31, 'lyre', 523, .45, .35],
      [.56, 'lyre', 659, .47, .41], [.83, 'lyre', 440, .58, .38]]
  },
  rome: { notes: [[0, 'horn', 196, .31, .49], [.39, 'horn', 196, .27, .44], [.76, 'horn', 294, .73, .51]] }
};

function envelope(context, output, start, duration, level, attack, hold = 0) {
  const volume = context.createGain();
  volume.gain.setValueAtTime(.0001, start);
  volume.gain.exponentialRampToValueAtTime(level, start + attack);
  if (hold) volume.gain.setValueAtTime(level, start + attack + (duration - attack) * hold);
  volume.gain.exponentialRampToValueAtTime(.0001, start + duration);
  volume.connect(output);
  return volume;
}

function playNote(context, output, start, voice, pitch, duration, level) {
  const volume = envelope(context, output, start, duration, level, voice.attack, voice.hold);
  for (const [ratio, weight] of voice.partials) {
    const oscillator = context.createOscillator();
    oscillator.frequency.value = pitch * ratio;
    const harmonic = context.createGain();
    harmonic.gain.value = weight;
    oscillator.connect(harmonic);
    harmonic.connect(volume);
    oscillator.start(start);
    oscillator.stop(start + duration);
  }
}

function playNoise(context, output, start, duration, from, to, level, attack) {
  const buffer = context.createBuffer(1, Math.ceil(duration * context.sampleRate), context.sampleRate);
  const samples = buffer.getChannelData(0);
  let seed = 41;
  for (let index = 0; index < samples.length; index++) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    samples[index] = seed / 0x80000000 - 1;
  }

  const source = context.createBufferSource();
  source.buffer = buffer;
  const filter = context.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(from, start);
  filter.frequency.exponentialRampToValueAtTime(to, start + duration);
  source.connect(filter);
  filter.connect(envelope(context, output, start, duration, level, attack));
  source.start(start);
}

export const CODEX_CUE_SECONDS = 1.55;

export function scheduleCodexCue(context, output, destination, start = context.currentTime) {
  const cue = CUES[destination];
  for (const [offset, voice, pitch, duration, level] of cue.notes) {
    playNote(context, output, start + offset, VOICES[voice], pitch, duration, level);
  }
  for (const [offset, duration, from, to, level, attack] of cue.noise ?? []) {
    playNoise(context, output, start + offset, duration, from, to, level, attack);
  }
}
