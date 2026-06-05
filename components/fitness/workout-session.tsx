"use client";

import { Zap, Clock, Flame, ChevronRight } from "lucide-react";
import { ExerciseCard } from "./exercise-card";

const EXERCISES = [
  {
    name: "Incline Dumbbell Press",
    movementPattern: "Push",
    muscleGroup: "Chest",
    sets: [
      { setNumber: 1, reps: 12, weight: "30lb", completed: false },
      { setNumber: 2, reps: 10, weight: "35lb", completed: false },
      { setNumber: 3, reps: 8, weight: "40lb", completed: false },
    ],
  },
  {
    name: "Weighted Pull-ups",
    movementPattern: "Pull",
    muscleGroup: "Back",
    sets: [
      { setNumber: 1, reps: 10, weight: "+10lb", completed: false },
      { setNumber: 2, reps: 8, weight: "+15lb", completed: false },
      { setNumber: 3, reps: 6, weight: "+20lb", completed: false },
    ],
  },
  {
    name: "Bulgarian Split Squat",
    movementPattern: "Legs",
    muscleGroup: "Quads",
    sets: [
      { setNumber: 1, reps: 12, weight: "25lb", completed: false },
      { setNumber: 2, reps: 12, weight: "25lb", completed: false },
      { setNumber: 3, reps: 12, weight: "25lb", completed: false },
    ],
  },
  {
    name: "Face Pulls",
    movementPattern: "Pull",
    muscleGroup: "Rear Delts",
    sets: [
      { setNumber: 1, reps: 15, weight: "30lb", completed: false },
      { setNumber: 2, reps: 15, weight: "30lb", completed: false },
      { setNumber: 3, reps: 15, weight: "30lb", completed: false },
    ],
  },
];

export function WorkoutSession() {
  const totalSets = EXERCISES.reduce((acc, ex) => acc + ex.sets.length, 0);
  
  return (
    <div className="px-4 pb-6">
      {/* Workout Header Card */}
      <div className="mb-5 p-4 rounded-2xl bg-gradient-to-br from-orange-500/20 via-orange-500/10 to-transparent border border-orange-500/20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/10 rounded-full blur-3xl" />
        
        <div className="flex items-start justify-between relative">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-gradient-to-br from-orange-500 to-amber-500 shadow-lg shadow-orange-500/30">
              <Zap className="w-6 h-6 text-zinc-900" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">Push Pull Legs</h2>
              <p className="text-sm text-zinc-400">Day 1 - Upper Body Focus</p>
            </div>
          </div>
          <button className="p-2 rounded-xl bg-zinc-800/50 hover:bg-zinc-800 transition-colors">
            <ChevronRight className="w-5 h-5 text-zinc-400" />
          </button>
        </div>
        
        <div className="flex items-center gap-4 mt-4 pt-4 border-t border-zinc-800/50">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-zinc-500" />
            <span className="text-sm text-zinc-400">~45 min</span>
          </div>
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-zinc-500" />
            <span className="text-sm text-zinc-400">{EXERCISES.length} exercises</span>
          </div>
          <div className="flex items-center gap-2">
            <Flame className="w-4 h-4 text-zinc-500" />
            <span className="text-sm text-zinc-400">{totalSets} sets</span>
          </div>
        </div>
      </div>

      {/* Exercise List */}
      <div className="space-y-3">
        {EXERCISES.map((exercise, index) => (
          <div key={exercise.name} className="relative">
            {index < EXERCISES.length - 1 && (
              <div className="absolute left-7 top-full h-3 w-px bg-zinc-800" />
            )}
            <ExerciseCard {...exercise} />
          </div>
        ))}
      </div>

      {/* Complete Workout Button */}
      <button className="w-full mt-6 py-4 rounded-2xl font-semibold text-zinc-400
                         bg-zinc-900 border border-zinc-800
                         hover:border-emerald-500/30 hover:text-emerald-400
                         transition-all duration-200">
        Complete Workout
      </button>
    </div>
  );
}
