"use client";

import { useState } from "react";
import { Moon, Flame, Footprints, Heart, TrendingUp } from "lucide-react";

interface RecoveryGaugeProps {
  score?: number;
}

export function RecoveryGauge({ score = 88 }: RecoveryGaugeProps) {
  const [sleepQuality, setSleepQuality] = useState(7.5);
  const [steps, setSteps] = useState(8542);
  const [calories, setCalories] = useState(420);
  const [heartRate, setHeartRate] = useState(62);

  const circumference = 2 * Math.PI * 85;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  const getScoreColor = (s: number) => {
    if (s >= 80) return { text: "text-emerald-400", bg: "bg-emerald-400", label: "Optimal" };
    if (s >= 60) return { text: "text-orange-400", bg: "bg-orange-400", label: "Moderate" };
    return { text: "text-red-400", bg: "bg-red-400", label: "Low" };
  };

  const scoreInfo = getScoreColor(score);

  return (
    <div className="space-y-6">
      {/* Recovery Score Ring */}
      <div className="relative flex flex-col items-center justify-center py-6">
        {/* Animated background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-orange-500/20 blur-[80px] animate-pulse-glow" />
        
        <div className="relative animate-float">
          <svg width="200" height="200" className="transform -rotate-90">
            {/* Outer decorative ring */}
            <circle
              cx="100"
              cy="100"
              r="95"
              stroke="rgba(249, 115, 22, 0.1)"
              strokeWidth="1"
              fill="transparent"
              strokeDasharray="4 4"
            />
            {/* Background circle */}
            <circle
              cx="100"
              cy="100"
              r="85"
              stroke="rgba(39, 39, 42, 0.8)"
              strokeWidth="10"
              fill="transparent"
            />
            {/* Progress circle with gradient */}
            <circle
              cx="100"
              cy="100"
              r="85"
              stroke="url(#scoreGradient)"
              strokeWidth="10"
              fill="transparent"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              className="transition-all duration-1000 ease-out"
              style={{ filter: "drop-shadow(0 0 12px rgba(249, 115, 22, 0.5))" }}
            />
            {/* Inner decorative ring */}
            <circle
              cx="100"
              cy="100"
              r="70"
              stroke="rgba(39, 39, 42, 0.5)"
              strokeWidth="1"
              fill="transparent"
            />
            <defs>
              <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#f97316" />
                <stop offset="50%" stopColor="#fb923c" />
                <stop offset="100%" stopColor="#22c55e" />
              </linearGradient>
            </defs>
          </svg>
          
          {/* Center content */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-6xl font-bold tracking-tighter bg-gradient-to-b from-white to-zinc-400 bg-clip-text text-transparent">
              {score}
            </span>
            <div className="flex items-center gap-1.5 mt-1">
              <span className={`w-2 h-2 rounded-full ${scoreInfo.bg} shadow-lg`} />
              <span className={`text-sm font-medium ${scoreInfo.text}`}>
                {scoreInfo.label}
              </span>
            </div>
          </div>
        </div>
        
        <div className="text-center mt-4 space-y-1">
          <h2 className="text-lg font-semibold text-white">Recovery Score</h2>
          <p className="text-sm text-zinc-500 max-w-[260px]">
            Great recovery! Your body is primed for high-intensity training today.
          </p>
        </div>
      </div>

      {/* Quick Stats Grid */}
      <div className="grid grid-cols-4 gap-3 px-4">
        {[
          { icon: Moon, value: `${sleepQuality}h`, label: "Sleep", color: "text-blue-400" },
          { icon: Footprints, value: steps.toLocaleString(), label: "Steps", color: "text-emerald-400" },
          { icon: Flame, value: calories, label: "kcal", color: "text-orange-400" },
          { icon: Heart, value: heartRate, label: "BPM", color: "text-red-400" },
        ].map((stat, i) => (
          <div key={i} className="flex flex-col items-center p-3 rounded-2xl bg-zinc-900/80 border border-zinc-800/50">
            <stat.icon className={`w-5 h-5 ${stat.color} mb-1.5`} />
            <span className="text-base font-bold text-white">{stat.value}</span>
            <span className="text-[10px] text-zinc-500 uppercase tracking-wider">{stat.label}</span>
          </div>
        ))}
      </div>

      {/* Biometrics Input Card */}
      <div className="mx-4 p-5 rounded-3xl bg-zinc-900/60 border border-zinc-800/50 backdrop-blur-sm">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-orange-500/10">
              <TrendingUp className="w-4 h-4 text-orange-400" />
            </div>
            <h3 className="text-base font-semibold text-white">Log Biometrics</h3>
          </div>
          <span className="text-xs text-zinc-500">Today</span>
        </div>
        
        <div className="space-y-4">
          {/* Sleep Hours */}
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <label className="text-sm text-zinc-400 flex items-center gap-2">
                <Moon className="w-4 h-4 text-blue-400" />
                Sleep Duration
              </label>
              <span className="text-sm font-semibold text-white">{sleepQuality}h</span>
            </div>
            <div className="relative h-2 rounded-full bg-zinc-800 overflow-hidden">
              <div 
                className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-blue-500 to-blue-400 transition-all duration-300"
                style={{ width: `${(sleepQuality / 12) * 100}%` }}
              />
            </div>
            <input
              type="range"
              min="0"
              max="12"
              step="0.5"
              value={sleepQuality}
              onChange={(e) => setSleepQuality(Number(e.target.value))}
              className="w-full h-2 appearance-none cursor-pointer bg-transparent absolute opacity-0"
              style={{ marginTop: "-8px" }}
            />
          </div>

          {/* Steps & Calories Row */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <label className="text-xs text-zinc-500 uppercase tracking-wider flex items-center gap-1.5">
                <Footprints className="w-3 h-3 text-emerald-400" />
                Steps
              </label>
              <input
                type="number"
                value={steps}
                onChange={(e) => setSteps(Number(e.target.value))}
                className="w-full px-4 py-3 rounded-xl bg-zinc-800/50 border border-zinc-700/50 text-white 
                           text-lg font-semibold focus:outline-none focus:border-orange-500/50 focus:ring-1 
                           focus:ring-orange-500/20 transition-all"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs text-zinc-500 uppercase tracking-wider flex items-center gap-1.5">
                <Flame className="w-3 h-3 text-orange-400" />
                Calories
              </label>
              <input
                type="number"
                value={calories}
                onChange={(e) => setCalories(Number(e.target.value))}
                className="w-full px-4 py-3 rounded-xl bg-zinc-800/50 border border-zinc-700/50 text-white 
                           text-lg font-semibold focus:outline-none focus:border-orange-500/50 focus:ring-1 
                           focus:ring-orange-500/20 transition-all"
              />
            </div>
          </div>

          {/* Heart Rate */}
          <div className="space-y-2">
            <label className="text-xs text-zinc-500 uppercase tracking-wider flex items-center gap-1.5">
              <Heart className="w-3 h-3 text-red-400" />
              Resting Heart Rate
            </label>
            <div className="relative">
              <input
                type="number"
                value={heartRate}
                onChange={(e) => setHeartRate(Number(e.target.value))}
                className="w-full px-4 py-3 rounded-xl bg-zinc-800/50 border border-zinc-700/50 text-white 
                           text-lg font-semibold focus:outline-none focus:border-orange-500/50 focus:ring-1 
                           focus:ring-orange-500/20 transition-all pr-16"
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-500 text-sm">BPM</span>
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <button className="w-full mt-5 py-4 rounded-2xl font-semibold text-zinc-900
                           bg-gradient-to-r from-orange-500 via-orange-400 to-amber-400
                           shadow-[0_8px_32px_rgba(249,115,22,0.3)]
                           hover:shadow-[0_8px_40px_rgba(249,115,22,0.5)]
                           hover:scale-[1.02] active:scale-[0.98]
                           transition-all duration-200 relative overflow-hidden group">
          <span className="relative z-10">Save Today&apos;s Data</span>
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-700" />
        </button>
      </div>
    </div>
  );
}
