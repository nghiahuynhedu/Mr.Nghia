
import React from 'react';
import { UserAnswer, Question } from '../types';
import { RefreshIcon, CheckIcon, XIcon } from './Icons';

interface ResultsSummaryProps {
  userAnswers: UserAnswer[];
  questions: Question[];
  score: number;
  onRestart: () => void;
}

const ResultsSummary: React.FC<ResultsSummaryProps> = ({ userAnswers, questions, score, onRestart }) => {
  const incorrectAnswers = userAnswers.filter(answer => !answer.isCorrect);
  const totalQuestions = questions.length;
  const percentage = Math.round((score / totalQuestions) * 100);

  const getQuestionById = (id: number) => questions.find(q => q.id === id);

  return (
    <div className="w-full max-w-3xl mx-auto bg-slate-800/50 border border-slate-700 rounded-2xl p-6 md:p-8 shadow-2xl text-center animate-fade-in">
      <h2 className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600 mb-2">
        Quiz Complete!
      </h2>
      <p className="text-slate-300 text-lg mb-6">
        You scored {score} out of {totalQuestions}.
      </p>

      <div className="w-48 h-48 mx-auto mb-8 flex items-center justify-center rounded-full bg-slate-900/50"
        style={{background: `conic-gradient(#4f46e5 ${percentage}%, #334155 0)`}}>
        <div className="w-40 h-40 rounded-full bg-slate-800 flex items-center justify-center">
            <span className="text-5xl font-bold text-white">{percentage}%</span>
        </div>
      </div>

      {incorrectAnswers.length > 0 && (
        <div className="text-left mb-8">
          <h3 className="text-2xl font-bold text-slate-200 mb-4 border-b border-slate-600 pb-2">Review Your Mistakes</h3>
          <div className="space-y-6 max-h-80 overflow-y-auto pr-2">
            {incorrectAnswers.map((userAnswer) => {
              const question = getQuestionById(userAnswer.questionId);
              if (!question) return null;
              return (
                <div key={question.id} className="bg-slate-900/70 p-4 rounded-lg border border-slate-700">
                  <p className="font-semibold text-slate-300 mb-2">{question.questionText}</p>
                  <div className="flex items-center gap-2 text-red-400 mb-1">
                    <XIcon className="w-5 h-5" />
                    <p>Your answer: <span className="font-mono bg-red-900/50 px-1 rounded">{Array.isArray(userAnswer.answer) ? userAnswer.answer.join(' ') : userAnswer.answer}</span></p>
                  </div>
                   <div className="flex items-center gap-2 text-green-400">
                    <CheckIcon className="w-5 h-5" />
                    <p>Correct answer: <span className="font-mono bg-green-900/50 px-1 rounded">{question.correctAnswer}</span></p>
                  </div>
                  <p className="text-sm text-slate-400 mt-2 pt-2 border-t border-slate-700">{question.explanation}</p>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <button
        onClick={onRestart}
        className="mt-4 bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-8 rounded-full text-lg transition-all duration-300 transform hover:scale-105 shadow-lg shadow-purple-500/50 flex items-center justify-center gap-2 mx-auto"
      >
        <RefreshIcon className="w-6 h-6" />
        Try Again
      </button>
    </div>
  );
};

export default ResultsSummary;
