interface MainMenuProps {
  onStartGame: () => void;
  onShowTutorial: () => void;
}

export function MainMenu({ onStartGame, onShowTutorial }: MainMenuProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-800 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <pre className="absolute top-20 left-10 text-3xl font-bold text-white animate-bounce opacity-20 leading-tight">
{`   /\\
  /  \\
 /____\\
 |    |
 | [] |
 |____|`}
        </pre>
        <pre className="absolute top-40 right-20 text-2xl font-bold text-white animate-pulse opacity-20 leading-tight">
{` [o_o]
  |X|
 /| |\\
  | |
 _| |_`}
        </pre>
        <pre className="absolute bottom-20 left-1/4 text-3xl font-bold text-white animate-bounce opacity-20 animation-delay-1000 leading-tight">
{`  O
 /|\\
 / \\`}
        </pre>
      </div>

      <div className="bg-white bg-opacity-95 backdrop-blur-sm rounded-2xl shadow-2xl p-12 max-w-2xl w-full relative z-10 transform hover:scale-105 transition-transform duration-300">
        {/* Title with gradient */}
        <div className="mb-8">
          <h1 className="text-6xl font-black text-center mb-2 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent animate-pulse">
            Property Manager
          </h1>
          <h2 className="text-4xl font-bold text-center text-red-600 mb-4 animate-bounce">
            CRISIS MODE
          </h2>
          <div className="flex justify-center gap-6 mb-6">
            <pre className="text-xs font-bold text-amber-800 animate-bounce leading-tight">
{` /\\
/__\\
|[]|
|__|`}
            </pre>
            <pre className="text-xs font-bold text-red-600 animate-bounce animation-delay-200 leading-tight">
{` ^^^
//^\\\\
^^^^^`}
            </pre>
            <pre className="text-xs font-bold text-purple-600 animate-bounce animation-delay-400 leading-tight">
{`[o_o]
 |X|
/|_|\\`}
            </pre>
            <pre className="text-xs font-bold text-yellow-600 animate-bounce animation-delay-600 leading-tight">
{`\\|/
-*-
/|\\`}
            </pre>
          </div>
        </div>

        {/* Tagline */}
        <p className="text-xl text-center text-gray-700 mb-8 font-semibold">
          Can you survive 3 minutes of chaos?
        </p>

        {/* Stats preview */}
        <div className="grid grid-cols-3 gap-4 mb-8 bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-xl">
          <div className="text-center">
            <pre className="text-sm font-bold text-blue-600 mb-1 inline-block leading-tight">
{` ___
|___|
  |  `}
            </pre>
            <div className="text-sm font-bold text-gray-700">3 Minutes</div>
            <div className="text-xs text-gray-500">Survive</div>
          </div>
          <div className="text-center">
            <pre className="text-sm font-bold text-green-600 mb-1 inline-block leading-tight">
{` ___
|$$$|
|___|`}
            </pre>
            <div className="text-sm font-bold text-gray-700">$10,000</div>
            <div className="text-xs text-gray-500">Budget</div>
          </div>
          <div className="text-center">
            <pre className="text-sm font-bold text-yellow-600 mb-1 inline-block leading-tight">
{` \\O/
  |
 / \\ `}
            </pre>
            <div className="text-sm font-bold text-gray-700">100%</div>
            <div className="text-xs text-gray-500">Satisfaction</div>
          </div>
        </div>

        {/* Buttons */}
        <div className="space-y-4">
          <button
            onClick={onStartGame}
            className="w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white py-4 px-8 rounded-xl text-2xl font-black hover:from-green-600 hover:to-emerald-700 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl"
          >
            [▶] START GAME
          </button>

          <button
            onClick={onShowTutorial}
            className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white py-4 px-8 rounded-xl text-xl font-bold hover:from-blue-600 hover:to-indigo-700 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl"
          >
            [?] HOW TO PLAY
          </button>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center text-sm text-gray-500">
          Built with React + TypeScript + Tailwind CSS
        </div>
      </div>
    </div>
  );
}
