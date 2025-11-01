
import React from 'react';

interface ProgressBarProps {
  current: number;
  total: number;
  score: number;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ current, total, score }) => {
  const progressPercentage = (current / total) * 100;

  return (
    <div className="w-full mb-6">
        <div className="flex justify-between items-center mb-2 text-slate-300">
            <span className="font-bold text-lg">Question {current} of {total}</span>
            <span className="font-bold text-lg bg-green-500/20 text-green-300 px-3 py-1 rounded-full">Score: {score}</span>
        </div>
      <div className="w-full bg-slate-700 rounded-full h-4 overflow-hidden">
        <div
          className="bg-gradient-to-r from-purple-500 to-pink-500 h-4 rounded-full transition-all duration-500 ease-out"
          style={{ width: `${progressPercentage}%` }}
        ></div>
      </div>
    </div>
  );
};

export default ProgressBar;
