import { useState, useEffect } from 'react';
import type { Ticket } from '../types/game';

interface AIRobotProps {
  workingTickets: Ticket[];
  completedCount: number;
}

export function AIRobot({ workingTickets, completedCount }: AIRobotProps) {
  const [bounce, setBounce] = useState(false);

  useEffect(() => {
    if (workingTickets.length > 0) {
      setBounce(true);
      const timer = setTimeout(() => setBounce(false), 500);
      return () => clearTimeout(timer);
    }
  }, [completedCount]);

  const isWorking = workingTickets.length > 0;

  return (
    <div className="fixed left-4 bottom-4 bg-white rounded-lg shadow-xl p-4 border-2 border-gray-300 w-64 z-[900]" style={{ fontFamily: '"Courier New", Courier, monospace' }}>
      <div className="text-center mb-2">
        <div className="text-sm font-black text-gray-700">AI ASSISTANT</div>
      </div>

      <div className={`flex justify-center ${bounce ? 'animate-bounce' : ''} ${isWorking ? 'animate-pulse' : ''}`}>
        <pre className="text-lg font-bold text-purple-600 select-none leading-tight">
{` [o_o]
  |X|
 /| |\\
  | |
 _| |_`}
        </pre>
      </div>

      {isWorking && (
        <div className="mt-2 text-xs text-center">
          <div className="font-black text-blue-600">WORKING ON {workingTickets.length} TASK{workingTickets.length > 1 ? 'S' : ''}</div>
          <div className="mt-1 max-h-20 overflow-y-auto">
            {workingTickets.slice(0, 3).map((ticket, idx) => (
              <div key={idx} className="text-gray-600 truncate text-xs font-bold">
                • {ticket.title}
              </div>
            ))}
          </div>
        </div>
      )}

      {!isWorking && (
        <div className="mt-2 text-xs text-center text-gray-500 font-bold">
          IDLE
        </div>
      )}

      <div className="mt-3 pt-2 border-t border-gray-200 text-xs text-center">
        <div className="text-gray-600 font-bold">COMPLETED: {completedCount}</div>
      </div>
    </div>
  );
}
