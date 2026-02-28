import { useState, useCallback } from 'react';
import type { GameMode, ActiveGame, AppState } from '@/types';

export function useGameState() {
  const [state, setState] = useState<AppState>({
    mode: 'work',
    activeGame: 'menu',
    isMuted: false,
    showBossWarning: false,
    coffeeModeActive: false,
    loadingProgress: 98,
  });

  const setMode = useCallback((mode: GameMode) => {
    setState(prev => ({ ...prev, mode }));
  }, []);

  const setActiveGame = useCallback((activeGame: ActiveGame) => {
    setState(prev => ({ ...prev, activeGame }));
  }, []);

  const toggleMute = useCallback(() => {
    setState(prev => ({ ...prev, isMuted: !prev.isMuted }));
  }, []);

  const showBossWarning = useCallback((show: boolean) => {
    setState(prev => ({ ...prev, showBossWarning: show }));
  }, []);

  const setCoffeeMode = useCallback((active: boolean) => {
    setState(prev => ({ ...prev, coffeeModeActive: active }));
  }, []);

  const toggleMode = useCallback(() => {
    setState(prev => ({
      ...prev,
      mode: prev.mode === 'work' ? 'game' : 'work',
    }));
  }, []);

  return {
    state,
    setMode,
    setActiveGame,
    toggleMute,
    showBossWarning,
    setCoffeeMode,
    toggleMode,
  };
}
