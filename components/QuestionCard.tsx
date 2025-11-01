
import React, { useState, useEffect, useMemo } from 'react';
import { Question, QuestionType, AnswerOption } from '../types';
import { playCorrectSound, playIncorrectSound, playClickSound } from '../services/soundService';
import { CheckIcon, XIcon } from './Icons';

interface QuestionCardProps {
  question: Question;
  onAnswer: (answer: string | string[], isCorrect: boolean) => void;
  onNext: () => void;
  questionNumber: number;
  totalQuestions: number;
}

// Fisher-Yates shuffle algorithm
const shuffleArray = <T,>(array: T[]): T[] => {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
};

const QuestionCard: React.FC<QuestionCardProps> = ({ question, onAnswer, onNext }) => {
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [unscrambledAnswer, setUnscrambledAnswer] = useState<string[]>([]);
  const [answerStatus, setAnswerStatus] = useState<'unanswered' | 'correct' | 'incorrect'>('unanswered');

  const shuffledOptions = useMemo(() => 
    question.options ? shuffleArray(question.options) : [], 
  [question.options]);

  const shuffledUnscrambleWords = useMemo(() => 
    question.unscrambleWords ? shuffleArray(question.unscrambleWords) : [],
  [question.unscrambleWords]);

  const [wordBank, setWordBank] = useState<string[]>(shuffledUnscrambleWords);

  useEffect(() => {
    setSelectedAnswer(null);
    setAnswerStatus('unanswered');
    setUnscrambledAnswer([]);
    setWordBank(question.unscrambleWords ? shuffleArray(question.unscrambleWords) : []);
  }, [question]);

  const handleOptionClick = (option: AnswerOption) => {
    if (answerStatus !== 'unanswered') return;

    playClickSound();
    setSelectedAnswer(option.text);
    const isCorrect = option.isCorrect;
    
    if (isCorrect) {
      setAnswerStatus('correct');
      playCorrectSound();
    } else {
      setAnswerStatus('incorrect');
      playIncorrectSound();
    }
    onAnswer(option.text, isCorrect);
  };
  
  const handleUnscrambleCheck = () => {
    if (answerStatus !== 'unanswered') return;

    const userAnswerString = unscrambledAnswer.join(' ');
    const isCorrect = userAnswerString === question.correctAnswer;

    if (isCorrect) {
      setAnswerStatus('correct');
      playCorrectSound();
    } else {
      setAnswerStatus('incorrect');
      playIncorrectSound();
    }
    onAnswer(unscrambledAnswer, isCorrect);
  };

  const addWordToAnswer = (word: string, index: number) => {
    playClickSound();
    setUnscrambledAnswer(prev => [...prev, word]);
    setWordBank(prev => prev.filter((_, i) => i !== index));
  };
  
  const removeWordFromAnswer = (word: string, index: number) => {
    playClickSound();
    setWordBank(prev => [...prev, word]);
    setUnscrambledAnswer(prev => prev.filter((_, i) => i !== index));
  };

  const getOptionClass = (option: AnswerOption) => {
    if (answerStatus === 'unanswered') {
      return 'bg-slate-800 hover:bg-purple-800/50 border-slate-700';
    }
    if (option.isCorrect) {
      return 'bg-green-500/30 border-green-500';
    }
    if (selectedAnswer === option.text && !option.isCorrect) {
      return 'bg-red-500/30 border-red-500';
    }
    return 'bg-slate-800 border-slate-700 opacity-60';
  };

  const renderQuestionText = () => {
    if (Array.isArray(question.questionText)) {
      return (
        <p className="text-xl md:text-2xl text-slate-300">
            {question.questionText[0]}
            <span className="inline-block bg-slate-700 text-transparent rounded-md mx-2 px-4 select-none">____</span>
            {question.questionText[1]}
        </p>
      );
    }
    return <p className="text-xl md:text-2xl text-slate-300">{question.questionText}</p>;
  };

  return (
    <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6 md:p-8 shadow-2xl backdrop-blur-sm">
      <div className="mb-6">
        <p className="text-sm font-semibold text-purple-400 mb-2">{question.category}</p>
        <div className="min-h-[6rem] flex items-center">{renderQuestionText()}</div>
      </div>

      {question.type === QuestionType.UNSCRAMBLE ? (
        <div>
          <div className="mb-4 p-4 border-2 border-dashed border-slate-600 rounded-lg min-h-[5rem] bg-slate-900/50 flex flex-wrap gap-2 items-center">
             {unscrambledAnswer.map((word, index) => (
                <button key={`${word}-${index}`} onClick={() => removeWordFromAnswer(word, index)} className="px-3 py-1 bg-purple-600 rounded-md text-white transition-transform transform hover:scale-105">
                    {word}
                </button>
             ))}
             {unscrambledAnswer.length === 0 && <span className="text-slate-500">Your sentence will appear here...</span>}
          </div>
          <div className="mb-4 flex flex-wrap gap-2">
            {wordBank.map((word, index) => (
                <button key={`${word}-${index}`} onClick={() => addWordToAnswer(word, index)} className="px-3 py-1 bg-slate-700 hover:bg-slate-600 rounded-md text-slate-200 transition-colors">
                    {word}
                </button>
            ))}
          </div>
           {answerStatus === 'unanswered' && (
             <button onClick={handleUnscrambleCheck} disabled={unscrambledAnswer.length === 0} className="w-full mt-4 bg-purple-600 text-white font-bold py-3 rounded-lg hover:bg-purple-700 disabled:bg-slate-600 disabled:cursor-not-allowed transition-colors">
               Check Answer
             </button>
           )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {shuffledOptions.map((option) => (
            <button
              key={option.text}
              onClick={() => handleOptionClick(option)}
              disabled={answerStatus !== 'unanswered'}
              className={`p-4 rounded-lg border text-left transition-all duration-300 ${getOptionClass(option)}`}
            >
              {option.text}
            </button>
          ))}
        </div>
      )}

      {answerStatus !== 'unanswered' && (
        <div className={`mt-6 p-4 rounded-lg flex items-start gap-4 ${answerStatus === 'correct' ? 'bg-green-500/10' : 'bg-red-500/10'}`}>
          {answerStatus === 'correct' ? <CheckIcon className="w-8 h-8 text-green-400 flex-shrink-0 mt-1" /> : <XIcon className="w-8 h-8 text-red-400 flex-shrink-0 mt-1" />}
          <div>
            <h3 className={`text-lg font-bold ${answerStatus === 'correct' ? 'text-green-300' : 'text-red-300'}`}>
              {answerStatus === 'correct' ? 'Correct!' : 'Incorrect'}
            </h3>
            {answerStatus === 'incorrect' && question.type !== QuestionType.UNSCRAMBLE && <p className="text-slate-300">Correct answer: <span className="font-bold">{question.correctAnswer}</span></p>}
            {answerStatus === 'incorrect' && question.type === QuestionType.UNSCRAMBLE && <p className="text-slate-300">Correct sentence: <span className="font-bold">{question.correctAnswer}</span></p>}
            <p className="text-slate-400 mt-1">{question.explanation}</p>
            <button onClick={onNext} className="mt-4 bg-slate-600 text-white font-bold py-2 px-6 rounded-lg hover:bg-slate-500 transition-colors">
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default QuestionCard;
