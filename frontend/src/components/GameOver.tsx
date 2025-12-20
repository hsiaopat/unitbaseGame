import { useState, useEffect } from 'react';
import type { GameState } from '../types/game';
import { addLeaderboardEntry, getLeaderboard, type LeaderboardEntry } from '../utils/leaderboard';

interface GameOverProps {
  gameState: GameState;
  onRestart: () => void;
  onBackToMenu: () => void;
}

export function GameOver({ gameState, onRestart, onBackToMenu }: GameOverProps) {
  const [username, setUsername] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [showLeaderboard, setShowLeaderboard] = useState(false);

  useEffect(() => {
    setLeaderboard(getLeaderboard());
  }, [submitted]);

  const handleSubmit = () => {
    if (username.trim()) {
      addLeaderboardEntry({
        name: username.trim(),
        score: gameState.score,
        completedTickets: gameState.completedTickets,
        finalSatisfaction: gameState.satisfaction,
        budgetRemaining: gameState.budget,
      });
      setSubmitted(true);
      setShowLeaderboard(true);
      setLeaderboard(getLeaderboard());
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-800 flex items-center justify-center p-4" style={{ fontFamily: '"Courier New", Courier, monospace' }}>
      <div className="bg-white rounded-2xl p-8 max-w-2xl w-full mx-4 shadow-2xl max-h-[90vh] overflow-y-auto" style={{ fontFamily: '"Courier New", Courier, monospace' }}>
        {gameState.win ? (
          <div className="flex justify-center mb-4">
            <pre className="text-sm font-black text-center text-green-700 leading-tight">
{`

██  ██ ▄████▄ ██  ██   ██     ██ ██ ███  ██
 ▀██▀  ██  ██ ██  ██   ██ ▄█▄ ██ ██ ██ ▀▄██
  ██   ▀████▀ ▀████▀    ▀██▀██▀  ██ ██   ██
                                             `}
            </pre>
          </div>
        ) : (
          <div className="flex justify-center mb-4">
            <pre className="text-sm font-black text-center text-red-700 leading-tight">
{`                                                              
                                                              
 ▄████  ▄████▄ ██▄  ▄██ ██████   ▄████▄ ██  ██ ██████ █████▄  
██  ▄▄▄ ██▄▄██ ██ ▀▀ ██ ██▄▄     ██  ██ ██▄▄██ ██▄▄   ██▄▄██▄ 
 ▀███▀  ██  ██ ██    ██ ██▄▄▄▄   ▀████▀  ▀██▀  ██▄▄▄▄ ██   ██ 
                                                              `}
            </pre>
          </div>
        )}

        <div className="mb-6">
          {gameState.win ? (
            <p className="text-center text-lg font-bold text-green-700">
              You successfully managed the property through crisis mode!
            </p>
          ) : (
            <p className="text-center text-lg font-bold text-red-700">
              {gameState.satisfaction <= 0 && 'Tenant satisfaction dropped too low!'}
              {gameState.budget <= 0 && 'You ran out of budget!'}
              {gameState.timeRemaining <= 0 && gameState.satisfaction <= 50 && 'Not enough satisfaction at the end!'}
            </p>
          )}
        </div>

        <div className="space-y-3 mb-6 bg-gray-50 p-4 rounded max-w-md mx-auto">
          <div className="flex justify-between">
            <span className="font-black">FINAL SCORE:</span>
            <span className="text-blue-600 font-black">{gameState.score}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-black">TICKETS COMPLETED:</span>
            <span className="text-green-600 font-black">{gameState.completedTickets}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-black">TICKETS FAILED:</span>
            <span className="text-red-600 font-black">{gameState.failedTickets}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-black">BUDGET REMAINING:</span>
            <span className="font-black">${gameState.budget.toLocaleString()}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-black">FINAL SATISFACTION:</span>
            <span className="font-black">{gameState.satisfaction}%</span>
          </div>
        </div>

        {/* Username Input */}
        {!submitted && (
          <div className="mb-6 max-w-md mx-auto">
            <label className="block text-sm font-black text-gray-800 mb-2 text-center">
              ENTER YOUR NAME FOR THE LEADERBOARD:
            </label>
            <div className="flex gap-2 justify-center">
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSubmit()}
                placeholder="Your name"
                maxLength={20}
                className="w-64 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 font-bold"
              />
              <button
                onClick={handleSubmit}
                disabled={!username.trim()}
                className="px-6 py-2 bg-green-600 text-white rounded-lg font-black hover:bg-green-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
              >
                SUBMIT
              </button>
            </div>
          </div>
        )}

        {/* Show/Hide Leaderboard Button */}
        {submitted && (
          <div className="flex justify-center mb-4">
            {showLeaderboard ? (
              <div
                onClick={() => setShowLeaderboard(false)}
                className="bg-black text-white font-mono px-6 py-4 rounded-lg border-4 border-white shadow-xl cursor-pointer transform hover:scale-105 transition-transform duration-200"
              >
                <pre className="text-xs leading-[0.8] text-center">
{`

  ██  ██ ██ ████▄  ██████    ██     ██████ ▄████▄ ████▄  ██████ █████▄ ██████  ▄████▄ ▄████▄ █████▄ ████▄
  ██▄▄██ ██ ██ ██  ██▄▄      ██     ██▄▄   ██▄▄██ ██  ██ ██▄▄   ██▄▄██▄ ██▄▄▄▄ ██  ██ ██▄▄██ ██▄▄██▄ ██  ██
  ██  ██ ██ ████▀  ██▄▄▄▄    ██████ ██▄▄▄▄ ██  ██ ████▀  ██▄▄▄▄ ██   ██ ██▄▄▄▄ ▀████▀ ██  ██ ██   ██ ████▀
`}
                </pre>
              </div>
            ) : (
              <div
                onClick={() => setShowLeaderboard(true)}
                className="bg-black text-white font-mono px-6 py-4 rounded-lg border-4 border-white shadow-xl cursor-pointer transform hover:scale-105 transition-transform duration-200"
              >
                <pre className="text-xs leading-[0.8] text-center">
{`

  ▄█████ ██  ██ ▄████▄ ██      ██    ██     ██████ ▄████▄ ████▄  ██████ █████▄ ██████  ▄████▄ ▄████▄ █████▄ ████▄
  ▀▀▀▄▄▄ ██▄▄██ ██  ██ ██ ▀▄▄▄ ██    ██     ██▄▄   ██▄▄██ ██  ██ ██▄▄   ██▄▄██▄ ██▄▄▄▄ ██  ██ ██▄▄██ ██▄▄██▄ ██  ██
  █████▀ ██  ██ ▀████▀ ▀█▄▄▄▀  ▀████▀ ██████ ██▄▄▄▄ ██  ██ ████▀  ██▄▄▄▄ ██   ██ ██▄▄▄▄ ▀████▀ ██  ██ ██   ██ ████▀
`}
                </pre>
              </div>
            )}
          </div>
        )}

        {/* Leaderboard */}
        {showLeaderboard && leaderboard.length > 0 && (
          <div className="mb-6 bg-gradient-to-r from-yellow-50 to-orange-50 p-4 rounded-lg border-2 border-yellow-400">
            <h3 className="text-xl font-black text-center mb-4 text-gray-800">🏆 LEADERBOARD 🏆</h3>
            <div className="space-y-2">
              {leaderboard.map((entry, index) => (
                <div
                  key={index}
                  className={`flex items-center justify-between p-3 rounded ${
                    index === 0 ? 'bg-yellow-200 border-2 border-yellow-500' :
                    index === 1 ? 'bg-gray-200 border-2 border-gray-400' :
                    index === 2 ? 'bg-orange-200 border-2 border-orange-400' :
                    'bg-white border border-gray-300'
                  }`}
                >
                  <div className="flex items-center gap-3 flex-1">
                    <span className="font-black text-lg w-8">
                      {index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : `${index + 1}.`}
                    </span>
                    <div className="flex-1">
                      <div className="font-black">{entry.name}</div>
                      <div className="text-xs font-bold text-gray-600">{formatDate(entry.date)}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-black text-blue-600">{entry.score} pts</div>
                    <div className="text-xs font-bold text-gray-600">{entry.completedTickets} tickets</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex gap-12 justify-center flex-wrap">
          <div
            onClick={onBackToMenu}
            className="bg-black text-white font-mono px-6 py-4 rounded-lg border-4 border-white shadow-xl cursor-pointer transform hover:scale-105 transition-transform duration-200"
          >
            <pre className="text-xs leading-[0.8] text-center">
{`

  ██▄  ▄██ ██████ ███  ██ ██  ██
  ██ ▀▀ ██ ██▄▄   ██ ▀▄██ ██  ██
  ██    ██ ██▄▄▄▄ ██   ██ ▀████▀`}
            </pre>
          </div>
          <div
            onClick={onRestart}
            className="bg-black text-white font-mono px-6 py-4 rounded-lg border-4 border-white shadow-xl cursor-pointer transform hover:scale-105 transition-transform duration-200"
          >
            <pre className="text-xs leading-[0.8] text-center">
{`

  █████▄ ██     ▄████▄ ██  ██
  ██▄▄█▀ ██     ██▄▄██  ▀██▀
  ██     ██████ ██  ██   ██`}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
