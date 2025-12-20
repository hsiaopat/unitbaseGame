import { useState, useEffect } from 'react';
import { useAvatarGame, type GameConfig } from './hooks/useAvatarGame';
import { Avatar } from './components/Avatar';
import { House } from './components/House';
import { GameStats } from './components/GameStats';
import { ScoreEntry } from './components/ScoreEntry';
import { Leaderboard } from './components/Leaderboard';
import { MainMenu } from './components/MainMenu';
import { Tutorial } from './components/Tutorial';
import { Settings, type GameSettings } from './components/Settings';

type Screen = 'menu' | 'tutorial' | 'game' | 'settings' | 'scoreEntry' | 'leaderboard';

const DEFAULT_SETTINGS: GameSettings = {
  initialBudget: 10000,
  initialSatisfaction: 100,
  gameDuration: 180,
};

function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('menu');
  const [gameSettings, setGameSettings] = useState<GameSettings>(() => {
    const stored = localStorage.getItem('game-settings');
    return stored ? JSON.parse(stored) : DEFAULT_SETTINGS;
  });

  const {
    gameState,
    isPlaying,
    startGame,
    moveAvatar,
    assignToAI,
    checkNearbyHouse,
  } = useAvatarGame(gameSettings);

  useEffect(() => {
    localStorage.setItem('game-settings', JSON.stringify(gameSettings));
  }, [gameSettings]);

  const nearbyHouse = isPlaying
    ? checkNearbyHouse(gameState.avatarPosition, gameState.houses)
    : null;

  const handleStartGame = () => {
    setCurrentScreen('game');
    startGame();
  };

  const handleShowTutorial = () => {
    setCurrentScreen('tutorial');
  };

  const handleShowSettings = () => {
    setCurrentScreen('settings');
  };

  const handleBackToMenu = () => {
    setCurrentScreen('menu');
  };

  const handleSaveSettings = (newSettings: GameSettings) => {
    setGameSettings(newSettings);
  };

  // Show main menu
  if (currentScreen === 'menu') {
    return <MainMenu onStartGame={handleStartGame} onShowTutorial={handleShowTutorial} onShowSettings={handleShowSettings} />;
  }

  // Show tutorial
  if (currentScreen === 'tutorial') {
    return <Tutorial onStartGame={handleStartGame} onBack={handleBackToMenu} />;
  }

  // Show settings
  if (currentScreen === 'settings') {
    return <Settings onBack={handleBackToMenu} onSave={handleSaveSettings} currentSettings={gameSettings} />;
  }

  // Show score entry screen
  if (currentScreen === 'scoreEntry') {
    return <ScoreEntry gameState={gameState} onContinue={() => setCurrentScreen('leaderboard')} onPlayAgain={handleStartGame} onMainMenu={handleBackToMenu} />;
  }

  // Show leaderboard screen
  if (currentScreen === 'leaderboard') {
    return <Leaderboard onPlayAgain={handleStartGame} onMainMenu={handleBackToMenu} />;
  }

  // Check if game is over and redirect to score entry
  if (gameState.isGameOver && currentScreen === 'game') {
    setCurrentScreen('scoreEntry');
  }

  return (
    <>
      {/* ======================== */}
      {/* Admin Tasks Panel - Docked Right */}
      {/* ======================== */}
      <div className="fixed top-4 right-4 z-[999] w-48" style={{backgroundColor: 'rgb(243, 244, 246)', fontFamily: '"Courier New", Courier, monospace'}}>
        <div className="rounded-lg shadow-xl p-3 border-2 border-purple-300 max-h-[500px] overflow-y-auto overflow-x-hidden" style={{backgroundColor: 'rgb(243, 244, 246)'}}>
          <div className="text-center mb-3">
            <h2 className="text-lg font-black text-purple-800">ADMIN TASKS</h2>
            <div className="text-sm font-bold text-gray-600">
              ({gameState.activeTickets.length} PENDING)
            </div>
          </div>

          {gameState.activeTickets.length === 0 ? (
            <p className="text-gray-500 text-center py-4 text-sm font-bold">NO ADMIN TASKS</p>
          ) : (
            <div className="space-y-3">
              {gameState.activeTickets.map((ticket) => (
                <div
                  key={ticket.id}
                  className="border-2 border-purple-300 rounded-lg p-2 hover:shadow-md transition-shadow"
                  style={{backgroundColor: 'rgb(255, 255, 255)'}}
                >
                  <div className="mb-2">
                    <h3 className="font-bold text-xs break-words">{ticket.title}</h3>
                    <span className="text-xs px-1 py-0.5 bg-white rounded inline-block mt-1">{ticket.type}</span>
                  </div>

                  <p className="text-xs text-gray-700 mb-2 line-clamp-3 break-words">{ticket.description}</p>

                  <div className="mb-2 text-xs space-y-1">
                    <div className="text-red-600 font-black">URGENCY: {ticket.urgency}/5</div>
                    <div className="text-green-700 font-black">AI: ${ticket.aiCost}</div>
                  </div>

                  <button
                    onClick={() => assignToAI(ticket.id)}
                    className="w-full bg-green-600 text-white py-1.5 rounded text-xs font-black hover:bg-green-700 transition-colors"
                  >
                    ASSIGN TO AI
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* ======================== */}
      {/* Main Game Container */}
      {/* ======================== */}
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 relative" style={{ fontFamily: '"Courier New", Courier, monospace' }}>
      <div className="max-w-7xl mx-auto p-4">
        <h1 className="text-3xl font-black text-center mb-2 text-gray-800">
          PROPERTY MANAGER: CRISIS MODE
        </h1>

        {/* Pixelated Timer Display */}
        <div className="flex justify-center mb-4">
          <div className="bg-black rounded-lg px-6 py-3 shadow-[inset_0_0_0_2px_rgba(255,255,255,0.08)] shadow-lg">
              {Math.floor(gameState.timeRemaining / 60)}:{(gameState.timeRemaining % 60).toString().padStart(2, '0')}
            </div>
        </div>

        {/* Game Board and Stats Container */}
        <div className="flex gap-4 justify-center items-start">
          {/* Game Board */}
          <div
            className="bg-gradient-to-b from-green-200 to-green-300 rounded-lg shadow-lg relative overflow-hidden border-4 border-green-800"
            style={{ height: '650px', width: '900px', flexShrink: 0 }}
          >
          {/* Background decorations - grass patches */}
          <div className="absolute inset-0 pointer-events-none select-none opacity-30">
            <pre className="absolute text-green-600 text-xs" style={{ top: '50px', left: '50px' }}>
{`,,,,,,
 ,,,,,,
  ,,,,`}
            </pre>
            <pre className="absolute text-green-600 text-xs" style={{ top: '120px', left: '300px' }}>
{`,,,,,,
 ,,,,,,
  ,,,,`}
            </pre>
            <pre className="absolute text-green-600 text-xs" style={{ top: '200px', left: '600px' }}>
{`,,,,,,
 ,,,,,,
  ,,,,`}
            </pre>
            <pre className="absolute text-green-600 text-xs" style={{ top: '450px', left: '100px' }}>
{`,,,,,,
 ,,,,,,
  ,,,,`}
            </pre>
            <pre className="absolute text-green-600 text-xs" style={{ top: '500px', left: '550px' }}>
{`,,,,,,
 ,,,,,,
  ,,,,`}
            </pre>
          </div>

          {/* Roads - horizontal */}
          <div className="absolute w-full h-16 bg-gray-400 border-y-4 border-yellow-400" style={{ top: '240px' }}>
            <div className="absolute inset-0 flex items-center justify-around">
              <div className="w-16 h-1 bg-yellow-300"></div>
              <div className="w-16 h-1 bg-yellow-300"></div>
              <div className="w-16 h-1 bg-yellow-300"></div>
              <div className="w-16 h-1 bg-yellow-300"></div>
              <div className="w-16 h-1 bg-yellow-300"></div>
              <div className="w-16 h-1 bg-yellow-300"></div>
            </div>
          </div>

          {/* Roads - vertical */}
          <div className="absolute h-full w-16 bg-gray-400 border-x-4 border-yellow-400" style={{ left: '280px' }}>
            <div className="absolute inset-0 flex flex-col items-center justify-around">
              <div className="w-1 h-16 bg-yellow-300"></div>
              <div className="w-1 h-16 bg-yellow-300"></div>
              <div className="w-1 h-16 bg-yellow-300"></div>
              <div className="w-1 h-16 bg-yellow-300"></div>
              <div className="w-1 h-16 bg-yellow-300"></div>
            </div>
          </div>

          <div className="absolute h-full w-16 bg-gray-400 border-x-4 border-yellow-400" style={{ left: '580px' }}>
            <div className="absolute inset-0 flex flex-col items-center justify-around">
              <div className="w-1 h-16 bg-yellow-300"></div>
              <div className="w-1 h-16 bg-yellow-300"></div>
              <div className="w-1 h-16 bg-yellow-300"></div>
              <div className="w-1 h-16 bg-yellow-300"></div>
              <div className="w-1 h-16 bg-yellow-300"></div>
            </div>
          </div>

          {/* Bushes */}
          <div className="absolute pointer-events-none select-none text-green-800" style={{ top: '80px', left: '700px' }}>
            <pre className="text-xs leading-tight">{`  @@@@
 @@@@@@
@@@@@@@@`}</pre>
          </div>
          <div className="absolute pointer-events-none select-none text-green-800" style={{ top: '480px', left: '350px' }}>
            <pre className="text-xs leading-tight">{`  @@@@
 @@@@@@
@@@@@@@@`}</pre>
          </div>
          <div className="absolute pointer-events-none select-none text-green-800" style={{ top: '30px', left: '50px' }}>
            <pre className="text-xs leading-tight">{`  @@@@
 @@@@@@
@@@@@@@@`}</pre>
          </div>
          <div className="absolute pointer-events-none select-none text-green-800" style={{ top: '550px', left: '750px' }}>
            <pre className="text-xs leading-tight">{`  @@@@
 @@@@@@
@@@@@@@@`}</pre>
          </div>
          <div className="absolute pointer-events-none select-none text-green-800" style={{ top: '200px', left: '20px' }}>
            <pre className="text-xs leading-tight">{`  @@@@
 @@@@@@
@@@@@@@@`}</pre>
          </div>
          <div className="absolute pointer-events-none select-none text-green-800" style={{ top: '350px', left: '800px' }}>
            <pre className="text-xs leading-tight">{`  @@@@
 @@@@@@
@@@@@@@@`}</pre>
          </div>
          <div className="absolute pointer-events-none select-none text-green-800" style={{ top: '140px', left: '500px' }}>
            <pre className="text-xs leading-tight">{`  @@@@
 @@@@@@
@@@@@@@@`}</pre>
          </div>
          <div className="absolute pointer-events-none select-none text-green-800" style={{ top: '580px', left: '150px' }}>
            <pre className="text-xs leading-tight">{`  @@@@
 @@@@@@
@@@@@@@@`}</pre>
          </div>

          {/* Flowers */}
          <div className="absolute pointer-events-none select-none" style={{ top: '100px', left: '200px' }}>
            <span className="text-2xl">🌼</span>
          </div>
          <div className="absolute pointer-events-none select-none" style={{ top: '140px', left: '220px' }}>
            <span className="text-2xl">🌸</span>
          </div>
          <div className="absolute pointer-events-none select-none" style={{ top: '520px', left: '450px' }}>
            <span className="text-2xl">🌺</span>
          </div>
          <div className="absolute pointer-events-none select-none" style={{ top: '70px', left: '550px' }}>
            <span className="text-2xl">🌻</span>
          </div>
          <div className="absolute pointer-events-none select-none" style={{ top: '180px', left: '650px' }}>
            <span className="text-2xl">🌷</span>
          </div>
          <div className="absolute pointer-events-none select-none" style={{ top: '60px', left: '300px' }}>
            <span className="text-2xl">🌺</span>
          </div>
          <div className="absolute pointer-events-none select-none" style={{ top: '560px', left: '250px' }}>
            <span className="text-2xl">🌼</span>
          </div>
          <div className="absolute pointer-events-none select-none" style={{ top: '450px', left: '600px' }}>
            <span className="text-2xl">🌸</span>
          </div>
          <div className="absolute pointer-events-none select-none" style={{ top: '330px', left: '100px' }}>
            <span className="text-2xl">🌻</span>
          </div>
          <div className="absolute pointer-events-none select-none" style={{ top: '580px', left: '550px' }}>
            <span className="text-2xl">🌷</span>
          </div>
          <div className="absolute pointer-events-none select-none" style={{ top: '50px', left: '750px' }}>
            <span className="text-2xl">🌼</span>
          </div>
          <div className="absolute pointer-events-none select-none" style={{ top: '500px', left: '50px' }}>
            <span className="text-2xl">🌺</span>
          </div>
          <div className="absolute pointer-events-none select-none" style={{ top: '280px', left: '750px' }}>
            <span className="text-2xl">🌸</span>
          </div>
          <div className="absolute pointer-events-none select-none" style={{ top: '160px', left: '400px' }}>
            <span className="text-2xl">🌷</span>
          </div>
          <div className="absolute pointer-events-none select-none" style={{ top: '420px', left: '200px' }}>
            <span className="text-2xl">🌻</span>
          </div>
          <div className="absolute pointer-events-none select-none" style={{ top: '90px', left: '100px' }}>
            <span className="text-2xl">🌼</span>
          </div>
          <div className="absolute pointer-events-none select-none" style={{ top: '540px', left: '700px' }}>
            <span className="text-2xl">🌸</span>
          </div>
          <div className="absolute pointer-events-none select-none" style={{ top: '350px', left: '500px' }}>
            <span className="text-2xl">🌺</span>
          </div>
          <div className="absolute pointer-events-none select-none" style={{ top: '220px', left: '150px' }}>
            <span className="text-2xl">🌷</span>
          </div>
          <div className="absolute pointer-events-none select-none" style={{ top: '480px', left: '800px' }}>
            <span className="text-2xl">🌻</span>
          </div>

          {/* Clouds */}
          <div className="absolute pointer-events-none select-none text-white opacity-60" style={{ top: '10px', left: '100px' }}>
            <pre className="text-sm leading-tight">{`  ___
 (   )
(_____)_`}</pre>
          </div>

          <div className="absolute pointer-events-none select-none text-white opacity-60" style={{ top: '20px', left: '500px' }}>
            <pre className="text-sm leading-tight">{`  ___
 (   )
(_____)_`}</pre>
          </div>

          {/* Houses */}
          {gameState.houses.map((house) => (
            <House
              key={house.id}
              x={house.position.x}
              y={house.position.y}
              ticket={house.ticket}
              onInteract={() => {}}
              isNearby={nearbyHouse?.id === house.id}
            />
          ))}

          {/* Avatar */}
          <Avatar x={gameState.avatarPosition.x} y={gameState.avatarPosition.y} onMove={moveAvatar} />

          {/* Controls hint */}
          <div className="absolute bottom-4 left-4 bg-white bg-opacity-90 rounded-lg p-3 shadow-md text-sm">
            <div className="font-black mb-1">CONTROLS:</div>
            <div className="font-bold">ARROW KEYS: MOVE</div>
            <div className="font-bold">SPACE: FIX (WHEN NEAR HOUSE)</div>
          </div>
        </div>

        {/* Stats Sidebar */}
        <div className="w-64 space-y-3">
          {/* Budget */}
          <div className="bg-white rounded-lg shadow-md p-4 border-2 border-gray-200">
            <div className="text-sm font-black text-gray-600 mb-2">BUDGET</div>
            <div className={`text-3xl font-black ${gameState.budget < 2000 ? 'text-red-600' : 'text-green-600'}`}>
              ${gameState.budget.toLocaleString()}
            </div>
          </div>

          {/* Satisfaction */}
          <div className="bg-white rounded-lg shadow-md p-4 border-2 border-gray-200">
            <div className="text-sm font-black text-gray-600 mb-2">SATISFACTION</div>
            <div className={`text-3xl font-black ${gameState.satisfaction < 30 ? 'text-red-600' : 'text-green-600'}`}>
              {gameState.satisfaction}%
            </div>
          </div>

          {/* Score */}
          <div className="bg-white rounded-lg shadow-md p-4 border-2 border-gray-200">
            <div className="text-sm font-black text-gray-600 mb-2">SCORE</div>
            <div className="text-3xl font-black text-blue-600">
              {gameState.score}
            </div>
          </div>

          {/* Completed/Failed */}
          <div className="bg-white rounded-lg shadow-md p-4 border-2 border-gray-200">
            <div className="text-sm font-black text-gray-600 mb-2">TASKS</div>
            <div className="flex justify-between items-center">
              <div>
                <div className="text-xs font-bold text-gray-500 mb-1">COMPLETED</div>
                <div className="text-2xl font-black text-green-600">{gameState.completedTickets}</div>
              </div>
              <div>
                <div className="text-xs font-bold text-gray-500 mb-1">FAILED</div>
                <div className="text-2xl font-black text-red-600">{gameState.failedTickets}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      </div>
      </div>
    </>
  );
}

export default App;
