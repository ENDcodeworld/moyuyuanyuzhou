// Game Mode Types
export type GameMode = 'work' | 'game' | 'coffee';
export type ActiveGame = 'menu' | 'snake' | 'tetris' | 'leaderboard';

// Snake Game Types
export interface Position {
  x: number;
  y: number;
}

export interface SnakeState {
  body: Position[];
  direction: 'up' | 'down' | 'left' | 'right';
  food: Position;
  score: number;
  gameOver: boolean;
  isPaused: boolean;
}

// Tetris Game Types
export type TetrominoType = 'I' | 'O' | 'T' | 'L' | 'J' | 'S' | 'Z';

export interface Tetromino {
  type: TetrominoType;
  shape: number[][];
  position: { x: number; y: number };
  color: string;
}

export interface TetrisState {
  board: (string | null)[][];
  currentPiece: Tetromino | null;
  nextPiece: TetrominoType | null;
  score: number;
  lines: number;
  level: number;
  gameOver: boolean;
  isPaused: boolean;
}

// Leaderboard Types
export interface LeaderboardEntry {
  rank: number;
  username: string;
  score: number;
  game: 'snake' | 'tetris';
  date: string;
}

// Coffee Easter Egg
export interface CoffeeCup {
  id: number;
  x: number;
  y: number;
  rotation: number;
  scale: number;
}

export interface Particle {
  id: number;
  x: number;
  y: number;
  text: string;
  color: string;
}

// Sound Types
export type SoundType = 'keydown' | 'keyup' | 'mouseclick' | 'printer' | 'gameStart' | 'gameOver' | 'score' | 'bgm';

// File Tree Types
export interface FileNode {
  name: string;
  type: 'file' | 'folder';
  children?: FileNode[];
  isOpen?: boolean;
}

// Code Editor Types
export interface CodeLine {
  lineNumber: number;
  content: string;
  isHighlight?: boolean;
}

// Chart Data Types
export interface BarChartData {
  label: string;
  value: number;
  color: string;
}

export interface LineChartPoint {
  x: number;
  y: number;
}

// App State
export interface AppState {
  mode: GameMode;
  activeGame: ActiveGame;
  isMuted: boolean;
  showBossWarning: boolean;
  coffeeModeActive: boolean;
  loadingProgress: number;
}
