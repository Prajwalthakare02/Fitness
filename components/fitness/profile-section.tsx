"use client";

import { useState } from "react";
import { 
  User, 
  Mail, 
  Target, 
  Bell, 
  Moon, 
  Shield, 
  HelpCircle, 
  LogOut,
  ChevronRight,
  Edit3,
  Trophy,
  Flame,
  Calendar
} from "lucide-react";

const ACHIEVEMENTS = [
  { icon: "fire", label: "7-Day Streak", earned: true },
  { icon: "trophy", label: "First Workout", earned: true },
  { icon: "target", label: "Goal Crusher", earned: true },
  { icon: "star", label: "Early Bird", earned: false },
  { icon: "zap", label: "Power Week", earned: false },
];

const MENU_ITEMS = [
  { icon: Target, label: "Goals & Targets", color: "text-orange-400" },
  { icon: Bell, label: "Notifications", color: "text-blue-400" },
  { icon: Moon, label: "Appearance", color: "text-purple-400" },
  { icon: Shield, label: "Privacy & Security", color: "text-emerald-400" },
  { icon: HelpCircle, label: "Help & Support", color: "text-zinc-400" },
];

export function ProfileSection() {
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  return (
    <div className="px-4 pb-6 space-y-6">
      {/* Profile Header */}
      <div className="relative pt-4">
        <div className="flex flex-col items-center">
          {/* Avatar */}
          <div className="relative">
            <div className="w-28 h-28 rounded-3xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center text-4xl font-bold text-zinc-900 shadow-xl shadow-orange-500/30">
              AC
            </div>
            <button className="absolute -bottom-2 -right-2 p-2 rounded-xl bg-zinc-800 border border-zinc-700 hover:bg-zinc-700 transition-colors">
              <Edit3 className="w-4 h-4 text-zinc-400" />
            </button>
            <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-emerald-500 border-2 border-zinc-950" />
          </div>

          {/* Name & Info */}
          <h2 className="text-2xl font-bold text-white mt-4">Alex Chen</h2>
          <p className="text-zinc-500">alex.chen@email.com</p>

          {/* Quick Stats */}
          <div className="flex items-center gap-6 mt-4">
            <div className="flex items-center gap-2">
              <Flame className="w-4 h-4 text-orange-400" />
              <span className="text-sm text-zinc-400">12 day streak</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-blue-400" />
              <span className="text-sm text-zinc-400">Member since Jan 2026</span>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-3 gap-3">
        <div className="p-4 rounded-2xl bg-zinc-900/60 border border-zinc-800/50 flex flex-col items-center">
          <span className="text-2xl font-bold text-white">156</span>
          <span className="text-xs text-zinc-500">Workouts</span>
        </div>
        <div className="p-4 rounded-2xl bg-zinc-900/60 border border-zinc-800/50 flex flex-col items-center">
          <span className="text-2xl font-bold text-white">89h</span>
          <span className="text-xs text-zinc-500">Total Time</span>
        </div>
        <div className="p-4 rounded-2xl bg-zinc-900/60 border border-zinc-800/50 flex flex-col items-center">
          <span className="text-2xl font-bold text-white">48k</span>
          <span className="text-xs text-zinc-500">Calories</span>
        </div>
      </div>

      {/* Achievements */}
      <div className="p-5 rounded-3xl bg-zinc-900/60 border border-zinc-800/50 backdrop-blur-sm">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-white">Achievements</h3>
          <span className="text-sm text-zinc-500">3/5 earned</span>
        </div>
        
        <div className="flex items-center gap-3">
          {ACHIEVEMENTS.map((achievement, i) => (
            <div
              key={i}
              className={`flex-1 aspect-square rounded-2xl flex flex-col items-center justify-center p-2 transition-all
                ${achievement.earned 
                  ? "bg-gradient-to-br from-orange-500/20 to-amber-500/10 border border-orange-500/30" 
                  : "bg-zinc-800/50 border border-zinc-700/50 opacity-50"
                }`}
            >
              <Trophy 
                className={`w-6 h-6 mb-1 ${achievement.earned ? "text-orange-400" : "text-zinc-600"}`} 
              />
              <span className={`text-[9px] text-center leading-tight ${achievement.earned ? "text-zinc-300" : "text-zinc-600"}`}>
                {achievement.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Settings Menu */}
      <div className="p-2 rounded-3xl bg-zinc-900/60 border border-zinc-800/50 backdrop-blur-sm">
        {MENU_ITEMS.map((item, i) => (
          <button
            key={item.label}
            className={`w-full flex items-center justify-between p-4 rounded-2xl hover:bg-zinc-800/50 transition-colors
              ${i < MENU_ITEMS.length - 1 ? "border-b border-zinc-800/50" : ""}`}
          >
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-zinc-800">
                <item.icon className={`w-5 h-5 ${item.color}`} />
              </div>
              <span className="text-white font-medium">{item.label}</span>
            </div>
            <ChevronRight className="w-5 h-5 text-zinc-600" />
          </button>
        ))}
      </div>

      {/* Notification Toggle */}
      <div className="p-5 rounded-3xl bg-zinc-900/60 border border-zinc-800/50 backdrop-blur-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-blue-500/10">
              <Bell className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <p className="text-white font-medium">Push Notifications</p>
              <p className="text-sm text-zinc-500">Get reminders for workouts</p>
            </div>
          </div>
          <button
            onClick={() => setNotificationsEnabled(!notificationsEnabled)}
            className={`relative w-14 h-8 rounded-full transition-colors ${
              notificationsEnabled ? "bg-orange-500" : "bg-zinc-700"
            }`}
          >
            <div
              className={`absolute top-1 w-6 h-6 rounded-full bg-white shadow-lg transition-transform ${
                notificationsEnabled ? "left-7" : "left-1"
              }`}
            />
          </button>
        </div>
      </div>

      {/* Logout Button */}
      <button className="w-full p-4 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center justify-center gap-2 hover:bg-red-500/20 transition-colors">
        <LogOut className="w-5 h-5 text-red-400" />
        <span className="text-red-400 font-medium">Sign Out</span>
      </button>

      {/* App Version */}
      <p className="text-center text-xs text-zinc-600">FitPulse v2.1.0</p>
    </div>
  );
}
