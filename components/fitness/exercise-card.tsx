"use client";

import { useState } from "react";
import { Check, RotateCcw } from "lucide-react";

interface Set {
  setNumber: number;
  reps: number;
  weight?: string;
  completed: boolean;
}

interface ExerciseCardProps {
  name: string;
  movementPattern: string;
  sets: Set[];
  muscleGroup?: string;
}

export function ExerciseCard({ name, movementPattern, sets: initialSets, muscleGroup }: ExerciseCardProps) {
  const [sets, setSets] = useState(initialSets);

  const toggleSet = (setNumber: number) => {
    setSets(sets.map(set => 
      set.setNumber === setNumber 
        ? { ...set, completed: !set.completed }
        : set
    ));
  };

  const resetSets = () => {
    setSets(sets.map(set => ({ ...set, completed: false })));
  };

  const completedSets = sets.filter(s => s.completed).length;
  const progress = (completedSets / sets.length) * 100;
  const isComplete = completedSets === sets.length;

  return (
    <div className={`relative p-4 rounded-2xl transition-all duration-300 
                    ${isComplete 
                      ? 'bg-gradient-to-br from-emerald-500/10 to-emerald-500/5 border border-emerald-500/20' 
                      : 'bg-zinc-900/60 border border-zinc-800/50'
                    }`}>
      {/* Progress bar */}
      <div className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl overflow-hidden bg-zinc-800/50">
        <div 
          className={`h-full transition-all duration-500 ease-out ${
            isComplete 
              ? 'bg-gradient-to-r from-emerald-500 to-emerald-400' 
              : 'bg-gradient-to-r from-orange-500 to-orange-400'
          }`}
          style={{ width: `${progress}%` }}
        />
      </div>
      
      <div className="flex items-start justify-between mb-4 pt-1">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            {isComplete && (
              <div className="p-1 rounded-full bg-emerald-500/20">
                <Check className="w-3 h-3 text-emerald-400" />
              </div>
            )}
            <h4 className={`text-lg font-semibold ${isComplete ? 'text-emerald-400' : 'text-white'}`}>
              {name}
            </h4>
          </div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-lg text-[10px] font-medium uppercase tracking-wider
                            bg-orange-500/10 text-orange-400 border border-orange-500/20">
              {movementPattern}
            </span>
            {muscleGroup && (
              <span className="px-2.5 py-1 rounded-lg text-[10px] font-medium uppercase tracking-wider
                              bg-zinc-800 text-zinc-400">
                {muscleGroup}
              </span>
            )}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={resetSets}
            className="p-2 rounded-lg hover:bg-zinc-800 transition-colors"
            title="Reset sets"
          >
            <RotateCcw className="w-4 h-4 text-zinc-500 hover:text-zinc-300" />
          </button>
          <div className="text-right">
            <span className="text-2xl font-bold text-white">{completedSets}</span>
            <span className="text-zinc-500">/{sets.length}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {sets.map((set) => (
          <button
            key={set.setNumber}
            onClick={() => toggleSet(set.setNumber)}
            className={`relative flex flex-col items-center justify-center p-3 rounded-xl transition-all duration-200
                       ${set.completed 
                         ? 'bg-gradient-to-br from-orange-500/20 to-orange-500/10 border-2 border-orange-500/40 scale-[0.98]' 
                         : 'bg-zinc-800/50 border border-zinc-700/50 hover:border-orange-500/30 hover:bg-zinc-800'
                       }`}
          >
            {set.completed && (
              <div className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-orange-500 flex items-center justify-center shadow-lg">
                <Check className="w-3 h-3 text-zinc-900" strokeWidth={3} />
              </div>
            )}
            <span className={`text-xs font-medium ${set.completed ? 'text-orange-400' : 'text-zinc-500'}`}>
              Set {set.setNumber}
            </span>
            <span className={`text-base font-bold ${set.completed ? 'text-orange-300' : 'text-white'}`}>
              {set.reps}
            </span>
            <span className={`text-[10px] ${set.completed ? 'text-orange-400/60' : 'text-zinc-500'}`}>
              reps
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
