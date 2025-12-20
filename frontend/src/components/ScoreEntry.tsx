import { useState } from 'react';
import type { GameState } from '../types/game';
import { addLeaderboardEntry } from '../utils/leaderboard';

interface ScoreEntryProps {
  gameState: GameState;
  onContinue: () => void;
  onPlayAgain: () => void;
  onMainMenu: () => void;
}

export function ScoreEntry({ gameState, onContinue, onPlayAgain, onMainMenu }: ScoreEntryProps) {
  const [username, setUsername] = useState('');

  const handleSubmit = () => {
    if (username.trim()) {
      addLeaderboardEntry({
        name: username.trim(),
        score: gameState.score,
        completedTickets: gameState.completedTickets,
        finalSatisfaction: gameState.satisfaction,
        budgetRemaining: gameState.budget,
      });
      onContinue();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-800 flex items-center justify-center p-4" style={{ fontFamily: '"Courier New", Courier, monospace' }}>
      <div className="bg-white rounded-2xl p-8 max-w-md w-full mx-4 shadow-2xl" style={{ fontFamily: '"Courier New", Courier, monospace' }}>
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

 ▄████▄ ▄████▄ ██▄  ▄██ ██████    ▄████▄ ██  ██ ██████ █████▄
██  ██ ██▄▄██ ██ ▀▀ ██ ██▄▄      ██  ██ ██▄▄██ ██▄▄   ██▄▄██▄
▀████▀ ██  ██ ██    ██ ██▄▄▄▄    ▀████▀  ▀██▀  ██▄▄▄▄ ██   ██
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

        <div className="space-y-3 mb-6 bg-gray-50 p-4 rounded-lg">
          <div className="flex justify-between">
            <span className="font-black">FINAL SCORE:</span>
            <span className="text-blue-600 font-black text-xl">{gameState.score}</span>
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

        {gameState.win ? (
          <>
            <div className="mb-6">
              <label className="block text-sm font-black text-gray-800 mb-2 text-center">
                ENTER YOUR NAME FOR THE LEADERBOARD:
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSubmit()}
                placeholder="Your name"
                maxLength={20}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent text-lg font-bold"
                autoFocus
              />
            </div>
            <br></br>

            <div className="flex justify-center">
              <div
                onClick={username.trim() ? handleSubmit : undefined}
                className={`bg-black text-white font-mono px-6 py-4 rounded-lg border-4 border-white shadow-xl transform hover:scale-105 transition-transform duration-200 ${!username.trim() ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
              >
                <pre className="text-xs leading-[0.8] text-center">
{`                                                                                                                                                       
                                                                                                                                                       
  ▄█████ ▄████▄ ███  ██ ██████ ██ ███  ██ ██  ██ ██████   ██████ ▄████▄   ██     ██████ ▄████▄ ████▄  ██████ █████▄  █████▄ ▄████▄ ▄████▄ █████▄  ████▄  
  ██     ██  ██ ██ ▀▄██   ██   ██ ██ ▀▄██ ██  ██ ██▄▄       ██   ██  ██   ██     ██▄▄   ██▄▄██ ██  ██ ██▄▄   ██▄▄██▄ ██▄▄██ ██  ██ ██▄▄██ ██▄▄██▄ ██  ██ 
  ▀█████ ▀████▀ ██   ██   ██   ██ ██   ██ ▀████▀ ██▄▄▄▄     ██   ▀████▀   ██████ ██▄▄▄▄ ██  ██ ████▀  ██▄▄▄▄ ██   ██ ██▄▄█▀ ▀████▀ ██  ██ ██   ██ ████▀  
                                                                                                                                                       `}
                </pre>
              </div>
            </div>
          </>
        ) : (
          <div className="flex gap-12 justify-center flex-wrap">
            <div
              onClick={onMainMenu}
              className="bg-black text-white font-mono px-6 py-4 rounded-lg border-4 border-white shadow-xl cursor-pointer transform hover:scale-105 transition-transform duration-200"
            >
              <pre className="text-xs leading-[0.8] text-center">
{`

  ██▄  ▄██ ██████ ███  ██ ██  ██  
  ██ ▀▀ ██ ██▄▄   ██ ▀▄██ ██  ██  
  ██    ██ ██▄▄▄▄ ██   ██ ▀████▀  
  `}
              </pre>
            </div>
            <div
              onClick={onPlayAgain}
              className="bg-black text-white font-mono px-6 py-4 rounded-lg border-4 border-white shadow-xl cursor-pointer transform hover:scale-105 transition-transform duration-200"
            >
              <pre className="text-xs leading-[0.8] text-center">
{`                                                               
                                                               
  █████▄ ██     ▄████▄ ██  ██   ▄████▄  ▄████  ▄████▄ ██ ███  ██ 
  ██▄▄█▀ ██     ██▄▄██  ▀██▀    ██▄▄██ ██  ▄▄▄ ██▄▄██ ██ ██ ▀▄██ 
  ██     ██████ ██  ██   ██     ██  ██  ▀███▀  ██  ██ ██ ██   ██ 
                                                               `}
              </pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
