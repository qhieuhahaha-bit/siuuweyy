let ctx: AudioContext | null = null;
export const audio = () => (ctx ??= new AudioContext());
