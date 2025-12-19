export type TicketType =
  | 'maintenance'
  | 'leasing'
  | 'vendor'
  | 'resident'
  | 'accounting'
  | 'inspection';

export type TicketComplexity = 'simple' | 'medium' | 'complex';

export interface Ticket {
  id: string;
  type: TicketType;
  title: string;
  description: string;
  complexity: TicketComplexity;
  urgency: number; // 1-5, higher is more urgent
  satisfactionImpact: number; // How much satisfaction is lost if not handled
  budgetCost: number; // Cost if handled by human
  aiCost: number; // Cost if handled by AI
  timeToComplete: number; // Seconds
  requiresReview: boolean; // If AI handles it, does it need human review?
  createdAt: number;
  requiresPhysical: boolean; // Requires avatar to go to house (maintenance, inspection)
  houseId?: number; // Which house has this issue
}

export interface Position {
  x: number;
  y: number;
}

export interface HouseWithTicket {
  id: number;
  position: Position;
  ticket: Ticket | null;
}

export interface GameState {
  budget: number;
  satisfaction: number;
  timeRemaining: number;
  score: number;
  activeTickets: Ticket[];
  completedTickets: number;
  failedTickets: number;
  gameStartTime: number;
  isGameOver: boolean;
  win: boolean;
  aiQueueLength: number;
  humanQueueLength: number;
  avatarPosition: Position;
  houses: HouseWithTicket[];
  aiWorkingTickets: Ticket[];
}

export type AssignmentType = 'ai' | 'human' | 'review';

export interface TicketAssignment {
  ticketId: string;
  assignedTo: AssignmentType;
  startTime: number;
  completionTime: number;
}
