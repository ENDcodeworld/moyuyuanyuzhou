import { useState, useCallback, useRef, useEffect } from 'react';
import type { Tetromino, TetrominoType, TetrisState } from '@/types';

const BOARD_WIDTH = 10;
const BOARD_HEIGHT = 20;

const TETROMINOES: Record<TetrominoType, number[][]> = {
  I: [
    [0, 0, 0, 0],
    [1, 1, 1, 1],
    [0, 0, 0, 0],
    [0, 0, 0, 0],
  ],
  O: [
    [1, 1],
    [1, 1],
  ],
  T: [
    [0, 1, 0],
    [1, 1, 1],
    [0, 0, 0],
  ],
  L: [
    [0, 0, 1],
    [1, 1, 1],
    [0, 0, 0],
  ],
  J: [
    [1, 0, 0],
    [1, 1, 1],
    [0, 0, 0],
  ],
  S: [
    [0, 1, 1],
    [1, 1, 0],
    [0, 0, 0],
  ],
  Z: [
    [1, 1, 0],
    [0, 1, 1],
    [0, 0, 0],
  ],
};

const TETROMINO_COLORS: Record<TetrominoType, string> = {
  I: 'module-i',
  O: 'module-o',
  T: 'module-t',
  L: 'module-l',
  J: 'module-j',
  S: 'module-s',
  Z: 'module-z',
};

const INITIAL_SPEED = 800;

export function useTetrisGame(
  onGameOver: (score: number) => void,
  onLineClear: () => void
) {
  const createEmptyBoard = useCallback((): (string | null)[][] => {
    return Array(BOARD_HEIGHT).fill(null).map(() => Array(BOARD_WIDTH).fill(null));
  }, []);

  const getRandomPiece = useCallback((): TetrominoType => {
    const pieces: TetrominoType[] = ['I', 'O', 'T', 'L', 'J', 'S', 'Z'];
    return pieces[Math.floor(Math.random() * pieces.length)];
  }, []);

  const createPiece = useCallback((type: TetrominoType): Tetromino => {
    return {
      type,
      shape: TETROMINOES[type],
      position: { x: Math.floor(BOARD_WIDTH / 2) - Math.floor(TETROMINOES[type][0].length / 2), y: 0 },
      color: TETROMINO_COLORS[type],
    };
  }, []);

  const [state, setState] = useState<TetrisState>({
    board: createEmptyBoard(),
    currentPiece: null,
    nextPiece: null,
    score: 0,
    lines: 0,
    level: 1,
    gameOver: false,
    isPaused: false,
  });

  const gameLoopRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const speedRef = useRef(INITIAL_SPEED);

  const isValidMove = useCallback((piece: Tetromino, newX: number, newY: number, newShape?: number[][]): boolean => {
    const shape = newShape || piece.shape;
    
    for (let y = 0; y < shape.length; y++) {
      for (let x = 0; x < shape[y].length; x++) {
        if (shape[y][x]) {
          const boardX = newX + x;
          const boardY = newY + y;
          
          if (
            boardX < 0 ||
            boardX >= BOARD_WIDTH ||
            boardY >= BOARD_HEIGHT
          ) {
            return false;
          }
          
          if (boardY >= 0 && state.board[boardY][boardX]) {
            return false;
          }
        }
      }
    }
    
    return true;
  }, [state.board]);

  const placePiece = useCallback(() => {
    setState(prev => {
      if (!prev.currentPiece) return prev;

      const newBoard = prev.board.map(row => [...row]);
      const { shape, position, color } = prev.currentPiece;

      for (let y = 0; y < shape.length; y++) {
        for (let x = 0; x < shape[y].length; x++) {
          if (shape[y][x]) {
            const boardY = position.y + y;
            const boardX = position.x + x;
            if (boardY >= 0) {
              newBoard[boardY][boardX] = color;
            }
          }
        }
      }

      // Check for completed lines
      let linesCleared = 0;
      for (let y = BOARD_HEIGHT - 1; y >= 0; y--) {
        if (newBoard[y].every(cell => cell !== null)) {
          newBoard.splice(y, 1);
          newBoard.unshift(Array(BOARD_WIDTH).fill(null));
          linesCleared++;
          y++;
        }
      }

      if (linesCleared > 0) {
        onLineClear();
      }

      const newScore = prev.score + linesCleared * 100 * prev.level;
      const newLines = prev.lines + linesCleared;
      const newLevel = Math.floor(newLines / 10) + 1;
      
      speedRef.current = Math.max(100, INITIAL_SPEED - (newLevel - 1) * 80);

      // Create new piece
      const nextPieceType = prev.nextPiece || getRandomPiece();
      const newPiece = createPiece(nextPieceType);
      
      // Check game over
      if (!isValidMove(newPiece, newPiece.position.x, newPiece.position.y)) {
        onGameOver(newScore);
        return { ...prev, gameOver: true };
      }

      return {
        ...prev,
        board: newBoard,
        currentPiece: newPiece,
        nextPiece: getRandomPiece(),
        score: newScore,
        lines: newLines,
        level: newLevel,
      };
    });
  }, [createPiece, getRandomPiece, isValidMove, onGameOver, onLineClear]);

  const movePiece = useCallback((dx: number, dy: number) => {
    setState(prev => {
      if (!prev.currentPiece || prev.gameOver || prev.isPaused) return prev;

      const newX = prev.currentPiece.position.x + dx;
      const newY = prev.currentPiece.position.y + dy;

      if (isValidMove(prev.currentPiece, newX, newY)) {
        return {
          ...prev,
          currentPiece: {
            ...prev.currentPiece,
            position: { x: newX, y: newY },
          },
        };
      } else if (dy > 0) {
        // Piece hit bottom, place it
        placePiece();
      }

      return prev;
    });
  }, [isValidMove, placePiece]);

  const rotatePiece = useCallback(() => {
    setState(prev => {
      if (!prev.currentPiece || prev.gameOver || prev.isPaused) return prev;

      const { shape, position } = prev.currentPiece;
      const newShape = shape[0].map((_, i) => shape.map(row => row[i]).reverse());

      if (isValidMove(prev.currentPiece, position.x, position.y, newShape)) {
        return {
          ...prev,
          currentPiece: {
            ...prev.currentPiece,
            shape: newShape,
          },
        };
      }

      return prev;
    });
  }, [isValidMove]);

  const dropPiece = useCallback(() => {
    setState(prev => {
      if (!prev.currentPiece || prev.gameOver || prev.isPaused) return prev;

      let newY = prev.currentPiece.position.y;
      while (isValidMove(prev.currentPiece, prev.currentPiece.position.x, newY + 1)) {
        newY++;
      }

      return {
        ...prev,
        currentPiece: {
          ...prev.currentPiece,
          position: { ...prev.currentPiece.position, y: newY },
        },
      };
    });
  }, [isValidMove]);

  const startGame = useCallback(() => {
    speedRef.current = INITIAL_SPEED;
    const firstPiece = createPiece(getRandomPiece());
    setState({
      board: createEmptyBoard(),
      currentPiece: firstPiece,
      nextPiece: getRandomPiece(),
      score: 0,
      lines: 0,
      level: 1,
      gameOver: false,
      isPaused: false,
    });
  }, [createPiece, getRandomPiece, createEmptyBoard]);

  const pauseGame = useCallback(() => {
    setState(prev => ({ ...prev, isPaused: !prev.isPaused }));
  }, []);

  // Game loop
  useEffect(() => {
    if (!state.gameOver && !state.isPaused && state.currentPiece) {
      gameLoopRef.current = setInterval(() => {
        movePiece(0, 1);
      }, speedRef.current);
    }

    return () => {
      if (gameLoopRef.current) {
        clearInterval(gameLoopRef.current);
      }
    };
  }, [movePiece, state.gameOver, state.isPaused, state.currentPiece]);

  return {
    state,
    boardSize: { width: BOARD_WIDTH, height: BOARD_HEIGHT },
    startGame,
    pauseGame,
    movePiece,
    rotatePiece,
    dropPiece,
  };
}
