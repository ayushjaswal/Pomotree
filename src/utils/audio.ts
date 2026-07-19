const getAudioContext = () => {
  // @ts-ignore
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  return new AudioContext();
};

let audioCtx: AudioContext | null = null;

const resumeAudio = async () => {
  if (!audioCtx) audioCtx = getAudioContext();
  if (audioCtx.state === 'suspended') {
    await audioCtx.resume();
  }
};

export const playBell = async () => {
  await resumeAudio();
  if (!audioCtx) return;
  const osc1 = audioCtx.createOscillator();
  const osc2 = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  
  // Deep, resonant, and subtle low-pass bell (like a meditation bowl)
  osc1.type = 'sine';
  osc2.type = 'sine';
  osc1.frequency.value = 329.63; // E4 - lower, warmer pitch
  osc2.frequency.value = 331.00; // Slight detune for a natural, rich beating effect
  
  // Very soft gain with a smooth attack and long fade
  gain.gain.setValueAtTime(0, audioCtx.currentTime);
  gain.gain.linearRampToValueAtTime(0.15, audioCtx.currentTime + 0.1); 
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 5.0);
  
  osc1.connect(gain);
  osc2.connect(gain);
  gain.connect(audioCtx.destination);
  
  osc1.start();
  osc2.start();
  osc1.stop(audioCtx.currentTime + 5.0);
  osc2.stop(audioCtx.currentTime + 5.0);
};

export const playChime = async () => {
  await resumeAudio();
  if (!audioCtx) return;
  const osc1 = audioCtx.createOscillator();
  const osc2 = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  
  // Soft sine waves instead of triangle
  osc1.type = 'sine';
  osc2.type = 'sine';
  osc1.frequency.value = 523.25; // C5
  osc2.frequency.value = 659.25; // E5
  
  // Gentle attack and slow, soft decay
  gain.gain.setValueAtTime(0, audioCtx.currentTime);
  gain.gain.linearRampToValueAtTime(0.08, audioCtx.currentTime + 0.1);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 2.5);
  
  osc1.connect(gain);
  osc2.connect(gain);
  gain.connect(audioCtx.destination);
  
  osc1.start();
  osc2.start();
  osc1.stop(audioCtx.currentTime + 2.5);
  osc2.stop(audioCtx.currentTime + 2.5);
};

export const playTick = async () => {
  await resumeAudio();
  if (!audioCtx) return;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  
  // Extremely soft, muted sine wave click (like a distant wooden clock)
  osc.type = 'sine';
  osc.frequency.setValueAtTime(400, audioCtx.currentTime);
  
  gain.gain.setValueAtTime(0, audioCtx.currentTime);
  gain.gain.linearRampToValueAtTime(0.03, audioCtx.currentTime + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.08);
  
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  
  osc.start();
  osc.stop(audioCtx.currentTime + 0.08);
};
