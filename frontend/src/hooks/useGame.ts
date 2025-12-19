import { useState, useEffect, useCallback, useRef } from 'react';
import type { GameState, Ticket, AssignmentType, TicketAssignment } from '../types/game';
import { generateTicket } from '../utils/ticketGenerator';

const INITIAL_BUDGET = 10000;
const INITIAL_SATISFACTION = 100;
const GAME_DURATION = 180; // 3 minutes in seconds
const TICKET_SPAWN_INTERVAL = 8000; // New ticket every 8 seconds
const MAX_ACTIVE_TICKETS = 8;

export function useGame() {
  const [gameState, setGameState] = useState<GameState>({
    budget: INITIAL_BUDGET,
    satisfaction: INITIAL_SATISFACTION,
    timeRemaining: GAME_DURATION,
    score: 0,
    activeTickets: [],
    completedTickets: 0,
    failedTickets: 0,
    gameStartTime: 0,
    isGameOver: false,
    win: false,
    aiQueueLength: 0,
    humanQueueLength: 0
  });

  const [isPlaying, setIsPlaying] = useState(false);
  const [assignments, setAssignments] = useState<TicketAssignment[]>([]);
  const ticketIntervalRef = useRef<number | null>(null);
  const gameTickRef = useRef<number | null>(null);

  const startGame = useCallback(() => {
    setGameState({
      budget: INITIAL_BUDGET,
      satisfaction: INITIAL_SATISFACTION,
      timeRemaining: GAME_DURATION,
      score: 0,
      activeTickets: [generateTicket(0)],
      completedTickets: 0,
      failedTickets: 0,
      gameStartTime: Date.now(),
      isGameOver: false,
      win: false,
      aiQueueLength: 0,
      humanQueueLength: 0
    });
    setAssignments([]);
    setIsPlaying(true);
  }, []);

  const assignTicket = useCallback((ticketId: string, assignTo: AssignmentType) => {
    setGameState(prev => {
      const ticket = prev.activeTickets.find(t => t.id === ticketId);
      if (!ticket) return prev;

      const cost = assignTo === 'ai' ? ticket.aiCost : ticket.budgetCost;
      const newBudget = prev.budget - cost;

      if (newBudget < 0) {
        // Can't afford this assignment
        return prev;
      }

      // Remove ticket from active list
      const newActiveTickets = prev.activeTickets.filter(t => t.id !== ticketId);

      // Create assignment
      const now = Date.now();
      const newAssignment: TicketAssignment = {
        ticketId,
        assignedTo: assignTo,
        startTime: now,
        completionTime: now + (ticket.timeToComplete * 1000)
      };

      setAssignments(prev => [...prev, newAssignment]);

      return {
        ...prev,
        activeTickets: newActiveTickets,
        budget: newBudget,
        aiQueueLength: assignTo === 'ai' ? prev.aiQueueLength + 1 : prev.aiQueueLength,
        humanQueueLength: assignTo === 'human' ? prev.humanQueueLength + 1 : prev.humanQueueLength
      };
    });
  }, []);

  // Game tick - update time, process assignments, spawn tickets
  useEffect(() => {
    if (!isPlaying || gameState.isGameOver) return;

    gameTickRef.current = window.setInterval(() => {
      const now = Date.now();
      const elapsed = Math.floor((now - gameState.gameStartTime) / 1000);
      const timeRemaining = Math.max(0, GAME_DURATION - elapsed);

      setGameState(prev => {
        let newState = { ...prev, timeRemaining };

        // Check for completed assignments
        const completedAssignments = assignments.filter(a => now >= a.completionTime);
        if (completedAssignments.length > 0) {
          completedAssignments.forEach(assignment => {
            newState.completedTickets++;
            newState.score += 100;

            if (assignment.assignedTo === 'ai') {
              newState.aiQueueLength = Math.max(0, newState.aiQueueLength - 1);
            } else {
              newState.humanQueueLength = Math.max(0, newState.humanQueueLength - 1);
            }
          });

          setAssignments(prev => prev.filter(a => now < a.completionTime));
        }

        // Check for failed tickets (been in queue too long)
        const failedTickets = newState.activeTickets.filter(
          t => (now - t.createdAt) > 30000 // Failed if not assigned within 30 seconds
        );

        if (failedTickets.length > 0) {
          failedTickets.forEach(ticket => {
            newState.satisfaction -= ticket.satisfactionImpact;
            newState.failedTickets++;
          });

          newState.activeTickets = newState.activeTickets.filter(
            t => (now - t.createdAt) <= 30000
          );
        }

        // Check win/lose conditions
        if (timeRemaining <= 0 || newState.satisfaction <= 0 || newState.budget <= 0) {
          newState.isGameOver = true;
          newState.win = newState.satisfaction > 50 && newState.budget > 0;
          setIsPlaying(false);
        }

        return newState;
      });
    }, 100);

    return () => {
      if (gameTickRef.current) clearInterval(gameTickRef.current);
    };
  }, [isPlaying, gameState.isGameOver, gameState.gameStartTime, assignments]);

  // Spawn new tickets
  useEffect(() => {
    if (!isPlaying || gameState.isGameOver) return;

    ticketIntervalRef.current = window.setInterval(() => {
      setGameState(prev => {
        if (prev.activeTickets.length >= MAX_ACTIVE_TICKETS) {
          return prev;
        }

        const elapsed = Math.floor((Date.now() - prev.gameStartTime) / 1000);
        const newTicket = generateTicket(Date.now());

        return {
          ...prev,
          activeTickets: [...prev.activeTickets, newTicket]
        };
      });
    }, TICKET_SPAWN_INTERVAL);

    return () => {
      if (ticketIntervalRef.current) clearInterval(ticketIntervalRef.current);
    };
  }, [isPlaying, gameState.isGameOver]);

  return {
    gameState,
    isPlaying,
    startGame,
    assignTicket
  };
}
