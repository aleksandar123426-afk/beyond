let ctx: AudioContext,
  audio: HTMLAudioElement,
  master: GainNode,
  filter: BiquadFilterNode,
  pulse: number;
export function fx(hz = 440, duration = 0.13, noise = false) {
  if (!ctx) return;
  const env = ctx.createGain(),
    t = ctx.currentTime;
  env.gain.setValueAtTime(0.0001, t);
  env.gain.exponentialRampToValueAtTime(
    noise ? 0.045 : hz < 80 ? 0.26 : 0.053,
    t + 0.018,
  );
  env.gain.exponentialRampToValueAtTime(0.0001, t + duration);
  env.connect(master);
  if (noise) {
    const b = ctx.createBuffer(
        1,
        Math.floor(duration * ctx.sampleRate),
        ctx.sampleRate,
      ),
      data = b.getChannelData(0);
    for (let k = 0; k < data.length; k++) data[k] = Math.random() * 2 - 1;
    const x = ctx.createBufferSource();
    x.buffer = b;
    x.connect(env);
    x.start();
  } else {
    const x = ctx.createOscillator();
    x.frequency.value = hz;
    x.frequency.exponentialRampToValueAtTime(hz * 0.72, t + duration);
    x.connect(env);
    x.start();
    x.stop(t + duration);
  }
}
export function audioState(on: boolean, v: number, s: number) {
  if (!on && !ctx) return;
  if (!ctx) {
    ctx = new AudioContext();
    master = ctx.createGain();
    master.connect(ctx.destination);
    audio = new Audio("/drift.m4a");
    audio.loop = true;
    audio.preservesPitch = false;
    filter = ctx.createBiquadFilter();
    ctx.createMediaElementSource(audio).connect(filter);
    filter.connect(master);
  }
  master.gain.setTargetAtTime(on ? v : 0, ctx.currentTime, 0.06);
  clearInterval(pulse);
  if (!on) {
    audio.pause();
    return;
  }
  void ctx.resume();
  audio.play().catch(() => {});
  audio.playbackRate = [
    1, 0.97, 1.04, 0.94, 0.62, 1.12, 0.82, 0.71, 1.06, 0.89,
  ][s];
  filter.frequency.setTargetAtTime(
    s === 7 ? 480 : s === 4 ? 720 : 11000,
    ctx.currentTime,
    0.33,
  );
  function signal() {
    if (s === 7 || s === 3 || s === 8) {
      fx(660, 0.5, true);
      if (s !== 7) fx(1130, 0.22);
    } else fx([66, 77, 83, 0, 43, 124, 55, 0, 0, 93][s], 4);
  }
  signal();
  pulse = window.setInterval(signal, 9000 + s * 500);
}
