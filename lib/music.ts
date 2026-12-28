/** Nhạc nền nhẹ cho lời chào: hợp âm ngân, tiếng đàn hộp nhạc và sóng biển, tạo ngay trong trình duyệt nên không cần tệp nhạc. */
const BAR = 5.6;
const LEVEL = 0.8;
// Tần số theo số phím đàn, 69 là nốt La 440 Hz
const hz = (key: number) => 440 * 2 ** ((key - 69) / 12);
const bars = [
  { pad: [48, 55, 64, 71], tune: [76, 79, 83, 79, 74, 79] },
  { pad: [45, 52, 60, 67], tune: [72, 76, 79, 76, 71, 76] },
  { pad: [41, 53, 57, 64], tune: [69, 72, 76, 72, 67, 72] },
  { pad: [43, 50, 59, 64], tune: [71, 74, 76, 74, 69, 74] },
];

function noise(ctx: BaseAudioContext, seconds: number, shape: (x: number) => number) {
  const buffer = ctx.createBuffer(2, Math.ceil(ctx.sampleRate * seconds), ctx.sampleRate);
  for (let c = 0; c < 2; c++) {
    const data = buffer.getChannelData(c);
    for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * shape(i / data.length);
  }
  return buffer;
}

/** Nối các nhạc cụ vào ctx; trả về hàm xếp lịch cho một ô nhịp. */
export function band(ctx: BaseAudioContext, out: AudioNode) {
  const hall = ctx.createConvolver();
  hall.buffer = noise(ctx, 2.6, (x) => (1 - x) ** 3);
  const wet = ctx.createGain();
  wet.gain.value = 0.5;
  hall.connect(wet).connect(out);
  const soft = ctx.createBiquadFilter();
  soft.type = "lowpass";
  soft.frequency.value = 900;
  soft.connect(out);
  soft.connect(hall);

  const sea = ctx.createBufferSource();
  sea.buffer = noise(ctx, 4, () => 1);
  sea.loop = true;
  const surf = ctx.createBiquadFilter();
  surf.type = "lowpass";
  surf.frequency.value = 480;
  const swell = ctx.createGain();
  swell.gain.value = 0.012;
  sea.connect(surf).connect(swell).connect(out);
  sea.start();

  const voice = (type: OscillatorType, freq: number, at: number, length: number, peak: number, attack: number, to: AudioNode, detune = 0, hold = 0) => {
    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    osc.detune.value = detune;
    env.gain.setValueAtTime(0.0001, at);
    env.gain.linearRampToValueAtTime(peak, at + attack);
    if (hold) env.gain.setValueAtTime(peak, at + hold).linearRampToValueAtTime(0, at + length);
    else env.gain.exponentialRampToValueAtTime(0.0001, at + length);
    osc.connect(env).connect(to);
    osc.start(at);
    osc.stop(at + length + 0.05);
  };
  return (n: number, at: number) => {
    const { pad, tune } = bars[n % bars.length];
    for (const key of pad) for (const d of [-5, 5]) voice("triangle", hz(key), at, BAR + 1.8, 0.02, 1.8, soft, d, BAR);
    tune.forEach((key, i) => {
      const t = at + 0.35 + (i * BAR) / tune.length;
      for (const to of [out, hall]) {
        voice("sine", hz(key), t, 1.9, 0.035, 0.012, to);
        voice("sine", hz(key) * 3, t, 0.5, 0.005, 0.008, to);
      }
    });
    swell.gain.linearRampToValueAtTime(0.03, at + BAR / 2);
    swell.gain.linearRampToValueAtTime(0.012, at + BAR);
  };
}
export const barLength = BAR;

let stop: (() => void) | null = null;
export function stopMusic() {
  stop?.();
  stop = null;
}

/** Gọi trong lúc người dùng bấm nút, vì trình duyệt chặn âm thanh tự phát. */
export function startMusic() {
  stopMusic();
  if (typeof AudioContext === "undefined") return;
  const ctx = new AudioContext();
  const master = ctx.createGain();
  master.gain.setValueAtTime(0, ctx.currentTime);
  master.gain.linearRampToValueAtTime(LEVEL, ctx.currentTime + 1.5);
  master.connect(ctx.destination);
  void ctx.resume().catch(() => {});
  const play = band(ctx, master);
  let n = 0;
  let at = ctx.currentTime + 0.1;
  const ahead = () => {
    while (at < ctx.currentTime + BAR) {
      play(n++, at);
      at += BAR;
    }
  };
  ahead();
  const timer = setInterval(ahead, 1000);
  stop = () => {
    clearInterval(timer);
    master.gain.cancelScheduledValues(ctx.currentTime);
    master.gain.setTargetAtTime(0, ctx.currentTime, 0.35);
    setTimeout(() => void ctx.close().catch(() => {}), 2000);
  };
}
