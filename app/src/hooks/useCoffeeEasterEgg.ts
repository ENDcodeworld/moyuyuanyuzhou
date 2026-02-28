import { useState, useCallback, useEffect, useRef } from 'react';
import type { CoffeeCup, Particle } from '@/types';

const COFFEE_CODE = 'coffee';

export function useCoffeeEasterEgg(
  onActivate: () => void,
  onDeactivate: () => void
) {
  const [isActive, setIsActive] = useState(false);
  const [cups, setCups] = useState<CoffeeCup[]>([]);
  const [particles, setParticles] = useState<Particle[]>([]);
  const keyBufferRef = useRef('');
  const particleIdRef = useRef(0);

  // Generate random coffee cups
  const generateCups = useCallback((): CoffeeCup[] => {
    const newCups: CoffeeCup[] = [];
    const cupCount = 15;
    
    for (let i = 0; i < cupCount; i++) {
      newCups.push({
        id: i,
        x: Math.random() * 90 + 5, // 5% to 95% of screen width
        y: Math.random() * 80 + 10, // 10% to 90% of screen height
        rotation: Math.random() * 30 - 15, // -15 to 15 degrees
        scale: 0.8 + Math.random() * 0.4, // 0.8 to 1.2
      });
    }
    
    return newCups;
  }, []);

  // Handle key sequence detection
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isActive) {
        if (e.key === 'Escape') {
          deactivate();
        }
        return;
      }

      // Add key to buffer
      keyBufferRef.current += e.key.toLowerCase();
      
      // Keep only the last N characters where N is length of COFFEE_CODE
      if (keyBufferRef.current.length > COFFEE_CODE.length) {
        keyBufferRef.current = keyBufferRef.current.slice(-COFFEE_CODE.length);
      }
      
      // Check if code matches
      if (keyBufferRef.current === COFFEE_CODE) {
        activate();
        keyBufferRef.current = '';
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isActive]);

  const activate = useCallback(() => {
    setIsActive(true);
    setCups(generateCups());
    onActivate();
  }, [generateCups, onActivate]);

  const deactivate = useCallback(() => {
    setIsActive(false);
    setCups([]);
    setParticles([]);
    onDeactivate();
  }, [onDeactivate]);

  const handleCupClick = useCallback((cupId: number, x: number, y: number) => {
    // Create particles
    const newParticles: Particle[] = [];
    const particleCount = 5;
    
    for (let i = 0; i < particleCount; i++) {
      newParticles.push({
        id: particleIdRef.current++,
        x: x + (Math.random() - 0.5) * 40,
        y: y + (Math.random() - 0.5) * 20,
        text: ['灵感值+10', '☕', '✨', '💡', '🎯'][Math.floor(Math.random() * 5)],
        color: ['#fbbf24', '#f59e0b', '#fcd34d', '#fbbf24', '#fbbf24'][Math.floor(Math.random() * 5)],
      });
    }
    
    setParticles(prev => [...prev, ...newParticles]);
    
    // Remove particles after animation
    setTimeout(() => {
      setParticles(prev => prev.filter(p => !newParticles.find(np => np.id === p.id)));
    }, 800);

    // Animate cup
    setCups(prev => prev.map(cup => 
      cup.id === cupId 
        ? { ...cup, scale: 1.3, rotation: cup.rotation + 10 }
        : cup
    ));

    // Reset cup animation
    setTimeout(() => {
      setCups(prev => prev.map(cup => 
        cup.id === cupId 
          ? { ...cup, scale: 0.8 + Math.random() * 0.4, rotation: Math.random() * 30 - 15 }
          : cup
      ));
    }, 200);
  }, []);

  return {
    isActive,
    cups,
    particles,
    activate,
    deactivate,
    handleCupClick,
  };
}
