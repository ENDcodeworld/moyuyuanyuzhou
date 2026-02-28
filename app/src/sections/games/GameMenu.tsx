import { useState, useEffect } from 'react';
import { BarChart3, LayoutGrid, Trophy, Gamepad2 } from 'lucide-react';
import type { ActiveGame } from '@/types';

interface GameMenuProps {
  onSelectGame: (game: ActiveGame) => void;
}

const menuItems = [
  { 
    id: 'snake' as ActiveGame, 
    label: '数据蛇 (Data Snake)',
    description: '伪装成柱状图的经典游戏',
    icon: BarChart3,
    color: '#4ade80'
  },
  { 
    id: 'tetris' as ActiveGame, 
    label: '模块方块 (Module Blocks)',
    description: '项目进度管理模拟器',
    icon: LayoutGrid,
    color: '#22d3ee'
  },
  { 
    id: 'leaderboard' as ActiveGame, 
    label: '生产力排行榜',
    description: '全公司摸鱼效率排名',
    icon: Trophy,
    color: '#fbbf24'
  },
];

export function GameMenu({ onSelectGame }: GameMenuProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case '1':
          onSelectGame('snake');
          break;
        case '2':
          onSelectGame('tetris');
          break;
        case '3':
          onSelectGame('leaderboard');
          break;
        case 'ArrowUp':
          setSelectedIndex(prev => (prev > 0 ? prev - 1 : menuItems.length - 1));
          break;
        case 'ArrowDown':
          setSelectedIndex(prev => (prev < menuItems.length - 1 ? prev + 1 : 0));
          break;
        case 'Enter':
          onSelectGame(menuItems[selectedIndex].id);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onSelectGame, selectedIndex]);

  return (
    <div className="flex flex-col items-center justify-center h-full py-8">
      {/* Logo */}
      <div className="mb-8 text-center">
        <div 
          className="text-6xl mb-4 inline-block"
          style={{ 
            animation: 'float 3s ease-in-out infinite'
          }}
        >
          <Gamepad2 size={64} style={{ color: '#4ade80' }} />
        </div>
        <h1 
          className="text-2xl font-bold mb-2"
          style={{ 
            color: '#4ade80',
            fontFamily: 'monospace',
            letterSpacing: '4px'
          }}
        >
          摸鱼元宇宙
        </h1>
        <p style={{ color: '#8b949e', fontSize: '12px' }}>
          v1.0.0 - 假装在工作
        </p>
      </div>

      {/* Menu Items */}
      <div className="w-full max-w-sm space-y-3">
        {menuItems.map((item, index) => {
          const Icon = item.icon;
          const isSelected = index === selectedIndex;
          
          return (
            <button
              key={item.id}
              onClick={() => onSelectGame(item.id)}
              className="w-full flex items-center gap-4 p-4 rounded-lg transition-all duration-200 text-left"
              style={{
                background: isSelected ? 'rgba(74, 222, 128, 0.2)' : 'rgba(33, 38, 45, 0.5)',
                border: `2px solid ${isSelected ? item.color : 'transparent'}`,
              }}
              onMouseEnter={() => setSelectedIndex(index)}
            >
              <div 
                className="w-10 h-10 rounded-lg flex items-center justify-center"
                style={{ background: `${item.color}20` }}
              >
                <Icon size={24} style={{ color: item.color }} />
              </div>
              
              <div className="flex-1">
                <div 
                  className="font-semibold mb-0.5 flex items-center gap-2"
                  style={{ color: isSelected ? item.color : '#c9d1d9' }}
                >
                  {isSelected && (
                    <span className="selection-indicator" style={{ color: item.color }}>
                      ▶
                    </span>
                  )}
                  [{index + 1}] {item.label}
                </div>
                <div style={{ color: '#8b949e', fontSize: '11px' }}>
                  {item.description}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Instructions */}
      <div 
        className="mt-8 text-center text-xs"
        style={{ color: '#6e7681' }}
      >
        <p>使用 ↑↓ 或数字键 1-3 选择，Enter 确认</p>
      </div>
    </div>
  );
}
