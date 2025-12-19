const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

export interface PlayerData {
  playerId: number;
  name: string;
}

export interface GameSession {
  sessionId: number;
}

export interface GameResult {
  sessionId: number;
  score: number;
  budgetRemaining: number;
  satisfaction: number;
  ticketsCompleted: number;
  ticketsFailed: number;
  gameDuration: number;
  win: boolean;
}

export interface LeaderboardEntry {
  name: string;
  score: number;
  win: boolean;
  created_at: string;
}

export interface PlayerStats {
  games_played: number;
  wins: number;
  best_score: number;
  avg_score: number;
}

export const api = {
  async createPlayer(name: string): Promise<PlayerData> {
    const response = await fetch(`${API_BASE_URL}/game/player`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name })
    });
    if (!response.ok) throw new Error('Failed to create player');
    return response.json();
  },

  async startSession(playerId: number): Promise<GameSession> {
    const response = await fetch(`${API_BASE_URL}/game/session/start`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ playerId })
    });
    if (!response.ok) throw new Error('Failed to start session');
    return response.json();
  },

  async endSession(result: GameResult): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/game/session/end`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(result)
    });
    if (!response.ok) throw new Error('Failed to end session');
  },

  async getLeaderboard(): Promise<LeaderboardEntry[]> {
    const response = await fetch(`${API_BASE_URL}/game/leaderboard`);
    if (!response.ok) throw new Error('Failed to fetch leaderboard');
    return response.json();
  },

  async getPlayerStats(playerId: number): Promise<PlayerStats> {
    const response = await fetch(`${API_BASE_URL}/game/player/${playerId}/stats`);
    if (!response.ok) throw new Error('Failed to fetch player stats');
    return response.json();
  }
};
