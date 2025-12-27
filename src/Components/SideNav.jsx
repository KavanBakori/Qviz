// import React, { useState } from 'react';
// import { Home, Puzzle, Calendar, Trophy, Dumbbell, BarChart3, Users, User, MessageSquare, Share2, UserPlus } from 'lucide-react';

// export default function Sidebar() {
//   const [activeItem, setActiveItem] = useState('Arena');

//   const menuItems = [
//     { 
//       name: 'Arena', 
//       icon: Home,
//       active: true 
//     },
//     { 
//       name: 'Puzzles', 
//       icon: Puzzle 
//     },
//     { 
//       name: 'Daily Challenge', 
//       icon: Calendar 
//     },
//     { 
//       name: 'Compete', 
//       icon: Trophy 
//     },
//     // { 
//     //   name: 'INTER IIT', 
//     //   icon: null,
//     //   customIcon: true 
//     // },
//     { 
//       name: 'Nets', 
//       icon: Dumbbell 
//     },
//     { 
//       name: 'Leaderboard', 
//       icon: BarChart3 
//     },
//     { 
//       name: 'Group Play', 
//       icon: Users 
//     },
//     { 
//       name: 'My Profile', 
//       icon: User 
//     },
//     { 
//       name: 'Feedback', 
//       icon: MessageSquare 
//     },
//     // { 
//     //   name: 'Creators Programme', 
//     //   icon: Share2 
//     // },
//     { 
//       name: 'Social', 
//       icon: UserPlus 
//     }
//   ];

//   return (
//     <aside className="w-60 bg-[#1e1e1e] min-h-auto border-r border-zinc-700 py-6 px-3">
//       <nav className="space-y-1">
//         {menuItems.map((item, index) => {
//           const Icon = item.icon;
//           const isActive = item.name === activeItem;
          
//           return (
//             <div key={index}>
//               {item.customIcon ? (
//                 // INTER IIT custom styling
//                 <button
//                   onClick={() => setActiveItem(item.name)}
//                   className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group ${
//                     isActive 
//                       ? 'bg-zinc-800 text-white' 
//                       : 'text-gray-400 hover:bg-zinc-900 hover:text-gray-300'
//                   }`}
//                 >
//                   <div className="flex items-center justify-center">
//                     <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-green-500">
//                       <rect x="2" y="6" width="4" height="12" fill="currentColor" />
//                       <rect x="8" y="6" width="4" height="12" fill="currentColor" />
//                       <rect x="14" y="6" width="4" height="12" fill="currentColor" />
//                       <rect x="8" y="2" width="4" height="2" fill="currentColor" />
//                     </svg>
//                   </div>
//                   <span className={`text-sm font-medium ${isActive ? 'text-white' : 'text-gray-300'}`}>
//                     {item.name}
//                   </span>
//                 </button>
//               ) : (
//                 <button
//                   onClick={() => setActiveItem(item.name)}
//                   className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group ${
//                     isActive 
//                       ? 'bg-green-900/30 border border-green-500/50 text-green-500' 
//                       : 'text-gray-400 hover:bg-zinc-900 hover:text-gray-300'
//                   }`}
//                 >
//                   <Icon 
//                     className={`w-5 h-5 ${
//                       isActive 
//                         ? 'text-green-500' 
//                         : 'text-gray-400 group-hover:text-gray-300'
//                     }`} 
//                   />
//                   <span className={`text-sm font-medium ${
//                     isActive 
//                       ? 'text-green-500' 
//                       : 'text-gray-300'
//                   }`}>
//                     {item.name}
//                   </span>
//                 </button>
//               )}
//             </div>
//           );
//         })}
//       </nav>
//     </aside>
//   );
// }


import React from "react";
import { Lock, Menu, X } from "lucide-react";
import { menuConfig } from "./menuConfig";

export default function Sidebar({ isOpen, setIsOpen, active, setActive }) {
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
        ${isActive && !isDisabled ? "border border-green-400 bg-zinc-800" : ""}
      `}
    >
      <Icon
        className={`w-5 h-5 ${
          isActive ? "text-green-400" : "text-gray-300"
        }`}
      />

      <span
        className={`text-sm ${
          isActive ? "text-green-400 font-medium" : "text-gray-300"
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
