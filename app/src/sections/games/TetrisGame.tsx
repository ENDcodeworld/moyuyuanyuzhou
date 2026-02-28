import { useEffect, useCallback, useState } from 'react';
import { useTetrisGame } from '@/hooks/useTetrisGame';
import { useSound } from '@/hooks/useSound';
import { RotateCcw, Pause, Play, ArrowDown, ArrowLeft, ArrowRight, RotateCw } from 'lucide-react';

interface TetrisGameProps {
  onBack: () => void;
  isMuted: boolean;
}

const CELL_SIZE = 22;
const BOARD_WIDTH = 10;
const BOARD_HEIGHT = 20;

const MODULE_NAMES: Record<string, string> = {
  'module-i': 'API',
  'module-o': 'Cache',
  'module-t': 'Auth',
  'module-l': 'Logger',
  'module-j': 'DB',
  'module-s': 'Queue',
  'module-z': 'Monitor',
};

export function TetrisGame({ onBack, isMuted }: TetrisGameProps) {
  const { playSound, startBGM, stopBGM } = useSound(isMuted);
  const [showGameOver, setShowGameOver] = useState(false);
  const [finalScore, setFinalScore] = useState(0);

  const handleGameOver = useCallback((score: number) => {
    setFinalScore(score);
    setShowGameOver(true);
    stopBGM();
    playSound('gameOver');
  }, [playSound, stopBGM]);

  const handleLineClear = useCallback(() => {
    playSound('score');
  }, [playSound]);

  const { state, startGame, pauseGame, movePiece, rotatePiece, dropPiece } = useTetrisGame(
    handleGameOver,
    handleLineClear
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
        case 'ArrowLeft':
        case 'a':
        case 'A':
          e.preventDefault();
          movePiece(-1, 0);
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          e.preventDefault();
          movePiece(1, 0);
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          e.preventDefault();
          movePiece(0, 1);
          break;
        case 'ArrowUp':
        case 'w':
        case 'W':
          e.preventDefault();
          rotatePiece();
          break;
        case ' ':
          e.preventDefault();
          dropPiece();
          break;
        case 'p':
        case 'P':
          pauseGame();
          break;
        case 'Escape':
          onBack();
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [movePiece, rotatePiece, dropPiece, pauseGame, onBack, state.gameOver, startGame, startBGM]);

  // Render board
  const renderBoard = () => {
    const cells = [];
    
    for (let y = 0; y < BOARD_HEIGHT; y++) {
      for (let x = 0; x < BOARD_WIDTH; x++) {
        let cellClass = 'game-cell';
        let cellContent = null;
        
        // Check if current piece occupies this cell
        let isPiece = false;
        let pieceClass = '';
        
        if (state.currentPiece) {
          const { shape, position, color } = state.currentPiece;
          const relativeX = x - position.x;
          const relativeY = y - position.y;
          
          if (
            relativeY >= 0 && 
            relativeY < shape.length && 
            relativeX >= 0 && 
            relativeX < shape[relativeY].length &&
            shape[relativeY][relativeX]
          ) {
            isPiece = true;
            pieceClass = color;
          }
        }
        
        // Get cell from board
        const boardCell = state.board[y][x];
        
        if (isPiece) {
          cellClass += ` ${pieceClass}`;
          cellContent = MODULE_NAMES[pieceClass]?.[0] || '';
        } else if (boardCell) {
          cellClass += ` ${boardCell}`;
          cellContent = MODULE_NAMES[boardCell]?.[0] || '';
        }
        
        cells.push(
          <div
            key={`${x}-${y}`}
            className={cellClass}
            style={{
              width: CELL_SIZE,
              height: CELL_SIZE,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '10px',
              fontWeight: 'bold',
              color: 'rgba(0,0,0,0.5)',
            }}
          >
            {cellContent}
          </div>
        );
      }
    }
    
    return cells;
  };

  // Render next piece preview
  const renderNextPiece = () => {
    if (!state.nextPiece) return null;
    
    const shape = {
      'I': [[0,0,0,0],[1,1,1,1],[0,0,0,0],[0,0,0,0]],
      'O': [[1,1],[1,1]],
      'T': [[0,1,0],[1,1,1],[0,0,0]],
      'L': [[0,0,1],[1,1,1],[0,0,0]],
      'J': [[1,0,0],[1,1,1],[0,0,0]],
      'S': [[0,1,1],[1,1,0],[0,0,0]],
      'Z': [[1,1,0],[0,1,1],[0,0,0]],
    }[state.nextPiece];
    
    const colorClass = {
      'I': 'module-i', 'O': 'module-o', 'T': 'module-t',
      'L': 'module-l', 'J': 'module-j', 'S': 'module-s', 'Z': 'module-z',
    }[state.nextPiece];
    
    return (
      <div 
        className="grid gap-px p-2 rounded"
        style={{ 
          background: '#21262d',
          gridTemplateColumns: `repeat(${shape[0].length}, 16px)`,
        }}
      >
        {shape.flat().map((cell, i) => (
          <div
            key={i}
            className={cell ? colorClass : ''}
            style={{ width: 16, height: 16 }}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="flex gap-6">
      {/* Game Board */}
      <div className="flex flex-col items-center">
        {/* Header */}
        <div className="w-full flex items-center justify-between mb-4">
          <div>
            <h2 
              className="text-lg font-bold"
              style={{ color: '#22d3ee', fontFamily: 'monospace' }}
            >
              模块方块 (Module Blocks)
            </h2>
            <p className="text-xs" style={{ color: '#8b949e' }}>
              部署模块完成项目
            </p>
          </div>
          
          <div className="flex items-center gap-2">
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

        {/* Board */}
        <div 
          className="relative"
          style={{
            display: 'grid',
            gridTemplateColumns: `repeat(${BOARD_WIDTH}, ${CELL_SIZE}px)`,
            gridTemplateRows: `repeat(${BOARD_HEIGHT}, ${CELL_SIZE}px)`,
            gap: '1px',
            background: '#30363d',
            padding: '1px',
            borderRadius: '4px',
          }}
        >
          {renderBoard()}
          
          {/* Pause Overlay */}
          {state.isPaused && !state.gameOver && (
            <div 
              className="absolute inset-0 flex items-center justify-center"
              style={{ background: 'rgba(0, 0, 0, 0.7)' }}
            >
              <div className="text-center">
                <Pause size={48} style={{ color: '#8b949e' }} className="mx-auto mb-2" />
                <p style={{ color: '#c9d1d9' }}>已暂停</p>
                <p className="text-xs mt-1" style={{ color: '#6e7681' }}>按 P 继续</p>
              </div>
            </div>
          )}
          
          {/* Game Over Overlay */}
          {showGameOver && (
            <div 
              className="absolute inset-0 flex items-center justify-center"
              style={{ background: 'rgba(0, 0, 0, 0.85)' }}
            >
              <div 
                className="text-center p-6 rounded-lg"
                style={{ background: '#161b22', border: '2px solid #da3633' }}
              >
                <h3 className="text-xl font-bold mb-2" style={{ color: '#da3633' }}>
                  项目延期!
                </h3>
                <p className="text-sm mb-2" style={{ color: '#8b949e' }}>
                  最终得分: <span className="text-lg font-bold" style={{ color: '#22d3ee' }}>{finalScore}</span>
                </p>
                <p className="text-xs mb-4" style={{ color: '#6e7681' }}>
                  完成行数: {state.lines} | 等级: {state.level}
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
      </div>

      {/* Side Panel */}
      <div className="w-32 flex flex-col gap-4">
        {/* Score */}
        <div 
          className="p-3 rounded-lg"
          style={{ background: 'rgba(34, 211, 238, 0.1)', border: '1px solid rgba(34, 211, 238, 0.3)' }}
        >
          <div className="text-xs mb-1" style={{ color: '#8b949e' }}>项目进度</div>
          <div className="text-xl font-bold" style={{ color: '#22d3ee' }}>
            {state.score}
          </div>
        </div>

        {/* Lines */}
        <div 
          className="p-3 rounded-lg"
          style={{ background: 'rgba(74, 222, 128, 0.1)', border: '1px solid rgba(74, 222, 128, 0.3)' }}
        >
          <div className="text-xs mb-1" style={{ color: '#8b949e' }}>完成模块</div>
          <div className="text-xl font-bold" style={{ color: '#4ade80' }}>
            {state.lines}
          </div>
        </div>

        {/* Level */}
        <div 
          className="p-3 rounded-lg"
          style={{ background: 'rgba(251, 191, 36, 0.1)', border: '1px solid rgba(251, 191, 36, 0.3)' }}
        >
          <div className="text-xs mb-1" style={{ color: '#8b949e' }}>项目等级</div>
          <div className="text-xl font-bold" style={{ color: '#fbbf24' }}>
            {state.level}
          </div>
        </div>

        {/* Next Piece */}
        <div>
          <div className="text-xs mb-2" style={{ color: '#8b949e' }}>下一个模块</div>
          {renderNextPiece()}
        </div>

        {/* Controls */}
        <div className="text-xs" style={{ color: '#6e7681' }}>
          <div className="flex items-center gap-1 mb-1">
            <ArrowLeft size={12} /><ArrowRight size={12} />
            <span>移动</span>
          </div>
          <div className="flex items-center gap-1 mb-1">
            <RotateCw size={12} />
            <span>旋转</span>
          </div>
          <div className="flex items-center gap-1 mb-1">
            <ArrowDown size={12} />
            <span>加速</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="px-1 bg-white/10 rounded">Space</span>
            <span>直接落下</span>
          </div>
        </div>
      </div>
    </div>
  );
}
