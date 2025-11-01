
import React, { useState, useCallback } from 'react';
import { questions } from './data/questions';
import QuestionCard from './components/QuestionCard';
import ResultsSummary from './components/ResultsSummary';
import ProgressBar from './components/ProgressBar';
import { UserAnswer, Question } from './types';
import { playStartSound } from './services/soundService';

const App: React.FC = () => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [userAnswers, setUserAnswers] = useState<UserAnswer[]>([]);
  const [showResults, setShowResults] = useState<boolean>(false);
  const [isStarted, setIsStarted] = useState<boolean>(false);

  const handleAnswer = useCallback((answer: string | string[], isCorrect: boolean) => {
    setUserAnswers(prev => [
      ...prev,
      {
        questionId: questions[currentQuestionIndex].id,
        answer,
        isCorrect,
      },
    ]);
  }, [currentQuestionIndex]);

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      setShowResults(true);
    }
  };

  const handleRestart = () => {
    setCurrentQuestionIndex(0);
    setUserAnswers([]);
    setShowResults(false);
    setIsStarted(true);
    playStartSound();
  };

  const handleStart = () => {
    setIsStarted(true);
    playStartSound();
  };

  const score = userAnswers.filter(a => a.isCorrect).length;

  if (!isStarted) {
    return (
      <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center p-4">
        <div className="text-center max-w-2xl">
          <h1 className="text-4xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600 mb-4">
            AI & Reported Speech Practice
          </h1>
          <p className="text-lg md:text-xl text-slate-300 mb-8">
            Ready to test your knowledge on AI vocabulary and reported speech grammar? Let's begin!
          </p>
          <button
            onClick={handleStart}
            className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-8 rounded-full text-xl transition-all duration-300 transform hover:scale-105 shadow-lg shadow-purple-500/50"
          >
            Start Quiz
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 to-gray-900 flex flex-col items-center justify-center p-4 sm:p-6 md:p-8 transition-opacity duration-500">
      <div className="w-full max-w-3xl mx-auto">
        {!showResults ? (
          <>
            <ProgressBar current={currentQuestionIndex + 1} total={questions.length} score={score} />
            <QuestionCard
              question={questions[currentQuestionIndex]}
              onAnswer={handleAnswer}
              onNext={handleNext}
              questionNumber={currentQuestionIndex + 1}
              totalQuestions={questions.length}
            />
          </>
        ) : (
          <ResultsSummary
            userAnswers={userAnswers}
            questions={questions}
            score={score}
            onRestart={handleRestart}
          />
        )}
      </div>
    </div>
  );
};

export default App;
