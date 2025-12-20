'use client';

import { useState } from 'react';
import { DragDropContext, Droppable, Draggable, DropResult } from '@hello-pangea/dnd';
import { useEventStore } from '@/stores/eventStore';
import { openSpectatorWindow } from '@/utils/spectatorWindow';
import { Edit2, Check, X, Users, Plus, Monitor, Trash2, TrendingUp, Minus, TrendingDown } from 'lucide-react';
import toast from 'react-hot-toast';

export function TeamsBoard() {
  const [editingTeam, setEditingTeam] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const [addingToTeam, setAddingToTeam] = useState<string | null>(null);
  const [newPlayerName, setNewPlayerName] = useState('');
  
  const { getCurrentEvent, movePlayerToTeam, updateTeamName, addPlayerToTeam, clearTeams } = useEventStore();
  
  const currentEvent = getCurrentEvent();
  
  if (!currentEvent) return null;
  
  if (currentEvent.teams.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold mb-4 text-gray-800">Tablero de Equipos</h2>
        <div className="text-center py-8">
          <Users size={48} className="mx-auto text-gray-400 mb-4" />
          <p className="text-gray-700">
            Primero debes sortear los equipos para ver el tablero.
          </p>
        </div>
      </div>
    );
  }

  const handleDragEnd = (result: DropResult) => {
    if (!result.destination) return;
    
    const { draggableId, destination } = result;
    
    movePlayerToTeam(draggableId, destination.droppableId);
  };

  const startEdit = (teamId: string, currentName: string) => {
    setEditingTeam(teamId);
    setEditName(currentName);
  };

  const saveEdit = () => {
    if (editingTeam && editName.trim()) {
      updateTeamName(editingTeam, editName.trim());
    }
    setEditingTeam(null);
    setEditName('');
  };

  const cancelEdit = () => {
    setEditingTeam(null);
    setEditName('');
  };

  const startAddPlayer = (teamId: string) => {
    setAddingToTeam(teamId);
    setNewPlayerName('');
  };

  const saveAddPlayer = () => {
    const trimmedName = newPlayerName.trim();
    if (addingToTeam && trimmedName) {
      // Verificar si ya existe un jugador con el mismo nombre
      const existingPlayer = currentEvent?.players.find(
        player => player.name.toLowerCase() === trimmedName.toLowerCase()
      );
      
      if (existingPlayer) {
        toast.error(`Ya existe un jugador con el nombre "${trimmedName}"`, {
          icon: '⚠️',
          style: {
            borderRadius: '12px',
            background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
            color: '#fff',
          },
        });
        return;
      }
      
      addPlayerToTeam(trimmedName, addingToTeam);
      toast.success(`¡Jugador "${trimmedName}" agregado al equipo!`, {
        icon: '👤',
        style: {
          borderRadius: '12px',
          background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
          color: '#fff',
        },
      });
    }
    setAddingToTeam(null);
    setNewPlayerName('');
  };

  const cancelAddPlayer = () => {
    setAddingToTeam(null);
    setNewPlayerName('');
  };

  const handleClearTeams = () => {
    const confirmed = window.confirm(
      '¿Estás seguro que quieres limpiar todos los equipos? Los jugadores se mantendrán en el listado.'
    );
    
    if (confirmed) {
      clearTeams();
      toast.success('Equipos eliminados correctamente', {
        icon: '🗑️',
        style: {
          borderRadius: '12px',
          background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
          color: '#fff',
        },
      });
    }
  };

  const getLevelIndicator = (level: 1 | 2 | 3 | undefined) => {
    const playerLevel = level || 2;
    switch (playerLevel) {
      case 1: return <TrendingUp size={12} className="text-red-600" />;
      case 2: return <Minus size={12} className="text-yellow-600" />;
      case 3: return <TrendingDown size={12} className="text-green-600" />;
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-xl p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Tablero de Equipos</h2>
        <div className="flex gap-3">
          <button
            onClick={() => openSpectatorWindow('teams')}
            className="flex items-center gap-2 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors shadow-md"
            title="Abrir vista espectador en nueva ventana"
          >
            <Monitor size={20} />
            Vista Espectador
          </button>
          <button
            onClick={handleClearTeams}
            className="flex items-center gap-2 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors shadow-md"
            title="Limpiar todos los equipos"
          >
            <Trash2 size={20} />
            Limpiar Equipos
          </button>
        </div>
      </div>
      
      <DragDropContext onDragEnd={handleDragEnd}>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {currentEvent.teams.map((team) => (
            <div
              key={team.id}
              className="bg-gray-50 rounded-lg p-4 border-2"
              style={{ borderColor: team.color }}
            >
              <div className="flex items-center justify-between mb-4">
                {editingTeam === team.id ? (
                  <div className="flex items-center gap-2 flex-1">
                    <input
                      type="text"
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      className="flex-1 px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500 text-gray-800 font-semibold"
                      onKeyPress={(e) => {
                        if (e.key === 'Enter') saveEdit();
                        if (e.key === 'Escape') cancelEdit();
                      }}
                      autoFocus
                    />
                    <button
                      onClick={saveEdit}
                      className="text-green-600 hover:text-green-800"
                    >
                      <Check size={18} />
                    </button>
                    <button
                      onClick={cancelEdit}
                      className="text-red-600 hover:text-red-800"
                    >
                      <X size={18} />
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="flex items-center gap-2">
                      <div
                        className="w-4 h-4 rounded-full"
                        style={{ backgroundColor: team.color }}
                      />
                      <h3 className="font-semibold text-lg text-gray-800">{team.name}</h3>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => startAddPlayer(team.id)}
                        className="text-green-600 hover:text-green-800 p-1 rounded hover:bg-green-100 transition-colors"
                        title="Agregar jugador"
                      >
                        <Plus size={18} />
                      </button>
                      <button
                        onClick={() => startEdit(team.id, team.name)}
                        className="text-gray-500 hover:text-gray-700 p-1 rounded hover:bg-gray-100 transition-colors"
                        title="Editar nombre"
                      >
                        <Edit2 size={18} />
                      </button>
                    </div>
                  </>
                )}
              </div>
              
              <Droppable droppableId={team.id}>
                {(provided, snapshot) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.droppableProps}
                    className={`min-h-24 space-y-2 ${
                      snapshot.isDraggingOver ? 'bg-blue-100' : ''
                    } rounded-lg p-2 transition-colors`}
                  >
                    {team.players.map((player, index) => (
                      <Draggable
                        key={player.id}
                        draggableId={player.id}
                        index={index}
                      >
                        {(provided, snapshot) => (
                          <div
                            ref={provided.innerRef}
                            {...provided.draggableProps}
                            {...provided.dragHandleProps}
                            className={`bg-white py-4 px-4 rounded-md shadow-sm border cursor-move text-center relative ${
                              snapshot.isDragging ? 'shadow-lg' : ''
                            } transition-shadow`}
                          >
                            <div className="flex items-center justify-center gap-2">
                              <span className="text-gray-800 font-extrabold text-base uppercase">{player.name}</span>
                              {getLevelIndicator(player.level)}
                            </div>
                          </div>
                        )}
                      </Draggable>
                    ))}
                    {provided.placeholder}
                    
                    {addingToTeam === team.id && (
                      <div className="bg-white p-2 rounded-md shadow-sm border border-green-300">
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={newPlayerName}
                            onChange={(e) => setNewPlayerName(e.target.value)}
                            placeholder="Nombre del jugador"
                            className="flex-1 px-2 py-1 border border-green-300 rounded text-sm focus:outline-none focus:ring-1 focus:ring-green-500 text-gray-800 font-semibold"
                            onKeyPress={(e) => {
                              if (e.key === 'Enter') saveAddPlayer();
                              if (e.key === 'Escape') cancelAddPlayer();
                            }}
                            autoFocus
                          />
                          <button
                            onClick={saveAddPlayer}
                            className="text-green-600 hover:text-green-800 p-1"
                          >
                            <Check size={16} />
                          </button>
                          <button
                            onClick={cancelAddPlayer}
                            className="text-red-600 hover:text-red-800 p-1"
                          >
                            <X size={16} />
                          </button>
                        </div>
                      </div>
                    )}
                    
                    {team.players.length === 0 && addingToTeam !== team.id && (
                      <div className="text-gray-400 text-center py-4 border-2 border-dashed border-gray-300 rounded-lg">
                        Arrastra jugadores aquí
                      </div>
                    )}
                  </div>
                )}
              </Droppable>
              
              <div className="mt-4 space-y-2">
                <div className="flex items-center justify-center">
                  <div className="flex items-center gap-2 bg-gradient-to-r from-blue-500 to-indigo-500 text-white px-3 py-1.5 rounded-full shadow-md">
                    <Users size={16} />
                    <span className="font-semibold text-sm">
                      {team.players.length} jugador{team.players.length !== 1 ? 'es' : ''}
                    </span>
                  </div>
                </div>
                {team.players.length > 0 && (
                  <div className="flex items-center justify-center gap-3 text-xs">
                    <div className="flex items-center gap-1">
                      <TrendingUp size={12} className="text-red-600" />
                      <span className="text-red-600 font-medium">{team.players.filter(p => p.level === 1).length}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Minus size={12} className="text-yellow-600" />
                      <span className="text-yellow-600 font-medium">{team.players.filter(p => p.level === 2 || !p.level).length}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <TrendingDown size={12} className="text-green-600" />
                      <span className="text-green-600 font-medium">{team.players.filter(p => p.level === 3).length}</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </DragDropContext>
      
      <div className="mt-6 text-sm text-gray-600 bg-blue-50 p-3 rounded-md">
        <p className="font-medium mb-1">💡 Consejos:</p>
        <ul className="space-y-1">
          <li>• Arrastra jugadores entre equipos para reorganizar</li>
          <li>• Usa el botón <Plus className="inline" size={14} /> para agregar jugadores directamente a un equipo</li>
          <li>• Haz clic en el ícono de edición para cambiar nombres de equipos</li>
          <li>• Los colores ayudan a identificar cada equipo</li>
        </ul>
      </div>
    </div>
  );
}