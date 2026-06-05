"use client";

import { TrendingUp, TrendingDown, Activity, Target, Award, Zap } from "lucide-react";

const WEEKLY_DATA = [
  { day: "Mon", value: 75, label: "75%" },
  { day: "Tue", value: 82, label: "82%" },
  { day: "Wed", value: 68, label: "68%" },
  { day: "Thu", value: 91, label: "91%" },
  { day: "Fri", value: 85, label: "85%" },
  { day: "Sat", value: 78, label: "78%" },
  { day: "Sun", value: 88, label: "88%" },
];

const STATS_CARDS = [
  {
    title: "Weekly Average",
    value: "81%",
    change: "+5%",
    trend: "up",
    icon: Activity,
    color: "emerald",
  },
  {
    title: "Best Day",
    value: "Thursday",
    change: "91%",
    trend: "up",
    icon: Award,
    color: "orange",
  },
  {
    title: "Streak",
    value: "12 days",
    change: "+3",
    trend: "up",
    icon: Zap,
    color: "blue",
  },
  {
    title: "Goal Progress",
    value: "78%",
    change: "On track",
    trend: "up",
    icon: Target,
    color: "purple",
  },
];

export function StatsSection() {
  const maxValue = Math.max(...WEEKLY_DATA.map((d) => d.value));

  return (
    <div className="px-4 pb-6 space-y-6">
      {/* Section Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">Statistics</h2>
          <p className="text-sm text-zinc-500">Your performance overview</p>
        </div>
        <select className="px-3 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-sm text-zinc-400 focus:outline-none focus:border-orange-500/50">
          <option>This Week</option>
          <option>This Month</option>
          <option>This Year</option>
        </select>
      </div>

      {/* Stats Cards Grid */}
      <div className="grid grid-cols-2 gap-3">
        {STATS_CARDS.map((stat) => {
          const colorClasses = {
            emerald: "from-emerald-500/20 to-emerald-500/5 border-emerald-500/20 text-emerald-400",
            orange: "from-orange-500/20 to-orange-500/5 border-orange-500/20 text-orange-400",
            blue: "from-blue-500/20 to-blue-500/5 border-blue-500/20 text-blue-400",
            purple: "from-purple-500/20 to-purple-500/5 border-purple-500/20 text-purple-400",
          }[stat.color];

          const iconBg = {
            emerald: "bg-emerald-500/10",
            orange: "bg-orange-500/10",
            blue: "bg-blue-500/10",
            purple: "bg-purple-500/10",
          }[stat.color];

          return (
            <div
              key={stat.title}
              className={`p-4 rounded-2xl bg-gradient-to-br ${colorClasses} border backdrop-blur-sm`}
            >
              <div className={`w-10 h-10 rounded-xl ${iconBg} flex items-center justify-center mb-3`}>
                <stat.icon className="w-5 h-5" />
              </div>
              <p className="text-xs text-zinc-500 uppercase tracking-wider mb-1">{stat.title}</p>
              <p className="text-2xl font-bold text-white">{stat.value}</p>
              <div className="flex items-center gap-1 mt-1">
                {stat.trend === "up" ? (
                  <TrendingUp className="w-3 h-3 text-emerald-400" />
                ) : (
                  <TrendingDown className="w-3 h-3 text-red-400" />
                )}
                <span className={`text-xs ${stat.trend === "up" ? "text-emerald-400" : "text-red-400"}`}>
                  {stat.change}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Weekly Recovery Chart */}
      <div className="p-5 rounded-3xl bg-zinc-900/60 border border-zinc-800/50 backdrop-blur-sm">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold text-white">Recovery Trend</h3>
            <p className="text-sm text-zinc-500">Last 7 days</p>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20">
            <TrendingUp className="w-4 h-4 text-emerald-400" />
            <span className="text-sm font-medium text-emerald-400">+8.2%</span>
          </div>
        </div>

        {/* Bar Chart */}
        <div className="flex items-end justify-between gap-2 h-40">
          {WEEKLY_DATA.map((data, index) => {
            const height = (data.value / maxValue) * 100;
            const isToday = index === WEEKLY_DATA.length - 1;

            return (
              <div key={data.day} className="flex-1 flex flex-col items-center gap-2">
                <span className="text-xs text-zinc-500">{data.label}</span>
                <div className="w-full h-32 flex items-end">
                  <div
                    className={`w-full rounded-t-lg transition-all duration-500 ${
                      isToday
                        ? "bg-gradient-to-t from-orange-500 to-amber-400 shadow-lg shadow-orange-500/30"
                        : "bg-zinc-800 hover:bg-zinc-700"
                    }`}
                    style={{ height: `${height}%` }}
                  />
                </div>
                <span className={`text-xs ${isToday ? "text-orange-400 font-semibold" : "text-zinc-500"}`}>
                  {data.day}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Performance Breakdown */}
      <div className="p-5 rounded-3xl bg-zinc-900/60 border border-zinc-800/50 backdrop-blur-sm">
        <h3 className="text-lg font-semibold text-white mb-4">Performance Breakdown</h3>
        
        <div className="space-y-4">
          {[
            { label: "Sleep Quality", value: 85, color: "bg-blue-500" },
            { label: "Training Load", value: 72, color: "bg-orange-500" },
            { label: "Nutrition", value: 68, color: "bg-emerald-500" },
            { label: "Stress Level", value: 45, color: "bg-purple-500", inverted: true },
          ].map((item) => (
            <div key={item.label} className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm text-zinc-400">{item.label}</span>
                <span className="text-sm font-semibold text-white">{item.value}%</span>
              </div>
              <div className="h-2 rounded-full bg-zinc-800 overflow-hidden">
                <div
                  className={`h-full rounded-full ${item.color} transition-all duration-500`}
                  style={{ width: `${item.value}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
