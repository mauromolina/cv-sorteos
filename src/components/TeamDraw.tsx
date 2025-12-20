"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useEventStore } from "@/stores/eventStore";
import { useToast } from "@/hooks/useToast";
import { getMaxTeams } from "@/utils/scoreCalculations";
import { openSpectatorWindow } from "@/utils/spectatorWindow";
import { Shuffle, Users, Sparkles, Monitor } from "lucide-react";

export function TeamDraw() {
  const [numberOfTeams, setNumberOfTeams] = useState(2);
  const { showCustom } = useToast();

  const { getCurrentEvent, generateTeams } = useEventStore();

  const currentEvent = getCurrentEvent();

  if (!currentEvent) return null;

  const playerCount = currentEvent.players.length;
  const maxTeams = getMaxTeams(playerCount);
  const hasTeams = currentEvent.teams.length > 0;

  if (playerCount < 2) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-br from-white to-blue-50 rounded-xl shadow-2xl p-6 border border-blue-100"
      >
        <div className="flex items-center gap-3 mb-6">
          <motion.div
            whileHover={{ rotate: 180, scale: 1.1 }}
            transition={{ duration: 0.6 }}
            className="p-2 bg-blue-500 rounded-lg"
          >
            <Shuffle className="text-white" size={24} />
          </motion.div>
          <h2 className="text-2xl font-bold text-blue-700">
            Sorteo de Equipos
          </h2>
        </div>
        <div className="text-center py-8">
          <Users size={48} className="mx-auto text-gray-400 mb-4" />
          <p className="text-gray-700">
            Necesitas al menos 2 jugadores para crear equipos.
          </p>
        </div>
      </motion.div>
    );
  }

  const handleGenerateTeams = () => {
    const captains = currentEvent.players.filter((p) => p.isCaptain);
    const captainCount = captains.length;

    // Validar que hay suficientes capitanes o que no hay capitanes marcados
    if (captainCount > 0 && captainCount < numberOfTeams) {
      showCustom(
        `Necesitas ${numberOfTeams} capitanes para ${numberOfTeams} equipos. Actualmente tenés ${captainCount}.`,
        "linear-gradient(135deg, #ffa502 0%, #ff6348 100%)",
        "⚠️"
      );
      return;
    }

    generateTeams(numberOfTeams);

    if (captainCount > 0) {
      showCustom(
        `¡${numberOfTeams} equipos sorteados con capitanes distribuidos!`,
        "linear-gradient(135deg, #ff6b6b 0%, #ee5a24 100%)",
        "⭐"
      );
    } else {
      showCustom(
        `¡${numberOfTeams} equipos sorteados exitosamente!`,
        "linear-gradient(135deg, #ff6b6b 0%, #ee5a24 100%)",
        "🎯"
      );
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-gradient-to-br from-white to-blue-50 rounded-xl shadow-2xl p-6 border border-blue-100"
    >
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <motion.div
            whileHover={{ rotate: 180, scale: 1.1 }}
            transition={{ duration: 0.6 }}
            className="p-2 bg-blue-500 rounded-lg"
          >
            <Shuffle className="text-white" size={24} />
          </motion.div>
          <h2 className="text-2xl font-bold text-blue-700">Sorteo de Equipos</h2>
        </div>
        <motion.button
          onClick={() => openSpectatorWindow('teams')}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-2 bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors shadow-md"
          title="Ver sorteo en vivo"
        >
          <Monitor size={20} />
          Vista en Vivo
        </motion.button>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-semibold text-gray-800 mb-2">
            Número de equipos
          </label>
          <select
            value={numberOfTeams}
            onChange={(e) => setNumberOfTeams(Number(e.target.value))}
            className="w-full px-4 py-3 border border-blue-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white/90 backdrop-blur-sm text-gray-800 font-medium"
          >
            {Array.from({ length: maxTeams - 1 }, (_, i) => i + 2).map(
              (num) => (
                <option
                  key={num}
                  value={num}
                  className="text-gray-800 bg-white"
                >
                  {num} equipos ({Math.floor(playerCount / num)}-
                  {Math.ceil(playerCount / num)} jugadores por equipo)
                </option>
              )
            )}
          </select>
        </div>

        <motion.button
          onClick={handleGenerateTeams}
          whileHover={{ scale: 1.02, y: -2 }}
          whileTap={{ scale: 0.98 }}
          className="w-full bg-blue-500 text-white py-4 px-6 rounded-xl hover:bg-blue-600 flex items-center justify-center gap-3 font-semibold shadow-lg transition-all duration-300 relative overflow-hidden"
        >
          <Sparkles size={20} />
          {hasTeams ? "Sortear Nuevamente" : "Sortear Equipos"}
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
            animate={{ x: ["-100%", "100%"] }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          />
        </motion.button>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-sm text-blue-700 bg-blue-50 p-4 rounded-xl border border-blue-200"
        >
          <p className="font-semibold mb-2 flex items-center gap-2">
            <Sparkles size={16} />
            Información:
          </p>
          <ul className="space-y-1">
            <li>• Jugadores disponibles: {playerCount}</li>
            <li>
              • Capitanes marcados:{" "}
              {currentEvent.players.filter((p) => p.isCaptain).length}
            </li>
            <li>• Máximo de equipos posible: {maxTeams}</li>
            <li>
              • Niveles: Alto({currentEvent.players.filter(p => p.level === 1).length}), 
              Medio({currentEvent.players.filter(p => p.level === 2 || !p.level).length}), 
              Bajo({currentEvent.players.filter(p => p.level === 3).length})
            </li>
            <li>• Los capitanes y niveles se distribuyen equitativamente</li>
          </ul>
        </motion.div>

        {(() => {
          const captainCount = currentEvent.players.filter(
            (p) => p.isCaptain
          ).length;
          const needsMoreCaptains =
            captainCount > 0 && captainCount < numberOfTeams;

          return (
            <>
              {needsMoreCaptains && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.4 }}
                  className="text-sm text-red-700 bg-red-50 p-4 rounded-xl border border-red-200"
                >
                  <p className="font-semibold flex items-center gap-2">
                    ⚠️ Atención:
                  </p>
                  <p>
                    Necesitas {numberOfTeams} capitanes para {numberOfTeams}{" "}
                    equipos. Tenés {captainCount}. Marca más jugadores como
                    capitanes o reducí el número de equipos.
                  </p>
                </motion.div>
              )}

              {hasTeams && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.4 }}
                  className="text-sm text-amber-700 bg-amber-50 p-4 rounded-xl border border-amber-200"
                >
                  <p className="font-semibold flex items-center gap-2">
                    ⚠️ Nota:
                  </p>
                  <p>
                    Ya tenés equipos creados. Sortear nuevamente los
                    reorganizará completamente.
                  </p>
                </motion.div>
              )}
            </>
          );
        })()}
      </div>
    </motion.div>
  );
}
