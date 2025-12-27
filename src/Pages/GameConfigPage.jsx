import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ChevronLeft, Play, Clock, Target, Heart } from 'lucide-react';
import WavyGrid from '../Components/background';

export default function GameConfigPage() {
    const location = useLocation();
    const navigate = useNavigate();
    const { gameMode, selectedTopics, accentColor } = location.state || {};

    const [selection, setSelection] = useState(null);

    const isQuestionMode = gameMode === "BASED ON QUESTIONS";
    const isTimeMode = gameMode === "AGAINST TIME";
    const isSurvivalMode = gameMode === "CAN YOU SURVIVE!!";

    const options = isQuestionMode ? [
        { label: '10 Questions', value: 10 },
        { label: '20 Questions', value: 20 },
        { label: '30 Questions', value: 30 },
        { label: '50 Questions', value: 50 },
    ] : isTimeMode ? [
        { label: '2 Minutes', value: 120 },
        { label: '5 Minutes', value: 300 },
        { label: '10 Minutes', value: 600 },
        { label: '20 Minutes', value: 1200 },
    ] : [
        { label: 'Easy', value: 'easy', lifelines: 5 },
        { label: 'Medium', value: 'medium', lifelines: 3 },
        { label: 'Hard', value: 'hard', lifelines: 1 },
    ];

    const handleStart = () => {
        if (!selection) return;
        navigate('/game', {
            state: {
                gameMode,
                selectedTopics,
                config: selection,
                accentColor
            }
        });
    };

    if (!gameMode) {
        return (
            <div className="min-h-screen bg-zinc-900 flex items-center justify-center">
                <button onClick={() => navigate('/home')} className="text-white underline">Go Home</button>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-zinc-900 text-white relative overflow-hidden flex flex-col">
            <WavyGrid />

            {/* Header */}
            <div className="relative z-10 p-6 flex items-center justify-between border-b border-zinc-800 bg-zinc-900/50 backdrop-blur-md">
                <button
                    onClick={() => navigate(-1)}
                    className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
                >
                    <ChevronLeft size={24} />
                    <span className="font-medium">Back</span>
                </button>
                <h1 className="text-xl font-bold tracking-tight" style={{ color: accentColor }}>
                    {gameMode}
                </h1>
                <div className="w-24"></div> {/* Spacer */}
            </div>

            {/* Content */}
            <div className="relative z-10 flex-1 flex flex-col items-center justify-center p-6">
                <div className="max-w-2xl w-full space-y-8">
                    <div className="text-center space-y-2">
                        <h2 className="text-3xl font-bold">Configure Your Session</h2>
                        <p className="text-gray-400">
                            {isQuestionMode ? 'How many questions would you like to tackle?' :
                                isTimeMode ? 'How long do you want to play?' :
                                    'Choose your difficulty level'}
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {options.map((opt) => (
                            <div
                                key={opt.value}
                                onClick={() => setSelection(opt)}
                                className={`
                  relative p-6 rounded-2xl border-2 cursor-pointer transition-all duration-300 group
                  ${selection?.value === opt.value
                                        ? 'bg-zinc-800 border-emerald-500 shadow-[0_0_20px_rgba(16,185,129,0.2)]'
                                        : 'bg-zinc-800/50 border-zinc-700 hover:border-zinc-500'}
                `}
                            >
                                <div className="flex items-center justify-between mb-2">
                                    <span className={`text-lg font-bold ${selection?.value === opt.value ? 'text-emerald-400' : 'text-white'}`}>
                                        {opt.label}
                                    </span>
                                    {isQuestionMode && <Target className="text-gray-500 group-hover:text-emerald-400 transition-colors" size={20} />}
                                    {isTimeMode && <Clock className="text-gray-500 group-hover:text-emerald-400 transition-colors" size={20} />}
                                    {isSurvivalMode && <Heart className="text-gray-500 group-hover:text-red-400 transition-colors" size={20} />}
                                </div>

                                {isSurvivalMode && (
                                    <div className="space-y-2">
                                        <div className="flex gap-1">
                                            {Array.from({ length: opt.lifelines }).map((_, i) => (
                                                <Heart key={i} size={14} className="fill-red-500 text-red-500" />
                                            ))}
                                        </div>
                                        <div className="absolute top-2 right-2 group-hover:block hidden">
                                            <div className="bg-zinc-900 text-xs p-2 rounded-lg border border-zinc-700 shadow-xl whitespace-nowrap">
                                                {opt.lifelines} lifelines
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>

                    <div className="pt-8">
                        <button
                            disabled={!selection}
                            onClick={handleStart}
                            className={`
                w-full py-4 rounded-2xl font-bold text-xl flex items-center justify-center gap-3 transition-all duration-300
                ${selection
                                    ? 'bg-emerald-500 hover:bg-emerald-600 text-white shadow-lg shadow-emerald-500/20 transform hover:scale-[1.02]'
                                    : 'bg-zinc-800 text-gray-500 cursor-not-allowed border border-zinc-700'}
              `}
                        >
                            <Play size={24} fill="currentColor" />
                            Start Game
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
