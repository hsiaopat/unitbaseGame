import { useState } from 'react';

interface TutorialProps {
  onStartGame: () => void;
  onBack: () => void;
}

interface TutorialStep {
  title: string;
  content: JSX.Element;
  bubbleColor: string;
}

export function Tutorial({ onStartGame, onBack }: TutorialProps) {
  const [currentStep, setCurrentStep] = useState(0);

  const steps: TutorialStep[] = [
    {
      title: 'Introduction',
      bubbleColor: 'bg-gradient-to-br from-purple-50 to-blue-50 border-purple-300',
      content: (
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-3 text-purple-800">
            Hello, I’m your AI Guide!
          </h2>
          <p className="text-base text-gray-700 mb-2">
            Welcome to <span className="font-bold text-purple-600">Property Manager: CRISIS MODE</span>
          </p>
          <p className="text-sm text-gray-600">
            I’ll teach you how to survive absolute chaos.
          </p>
        </div>
      ),
    },
    {
      title: 'Controls',
      bubbleColor: 'bg-gradient-to-br from-blue-50 to-cyan-50 border-blue-300',
      content: (
        <div className="text-center">
          <h2 className="text-xl font-bold mb-4 text-blue-800">Controls</h2>
          <div className="space-y-3">
            <div className="flex items-center justify-center gap-3 bg-white p-3 rounded-lg shadow-sm">
              <pre className="text-xs font-bold text-blue-600 leading-tight">
{`  ^
    < + >  
  v`}
              </pre>
              <span className="text-sm">Move with arrow keys</span>
            </div>
            <div className="flex items-center justify-center gap-3 bg-white p-3 rounded-lg shadow-sm">
              <pre className="text-xs font-bold text-blue-600 leading-tight">
{` [SPACE] `}
              </pre>
              <span className="text-sm">Fix nearby house issues</span>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: 'Physical Tasks',
      bubbleColor: 'bg-gradient-to-br from-orange-50 to-red-50 border-orange-300',
      content: (
        <div className="text-center">
          <h2 className="text-xl font-bold mb-3 text-orange-800">
            Physical Tasks
          </h2>
          <ul className="space-y-2 text-sm text-left inline-block">
            <li>Walk to highlighted houses</li>
            <li>Press SPACE to fix issues</li>
            <li className="text-red-600 font-semibold">
              Fail after 45 seconds if ignored
            </li>
          </ul>
        </div>
      ),
    },
    {
      title: 'Admin Tasks',
      bubbleColor: 'bg-gradient-to-br from-purple-50 to-pink-50 border-purple-300',
      content: (
        <div className="text-center">
          <h2 className="text-xl font-bold mb-3 text-purple-800">
            Admin Tasks (AI)
          </h2>
          <ul className="space-y-2 text-sm text-left inline-block">
            <li>Appear in the right panel</li>
            <li>Assign them to the AI Robot</li>
            <li className="text-red-600 font-semibold">
              Fail after 30 seconds if ignored
            </li>
          </ul>
        </div>
      ),
    },
    {
      title: 'Win Condition',
      bubbleColor: 'bg-gradient-to-br from-green-50 to-emerald-50 border-green-300',
      content: (
        <div className="text-center">
          <h2 className="text-xl font-bold mb-3 text-green-800">
            Win Condition
          </h2>
          <p className="text-sm font-semibold">
            Survive with:
          </p>
          <ul className="text-sm mt-2 space-y-1">
            <span className="text-sm">Satisfaction &gt; 50%</span>
            <span className="text-sm">Budget &gt; $0</span>
          </ul>
        </div>
      ),
    },
  ];

  const step = steps[currentStep];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-blue-600 to-cyan-600 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl p-8 w-full max-w-3xl">

        {/* Title */}
        <h1 className="text-4xl font-black text-center mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          How to Play
        </h1>

        {/* Robot */}
        <div className="flex justify-center mb-4">
          <pre className="text-3xl font-bold text-indigo-600 leading-tight animate-pulse">
{`  [o_o]
   |X|
  /|_|\\
   | |
  _| |_`}
          </pre>
        </div>

        {/* Dialog Bubble */}
        <div className="flex justify-center">
          <div className="relative w-full max-w-sm">
            <div
              className={`${step.bubbleColor} p-8 rounded-3xl border-4 shadow-[10px_10px_0px_0px_rgba(0,0,0,0.3)]`}
              style={{ fontFamily: '"Courier New", monospace' }}
            >
              {step.content}
            </div>
          </div>
        </div>

        {/* Progress Dots */}
        <div className="flex justify-center gap-2 mt-6">
          {steps.map((_, i) => (
            <div
              key={i}
              className={`w-3 h-3 rounded-full ${
                i === currentStep
                  ? 'bg-indigo-600 scale-125'
                  : i < currentStep
                  ? 'bg-green-500'
                  : 'bg-gray-300'
              }`}
            />
          ))}
        </div>
        <br></br>
        <br></br>

        {/* Buttons */}
        <div className="flex justify-center mt-12">
          <div className="flex gap-16 flex-wrap justify-center">
            {currentStep > 0 && (
              <div
                onClick={() => setCurrentStep(currentStep - 1)}
                className="bg-black text-white font-mono px-6 py-4 rounded-lg border-4 border-white shadow-xl cursor-pointer transform hover:scale-105 transition-transform duration-200"
              >
                <pre className="text-xs leading-[0.8] text-center">
{`                            
                            
  █████▄ ▄████▄ ▄█████ ██ ▄█▀ 
  ██▄▄██ ██▄▄██ ██     ████   
  ██▄▄█▀ ██  ██ ▀█████ ██ ▀█▄ 

                            `}
                </pre>
              </div>
            )}

            {currentStep < steps.length - 1 ? (
              <div
                onClick={() => setCurrentStep(currentStep + 1)}
                className="bg-black text-white font-mono px-6 py-4 rounded-lg border-4 border-white shadow-xl cursor-pointer transform hover:scale-105 transition-transform duration-200"
              >
                <pre className="text-xs leading-[0.8] text-center">
{`                                                      
                                                      
  ▄█████ ▄████▄ ███  ██ ██████ ██ ███  ██ ██  ██ ██████ 
  ██     ██  ██ ██ ▀▄██   ██   ██ ██ ▀▄██ ██  ██ ██▄▄   
  ▀█████ ▀████▀ ██   ██   ██   ██ ██   ██ ▀████▀ ██▄▄▄▄ 
                                                      `}
                </pre>
              </div>
            ) : (
              <>
                <div
                  onClick={onBack}
                  className="bg-black text-white font-mono px-6 py-4 rounded-lg border-4 border-white shadow-xl cursor-pointer transform hover:scale-105 transition-transform duration-200"
                >
                  <pre className="text-xs leading-[0.8] text-center">
{`

  ██▄  ▄██ ██████ ███  ██ ██  ██  
  ██ ▀▀ ██ ██▄▄   ██ ▀▄██ ██  ██  
  ██    ██ ██▄▄▄▄ ██   ██ ▀████▀  `}
                  </pre>
                </div>
                <div
                  onClick={onStartGame}
                  className="bg-black text-white font-mono px-6 py-4 rounded-lg border-4 border-white shadow-xl cursor-pointer transform hover:scale-105 transition-transform duration-200"
                >
                  <pre className="text-xs leading-[0.8] text-center">
{`

  █████▄ ██     ▄████▄ ██  ██ 
  ██▄▄█▀ ██     ██▄▄██  ▀██▀  
  ██     ██████ ██  ██   ██ `}
                  </pre>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
