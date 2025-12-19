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
    <div className="bg-white rounded-lg shadow-md p-4 mb-4">
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <div className="text-center">
          <div className="text-2xl font-bold">{formatTime(gameState.timeRemaining)}</div>
          <div className="text-sm text-gray-600">Time Left</div>
        </div>

        <div className="text-center">
          <div className={`text-2xl font-bold ${budgetColor}`}>
            ${gameState.budget.toLocaleString()}
          </div>
          <div className="text-sm text-gray-600">Budget</div>
        </div>

        <div className="text-center">
          <div className={`text-2xl font-bold ${satisfactionColor}`}>
            {gameState.satisfaction}%
          </div>
          <div className="text-sm text-gray-600">Satisfaction</div>
        </div>

        <div className="text-center">
          <div className="text-2xl font-bold text-blue-600">{gameState.score}</div>
          <div className="text-sm text-gray-600">Score</div>
        </div>

        <div className="text-center">
          <div className="text-2xl font-bold text-purple-600">
            {gameState.completedTickets} / {gameState.failedTickets}
          </div>
          <div className="text-sm text-gray-600">Done / Failed</div>
        </div>
      </div>
    </div>
  );
}
