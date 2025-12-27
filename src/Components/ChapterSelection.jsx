import React, { useState, useEffect } from 'react';
import { X, Play, Trash2, Book, CheckCircle2 } from 'lucide-react';
import chaptersData from './chapterData';


const ChapterSelectionModal = ({ isOpen = true, onClose = () => { }, onContinue = () => { }, gameMode = "Learning Mode", accentColor = "#a9f99e" }) => {
  const [selectedItems, setSelectedItems] = useState({});
  const [expandedChapter, setExpandedChapter] = useState(null);
  const [animatingChapter, setAnimatingChapter] = useState(null);

  useEffect(() => {
    if (!isOpen) {
      setSelectedItems({});
      setExpandedChapter(null);
      setAnimatingChapter(null);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleChapterClick = (chapter) => {
    if (expandedChapter === chapter.id) {
      // Collapse if already expanded
      setAnimatingChapter(chapter.id);
      setTimeout(() => {
        setExpandedChapter(null);
        setAnimatingChapter(null);
      }, 400);
    } else {
      // Expand new chapter
      setAnimatingChapter(chapter.id);
      setExpandedChapter(chapter.id);
      setTimeout(() => {
        setAnimatingChapter(null);
      }, 400);
    }
  };

  const handleChapterSelect = (chapter, e) => {
    e.stopPropagation();

    const hasUnits = chapter.units && chapter.units.length > 0;
    const isFullySelected = isChapterFullySelected(chapter);

    if (isFullySelected) {
      // deselect
      const newItems = { ...selectedItems };
      delete newItems[chapter.id];
      setSelectedItems(newItems);
    } else {
      // If chapter has NO units, treat it as ONE selectable chapter
      if (!hasUnits) {
        setSelectedItems(prev => ({
          ...prev,
          [chapter.id]: {
            name: chapter.name,
            units: ['chapter-only'],     // fake unit ID
            unitDetails: [{ id: 'chapter-only', name: 'Entire Chapter' }]
          }
        }));
      } else {
        // normal logic
        setSelectedItems(prev => ({
          ...prev,
          [chapter.id]: {
            name: chapter.name,
            units: chapter.units.map(u => u.id),
            unitDetails: chapter.units
          }
        }));
      }
    }
  };


  const handleUnitSelect = (chapter, unit, e) => {
    e.stopPropagation();

    const isSelected = selectedItems[chapter.id]?.units?.includes(unit.id);

    if (isSelected) {
      // Deselect unit
      const newItems = { ...selectedItems };
      const currentUnits = newItems[chapter.id].units.filter(id => id !== unit.id);

      if (currentUnits.length === 0) {
        delete newItems[chapter.id];
      } else {
        newItems[chapter.id] = {
          ...newItems[chapter.id],
          units: currentUnits,
          unitDetails: newItems[chapter.id].unitDetails.filter(u => u.id !== unit.id)
        };
      }
      setSelectedItems(newItems);
    } else {
      // Select unit
      setSelectedItems(prev => {
        const chapterData = prev[chapter.id] || {
          name: chapter.name,
          units: [],
          unitDetails: []
        };

        return {
          ...prev,
          [chapter.id]: {
            ...chapterData,
            units: [...chapterData.units, unit.id],
            unitDetails: [...chapterData.unitDetails, unit]
          }
        };
      });
    }
  };

  const removeChapter = (chapterId) => {
    const newItems = { ...selectedItems };
    delete newItems[chapterId];
    setSelectedItems(newItems);
  };

  const removeUnit = (chapterId, unitId) => {
    const newItems = { ...selectedItems };
    const currentUnits = newItems[chapterId].units.filter(id => id !== unitId);

    if (currentUnits.length === 0) {
      delete newItems[chapterId];
    } else {
      newItems[chapterId] = {
        ...newItems[chapterId],
        units: currentUnits,
        unitDetails: newItems[chapterId].unitDetails.filter(u => u.id !== unitId)
      };
    }
    setSelectedItems(newItems);
  };


  const isChapterFullySelected = (chapter) => {
    if (!chapter.units || chapter.units.length === 0) {
      return selectedItems[chapter.id]?.units?.includes('chapter-only');
    }
    return chapter.units.every(unit =>
      selectedItems[chapter.id]?.units?.includes(unit.id)
    );
  };


  const isUnitSelected = (chapterId, unitId) => {
    return selectedItems[chapterId]?.units?.includes(unitId);
  };

  const getTotalUnits = () => {
    return Object.values(selectedItems).reduce((acc, chapter) => acc + chapter.units.length, 0);
  };

  const handleContinue = () => {
    if (getTotalUnits() > 0) {
      onContinue(selectedItems);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center z-50 p-4">
      <div className="bg-from-[#1a1a2e] to-[#16213e] rounded-3xl w-full max-w-7xl h-[90vh] flex overflow-hidden border border-gray-700 shadow-2xl">

        {/* Left Side - Chapter List */}
        <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2
                className="text-4xl font-bold"
                style={{ color: accentColor.replace('bg-', '') }}
              >
                {gameMode}
              </h2>

              <p className="text-gray-400 mt-2">Select chapters to begin your journey</p>
            </div>
            <button
              onClick={onClose}
              className="w-12 h-12 rounded-full bg-gray-800/50 hover:bg-red-500/20 border border-gray-700 hover:border-red-500 flex items-center justify-center transition-all duration-300"
            >
              <X size={22} className="text-gray-400 hover:text-red-400" />
            </button>
          </div>

          <div className="space-y-4">
            {chaptersData.map((chapter, index) => {
              const isExpanded = expandedChapter === chapter.id;
              const isAnimating = animatingChapter === chapter.id;
              const isFullySelected = isChapterFullySelected(chapter);

              return (
                <div key={chapter.id} className="relative">
                  {/* Horizontal Layout when expanded */}
                  <div className={`
                    flex gap-4 transition-all duration-500
                    ${isExpanded ? 'items-center' : 'items-center'}
                  `}>
                    {/* Chapter Card */}
                    <div
                      className={`
                        relative overflow-hidden rounded-2xl transition-all duration-500 ease-out cursor-pointer
                        ${isExpanded
                          ? 'bg-from-[#320A6B] border-2 border-[#320A6B] flex-shrink-0 w-80'
                          : 'bg-[#1f2937]/50 border-2 border-[#1e1e1e] hover:border-gray-700/50 border-shadow-lg flex-1'
                        }
                      `}
                      onClick={() => handleChapterClick(chapter)}
                    >
                      <div className="flex items-center gap-4 p-5">
                        {/* Round Selection Button */}
                        <div
                          className="relative flex-shrink-0"
                          onClick={(e) => handleChapterSelect(chapter, e)}
                        >
                          <div className={`
                            w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300
                            ${isFullySelected
                              ? 'bg-gradient-to-br from-emerald-400 to-green-500'
                              : 'bg-gray-700/50 border-2 border-gray-600 hover:border-[#1e1e1e]'
                            }
                          `}>
                            {isFullySelected ? (
                              <CheckCircle2 size={24} className="text-white" />
                            ) : (
                              <div className="w-6 h-6 rounded-full border-2 border-gray-400"></div>
                            )}
                          </div>
                        </div>

                        {/* Chapter Info */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-3">
                            <Book size={20} className="text-purple-400 flex-shrink-0" />
                            <h3 className="text-lg font-bold text-white truncate">
                              Chapter {index + 1}: {chapter.name}
                            </h3>
                          </div>
                          <p className="text-sm text-gray-400 mt-1">
                            {chapter.units.length} units • Click to view topics
                          </p>
                        </div>

                        {/* Expand Indicator */}
                        <div className={`
                          w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center
                          transition-transform duration-300
                          ${isExpanded ? 'rotate-180' : ''}
                        `}>
                          <div className="text-purple-400 font-bold">→</div>
                        </div>
                      </div>
                    </div>

                    {/* Units Panel - Horizontal beside chapter */}
                    {isExpanded && (
                      <div className={`
                        flex-1 flex flex-col gap-3
                        ${isAnimating ? 'units-slide-in' : 'units-visible'}
                      `}>
                        {chapter.units.map((unit, unitIndex) => {
                          const unitSelected = isUnitSelected(chapter.id, unit.id);

                          return (
                            <div
                              key={unit.id}
                              onClick={(e) => handleUnitSelect(chapter, unit, e)}
                              className={`
                                relative rounded-xl p-4 cursor-pointer transition-all duration-200
                                ${unitSelected
                                  ? 'bg-gradient-to-r from-emerald-500/20 to-green-500/20 border-2 border-emerald-500'
                                  : 'bg-[#1e1e1e]/80 border-2 border-gray-700/50 hover:shadow-lg'
                                }
                              `}
                              style={{
                                animationDelay: `${unitIndex * 50}ms`
                              }}
                            >
                              <div className="flex items-center gap-3">
                                <div className={`
                                  w-6 h-6 rounded-full flex items-center justify-center transition-all flex-shrink-0
                                  ${unitSelected
                                    ? 'bg-emerald-500'
                                    : 'bg-gray-600/50 border-2 border-gray-500'
                                  }
                                `}>
                                  {unitSelected && (
                                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                    </svg>
                                  )}
                                </div>
                                <span className={`font-medium text-sm ${unitSelected ? 'text-emerald-300' : 'text-gray-300'}`}>
                                  {unit.name}
                                </span>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Side - Selected Items */}
        <div className="w-[420px] bg-gradient-to-b from-[#000000] to-[#000000] border-l border-emerald-500/30 flex flex-col">
          <div className="p-6 border-b border-gray-500/30">
            <h3 className="text-2xl font-bold mb-3 text-transparent bg-clip-text" style={{ color: accentColor.replace('bg-', '') }}>
              Selected Topics
            </h3>
            <div className="flex items-center gap-4 text-sm">
              <span className="px-3 py-1 rounded-full bg-gray-500/20 text-gray-300 border border-gray-500/30">
                {Object.keys(selectedItems).length} Chapters
              </span>
              <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                {getTotalUnits()} Units
              </span>
            </div>
          </div>
          <style>
            {`
              .custom-scrollbar::-webkit-scrollbar {
              display: none;
            }
            .custom-scrollbar {
            -ms-overflow-style: none;
            scrollbar-width: none;
            }
       `}
          </style>
          <div className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar">
            {Object.keys(selectedItems).length === 0 ? (
              <div className="text-center text-gray-500 mt-20">
                <div className="text-6xl mb-4 animate-bounce">📚</div>
                <p className="text-lg font-medium">No topics selected</p>
                <p className="text-sm mt-2">Click chapters to get started</p>
              </div>
            ) : (
              <>
                {Object.entries(selectedItems).map(([chapterId, chapterData]) => {
                  const fullChapter = chaptersData.find(ch => ch.id === chapterId);
                  const isFullChapter = fullChapter &&
                    chapterData.units.length === fullChapter.units.length;

                  return (
                    <div
                      key={chapterId}
                      className="bg-gradient-to-br from-[#1e1e1e] to-[#1e1e1e] rounded-2xl p-5 space-y-3 border border-[#1e1e1e] selected-item-appear"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3 flex-1">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-[#1e1e1e] flex items-center justify-center ">
                            <Book size={18} className="text-white" />
                          </div>
                          <span className="font-bold text-white text-lg">
                            {chapterData.name}
                          </span>
                        </div>
                        <button
                          onClick={() => removeChapter(chapterId)}
                          className="w-9 h-9 rounded-full bg-red-500/20 hover:bg-red-500/30 border border-red-500/50 flex items-center justify-center transition-all duration-300 hover:scale-110"
                        >
                          <Trash2 size={16} className="text-red-400" />
                        </button>
                      </div>

                      {isFullChapter && (
                        <div className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-medium inline-block border border-emerald-500/30">
                          All units included
                        </div>
                      )}

                      {!isFullChapter && (
                        <div className="space-y-2 mt-3">
                          {chapterData.unitDetails.map((unit) => (
                            <div
                              key={unit.id}
                              className="flex items-center justify-between py-2 px-3 rounded-lg bg-[#2a2a3e]/50 group hover:bg-[#2a2a3e] transition-all"
                            >
                              <div className="flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full bg-emerald-400"></div>
                                <span className="text-sm text-gray-300">{unit.name}</span>
                              </div>
                              <button
                                onClick={() => removeUnit(chapterId, unit.id)}
                                className="text-red-400 hover:text-red-300 transition-all opacity-0 group-hover:opacity-100 hover:scale-125"
                              >
                                <X size={16} />
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </>
            )}
          </div>

          <div className="p-6 border-t border-gray-500">
            <button
              disabled={getTotalUnits() === 0}
              onClick={handleContinue}
              className={`
                w-full py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 transition-all duration-300
                ${getTotalUnits() > 0
                  ? 'bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-600 hover:to-green-600 text-white transform hover:scale-105'
                  : 'bg-gray-800/50 text-gray-500 cursor-not-allowed border border-gray-700'
                }
              `}
            >
              <Play size={22} fill="currentColor" />
              Continue with ({getTotalUnits()} topics)
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes slideInUnits {
          0% {
            transform: translateX(50px);
            opacity: 0;
          }
          100% {
            transform: translateX(0);
            opacity: 1;
          }
        }

        @keyframes appearFromRight {
          0% {
            transform: translateX(30px);
            opacity: 0;
          }
          100% {
            transform: translateX(0);
            opacity: 1;
          }
        }

        .units-slide-in {
          animation: slideInUnits 0.3s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
        }

        .units-slide-in > * {
          animation: appearFromRight 0.3s cubic-bezier(0.34, 1.56, 0.64, 1) backwards;
        }

        .units-visible {
          opacity: 1;
        }

        .selected-item-appear {
          animation: appearFromRight 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .custom-scrollbar::-webkit-scrollbar {
          width: 8px;
        }

        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(30, 30, 46, 0.5);
          border-radius: 10px;
        }

        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: linear-gradient(to bottom, #a855f7, #ec4899);
          border-radius: 10px;
        }

        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(to bottom, #9333ea, #db2777);
        }
      `}</style>
    </div>
  );
};

export default ChapterSelectionModal;
