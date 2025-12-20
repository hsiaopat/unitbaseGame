import { useState, useEffect } from 'react';
import { getLeaderboard, type LeaderboardEntry } from '../utils/leaderboard';

interface LeaderboardProps {
  onPlayAgain: () => void;
  onMainMenu: () => void;
}

export function Leaderboard({ onPlayAgain, onMainMenu }: LeaderboardProps) {
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);

  useEffect(() => {
    setLeaderboard(getLeaderboard());
  }, []);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-800 flex items-center justify-center p-4" style={{ fontFamily: '"Courier New", Courier, monospace' }}>
      <div className="bg-white rounded-2xl p-8 max-w-2xl w-full mx-4 shadow-2xl" style={{ fontFamily: '"Courier New", Courier, monospace' }}>
        {/* ASCII Art Leaderboard Title */}
        <div className="flex justify-center mb-6">
          <pre className="text-sm font-black text-center text-yellow-600 leading-tight">
{`                                                                               
                                                                               
██     ██████ ▄████▄ ████▄  ██████ █████▄  █████▄ ▄████▄ ▄████▄ █████▄  ████▄  
██     ██▄▄   ██▄▄██ ██  ██ ██▄▄   ██▄▄██▄ ██▄▄██ ██  ██ ██▄▄██ ██▄▄██▄ ██  ██ 
██████ ██▄▄▄▄ ██  ██ ████▀  ██▄▄▄▄ ██   ██ ██▄▄█▀ ▀████▀ ██  ██ ██   ██ ████▀  
                                                                               `}
          </pre>
        </div>

        {leaderboard.length === 0 ? (
          <p className="text-center text-gray-500 py-8 font-bold">NO SCORES YET. BE THE FIRST!</p>
        ) : (
          <div className="mb-6 space-y-2 max-h-[500px] overflow-y-auto">
            {leaderboard.map((entry, index) => (
              <div
                key={index}
                className={`flex items-center justify-between p-4 rounded-lg transition-transform hover:scale-102 ${
                  index === 0 ? 'bg-gradient-to-r from-yellow-100 to-yellow-200 border-2 border-yellow-500' :
                  index === 1 ? 'bg-gradient-to-r from-gray-100 to-gray-200 border-2 border-gray-400' :
                  index === 2 ? 'bg-gradient-to-r from-orange-100 to-orange-200 border-2 border-orange-400' :
                  'bg-gray-50 border border-gray-300'
                }`}
              >
                <div className="flex items-center gap-4 flex-1">
                  <span className="font-black text-2xl w-12 text-center">
                    {index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : `${index + 1}.`}
                  </span>
                  <div className="flex-1">
                    <div className="font-black text-lg">{entry.name}</div>
                    <div className="text-xs text-gray-600 font-bold flex gap-4">
                      <span>{formatDate(entry.date)}</span>
                      <span>-•-</span>
                      <span>{entry.completedTickets} TICKETS COMPLETED </span>
                      <span>-•-</span>
                      <span>{entry.finalSatisfaction}% SATISFACTION</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-black text-2xl text-blue-600">{entry.score}</div>
                  <div className="text-xs text-gray-600 font-bold">POINTS</div>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="flex gap-12 mt-6 justify-center flex-wrap">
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
      </div>
    </div>
  );
}
