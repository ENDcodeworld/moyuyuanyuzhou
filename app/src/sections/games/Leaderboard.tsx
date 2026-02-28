import { useEffect } from 'react';
import { useLeaderboard } from '@/hooks/useLeaderboard';
import { Trophy, Medal, Award, Star, TrendingUp } from 'lucide-react';

interface LeaderboardProps {
  onBack: () => void;
}

const rankIcons = [Trophy, Medal, Award, Star, TrendingUp];
const rankColors = ['#fbbf24', '#c0c0c0', '#cd7f32', '#58a6ff', '#8b949e'];

export function Leaderboard({ onBack }: LeaderboardProps) {
  const { leaderboard, isLoaded } = useLeaderboard();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'b' || e.key === 'B' || e.key === 'Escape') {
        onBack();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onBack]);

  if (!isLoaded) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <div 
            className="w-8 h-8 border-2 border-t-transparent rounded-full animate-spin mx-auto mb-4"
            style={{ borderColor: '#fbbf24', borderTopColor: 'transparent' }}
          />
          <p style={{ color: '#8b949e' }}>加载排行榜...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center py-4">
      {/* Header */}
      <div className="text-center mb-6">
        <Trophy size={48} style={{ color: '#fbbf24' }} className="mx-auto mb-3" />
        <h2 
          className="text-xl font-bold"
          style={{ color: '#fbbf24', fontFamily: 'monospace' }}
        >
          🏆 年度生产力贡献榜 🏆
        </h2>
        <p className="text-xs mt-1" style={{ color: '#8b949e' }}>
          全公司摸鱼效率排名
        </p>
      </div>

      {/* Leaderboard Table */}
      <div 
        className="w-full max-w-md rounded-lg overflow-hidden"
        style={{ border: '1px solid #30363d' }}
      >
        {/* Table Header */}
        <div 
          className="flex items-center px-4 py-2 text-xs font-semibold"
          style={{ background: '#21262d', color: '#8b949e' }}
        >
          <div className="w-16 text-center">排名</div>
          <div className="flex-1">用户名</div>
          <div className="w-24 text-right">生产力指数</div>
        </div>

        {/* Table Rows */}
        {leaderboard.map((entry, index) => {
          const Icon = rankIcons[Math.min(index, rankIcons.length - 1)];
          const color = rankColors[Math.min(index, rankColors.length - 1)];
          
          return (
            <div
              key={entry.rank}
              className="flex items-center px-4 py-3 transition-colors hover:bg-white/5"
              style={{
                background: index % 2 === 0 ? '#0d1117' : '#161b22',
                borderTop: '1px solid #21262d',
              }}
            >
              {/* Rank */}
              <div className="w-16 flex items-center justify-center gap-1">
                {index < 3 ? (
                  <span className="text-lg">
                    {index === 0 ? '🥇' : index === 1 ? '🥈' : '🥉'}
                  </span>
                ) : (
                  <>
                    <Icon size={14} style={{ color }} />
                    <span style={{ color }}>{entry.rank}</span>
                  </>
                )}
              </div>

              {/* Username */}
              <div 
                className="flex-1 font-medium"
                style={{ color: index < 3 ? color : '#c9d1d9' }}
              >
                {entry.username}
                <span 
                  className="ml-2 text-[10px] px-1.5 py-0.5 rounded"
                  style={{ 
                    background: entry.game === 'snake' ? 'rgba(74, 222, 128, 0.2)' : 'rgba(34, 211, 238, 0.2)',
                    color: entry.game === 'snake' ? '#4ade80' : '#22d3ee',
                  }}
                >
                  {entry.game === 'snake' ? '数据蛇' : '模块方块'}
                </span>
              </div>

              {/* Score */}
              <div 
                className="w-24 text-right font-bold"
                style={{ color: index < 3 ? color : '#c9d1d9' }}
              >
                {entry.score.toLocaleString()}
              </div>
            </div>
          );
        })}
      </div>

      {/* Formula */}
      <div 
        className="mt-4 px-4 py-2 rounded-lg text-xs"
        style={{ background: 'rgba(251, 191, 36, 0.1)', border: '1px solid rgba(251, 191, 36, 0.3)' }}
      >
        <span style={{ color: '#8b949e' }}>💡 提示：</span>
        <span style={{ color: '#fbbf24' }}>
          生产力指数 = 游戏分数 × 摸鱼系数
        </span>
      </div>

      {/* Your Stats */}
      <div 
        className="mt-4 w-full max-w-md p-4 rounded-lg"
        style={{ background: '#161b22', border: '1px solid #30363d' }}
      >
        <div className="text-xs font-semibold mb-2" style={{ color: '#8b949e' }}>
          你的统计
        </div>
        <div className="flex justify-between text-sm">
          <span style={{ color: '#c9d1d9' }}>最高数据蛇分数:</span>
          <span style={{ color: '#4ade80' }}>
            {leaderboard.filter(e => e.game === 'snake')[0]?.score || 0}
          </span>
        </div>
        <div className="flex justify-between text-sm mt-1">
          <span style={{ color: '#c9d1d9' }}>最高模块方块分数:</span>
          <span style={{ color: '#22d3ee' }}>
            {leaderboard.filter(e => e.game === 'tetris')[0]?.score || 0}
          </span>
        </div>
      </div>

      {/* Back Button */}
      <button
        onClick={onBack}
        className="mt-6 px-6 py-2 rounded-lg text-sm font-semibold transition-colors hover:bg-white/10"
        style={{ color: '#8b949e', border: '1px solid #30363d' }}
      >
        [B] 返回菜单
      </button>
    </div>
  );
}
