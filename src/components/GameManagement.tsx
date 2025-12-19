'use client';

import { useState } from 'react';
import { useEventStore } from '@/stores/eventStore';
import { Plus, Trash2, Trophy, GamepadIcon } from 'lucide-react';

export function GameManagement() {
  const [newGameName, setNewGameName] = useState('');
  
  const { getCurrentEvent, addGame, removeGame, updateGameScore } = useEventStore();
  
  const currentEvent = getCurrentEvent();
  
  if (!currentEvent) return null;

  const hasTeams = currentEvent.teams.length > 0;
  
  if (!hasTeams) {
    return (
      <div className="bg-white rounded-lg shadow-xl p-6">
        <h2 className="text-2xl font-bold mb-4 flex items-center gap-2 text-gray-800">
          <Trophy className="text-yellow-500" />
          Gestión de Juegos
        </h2>
        <div className="text-center py-8">
          <GamepadIcon size={48} className="mx-auto text-gray-400 mb-4" />
          <p className="text-gray-700">
            Primero debes crear equipos para poder agregar juegos y puntuaciones.
          </p>
        </div>
      </div>
    );
  }

  const handleAddGame = () => {
    if (newGameName.trim()) {
      addGame(newGameName.trim());
      setNewGameName('');
    }
  };

  const handleScoreChange = (gameId: string, teamId: string, value: string) => {
    const score = value === '' ? 0 : parseInt(value) || 0;
    updateGameScore(gameId, teamId, score);
  };

  return (
    <div className="bg-white rounded-lg shadow-xl p-6">
      <h2 className="text-2xl font-bold mb-6 flex items-center gap-2 text-gray-800">
        <Trophy className="text-yellow-500" />
        Gestión de Juegos
      </h2>
      
      <div className="mb-6">
        <div className="flex gap-2">
          <input
            type="text"
            value={newGameName}
            onChange={(e) => setNewGameName(e.target.value)}
            placeholder="Nombre del juego"
            className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500 text-gray-800 font-semibold"
            onKeyPress={(e) => e.key === 'Enter' && handleAddGame()}
          />
          <button
            onClick={handleAddGame}
            className="bg-yellow-500 text-white px-4 py-2 rounded-md hover:bg-yellow-600 flex items-center gap-2"
          >
            <Plus size={20} />
            Agregar Juego
          </button>
        </div>
      </div>

      <div className="space-y-6">
        {currentEvent.games.map((game) => (
          <div key={game.id} className="border rounded-lg p-4 bg-gray-50 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-800">{game.name}</h3>
              <button
                onClick={() => removeGame(game.id)}
                className="text-red-600 hover:text-red-800"
                title="Eliminar juego"
              >
                <Trash2 size={18} />
              </button>
            </div>
            
            <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
              {currentEvent.teams.map((team) => (
                <div
                  key={team.id}
                  className="flex items-center gap-3 bg-white p-3 rounded-md border"
                >
                  <div className="flex items-center gap-2 flex-1">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: team.color }}
                    />
                    <span className="text-sm font-medium text-gray-700">
                      {team.name}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      min="0"
                      value={game.scores[team.id] || ''}
                      onChange={(e) => handleScoreChange(game.id, team.id, e.target.value)}
                      placeholder="0"
                      className="w-16 px-2 py-1 text-center border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-yellow-500 text-gray-800 font-semibold"
                    />
                    <span className="text-sm text-gray-700 font-medium">pts</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
        
        {currentEvent.games.length === 0 && (
          <div className="text-center py-8">
            <GamepadIcon size={48} className="mx-auto text-gray-400 mb-4" />
            <p className="text-gray-700">
              No hay juegos agregados. ¡Agrega un juego para comenzar a puntuar!
            </p>
          </div>
        )}
      </div>

      {currentEvent.games.length > 0 && (
        <div className="mt-6 text-sm text-gray-600 bg-yellow-50 p-3 rounded-md">
          <p className="font-medium mb-1">📝 Instrucciones:</p>
          <ul className="space-y-1">
            <li>• Ingresa los puntos que obtuvo cada equipo en cada juego</li>
            <li>• Los puntos se suman automáticamente para la tabla de posiciones</li>
            <li>• Puedes eliminar juegos con el ícono de papelera</li>
          </ul>
        </div>
      )}
    </div>
  );
}