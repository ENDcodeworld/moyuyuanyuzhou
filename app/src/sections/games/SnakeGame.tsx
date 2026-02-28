import { useEffect, useCallback, useState } from 'react';
import { useSnakeGame } from '@/hooks/useSnakeGame';
import { useSound } from '@/hooks/useSound';
import { ArrowUp, ArrowDown, ArrowLeft, ArrowRight, RotateCcw, Pause, Play } from 'lucide-react';

interface SnakeGameProps {
  onBack: () => void;
  isMuted: boolean;
}

const CELL_SIZE = 20;
const GRID_WIDTH = 20;
const GRID_HEIGHT = 15;

export function SnakeGame({ onBack, isMuted }: SnakeGameProps) {
  const { playSound, startBGM, stopBGM } = useSound(isMuted);
  const [showGameOver, setShowGameOver] = useState(false);
  const [finalScore, setFinalScore] = useState(0);

  const handleGameOver = useCallback((score: number) => {
    setFinalScore(score);
    setShowGameOver(true);
    stopBGM();
    playSound('gameOver');
  }, [playSound, stopBGM]);

  const handleScore = useCallback(() => {
    playSound('score');
  }, [playSound]);

  const { state, startGame, pauseGame, changeDirection } = useSnakeGame(
    handleGameOver,
    handleScore
  );

  // Start BGM when game starts
  useEffect(() => {
    startBGM();
    return () => stopBGM();
  }, [startBGM, stopBGM]);

  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (state.gameOver) {
        if (e.key === 'r' || e.key === 'R') {
          setShowGameOver(false);
          startGame();
          startBGM();
        }
        return;
      }

      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          e.preventDefault();
          changeDirection('up');
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          e.preventDefault();
          changeDirection('down');
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          e.preventDefault();
          changeDirection('left');
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          e.preventDefault();
          changeDirection('right');
          break;
        case ' ':
          e.preventDefault();
          pauseGame();
          break;
        case 'Escape':
          onBack();
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [changeDirection, pauseGame, onBack, state.gameOver, startGame, startBGM]);

  // Render grid
  const renderGrid = () => {
    const grid = [];
    
    for (let y = 0; y < GRID_HEIGHT; y++) {
      for (let x = 0; x < GRID_WIDTH; x++) {
        const isSnake = state.body.some((segment) => 
          segment.x === x && segment.y === y
        );
        const isFood = state.food.x === x && state.food.y === y;
        const isHead = state.body[0].x === x && state.body[0].y === y;
        
        let cellClass = 'game-cell';
        let cellStyle: React.CSSProperties = {
          width: CELL_SIZE,
          height: CELL_SIZE,
        };
        
        if (isSnake) {
          cellClass += ' snake-bar';
          // Make head brighter
          if (isHead) {
            cellStyle.boxShadow = '0 0 8px #4ade80';
          }
        } else if (isFood) {
          cellClass += ' snake-food';
          cellStyle.borderRadius = '50%';
        }
        
        grid.push(
          <div
            key={`${x}-${y}`}
            className={cellClass}
            style={cellStyle}
          />
        );
      }
    }
    
    return grid;
  };

  return (
    <div className="flex flex-col items-center">
      {/* Header */}
      <div className="w-full flex items-center justify-between mb-4">
        <div>
          <h2 
            className="text-lg font-bold"
            style={{ color: '#4ade80', fontFamily: 'monospace' }}
          >
            数据蛇 (Data Snake)
          </h2>
          <p className="text-xs" style={{ color: '#8b949e' }}>
            收集数据点来增长你的图表
          </p>
        </div>
        
        <div className="flex items-center gap-4">
          {/* Score */}
          <div 
            className="px-4 py-2 rounded-lg"
            style={{ background: 'rgba(74, 222, 128, 0.1)', border: '1px solid rgba(74, 222, 128, 0.3)' }}
          >
            <span className="text-xs" style={{ color: '#8b949e' }}>数据量:</span>
            <span className="ml-2 text-lg font-bold" style={{ color: '#4ade80' }}>
              {state.score}
            </span>
          </div>
          
          {/* Controls */}
          <button
            onClick={pauseGame}
            className="p-2 rounded hover:bg-white/10 transition-colors"
            style={{ color: '#8b949e' }}
          >
            {state.isPaused ? <Play size={18} /> : <Pause size={18} />}
          </button>
          
          <button
            onClick={() => {
              setShowGameOver(false);
              startGame();
              startBGM();
            }}
            className="p-2 rounded hover:bg-white/10 transition-colors"
            style={{ color: '#8b949e' }}
          >
            <RotateCcw size={18} />
          </button>
        </div>
      </div>

      {/* Game Grid */}
      <div 
        className="relative"
        style={{
          display: 'grid',
          gridTemplateColumns: `repeat(${GRID_WIDTH}, ${CELL_SIZE}px)`,
          gridTemplateRows: `repeat(${GRID_HEIGHT}, ${CELL_SIZE}px)`,
          gap: '1px',
          background: '#30363d',
          padding: '1px',
          borderRadius: '4px',
        }}
      >
        {/* Axis Labels */}
        <div 
          className="absolute -left-8 top-1/2 -rotate-90 text-xs"
          style={{ color: '#6e7681' }}
        >
          ↑ Value
        </div>
        <div 
          className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs"
          style={{ color: '#6e7681' }}
        >
          Time →
        </div>
        
        {renderGrid()}
        
        {/* Pause Overlay */}
        {state.isPaused && !state.gameOver && (
          <div 
            className="absolute inset-0 flex items-center justify-center"
            style={{ background: 'rgba(0, 0, 0, 0.7)' }}
          >
            <div className="text-center">
              <Pause size={48} style={{ color: '#8b949e' }} className="mx-auto mb-2" />
              <p style={{ color: '#c9d1d9' }}>已暂停</p>
              <p className="text-xs mt-1" style={{ color: '#6e7681' }}>按空格键继续</p>
            </div>
          </div>
        )}
        
        {/* Game Over Overlay */}
        {showGameOver && (
          <div 
            className="absolute inset-0 flex items-center justify-center"
            style={{ background: 'rgba(0, 0, 0, 0.85)' }}
          >
            <div className="text-center p-6 rounded-lg" style={{ background: '#161b22', border: '2px solid #da3633' }}>
              <h3 className="text-xl font-bold mb-2" style={{ color: '#da3633' }}>
                数据溢出!
              </h3>
              <p className="text-sm mb-4" style={{ color: '#8b949e' }}>
                最大数据量: <span className="text-lg font-bold" style={{ color: '#4ade80' }}>{finalScore}</span>
              </p>
              <div className="flex gap-3 justify-center">
                <button
                  onClick={() => {
                    setShowGameOver(false);
                    startGame();
                    startBGM();
                  }}
                  className="px-4 py-2 rounded text-sm font-semibold transition-colors"
                  style={{ background: '#238636', color: '#fff' }}
                >
                  [R] 重试
                </button>
                <button
                  onClick={onBack}
                  className="px-4 py-2 rounded text-sm transition-colors hover:bg-white/10"
                  style={{ color: '#8b949e', border: '1px solid #30363d' }}
                >
                  [M] 菜单
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Controls Hint */}
      <div className="mt-4 flex items-center gap-6 text-xs" style={{ color: '#6e7681' }}>
        <div className="flex items-center gap-2">
          <span>移动:</span>
          <div className="flex gap-1">
            <kbd className="px-1.5 py-0.5 rounded bg-white/10"><ArrowUp size={12} /></kbd>
            <kbd className="px-1.5 py-0.5 rounded bg-white/10"><ArrowDown size={12} /></kbd>
            <kbd className="px-1.5 py-0.5 rounded bg-white/10"><ArrowLeft size={12} /></kbd>
            <kbd className="px-1.5 py-0.5 rounded bg-white/10"><ArrowRight size={12} /></kbd>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span>暂停:</span>
          <kbd className="px-1.5 py-0.5 rounded bg-white/10">Space</kbd>
        </div>
      </div>
    </div>
  );
}
