'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useEventStore } from '@/stores/eventStore';
import { useToast } from '@/hooks/useToast';
import { Plus, Trash2, Edit2, Check, X, Users, Star, TrendingUp, Minus, TrendingDown } from 'lucide-react';

export function PlayerManagement() {
  const [newPlayerName, setNewPlayerName] = useState('');
  const [editingPlayer, setEditingPlayer] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  
  const { showSuccess, showWarning } = useToast();
  
  const {
    getCurrentEvent,
    addPlayer,
    removePlayer,
    updatePlayer,
    togglePlayerCaptain,
    updatePlayerLevel,
  } = useEventStore();

  const currentEvent = getCurrentEvent();
  
  if (!currentEvent) return null;

  const handleAddPlayer = () => {
    const trimmedName = newPlayerName.trim();
    if (trimmedName) {
      // Verificar si ya existe un jugador con el mismo nombre (sin case-sensitive)
      const existingPlayer = currentEvent?.players.find(
        player => player.name.toLowerCase() === trimmedName.toLowerCase()
      );
      
      if (existingPlayer) {
        showWarning(`Ya existe un jugador con el nombre "${trimmedName}"`, { icon: '⚠️' });
        return;
      }
      
      addPlayer(trimmedName);
      showSuccess(`¡Jugador "${trimmedName}" agregado exitosamente!`, { icon: '👤' });
      setNewPlayerName('');
    }
  };

  const startEdit = (playerId: string, currentName: string) => {
    setEditingPlayer(playerId);
    setEditName(currentName);
  };

  const saveEdit = () => {
    const trimmedName = editName.trim();
    if (editingPlayer && trimmedName) {
      // Verificar si ya existe otro jugador con el mismo nombre (excluyendo el actual)
      const existingPlayer = currentEvent?.players.find(
        player => player.id !== editingPlayer && player.name.toLowerCase() === trimmedName.toLowerCase()
      );
      
      if (existingPlayer) {
        showWarning(`Ya existe un jugador con el nombre "${trimmedName}"`, { icon: '⚠️' });
        return;
      }
      
      updatePlayer(editingPlayer, trimmedName);
      showSuccess('¡Nombre actualizado correctamente!', { icon: '✏️' });
    }
    setEditingPlayer(null);
    setEditName('');
  };

  const cancelEdit = () => {
    setEditingPlayer(null);
    setEditName('');
  };

  const getLevelIcon = (level: 1 | 2 | 3) => {
    switch (level) {
      case 1: return <TrendingUp size={16} className="text-red-600" />;
      case 2: return <Minus size={16} className="text-yellow-600" />;
      case 3: return <TrendingDown size={16} className="text-green-600" />;
    }
  };

  const getLevelColor = (level: 1 | 2 | 3) => {
    switch (level) {
      case 1: return "bg-red-100 text-red-700 border-red-300";
      case 2: return "bg-yellow-100 text-yellow-700 border-yellow-300";
      case 3: return "bg-green-100 text-green-700 border-green-300";
    }
  };

  const getLevelText = (level: 1 | 2 | 3) => {
    switch (level) {
      case 1: return "Alto";
      case 2: return "Medio";
      case 3: return "Bajo";
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-gradient-to-br from-white to-green-50 rounded-xl shadow-2xl p-6 border border-green-100"
    >
      <div className="flex items-center gap-3 mb-6">
        <motion.div 
          whileHover={{ scale: 1.1, rotate: 5 }}
          className="p-2 bg-green-500 rounded-lg"
        >
          <Users className="text-white" size={24} />
        </motion.div>
        <h2 className="text-2xl font-bold text-green-700">
          Gestión de Jugadores
        </h2>
      </div>
      
      <div className="mb-6">
        <div className="flex gap-2">
          <input
            type="text"
            value={newPlayerName}
            onChange={(e) => setNewPlayerName(e.target.value)}
            placeholder="Nombre del jugador"
            className="flex-1 px-4 py-3 border border-green-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 bg-white/80 backdrop-blur-sm text-gray-800 font-semibold"
            onKeyPress={(e) => e.key === 'Enter' && handleAddPlayer()}
          />
          <motion.button
            onClick={handleAddPlayer}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-green-500 text-white px-6 py-2 rounded-xl hover:bg-green-600 flex items-center gap-2 shadow-lg transition-all duration-300"
          >
            <Plus size={20} />
            Agregar
          </motion.button>
        </div>
      </div>

      <div className="space-y-3">
        {currentEvent.players.map((player, index) => (
          <motion.div
            key={player.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.03, y: -4, transition: { type: "spring", stiffness: 300, damping: 20 } }}
            className="flex items-center justify-between p-4 bg-gradient-to-r from-white/80 to-green-50/80 backdrop-blur-sm rounded-xl border border-green-200 shadow-md"
          >
            {editingPlayer === player.id ? (
              <div className="flex items-center gap-2 flex-1">
                <input
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="flex-1 px-3 py-2 border border-green-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 bg-white/90 text-gray-800 font-semibold"
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') saveEdit();
                    if (e.key === 'Escape') cancelEdit();
                  }}
                  autoFocus
                />
                <motion.button
                  onClick={saveEdit}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-2 text-green-600 hover:text-green-800 hover:bg-green-100 rounded-lg transition-colors"
                >
                  <Check size={18} />
                </motion.button>
                <motion.button
                  onClick={cancelEdit}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-2 text-red-600 hover:text-red-800 hover:bg-red-100 rounded-lg transition-colors"
                >
                  <X size={18} />
                </motion.button>
              </div>
            ) : (
              <>
                <div className="flex items-center gap-3 flex-1">
                  <span className="text-gray-800 font-medium">{player.name}</span>
                  {player.isCaptain && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      whileHover={{ scale: 1.2, rotate: 10 }}
                      className="text-yellow-500"
                    >
                      <Star size={18} fill="currentColor" />
                    </motion.div>
                  )}
                  <div className={`px-2 py-1 rounded-md border text-xs font-medium flex items-center gap-1 ${getLevelColor(player.level || 2)}`}>
                    {getLevelIcon(player.level || 2)}
                    {getLevelText(player.level || 2)}
                  </div>
                </div>
                <div className="flex gap-1">
                  {/* Selector de nivel */}
                  <select
                    value={player.level || 2}
                    onChange={(e) => {
                      const newLevel = Number(e.target.value) as 1 | 2 | 3;
                      updatePlayerLevel(player.id, newLevel);
                      showSuccess(`Nivel de ${player.name}: ${getLevelText(newLevel)}`, { icon: '📊' });
                    }}
                    className="p-1 text-xs border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-green-500 text-gray-700 bg-white"
                    title="Cambiar nivel"
                  >
                    <option value={1}>Alto</option>
                    <option value={2}>Medio</option>
                    <option value={3}>Bajo</option>
                  </select>
                  
                  <motion.button
                    onClick={() => {
                      togglePlayerCaptain(player.id);
                      showSuccess(
                        player.isCaptain 
                          ? `${player.name} ya no es capitán` 
                          : `${player.name} es ahora capitán`, 
                        { icon: player.isCaptain ? '👤' : '⭐' }
                      );
                    }}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className={`p-2 rounded-lg transition-colors ${
                      player.isCaptain 
                        ? 'text-yellow-600 hover:text-yellow-800 hover:bg-yellow-100' 
                        : 'text-gray-400 hover:text-yellow-600 hover:bg-yellow-50'
                    }`}
                    title={player.isCaptain ? "Remover capitanía" : "Hacer capitán"}
                  >
                    <Star size={16} fill={player.isCaptain ? "currentColor" : "none"} />
                  </motion.button>
                  <motion.button
                    onClick={() => startEdit(player.id, player.name)}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="p-2 text-blue-600 hover:text-blue-800 hover:bg-blue-100 rounded-lg transition-colors"
                  >
                    <Edit2 size={16} />
                  </motion.button>
                  <motion.button
                    onClick={() => {
                      removePlayer(player.id);
                      showWarning(`Jugador "${player.name}" eliminado`, { icon: '🗑️' });
                    }}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="p-2 text-red-600 hover:text-red-800 hover:bg-red-100 rounded-lg transition-colors"
                  >
                    <Trash2 size={16} />
                  </motion.button>
                </div>
              </>
            )}
          </motion.div>
        ))}
        
        {currentEvent.players.length === 0 && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-8"
          >
            <Users size={48} className="mx-auto text-gray-400 mb-4" />
            <p className="text-gray-700">
              No hay jugadores agregados. ¡Agrega algunos jugadores para comenzar!
            </p>
          </motion.div>
        )}
      </div>

      {currentEvent.players.length > 0 && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-6 p-4 bg-green-50 rounded-xl border border-green-200"
        >
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-green-700">
                <Users size={20} />
                <span className="font-semibold">
                  Total: {currentEvent.players.length} jugador{currentEvent.players.length !== 1 ? 'es' : ''}
                </span>
              </div>
              <div className="flex items-center gap-2 text-yellow-700">
                <Star size={18} fill="currentColor" />
                <span className="font-semibold">
                  {currentEvent.players.filter(p => p.isCaptain).length} capitán{currentEvent.players.filter(p => p.isCaptain).length !== 1 ? 'es' : ''}
                </span>
              </div>
            </div>
            
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1">
                  <TrendingUp size={14} className="text-red-600" />
                  <span className="text-red-700 font-medium">Alto: {currentEvent.players.filter(p => p.level === 1).length}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Minus size={14} className="text-yellow-600" />
                  <span className="text-yellow-700 font-medium">Medio: {currentEvent.players.filter(p => p.level === 2 || !p.level).length}</span>
                </div>
                <div className="flex items-center gap-1">
                  <TrendingDown size={14} className="text-green-600" />
                  <span className="text-green-700 font-medium">Bajo: {currentEvent.players.filter(p => p.level === 3).length}</span>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-2 text-sm text-gray-600">
            💡 Los capitanes y niveles se distribuyen equitativamente en el sorteo
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}