import React, { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ChevronLeft, ChevronRight, RotateCcw, Home, CheckCircle2, XCircle, Heart, Clock, Target, AlertCircle } from "lucide-react";
import { sampleQuestions } from "../utils/sampleQuestions";
import WavyGrid from "../Components/background";

export default function GamePage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { gameMode, selectedTopics, config, accentColor } = location.state || {};

  // If no state, redirect to home
  useEffect(() => {
    if (!gameMode) {
      navigate('/home');
    }
  }, [gameMode, navigate]);

  if (!gameMode) return null;

  const isQuestionMode = gameMode === "BASED ON QUESTIONS";
  const isTimeMode = gameMode === "AGAINST TIME";
  const isSurvivalMode = gameMode === "CAN YOU SURVIVE!!";

  // Filter questions based on selected topics
  const filteredQuestions = useMemo(() => {
    if (!selectedTopics) return sampleQuestions;

    const selectedUnitIds = Object.values(selectedTopics).flatMap(ch => ch.units);

    // Map 'u1' -> 1, 'u2' -> 2, etc.
    const selectedUnitNumbers = selectedUnitIds.map(id => {
      if (id === 'chapter-only') return null; // Handle special case if any
      return parseInt(id.replace('u', ''));
    }).filter(n => n !== null);

    let questions = sampleQuestions.filter(q => selectedUnitNumbers.includes(q.unitNumber));

    if (questions.length === 0) questions = sampleQuestions; // Fallback if no questions found for selection

    // Shuffle
    return [...questions].sort(() => Math.random() - 0.5);
  }, [selectedTopics]);

  const totalQuestions = isQuestionMode ? config.value : filteredQuestions.length;
  const gameQuestions = useMemo(() => {
    if (isQuestionMode) return filteredQuestions.slice(0, totalQuestions);
    return filteredQuestions; // For time/survival, we might need more, but this is a start
  }, [filteredQuestions, isQuestionMode, totalQuestions]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [answers, setAnswers] = useState([]); // Store { questionIndex, selected, isCorrect }
  const [timeLeft, setTimeLeft] = useState(isTimeMode ? config.value : null);
  const [lives, setLives] = useState(isSurvivalMode ? (config.value === 'easy' ? 5 : config.value === 'medium' ? 3 : 1) : null);
  const [isFinished, setIsFinished] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [reviewMode, setReviewMode] = useState(false);

  // Timer for Time Mode
  useEffect(() => {
    if (!isTimeMode || isFinished || timeLeft <= 0) {
      if (timeLeft === 0) setIsFinished(true);
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [isTimeMode, isFinished, timeLeft]);

  const currentQuestion = gameQuestions[currentIndex % gameQuestions.length];

  const handleOptionSelect = (option) => {
    if (isFinished) return;
    setSelectedOption(option);
  };

  const handleNext = () => {
    if (!selectedOption) return;

    const isCorrect = selectedOption === currentQuestion.correctAnswer;
    const newAnswer = {
      questionIndex: currentIndex,
      question: currentQuestion.question,
      selected: selectedOption,
      correct: currentQuestion.correctAnswer,
      isCorrect,
      options: [currentQuestion.optionA, currentQuestion.optionB, currentQuestion.optionC, currentQuestion.optionD]
    };

    const updatedAnswers = [...answers, newAnswer];
    setAnswers(updatedAnswers);

    if (isSurvivalMode && !isCorrect) {
      const newLives = lives - 1;
      setLives(newLives);
      if (newLives <= 0) {
        setIsFinished(true);
        return;
      }
    }

    if (isQuestionMode && updatedAnswers.length >= totalQuestions) {
      setIsFinished(true);
      return;
    }

    setSelectedOption(null);
    setCurrentIndex(prev => prev + 1);
  };

  const handleRepeat = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setAnswers([]);
    if (isTimeMode) setTimeLeft(config.value);
    if (isSurvivalMode) setLives(config.value === 'easy' ? 5 : config.value === 'medium' ? 3 : 1);
    setIsFinished(false);
    setReviewMode(false);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const calculateScore = () => {
    return answers.filter(a => a.isCorrect).length;
  };

  if (isFinished && !reviewMode) {
    const score = calculateScore();
    const total = answers.length;
    const percentage = total > 0 ? Math.round((score / total) * 100) : 0;

    return (
      <div className="min-h-screen bg-zinc-900 text-white relative overflow-hidden flex flex-col items-center justify-center p-6">
        <WavyGrid />
        <div className="relative z-10 max-w-md w-full bg-zinc-800/80 backdrop-blur-xl border border-zinc-700 rounded-3xl p-8 text-center space-y-6 shadow-2xl">
          <div className="space-y-2">
            <h2 className="text-4xl font-bold">Session Complete!</h2>
            <p className="text-gray-400">{gameMode}</p>
          </div>

          <div className="relative w-48 h-48 mx-auto">
            <svg className="w-full h-full transform -rotate-90">
              <circle
                cx="96"
                cy="96"
                r="88"
                stroke="currentColor"
                strokeWidth="12"
                fill="transparent"
                className="text-zinc-700"
              />
              <circle
                cx="96"
                cy="96"
                r="88"
                stroke="currentColor"
                strokeWidth="12"
                fill="transparent"
                strokeDasharray={552.92}
                strokeDashoffset={552.92 - (552.92 * percentage) / 100}
                className="text-emerald-500 transition-all duration-1000 ease-out"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-5xl font-bold">{percentage}%</span>
              <span className="text-sm text-gray-400">Accuracy</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-zinc-900/50 p-4 rounded-2xl border border-zinc-700">
              <div className="text-emerald-400 font-bold text-2xl">{score}</div>
              <div className="text-xs text-gray-500 uppercase tracking-wider">Correct</div>
            </div>
            <div className="bg-zinc-900/50 p-4 rounded-2xl border border-zinc-700">
              <div className="text-red-400 font-bold text-2xl">{total - score}</div>
              <div className="text-xs text-gray-500 uppercase tracking-wider">Incorrect</div>
            </div>
          </div>

          <div className="space-y-3 pt-4">
            <button
              onClick={handleRepeat}
              className="w-full py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 font-bold transition-colors flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20"
            >
              <RotateCcw size={20} />
              Repeat Test
            </button>
            <button
              onClick={() => setReviewMode(true)}
              className="w-full py-3 rounded-xl bg-zinc-700 hover:bg-zinc-600 font-bold transition-colors flex items-center justify-center gap-2"
            >
              <AlertCircle size={20} />
              Review Answers
            </button>
            <button
              onClick={() => navigate('/home')}
              className="w-full py-3 rounded-xl border border-zinc-700 hover:bg-zinc-800 text-gray-400 hover:text-white font-bold transition-colors flex items-center justify-center gap-2"
            >
              <Home size={20} />
              Back to Arena
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (reviewMode) {
    return (
      <div className="min-h-screen bg-zinc-900 text-white relative overflow-hidden flex flex-col">
        <WavyGrid />
        <div className="relative z-10 p-6 flex items-center justify-between border-b border-zinc-800 bg-zinc-900/50 backdrop-blur-md">
          <button
            onClick={() => setReviewMode(false)}
            className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
          >
            <ChevronLeft size={24} />
            <span className="font-medium">Back to Results</span>
          </button>
          <h1 className="text-xl font-bold">Review Answers</h1>
          <div className="w-24"></div>
        </div>

        <div className="relative z-10 flex-1 overflow-y-auto p-6 space-y-6 max-w-3xl mx-auto w-full custom-scrollbar">
          {answers.map((ans, idx) => (
            <div key={idx} className={`p-6 rounded-2xl border-2 ${ans.isCorrect ? 'bg-emerald-500/5 border-emerald-500/20' : 'bg-red-500/5 border-red-500/20'}`}>
              <div className="flex items-start justify-between gap-4 mb-4">
                <h3 className="text-lg font-medium">{idx + 1}. {ans.question}</h3>
                {ans.isCorrect ? <CheckCircle2 className="text-emerald-500 shrink-0" /> : <XCircle className="text-red-500 shrink-0" />}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {ans.options.map((opt, oIdx) => {
                  const isSelected = opt === ans.selected;
                  const isCorrect = opt === ans.correct;
                  return (
                    <div
                      key={oIdx}
                      className={`
                        p-3 rounded-xl border text-sm
                        ${isCorrect ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400' :
                          isSelected ? 'bg-red-500/20 border-red-500 text-red-400' :
                            'bg-zinc-800 border-zinc-700 text-gray-400'}
                      `}
                    >
                      {opt}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-900 text-white relative overflow-hidden flex flex-col">
      <WavyGrid />

      {/* Game Header */}
      <div className="relative z-10 p-4 md:p-6 flex items-center justify-between border-b border-zinc-800 bg-zinc-900/50 backdrop-blur-md">
        <div className="flex items-center gap-4">
          <button
            onClick={() => {
              if (window.confirm('Quit game? Progress will be lost.')) navigate('/home');
            }}
            className="p-2 hover:bg-zinc-800 rounded-full transition-colors"
          >
            <XCircle size={24} className="text-gray-500 hover:text-red-400" />
          </button>
          <div className="hidden sm:block">
            <div className="text-xs text-gray-500 uppercase tracking-widest font-bold">Mode</div>
            <div className="font-bold text-emerald-400">{gameMode}</div>
          </div>
        </div>

        <div className="flex items-center gap-6 md:gap-12">
          {isTimeMode && (
            <div className="flex flex-col items-center">
              <div className="text-xs text-gray-500 uppercase tracking-widest font-bold flex items-center gap-1">
                <Clock size={12} /> Time
              </div>
              <div className={`text-2xl font-mono font-bold ${timeLeft < 10 ? 'text-red-500 animate-pulse' : 'text-white'}`}>
                {formatTime(timeLeft)}
              </div>
            </div>
          )}

          {isSurvivalMode && (
            <div className="flex flex-col items-center">
              <div className="text-xs text-gray-500 uppercase tracking-widest font-bold flex items-center gap-1">
                <Heart size={12} /> Lives
              </div>
              <div className="flex gap-1 mt-1">
                {Array.from({ length: lives }).map((_, i) => (
                  <Heart key={i} size={18} className="fill-red-500 text-red-500" />
                ))}
              </div>
            </div>
          )}

          {isQuestionMode && (
            <div className="flex flex-col items-center gap-2">
              <div className="text-[10px] text-gray-500 uppercase tracking-widest font-bold flex items-center gap-1 whitespace-nowrap">
                <Target size={10} /> Questions {Math.floor(currentIndex / 10) * 10 + 1}-{Math.min((Math.floor(currentIndex / 10) + 1) * 10, totalQuestions)}
              </div>
              <div className="flex items-center gap-1.5 overflow-x-auto custom-scrollbar pb-1 max-w-[200px] sm:max-w-none">
                {Array.from({ length: Math.min(10, totalQuestions - Math.floor(currentIndex / 10) * 10) }).map((_, i) => {
                  const idx = Math.floor(currentIndex / 10) * 10 + i;
                  const isAnswered = idx < answers.length;
                  const isCurrent = idx === currentIndex;
                  return (
                    <div
                      key={idx}
                      className={`
                        w-7 h-7 rounded-md flex items-center justify-center text-[10px] font-bold border shrink-0 transition-all
                        ${isCurrent ? 'bg-emerald-500 border-emerald-500 text-white scale-110 shadow-lg shadow-emerald-500/20' :
                          isAnswered ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-400' :
                            'bg-zinc-800 border-zinc-700 text-gray-500'}
                      `}
                    >
                      {idx + 1}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        <div className="w-10 sm:w-24"></div>
      </div>

      {/* Progress Bar for Question Mode */}
      {isQuestionMode && (
        <div className="relative z-10 h-1 bg-zinc-800 w-full">
          <div
            className="h-full bg-emerald-500 transition-all duration-500"
            style={{ width: `${((answers.length + 1) / totalQuestions) * 100}%` }}
          />
        </div>
      )}

      {/* Main Gameplay Area */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center p-4 md:p-6">
        <div className="max-w-3xl w-full space-y-8">

          {/* Question Card */}
          <div className="bg-zinc-800/50 backdrop-blur-xl border border-zinc-700 rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-2 h-full bg-emerald-500" />

            {/* Unit Indicator in Top Right */}
            <div className="absolute top-6 right-8">
              <span className="px-3 py-1 rounded-full text-[10px] font-bold border transition-colors bg-cyan-500/10 border-cyan-500/20 text-cyan-100">
                UNIT {currentQuestion.unitNumber}
              </span>
            </div>

            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-bold border border-emerald-500/20">
                  Question {currentIndex + 1}
                </span>
              </div>
              <h2 className="text-2xl md:text-3xl font-bold leading-tight">
                {currentQuestion.question}
              </h2>
            </div>
          </div>

          {/* Options Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[currentQuestion.optionA, currentQuestion.optionB, currentQuestion.optionC, currentQuestion.optionD].map((option, idx) => (
              <button
                key={idx}
                onClick={() => handleOptionSelect(option)}
                className={`
                  p-6 rounded-2xl border-2 text-left transition-all duration-300 group relative overflow-hidden
                  ${selectedOption === option
                    ? 'bg-emerald-500/10 border-emerald-500 shadow-[0_0_20px_rgba(16,185,129,0.1)]'
                    : 'bg-zinc-800/50 border-zinc-700 hover:border-zinc-500'}
                `}
              >
                <div className="flex items-center gap-4">
                  <div className={`
                    w-10 h-10 rounded-xl flex items-center justify-center font-bold transition-colors
                    ${selectedOption === option ? 'bg-emerald-500 text-white' : 'bg-zinc-700 text-gray-400 group-hover:bg-zinc-600'}
                  `}>
                    {String.fromCharCode(65 + idx)}
                  </div>
                  <span className={`text-lg font-medium ${selectedOption === option ? 'text-white' : 'text-gray-300'}`}>
                    {option}
                  </span>
                </div>
              </button>
            ))}
          </div>

          {/* Action Area */}
          <div className="flex justify-end pt-4">
            <button
              disabled={!selectedOption}
              onClick={handleNext}
              className={`
                px-10 py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 transition-all duration-300
                ${selectedOption
                  ? 'bg-emerald-500 hover:bg-emerald-600 text-white shadow-lg shadow-emerald-500/20 transform hover:scale-[1.05]'
                  : 'bg-zinc-800 text-gray-500 cursor-not-allowed border border-zinc-700'}
              `}
            >
              {isQuestionMode && answers.length + 1 === totalQuestions ? 'Finish' : 'Next Question'}
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          height: 4px;
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #3f3f46;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #52525b;
        }
      `}</style>
    </div>
  );
}