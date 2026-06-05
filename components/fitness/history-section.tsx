"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Check, X, Flame, Clock, Dumbbell } from "lucide-react";

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const DAYS = ["S", "M", "T", "W", "T", "F", "S"];

interface WorkoutHistory {
  date: number;
  completed: boolean;
  duration?: number;
  calories?: number;
  exercises?: number;
}

const MOCK_HISTORY: Record<string, WorkoutHistory[]> = {
  "2026-6": [
    { date: 1, completed: true, duration: 45, calories: 320, exercises: 5 },
    { date: 2, completed: true, duration: 52, calories: 410, exercises: 6 },
    { date: 3, completed: false },
    { date: 4, completed: true, duration: 38, calories: 280, exercises: 4 },
    { date: 5, completed: true, duration: 60, calories: 520, exercises: 7 },
  ],
};

export function HistorySection() {
  const [currentDate, setCurrentDate] = useState(new Date(2026, 5, 5));
  const [selectedDay, setSelectedDay] = useState<number | null>(5);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const firstDayOfMonth = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const monthKey = `${year}-${month + 1}`;
  const workoutDays = MOCK_HISTORY[monthKey] || [];

  const getWorkoutForDay = (day: number) => workoutDays.find((w) => w.date === day);

  const navigateMonth = (direction: number) => {
    setCurrentDate(new Date(year, month + direction, 1));
    setSelectedDay(null);
  };

  const selectedWorkout = selectedDay ? getWorkoutForDay(selectedDay) : null;

  return (
    <div className="px-4 pb-6 space-y-6">
      {/* Section Header */}
      <div>
        <h2 className="text-2xl font-bold text-white">Workout History</h2>
        <p className="text-sm text-zinc-500">Track your training consistency</p>
      </div>

      {/* Calendar Card */}
      <div className="p-5 rounded-3xl bg-zinc-900/60 border border-zinc-800/50 backdrop-blur-sm">
        {/* Month Navigation */}
        <div className="flex items-center justify-between mb-5">
          <button
            onClick={() => navigateMonth(-1)}
            className="p-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 transition-colors"
          >
            <ChevronLeft className="w-5 h-5 text-zinc-400" />
          </button>
          <h3 className="text-lg font-semibold text-white">
            {MONTHS[month]} {year}
          </h3>
          <button
            onClick={() => navigateMonth(1)}
            className="p-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 transition-colors"
          >
            <ChevronRight className="w-5 h-5 text-zinc-400" />
          </button>
        </div>

        {/* Day Headers */}
        <div className="grid grid-cols-7 gap-1 mb-2">
          {DAYS.map((day, i) => (
            <div key={i} className="text-center text-xs text-zinc-500 font-medium py-2">
              {day}
            </div>
          ))}
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-7 gap-1">
          {/* Empty cells for days before month starts */}
          {Array.from({ length: firstDayOfMonth }).map((_, i) => (
            <div key={`empty-${i}`} className="aspect-square" />
          ))}

          {/* Days of the month */}
          {Array.from({ length: daysInMonth }).map((_, i) => {
            const day = i + 1;
            const workout = getWorkoutForDay(day);
            const isSelected = selectedDay === day;
            const isToday = day === 5 && month === 5 && year === 2026;

            return (
              <button
                key={day}
                onClick={() => setSelectedDay(day)}
                className={`aspect-square rounded-xl flex flex-col items-center justify-center text-sm font-medium transition-all
                  ${isSelected 
                    ? "bg-gradient-to-br from-orange-500 to-amber-500 text-zinc-900 shadow-lg shadow-orange-500/30" 
                    : isToday 
                      ? "bg-zinc-800 text-white ring-2 ring-orange-500/50"
                      : workout?.completed 
                        ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" 
                        : workout && !workout.completed
                          ? "bg-red-500/10 text-red-400 border border-red-500/20"
                          : "bg-zinc-800/50 text-zinc-400 hover:bg-zinc-800"
                  }`}
              >
                <span>{day}</span>
                {workout && !isSelected && (
                  <span className="mt-0.5">
                    {workout.completed ? (
                      <Check className="w-3 h-3" />
                    ) : (
                      <X className="w-3 h-3" />
                    )}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Legend */}
        <div className="flex items-center justify-center gap-6 mt-4 pt-4 border-t border-zinc-800">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-emerald-500" />
            <span className="text-xs text-zinc-500">Completed</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500" />
            <span className="text-xs text-zinc-500">Missed</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-zinc-600" />
            <span className="text-xs text-zinc-500">Rest Day</span>
          </div>
        </div>
      </div>

      {/* Selected Day Details */}
      {selectedWorkout && (
        <div className="p-5 rounded-3xl bg-gradient-to-br from-orange-500/10 to-transparent border border-orange-500/20 backdrop-blur-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white">
              {MONTHS[month]} {selectedDay}, {year}
            </h3>
            <span
              className={`px-3 py-1 rounded-full text-xs font-medium ${
                selectedWorkout.completed
                  ? "bg-emerald-500/20 text-emerald-400"
                  : "bg-red-500/20 text-red-400"
              }`}
            >
              {selectedWorkout.completed ? "Completed" : "Missed"}
            </span>
          </div>

          {selectedWorkout.completed && (
            <div className="grid grid-cols-3 gap-3">
              <div className="p-3 rounded-xl bg-zinc-800/50 flex flex-col items-center">
                <Clock className="w-5 h-5 text-blue-400 mb-1" />
                <span className="text-lg font-bold text-white">{selectedWorkout.duration}</span>
                <span className="text-xs text-zinc-500">minutes</span>
              </div>
              <div className="p-3 rounded-xl bg-zinc-800/50 flex flex-col items-center">
                <Flame className="w-5 h-5 text-orange-400 mb-1" />
                <span className="text-lg font-bold text-white">{selectedWorkout.calories}</span>
                <span className="text-xs text-zinc-500">kcal</span>
              </div>
              <div className="p-3 rounded-xl bg-zinc-800/50 flex flex-col items-center">
                <Dumbbell className="w-5 h-5 text-emerald-400 mb-1" />
                <span className="text-lg font-bold text-white">{selectedWorkout.exercises}</span>
                <span className="text-xs text-zinc-500">exercises</span>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Monthly Summary */}
      <div className="p-5 rounded-3xl bg-zinc-900/60 border border-zinc-800/50 backdrop-blur-sm">
        <h3 className="text-lg font-semibold text-white mb-4">Monthly Summary</h3>
        
        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 rounded-2xl bg-zinc-800/50">
            <p className="text-3xl font-bold text-white">4</p>
            <p className="text-sm text-zinc-500">Workouts completed</p>
          </div>
          <div className="p-4 rounded-2xl bg-zinc-800/50">
            <p className="text-3xl font-bold text-white">80%</p>
            <p className="text-sm text-zinc-500">Consistency rate</p>
          </div>
          <div className="p-4 rounded-2xl bg-zinc-800/50">
            <p className="text-3xl font-bold text-white">195</p>
            <p className="text-sm text-zinc-500">Total minutes</p>
          </div>
          <div className="p-4 rounded-2xl bg-zinc-800/50">
            <p className="text-3xl font-bold text-white">1,530</p>
            <p className="text-sm text-zinc-500">Calories burned</p>
          </div>
        </div>
      </div>
    </div>
  );
}
