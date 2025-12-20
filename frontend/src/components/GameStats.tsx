import type { GameState } from '../types/game';

interface GameStatsProps {
  gameState: GameState;
}

export function GameStats({ gameState }: GameStatsProps) {
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const budgetColor = gameState.budget < 2000 ? 'text-red-600' : 'text-green-600';
  const satisfactionColor = gameState.satisfaction < 30 ? 'text-red-600' : 'text-green-600';

  return (
    <div className="p-4 mb-4" style={{ fontFamily: '"Courier New", Courier, monospace' }}>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
        <div className="text-center">
          <div
            className="text-5xl font-bold text-blue-600"
            style={{ fontFamily: '"Courier New", Courier, monospace', letterSpacing: '0.1em' }}
          >
            {formatTime(gameState.timeRemaining)}
          </div>
          <div className="text-sm font-bold text-gray-700 mt-1">TIME LEFT</div>
        </div>

        <div className="text-center">
          <div className={`text-3xl font-bold ${budgetColor}`}>
            ${gameState.budget.toLocaleString()}
          </div>
          <div className="text-sm font-bold text-gray-700 mt-1">BUDGET</div>
        </div>

        <div className="text-center">
          <div className={`text-3xl font-bold ${satisfactionColor}`}>
            {gameState.satisfaction}%
          </div>
          <div className="text-sm font-bold text-gray-700 mt-1">SATISFACTION</div>
        </div>

        <div className="text-center">
          <div className="text-3xl font-bold text-blue-600">{gameState.score}</div>
          <div className="text-sm font-bold text-gray-700 mt-1">SCORE</div>
        </div>

        <div className="text-center">
          <div className="text-3xl font-bold text-purple-600">
            {gameState.completedTickets} / {gameState.failedTickets}
          </div>
          <div className="text-sm font-bold text-gray-700 mt-1">DONE / FAILED</div>
        </div>
      </div>
    </div>
  );
}
