"use client";

import { Home, Dumbbell, CalendarDays, BarChart3, User } from "lucide-react";

export type TabId = "dashboard" | "workout" | "stats" | "history" | "profile";

const NAV_ITEMS: { id: TabId; icon: typeof Home }[] = [
  { id: "dashboard", icon: Home },
  { id: "workout", icon: Dumbbell },
  { id: "stats", icon: BarChart3 },
  { id: "history", icon: CalendarDays },
  { id: "profile", icon: User },
];

interface BottomNavigationProps {
  activeTab: TabId;
  onTabChange: (tab: TabId) => void;
}

export function BottomNavigation({ activeTab, onTabChange }: BottomNavigationProps) {
  return (
    <nav className="absolute bottom-0 left-0 right-0 pb-2 pt-4 bg-gradient-to-t from-zinc-950 via-zinc-950/95 to-transparent">
      <div className="flex items-center justify-around mx-3 py-2 px-2 rounded-2xl bg-zinc-900/90 border border-zinc-800/50 backdrop-blur-xl">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`relative flex items-center justify-center w-12 h-12 rounded-xl transition-all duration-300
                         ${isActive 
                           ? 'bg-gradient-to-br from-orange-500 to-amber-500 shadow-lg shadow-orange-500/30' 
                           : 'hover:bg-zinc-800'
                         }`}
            >
              <Icon 
                className={`w-5 h-5 transition-all duration-200 ${
                  isActive 
                    ? 'text-zinc-900' 
                    : 'text-zinc-500'
                }`}
                strokeWidth={isActive ? 2.5 : 2}
              />
            </button>
          );
        })}
      </div>
      
      {/* Home indicator */}
      <div className="flex justify-center mt-2">
        <div className="w-32 h-1 rounded-full bg-zinc-700" />
      </div>
    </nav>
  );
}
