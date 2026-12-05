const VOICES = {
  bell: { attack: .008, hold: 0, partials: [[1, .64], [2.41, .24], [3.78, .12]] },
  gong: { attack: .035, hold: .12, partials: [[1, .56], [1.50, .30], [2.73, .14]] },
  drum: { attack: .006, hold: 0, partials: [[1, .82], [1.65, .18]] },
  flute: { attack: .065, hold: .55, partials: [[1, .82], [2, .14], [3.01, .04]] },
  lute: { attack: .008, hold: .06, partials: [[1, .45], [2, .21], [3, .18], [4, .10], [5, .06]] },
  lyre: { attack: .006, hold: 0, partials: [[1, .58], [2, .23], [3, .12], [4, .07]] },
  reed: { attack: .040, hold: .65, partials: [[1, .57], [2, .10], [3, .21], [5, .12]] },
  sistrum: { attack: .004, hold: 0, partials: [[1, .22], [1.27, .33], [1.61, .30], [2.28, .15]] },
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

// Score notes give their beat, pitch in hertz, and length in beats. Empty measures are rests.
const SCORES = {
  'act-one': {
    beat: .72, beatsPerBar: 4, parts: [
      { voice: 'bell', level: .19, bars: [
        [[0, 523, 1.8], [2.8, 659, 1.1]], [[.6, 587, 1.4], [3.2, 784, .8]],
        [[0, 659, 1.7], [2.6, 698, 1.2]], [[.3, 587, 1.4], [2.8, 523, 1.2]]
      ] },
      { voice: 'lyre', level: .23, bars: [
        [[0, 262, 1.1], [1.25, 392, 1.25], [2.7, 330, 1.1]],
        [[0, 294, 1.1], [1.7, 392, .9], [3.2, 262, .8]]
      ] }
    ]
  },
  'act-two': {
    beat: .59, beatsPerBar: 5, parts: [
      { voice: 'gong', level: .24, bars: [
        [[0, 147, 2.4], [3.5, 196, 1.1]], [[0, 131, 2.6], [3.9, 147, 1.1]]
      ] },
      { voice: 'reed', level: .20, bars: [
        [[1.1, 294, 1.2], [2.6, 330, .7], [3.65, 349, 1.2]], [[.7, 330, 2], [3.2, 262, 1.6]],
        [[1.1, 294, 1.1], [2.7, 392, .7], [3.7, 349, 1.1]], [[.7, 330, 1], [2.2, 262, .9], [3.4, 294, 1.6]]
      ] }
    ]
  },
  babylon: {
    beat: .50, beatsPerBar: 6, parts: [
      { voice: 'drum', level: .29, bars: [
        [[0, 145, .55], [1.5, 205, .35], [3, 145, .56], [4.1, 205, .32], [5, 190, .30]],
        [[0, 145, .65], [2, 205, .34], [3, 145, .5], [4.5, 192, .32], [5.4, 205, .3]]
      ] },
      { voice: 'lute', level: .26, bars: [
        [[0, 220, 1.1], [.8, 330, .7], [2.15, 349, 1.2], [3.7, 330, .8], [5, 262, .9]],
        [[0, 220, 1.2], [1.4, 247, .8], [2.25, 262, .8], [3.7, 294, 1.1], [5, 330, .95]],
        [[0, 349, .8], [.9, 330, .9], [2.2, 440, 1], [3.5, 349, 1], [5.1, 330, .85]],
        [[0, 294, 1.25], [1.5, 262, .8], [2.7, 247, 1], [4.1, 220, 1.8]]
      ] }
    ]
  },
  egypt: {
    beat: .67, beatsPerBar: 4, parts: [
      { voice: 'flute', level: .31, bars: [
        [[0, 440, 1.25], [1.5, 550, .65], [2.4, 587, 1.5]], [[0, 659, .65], [1, 587, .8], [2, 440, 1.85]],
        [[0, 392, .9], [1.1, 440, .9], [2.3, 550, 1.65]], [[0, 587, 1], [1.2, 550, .7], [2.4, 440, 1.55]]
      ] },
      { voice: 'sistrum', level: .13, bars: [
        [[.4, 940, .18], [2.18, 1100, .17], [2.42, 940, .2], [3.35, 1010, .23]],
        [[.2, 1010, .18], [1.58, 1100, .19], [1.84, 940, .2], [3.25, 1100, .22]]
      ] }
    ]
  },
  athens: {
    beat: .47, beatsPerBar: 4, parts: [
      { voice: 'lyre', level: .35, bars: [
        [[0, 294, .95], [.35, 440, .65], [1.08, 523, .7], [1.65, 587, .83], [2.5, 523, .7], [3.45, 440, .55]],
        [[0, 330, .8], [.48, 392, .65], [1.2, 587, .72], [2, 523, .9], [3.4, 392, .6]],
        [[0, 349, .9], [.38, 440, .72], [1.05, 587, .8], [2.1, 698, .75], [2.85, 659, .6], [3.48, 587, .5]],
        [[0, 392, .7], [.8, 440, .75], [1.7, 523, .65], [2.45, 440, .72], [3.4, 294, .6]]
      ] },
      { voice: 'reed', level: .15, bars: [[], [[0, 392, 1.9], [2.1, 440, 1.6]], [], [[0, 349, 1.5], [1.8, 294, 2]]] }
    ]
  },
  rome: {
    beat: .56, beatsPerBar: 4, parts: [
      { voice: 'horn', level: .29, bars: [
        [[0, 196, .6], [1, 196, .6], [2, 294, 1.8]], [[0, 262, .85], [1.15, 220, .8], [2.45, 196, 1.45]],
        [[0, 196, .6], [.85, 294, .62], [1.8, 392, .82], [3, 294, 1]], [[0, 262, 1], [1.25, 220, 1], [2.6, 196, 1.4]]
      ] },
      { voice: 'drum', level: .24, bars: [
        [[0, 125, .52], [1, 172, .3], [2, 125, .48], [3.1, 172, .35]],
        [[0, 125, .5], [1.35, 172, .34], [2.1, 125, .5], [3.28, 172, .28]]
      ] }
    ]
  }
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

const decodedTracks = new Map();

export function loadSoundtrack(context, destination) {
  if (!decodedTracks.has(destination)) {
    const path = destination ? `codex/${destination}.mp3?rev=v30` : 'maestro.mp3?rev=v31';
    const url = new URL(`../assets/audio/${path}`, import.meta.url);
    const decoded = fetch(url)
      .then(response => {
        if (!response.ok) throw new Error('The soundtrack could not be loaded');
        return response.arrayBuffer();
      })
      .then(bytes => context.decodeAudioData(bytes))
      .catch(() => {
        if (decodedTracks.get(destination) === decoded) decodedTracks.delete(destination);
        return null;
      });
    decodedTracks.set(destination, decoded);
    if (decodedTracks.size > 2) decodedTracks.delete(decodedTracks.keys().next().value);
  }
  return decodedTracks.get(destination);
}

export function scheduleCodexCue(context, output, destination, start = context.currentTime) {
  const cue = CUES[destination];
  for (const [offset, voice, pitch, duration, level] of cue.notes) {
    playNote(context, output, start + offset, VOICES[voice], pitch, duration, level);
  }
  for (const [offset, duration, from, to, level, attack] of cue.noise ?? []) {
    playNoise(context, output, start + offset, duration, from, to, level, attack);
  }
}

export function scheduleCodexBar(context, output, destination, bar, start) {
  const { beat, beatsPerBar, parts } = SCORES[destination];
  for (const { voice, level, bars } of parts) {
    for (const [offset, pitch, duration] of bars[bar % bars.length]) {
      playNote(context, output, start + offset * beat, VOICES[voice], pitch, duration * beat, level);
    }
  }
  return start + beatsPerBar * beat;
}
