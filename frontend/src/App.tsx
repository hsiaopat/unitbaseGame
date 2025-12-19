import { useState } from 'react';
import { useAvatarGame } from './hooks/useAvatarGame';
import { Avatar } from './components/Avatar';
import { House } from './components/House';
import { AIRobot } from './components/AIRobot';
import { GameStats } from './components/GameStats';
import { GameOver } from './components/GameOver';
import { MainMenu } from './components/MainMenu';
import { Tutorial } from './components/Tutorial';

type Screen = 'menu' | 'tutorial' | 'game';

function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('menu');
  const {
    gameState,
    isPlaying,
    startGame,
    moveAvatar,
    assignToAI,
    checkNearbyHouse,
  } = useAvatarGame();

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

  const handleBackToMenu = () => {
    setCurrentScreen('menu');
  };

  // Show main menu
  if (currentScreen === 'menu') {
    return <MainMenu onStartGame={handleStartGame} onShowTutorial={handleShowTutorial} />;
  }

  // Show tutorial
  if (currentScreen === 'tutorial') {
    return <Tutorial onStartGame={handleStartGame} onBack={handleBackToMenu} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 relative">

      {/* ======================== */}
      {/* Admin Tasks Panel - Docked Right */}
      {/* ======================== */}
      <div className="fixed top-1/2 right-0 -translate-y-1/2 z-[999]">
        <div className="bg-white rounded-l-lg shadow-xl p-4 border-2 border-purple-300 w-80 max-h-[600px] overflow-y-auto">
          <div className="text-center mb-3">
            <h2 className="text-lg font-bold text-purple-800">Admin Tasks</h2>
            <div className="text-sm text-gray-600">
              ({gameState.activeTickets.length} pending)
            </div>
          </div>

          {gameState.activeTickets.length === 0 ? (
            <p className="text-gray-500 text-center py-4 text-sm">No admin tasks</p>
          ) : (
            <div className="space-y-3">
              {gameState.activeTickets.map((ticket) => (
                <div
                  key={ticket.id}
                  className="border-2 border-purple-300 bg-purple-50 rounded-lg p-3 hover:shadow-md transition-shadow"
                >
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-xs">{ticket.title}</h3>
                    <span className="text-xs px-2 py-1 bg-white rounded">{ticket.type}</span>
                  </div>

                  <p className="text-xs text-gray-700 mb-2 line-clamp-2">{ticket.description}</p>

                  <div className="flex justify-between items-center mb-2 text-xs">
                    <span className="text-red-600 font-semibold">Urgency: {ticket.urgency}/5</span>
                    <span className="text-green-700 font-bold">AI: ${ticket.aiCost}</span>
                  </div>

                  <button
                    onClick={() => assignToAI(ticket.id)}
                    className="w-full bg-green-600 text-white py-2 rounded text-xs font-semibold hover:bg-green-700 transition-colors"
                  >
                    Assign to AI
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
      <div className="max-w-7xl mx-auto p-4">
        <h1 className="text-3xl font-bold text-center mb-4 text-gray-800">
          Property Manager: Crisis Mode
        </h1>

        <GameStats gameState={gameState} />

        {/* Game Board */}
        <div
          className="bg-green-100 rounded-lg shadow-lg mb-4 relative overflow-hidden border-4 border-green-800"
          style={{ height: '650px' }}
        >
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
            <div className="font-bold mb-1">Controls:</div>
            <div>Arrow Keys: Move</div>
            <div>Space: Fix (when near house)</div>
          </div>
        </div>

        {/* AI Robot */}
        <AIRobot workingTickets={gameState.aiWorkingTickets} completedCount={gameState.completedTickets} />

        {gameState.isGameOver && <GameOver gameState={gameState} onRestart={handleStartGame} />}

        {/* Back to Menu button */}
        {!gameState.isGameOver && (
          <button
            onClick={handleBackToMenu}
            className="fixed top-4 left-4 bg-gray-700 bg-opacity-80 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-gray-800 transition-colors shadow-lg z-50"
          >
            ← Menu
          </button>
        )}
      </div>
    </div>
  );
}

export default App;
