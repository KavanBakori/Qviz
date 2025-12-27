import React, { useState } from 'react';
import {
  Trophy, Users, Menu, Bell, Flame, Gift, ChevronRight, Play, Lock,
  Home, Puzzle, Calendar, Dumbbell, BarChart3, User, MessageSquare,
  UserPlus, X, RotateCw
} from 'lucide-react';
import WavyGrid from '../Components/background';
import time from '../assets/images/time.gif';
import flash from '../assets/images/flash.gif';
import survive from '../assets/images/Untitled design (1).gif';
import select from '../assets/images/select.gif';
import hand from '../assets/images/hand-click.gif';
import ChapterSelectionModal from '../Components/ChapterSelection';
import { useNavigate } from 'react-router-dom';


const menuConfig = [
  { name: 'Arena', icon: Home, active: true },
  { name: 'Nets', icon: Dumbbell },
  { name: 'Daily Challenge', icon: Calendar, disabled: true },
  { name: 'Compete', icon: Trophy, disabled: true },
  { name: 'Boss Fights', icon: BarChart3, disabled: true },
  { name: 'Group Play', icon: Users, disabled: true },
  { name: 'Social', icon: Users, disabled: true },
  { name: 'Leaderboard', icon: BarChart3, disabled: true },
  { name: 'My Profile', icon: User },
  { name: 'Feedback', icon: MessageSquare },
  { name: 'Social', icon: Users, disabled: true },
];

// Sidebar Component
function Sidebar({ isOpen, setIsOpen, active, setActive }) {
  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-40 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
                fixed lg:static top-0 left-0 h-full w-64 
                bg-[#1e1e1e] border-r border-zinc-700 z-50 
                transform transition-transform duration-300
                ${isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
              `}
      >
        {/* Mobile Header */}
        <div className="lg:hidden flex items-center justify-between p-4 border-b border-zinc-700">
          <h1 className="text-lg font-semibold text-gray-200">Menu</h1>
          <button onClick={() => setIsOpen(false)}>
            <X className="w-6 h-6 text-gray-400" />
          </button>
        </div>

        {/* Menu Items */}
        <nav className="p-4 space-y-1">
          {menuConfig.map((item) => (
            <MenuItem
              key={item.name}
              item={item}
              active={active}
              setActive={setActive}
            />
          ))}
        </nav>
      </aside>
    </>
  );
}

// Menu Item Component
function MenuItem({ item, active, setActive }) {
  const Icon = item.icon;
  const isActive = active === item.name;
  const isDisabled = item.disabled;

  return (
    <button
      onClick={
        !isDisabled
          ? () => setActive(item.name)
          : undefined
      }
      className={`
        w-full flex items-center gap-3 px-4 py-3 rounded-lg transition 
        text-left
        ${isDisabled ? "cursor-not-allowed opacity-50" : "hover:bg-zinc-800"}
        ${isActive && !isDisabled ? "border border-[#a9f99e] bg-zinc-800" : ""}
      `}
    >
      <Icon
        className={`w-5 h-5 ${isActive ? "text-[#a9f99e]" : "text-gray-300"
          }`}
      />

      <span
        className={`text-sm ${isActive ? "text-[#a9f99e] font-medium" : "text-gray-300"
          }`}
      >
        {item.name}
      </span>

      {isDisabled && (
        <Lock className="w-4 h-4 ml-auto text-gray-500" />
      )}
    </button>
  );
}


// Right Sidebar Component
function RightSidebar() {
  const ratings = [
    {
      name: 'BLITZ',
      rating: 1012,
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-cyan-400">
          <path d="M6 12L10 8L10 16L6 12Z" fill="currentColor" />
          <path d="M14 12L18 8L18 16L14 12Z" fill="currentColor" />
        </svg>
      ),
      active: true,
    },
    {
      name: 'CLASSICAL',
      rating: 1000,
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-cyan-400">
          <path d="M12 2L15 8H9L12 2Z" fill="currentColor" />
          <path d="M8 10H16L14 14H10L8 10Z" fill="currentColor" />
          <path d="M9 16H15V18H9V16Z" fill="currentColor" />
          <path d="M7 19H17V21H7V19Z" fill="currentColor" />
        </svg>
      ),
      active: false,
    },
    {
      name: 'PUZZLE',
      rating: 1000,
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-green-400">
          <path d="M4 4H10V6C10 7.1 10.9 8 12 8C13.1 8 14 7.1 14 6V4H20V10H18C16.9 10 16 10.9 16 12C16 13.1 16.9 14 18 14H20V20H14V18C14 16.9 13.1 16 12 16C10.9 16 10 16.9 10 18V20H4V4Z" fill="currentColor" />
        </svg>
      ),
      active: false,
    },
    {
      name: 'MEMORY',
      rating: 1000,
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-cyan-400">
          <circle cx="8" cy="8" r="3" fill="currentColor" />
          <circle cx="16" cy="8" r="3" fill="currentColor" />
          <circle cx="8" cy="16" r="3" fill="currentColor" />
          <circle cx="16" cy="16" r="3" fill="currentColor" />
        </svg>
      ),
      active: false,
    },
  ];

  const dailyChallenges = [
    { name: 'PUZZLE', color: 'text-purple-400' },
    { name: 'BLITZ', color: 'text-orange-400' },
  ];

  return (
    <aside className="hidden xl:block w-80 bg-[#1e1e1e] border-l border-zinc-700 overflow-y-auto">
      <div className="p-5 space-y-8">
        {/* Ratings */}
        <div>
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-xs font-bold text-gray-500 tracking-wider">RATINGS</h3>
            <button className="text-gray-500 hover:text-gray-300 transition-colors">
              <RotateCw className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {ratings.map((item, i) => (
              <div
                key={i}
                className={`rounded-xl p-4 transition-all ${item.active ? 'bg-zinc-900' : 'bg-zinc-900/50'}`}
              >
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-6 h-6 flex items-center justify-center">{item.icon}</div>
                  <span className={`text-xs font-medium tracking-wide ${item.active ? 'text-gray-300' : 'text-gray-500'}`}>
                    {item.name}
                  </span>
                </div>
                <div className={`text-3xl font-bold ${item.active ? 'text-white' : 'text-gray-600'}`}>
                  {item.rating}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Daily Challenges */}
        <div>
          <h3 className="text-xs font-bold text-gray-500 tracking-wider mb-4">
            DAILY CHALLENGES
          </h3>
          <div className="space-y-3">
            {dailyChallenges.map((c, i) => (
              <button
                key={i}
                className="w-full bg-zinc-800 hover:bg-zinc-700 rounded-xl p-5 flex items-center justify-between transition-all group"
              >
                <span className={`text-2xl font-bold ${c.color} tracking-wide`}>{c.name}</span>
                <ChevronRight className="w-5 h-5 text-gray-600 group-hover:text-gray-400 transition-colors" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
}

// Main Dashboard Component
export default function GamingDashboard() {

  const navigate = useNavigate();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedGameMode, setSelectedGameMode] = useState('');
  const [selectedColor, setSelectedColor] = useState('');


  const handleCardClick = (gameMode, color) => {
    setSelectedGameMode(gameMode);
    setSelectedColor(color);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedGameMode('');
  };

  const handleContinue = (selectedTopics) => {
    setIsModalOpen(false);
    navigate('/config', {
      state: {
        gameMode: selectedGameMode,
        selectedTopics,
        accentColor: selectedColor
      }
    });
  };

  const [activeTab, setActiveTab] = useState('SUGGESTED');
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState("Arena");

  const topPlayers = [
    { name: 'YOU', rating: 1012, initial: 'K', color: 'bg-pink-500', online: false },
    { name: 'SUJAN_K...', rating: 2765, initial: 'S', color: 'bg-teal-600', online: true },
    { name: 'ADITYATE...', rating: 2231, initial: 'A', color: 'bg-gray-700', online: true, hasImage: true },
    { name: 'UNTENTE...', rating: 2101, initial: 'U', color: 'bg-gray-700', online: true, hasImage: true },
    { name: 'ISHAAMM...', rating: 1627, initial: 'I', color: 'bg-gray-700', online: false, hasImage: true },
    { name: 'LALITSIN...', rating: 1539, initial: 'L', color: 'bg-gray-700', online: true, hasImage: true },
    { name: 'ORAP', rating: 1510, initial: 'O', color: 'bg-gray-700', online: true, hasImage: true },
    { name: 'NIDEESH', rating: 1414, initial: 'N', color: 'bg-green-700', online: true },
  ];

  const gameModes = [
    {
      title: "BASED ON QUESTIONS",
      image: select,
      unlocked: true,
    },
    {
      title: "AGAINST TIME",
      image: time,
      unlocked: true,
    },
    {
      title: "CAN YOU SURVIVE!!",
      image: survive,
      unlocked: true,
    },
    {
      title: "FLASH CARDS",
      image: flash,
      unlocked: false,
    },
    {
      title: "FLASH CARDS",
      image: flash,
      unlocked: false,
    },
    {
      title: "FLASH CARDS",
      image: flash,
      unlocked: false,
    },
  ];

  const cardColors = [
    "#34228f",
    "#c86320",
    "#8127f7",
    "#0a6f70",
    "#242424",
    "#3177f7",
  ];




  return (
    <div className=" relative  h-screen bg-zinc-900 text-white flex flex-col">
      {/* Top Navigation */}
      <nav className="sticky top-0 z-30 flex items-center justify-between px-4 lg:px-6 py-3 lg:py-4 bg-[#1e1e1e] border-b border-zinc-700 backdrop-blur-sm">
        <div className="flex items-center gap-4 lg:gap-32">
          <button
            className="lg:hidden p-2 hover:bg-zinc-800 rounded-md"
            onClick={() => setIsOpen(true)}
          >
            <Menu className="w-6 h-6 text-gray-300" />
          </button>


          <div className="w-10 h-10 bg-emerald-500 rounded-lg flex items-center justify-center">
            <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M13 2L3 14h8l-1 8 10-12h-8l1-8z" />
            </svg>
          </div>

          <div className="hidden md:flex items-center gap-4 xl:gap-6">
            <div className="flex items-center gap-2">
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 lg:gap-4">
          <div
            onClick={() => navigate("/ProfilePage")}
            className="flex items-center gap-2 px-2 lg:px-3 py-1.5 rounded-lg hover:bg-zinc-800 transition-colors cursor-pointer">
            <div className="w-6 h-6 lg:w-8 lg:h-8 bg-pink-500 rounded-full flex items-center justify-center text-lg font-bold">
              K
            </div>
            <div className="hidden lg:block">
              <div className="text-xl ">kavanbakori</div>
              <div className="text-sm font-bold text-gray-100">1012</div>
            </div>
            <ChevronRight className="w-4 h-4 text-gray-400 hidden lg:block" />
          </div>
        </div>
      </nav>

      {/* Layout container */}
      <div className="flex flex-1 overflow-hidden">
        <div className="flex w-full  mx-auto h-full">
          {/* Left Sidebar */}
          <Sidebar
            isOpen={isOpen}
            setIsOpen={setIsOpen}
            active={active}
            setActive={setActive}
          />

          {/* Main Content */}
          <main
            className="relative flex-1 bg-[#1e1e1e] bg-grid p-4 md:p-6 lg:p-8 overflow-y-auto w-full h-full"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >

            {/* WRAP ALL CONTENT IN RELATIVE DIV WITH Z-INDEX */}
            <div className="relative z-10">
              <WavyGrid />
              {/* Everything else stays normal */}
              <div className="mb-6">
                <h2 className="text-lg lg:text-lg font-bold text-gray-300 mb-4">ONLINE DUELS</h2>

                <div
                  className="flex gap-2 md:gap-4 mb-6 overflow-x-auto pb-2"
                  style={{ scrollbarWidth: 'none' }}
                >
                  {['SUGGESTED', 'BLITZ', 'PUZZLE', 'MEMORY', 'CLASSICAL'].map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`px-3 md:px-4 py-2 rounded-lg font-medium text-xs md:text-sm transition-colors whitespace-nowrap ${activeTab === tab
                        ? 'bg-[#a9f99e] text-gray-900'
                        : 'bg-zinc-800 text-gray-400 hover:bg-zinc-700'
                        }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
              </div>

              {/* FULL SCREEN UTILIZED GRID */}
              <div
                className="
    grid grid-cols-1 
    sm:grid-cols-2 
    lg:grid-cols-3 
    gap-4 lg:gap-6
    w-full h-auto
  "
              >
                {gameModes.map((mode, i) => {
                  const isLocked = !mode.unlocked;

                  return (
                    <div
                      key={i}
                      onClick={() =>
                        !isLocked && handleCardClick(
                          mode.title,
                          cardColors[i % cardColors.length]
                        )
                      }
                      style={{ backgroundColor: cardColors[i % cardColors.length] }}
                      className={`
    relative overflow-hidden
    rounded-2xl p-6 lg:p-8 
    transform transition-transform duration-300 
    shadow-xl flex flex-col items-center justify-center
    min-h-[230px] will-change-transform
    ${isLocked ? "cursor-not-allowed" : "cursor-pointer hover:scale-[1.03]"}
  `}
                    >
                      {/* Normal content */}
                      <img
                        src={mode.image}
                        alt={mode.title}
                        className="w-28 h-28 object-contain drop-shadow-lg pointer-events-none select-none"
                      />

                      <h3 className="text-xl font-bold text-white text-center mt-6 tracking-wide">
                        {mode.title}
                      </h3>

                      {/* LOCK OVERLAY */}
                      {isLocked && (
                        <div className="
          absolute inset-0
          bg-black/55 backdrop-blur-[1px]
          flex items-center justify-center
        ">
                          <Lock className="text-gray-400 w-16 h-16 drop-shadow-2xl" strokeWidth={2.5} />
                        </div>
                      )}
                    </div>
                  );
                })}


              </div>
            </div>

          </main>


          {/* Right Sidebar – visible only on xl+ */}
          {/* <RightSidebar /> */}
        </div>
      </div>

      {/* Add the Modal Component */}
      <ChapterSelectionModal
        isOpen={isModalOpen}
        onClose={closeModal}
        onContinue={handleContinue}
        gameMode={selectedGameMode}
        accentColor={selectedColor}
      />
    </div>
  );
}
