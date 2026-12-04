// WordDuel Web Audio Synthesizer (10 BGM themes + 6 Hit SFX)
let audioCtx = null;
let musicIntervalId = null;
let musicStep = 0;
function getAudioPrefs() {
  return window.wdGetAudioPrefs ? window.wdGetAudioPrefs() : { soundEnabled: true, musicEnabled: true, bgmMode: 'default', ownedItems: [] };
}

function ensureAudioCtx() {
  if (!getAudioPrefs().soundEnabled) return null;
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(freq, duration, type, volume, slideToFreq, filterFreq) {
  const ctx = ensureAudioCtx();
  if (!ctx || !freq) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type || 'triangle';
  osc.frequency.setValueAtTime(freq, now);
  if (slideToFreq) {
    osc.frequency.exponentialRampToValueAtTime(Math.max(35, slideToFreq), now + duration);
  }
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(volume || 0.06, now + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

  if (filterFreq) {
    const flt = ctx.createBiquadFilter();
    flt.type = 'lowpass';
    flt.frequency.setValueAtTime(filterFreq, now);
    osc.connect(flt);
    flt.connect(gain);
  } else {
    osc.connect(gain);
  }
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

function playNoiseHit(duration, highpassFreq, volume) {
  const ctx = ensureAudioCtx();
  if (!ctx) return;
  const bufferSize = Math.floor(ctx.sampleRate * duration);
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.35));
  }
  const src = ctx.createBufferSource();
  src.buffer = buffer;
  const flt = ctx.createBiquadFilter();
  flt.type = 'bandpass';
  flt.frequency.setValueAtTime(highpassFreq || 1200, ctx.currentTime);
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(volume || 0.14, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
  src.connect(flt);
  flt.connect(gain);
  gain.connect(ctx.destination);
  src.start();
}

// Player hits enemy: 6 distinct hit & card-removal sound variants
function playPlayerHitSound(variant) {
  if (!getAudioPrefs().soundEnabled) return;
  const v = typeof variant === 'number' ? variant % 6 : 0;
  if (v === 0) {
    // Variant 1: Crisp Sword Slash + Chime
    playNoiseHit(0.11, 2200, 0.16);
    playTone(320, 0.09, 'sawtooth', 0.07, 680, 2400);
    setTimeout(() => playTone(587.33, 0.11, 'triangle', 0.08, 880, 3200), 55);
    setTimeout(() => playTone(880.0, 0.16, 'sine', 0.07, 1174.66), 115);
  } else if (v === 1) {
    // Variant 2: Arcane Shatter Burst
    playNoiseHit(0.13, 3400, 0.14);
    playTone(523.25, 0.08, 'sine', 0.08, 1046.5);
    setTimeout(() => playTone(783.99, 0.1, 'triangle', 0.07, 1318.5), 45);
    setTimeout(() => playTone(1046.5, 0.15, 'sine', 0.07, 1567.98), 95);
  } else if (v === 2) {
    // Variant 3: Punchy Flip Snap + Fanfare
    playNoiseHit(0.08, 1600, 0.18);
    playTone(220, 0.07, 'triangle', 0.09, 440);
    setTimeout(() => playTone(440, 0.09, 'square', 0.05, 659.25, 1800), 50);
    setTimeout(() => playTone(659.25, 0.14, 'triangle', 0.08, 987.77), 105);
  } else if (v === 3) {
    // Variant 4: Ethereal Vaporize Shimmer
    playNoiseHit(0.14, 4800, 0.09);
    playTone(659.25, 0.1, 'sine', 0.07, 987.77);
    setTimeout(() => playTone(987.77, 0.12, 'sine', 0.06, 1318.51), 50);
    setTimeout(() => playTone(1318.51, 0.18, 'triangle', 0.05, 1760.0), 105);
  } else if (v === 4) {
    // Variant 5: Implosion Pop
    playTone(480, 0.09, 'sine', 0.11, 140);
    setTimeout(() => {
      playNoiseHit(0.07, 1200, 0.16);
      playTone(293.66, 0.11, 'triangle', 0.09, 880);
    }, 70);
  } else {
    // Variant 6: Lightning Zap
    playNoiseHit(0.09, 4200, 0.17);
    playTone(920, 0.06, 'sawtooth', 0.06, 260, 3600);
    setTimeout(() => playTone(1240, 0.08, 'square', 0.05, 440, 3200), 45);
    setTimeout(() => playTone(1046.5, 0.13, 'sine', 0.07, 1567.98), 95);
  }
}

// Player gets hit (mistake: heavy slash + low impact thud)
function playDamageHitSound() {
  if (!getAudioPrefs().soundEnabled) return;
  playNoiseHit(0.16, 750, 0.2);
  playTone(170, 0.18, 'sine', 0.14, 48);
  playTone(290, 0.15, 'sawtooth', 0.09, 75, 1100);
  setTimeout(() => playTone(125, 0.2, 'square', 0.07, 52, 700), 70);
}

// Rich Retro-Modern Adventure Groove (Am - F - C - G)
const ADV_BASS = [110.0, 110.0, 87.31, 87.31, 130.81, 130.81, 98.0, 98.0];
const ADV_LEAD = [
  440.0, 523.25, 659.25, 523.25, 349.23, 440.0, 523.25, 440.0,
  523.25, 659.25, 783.99, 659.25, 392.0, 493.88, 587.33, 493.88
];

// Rich Festive New Year Arrangement (Jingle Bells + Sleigh Sparkle + Warm Bass)
const NY_BASS = [130.81, 130.81, 130.81, 130.81, 174.61, 174.61, 196.0, 130.81];
const NY_LEAD = [
  659.25, 659.25, 659.25, 0,
  659.25, 659.25, 659.25, 0,
  659.25, 783.99, 523.25, 587.33,
  659.25, 0, 698.46, 698.46,
  698.46, 698.46, 698.46, 659.25,
  659.25, 659.25, 659.25, 587.33,
  587.33, 659.25, 587.33, 783.99
];
const EXTRA_BGM_TRACKS = {
  sound_arcade:  { bass: [130.81, 130.81, 164.81, 196.0], lead: [523.25, 659.25, 783.99, 1046.5, 783.99, 659.25, 587.33, 659.25], wave: 'square' },
  sound_tavern:  { bass: [146.83, 110.0, 130.81, 110.0], lead: [293.66, 349.23, 440.0, 392.0, 349.23, 329.63, 293.66, 261.63], wave: 'triangle' },
  sound_sakura:  { bass: [130.81, 146.83, 164.81, 196.0], lead: [523.25, 587.33, 659.25, 783.99, 1046.5, 783.99, 659.25, 587.33], wave: 'sine' },
  sound_pirate:  { bass: [110.0, 130.81, 146.83, 164.81], lead: [329.63, 440.0, 493.88, 523.25, 493.88, 440.0, 392.0, 329.63], wave: 'triangle' },
  sound_cyber:   { bass: [82.41, 82.41, 98.0, 110.0], lead: [329.63, 0, 493.88, 659.25, 587.33, 0, 440.0, 392.0], wave: 'sawtooth' },
  sound_cosmos:  { bass: [98.0, 110.0, 130.81, 146.83], lead: [392.0, 587.33, 783.99, 587.33, 440.0, 659.25, 880.0, 659.25], wave: 'sine' },
  sound_dungeon: { bass: [73.42, 73.42, 87.31, 82.41], lead: [293.66, 311.13, 349.23, 311.13, 293.66, 261.63, 246.94, 220.0], wave: 'triangle' },
  sound_boss:    { bass: [110.0, 116.54, 123.47, 130.81], lead: [440.0, 523.25, 622.25, 587.33, 523.25, 659.25, 783.99, 659.25], wave: 'sawtooth' },
  sound_royal:   { bass: [130.81, 196.0, 174.61, 196.0], lead: [523.25, 523.25, 659.25, 783.99, 659.25, 783.99, 1046.5, 783.99], wave: 'triangle' }
};

function startMusicLoop() {
  if (!soundEnabled || !musicEnabled || musicIntervalId) return;
  ensureAudioCtx();
  musicIntervalId = setInterval(() => {
    if (!getAudioPrefs().soundEnabled) return;
    if (EXTRA_BGM_TRACKS[bgmMode]) {
      const tr = EXTRA_BGM_TRACKS[bgmMode];
      const lead = tr.lead[musicStep % tr.lead.length];
      const bass = tr.bass[Math.floor(musicStep / 2) % tr.bass.length];
      if (musicStep % 2 === 0) playTone(bass, 0.25, 'triangle', 0.026, null, 600);
      if (lead > 0) playTone(lead, 0.16, tr.wave, 0.026, null, 2000);
    } else if (bgmMode === 'newyear' || bgmMode === 'sound_newyear') {
      const lead = NY_LEAD[musicStep % NY_LEAD.length];
      const bass = NY_BASS[Math.floor(musicStep / 2) % NY_BASS.length];
      if (musicStep % 2 === 0) {
        playTone(bass, 0.28, 'triangle', 0.032, null, 700);
        playNoiseHit(0.035, 5200, 0.018); // subtle sleigh bell tick
      }
      if (lead > 0) {
        playTone(lead, 0.19, 'sine', 0.034);
        playTone(lead * 0.5, 0.18, 'triangle', 0.016, null, 1400);
      }
    } else {
      const lead = ADV_LEAD[musicStep % ADV_LEAD.length];
      const bass = ADV_BASS[Math.floor(musicStep / 2) % ADV_BASS.length];
      if (musicStep % 2 === 0) {
        playTone(bass, 0.26, 'sawtooth', 0.025, null, 520);
      }
      if (musicStep % 4 === 2) {
        playNoiseHit(0.03, 4500, 0.015); // crisp retro hi-hat
      }
      playTone(lead, 0.16, 'triangle', 0.028, null, 2200);
    }
    musicStep += 1;
  }, 240);
}

function stopMusicLoop() {
  if (musicIntervalId) {
    clearInterval(musicIntervalId);
    musicIntervalId = null;
  }
}

