import type { Ticket } from '../types/game';
import { useDraggable } from '@dnd-kit/core';

interface TicketCardProps {
  ticket: Ticket;
}

const typeColors: Record<string, string> = {
  maintenance: 'bg-orange-100 border-orange-300',
  leasing: 'bg-blue-100 border-blue-300',
  vendor: 'bg-purple-100 border-purple-300',
  resident: 'bg-green-100 border-green-300',
  accounting: 'bg-yellow-100 border-yellow-300',
  inspection: 'bg-red-100 border-red-300'
};

const complexityIcons: Record<string, string> = {
  simple: '●',
  medium: '●●',
  complex: '●●●'
};

export function TicketCard({ ticket }: TicketCardProps) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: ticket.id,
    data: ticket
  });

  const style = transform
    ? {
        transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
        opacity: isDragging ? 0.5 : 1
      }
    : undefined;

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className={`${
        typeColors[ticket.type]
      } border-2 rounded-lg p-3 mb-2 cursor-grab active:cursor-grabbing shadow-sm hover:shadow-md transition-shadow`}
    >
      <div className="flex justify-between items-start mb-1">
        <h3 className="font-bold text-sm">{ticket.title}</h3>
        <span className="text-xs px-2 py-1 bg-white rounded">
          {ticket.type}
        </span>
      </div>

      <p className="text-xs text-gray-700 mb-2">{ticket.description}</p>

      <div className="flex justify-between items-center text-xs">
        <div className="flex gap-2">
          <span title="Complexity">{complexityIcons[ticket.complexity]}</span>
          <span title="Urgency">🔥 {ticket.urgency}/5</span>
        </div>
        <div className="flex gap-2 text-right">
          <span title="AI Cost" className="text-green-700">AI: ${ticket.aiCost}</span>
          <span title="Human Cost" className="text-blue-700">👤: ${ticket.budgetCost}</span>
        </div>
      </div>

      {ticket.requiresReview && (
        <div className="mt-2 text-xs bg-yellow-200 px-2 py-1 rounded">
          ⚠️ May need review
        </div>
      )}
    </div>
  );
}
