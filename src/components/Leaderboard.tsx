"use client";

import { useEventStore } from "@/stores/eventStore";
import { calculateTeamScores } from "@/utils/scoreCalculations";
import { openSpectatorWindow } from "@/utils/spectatorWindow";
import { Trophy, Medal, Award, Target, Monitor } from "lucide-react";

export function Leaderboard() {
  const { getCurrentEvent } = useEventStore();

  const currentEvent = getCurrentEvent();

  if (!currentEvent) return null;

  const hasTeams = currentEvent.teams.length > 0;
  const hasGames = currentEvent.games.length > 0;

  if (!hasTeams) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold mb-4 flex items-center gap-2 text-gray-800">
          <Trophy className="text-yellow-500" />
          Tabla de Posiciones
        </h2>
        <div className="text-center py-8">
          <Target size={48} className="mx-auto text-gray-400 mb-4" />
          <p className="text-gray-700">
            Crea equipos y agrega juegos para ver la tabla de posiciones.
          </p>
        </div>
      </div>
    );
  }

  const teamScores = calculateTeamScores(
    currentEvent.teams,
    currentEvent.games
  );

  const getPositionIcon = (position: number) => {
    switch (position) {
      case 1:
        return <Trophy className="text-yellow-500" size={24} />;
      case 2:
        return <Medal className="text-gray-400" size={24} />;
      case 3:
        return <Award className="text-amber-600" size={24} />;
      default:
        return (
          <div className="w-6 h-6 flex items-center justify-center bg-gray-200 rounded-full text-sm font-bold text-gray-600">
            {position}
          </div>
        );
    }
  };

  const getPositionBg = (position: number) => {
    switch (position) {
      case 1:
        return "bg-yellow-200 border-yellow-400";
      case 2:
        return "bg-gray-300 border-gray-500";
      case 3:
        return "bg-orange-100 border-orange-300";
      default:
        return "bg-white border-gray-200";
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-xl p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold flex items-center gap-2 text-gray-800">
          <Trophy className="text-yellow-500" />
          Tabla de Posiciones
        </h2>
        <button
          onClick={() => openSpectatorWindow('leaderboard')}
          className="flex items-center gap-2 bg-purple-500 text-white px-4 py-2 rounded-lg hover:bg-purple-600 transition-colors shadow-md"
          title="Abrir vista espectador en nueva ventana"
        >
          <Monitor size={20} />
          Vista Espectador
        </button>
      </div>

      {!hasGames ? (
        <div className="text-center py-8">
          <Target size={48} className="mx-auto text-gray-400 mb-4" />
          <p className="text-gray-700">
            Agrega juegos y puntuaciones para ver la tabla de posiciones.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {teamScores.map((teamScore, index) => {
            const position = index + 1;
            const team = currentEvent.teams.find(
              (t) => t.id === teamScore.teamId
            );

            return (
              <div
                key={teamScore.teamId}
                className={`flex items-center gap-4 p-4 rounded-lg border-2 transition-all ${getPositionBg(
                  position
                )}`}
              >
                <div className="flex items-center gap-3">
                  {getPositionIcon(position)}
                  {team && (
                    <div
                      className="w-4 h-4 rounded-full"
                      style={{ backgroundColor: team.color }}
                    />
                  )}
                </div>

                <div className="flex-1">
                  <h3 className="font-semibold text-lg text-gray-800">
                    {teamScore.teamName}
                  </h3>
                  <p className="text-sm text-gray-600 mb-2">
                    {teamScore.gamesPlayed} juego
                    {teamScore.gamesPlayed !== 1 ? "s" : ""} jugado
                    {teamScore.gamesPlayed !== 1 ? "s" : ""}
                  </p>
                  {team && team.players.length > 0 && (
                    <div className="flex flex-wrap gap-1">
                      {team.players.map((player, idx) => (
                        <span
                          key={player.id}
                          className="text-xs px-2 py-1 rounded-full font-medium"
                          style={{
                            backgroundColor: `${team.color}20`,
                            color: team.color,
                            border: `1px solid ${team.color}40`,
                          }}
                        >
                          {player.name}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="text-right">
                  <div className="flex flex-col items-center">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-3xl shadow-lg">
                      {teamScore.totalScore}
                    </div>
                    <div className="text-xs text-gray-600 mt-1">puntos</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {hasGames && teamScores.length > 0 && (
        <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div className="bg-blue-50 p-3 rounded-lg">
            <div className="text-2xl font-bold text-blue-600">
              {currentEvent.teams.length}
            </div>
            <div className="text-sm text-blue-600">Equipos</div>
          </div>

          <div className="bg-green-50 p-3 rounded-lg">
            <div className="text-2xl font-bold text-green-600">
              {currentEvent.games.length}
            </div>
            <div className="text-sm text-green-600">Juegos</div>
          </div>

          <div className="bg-purple-50 p-3 rounded-lg">
            <div className="text-2xl font-bold text-purple-600">
              {Math.max(...teamScores.map((t) => t.totalScore), 0)}
            </div>
            <div className="text-sm text-purple-600">Máx. Puntos</div>
          </div>

          <div className="bg-orange-50 p-3 rounded-lg">
            <div className="text-2xl font-bold text-orange-600">
              {teamScores.reduce((acc, t) => acc + t.totalScore, 0)}
            </div>
            <div className="text-sm text-orange-600">Total Puntos</div>
          </div>
        </div>
      )}
    </div>
  );
}
