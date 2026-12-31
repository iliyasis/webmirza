/**
 * Ambient soundscape built entirely with the Web Audio API.
 * No audio files, no external requests: wind + birds outside, a soft room hum
 * and monitor fan inside, plus sparse music-box chimes.
 */

function makeNoiseBuffer(ctx, seconds = 3) {
  const length = Math.floor(ctx.sampleRate * seconds);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  let last = 0;
  for (let i = 0; i < length; i++) {
    const white = Math.random() * 2 - 1;
    // brown-ish noise: softer and less hissy
    last = (last + 0.02 * white) / 1.02;
    data[i] = last * 3.2;
  }
  return buffer;
}

function setTarget(param, value, ctx, time = 0.6) {
  const now = ctx.currentTime;
  param.cancelScheduledValues(now);
  param.setTargetAtTime(value, now, time / 3);
}

export function createAmbient() {
  let ctx = null;
  let master = null;
  let enabled = false;
  let space = 'exterior';
  let timers = [];
  let nodes = {};

  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  const supported = typeof AudioCtx === 'function';

  function build() {
    if (ctx) return true;
    if (!supported) return false;
    try {
      ctx = new AudioCtx();
    } catch (e) {
      return false;
    }

    master = ctx.createGain();
    master.gain.value = 0;
    const compressor = ctx.createDynamicsCompressor();
    compressor.threshold.value = -18;
    compressor.ratio.value = 4;
    master.connect(compressor);
    compressor.connect(ctx.destination);

    const noiseBuffer = makeNoiseBuffer(ctx);

    // ---- wind (exterior) ----
    const windSrc = ctx.createBufferSource();
    windSrc.buffer = noiseBuffer;
    windSrc.loop = true;
    const windFilter = ctx.createBiquadFilter();
    windFilter.type = 'lowpass';
    windFilter.frequency.value = 420;
    windFilter.Q.value = 0.4;
    const windGain = ctx.createGain();
    windGain.gain.value = 0.0001;
    windSrc.connect(windFilter);
    windFilter.connect(windGain);
    windGain.connect(master);
    windSrc.start();

    const windLfo = ctx.createOscillator();
    windLfo.frequency.value = 0.07;
    const windLfoGain = ctx.createGain();
    windLfoGain.gain.value = 170;
    windLfo.connect(windLfoGain);
    windLfoGain.connect(windFilter.frequency);
    windLfo.start();

    const windLfo2 = ctx.createOscillator();
    windLfo2.frequency.value = 0.11;
    const windLfo2Gain = ctx.createGain();
    windLfo2Gain.gain.value = 0.18;
    windLfo2.connect(windLfo2Gain);
    windLfo2Gain.connect(windGain.gain);
    windLfo2.start();

    // ---- soft air (both spaces, like a distant sea of clouds) ----
    const airSrc = ctx.createBufferSource();
    airSrc.buffer = noiseBuffer;
    airSrc.loop = true;
    airSrc.playbackRate.value = 1.37;
    const airFilter = ctx.createBiquadFilter();
    airFilter.type = 'bandpass';
    airFilter.frequency.value = 620;
    airFilter.Q.value = 0.5;
    const airGain = ctx.createGain();
    airGain.gain.value = 0.0001;
    airSrc.connect(airFilter);
    airFilter.connect(airGain);
    airGain.connect(master);
    airSrc.start();

    // ---- room hum (interior) ----
    const humGain = ctx.createGain();
    humGain.gain.value = 0.0001;
    humGain.connect(master);
    [58, 116, 174].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.value = freq;
      const g = ctx.createGain();
      g.gain.value = [0.5, 0.22, 0.08][i];
      osc.connect(g);
      g.connect(humGain);
      osc.start();
    });
    const fanSrc = ctx.createBufferSource();
    fanSrc.buffer = noiseBuffer;
    fanSrc.loop = true;
    const fanFilter = ctx.createBiquadFilter();
    fanFilter.type = 'bandpass';
    fanFilter.frequency.value = 300;
    fanFilter.Q.value = 0.8;
    const fanGain = ctx.createGain();
    fanGain.gain.value = 0.32;
    fanSrc.connect(fanFilter);
    fanFilter.connect(fanGain);
    fanGain.connect(humGain);
    fanSrc.start();

    // ---- chime bus (music-box notes with a soft echo) ----
    const chimeGain = ctx.createGain();
    chimeGain.gain.value = 0.5;
    const delay = ctx.createDelay(1.5);
    delay.delayTime.value = 0.42;
    const feedback = ctx.createGain();
    feedback.gain.value = 0.32;
    const wet = ctx.createGain();
    wet.gain.value = 0.35;
    chimeGain.connect(master);
    chimeGain.connect(delay);
    delay.connect(feedback);
    feedback.connect(delay);
    delay.connect(wet);
    wet.connect(master);

    nodes = { windGain, airGain, humGain, chimeGain, windFilter };
    applySpace(0.05);
    return true;
  }

  function applySpace(immediate = 0.8) {
    if (!ctx) return;
    const outside = space === 'exterior';
    setTarget(nodes.windGain.gain, outside ? 0.5 : 0.035, ctx, immediate);
    setTarget(nodes.airGain.gain, outside ? 0.12 : 0.05, ctx, immediate);
    setTarget(nodes.humGain.gain, outside ? 0.02 : 0.2, ctx, immediate);
    setTarget(nodes.chimeGain.gain, outside ? 0.42 : 0.3, ctx, immediate);
  }

  // ---- scheduled one-shots --------------------------------------------------
  const CHIMES = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];

  function playChime() {
    if (!ctx || !enabled || ctx.state !== 'running') return;
    const notes = Math.random() > 0.6 ? 2 : 1;
    for (let n = 0; n < notes; n++) {
      const when = ctx.currentTime + n * (0.28 + Math.random() * 0.22);
      const freq = CHIMES[Math.floor(Math.random() * CHIMES.length)] * (Math.random() > 0.75 ? 0.5 : 1);
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.value = freq;
      const osc2 = ctx.createOscillator();
      osc2.type = 'triangle';
      osc2.frequency.value = freq * 2.01;
      const g = ctx.createGain();
      const g2 = ctx.createGain();
      g.gain.setValueAtTime(0.0001, when);
      g.gain.exponentialRampToValueAtTime(0.11, when + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, when + 2.4);
      g2.gain.setValueAtTime(0.0001, when);
      g2.gain.exponentialRampToValueAtTime(0.025, when + 0.01);
      g2.gain.exponentialRampToValueAtTime(0.0001, when + 1.1);
      osc.connect(g);
      osc2.connect(g2);
      g.connect(nodes.chimeGain);
      g2.connect(nodes.chimeGain);
      osc.start(when);
      osc2.start(when);
      osc.stop(when + 2.6);
      osc2.stop(when + 1.3);
    }
  }

  function playBird() {
    if (!ctx || !enabled || ctx.state !== 'running' || space !== 'exterior') return;
    const base = 2300 + Math.random() * 1500;
    const chirps = 2 + Math.floor(Math.random() * 3);
    const start = ctx.currentTime + 0.05;
    for (let i = 0; i < chirps; i++) {
      const when = start + i * (0.11 + Math.random() * 0.05);
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(base * (0.92 + Math.random() * 0.12), when);
      osc.frequency.exponentialRampToValueAtTime(base * (1.2 + Math.random() * 0.25), when + 0.05);
      osc.frequency.exponentialRampToValueAtTime(base * 0.95, when + 0.1);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, when);
      g.gain.exponentialRampToValueAtTime(0.032, when + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, when + 0.12);
      const pan = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
      if (pan) pan.pan.value = Math.random() * 1.6 - 0.8;
      osc.connect(g);
      if (pan) { g.connect(pan); pan.connect(master); } else { g.connect(master); }
      osc.start(when);
      osc.stop(when + 0.16);
    }
  }

  function scheduleLoops() {
    clearTimers();
    const chimeTick = () => {
      playChime();
      timers.push(window.setTimeout(chimeTick, 5200 + Math.random() * 6500));
    };
    const birdTick = () => {
      playBird();
      timers.push(window.setTimeout(birdTick, 2600 + Math.random() * 5200));
    };
    timers.push(window.setTimeout(chimeTick, 1800));
    timers.push(window.setTimeout(birdTick, 2200));
  }

  function clearTimers() {
    timers.forEach((id) => window.clearTimeout(id));
    timers = [];
  }

  async function setEnabled(on) {
    const want = !!on;
    if (want && !build()) {
      return { ok: false, reason: 'unsupported' };
    }
    enabled = want;
    if (!ctx) return { ok: false, reason: 'unsupported' };

    if (want) {
      try {
        await ctx.resume();
      } catch (e) { /* handled below */ }
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setTargetAtTime(0.85, ctx.currentTime, 0.35);
      scheduleLoops();
      if (ctx.state !== 'running') {
        return { ok: false, reason: 'suspended' };
      }
      return { ok: true };
    }

    clearTimers();
    master.gain.cancelScheduledValues(ctx.currentTime);
    master.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.2);
    return { ok: true };
  }

  function setSpace(next) {
    space = next === 'interior' ? 'interior' : 'exterior';
    applySpace(1.1);
  }

  function dispose() {
    clearTimers();
    if (ctx) {
      try { ctx.close(); } catch (e) { /* noop */ }
    }
    ctx = null;
    enabled = false;
  }

  return {
    supported,
    setEnabled,
    setSpace,
    dispose,
    get enabled() { return enabled; },
    get state() { return ctx ? ctx.state : 'none'; },
  };
}
