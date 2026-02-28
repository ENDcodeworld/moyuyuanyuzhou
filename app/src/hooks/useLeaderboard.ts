import { useState, useCallback, useEffect } from 'react';
import type { LeaderboardEntry } from '@/types';

const STORAGE_KEY = 'moyu-leaderboard';

// Default mock data
const DEFAULT_LEADERBOARD: LeaderboardEntry[] = [
  { rank: 1, username: '匿名用户_9527', score: 9999, game: 'snake', date: '2024-01-15' },
  { rank: 2, username: '代码艺术家', score: 8848, game: 'tetris', date: '2024-01-14' },
  { rank: 3, username: '摸鱼大师', score: 6666, game: 'snake', date: '2024-01-13' },
  { rank: 4, username: '加班侠', score: 5555, game: 'tetris', date: '2024-01-12' },
  { rank: 5, username: '咖啡依赖者', score: 4321, game: 'snake', date: '2024-01-11' },
  { rank: 6, username: 'Deadline战士', score: 3888, game: 'tetris', date: '2024-01-10' },
  { rank: 7, username: '午休哲学家', score: 2999, game: 'snake', date: '2024-01-09' },
  { rank: 8, username: '键盘钢琴家', score: 2468, game: 'tetris', date: '2024-01-08' },
];

export function useLeaderboard() {
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setLeaderboard(parsed);
      } catch {
        setLeaderboard(DEFAULT_LEADERBOARD);
      }
    } else {
      setLeaderboard(DEFAULT_LEADERBOARD);
    }
    setIsLoaded(true);
  }, []);

  // Save to localStorage when updated
  useEffect(() => {
    if (isLoaded && leaderboard.length > 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(leaderboard));
    }
  }, [leaderboard, isLoaded]);

  const addScore = useCallback((username: string, score: number, game: 'snake' | 'tetris') => {
    setLeaderboard(prev => {
      const newEntry: LeaderboardEntry = {
        rank: 0, // Will be calculated
        username,
        score,
        game,
        date: new Date().toISOString().split('T')[0],
      };

      const newLeaderboard = [...prev, newEntry]
        .sort((a, b) => b.score - a.score)
        .slice(0, 10)
        .map((entry, index) => ({ ...entry, rank: index + 1 }));

      return newLeaderboard;
    });
  }, []);

  const getHighScore = useCallback((game?: 'snake' | 'tetris'): number => {
    const filtered = game ? leaderboard.filter(e => e.game === game) : leaderboard;
    return filtered.length > 0 ? filtered[0].score : 0;
  }, [leaderboard]);

  const getUserRank = useCallback((username: string): number => {
    const entry = leaderboard.find(e => e.username === username);
    return entry ? entry.rank : -1;
  }, [leaderboard]);

  return {
    leaderboard,
    addScore,
    getHighScore,
    getUserRank,
    isLoaded,
  };
}
