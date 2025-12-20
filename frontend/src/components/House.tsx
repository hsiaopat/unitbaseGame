import type { Ticket } from '../types/game';

interface HouseProps {
  x: number;
  y: number;
  ticket: Ticket | null;
  onInteract: () => void;
  isNearby: boolean;
}

export function House({ x, y, ticket, onInteract, isNearby }: HouseProps) {
  const hasIssue = ticket !== null;

  return (
    <div
      className="absolute"
      style={{
        left: `${x}px`,
        top: `${y}px`,
        width: '80px',
        height: '90px',
      }}
    >
      {/* House structure */}
      <div className={`relative ${hasIssue ? 'animate-burning ascii-fire' : ''} transition-all duration-200`}>
      <pre className="text-sm font-bold select-none leading-tight relative z-10 text-amber-900">
{`   _Π______
  /______/\\
 | 田｜門 |`}
        </pre>

        {/* Alert indicator if there's an issue */}
        {hasIssue && (
          <div className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-xl font-bold animate-pulse z-20">
            !
          </div>
        )}

        {/* Ticket info popup when nearby */}
        {isNearby && hasIssue && (
          <div className="absolute -top-20 left-1/2 transform -translate-x-1/2 bg-white border-2 border-gray-300 rounded-lg p-2 shadow-lg whitespace-nowrap z-30" style={{ fontFamily: '"Courier New", Courier, monospace' }}>
            <div className="text-xs font-black text-gray-800">{ticket.title}</div>
            <div className="text-xs font-bold text-gray-600 mt-1">PRESS SPACE TO FIX</div>
          </div>
        )}
      </div>
    </div>
  );
}
