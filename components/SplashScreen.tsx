import React from 'react';
import { useState } from 'react';
import { QuizMode } from '../types';

interface SplashScreenProps {
  onStartGame: (mode: QuizMode, numQuestions: number) => void;
}

const SplashScreen: React.FC<SplashScreenProps> = ({ onStartGame }) => {
  const [mode, setMode] = useState<QuizMode>('MIXED');
  const [numQuestions, setNumQuestions] = useState(10);

  const modes: { id: QuizMode, name: string }[] = [
    { id: 'MIXED', name: 'おまかせ'},
    { id: 'EASY', name: 'やさしい' },
    { id: 'MEDIUM', name: 'ふつう' },
    { id: 'HARD', name: '鬼ムズ' },
  ];
  
  const questionCounts = [5, 10, 20];

  return (
    <div className="flex flex-col items-center justify-center h-full p-8 bg-[#FFF7E6] text-center">
      <div className="flex-grow flex flex-col items-center justify-center">
        <h1 className="text-4xl font-bold text-[#4FC3F7] font-orbitron">めっき博士になろう</h1>
        <p className="text-lg mt-2 text-gray-600">Plating Doctor</p>
        <div className="w-36 h-36 my-8">
            <svg viewBox="0 0 100 100" stroke="#4FC3F7">
                <g fill="none" stroke="currentColor" strokeWidth="10" strokeLinecap="round" transform="rotate(25 50 50)">
                    {/* C-shape: A circle with a gap created by stroke-dasharray */}
                    <circle cx="50" cy="50" r="42" strokeDasharray="230 34" />
                </g>
                <g fill="none" stroke="currentColor" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round">
                    {/* K-shape */}
                    <path d="M35 30V70" />
                    <path d="M60 30L35 50L60 70" />
                </g>
            </svg>
        </div>
      </div>

      <div className="w-full">
        <div className="mb-6">
          <p className="font-bold text-gray-700 mb-2">モードせんたく</p>
          <div className="grid grid-cols-2 gap-3">
            {modes.map(m => (
              <button
                key={m.id}
                onClick={() => setMode(m.id)}
                className={`p-3 rounded-lg font-bold transition-all text-sm ${
                  mode === m.id ? 'bg-[#4FC3F7] text-white shadow-md' : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
                }`}
              >
                {m.name}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-8">
          <p className="font-bold text-gray-700 mb-2">もんだいすう</p>
          <div className="flex justify-center bg-gray-200 rounded-lg p-1">
            {questionCounts.map(count => (
              <button
                key={count}
                onClick={() => setNumQuestions(count)}
                className={`w-1/3 p-2 rounded-md font-bold transition-colors ${
                  numQuestions === count ? 'bg-white text-[#4FC3F7] shadow' : 'text-gray-600'
                }`}
              >
                {count}問
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={() => onStartGame(mode, numQuestions)}
          className="w-full bg-[#FFB74D] text-white font-bold text-2xl py-4 rounded-xl shadow-lg hover:bg-orange-500 transform hover:scale-105 transition-transform"
        >
          スタート！
        </button>
      </div>
    </div>
  );
};

export default SplashScreen;