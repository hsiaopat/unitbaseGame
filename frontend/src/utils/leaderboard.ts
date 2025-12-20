export interface LeaderboardEntry {
  name: string;
  score: number;
  date: string;
  completedTickets: number;
  finalSatisfaction: number;
  budgetRemaining: number;
}

const LEADERBOARD_KEY = 'property-manager-leaderboard';
const MAX_ENTRIES = 10;

export function getLeaderboard(): LeaderboardEntry[] {
  try {
    const stored = localStorage.getItem(LEADERBOARD_KEY);
    if (!stored) return [];
    return JSON.parse(stored);
  } catch (error) {
    console.error('Error loading leaderboard:', error);
    return [];
  }
}

export function addLeaderboardEntry(entry: Omit<LeaderboardEntry, 'date'>): void {
  try {
    const leaderboard = getLeaderboard();
    const newEntry: LeaderboardEntry = {
      ...entry,
      date: new Date().toISOString(),
    };

    leaderboard.push(newEntry);
    leaderboard.sort((a, b) => b.score - a.score);

    const trimmed = leaderboard.slice(0, MAX_ENTRIES);
    localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(trimmed));
  } catch (error) {
    console.error('Error saving to leaderboard:', error);
  }
}

export function clearLeaderboard(): void {
  try {
    localStorage.removeItem(LEADERBOARD_KEY);
  } catch (error) {
    console.error('Error clearing leaderboard:', error);
  }
}
