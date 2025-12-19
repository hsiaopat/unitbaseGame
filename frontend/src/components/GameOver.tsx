import type { GameState } from '../types/game';

interface GameOverProps {
  gameState: GameState;
  onRestart: () => void;
}

export function GameOver({ gameState, onRestart }: GameOverProps) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-8 max-w-md w-full mx-4 shadow-2xl">
        <h2 className="text-3xl font-bold text-center mb-4">
          {gameState.win ? '🎉 Success!' : '😔 Game Over'}
        </h2>

        <div className="mb-6">
          {gameState.win ? (
            <p className="text-center text-lg text-green-700">
              You successfully managed the property through crisis mode!
            </p>
          ) : (
            <p className="text-center text-lg text-red-700">
              {gameState.satisfaction <= 0 && 'Tenant satisfaction dropped too low!'}
              {gameState.budget <= 0 && 'You ran out of budget!'}
              {gameState.timeRemaining <= 0 && gameState.satisfaction <= 50 && 'Not enough satisfaction at the end!'}
            </p>
          )}
        </div>

        <div className="space-y-3 mb-6 bg-gray-50 p-4 rounded">
          <div className="flex justify-between">
            <span className="font-semibold">Final Score:</span>
            <span className="text-blue-600 font-bold">{gameState.score}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-semibold">Tickets Completed:</span>
            <span className="text-green-600">{gameState.completedTickets}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-semibold">Tickets Failed:</span>
            <span className="text-red-600">{gameState.failedTickets}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-semibold">Budget Remaining:</span>
            <span>${gameState.budget.toLocaleString()}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-semibold">Final Satisfaction:</span>
            <span>{gameState.satisfaction}%</span>
          </div>
        </div>

        <button
          onClick={onRestart}
          className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
        >
          Play Again
        </button>
      </div>
    </div>
  );
}
