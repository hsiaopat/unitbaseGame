import { useDroppable } from '@dnd-kit/core';
import type { AssignmentType } from '../types/game';

interface DropZoneProps {
  type: AssignmentType;
  label: string;
  description: string;
  queueLength: number;
  icon: string;
  color: string;
}

export function DropZone({ type, label, description, queueLength, icon, color }: DropZoneProps) {
  const { setNodeRef, isOver } = useDroppable({
    id: type,
    data: { type }
  });

  return (
    <div
      ref={setNodeRef}
      className={`${color} ${
        isOver ? 'ring-4 ring-blue-400 scale-105' : ''
      } border-4 border-dashed rounded-lg p-6 text-center transition-all duration-200 min-h-[180px] flex flex-col justify-center`}
    >
      <div className="text-4xl mb-2">{icon}</div>
      <h3 className="text-xl font-bold mb-1">{label}</h3>
      <p className="text-sm text-gray-600 mb-3">{description}</p>
      {queueLength > 0 && (
        <div className="bg-white bg-opacity-70 rounded px-3 py-1 text-sm font-semibold">
          {queueLength} in queue
        </div>
      )}
    </div>
  );
}
