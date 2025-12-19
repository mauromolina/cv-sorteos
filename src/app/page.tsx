"use client";

import { useState, useEffect } from "react";
import { Toaster } from "react-hot-toast";
import { motion, AnimatePresence } from "framer-motion";
import { EventManagement } from "@/components/EventManagement";
import { PlayerManagement } from "@/components/PlayerManagement";
import { TeamDraw } from "@/components/TeamDraw";
import { TeamsBoard } from "@/components/TeamsBoard";
import { GameManagement } from "@/components/GameManagement";
import { Leaderboard } from "@/components/Leaderboard";
import { Settings } from "@/components/Settings";
import { useEventStore } from "@/stores/eventStore";
import {
  Calendar,
  Users,
  Shuffle,
  Trophy,
  Gamepad2,
  Award,
  Settings as SettingsIcon,
} from "lucide-react";

const tabs = [
  {
    id: "events",
    label: "Eventos",
    component: EventManagement,
    icon: Calendar,
    color: "purple",
  },
  {
    id: "players",
    label: "Jugadores",
    component: PlayerManagement,
    icon: Users,
    color: "green",
  },
  {
    id: "draw",
    label: "Sorteo",
    component: TeamDraw,
    icon: Shuffle,
    color: "blue",
  },
  {
    id: "teams",
    label: "Equipos",
    component: TeamsBoard,
    icon: Trophy,
    color: "yellow",
  },
  {
    id: "games",
    label: "Juegos",
    component: GameManagement,
    icon: Gamepad2,
    color: "purple",
  },
  {
    id: "leaderboard",
    label: "Posiciones",
    component: Leaderboard,
    icon: Award,
    color: "red",
  },
  {
    id: "settings",
    label: "Configuración",
    component: Settings,
    icon: SettingsIcon,
    color: "gray",
  },
];

export default function Home() {
  const [activeTab, setActiveTab] = useState("events");
  const { events, currentEventId, getCurrentEvent } = useEventStore();

  const hasEvent = events.length > 0 && !!currentEventId;
  const currentEvent = getCurrentEvent();
  const hasTeams = (currentEvent?.teams?.length ?? 0) > 0;

  const ActiveComponent =
    tabs.find((tab) => tab.id === activeTab)?.component || EventManagement;

  useEffect(() => {
    const handleFullscreenChange = () => {
      // Handle fullscreen state changes if needed
    };

    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () =>
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5 },
    },
  };

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-blue-200 via-indigo-100 to-slate-200">
        {/* Current Event Badge */}
        {currentEvent && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="fixed top-4 right-4 z-50 bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-4 py-2 rounded-full shadow-lg backdrop-blur-lg"
          >
            <div className="flex items-center gap-2">
              <Calendar size={16} />
              <span className="text-sm font-semibold truncate max-w-48">
                {currentEvent.name}
              </span>
            </div>
          </motion.div>
        )}

        {/* Animated background */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-gradient-conic from-blue-400/20 via-indigo-400/20 to-cyan-400/20 animate-spin-slow opacity-40"></div>
          <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-gradient-to-r from-blue-400/15 to-indigo-400/15 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-indigo-400/15 to-cyan-400/15 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>

        {/* Main Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8"
        >
          {/* Navigation Tabs */}
          <motion.div variants={itemVariants} className="mb-8">
            <nav className="flex flex-wrap gap-2 bg-white/60 backdrop-blur-xl rounded-2xl p-2 shadow-lg border border-white/30">
              {tabs.map((tab) => {
                const requiresEvent = !["events", "settings"].includes(tab.id);
                const requiresTeams = [
                  "teams",
                  "games",
                  "leaderboard",
                ].includes(tab.id);
                const isDisabled =
                  (requiresEvent && !hasEvent) || (requiresTeams && !hasTeams);
                const Icon = tab.icon;
                console.log({
                  tab,
                  isDisabled,
                });
                return (
                  <motion.button
                    key={tab.id}
                    whileHover={!isDisabled ? { scale: 1.05, y: -2 } : {}}
                    whileTap={!isDisabled ? { scale: 0.95 } : {}}
                    onClick={() => !isDisabled && setActiveTab(tab.id)}
                    className={`relative px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-300 flex items-center gap-2 ${
                      activeTab === tab.id
                        ? `bg-${tab.color}-500 text-white shadow-lg`
                        : //`bg text-white shadow-lg`
                        isDisabled
                        ? "text-gray-400 cursor-not-allowed"
                        : "text-gray-700 hover:text-gray-900 hover:bg-white/80 hover:shadow-md"
                    }`}
                    disabled={isDisabled}
                  >
                    <Icon size={16} />
                    {tab.label}
                    {activeTab === tab.id && (
                      <motion.div
                        layoutId="activeTabIndicator"
                        className="absolute -inset-1 bg-gradient-to-r from-white/20 to-white/10 rounded-xl blur"
                      />
                    )}
                  </motion.button>
                );
              })}
            </nav>
          </motion.div>

          {/* Content */}
          <motion.div variants={itemVariants} className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.95 }}
                transition={{ duration: 0.3 }}
              >
                <ActiveComponent />
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </motion.div>
      </div>

      <Toaster
        position="bottom-right"
        toastOptions={{
          className: "backdrop-blur-xl",
          style: {
            borderRadius: "12px",
            boxShadow:
              "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
          },
        }}
      />

      <style jsx global>{`
        @keyframes spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }
      `}</style>
    </>
  );
}
