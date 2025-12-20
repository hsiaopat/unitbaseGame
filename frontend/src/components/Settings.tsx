import { useState } from 'react';

export interface GameSettings {
  initialBudget: number;
  initialSatisfaction: number;
  gameDuration: number;
}

interface SettingsProps {
  onBack: () => void;
  onSave: (settings: GameSettings) => void;
  currentSettings: GameSettings;
}

export function Settings({ onBack, onSave, currentSettings }: SettingsProps) {
  const [budget, setBudget] = useState(currentSettings.initialBudget);
  const [satisfaction, setSatisfaction] = useState(currentSettings.initialSatisfaction);
  const [duration, setDuration] = useState(currentSettings.gameDuration);

  const handleSave = () => {
    onSave({
      initialBudget: budget,
      initialSatisfaction: satisfaction,
      gameDuration: duration,
    });
    onBack();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-800 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl p-12 max-w-2xl w-full">
        <h1 className="text-4xl font-black text-center mb-8 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          ⚙️ Game Settings
        </h1>

        <div className="space-y-8">
          {/* Budget Setting */}
          <div>
            <label className="block text-lg font-black text-gray-800 mb-3" style={{ fontFamily: '"Courier New", monospace' }}>
              STARTING BUDGET: ${budget.toLocaleString()}
            </label>
            <input
              type="range"
              min="5000"
              max="20000"
              step="1000"
              value={budget}
              onChange={(e) => setBudget(Number(e.target.value))}
              className="w-full h-3 rounded-lg appearance-none cursor-pointer"
              style={{
                background: `linear-gradient(to right, #15803d 0%, #15803d ${((budget - 5000) / 15000) * 100}%, #e5e7eb ${((budget - 5000) / 15000) * 100}%, #e5e7eb 100%)`
              }}
            />
            <div className="flex justify-between text-base font-black text-gray-700 mt-2" style={{ fontFamily: '"Courier New", monospace' }}>
              <span>$5,000</span>
              <span>$20,000</span>
            </div>
          </div>
          <br></br>

          {/* Satisfaction Setting */}
          <div>
            <label className="block text-lg font-black text-gray-800 mb-3" style={{ fontFamily: '"Courier New", monospace' }}>
              STARTING SATISFACTION: {satisfaction}%
            </label>
            <input
              type="range"
              min="50"
              max="100"
              step="10"
              value={satisfaction}
              onChange={(e) => setSatisfaction(Number(e.target.value))}
              className="w-full h-3 rounded-lg appearance-none cursor-pointer"
              style={{
                background: `linear-gradient(to right, #15803d 0%, #15803d ${((satisfaction - 50) / 50) * 100}%, #e5e7eb ${((satisfaction - 50) / 50) * 100}%, #e5e7eb 100%)`
              }}
            />
            <div className="flex justify-between text-base font-black text-gray-700 mt-2" style={{ fontFamily: '"Courier New", monospace' }}>
              <span>50%</span>
              <span>100%</span>
            </div>
          </div>

          <br></br>
          {/* Duration Setting */}
          <div>
            <label className="block text-lg font-black text-gray-800 mb-3" style={{ fontFamily: '"Courier New", monospace' }}>
              GAME DURATION: {Math.floor(duration / 60)}:{(duration % 60).toString().padStart(2, '0')}
            </label>
            <input
              type="range"
              min="60"
              max="300"
              step="30"
              value={duration}
              onChange={(e) => setDuration(Number(e.target.value))}
              className="w-full h-3 rounded-lg appearance-none cursor-pointer"
              style={{
                background: `linear-gradient(to right, #15803d 0%, #15803d ${((duration - 60) / 240) * 100}%, #e5e7eb ${((duration - 60) / 240) * 100}%, #e5e7eb 100%)`
              }}
            />
            <div className="flex justify-between text-base font-black text-gray-700 mt-2" style={{ fontFamily: '"Courier New", monospace' }}>
              <span>1:00</span>
              <span>5:00</span>
            </div>
          </div>
        </div>
        <br></br>
        {/* Buttons */}
        <div className="flex gap-12 mt-12 justify-center">
          <div
            onClick={onBack}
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
          <div
            onClick={handleSave}
            className="bg-black text-white font-mono px-6 py-4 rounded-lg border-4 border-white shadow-xl cursor-pointer transform hover:scale-105 transition-transform duration-200"
          >
            <pre className="text-xs leading-[0.8] text-center">
{`                            
                            
  ▄█████ ▄████▄ ██  ██ ██████  
  ▀▀▀▄▄▄ ██▄▄██ ██▄▄██ ██▄▄    
  █████▀ ██  ██  ▀██▀  ██▄▄▄▄  
                            `}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
