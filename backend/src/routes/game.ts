import { Router } from 'express';
import { runQuery, getQuery, allQuery } from '../database';

export const gameRouter = Router();

// Create or get player
gameRouter.post('/player', async (req, res) => {
  try {
    const { name } = req.body;

    if (!name) {
      return res.status(400).json({ error: 'Name is required' });
    }

    const result = await runQuery('INSERT INTO players (name) VALUES (?)', [name]);
    res.json({ playerId: result.id, name });
  } catch (error) {
    console.error('Error creating player:', error);
    res.status(500).json({ error: 'Failed to create player' });
  }
});

// Start a new game session
gameRouter.post('/session/start', async (req, res) => {
  try {
    const { playerId } = req.body;

    if (!playerId) {
      return res.status(400).json({ error: 'Player ID is required' });
    }

    const result = await runQuery(
      'INSERT INTO game_sessions (player_id, budget_remaining, satisfaction) VALUES (?, ?, ?)',
      [playerId, 10000, 100]
    );

    res.json({ sessionId: result.id });
  } catch (error) {
    console.error('Error starting session:', error);
    res.status(500).json({ error: 'Failed to start game session' });
  }
});

// End game session and save results
gameRouter.post('/session/end', async (req, res) => {
  try {
    const {
      sessionId,
      score,
      budgetRemaining,
      satisfaction,
      ticketsCompleted,
      ticketsFailed,
      gameDuration,
      win
    } = req.body;

    await runQuery(
      `UPDATE game_sessions
       SET score = ?, budget_remaining = ?, satisfaction = ?,
           tickets_completed = ?, tickets_failed = ?,
           game_duration = ?, win = ?
       WHERE id = ?`,
      [score, budgetRemaining, satisfaction, ticketsCompleted, ticketsFailed, gameDuration, win ? 1 : 0, sessionId]
    );

    res.json({ success: true });
  } catch (error) {
    console.error('Error ending session:', error);
    res.status(500).json({ error: 'Failed to end game session' });
  }
});

// Get leaderboard
gameRouter.get('/leaderboard', async (req, res) => {
  try {
    const leaderboard = await allQuery('SELECT * FROM leaderboard');
    res.json(leaderboard);
  } catch (error) {
    console.error('Error fetching leaderboard:', error);
    res.status(500).json({ error: 'Failed to fetch leaderboard' });
  }
});

// Get player stats
gameRouter.get('/player/:playerId/stats', async (req, res) => {
  try {
    const { playerId } = req.params;

    const stats = await getQuery(
      `SELECT
        COUNT(*) as games_played,
        SUM(CASE WHEN win = 1 THEN 1 ELSE 0 END) as wins,
        MAX(score) as best_score,
        AVG(score) as avg_score
       FROM game_sessions
       WHERE player_id = ?`,
      [playerId]
    );

    res.json(stats);
  } catch (error) {
    console.error('Error fetching player stats:', error);
    res.status(500).json({ error: 'Failed to fetch player stats' });
  }
});
