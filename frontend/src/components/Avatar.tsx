import { useEffect, useState } from 'react';

interface AvatarProps {
  x: number;
  y: number;
  onMove: (dx: number, dy: number) => void;
}

type Direction = 'up' | 'down' | 'left' | 'right';

const avatarSprites: Record<Direction, string> = {
  up: `  O
 /|\\
 / \\`,
  down: `  O
 /|\\
 / \\`,
  left: ` O
<|
/ \\`,
  right: ` O
 |>
/ \\`,
};

export function Avatar({ x, y, onMove }: AvatarProps) {
  const [direction, setDirection] = useState<Direction>('down');
  const [isMoving, setIsMoving] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const moveSpeed = 10;

      switch (e.key) {
        case 'ArrowUp':
          e.preventDefault();
          setDirection('up');
          setIsMoving(true);
          onMove(0, -moveSpeed);
          break;
        case 'ArrowDown':
          e.preventDefault();
          setDirection('down');
          setIsMoving(true);
          onMove(0, moveSpeed);
          break;
        case 'ArrowLeft':
          e.preventDefault();
          setDirection('left');
          setIsMoving(true);
          onMove(-moveSpeed, 0);
          break;
        case 'ArrowRight':
          e.preventDefault();
          setDirection('right');
          setIsMoving(true);
          onMove(moveSpeed, 0);
          break;
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
        setIsMoving(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [onMove]);

  return (
    <div
      className="absolute transition-all duration-100 ease-linear"
      style={{
        left: `${x}px`,
        top: `${y}px`,
        width: '40px',
        height: '50px',
      }}
    >
      <pre className={`text-xs font-bold text-blue-800 select-none leading-tight ${isMoving ? 'animate-walk' : ''}`}>
{avatarSprites[direction]}
      </pre>
    </div>
  );
}
