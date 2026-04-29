import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, RotateCcw, Play, Pause } from 'lucide-react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [{ x: 10, y: 10 }, { x: 10, y: 11 }, { x: 10, y: 12 }];
const INITIAL_DIRECTION = { x: 0, y: -1 };
const SPEED = 150;

export default function SnakeGame() {
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [direction, setDirection] = useState(INITIAL_DIRECTION);
  const [food, setFood] = useState({ x: 5, y: 5 });
  const [isGameOver, setIsGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [isPaused, setIsPaused] = useState(true);
  const gameLoopRef = useRef<NodeJS.Timeout | null>(null);

  const generateFood = useCallback(() => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      // Ensure food doesn't spawn on snake
      if (!snake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
        break;
      }
    }
    setFood(newFood);
  }, [snake]);

  const moveSnake = useCallback(() => {
    if (isGameOver || isPaused) return;

    setSnake(prevSnake => {
      const head = prevSnake[0];
      const newHead = {
        x: (head.x + direction.x + GRID_SIZE) % GRID_SIZE,
        y: (head.y + direction.y + GRID_SIZE) % GRID_SIZE,
      };

      // Check collision with itself
      if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
        setIsGameOver(true);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      // Check if food is eaten
      if (newHead.x === food.x && newHead.y === food.y) {
        setScore(prev => prev + 10);
        generateFood();
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, isGameOver, isPaused, generateFood]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp':
          if (direction.y === 0) setDirection({ x: 0, y: -1 });
          break;
        case 'ArrowDown':
          if (direction.y === 0) setDirection({ x: 0, y: 1 });
          break;
        case 'ArrowLeft':
          if (direction.x === 0) setDirection({ x: -1, y: 0 });
          break;
        case 'ArrowRight':
          if (direction.x === 0) setDirection({ x: 1, y: 0 });
          break;
        case ' ':
          setIsPaused(prev => !prev);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  useEffect(() => {
    if (!isPaused && !isGameOver) {
      gameLoopRef.current = setInterval(moveSnake, SPEED);
    } else if (gameLoopRef.current) {
      clearInterval(gameLoopRef.current);
    }
    return () => {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    };
  }, [isPaused, isGameOver, moveSnake]);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setScore(0);
    setIsGameOver(false);
    setIsPaused(false);
    generateFood();
  };

  return (
    <div className="flex flex-col items-center justify-center p-4">
      <div className="mb-8 flex items-center justify-between w-full max-w-[400px] border-b-2 border-neon-cyan/20 pb-4">
        <div className="flex items-center gap-4">
          <Trophy className="text-neon-pink w-10 h-10 drop-shadow-[0_0_15px_#ff00ff]" />
          <div className="flex flex-col">
            <span className="text-[10px] font-pixel text-neon-cyan/50 uppercase">Score_Unit</span>
            <span 
              className="text-2xl font-pixel text-white tracking-widest leading-none glitch"
              data-text={score.toString().padStart(4, '0')}
            >
              {score.toString().padStart(4, '0')}
            </span>
          </div>
        </div>
        <button
          onClick={() => setIsPaused(!isPaused)}
          className="p-3 bg-neon-cyan/10 hover:bg-neon-cyan/20 border-2 border-neon-cyan transition-all fracture"
        >
          {isPaused ? <Play className="w-6 h-6 text-neon-cyan" /> : <Pause className="w-6 h-6 text-neon-pink" />}
        </button>
      </div>

      <div 
        className="relative bg-black border-4 border-neon-cyan shadow-[0_0_50px_rgba(0,255,255,0.2)]"
        style={{ width: GRID_SIZE * 20, height: GRID_SIZE * 20, clipPath: 'polygon(2% 0, 100% 0, 100% 98%, 98% 100%, 0 100%, 0 2%)' }}
      >
        {/* Grid Background */}
        <div className="absolute inset-0 grid grid-cols-20 grid-rows-20 opacity-20 pointer-events-none">
          {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => (
            <div key={i} className="border-[0.5px] border-neon-cyan/30" />
          ))}
        </div>

        {/* Snake */}
        {snake.map((segment, i) => (
          <motion.div
            key={i}
            initial={false}
            animate={{ x: segment.x * 20, y: segment.y * 20 }}
            transition={{ type: 'spring', stiffness: 800, damping: 40 }}
            className={`absolute w-5 h-5 border-[1px] border-black ${
              i === 0 
                ? 'bg-neon-cyan shadow-[0_0_20px_#00ffff] z-10' 
                : 'bg-neon-cyan/60'
            }`}
          />
        ))}

        {/* Food */}
        <motion.div
          animate={{ 
            scale: [1, 1.4, 1],
            opacity: [0.7, 1, 0.7] 
          }}
          transition={{ duration: 0.5, repeat: Infinity }}
          className="absolute w-5 h-5 bg-neon-pink shadow-[0_0_25px_#ff00ff] z-20"
          style={{ left: food.x * 20, top: food.y * 20 }}
        />

        {/* Overlay */}
        <AnimatePresence>
          {(isGameOver || (isPaused && score === 0)) && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex items-center justify-center bg-black/90 backdrop-blur-md z-30"
            >
              <div className="text-center p-10 border-4 border-neon-pink shadow-[0_0_40px_rgba(255,0,255,0.3)] bg-black max-w-[80%]">
                <h2 
                  className="text-2xl font-pixel text-neon-pink mb-4 leading-relaxed glitch"
                  data-text={isGameOver ? 'SYS_HALT' : 'INIT_SNAK'}
                >
                  {isGameOver ? 'SYS_HALT' : 'INIT_SNAK'}
                </h2>
                <p className="text-white font-pixel text-[8px] mb-8 leading-loose uppercase tracking-widest">
                  {isGameOver 
                    ? `Crit_Failure: ${score} // Link_Lost` 
                    : 'Awaiting_Command. [Arrows] to nav.'}
                </p>
                <button
                  onClick={isGameOver ? resetGame : () => setIsPaused(false)}
                  className="group relative px-6 py-4 bg-neon-cyan transition-all flex items-center gap-4 mx-auto overflow-hidden active:scale-95 border-2 border-neon-cyan"
                >
                  <div className="absolute inset-0 bg-black translate-x-full group-hover:translate-x-0 transition-transform duration-200" />
                  <RotateCcw className="w-5 h-5 relative z-10 text-black group-hover:text-neon-cyan" />
                  <span className="relative z-10 text-black font-pixel text-[10px] group-hover:text-neon-cyan">
                    {isGameOver ? 'RE_BOOT' : 'EXECUTE'}
                  </span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      
      <div className="mt-8 font-pixel text-[8px] text-neon-cyan/40 uppercase tracking-widest flex items-center gap-12">
        <span>[▲▼◄►] MOVE_DATA</span>
        <span>[SPACE] P_HOLD</span>
      </div>
    </div>
  );
}
