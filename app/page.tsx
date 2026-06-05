"use client";

import { useState } from "react";
import { RecoveryGauge } from "@/components/fitness/recovery-gauge";
import { WorkoutSession } from "@/components/fitness/workout-session";
import { StatsSection } from "@/components/fitness/stats-section";
import { HistorySection } from "@/components/fitness/history-section";
import { ProfileSection } from "@/components/fitness/profile-section";
import { BottomNavigation, TabId } from "@/components/fitness/bottom-navigation";
import { Bell, Settings } from "lucide-react";

const TAB_TITLES: Record<TabId, { greeting: string; title: string }> = {
  dashboard: { greeting: "Good morning", title: "Alex Chen" },
  workout: { greeting: "Ready to train", title: "Let's Go!" },
  stats: { greeting: "Your progress", title: "Analytics" },
  history: { greeting: "Looking back", title: "Calendar" },
  profile: { greeting: "Welcome back", title: "Profile" },
};

export default function Page() {
  const [activeTab, setActiveTab] = useState<TabId>("dashboard");
  const tabInfo = TAB_TITLES[activeTab];

  return (
    <main className="flex min-h-screen items-center justify-center bg-zinc-950 p-4">
      {/* Mobile Container */}
      <div className="relative w-full max-w-md h-screen max-h-[900px] overflow-hidden rounded-[2.5rem] border border-zinc-800 bg-zinc-950 shadow-2xl shadow-black/50">
        {/* Background gradient orbs */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-orange-500/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/3 right-0 w-64 h-64 bg-blue-500/5 rounded-full blur-[100px] pointer-events-none" />
        
        {/* Scrollable Content */}
        <div className="relative h-full overflow-y-auto pb-28 scrollbar-hide">
          {/* Header */}
          <header className="sticky top-0 z-10 backdrop-blur-xl bg-zinc-950/80 px-5 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center text-zinc-900 font-bold text-lg shadow-lg shadow-orange-500/30">
                    A
                  </div>
                  <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full bg-emerald-500 border-2 border-zinc-950" />
                </div>
                <div>
                  <p className="text-xs text-zinc-500 uppercase tracking-wider">{tabInfo.greeting}</p>
                  <h1 className="text-lg font-bold text-white">{tabInfo.title}</h1>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button className="relative p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 transition-colors">
                  <Bell className="w-5 h-5 text-zinc-400" />
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-orange-500" />
                </button>
                <button className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 transition-colors">
                  <Settings className="w-5 h-5 text-zinc-400" />
                </button>
              </div>
            </div>
          </header>

          {/* Dynamic Content Based on Active Tab */}
          {activeTab === "dashboard" && (
            <>
              <section className="pt-2">
                <RecoveryGauge score={88} />
              </section>
              <div className="my-6 mx-4 flex items-center gap-3">
                <div className="h-px flex-1 bg-gradient-to-r from-transparent via-zinc-800 to-transparent" />
                <span className="text-xs text-zinc-500 uppercase tracking-widest">Today&apos;s Training</span>
                <div className="h-px flex-1 bg-gradient-to-r from-transparent via-zinc-800 to-transparent" />
              </div>
              <section>
                <WorkoutSession />
              </section>
            </>
          )}

          {activeTab === "workout" && (
            <section className="pt-4">
              <WorkoutSession />
            </section>
          )}

          {activeTab === "stats" && (
            <section className="pt-4">
              <StatsSection />
            </section>
          )}

          {activeTab === "history" && (
            <section className="pt-4">
              <HistorySection />
            </section>
          )}

          {activeTab === "profile" && (
            <section className="pt-4">
              <ProfileSection />
            </section>
          )}
        </div>

        {/* Bottom Navigation */}
        <BottomNavigation activeTab={activeTab} onTabChange={setActiveTab} />
      </div>
    </main>
  );
}
