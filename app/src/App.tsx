import { useState, useEffect, useCallback } from 'react';
import { useGameState } from '@/hooks/useGameState';
import { useSound } from '@/hooks/useSound';
import { useCoffeeEasterEgg } from '@/hooks/useCoffeeEasterEgg';
import { TitleBar } from '@/sections/TitleBar';
import { Sidebar } from '@/sections/Sidebar';
import { CodeEditor } from '@/sections/CodeEditor';
import { StatusBar } from '@/sections/StatusBar';
import { DataPanel } from '@/sections/DataPanel';
import { GameMode } from '@/sections/GameMode';
import { CoffeeEasterEgg } from '@/sections/CoffeeEasterEgg';
import { BossWarning } from '@/sections/BossWarning';
import { LoadingScreen } from '@/sections/LoadingScreen';
import { Toaster } from '@/components/ui/sonner';
import { toast } from 'sonner';

function App() {
  const { state, setMode, setActiveGame, toggleMute, toggleMode } = useGameState();
  const { playSound } = useSound(state.isMuted);
  const [isLoading, setIsLoading] = useState(true);
  const [showWarning, setShowWarning] = useState(false);

  // Coffee easter egg
  const { 
    isActive: coffeeActive, 
    cups, 
    particles, 
    deactivate: deactivateCoffee, 
    handleCupClick 
  } = useCoffeeEasterEgg(
    () => {
      toast.success('☕ 咖啡模式已激活！点击咖啡杯获取灵感', {
        duration: 3000,
      });
    },
    () => {
      toast.info('返回工作状态');
    }
  );

  // Handle loading complete
  const handleLoadingComplete = useCallback(() => {
    setIsLoading(false);
    toast.success('Project Quantum 已加载', {
      description: '按 Ctrl+S 进入摸鱼模式',
      duration: 5000,
    });
  }, []);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Play typing sound for most keys
      if (e.key.length === 1 && !e.ctrlKey && !e.metaKey) {
        playSound('keydown');
      }

      // Ctrl+S - Toggle game mode
      if (e.ctrlKey && e.key === 's') {
        e.preventDefault();
        if (!coffeeActive) {
          toggleMode();
          if (state.mode === 'work') {
            toast.info('🎮 进入摸鱼模式', {
              description: '按 ESC 或 Ctrl+S 返回工作',
            });
          } else {
            toast.info('💼 返回工作状态');
          }
        }
      }

      // Ctrl+Shift+Z - Restore game (from warning)
      if (e.ctrlKey && e.shiftKey && e.key === 'Z') {
        e.preventDefault();
        if (state.mode === 'work') {
          setMode('game');
          toast.info('🎮 游戏已恢复');
        }
      }

      // ESC - Exit game mode or coffee mode
      if (e.key === 'Escape') {
        if (coffeeActive) {
          deactivateCoffee();
        } else if (state.mode === 'game') {
          setMode('work');
          setActiveGame('menu');
          toast.info('💼 返回工作状态');
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [state.mode, coffeeActive, toggleMode, setMode, setActiveGame, playSound, deactivateCoffee]);

  // Progress bar hover warning
  const handleProgressHover = useCallback((isHovering: boolean) => {
    setShowWarning(isHovering);
  }, []);

  // Don't show game mode if coffee mode is active
  const showGameMode = state.mode === 'game' && !coffeeActive;

  return (
    <div className="h-screen flex flex-col" style={{ background: '#0d1117' }}>
      {/* Loading Screen */}
      {isLoading && <LoadingScreen onComplete={handleLoadingComplete} />}

      {/* Coffee Easter Egg */}
      <CoffeeEasterEgg
        isActive={coffeeActive}
        cups={cups}
        particles={particles}
        onCupClick={handleCupClick}
        onDeactivate={deactivateCoffee}
      />

      {/* Game Mode */}
      {showGameMode && (
        <GameMode
          activeGame={state.activeGame}
          onSelectGame={setActiveGame}
          onBackToWork={() => {
            setMode('work');
            setActiveGame('menu');
          }}
          isMuted={state.isMuted}
        />
      )}

      {/* Boss Warning */}
      <BossWarning isVisible={showWarning} />

      {/* Main Work Interface */}
      <TitleBar isMuted={state.isMuted} onToggleMute={toggleMute} />
      
      <div className="flex-1 flex overflow-hidden">
        <Sidebar />
        <CodeEditor />
        <DataPanel />
      </div>
      
      <StatusBar onProgressHover={handleProgressHover} />

      {/* Toast notifications */}
      <Toaster 
        position="top-right"
        toastOptions={{
          style: {
            background: '#161b22',
            color: '#c9d1d9',
            border: '1px solid #30363d',
          },
        }}
      />
    </div>
  );
}

export default App;
