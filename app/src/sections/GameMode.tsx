import type { ActiveGame } from '@/types';
import { GameMenu } from './games/GameMenu';
import { SnakeGame } from './games/SnakeGame';
import { TetrisGame } from './games/TetrisGame';
import { Leaderboard } from './games/Leaderboard';

interface GameModeProps {
  activeGame: ActiveGame;
  onSelectGame: (game: ActiveGame) => void;
  onBackToWork: () => void;
  isMuted: boolean;
}

export function GameMode({ activeGame, onSelectGame, onBackToWork, isMuted }: GameModeProps) {
  return (
    <div 
      className="fixed inset-0 flex items-center justify-center z-50"
      style={{ background: 'rgba(0, 0, 0, 0.9)' }}
    >
      {/* Game Console Container */}
      <div 
        className="relative pixel-border"
        style={{
          background: '#1a1a2e',
          borderRadius: '8px',
          padding: '4px',
        }}
      >
        {/* Console Header */}
        <div 
          className="flex items-center justify-between px-4 py-2"
          style={{ 
            background: '#16213e',
            borderBottom: '2px solid #4ade80',
            borderRadius: '4px 4px 0 0'
          }}
        >
          <div className="flex items-center gap-2">
            <div 
              className="w-3 h-3 rounded-full animate-pulse"
              style={{ background: '#4ade80' }}
            />
            <span 
              className="text-sm font-bold"
              style={{ 
                color: '#4ade80',
                fontFamily: 'monospace',
                letterSpacing: '2px'
              }}
            >
              MOYU-OS v1.0
            </span>
          </div>
          <button
            onClick={onBackToWork}
            className="text-xs px-3 py-1 rounded hover:bg-white/10 transition-colors"
            style={{ color: '#8b949e' }}
          >
            [ESC] 返回工作
          </button>
        </div>

        {/* Game Screen */}
        <div 
          className="p-4"
          style={{ 
            background: '#0d1117',
            minWidth: '400px',
            minHeight: '400px'
          }}
        >
          {activeGame === 'menu' && (
            <GameMenu onSelectGame={onSelectGame} />
          )}
          {activeGame === 'snake' && (
            <SnakeGame 
              onBack={() => onSelectGame('menu')} 
              isMuted={isMuted}
            />
          )}
          {activeGame === 'tetris' && (
            <TetrisGame 
              onBack={() => onSelectGame('menu')} 
              isMuted={isMuted}
            />
          )}
          {activeGame === 'leaderboard' && (
            <Leaderboard onBack={() => onSelectGame('menu')} />
          )}
        </div>

        {/* Console Footer */}
        <div 
          className="px-4 py-2 text-center text-xs"
          style={{ 
            background: '#16213e',
            borderTop: '2px solid #4ade80',
            borderRadius: '0 0 4px 4px',
            color: '#8b949e'
          }}
        >
          按 Ctrl+S 切换工作/游戏模式 | 按 ESC 返回工作
        </div>
      </div>
    </div>
  );
}
