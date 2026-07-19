import { useState, useEffect, useRef } from 'react';
import { playAnnouncement, playChime, playTick } from '../utils/audio';

export type Mode = 'Work' | 'Break';

export const useTimer = (onComplete: (mode: Mode) => void) => {
  const [mode, setMode] = useState<Mode>('Work');
  const [duration, setDuration] = useState(25 * 60); // In seconds
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);
  
  // Track audio triggers to avoid playing multiple times
  const audioTriggered = useRef({ chime: false, ticks: new Set<number>() });

  useEffect(() => {
    let interval: number | null = null;

    if (isActive && timeLeft > 0) {
      interval = window.setInterval(() => {
        setTimeLeft((prev) => {
          const next = prev - 1;
          
          // Sound effect triggers
          if (next === 60 && !audioTriggered.current.chime) {
            playChime();
            audioTriggered.current.chime = true;
          }
          if (next <= 10 && next > 0 && !audioTriggered.current.ticks.has(next)) {
            playTick();
            audioTriggered.current.ticks.add(next);
          }
          if (next === 0) {
            playAnnouncement(mode);
          }
          
          return next;
        });
      }, 1000);
    } else if (isActive && timeLeft === 0) {
      setIsActive(false);
      onComplete(mode);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, timeLeft, mode, onComplete]);

  const toggle = () => setIsActive(!isActive);

  const reset = () => {
    setIsActive(false);
    setTimeLeft(duration);
    audioTriggered.current = { chime: false, ticks: new Set() };
  };

  const changeMode = (newMode: Mode, newDurationMinutes: number) => {
    setIsActive(false);
    setMode(newMode);
    const newDurSeconds = newDurationMinutes * 60;
    setDuration(newDurSeconds);
    setTimeLeft(newDurSeconds);
    audioTriggered.current = { chime: false, ticks: new Set() };
  };

  // 0 to 100
  const progress = duration > 0 ? ((duration - timeLeft) / duration) * 100 : 0;

  return {
    timeLeft,
    isActive,
    toggle,
    reset,
    mode,
    changeMode,
    progress,
    duration
  };
};
