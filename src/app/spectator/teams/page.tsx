'use client';

import { motion } from 'framer-motion';
import { useSpectatorSync } from '@/hooks/useSpectatorSync';
import { useFullscreen } from '@/hooks/useFullscreen';
import { Users, Trophy, Calendar, Maximize, Minimize, Star } from 'lucide-react';

export default function SpectatorTeamsView() {
  const { currentEvent, lastSync } = useSpectatorSync();
  const { isFullscreen, toggleFullscreen } = useFullscreen();

  if (!currentEvent) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center text-white"
        >
          <Users size={80} className="mx-auto mb-6 text-blue-400" />
          <h1 className="text-4xl font-bold mb-4">No hay evento activo</h1>
          <p className="text-xl text-blue-200">Esperando configuración del evento...</p>
        </motion.div>
      </div>
    );
  }

  // Si no hay equipos pero hay jugadores, mostrar lista de jugadores
  if (currentEvent.teams.length === 0 && currentEvent.players.length > 0) {
    return (
      <div className="h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 p-4 pt-8 flex flex-col overflow-hidden">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-2 flex-shrink-0"
        >
          <div className="flex items-center justify-center gap-3 mb-2">
            <Calendar className="text-blue-400" size={32} />
            <h1 className="text-4xl font-bold text-white">{currentEvent.name}</h1>
          </div>
          <div className="flex items-center justify-center gap-6 text-blue-200">
            <div className="flex items-center gap-2">
              <Users size={20} />
              <span className="text-xl">{currentEvent.players.length} Jugadores</span>
            </div>
          </div>
        </motion.div>

        {/* Players Grid - En espera del sorteo */}
        <div className="flex justify-center items-start flex-1 px-4 pt-8">
          <div className="max-w-6xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mb-8"
            >
              <h2 className="text-2xl font-bold text-white mb-2">Jugadores Listos Para el Sorteo</h2>
              <p className="text-blue-200">Esperando que se realice el sorteo de equipos...</p>
            </motion.div>

            <div className={`grid gap-4 ${
              currentEvent.players.length <= 4 ? 'grid-cols-2 md:grid-cols-4' :
              currentEvent.players.length <= 8 ? 'grid-cols-3 md:grid-cols-4' :
              currentEvent.players.length <= 12 ? 'grid-cols-4 md:grid-cols-6' :
              'grid-cols-4 md:grid-cols-8'
            }`}>
              {currentEvent.players.map((player, index) => (
                <motion.div
                  key={player.id}
                  initial={{ opacity: 0, y: 50, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  className="bg-white/10 backdrop-blur-lg rounded-xl p-4 border border-white/20 shadow-2xl hover:bg-white/15 transition-all duration-300 text-center relative"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full mx-auto mb-3 flex items-center justify-center">
                    <Users size={24} className="text-white" />
                  </div>
                  <span className="text-white font-semibold text-base uppercase block">
                    {player.name}
                  </span>
                  {player.isCaptain && (
                    <motion.div
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ delay: (index * 0.1) + 0.3, type: "spring", stiffness: 200 }}
                      className="absolute -top-2 -right-2 w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center shadow-lg"
                    >
                      <Star size={14} fill="white" className="text-white" />
                    </motion.div>
                  )}
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="mt-8 text-center"
            >
              <div className="bg-white/10 backdrop-blur-lg rounded-xl p-4 border border-white/20">
                <div className="flex items-center justify-center gap-2 text-yellow-300">
                  <div className="w-3 h-3 bg-yellow-400 rounded-full animate-pulse"></div>
                  <span className="font-semibold">Esperando sorteo de equipos...</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Fullscreen Toggle Button */}
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 }}
          onClick={toggleFullscreen}
          className="fixed top-4 right-4 bg-white/10 backdrop-blur-lg rounded-full p-3 border border-white/20 hover:bg-white/20 transition-all duration-300 group"
          title={isFullscreen ? "Salir de pantalla completa" : "Pantalla completa"}
        >
          {isFullscreen ? (
            <Minimize size={24} className="text-white group-hover:scale-110 transition-transform" />
          ) : (
            <Maximize size={24} className="text-white group-hover:scale-110 transition-transform" />
          )}
        </motion.button>

        {/* Auto-refresh indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-4 right-4 bg-white/10 backdrop-blur-lg rounded-full px-3 py-1 border border-white/20"
        >
          <div className="flex items-center gap-2 text-white/80">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <span className="text-xs">Live</span>
          </div>
        </motion.div>
      </div>
    );
  }

  // Si no hay equipos ni jugadores
  if (currentEvent.teams.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center text-white"
        >
          <Users size={80} className="mx-auto mb-6 text-blue-400" />
          <h1 className="text-4xl font-bold mb-4">No hay jugadores disponibles</h1>
          <p className="text-xl text-blue-200">Esperando que se agreguen jugadores...</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 p-4 pt-8 flex flex-col overflow-hidden">
      {/* Header - Más compacto */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-2 flex-shrink-0"
      >
        <div className="flex items-center justify-center gap-3 mb-2">
          <Calendar className="text-blue-400" size={32} />
          <h1 className="text-4xl font-bold text-white">{currentEvent.name}</h1>
        </div>
        <div className="flex items-center justify-center gap-6 text-blue-200">
          <div className="flex items-center gap-2">
            <Trophy size={20} />
            <span className="text-xl">{currentEvent.teams.length} Equipos</span>
          </div>
          <div className="flex items-center gap-2">
            <Users size={20} />
            <span className="text-xl">{currentEvent.players.length} Jugadores</span>
          </div>
        </div>
      </motion.div>

      {/* Teams Grid - Todos en una sola fila */}
      <div className="flex justify-center items-start flex-1 px-4 pt-8">
        <div className={`grid gap-12 ${
          currentEvent.teams.length <= 2 ? 'grid-cols-2' :
          currentEvent.teams.length <= 3 ? 'grid-cols-3' :
          currentEvent.teams.length <= 4 ? 'grid-cols-4' :
          currentEvent.teams.length <= 5 ? 'grid-cols-5' :
          currentEvent.teams.length <= 6 ? 'grid-cols-6' :
          'grid-cols-8'
        }`}>
        {currentEvent.teams.map((team, index) => (
          <motion.div
            key={team.id}
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: index * 0.1, duration: 0.6 }}
            className="bg-white/10 backdrop-blur-lg rounded-xl p-5 border border-white/20 shadow-2xl hover:bg-white/15 transition-all duration-300 flex flex-col w-64 min-w-0"
            style={{
              borderColor: `${team.color}40`,
              boxShadow: `0 0 30px ${team.color}20`
            }}
          >
            {/* Team Header - Más compacto */}
            <div className="text-center mb-3 flex-shrink-0">
              <div
                className="w-12 h-12 rounded-full mx-auto mb-2 shadow-lg"
                style={{
                  backgroundColor: team.color,
                  boxShadow: `0 0 15px ${team.color}60`
                }}
              />
              <h3 className="text-2xl font-bold text-white mb-1 uppercase">{team.name}</h3>
              <div className="flex items-center justify-center gap-1 bg-white/20 rounded-full px-3 py-1">
                <Users size={16} className="text-white" />
                <span className="text-white font-semibold text-base">
                  {team.players.length} jugador{team.players.length !== 1 ? 'es' : ''}
                </span>
              </div>
            </div>

            {/* Players List - Ajustable */}
            <div className="flex-1 overflow-hidden">
              <div className={`grid gap-2 h-full ${
                team.players.length <= 2 ? 'grid-rows-2' :
                team.players.length <= 4 ? 'grid-rows-4' :
                team.players.length <= 6 ? 'grid-rows-6' :
                'grid-rows-6 overflow-y-auto'
              }`}>
                {team.players.map((player, playerIndex) => (
                  <motion.div
                    key={player.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: (index * 0.1) + (playerIndex * 0.05) + 0.3 }}
                    className="bg-white/20 backdrop-blur-sm rounded-lg p-2 border border-white/30 flex items-center justify-center relative"
                  >
                    <span className="text-white font-semibold text-lg text-center uppercase">
                      {player.name}
                    </span>
                    {player.isCaptain && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: (index * 0.1) + (playerIndex * 0.05) + 0.5, type: "spring", stiffness: 300 }}
                        className="absolute -top-1 -right-1 w-5 h-5 bg-yellow-500 rounded-full flex items-center justify-center shadow-md"
                      >
                        <Star size={12} fill="white" className="text-white" />
                      </motion.div>
                    )}
                  </motion.div>
                ))}

                {team.players.length === 0 && (
                  <div className="text-center py-4 text-white/60 flex flex-col items-center justify-center h-full">
                    <Users size={28} className="mx-auto mb-2" />
                    <p className="text-base">Sin jugadores</p>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
      </div>

      {/* Fullscreen Toggle Button */}
      <motion.button
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5 }}
        onClick={toggleFullscreen}
        className="fixed top-4 right-4 bg-white/10 backdrop-blur-lg rounded-full p-3 border border-white/20 hover:bg-white/20 transition-all duration-300 group"
        title={isFullscreen ? "Salir de pantalla completa" : "Pantalla completa"}
      >
        {isFullscreen ? (
          <Minimize size={24} className="text-white group-hover:scale-110 transition-transform" />
        ) : (
          <Maximize size={24} className="text-white group-hover:scale-110 transition-transform" />
        )}
      </motion.button>

      {/* Auto-refresh indicator - Más pequeño */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-4 right-4 bg-white/10 backdrop-blur-lg rounded-full px-3 py-1 border border-white/20"
      >
        <div className="flex items-center gap-2 text-white/80">
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
          <span className="text-xs">Live</span>
        </div>
      </motion.div>
    </div>
  );
}