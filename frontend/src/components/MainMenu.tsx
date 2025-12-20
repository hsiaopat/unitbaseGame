interface MainMenuProps {
  onStartGame: () => void;
  onShowTutorial: () => void;
  onShowSettings: () => void;
}

export function MainMenu({ onStartGame, onShowTutorial, onShowSettings }: MainMenuProps) {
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
        {/* Title */}
        <div className="mb-8">
          <h1 className="text-6xl font-black text-center mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent animate-pulse">
            Property Manager
          </h1>

          {/* ASCII "CRISIS MODE" banner */}
          {/* Centered ASCII "CRISIS MODE" banner */}
          <div className="flex justify-center mb-6">
            <pre className="inline-block text-xs sm:text-[8px] md:text-[10px] lg:text-[12px] xl:text-[14px] font-mono text-red-600 animate-bounce whitespace-pre-wrap text-center leading-[0.8]">
          {`
                                                                                                                
                                                                                                      
█████▄ ▄▄▄▄   ▄▄▄  ▄▄▄▄  ▄▄▄▄▄ ▄▄▄▄  ▄▄▄▄▄▄ ▄▄ ▄▄   ██▄  ▄██  ▄▄▄  ▄▄  ▄▄  ▄▄▄   ▄▄▄▄ ▄▄▄▄▄ ▄▄▄▄      
██▄▄█▀ ██▄█▄ ██▀██ ██▄█▀ ██▄▄  ██▄█▄   ██   ▀███▀   ██ ▀▀ ██ ██▀██ ███▄██ ██▀██ ██ ▄▄ ██▄▄  ██▄█▄ ▀   
██     ██ ██ ▀███▀ ██    ██▄▄▄ ██ ██   ██     █     ██    ██ ██▀██ ██ ▀██ ██▀██ ▀███▀ ██▄▄▄ ██ ██ ▄   
                                                                                                      
                                                                                                      
                                                                                                      
▄█████ █████▄  ██ ▄█████ ██ ▄█████   ██▄  ▄██ ▄████▄ ████▄  ██████                                    
██     ██▄▄██▄ ██ ▀▀▀▄▄▄ ██ ▀▀▀▄▄▄   ██ ▀▀ ██ ██  ██ ██  ██ ██▄▄                                      
▀█████ ██   ██ ██ █████▀ ██ █████▀   ██    ██ ▀████▀ ████▀  ██▄▄▄▄                                    
                                                                                                      
          `}
            </pre>
          </div>
        </div>

        {/* Tagline */}
        <p className="text-xl text-center text-gray-700 mb-8 font-semibold">
          Can you survive chaos?
        </p>

        {/* Stats preview */}
        <div className="grid grid-cols-3 gap-4 mb-8 bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-xl">
          <div className="text-center">
            <pre className="text-sm font-bold text-blue-600 mb-1 inline-block leading-tight">
{` ___
|___|
  |  `}
            </pre>
            <div className="text-xs text-gray-500">Survive</div>
          </div>
          <div className="text-center">
            <pre className="text-sm font-bold text-green-600 mb-1 inline-block leading-tight">
{` ___
|$$$|
|___|`}
            </pre>
            <div className="text-xs text-gray-500">Budget</div>
          </div>
          <div className="text-center">
            <pre className="text-sm font-bold text-yellow-600 mb-1 inline-block leading-tight">
{` \\O/
 |
  / \\ `}
            </pre>
            <div className="text-xs text-gray-500">Satisfaction</div>
          </div>
        </div>
        <br></br>

        <div className="flex justify-center mt-8">
        <div
          onClick={onShowTutorial}
          className="bg-black text-white font-mono px-6 py-4 rounded-lg border-4 border-white shadow-xl cursor-pointer transform hover:scale-105 transition-transform duration-200"
        >
          <pre className="text-xs sm:text-[8px] md:text-[10px] lg:text-[12px] xl:text-[14px] leading-[0.8] text-center">
      {`                                                                     
      ▄█████ ██████ ▄████▄ █████▄  ██████    ▄████  ▄████▄ ██▄  ▄██ ██████       
      ▀▀▀▄▄▄   ██   ██▄▄██ ██▄▄██▄   ██     ██  ▄▄▄ ██▄▄██ ██ ▀▀ ██ ██▄▄         
      █████▀   ██   ██  ██ ██   ██   ██      ▀███▀  ██  ██ ██    ██ ██▄▄▄▄       
                                                                          
                                                                          `}
          </pre>
        </div>
      </div>
      <br></br>

        {/* Settings Button */}
        <div className="flex justify-center">
          <button
            onClick={onShowSettings}
            className="bg-gray-700 text-white font-mono px-8 py-3 rounded-lg border-2 border-gray-500 shadow-lg hover:bg-gray-600 transition-colors text-sm"
          >
            ⚙️ Settings
          </button>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center text-sm text-gray-500">
          Made by Patrick
        </div>
      </div>
    </div>
  );
}
