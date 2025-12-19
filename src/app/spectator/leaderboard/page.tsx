'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useSpectatorSync } from '@/hooks/useSpectatorSync';
import { useFullscreen } from '@/hooks/useFullscreen';
import { calculateTeamScores } from '@/utils/scoreCalculations';
import { Trophy, Medal, Award, Target, Calendar, Users, Gamepad2, Maximize, Minimize } from 'lucide-react';

export default function SpectatorLeaderboardView() {
  const { currentEvent, lastSync } = useSpectatorSync();
  const { isFullscreen, toggleFullscreen } = useFullscreen();

  if (!currentEvent || currentEvent.teams.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-indigo-900 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center text-white"
        >
          <Trophy size={80} className="mx-auto mb-6 text-yellow-400" />
          <h1 className="text-4xl font-bold mb-4">No hay resultados disponibles</h1>
          <p className="text-xl text-purple-200">Esperando equipos y juegos...</p>
        </motion.div>
      </div>
    );
  }

  const teamScores = calculateTeamScores(currentEvent.teams, currentEvent.games);
  const hasGames = currentEvent.games.length > 0;

  const getPositionIcon = (position: number) => {
    switch (position) {
      case 1:
        return <Trophy className="text-yellow-400" size={48} />;
      case 2:
        return <Medal className="text-gray-300" size={48} />;
      case 3:
        return <Award className="text-orange-400" size={48} />;
      default:
        return (
          <div className="w-12 h-12 flex items-center justify-center bg-white/20 rounded-full text-2xl font-bold text-white">
            {position}
          </div>
        );
    }
  };

  const getPositionBg = (position: number) => {
    switch (position) {
      case 1:
        return "bg-gradient-to-r from-yellow-600/30 to-yellow-500/20 border-yellow-400/50";
      case 2:
        return "bg-gradient-to-r from-gray-600/30 to-gray-500/20 border-gray-300/50";
      case 3:
        return "bg-gradient-to-r from-orange-600/30 to-orange-500/20 border-orange-400/50";
      default:
        return "bg-white/10 border-white/20";
    }
  };

  if (!hasGames) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-indigo-900 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center text-white"
        >
          <Target size={80} className="mx-auto mb-6 text-purple-400" />
          <h1 className="text-4xl font-bold mb-4">Esperando resultados</h1>
          <p className="text-xl text-purple-200">Los juegos aún no han comenzado</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-indigo-900 p-4 flex flex-col overflow-hidden">
      {/* Header - Más compacto */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-6 flex-shrink-0"
      >
        <div className="flex items-center justify-center gap-3 mb-4">
          <Trophy className="text-yellow-400" size={40} />
          <h1 className="text-4xl font-bold text-white">Tabla de Posiciones</h1>
        </div>
        <div className="flex items-center justify-center gap-6 text-purple-200">
          <div className="flex items-center gap-2">
            <Calendar size={20} />
            <span className="text-lg font-semibold">{currentEvent.name}</span>
          </div>
          <div className="flex items-center gap-2">
            <Users size={20} />
            <span className="text-lg">{currentEvent.teams.length} Equipos</span>
          </div>
          <div className="flex items-center gap-2">
            <Gamepad2 size={20} />
            <span className="text-lg">{currentEvent.games.length} Juegos</span>
          </div>
        </div>
      </motion.div>

      {/* Leaderboard - Con animaciones de reordenamiento */}
      <div className="flex-1 flex flex-col justify-center max-w-6xl mx-auto w-full">
        <div className={`space-y-2 ${
          teamScores.length <= 4 ? 'space-y-4' : 
          teamScores.length <= 6 ? 'space-y-3' : 'space-y-2'
        }`}>
        <AnimatePresence mode="popLayout">
          {teamScores.map((teamScore, index) => {
            const position = index + 1;
            const team = currentEvent.teams.find(t => t.id === teamScore.teamId);
            
            return (
              <motion.div
                key={teamScore.teamId}
                layoutId={`team-${teamScore.teamId}`}
                initial={{ opacity: 0, x: -50, scale: 0.9 }}
                animate={{ 
                  opacity: 1, 
                  x: 0, 
                  scale: 1,
                  transition: {
                    type: "spring",
                    stiffness: 200,
                    damping: 30,
                    mass: 1
                  }
                }}
                exit={{ opacity: 0, x: 50, scale: 0.9 }}
                layout
                transition={{
                  layout: {
                    type: "spring",
                    stiffness: 300,
                    damping: 35,
                    duration: 0.6
                  }
                }}
                className={`flex items-center gap-4 p-4 rounded-xl border-2 backdrop-blur-lg relative ${getPositionBg(position)} ${
                  teamScores.length <= 4 ? 'p-6' : 
                  teamScores.length <= 6 ? 'p-4' : 'p-3'
                }`}
                style={{
                  boxShadow: position <= 3 ? `0 0 30px ${team?.color}30` : 'none'
                }}
                whileHover={{ scale: 1.02 }}
              >
              {/* Position and Icon */}
              <div className="flex items-center justify-center min-w-[60px]">
                {getPositionIcon(position)}
              </div>

              {/* Team Info */}
              <div className="flex items-center gap-3 flex-1 min-w-0">
                {team && (
                  <div
                    className="w-6 h-6 rounded-full shadow-lg flex-shrink-0"
                    style={{ 
                      backgroundColor: team.color,
                      boxShadow: `0 0 10px ${team.color}60`
                    }}
                  />
                )}
                <div className="flex-1 min-w-0">
                  <h3 className={`font-extrabold text-white mb-1 uppercase ${
                    teamScores.length <= 4 ? 'text-3xl' : 
                    teamScores.length <= 6 ? 'text-2xl' : 'text-xl'
                  }`}>
                    {teamScore.teamName}
                  </h3>
                  <div className="flex flex-wrap gap-1">
                    {team?.players.map((player) => (
                      <span
                        key={player.id}
                        className={`px-3 py-1.5 rounded-full font-bold bg-white/20 text-white border border-white/30 uppercase ${
                          teamScores.length <= 4 ? 'text-sm' : 'text-xs'
                        }`}
                      >
                        {player.name}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Games Played */}
              <div className={`text-center text-white/80 ${
                teamScores.length <= 4 ? 'min-w-[100px]' : 'min-w-[80px]'
              }`}>
                <div className={`font-semibold ${
                  teamScores.length <= 4 ? 'text-lg' : 'text-base'
                }`}>
                  {teamScore.gamesPlayed}
                </div>
                <div className="text-xs">
                  Juego{teamScore.gamesPlayed !== 1 ? 's' : ''}
                </div>
              </div>

              {/* Score Circle - Con animación de puntaje */}
              <div className="text-center flex-shrink-0">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: (index * 0.15) + 0.3, type: "spring", stiffness: 200 }}
                  className={`rounded-full bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center text-white font-bold shadow-2xl ${
                    teamScores.length <= 4 ? 'w-20 h-20 text-4xl' : 
                    teamScores.length <= 6 ? 'w-16 h-16 text-3xl' : 'w-14 h-14 text-2xl'
                  }`}
                  style={{
                    boxShadow: `0 0 20px ${position <= 3 ? team?.color : '#ea580c'}40`
                  }}
                >
                  <motion.span
                    key={`score-${teamScore.teamId}-${teamScore.totalScore}`}
                    initial={{ scale: 1.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ 
                      type: "spring", 
                      stiffness: 400, 
                      damping: 25,
                      duration: 0.4
                    }}
                  >
                    {teamScore.totalScore}
                  </motion.span>
                </motion.div>
                <div className="text-white/80 text-xs mt-1 font-semibold">puntos</div>
              </div>

              {/* Position Change Indicator */}
              {position <= 3 && (
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0 }}
                  className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center shadow-lg"
                >
                  <span className="text-white font-bold text-xs">#{position}</span>
                </motion.div>
              )}
            </motion.div>
          );
        })}
        </AnimatePresence>
      </div>

      </div>

      {/* Stats Footer - Solo si hay espacio */}
      {teamScores.length <= 4 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-4 grid grid-cols-4 gap-3 max-w-4xl mx-auto flex-shrink-0"
        >
          <div className="bg-white/10 backdrop-blur-lg rounded-lg p-2 border border-white/20 text-center">
            <div className="text-xl font-bold text-blue-400">
              {currentEvent.teams.length}
            </div>
            <div className="text-white/80 text-xs">Equipos</div>
          </div>
          
          <div className="bg-white/10 backdrop-blur-lg rounded-lg p-2 border border-white/20 text-center">
            <div className="text-xl font-bold text-green-400">
              {currentEvent.games.length}
            </div>
            <div className="text-white/80 text-xs">Juegos</div>
          </div>
          
          <div className="bg-white/10 backdrop-blur-lg rounded-lg p-2 border border-white/20 text-center">
            <div className="text-xl font-bold text-purple-400">
              {Math.max(...teamScores.map(t => t.totalScore), 0)}
            </div>
            <div className="text-white/80 text-xs">Máx. Puntos</div>
          </div>
          
          <div className="bg-white/10 backdrop-blur-lg rounded-lg p-2 border border-white/20 text-center">
            <div className="text-xl font-bold text-orange-400">
              {teamScores.reduce((acc, t) => acc + t.totalScore, 0)}
            </div>
            <div className="text-white/80 text-xs">Total Puntos</div>
          </div>
        </motion.div>
      )}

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