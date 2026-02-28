import { useCallback, useRef, useEffect } from 'react';
import type { SoundType } from '@/types';

// Generate keyboard typing sound using Web Audio API
function createTypingSound(audioContext: AudioContext): void {
  const oscillator = audioContext.createOscillator();
  const gainNode = audioContext.createGain();
  
  oscillator.connect(gainNode);
  gainNode.connect(audioContext.destination);
  
  oscillator.frequency.value = 800 + Math.random() * 400;
  oscillator.type = 'sine';
  
  gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.05);
  
  oscillator.start(audioContext.currentTime);
  oscillator.stop(audioContext.currentTime + 0.05);
}

// Generate printer sound
function createPrinterSound(audioContext: AudioContext): void {
  const bufferSize = audioContext.sampleRate * 0.1;
  const buffer = audioContext.createBuffer(1, bufferSize, audioContext.sampleRate);
  const data = buffer.getChannelData(0);
  
  for (let i = 0; i < bufferSize; i++) {
    data[i] = (Math.random() * 2 - 1) * 0.1;
  }
  
  const noise = audioContext.createBufferSource();
  noise.buffer = buffer;
  
  const filter = audioContext.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = 1000;
  
  const gainNode = audioContext.createGain();
  gainNode.gain.setValueAtTime(0.05, audioContext.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
  
  noise.connect(filter);
  filter.connect(gainNode);
  gainNode.connect(audioContext.destination);
  
  noise.start();
}

// Generate game beep
function createBeep(audioContext: AudioContext, frequency: number, duration: number): void {
  const oscillator = audioContext.createOscillator();
  const gainNode = audioContext.createGain();
  
  oscillator.connect(gainNode);
  gainNode.connect(audioContext.destination);
  
  oscillator.frequency.value = frequency;
  oscillator.type = 'square';
  
  gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration);
  
  oscillator.start(audioContext.currentTime);
  oscillator.stop(audioContext.currentTime + duration);
}

export function useSound(isMuted: boolean) {
  const audioContextRef = useRef<AudioContext | null>(null);
  const bgmIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
    }
    return () => {
      if (bgmIntervalRef.current) {
        clearInterval(bgmIntervalRef.current);
      }
    };
  }, []);

  const playSound = useCallback((type: SoundType) => {
    if (isMuted || !audioContextRef.current) return;

    const ctx = audioContextRef.current;
    
    // Resume context if suspended
    if (ctx.state === 'suspended') {
      ctx.resume();
    }

    switch (type) {
      case 'keydown':
      case 'keyup':
        createTypingSound(ctx);
        break;
      case 'mouseclick':
        createBeep(ctx, 600, 0.03);
        break;
      case 'printer':
        createPrinterSound(ctx);
        break;
      case 'gameStart':
        createBeep(ctx, 880, 0.1);
        setTimeout(() => createBeep(ctx, 1100, 0.1), 100);
        break;
      case 'gameOver':
        createBeep(ctx, 440, 0.2);
        setTimeout(() => createBeep(ctx, 330, 0.3), 200);
        break;
      case 'score':
        createBeep(ctx, 1320, 0.05);
        break;
      default:
        break;
    }
  }, [isMuted]);

  const startBGM = useCallback(() => {
    if (isMuted || !audioContextRef.current) return;
    
    // Simple arpeggio pattern
    const notes = [440, 554, 659, 880, 659, 554];
    let noteIndex = 0;
    
    if (bgmIntervalRef.current) {
      clearInterval(bgmIntervalRef.current);
    }
    
    bgmIntervalRef.current = setInterval(() => {
      if (!isMuted && audioContextRef.current) {
        createBeep(audioContextRef.current, notes[noteIndex], 0.08);
        noteIndex = (noteIndex + 1) % notes.length;
      }
    }, 150);
  }, [isMuted]);

  const stopBGM = useCallback(() => {
    if (bgmIntervalRef.current) {
      clearInterval(bgmIntervalRef.current);
      bgmIntervalRef.current = null;
    }
  }, []);

  return { playSound, startBGM, stopBGM };
}
