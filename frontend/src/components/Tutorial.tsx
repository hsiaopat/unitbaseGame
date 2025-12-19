interface TutorialProps {
  onStartGame: () => void;
  onBack: () => void;
}

export function Tutorial({ onStartGame, onBack }: TutorialProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-blue-600 to-cyan-600 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-4xl w-full">
        <h1 className="text-4xl font-black text-center mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          [?] How to Play
        </h1>

        <div className="space-y-6 mb-8">
          {/* Controls Section */}
          <div className="bg-blue-50 p-6 rounded-xl border-2 border-blue-200">
            <h2 className="text-2xl font-bold mb-4 text-blue-800 flex items-center gap-2">
              [⚙] Controls
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="flex items-center gap-3 bg-white p-3 rounded-lg">
                <pre className="text-xs font-bold text-blue-600 leading-tight">
{`  ^
< + >
  v`}
                </pre>
                <div>
                  <div className="font-bold">Arrow Keys</div>
                  <div className="text-sm text-gray-600">Move your avatar around</div>
                </div>
              </div>
              <div className="flex items-center gap-3 bg-white p-3 rounded-lg">
                <pre className="text-lg font-bold text-blue-600 leading-tight">
{`[_____]`}
                </pre>
                <div>
                  <div className="font-bold">Spacebar</div>
                  <div className="text-sm text-gray-600">Fix issues at houses</div>
                </div>
              </div>
            </div>
          </div>

          {/* Physical Tasks */}
          <div className="bg-orange-50 p-6 rounded-xl border-2 border-orange-200">
            <h2 className="text-2xl font-bold mb-4 text-orange-800 flex items-center gap-2">
              [⚒] Physical Tasks (Maintenance & Inspections)
            </h2>
            <ul className="space-y-2">
              <li className="flex items-start gap-2">
                <span className="text-lg font-bold text-red-600">(!)</span>
                <span>Houses with problems show a red <strong>!</strong> alert badge</span>
              </li>
              <li className="flex items-start gap-2">
                <pre className="text-xs font-bold text-blue-600 leading-tight">
{` O
/|\\
/ \\`}
                </pre>
                <span>Walk your avatar near the house (it will highlight)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-lg font-bold text-blue-600">[_]</span>
                <span>Press <strong>SPACE</strong> to fix the problem</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-lg font-bold text-green-600">[$]</span>
                <span>Costs more (human labor) but requires your attention</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-lg font-bold text-red-500">[!]</span>
                <span className="text-red-600 font-semibold">Fails after 45 seconds if not fixed!</span>
              </li>
            </ul>
          </div>

          {/* Admin Tasks */}
          <div className="bg-purple-50 p-6 rounded-xl border-2 border-purple-200">
            <h2 className="text-2xl font-bold mb-4 text-purple-800 flex items-center gap-2">
              [AI] Administrative Tasks (Paperwork)
            </h2>
            <ul className="space-y-2">
              <li className="flex items-start gap-2">
                <span className="text-lg font-bold text-purple-600">[≡]</span>
                <span>Leasing, vendor, accounting, and resident tasks appear below the game board</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-lg font-bold text-purple-600">[▶]</span>
                <span>Click <strong>"Assign to AI Robot"</strong> to delegate</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-lg font-bold text-green-600">[$]</span>
                <span>Much cheaper than physical work!</span>
              </li>
              <li className="flex items-start gap-2">
                <pre className="text-xs font-bold text-purple-600 leading-tight">
{`[o_o]
 |X|
/|_|\\`}
                </pre>
                <span>Watch the AI robot work on the right side</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-lg font-bold text-red-500">[!]</span>
                <span className="text-red-600 font-semibold">Fails after 30 seconds if not assigned!</span>
              </li>
            </ul>
          </div>

          {/* Win/Lose Conditions */}
          <div className="bg-green-50 p-6 rounded-xl border-2 border-green-200">
            <h2 className="text-2xl font-bold mb-4 text-green-800 flex items-center gap-2">
              [★] Win Condition
            </h2>
            <div className="bg-white p-4 rounded-lg">
              <p className="text-lg font-semibold text-center mb-3">
                Survive 3 minutes with satisfaction {'>'} 50% and budget {'>'} $0
              </p>
              <div className="grid grid-cols-3 gap-3 text-center text-sm">
                <div>
                  <pre className="text-sm font-bold text-yellow-600 mb-1 inline-block leading-tight">
{` \\O/
  |
 / \\ `}
                  </pre>
                  <div className="font-bold">Keep tenants happy</div>
                </div>
                <div>
                  <pre className="text-sm font-bold text-green-600 mb-1 inline-block leading-tight">
{` ___
|$$$|
|___|`}
                  </pre>
                  <div className="font-bold">Manage budget</div>
                </div>
                <div>
                  <pre className="text-sm font-bold text-blue-600 mb-1 inline-block leading-tight">
{` ___
|___|
  |  `}
                  </pre>
                  <div className="font-bold">Act fast!</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4">
          <button
            onClick={onBack}
            className="flex-1 bg-gray-500 text-white py-4 px-6 rounded-xl text-lg font-bold hover:bg-gray-600 transform hover:scale-105 transition-all duration-200 shadow-lg"
          >
            [←] Back to Menu
          </button>
          <button
            onClick={onStartGame}
            className="flex-1 bg-gradient-to-r from-green-500 to-emerald-600 text-white py-4 px-6 rounded-xl text-xl font-black hover:from-green-600 hover:to-emerald-700 transform hover:scale-105 transition-all duration-200 shadow-lg"
          >
            [▶] Start Game!
          </button>
        </div>
      </div>
    </div>
  );
}
