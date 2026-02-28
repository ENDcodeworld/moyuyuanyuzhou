import { useState, useCallback, useRef, useEffect } from 'react';
import type { Position, SnakeState } from '@/types';

const GRID_WIDTH = 20;
const GRID_HEIGHT = 15;
const INITIAL_SPEED = 150;

export function useSnakeGame(
  onGameOver: (score: number) => void,
  onScore: () => void
) {
  const [state, setState] = useState<SnakeState>({
    body: [{ x: 10, y: 7 }, { x: 9, y: 7 }, { x: 8, y: 7 }],
    direction: 'right',
    food: { x: 15, y: 7 },
    score: 0,
    gameOver: false,
    isPaused: false,
  });

  const directionRef = useRef(state.direction);
  const gameLoopRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const speedRef = useRef(INITIAL_SPEED);

  // Update direction ref when state changes
  useEffect(() => {
    directionRef.current = state.direction;
  }, [state.direction]);

  const generateFood = useCallback((snakeBody: Position[]): Position => {
    let newFood: Position;
    do {
      newFood = {
        x: Math.floor(Math.random() * GRID_WIDTH),
        y: Math.floor(Math.random() * GRID_HEIGHT),
      };
    } while (snakeBody.some(segment => segment.x === newFood.x && segment.y === newFood.y));
    return newFood;
  }, []);

  const moveSnake = useCallback(() => {
    setState(prev => {
      if (prev.gameOver || prev.isPaused) return prev;

      const head = prev.body[0];
      let newHead: Position;

      switch (directionRef.current) {
        case 'up':
          newHead = { x: head.x, y: head.y - 1 };
          break;
        case 'down':
          newHead = { x: head.x, y: head.y + 1 };
          break;
        case 'left':
          newHead = { x: head.x - 1, y: head.y };
          break;
        case 'right':
          newHead = { x: head.x + 1, y: head.y };
          break;
      }

      // Check wall collision
      if (
        newHead.x < 0 ||
        newHead.x >= GRID_WIDTH ||
        newHead.y < 0 ||
        newHead.y >= GRID_HEIGHT
      ) {
        onGameOver(prev.score);
        return { ...prev, gameOver: true };
      }

      // Check self collision
      if (prev.body.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
        onGameOver(prev.score);
        return { ...prev, gameOver: true };
      }

      const newBody = [newHead, ...prev.body];
      let newFood = prev.food;
      let newScore = prev.score;

      // Check food collision
      if (newHead.x === prev.food.x && newHead.y === prev.food.y) {
        newFood = generateFood(newBody);
        newScore += 10;
        onScore();
        // Increase speed slightly
        speedRef.current = Math.max(80, INITIAL_SPEED - newScore / 5);
      } else {
        newBody.pop();
      }

      return {
        ...prev,
        body: newBody,
        food: newFood,
        score: newScore,
      };
    });
  }, [generateFood, onGameOver, onScore]);

  const startGame = useCallback(() => {
    speedRef.current = INITIAL_SPEED;
    setState({
      body: [{ x: 10, y: 7 }, { x: 9, y: 7 }, { x: 8, y: 7 }],
      direction: 'right',
      food: generateFood([{ x: 10, y: 7 }, { x: 9, y: 7 }, { x: 8, y: 7 }]),
      score: 0,
      gameOver: false,
      isPaused: false,
    });
  }, [generateFood]);

  const pauseGame = useCallback(() => {
    setState(prev => ({ ...prev, isPaused: !prev.isPaused }));
  }, []);

  const changeDirection = useCallback((newDirection: 'up' | 'down' | 'left' | 'right') => {
    setState(prev => {
      // Prevent 180-degree turns
      const opposites: Record<string, string> = {
        up: 'down',
        down: 'up',
        left: 'right',
        right: 'left',
      };
      
      if (opposites[newDirection] === prev.direction) {
        return prev;
      }
      
      return { ...prev, direction: newDirection };
    });
  }, []);

  // Game loop
  useEffect(() => {
    if (!state.gameOver && !state.isPaused) {
      gameLoopRef.current = setInterval(moveSnake, speedRef.current);
    }
    
    return () => {
      if (gameLoopRef.current) {
        clearInterval(gameLoopRef.current);
      }
    };
  }, [moveSnake, state.gameOver, state.isPaused]);

  return {
    state,
    gridSize: { width: GRID_WIDTH, height: GRID_HEIGHT },
    startGame,
    pauseGame,
    changeDirection,
  };
}
