# Property Manager: Crisis Mode

An interactive game simulating the challenges of property management, focusing on the triage and delegation of operational tasks between AI agents and human staff.

## Game Concept

You're a property manager facing a chaotic day where tickets are flooding in from all directions - maintenance requests, leasing inquiries, vendor coordination, resident complaints, accounting tasks, and inspections. Your goal is to efficiently triage these tickets by assigning them to either AI agents (fast & cheap but may need review) or human staff (slower & expensive but reliable).

**Win Condition:** Survive in the alloted amount of minutes with tenant satisfaction above 50% and budget remaining!

## Tech Stack

### Frontend
- **React 18** with TypeScript
- **Vite** - Fast build tool
- **TailwindCSS** - Utility-first styling

### Backend
- **Node.js** with TypeScript
- **Express** - REST API framework
- **SQLite** - Lightweight database
- **tsx** - TypeScript execution

## Project Structure

```
unitbase/
├── frontend/          # React frontend application
│   ├── src/
│   │   ├── components/    # UI components
│   │   ├── hooks/         # Custom React hooks
│   │   ├── services/      # API services
│   │   ├── types/         # TypeScript types
│   │   ├── utils/         # Utility functions
│   │   ├── App.tsx        # Main app component
│   │   └── main.tsx       # Entry point
│   └── package.json
│
├── backend/           # Express backend API
│   ├── src/
│   │   ├── routes/        # API routes
│   │   ├── database.ts    # Database setup
│   │   └── server.ts      # Express server
│   └── package.json
│
└── GAME-README.md     # This file
```

## Prerequisites

- **Node.js** v20.10.0 or higher
- **npm** v10.x or higher

## Installation & Setup

### 1. Clone the repository

```bash
git clone <repository-url>
cd unitbase
```

### 2. Install All Dependencies

**Option A: Install all dependencies at once (recommended)**

```bash
npm run install:all
```

**Option B: Install separately**

```bash
# Backend
cd backend && npm install

# Frontend
cd frontend && npm install
```

## Running the Game

**Option A: Run both servers with one command (recommended)**

```bash
npm run dev
```

This will start both the backend (port 3001) and frontend (port 5173) servers concurrently.

**Option B: Run servers separately**

In separate terminal windows:

```bash
# Terminal 1: Backend
cd backend
npm run dev
```

```bash
# Terminal 2: Frontend
cd frontend
npm run dev
```

**Option C: Use the start script**

```bash
./start.sh
```

Open your browser and navigate to `http://localhost:5173` to play the game!

## How to Play

1. **Start the Game**: Click "Start Game" on the welcome screen
2. **Drag Tickets**: Incoming tickets will appear at the bottom
3. **Assign to AI or Human**:
   - Drag tickets to the **AI Agent** zone for fast, cheap processing
   - Drag tickets to **Human Staff** for reliable but expensive processing
   - Complex tickets may require **Review** if handled by AI
4. **Manage Resources**:
   - Keep your **Budget** above $0
   - Keep **Tenant Satisfaction** above 50%
   - Don't let tickets sit unassigned for too long (they'll fail after 30 seconds)
5. **Win**: Survive 3 minutes with satisfaction > 50% and budget remaining

## Game Mechanics

### Ticket Types
- **Maintenance** - AC repairs, leaky faucets, broken windows
- **Leasing** - Applications, renewals, tours
- **Vendor** - Invoice reviews, contract approvals
- **Resident** - Noise complaints, parking issues
- **Accounting** - Late payments, budget reports
- **Inspection** - Safety checks, move-out inspections

### Ticket Complexity
- **Simple (●)** - Quick tasks, low cost
- **Medium (●●)** - Moderate complexity
- **Complex (●●●)** - High complexity, may require review if assigned to AI

### Scoring
- Complete tickets: **+100 points** each
- Failed tickets: Lose satisfaction based on urgency
- Win bonus: Additional points for ending with high satisfaction

## API Endpoints

### Game Routes (`/api/game`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/player` | Create a new player |
| POST | `/session/start` | Start a new game session |
| POST | `/session/end` | Save game results |
| GET | `/leaderboard` | Get top 10 scores |
| GET | `/player/:id/stats` | Get player statistics |

### Example API Usage

```bash
# Create player
curl -X POST http://localhost:3001/api/game/player \
  -H "Content-Type: application/json" \
  -d '{"name": "Player1"}'

# Get leaderboard
curl http://localhost:3001/api/game/leaderboard
```

## Database Schema

### Players Table
```sql
- id (INTEGER PRIMARY KEY)
- name (TEXT)
- created_at (DATETIME)
```

### Game Sessions Table
```sql
- id (INTEGER PRIMARY KEY)
- player_id (INTEGER)
- score (INTEGER)
- budget_remaining (INTEGER)
- satisfaction (INTEGER)
- tickets_completed (INTEGER)
- tickets_failed (INTEGER)
- game_duration (INTEGER)
- win (BOOLEAN)
- created_at (DATETIME)
```

## Development

### Frontend Development

```bash
cd frontend
npm run dev      # Start dev server
npm run build    # Build for production
npm run preview  # Preview production build
```

### Backend Development

```bash
cd backend
npm run dev      # Start dev server with auto-reload
npm run start    # Start production server
npm run build    # Compile TypeScript
```

## Design Decisions

### Architecture
- **Separation of Concerns**: Frontend handles all game logic and UI, backend only stores results
- **Real-time Gameplay**: Game runs entirely client-side for smooth 60fps experience
- **Simple State Management**: React hooks instead of Redux to keep it lightweight
- **REST API**: Simple RESTful endpoints for persisting game data

### UX/UI Choices
- **Drag & Drop Interface**: Intuitive interaction model - physically "assign" tickets
- **Color Coding**: Different colors for ticket types for quick visual scanning
- **Live Stats**: Always-visible budget, satisfaction, and score for informed decisions
- **Urgency Indicators**: Fire emoji (🔥) shows how urgent each ticket is
- **Cost Transparency**: Both AI and Human costs shown upfront on each ticket

### Gameplay Balance
- **3-minute duration**: Long enough to be engaging, short enough for quick plays
- **$10,000 starting budget**: Enough for ~100-200 tickets depending on strategy
- **8-second spawn rate**: Creates pressure without being overwhelming
- **30-second failure timeout**: Encourages quick decision-making
- **AI cost = 20% of human cost**: Makes AI economically attractive with trade-offs

## Challenges & Solutions

### Challenge 1: Real-time Game Loop
**Problem**: Needed smooth updates for timers, ticket spawning, and assignment processing
**Solution**: Used multiple `setInterval` timers with proper cleanup in `useEffect` hooks

### Challenge 2: Drag & Drop on Mobile
**Problem**: Native HTML5 drag-drop doesn't work on touch devices
**Solution**: Used `@dnd-kit` library which supports both mouse and touch events

### Challenge 3: Game State Complexity
**Problem**: Many interconnected state variables (budget, satisfaction, tickets, assignments)
**Solution**: Consolidated into single `GameState` object with immutable updates

### Challenge 4: Balancing Gameplay
**Problem**: Initial version was either too easy or impossibly hard
**Solution**: Playtested and adjusted spawn rates, costs, and timeouts for optimal difficulty

## Future Enhancements

- **Leaderboard UI**: Display top scores in the frontend
- **Player Profiles**: Track individual player statistics
- **Difficulty Levels**: Easy/Medium/Hard modes with different parameters
- **Power-ups**: Temporary budget boosts or satisfaction shields
- **Sound Effects**: Audio feedback for ticket completion/failure
- **Tutorial Mode**: Interactive walkthrough for first-time players
- **Analytics Dashboard**: Detailed breakdown of player performance

## License

MIT

## Author

Built as a take-home project demonstrating full-stack development, game design, and UX skills.
