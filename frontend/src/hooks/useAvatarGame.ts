import { useState, useEffect, useCallback, useRef } from 'react';
import type { GameState, Ticket, Position, HouseWithTicket } from '../types/game';
import { generateTicket } from '../utils/ticketGenerator';

const TICKET_SPAWN_INTERVAL = 12000; // New ticket every 12 seconds
const INTERACTION_DISTANCE = 60; // Pixels

// House positions on the game board
const HOUSE_POSITIONS: Position[] = [
  { x: 120, y: 120 },
  { x: 380, y: 120 },
  { x: 680, y: 120 },
  { x: 120, y: 380 },
  { x: 380, y: 380 },
  { x: 680, y: 380 },
];

export interface GameConfig {
  initialBudget: number;
  initialSatisfaction: number;
  gameDuration: number;
}

export function useAvatarGame(config?: GameConfig) {
  const INITIAL_BUDGET = config?.initialBudget ?? 10000;
  const INITIAL_SATISFACTION = config?.initialSatisfaction ?? 100;
  const GAME_DURATION = config?.gameDuration ?? 180; // Default 3 minutes in seconds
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
    humanQueueLength: 0,
    avatarPosition: { x: 400, y: 300 },
    houses: HOUSE_POSITIONS.map((pos, id) => ({ id, position: pos, ticket: null })),
    aiWorkingTickets: [],
  });

  const [isPlaying, setIsPlaying] = useState(false);
  const ticketIntervalRef = useRef<number | null>(null);
  const gameTickRef = useRef<number | null>(null);

  // Check if avatar is near a house
  const checkNearbyHouse = useCallback((avatarPos: Position, houses: HouseWithTicket[]) => {
    return houses.find(house => {
      const dx = Math.abs(avatarPos.x - house.position.x);
      const dy = Math.abs(avatarPos.y - house.position.y);
      const distance = Math.sqrt(dx * dx + dy * dy);
      return distance < INTERACTION_DISTANCE;
    });
  }, []);

  // Move avatar
  const moveAvatar = useCallback((dx: number, dy: number) => {
    setGameState(prev => {
      const newX = Math.max(0, Math.min(1000, prev.avatarPosition.x + dx));
      const newY = Math.max(0, Math.min(600, prev.avatarPosition.y + dy));
      return {
        ...prev,
        avatarPosition: { x: newX, y: newY }
      };
    });
  }, []);

  // Assign administrative task to AI
  const assignToAI = useCallback((ticketId: string) => {
    setGameState(prev => {
      const ticket = prev.activeTickets.find(t => t.id === ticketId);
      if (!ticket || ticket.requiresPhysical) return prev;

      const cost = ticket.aiCost;
      const newBudget = prev.budget - cost;

      if (newBudget < 0) return prev;

      const newActiveTickets = prev.activeTickets.filter(t => t.id !== ticketId);

      return {
        ...prev,
        activeTickets: newActiveTickets,
        budget: newBudget,
        aiWorkingTickets: [...prev.aiWorkingTickets, ticket],
        aiQueueLength: prev.aiQueueLength + 1,
      };
    });
  }, []);

  // Complete physical task at house
  const completePhysicalTask = useCallback((houseId: number) => {
    setGameState(prev => {
      const house = prev.houses.find(h => h.id === houseId);
      if (!house || !house.ticket) return prev;

      const ticket = house.ticket;
      const cost = ticket.budgetCost;
      const newBudget = prev.budget - cost;

      if (newBudget < 0) return prev;

      const newHouses = prev.houses.map(h =>
        h.id === houseId ? { ...h, ticket: null } : h
      );

      return {
        ...prev,
        houses: newHouses,
        budget: newBudget,
        completedTickets: prev.completedTickets + 1,
        score: prev.score + 100,
      };
    });
  }, []);

  // Handle spacebar press for interaction
  useEffect(() => {
    if (!isPlaying) return;

    const handleSpace = (e: KeyboardEvent) => {
      if (e.key === ' ' || e.key === 'Spacebar') {
        e.preventDefault();
        const nearbyHouse = checkNearbyHouse(gameState.avatarPosition, gameState.houses);
        if (nearbyHouse && nearbyHouse.ticket) {
          completePhysicalTask(nearbyHouse.id);
        }
      }
    };

    window.addEventListener('keydown', handleSpace);
    return () => window.removeEventListener('keydown', handleSpace);
  }, [isPlaying, gameState.avatarPosition, gameState.houses, checkNearbyHouse, completePhysicalTask]);

  const startGame = useCallback(() => {
    setGameState({
      budget: INITIAL_BUDGET,
      satisfaction: INITIAL_SATISFACTION,
      timeRemaining: GAME_DURATION,
      score: 0,
      activeTickets: [],
      completedTickets: 0,
      failedTickets: 0,
      gameStartTime: Date.now(),
      isGameOver: false,
      win: false,
      aiQueueLength: 0,
      humanQueueLength: 0,
      avatarPosition: { x: 400, y: 300 },
      houses: HOUSE_POSITIONS.map((pos, id) => ({ id, position: pos, ticket: null })),
      aiWorkingTickets: [],
    });
    setIsPlaying(true);
  }, []);

  // Game tick - update time, process AI work, check failures
  useEffect(() => {
    if (!isPlaying) return;

    gameTickRef.current = window.setInterval(() => {
      const now = Date.now();
      const elapsed = Math.floor((now - gameState.gameStartTime) / 1000);
      const timeRemaining = Math.max(0, GAME_DURATION - elapsed);

      setGameState(prev => {
        // Skip if already game over
        if (prev.isGameOver) return prev;

        let newState = { ...prev, timeRemaining };

        // Process completed AI work
        const completedAI = newState.aiWorkingTickets.filter(
          t => (now - t.createdAt) > t.timeToComplete * 1000
        );

        if (completedAI.length > 0) {
          newState.completedTickets += completedAI.length;
          newState.score += completedAI.length * 100;
          newState.aiQueueLength = Math.max(0, newState.aiQueueLength - completedAI.length);
          newState.aiWorkingTickets = newState.aiWorkingTickets.filter(
            t => (now - t.createdAt) <= t.timeToComplete * 1000
          );
        }

        // Check for failed tickets (administrative tasks not assigned after 30s)
        const failedAdminTickets = newState.activeTickets.filter(
          t => !t.requiresPhysical && (now - t.createdAt) > 30000
        );

        if (failedAdminTickets.length > 0) {
          failedAdminTickets.forEach(ticket => {
            newState.satisfaction -= ticket.satisfactionImpact;
            newState.failedTickets++;
          });

          newState.activeTickets = newState.activeTickets.filter(
            t => t.requiresPhysical || (now - t.createdAt) <= 30000
          );
        }

        // Check for failed house tickets (not completed after 45s)
        const failedHouseTickets = newState.houses.filter(
          h => h.ticket && (now - h.ticket.createdAt) > 45000
        );

        if (failedHouseTickets.length > 0) {
          failedHouseTickets.forEach(house => {
            if (house.ticket) {
              newState.satisfaction -= house.ticket.satisfactionImpact;
              newState.failedTickets++;
            }
          });

          newState.houses = newState.houses.map(h =>
            h.ticket && (now - h.ticket.createdAt) > 45000
              ? { ...h, ticket: null }
              : h
          );
        }

        // Check win/lose conditions
        if (newState.timeRemaining <= 0 || newState.satisfaction <= 0 || newState.budget <= 0) {
          console.log('Game Over triggered!', {
            timeRemaining: newState.timeRemaining,
            satisfaction: newState.satisfaction,
            budget: newState.budget,
            completedTickets: newState.completedTickets
          });
          newState.isGameOver = true;
          newState.win = newState.satisfaction > 50 && newState.budget > 0 && newState.completedTickets > 0;
          setIsPlaying(false);
        }

        return newState;
      });
    }, 100);

    return () => {
      if (gameTickRef.current) clearInterval(gameTickRef.current);
    };
  }, [isPlaying, gameState.gameStartTime, GAME_DURATION]);

  // Spawn new tickets
  useEffect(() => {
    if (!isPlaying || gameState.isGameOver) return;

    ticketIntervalRef.current = window.setInterval(() => {
      setGameState(prev => {
        const newTicket = generateTicket(Date.now());

        if (newTicket.requiresPhysical) {
          // Assign to a random empty house
          const emptyHouses = prev.houses.filter(h => h.ticket === null);
          if (emptyHouses.length === 0) return prev;

          const randomHouse = emptyHouses[Math.floor(Math.random() * emptyHouses.length)];
          newTicket.houseId = randomHouse.id;

          return {
            ...prev,
            houses: prev.houses.map(h =>
              h.id === randomHouse.id ? { ...h, ticket: newTicket } : h
            ),
          };
        } else {
          // Add to administrative tickets list
          if (prev.activeTickets.length >= 5) return prev;

          return {
            ...prev,
            activeTickets: [...prev.activeTickets, newTicket],
          };
        }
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
    moveAvatar,
    assignToAI,
    checkNearbyHouse,
  };
}
